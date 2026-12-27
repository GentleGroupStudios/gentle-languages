using System.Text.Json;
using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public record ContentImportResult(Guid JobId, string Status, IReadOnlyDictionary<string, int> Summary, IReadOnlyList<string> Errors);

/// <summary>
/// Imports content dist packages (produced by scripts/content/build.ts) into the database.
/// Idempotent: unchanged items (same content hash) are skipped, changed items are updated in place,
/// nothing is deleted (learner progress references stable ids). Items edited in the admin panel after
/// the last import (Version greater than the source version) are kept and reported.
/// </summary>
public class ContentImporter(IAppDbContext db, IMemoryCache cache, IOptions<ContentOptions> options, TimeProvider clock, ILogger<ContentImporter> log)
{
    private readonly Dictionary<string, int> _summary = new();
    private readonly List<string> _errors = [];

    private void Count(string key, int n = 1) => _summary[key] = _summary.GetValueOrDefault(key) + n;
    private DateTime Now => clock.GetUtcNow().UtcDateTime;

    /// <summary>Returns the per-language contentVersion recorded by the last successful import.</summary>
    public async Task<Dictionary<string, string>> LastImportedVersionsAsync(CancellationToken ct)
    {
        var last = await db.ContentImportJobs.AsNoTracking().Where(j => j.Status == "succeeded")
            .OrderByDescending(j => j.StartedAt).Select(j => j.VersionsJson).FirstOrDefaultAsync(ct);
        return string.IsNullOrEmpty(last) ? [] : JsonSerializer.Deserialize<Dictionary<string, string>>(last) ?? [];
    }

    /// <summary>Reads the package versions present on disk (manifest.json) without importing.</summary>
    public Dictionary<string, string> AvailableVersions(string? distPath = null)
    {
        var dir = AppPaths.Resolve(distPath ?? options.Value.DistPath);
        var result = new Dictionary<string, string>();
        foreach (var lang in Languages.All)
        {
            var file = Path.Combine(dir, $"{lang}.json");
            if (!File.Exists(file)) continue;
            using var stream = File.OpenRead(file);
            using var doc = JsonDocument.Parse(stream);
            if (doc.RootElement.TryGetProperty("contentVersion", out var v)) result[lang] = v.GetString() ?? "";
        }
        var shared = Path.Combine(dir, "shared.json");
        if (File.Exists(shared))
        {
            using var doc = JsonDocument.Parse(File.ReadAllText(shared));
            if (doc.RootElement.TryGetProperty("contentVersion", out var v)) result["shared"] = v.GetString() ?? "";
        }
        return result;
    }

    public async Task<ContentImportResult> ImportFromDiskAsync(string? triggeredBy, bool onlyChanged, CancellationToken ct, string? distPath = null)
    {
        var dir = AppPaths.Resolve(distPath ?? options.Value.DistPath);
        var job = new ContentImportJob { Source = $"disk:{Path.GetFileName(Path.GetFullPath(dir))}", TriggeredBy = triggeredBy, StartedAt = Now };
        db.ContentImportJobs.Add(job);
        await db.SaveChangesAsync(ct);

        var versions = new Dictionary<string, string>();
        var previous = onlyChanged ? await LastImportedVersionsAsync(ct) : [];
        try
        {
            if (!Directory.Exists(dir)) throw new DirectoryNotFoundException($"Content folder '{dir}' not found.");
            foreach (var lang in Languages.All)
            {
                var file = Path.Combine(dir, $"{lang}.json");
                if (!File.Exists(file)) continue;
                var pkg = JsonNode.Parse(await File.ReadAllTextAsync(file, ct)) as JsonObject
                    ?? throw new InvalidDataException($"{lang}.json is not a JSON object.");
                var version = pkg["contentVersion"]?.GetValue<string>() ?? "";
                versions[lang] = version;
                if (onlyChanged && previous.GetValueOrDefault(lang) == version) { Count($"{lang}.unchangedPackage"); continue; }
                await ImportLanguageAsync(lang, pkg, triggeredBy, ct);
            }
            var sharedFile = Path.Combine(dir, "shared.json");
            if (File.Exists(sharedFile) && JsonNode.Parse(await File.ReadAllTextAsync(sharedFile, ct)) is JsonObject shared)
            {
                var v = shared["contentVersion"]?.GetValue<string>() ?? "";
                versions["shared"] = v;
                if (!onlyChanged || previous.GetValueOrDefault("shared") != v) await ImportSharedAsync(shared, ct);
            }
            job.Status = _errors.Count == 0 ? "succeeded" : "failed";
        }
        catch (Exception e) when (e is not OperationCanceledException)
        {
            log.LogError(e, "Content import failed");
            _errors.Add(e.Message);
            job.Status = "failed";
            db.ChangeTracker.Clear();
            db.ContentImportJobs.Attach(job);
        }

        job.FinishedAt = Now;
        job.SummaryJson = JsonSerializer.Serialize(_summary);
        job.ErrorsJson = JsonSerializer.Serialize(_errors.Take(200));
        job.VersionsJson = JsonSerializer.Serialize(versions);
        await db.SaveChangesAsync(ct);
        CurriculumCache.Invalidate(cache);
        return new ContentImportResult(job.Id, job.Status, _summary, _errors);
    }

    // ------------------------------------------------------------------ per language

    private async Task ImportLanguageAsync(string lang, JsonObject pkg, string? by, CancellationToken ct)
    {
        log.LogInformation("Importing content for {Lang}", lang);
        if (pkg["curriculum"] is JsonObject curriculum) await ImportCurriculumAsync(lang, curriculum, ct);
        if (pkg["vocabulary"] is JsonArray vocab) await ImportVocabularyAsync(lang, vocab, ct);
        if (pkg["lessons"] is JsonArray lessons) await ImportLessonsAsync(lang, lessons, by, ct);
        if (pkg["grammar"] is JsonArray grammar) await ImportGrammarAsync(lang, grammar, by, ct);
        if (pkg["readings"] is JsonArray readings) await ImportLibraryAsync(lang, readings, "reading", ct);
        if (pkg["dialogues"] is JsonArray dialogues) await ImportLibraryAsync(lang, dialogues, "listening", ct);
    }

    private static string J(JsonNode? n) => n is null ? "null" : n.ToJsonString(L10n.Json);
    private static string S(JsonNode? n, string fallback = "") => n is JsonValue v && v.TryGetValue<string>(out var s) ? s : fallback;
    private static int I(JsonNode? n, int fallback = 0) => n is JsonValue v && v.TryGetValue<int>(out var i) ? i : fallback;
    private static ContentStatus Status(JsonNode? n) => Enum.TryParse<ContentStatus>(S(n, "draft"), true, out var s) ? s : ContentStatus.Draft;
    private static string Ids(JsonNode? n) => n is JsonArray a ? Csv.Join(a.Select(x => S(x)).Where(x => x.Length > 0)) : "";

    private async Task ImportCurriculumAsync(string lang, JsonObject curriculum, CancellationToken ct)
    {
        var levels = await db.CefrLevels.Where(l => l.TargetLanguage == lang).ToDictionaryAsync(l => l.Level, ct);
        var chapters = await db.Chapters.Where(c => c.TargetLanguage == lang).ToDictionaryAsync(c => c.Id, ct);
        var chapterIds = chapters.Keys.ToList();
        var units = await db.Units.Where(u => chapterIds.Contains(u.ChapterId)).ToDictionaryAsync(u => u.Id, ct);
        var lessons = await db.Lessons.Where(l => l.TargetLanguage == lang).ToDictionaryAsync(l => l.Id, ct);

        var sequence = 0;
        foreach (var lv in (curriculum["levels"] as JsonArray ?? []).OfType<JsonObject>())
        {
            var level = S(lv["level"]);
            if (!CefrLevels.All.Contains(level)) { _errors.Add($"{lang}: unknown level '{level}'"); continue; }
            if (!levels.TryGetValue(level, out var li)) { li = new CefrLevelInfo { TargetLanguage = lang, Level = level }; db.CefrLevels.Add(li); levels[level] = li; }
            li.TitleJson = J(lv["title"]); li.DescriptionJson = J(lv["description"]); li.ObjectivesJson = J(lv["objectives"]);

            foreach (var ch in (lv["chapters"] as JsonArray ?? []).OfType<JsonObject>())
            {
                var id = S(ch["id"]);
                if (!chapters.TryGetValue(id, out var c)) { c = new Chapter { Id = id, TargetLanguage = lang }; db.Chapters.Add(c); chapters[id] = c; Count("chapters.created"); }
                c.Level = level; c.Order = I(ch["order"]); c.TitleJson = J(ch["title"]); c.DescriptionJson = J(ch["description"]);
                c.Topic = S(ch["topic"]); c.ObjectivesJson = J(ch["objectives"]); c.GrammarTopics = Ids(ch["grammarTopics"]);

                foreach (var un in (ch["units"] as JsonArray ?? []).OfType<JsonObject>())
                {
                    var uid = S(un["id"]);
                    if (!units.TryGetValue(uid, out var u)) { u = new Unit { Id = uid }; db.Units.Add(u); units[uid] = u; }
                    u.ChapterId = id; u.Order = I(un["order"]); u.TitleJson = J(un["title"]);

                    foreach (var ls in (un["lessons"] as JsonArray ?? []).OfType<JsonObject>())
                    {
                        var lid = S(ls["id"]);
                        if (!lessons.TryGetValue(lid, out var l)) { l = new Lesson { Id = lid, TargetLanguage = lang, IsAuthored = false }; db.Lessons.Add(l); lessons[lid] = l; Count("lessons.planned"); }
                        l.Level = level; l.ChapterId = id; l.UnitId = uid; l.Order = I(ls["order"]); l.Sequence = ++sequence;
                        l.Kind = S(ls["kind"], "vocabulary"); l.TitleJson = J(ls["title"]); l.TargetTitle = ls["targetTitle"] is null ? null : S(ls["targetTitle"]);
                        l.ObjectivesJson = J(ls["objectives"]); l.EstimatedMinutes = I(ls["estimatedMinutes"], 10); l.GrammarTopics = Ids(ls["grammarTopics"]);
                    }
                }
            }
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }

    private async Task ImportVocabularyAsync(string lang, JsonArray vocab, CancellationToken ct)
    {
        var existing = await db.VocabularyEntries.Include(v => v.Translations).Where(v => v.Language == lang).ToDictionaryAsync(v => v.Id, ct);
        var batch = 0;
        foreach (var v in vocab.OfType<JsonObject>())
        {
            var id = S(v["id"]);
            if (id.Length == 0) continue;
            var data = new JsonObject();
            foreach (var key in new[] { "definition", "synonyms", "antonyms", "forms", "example", "notes", "translations" })
                if (v[key] is { } node) data[key] = node.DeepClone();
            var dataJson = J(data);

            if (!existing.TryGetValue(id, out var e))
            {
                e = new VocabularyEntry { Id = id, Language = lang };
                db.VocabularyEntries.Add(e);
                existing[id] = e;
                Count("vocabulary.created");
            }
            else if (e.DataJson == dataJson && e.Text == S(v["t"]) && e.LessonId == S(v["lessonId"]))
            {
                Count("vocabulary.unchanged");
                continue;
            }
            else Count("vocabulary.updated");

            e.Text = S(v["t"]); e.Lemma = v["lemma"] is null ? null : S(v["lemma"]); e.Pos = S(v["pos"], "phrase");
            e.Gender = v["gender"] is null ? null : S(v["gender"]); e.Plural = v["plural"] is null ? null : S(v["plural"]);
            e.Ipa = v["ipa"] is null ? null : S(v["ipa"]); e.Level = S(v["level"], "A1"); e.Topic = v["topic"] is null ? null : S(v["topic"]);
            e.LessonId = v["lessonId"] is null ? null : S(v["lessonId"]); e.ChapterId = v["chapterId"] is null ? null : S(v["chapterId"]);
            e.Register = S(v["register"], "neutral"); e.Region = v["region"] is null ? null : S(v["region"]);
            e.Image = v["image"] is null ? null : S(v["image"]); e.DataJson = dataJson;

            // Normalized translations (searchable dictionary), replaced wholesale.
            e.Translations.Clear();
            if (v["translations"] is JsonObject tr)
                foreach (var (tl, list) in tr)
                {
                    var items = list is JsonArray arr ? arr.Select(x => S(x)).Where(x => x.Length > 0).ToList() : [S(list)];
                    for (var i = 0; i < items.Count; i++)
                        e.Translations.Add(new VocabularyTranslation
                        {
                            VocabularyEntryId = id, Language = tl, Text = Trunc(items[i], 400),
                            NormalizedText = Trunc(AnswerEvaluator.Normalize(items[i], tl), 400), IsPrimary = i == 0, Order = i,
                        });
                }

            if (++batch % 500 == 0) await db.SaveChangesAsync(ct);
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }

    private static string Trunc(string s, int n) => s.Length <= n ? s : s[..n];

    private async Task ImportLessonsAsync(string lang, JsonArray lessons, string? by, CancellationToken ct)
    {
        var existing = await db.Lessons.Where(l => l.TargetLanguage == lang).ToDictionaryAsync(l => l.Id, ct);
        var exercises = await db.Exercises.Where(e => e.TargetLanguage == lang && e.LessonId != null).ToListAsync(ct);
        var exByLesson = exercises.GroupBy(e => e.LessonId!).ToDictionary(g => g.Key, g => g.ToDictionary(e => e.Id));
        var batch = 0;

        foreach (var src in lessons.OfType<JsonObject>())
        {
            var id = S(src["id"]);
            var hash = S(src["hash"]);
            var version = I(src["version"], 1);
            if (!existing.TryGetValue(id, out var l))
            {
                _errors.Add($"{id}: lesson is not in the curriculum");
                continue;
            }
            if (l.IsAuthored && l.ContentHash == hash) { Count("lessons.unchanged"); continue; }
            if (l.IsAuthored && l.UpdatedBy != null && l.Version > version)
            {
                Count("lessons.keptAdminEdit");
                continue;
            }

            var content = new JsonObject
            {
                ["intro"] = src["intro"]?.DeepClone(),
                ["culturalNote"] = src["culturalNote"]?.DeepClone(),
                ["grammarNote"] = src["grammarNote"]?.DeepClone(),
                ["dialogue"] = src["dialogue"]?.DeepClone(),
                ["reading"] = src["reading"]?.DeepClone(),
                ["vocabularyIds"] = src["vocabularyIds"]?.DeepClone() ?? new JsonArray(),
                ["reviewVocabularyIds"] = src["reviewVocabularyIds"]?.DeepClone() ?? new JsonArray(),
            };
            Count(l.IsAuthored ? "lessons.updated" : "lessons.authored");
            l.IsAuthored = true;
            l.Status = Status(src["status"]);
            l.Version = version;
            l.ContentJson = J(content);
            l.ContentHash = hash;
            l.UpdatedAt = Now;
            l.UpdatedBy = null;
            l.ConcurrencyStamp = Guid.NewGuid();

            UpsertExercises(lang, src["exercises"] as JsonArray ?? [], exByLesson.GetValueOrDefault(id) ?? [], e => e.LessonId = id);
            db.ContentVersions.Add(new ContentVersion { EntityType = "lesson", EntityId = id, Version = version, Status = l.Status, DocumentJson = "null", ChangedAt = Now, ChangedBy = by, Note = "import" }); // no full snapshot: the source is in git and the hosted DB has a 1 GB quota

            if (++batch % 50 == 0) await db.SaveChangesAsync(ct);
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }

    /// <summary>Updates exercises by stable id, adds new ones and removes ones no longer in the source.</summary>
    internal void UpsertExercises(string lang, JsonArray source, Dictionary<string, Exercise> current, Action<Exercise> owner)
    {
        var seen = new HashSet<string>();
        var order = 0;
        foreach (var ex in source.OfType<JsonObject>())
        {
            var id = S(ex["id"]);
            if (id.Length == 0 || !seen.Add(id)) continue;
            if (!current.TryGetValue(id, out var e)) { e = new Exercise { Id = id, TargetLanguage = lang }; owner(e); db.Exercises.Add(e); Count("exercises.created"); }
            else Count("exercises.updated");
            e.Type = S(ex["type"]); e.Archetype = S(ex["archetype"]); e.Skill = S(ex["skill"]); e.Level = S(ex["level"]);
            e.Difficulty = I(ex["difficulty"], 1); e.Xp = I(ex["xp"], 5); e.Generated = ex["generated"]?.GetValue<bool>() ?? false;
            e.Order = ++order; e.PayloadJson = J(ex); e.VocabularyIds = Trunc(Ids(ex["vocabularyIds"]), 2000);
        }
        foreach (var stale in current.Values.Where(e => !seen.Contains(e.Id)))
        {
            db.Exercises.Remove(stale);
            Count("exercises.removed");
        }
    }

    private async Task ImportGrammarAsync(string lang, JsonArray grammar, string? by, CancellationToken ct)
    {
        var existing = await db.GrammarTopics.Where(g => g.TargetLanguage == lang).ToDictionaryAsync(g => g.Id, ct);
        var exercises = await db.Exercises.Where(e => e.TargetLanguage == lang && e.GrammarTopicId != null).ToListAsync(ct);
        var exByTopic = exercises.GroupBy(e => e.GrammarTopicId!).ToDictionary(g => g.Key, g => g.ToDictionary(e => e.Id));
        foreach (var src in grammar.OfType<JsonObject>())
        {
            var id = S(src["id"]);
            var content = new JsonObject
            {
                ["explanation"] = src["explanation"]?.DeepClone(),
                ["rules"] = src["rules"]?.DeepClone() ?? new JsonArray(),
                ["commonMistakes"] = src["commonMistakes"]?.DeepClone() ?? new JsonArray(),
                ["related"] = src["related"]?.DeepClone() ?? new JsonArray(),
            };
            var json = J(content);
            if (!existing.TryGetValue(id, out var g)) { g = new GrammarTopic { Id = id, TargetLanguage = lang }; db.GrammarTopics.Add(g); Count("grammar.created"); }
            else if (g.ContentJson == json && g.TitleJson == J(src["title"])) { Count("grammar.unchanged"); continue; }
            else Count("grammar.updated");
            g.Level = S(src["level"], "A1"); g.Category = S(src["category"]); g.TitleJson = J(src["title"]); g.Status = Status(src["status"]);
            g.ContentJson = json; g.UpdatedAt = Now; g.ConcurrencyStamp = Guid.NewGuid();
            UpsertExercises(lang, src["exercises"] as JsonArray ?? [], exByTopic.GetValueOrDefault(id) ?? [], e => e.GrammarTopicId = id);
            db.ContentVersions.Add(new ContentVersion { EntityType = "grammar", EntityId = id, Version = g.Version, Status = g.Status, DocumentJson = "null", ChangedAt = Now, ChangedBy = by, Note = "import" }); // no full snapshot (see lessons)
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }

    private async Task ImportLibraryAsync(string lang, JsonArray items, string kind, CancellationToken ct)
    {
        var existing = await db.LibraryItems.Where(i => i.TargetLanguage == lang && i.Kind == kind).ToDictionaryAsync(i => i.Id, ct);
        foreach (var src in items.OfType<JsonObject>())
        {
            var id = S(src["id"]);
            var json = J(src);
            if (!existing.TryGetValue(id, out var item)) { item = new LibraryItem { Id = id, TargetLanguage = lang, Kind = kind }; db.LibraryItems.Add(item); Count($"{kind}.created"); }
            else if (item.ContentJson == json) { Count($"{kind}.unchanged"); continue; }
            else Count($"{kind}.updated");
            item.Level = S(src["level"], "A1");
            item.Genre = S(src["genre"], kind == "reading" ? "story" : "dialogue");
            item.Topic = src["topic"] is null ? null : S(src["topic"]);
            item.TitleJson = J(src["title"]);
            item.Status = Status(src["status"]);
            item.WordCount = kind == "reading"
                ? CountWords(S(src["text"]))
                : (src["lines"] as JsonArray ?? []).OfType<JsonObject>().Sum(line => CountWords(S(line["t"])));
            item.ContentJson = json;
            item.UpdatedAt = Now;
            item.ConcurrencyStamp = Guid.NewGuid();
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }

    private static int CountWords(string s) => s.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length;

    // ------------------------------------------------------------------ shared (scenarios, achievements, quests)

    private async Task ImportSharedAsync(JsonObject shared, CancellationToken ct)
    {
        if (shared["roleplay-scenarios"] is JsonArray scenarios)
        {
            var existing = await db.RoleplayScenarios.ToDictionaryAsync(s => s.Id, ct);
            var order = 0;
            foreach (var s in scenarios.OfType<JsonObject>())
            {
                var id = S(s["id"]);
                if (!existing.TryGetValue(id, out var e)) { e = new RoleplayScenario { Id = id }; db.RoleplayScenarios.Add(e); Count("scenarios.created"); }
                else Count("scenarios.updated");
                e.MinLevel = S(s["minLevel"], "A1"); e.Icon = S(s["icon"], "chat"); e.TitleJson = J(s["title"]); e.DescriptionJson = J(s["description"]);
                e.AiRoleJson = J(s["aiRole"]); e.LearnerRoleJson = J(s["learnerRole"]); e.GoalsJson = J(s["goals"]);
                e.IsActive = s["active"]?.GetValue<bool>() ?? true; e.SortOrder = ++order;
            }
        }
        await db.SaveChangesAsync(ct);
        db.ChangeTracker.Clear();
    }
}
