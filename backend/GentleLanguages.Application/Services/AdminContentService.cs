using System.IO.Compression;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;

namespace GentleLanguages.Application.Services;

public record AdminLessonListItemDto(string Id, string CourseTarget, string Level, string ChapterId, string UnitId, int Order, string Kind, string Title,
    string Status, int Version, int ExerciseCount, int VocabularyCount, DateTime UpdatedAt, bool Authored);
public record AdminContentDocumentDto(string Id, string EntityType, string Status, int Version, JsonNode Document, DateTime UpdatedAt, string? UpdatedBy, string RowVersion);
public record SaveContentDocumentRequest(JsonObject Document, string? RowVersion, string? Note);
public record AdminContentHistoryDto(int Version, string Status, DateTime ChangedAt, string? ChangedBy, string? Note);
public record AdminReviewRequest(string Status, string? Note);
public record BulkStatusRequest(IReadOnlyList<string> Ids, string EntityType, string Status);
public record MissingTranslationDto(string EntityType, string EntityId, string Field, IReadOnlyList<string> Missing);
public record DuplicateDto(string EntityType, string Language, string Text, IReadOnlyList<string> Ids);
public record AdminVocabularyDto(string Id, string Language, string Text, string Pos, string Level, string? Topic, string? LessonId, string Status, int Translations);
public record ContentImportJobDto(Guid Id, DateTime StartedAt, DateTime? FinishedAt, string Status, string Source, Dictionary<string, int> Summary, IReadOnlyList<string> Errors, string? TriggeredBy);
public record CoverageLevelDto(string Level, int Chapters, int LessonsPlanned, int LessonsAuthored, int Exercises, int Vocabulary, int Grammar, int Readings, int Dialogues, Dictionary<string, int> LessonsByStatus);
public record CoverageLanguageDto(string Language, IReadOnlyList<CoverageLevelDto> Levels, int MissingTranslations);

/// <summary>Content management for staff: listing, editing, review workflow, reports, import and export.</summary>
public class AdminContentService(
    IAppDbContext db,
    ICurrentUser current,
    IAuditLogger audit,
    ContentImporter importer,
    IMemoryCache cache,
    TimeProvider clock)
{
    public static readonly string[] EntityTypes = ["lesson", "grammar", "reading", "dialogue", "chapter", "scenario"];
    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private string? By => current.Email ?? current.Id?.ToString();
    private bool IsAdmin => current.Roles.Any(r => Roles.Admins.Contains(r));
    private bool IsReviewer => IsAdmin || current.Roles.Contains(Roles.Reviewer);

    private static string StatusName(ContentStatus s) => s.ToString().ToLowerInvariant();
    private static ContentStatus ParseStatus(string s) =>
        Enum.TryParse<ContentStatus>(s, true, out var v) ? v : throw AppException.Validation("status", "Status must be draft, reviewed, approved or published.");

    private static void RequireType(string type)
    {
        if (!EntityTypes.Contains(type)) throw AppException.Validation("entityType", $"Entity type must be one of: {string.Join(", ", EntityTypes)}.");
    }

    // ------------------------------------------------------------------ lists

    public async Task<Paged<AdminLessonListItemDto>> LessonsAsync(string? lang, string? level, string? status, string? q, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 200);
        var query = db.Lessons.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(lang)) query = query.Where(l => l.TargetLanguage == lang);
        if (!string.IsNullOrWhiteSpace(level)) query = query.Where(l => l.Level == level);
        if (!string.IsNullOrWhiteSpace(status))
        {
            if (status == "planned") query = query.Where(l => !l.IsAuthored);
            else { var s = ParseStatus(status); query = query.Where(l => l.IsAuthored && l.Status == s); }
        }
        if (!string.IsNullOrWhiteSpace(q)) query = query.Where(l => l.Id.Contains(q) || l.TitleJson.Contains(q) || (l.TargetTitle != null && l.TargetTitle.Contains(q)));
        var total = await query.CountAsync(ct);
        var rows = await query.OrderBy(l => l.TargetLanguage).ThenBy(l => l.Sequence).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(l => new { l, Exercises = db.Exercises.Count(e => e.LessonId == l.Id), Vocab = db.VocabularyEntries.Count(v => v.LessonId == l.Id) })
            .ToListAsync(ct);
        var items = rows.Select(r => new AdminLessonListItemDto(r.l.Id, r.l.TargetLanguage, r.l.Level, r.l.ChapterId, r.l.UnitId, r.l.Order, r.l.Kind,
            L10n.Get(r.l.TitleJson, "en"), r.l.IsAuthored ? StatusName(r.l.Status) : "planned", r.l.Version, r.Exercises, r.Vocab, r.l.UpdatedAt, r.l.IsAuthored)).ToList();
        return new Paged<AdminLessonListItemDto>(items, page, pageSize, total);
    }

    public async Task<Paged<AdminVocabularyDto>> VocabularyAsync(string? lang, string? q, string? level, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 200);
        var query = db.VocabularyEntries.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(lang)) query = query.Where(v => v.Language == lang);
        if (!string.IsNullOrWhiteSpace(level)) query = query.Where(v => v.Level == level);
        if (!string.IsNullOrWhiteSpace(q)) query = query.Where(v => v.Text.Contains(q) || v.Id.Contains(q) || v.Translations.Any(t => t.Text.Contains(q)));
        var total = await query.CountAsync(ct);
        var items = await query.OrderBy(v => v.Language).ThenBy(v => v.Level).ThenBy(v => v.Text).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(v => new AdminVocabularyDto(v.Id, v.Language, v.Text, v.Pos, v.Level, v.Topic, v.LessonId, v.Status.ToString().ToLower(), v.Translations.Count))
            .ToListAsync(ct);
        return new Paged<AdminVocabularyDto>(items, page, pageSize, total);
    }

    public async Task<JsonObject> VocabularyEntryAsync(string id, CancellationToken ct)
    {
        var v = await db.VocabularyEntries.AsNoTracking().Include(x => x.Translations).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Vocabulary");
        var doc = L10n.Parse(v.DataJson) as JsonObject ?? [];
        doc["id"] = v.Id; doc["t"] = v.Text; doc["lemma"] = v.Lemma; doc["pos"] = v.Pos; doc["gender"] = v.Gender; doc["plural"] = v.Plural; doc["ipa"] = v.Ipa;
        doc["level"] = v.Level; doc["topic"] = v.Topic; doc["register"] = v.Register; doc["region"] = v.Region; doc["image"] = v.Image; doc["status"] = StatusName(v.Status);
        doc["lessonId"] = v.LessonId;
        return doc;
    }

    public async Task<JsonObject> SaveVocabularyEntryAsync(string id, JsonObject doc, CancellationToken ct)
    {
        var v = await db.VocabularyEntries.Include(x => x.Translations).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Vocabulary");
        var text = doc["t"]?.GetValue<string>()?.Trim();
        if (string.IsNullOrEmpty(text) || text.Length > 300) throw AppException.Validation("t", "Text is required (max 300 characters).");
        if (doc["translations"] is not JsonObject tr) throw AppException.Validation("translations", "Translations are required.");
        foreach (var l in Languages.RequiredTranslations.Where(l => l != v.Language))
            if (tr[l] is not JsonArray arr || arr.Count == 0) throw AppException.Validation("translations", $"Missing translation for '{l}'.");

        v.Text = text;
        v.Lemma = doc["lemma"]?.GetValue<string>();
        v.Pos = doc["pos"]?.GetValue<string>() ?? v.Pos;
        v.Gender = doc["gender"]?.GetValue<string>();
        v.Plural = doc["plural"]?.GetValue<string>();
        v.Ipa = doc["ipa"]?.GetValue<string>();
        v.Topic = doc["topic"]?.GetValue<string>();
        v.Register = doc["register"]?.GetValue<string>() ?? "neutral";
        var data = new JsonObject();
        foreach (var key in new[] { "definition", "synonyms", "antonyms", "forms", "example", "notes", "translations" })
            if (doc[key] is { } node) data[key] = node.DeepClone();
        v.DataJson = data.ToJsonString(L10n.Json);
        v.Translations.Clear();
        foreach (var (lang, list) in tr)
        {
            var items = (list as JsonArray ?? []).Select(x => x?.GetValue<string>() ?? "").Where(x => x.Length > 0).ToList();
            for (var i = 0; i < items.Count; i++)
                v.Translations.Add(new VocabularyTranslation { VocabularyEntryId = id, Language = lang, Text = items[i], NormalizedText = AnswerEvaluator.Normalize(items[i], lang), IsPrimary = i == 0, Order = i });
        }
        if (!IsAdmin) v.Status = ContentStatus.Draft;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("content.vocabulary.update", "vocabulary", id, null, ct);
        return await VocabularyEntryAsync(id, ct);
    }

    // ------------------------------------------------------------------ documents

    public async Task<AdminContentDocumentDto> GetAsync(string type, string id, CancellationToken ct)
    {
        RequireType(type);
        switch (type)
        {
            case "lesson":
            {
                var l = await db.Lessons.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Lesson");
                var exercises = await db.Exercises.AsNoTracking().Where(e => e.LessonId == id).OrderBy(e => e.Order).ToListAsync(ct);
                var doc = L10n.Parse(l.ContentJson) as JsonObject ?? [];
                doc["id"] = l.Id; doc["level"] = l.Level; doc["chapterId"] = l.ChapterId; doc["unitId"] = l.UnitId; doc["order"] = l.Order; doc["kind"] = l.Kind;
                doc["title"] = L10n.Parse(l.TitleJson); doc["targetTitle"] = l.TargetTitle; doc["objectives"] = L10n.Parse(l.ObjectivesJson);
                doc["estimatedMinutes"] = l.EstimatedMinutes; doc["grammarTopics"] = new JsonArray(Csv.Split(l.GrammarTopics).Select(x => (JsonNode)x!).ToArray());
                doc["exercises"] = new JsonArray(exercises.Select(e => L10n.Parse(e.PayloadJson)).ToArray());
                return new AdminContentDocumentDto(l.Id, type, l.IsAuthored ? StatusName(l.Status) : "planned", l.Version, doc, l.UpdatedAt, l.UpdatedBy, l.ConcurrencyStamp.ToString());
            }
            case "grammar":
            {
                var g = await db.GrammarTopics.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Grammar topic");
                var exercises = await db.Exercises.AsNoTracking().Where(e => e.GrammarTopicId == id).OrderBy(e => e.Order).ToListAsync(ct);
                var doc = L10n.Parse(g.ContentJson) as JsonObject ?? [];
                doc["id"] = g.Id; doc["targetLanguage"] = g.TargetLanguage; doc["level"] = g.Level; doc["category"] = g.Category; doc["title"] = L10n.Parse(g.TitleJson);
                doc["exercises"] = new JsonArray(exercises.Select(e => L10n.Parse(e.PayloadJson)).ToArray());
                return new AdminContentDocumentDto(g.Id, type, StatusName(g.Status), g.Version, doc, g.UpdatedAt, null, g.ConcurrencyStamp.ToString());
            }
            case "reading":
            case "dialogue":
            {
                var kind = type == "reading" ? "reading" : "listening";
                var i = await db.LibraryItems.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id && x.Kind == kind, ct) ?? throw AppException.NotFound("Item");
                return new AdminContentDocumentDto(i.Id, type, StatusName(i.Status), i.Version, L10n.Parse(i.ContentJson) ?? new JsonObject(), i.UpdatedAt, null, i.ConcurrencyStamp.ToString());
            }
            case "chapter":
            {
                var c = await db.Chapters.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Chapter");
                var doc = new JsonObject
                {
                    ["id"] = c.Id, ["targetLanguage"] = c.TargetLanguage, ["level"] = c.Level, ["order"] = c.Order, ["topic"] = c.Topic,
                    ["title"] = L10n.Parse(c.TitleJson), ["description"] = L10n.Parse(c.DescriptionJson), ["objectives"] = L10n.Parse(c.ObjectivesJson),
                };
                return new AdminContentDocumentDto(c.Id, type, "published", 1, doc, Now, null, "");
            }
            default:
            {
                var s = await db.RoleplayScenarios.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Scenario");
                var doc = new JsonObject
                {
                    ["id"] = s.Id, ["minLevel"] = s.MinLevel, ["icon"] = s.Icon, ["active"] = s.IsActive, ["title"] = L10n.Parse(s.TitleJson),
                    ["description"] = L10n.Parse(s.DescriptionJson), ["aiRole"] = L10n.Parse(s.AiRoleJson), ["learnerRole"] = L10n.Parse(s.LearnerRoleJson), ["goals"] = L10n.Parse(s.GoalsJson),
                };
                return new AdminContentDocumentDto(s.Id, type, s.IsActive ? "published" : "draft", 1, doc, Now, null, "");
            }
        }
    }

    private static string Text(JsonObject doc, string key, int max = 200)
    {
        var s = doc[key] is JsonValue v && v.TryGetValue<string>(out var x) ? x.Trim() : "";
        if (s.Length == 0 || s.Length > max) throw AppException.Validation(key, $"'{key}' is required (max {max} characters).");
        return s;
    }

    private static void RequireLocalized(JsonNode? node, string field, string target)
    {
        if (node is not JsonObject o || !L10n.IsLocalized(o)) throw AppException.Validation(field, $"'{field}' must be a localized object.");
        var missing = L10n.Missing(o, target).ToList();
        if (missing.Count > 0) throw AppException.Validation(field, $"'{field}' is missing: {string.Join(", ", missing)}.");
    }

    /// <summary>Checks every exercise resolves for every instruction language (catches malformed payloads before they reach learners).</summary>
    private static void ValidateExercises(JsonArray exercises, string target, string prefix)
    {
        var ids = new HashSet<string>();
        foreach (var node in exercises)
        {
            if (node is not JsonObject ex) throw AppException.Validation("exercises", "Each exercise must be an object.");
            var id = ex["id"]?.GetValue<string>() ?? "";
            if (!id.StartsWith(prefix, StringComparison.Ordinal)) throw AppException.Validation("exercises", $"Exercise id '{id}' must start with '{prefix}'.");
            if (!ids.Add(id)) throw AppException.Validation("exercises", $"Duplicate exercise id '{id}'.");
            if (ex["data"] is not JsonObject) throw AppException.Validation("exercises", $"Exercise '{id}' has no data.");
            var probe = new Exercise
            {
                Id = id, TargetLanguage = target, Type = ex["type"]?.GetValue<string>() ?? "", Archetype = ex["archetype"]?.GetValue<string>() ?? "",
                Skill = ex["skill"]?.GetValue<string>() ?? "", Level = ex["level"]?.GetValue<string>() ?? "A1", PayloadJson = ex.ToJsonString(L10n.Json),
            };
            foreach (var lang in Languages.All.Where(l => l != target))
            {
                try { ContentMapper.ResolveExercise(probe, target, lang); }
                catch (Exception e) when (e is not AppException) { throw AppException.Validation("exercises", $"Exercise '{id}' is invalid for '{lang}': {e.Message}"); }
            }
        }
    }

    public async Task<AdminContentDocumentDto> SaveAsync(string type, string id, SaveContentDocumentRequest req, bool create, CancellationToken ct)
    {
        RequireType(type);
        var doc = req.Document ?? throw AppException.Validation("document", "Document is required.");
        if ((doc["id"]?.GetValue<string>() ?? id) != id) throw AppException.Validation("id", "Document id does not match.");
        var newStatus = IsAdmin ? (ContentStatus?)null : ContentStatus.Draft; // non-admin edits must be reviewed again
        switch (type)
        {
            case "lesson":
            {
                var l = await db.Lessons.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Lesson (add it to the curriculum first)");
                CheckStamp(req.RowVersion, l.ConcurrencyStamp, create || !l.IsAuthored);
                RequireLocalized(doc["title"], "title", l.TargetLanguage);
                var exercises = doc["exercises"] as JsonArray ?? [];
                ValidateExercises(exercises, l.TargetLanguage, id + "-");
                var content = new JsonObject();
                foreach (var key in new[] { "intro", "culturalNote", "grammarNote", "dialogue", "reading", "vocabularyIds", "reviewVocabularyIds" })
                    content[key] = doc[key]?.DeepClone();
                l.TitleJson = doc["title"]!.ToJsonString(L10n.Json);
                l.TargetTitle = doc["targetTitle"]?.GetValue<string>();
                if (doc["objectives"] is JsonArray obj) l.ObjectivesJson = obj.ToJsonString(L10n.Json);
                if (doc["estimatedMinutes"] is JsonValue em && em.TryGetValue<int>(out var m)) l.EstimatedMinutes = Math.Clamp(m, 3, 45);
                l.ContentJson = content.ToJsonString(L10n.Json);
                l.IsAuthored = true;
                l.Version++;
                l.Status = newStatus ?? l.Status;
                l.UpdatedAt = Now; l.UpdatedBy = By; l.ConcurrencyStamp = Guid.NewGuid();
                l.ContentHash = null;
                var current = await db.Exercises.Where(e => e.LessonId == id).ToDictionaryAsync(e => e.Id, ct);
                importer.UpsertExercises(l.TargetLanguage, exercises, current, e => e.LessonId = id);
                AddVersion(type, id, l.Version, l.Status, doc, req.Note);
                break;
            }
            case "grammar":
            {
                var g = await db.GrammarTopics.FirstOrDefaultAsync(x => x.Id == id, ct);
                if (g is null)
                {
                    if (!create) throw AppException.NotFound("Grammar topic");
                    var target = Text(doc, "targetLanguage", 2);
                    if (!Languages.IsValid(target)) throw AppException.Validation("targetLanguage", "Unknown language.");
                    g = new GrammarTopic { Id = id, TargetLanguage = target, Version = 0 };
                    db.GrammarTopics.Add(g);
                }
                else CheckStamp(req.RowVersion, g.ConcurrencyStamp, false);
                RequireLocalized(doc["title"], "title", g.TargetLanguage);
                RequireLocalized(doc["explanation"], "explanation", g.TargetLanguage);
                var level = Text(doc, "level", 2);
                if (!CefrLevels.IsValid(level)) throw AppException.Validation("level", "Unknown level.");
                var exercises = doc["exercises"] as JsonArray ?? [];
                ValidateExercises(exercises, g.TargetLanguage, id + "-");
                g.Level = level; g.Category = Text(doc, "category", 64); g.TitleJson = doc["title"]!.ToJsonString(L10n.Json);
                g.ContentJson = new JsonObject
                {
                    ["explanation"] = doc["explanation"]!.DeepClone(), ["rules"] = doc["rules"]?.DeepClone() ?? new JsonArray(),
                    ["commonMistakes"] = doc["commonMistakes"]?.DeepClone() ?? new JsonArray(), ["related"] = doc["related"]?.DeepClone() ?? new JsonArray(),
                }.ToJsonString(L10n.Json);
                g.Version++; g.Status = newStatus ?? g.Status; g.UpdatedAt = Now; g.ConcurrencyStamp = Guid.NewGuid();
                var current = await db.Exercises.Where(e => e.GrammarTopicId == id).ToDictionaryAsync(e => e.Id, ct);
                importer.UpsertExercises(g.TargetLanguage, exercises, current, e => e.GrammarTopicId = id);
                AddVersion(type, id, g.Version, g.Status, doc, req.Note);
                break;
            }
            case "reading":
            case "dialogue":
            {
                var kind = type == "reading" ? "reading" : "listening";
                var i = await db.LibraryItems.FirstOrDefaultAsync(x => x.Id == id && x.Kind == kind, ct);
                if (i is null)
                {
                    if (!create) throw AppException.NotFound("Item");
                    var target = Text(doc, "targetLanguage", 2);
                    if (!Languages.IsValid(target)) throw AppException.Validation("targetLanguage", "Unknown language.");
                    i = new LibraryItem { Id = id, TargetLanguage = target, Kind = kind, Version = 0 };
                    db.LibraryItems.Add(i);
                }
                else CheckStamp(req.RowVersion, i.ConcurrencyStamp, false);
                var level = Text(doc, "level", 2);
                if (!CefrLevels.IsValid(level)) throw AppException.Validation("level", "Unknown level.");
                if (kind == "reading")
                {
                    var text = Text(doc, "text", 20000);
                    i.WordCount = text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length;
                }
                else
                {
                    if (doc["lines"] is not JsonArray lines || lines.Count < 2) throw AppException.Validation("lines", "A dialogue needs at least two lines.");
                    i.WordCount = lines.OfType<JsonObject>().Sum(x => (x["t"]?.GetValue<string>() ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries).Length);
                }
                i.Level = level;
                i.Genre = doc["genre"]?.GetValue<string>() ?? (kind == "reading" ? "story" : "dialogue");
                i.Topic = doc["topic"]?.GetValue<string>();
                i.TitleJson = (doc["title"] ?? JsonValue.Create(id)).ToJsonString(L10n.Json);
                i.ContentJson = doc.ToJsonString(L10n.Json);
                i.Version++; i.Status = newStatus ?? i.Status; i.UpdatedAt = Now; i.ConcurrencyStamp = Guid.NewGuid();
                AddVersion(type, id, i.Version, i.Status, doc, req.Note);
                break;
            }
            case "chapter":
            {
                var c = await db.Chapters.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Chapter (chapters are created through the curriculum import)");
                RequireLocalized(doc["title"], "title", c.TargetLanguage);
                RequireLocalized(doc["description"], "description", c.TargetLanguage);
                c.TitleJson = doc["title"]!.ToJsonString(L10n.Json);
                c.DescriptionJson = doc["description"]!.ToJsonString(L10n.Json);
                if (doc["objectives"] is JsonArray obj) c.ObjectivesJson = obj.ToJsonString(L10n.Json);
                if (doc["topic"]?.GetValue<string>() is { Length: > 0 } topic) c.Topic = topic;
                AddVersion(type, id, 1, ContentStatus.Published, doc, req.Note);
                break;
            }
            default:
            {
                if (!IsAdmin) throw AppException.Forbidden("Only administrators can edit roleplay scenarios.");
                var s = await db.RoleplayScenarios.FirstOrDefaultAsync(x => x.Id == id, ct);
                if (s is null)
                {
                    if (!create) throw AppException.NotFound("Scenario");
                    s = new RoleplayScenario { Id = id, SortOrder = await db.RoleplayScenarios.CountAsync(ct) + 1 };
                    db.RoleplayScenarios.Add(s);
                }
                foreach (var f in new[] { "title", "description", "aiRole", "learnerRole" }) RequireLocalized(doc[f], f, "");
                s.TitleJson = doc["title"]!.ToJsonString(L10n.Json); s.DescriptionJson = doc["description"]!.ToJsonString(L10n.Json);
                s.AiRoleJson = doc["aiRole"]!.ToJsonString(L10n.Json); s.LearnerRoleJson = doc["learnerRole"]!.ToJsonString(L10n.Json);
                s.GoalsJson = (doc["goals"] ?? new JsonArray()).ToJsonString(L10n.Json);
                var minLevel = doc["minLevel"]?.GetValue<string>() ?? "A1";
                s.MinLevel = CefrLevels.IsValid(minLevel) ? minLevel : "A1";
                s.Icon = doc["icon"]?.GetValue<string>() ?? "chat";
                s.IsActive = doc["active"]?.GetValue<bool>() ?? true;
                AddVersion(type, id, 1, s.IsActive ? ContentStatus.Published : ContentStatus.Draft, doc, req.Note);
                break;
            }
        }
        await db.SaveChangesAsync(ct);
        CurriculumCache.Invalidate(cache);
        await audit.LogAsync(create ? "content.create" : "content.update", type, id, new { req.Note }, ct);
        return await GetAsync(type, id, ct);
    }

    private static void CheckStamp(string? rowVersion, Guid stamp, bool skip)
    {
        if (skip) return;
        if (string.IsNullOrEmpty(rowVersion) || !Guid.TryParse(rowVersion, out var g) || g != stamp)
            throw AppException.Conflict("concurrency_conflict", "This item was changed by someone else. Reload it and apply your changes again.");
    }

    private void AddVersion(string type, string id, int version, ContentStatus status, JsonObject doc, string? note) =>
        db.ContentVersions.Add(new ContentVersion
        {
            EntityType = type, EntityId = id, Version = version, Status = status, DocumentJson = doc.ToJsonString(L10n.Json),
            ChangedAt = Now, ChangedBy = By, Note = note?[..Math.Min(note.Length, 500)],
        });

    public async Task DeleteAsync(string type, string id, CancellationToken ct)
    {
        RequireType(type);
        switch (type)
        {
            case "lesson":
            {
                // Lessons stay in the curriculum (learner progress references them); deleting removes the authored content.
                var l = await db.Lessons.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Lesson");
                await db.Exercises.Where(e => e.LessonId == id).ExecuteDeleteAsync(ct);
                l.IsAuthored = false; l.ContentJson = "{}"; l.ContentHash = null; l.Status = ContentStatus.Draft; l.Version++; l.UpdatedAt = Now; l.UpdatedBy = By;
                break;
            }
            case "grammar":
                await db.Exercises.Where(e => e.GrammarTopicId == id).ExecuteDeleteAsync(ct);
                if (await db.GrammarTopics.Where(g => g.Id == id).ExecuteDeleteAsync(ct) == 0) throw AppException.NotFound("Grammar topic");
                break;
            case "reading":
            case "dialogue":
                if (await db.LibraryItems.Where(i => i.Id == id).ExecuteDeleteAsync(ct) == 0) throw AppException.NotFound("Item");
                break;
            case "scenario":
                if (!IsAdmin) throw AppException.Forbidden();
                if (await db.RoleplayScenarios.Where(s => s.Id == id).ExecuteDeleteAsync(ct) == 0) throw AppException.NotFound("Scenario");
                break;
            default:
                throw AppException.Validation("entityType", "Chapters are managed through the curriculum.");
        }
        await db.SaveChangesAsync(ct);
        CurriculumCache.Invalidate(cache);
        await audit.LogAsync("content.delete", type, id, null, ct);
    }

    public async Task<List<AdminContentHistoryDto>> HistoryAsync(string type, string id, CancellationToken ct) =>
        await db.ContentVersions.AsNoTracking().Where(v => v.EntityType == type && v.EntityId == id).OrderByDescending(v => v.Id).Take(100)
            .Select(v => new AdminContentHistoryDto(v.Version, v.Status.ToString().ToLower(), v.ChangedAt, v.ChangedBy, v.Note)).ToListAsync(ct);

    // ------------------------------------------------------------------ review workflow

    public async Task<AdminContentDocumentDto> ReviewAsync(string type, string id, AdminReviewRequest req, CancellationToken ct)
    {
        await SetStatusAsync(type, id, ParseStatus(req.Status), req.Note, ct);
        await db.SaveChangesAsync(ct);
        CurriculumCache.Invalidate(cache);
        return await GetAsync(type, id, ct);
    }

    public async Task<int> BulkStatusAsync(BulkStatusRequest req, CancellationToken ct)
    {
        if (req.Ids is null || req.Ids.Count == 0 || req.Ids.Count > 500) throw AppException.Validation("ids", "Provide 1-500 ids.");
        var status = ParseStatus(req.Status);
        foreach (var id in req.Ids.Distinct()) await SetStatusAsync(req.EntityType, id, status, "bulk", ct);
        await db.SaveChangesAsync(ct);
        CurriculumCache.Invalidate(cache);
        return req.Ids.Count;
    }

    private async Task SetStatusAsync(string type, string id, ContentStatus to, string? note, CancellationToken ct)
    {
        if (type is not ("lesson" or "grammar" or "reading" or "dialogue" or "vocabulary"))
            throw AppException.Validation("entityType", "Review status applies to lessons, grammar, readings, dialogues and vocabulary.");
        if (to == ContentStatus.Published && !IsAdmin) throw AppException.Forbidden("Only administrators can publish.");
        if (to is ContentStatus.Reviewed or ContentStatus.Approved && !IsReviewer) throw AppException.Forbidden("Only reviewers can mark content as reviewed or approved.");

        ContentStatus from;
        switch (type)
        {
            case "lesson":
                var l = await db.Lessons.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Lesson");
                if (!l.IsAuthored) throw AppException.Validation("status", $"Lesson '{id}' has no content yet.");
                from = l.Status; l.Status = to; l.UpdatedAt = Now;
                break;
            case "grammar":
                var g = await db.GrammarTopics.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Grammar topic");
                from = g.Status; g.Status = to; g.UpdatedAt = Now;
                break;
            case "vocabulary":
                var v = await db.VocabularyEntries.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Vocabulary");
                from = v.Status; v.Status = to;
                break;
            default:
                var i = await db.LibraryItems.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Item");
                from = i.Status; i.Status = to; i.UpdatedAt = Now;
                break;
        }
        db.ContentReviewRecords.Add(new ContentReviewRecord
        {
            EntityType = type, EntityId = id, FromStatus = from, ToStatus = to, ReviewerId = current.Id ?? Guid.Empty, At = Now, Note = note?[..Math.Min(note.Length, 500)],
        });
        await audit.LogAsync("content.review", type, id, new { from = StatusName(from), to = StatusName(to), note }, ct);
    }

    // ------------------------------------------------------------------ reports

    public async Task<List<MissingTranslationDto>> MissingTranslationsAsync(string? lang, CancellationToken ct)
    {
        var result = new List<MissingTranslationDto>();
        var lessons = await db.Lessons.AsNoTracking().Where(l => l.IsAuthored && (lang == null || l.TargetLanguage == lang))
            .Select(l => new { l.Id, l.TargetLanguage, l.TitleJson, l.ContentJson }).ToListAsync(ct);
        foreach (var l in lessons)
        {
            Walk(L10n.Parse(l.TitleJson), "title", l.TargetLanguage, "lesson", l.Id, result);
            Walk(L10n.Parse(l.ContentJson), "", l.TargetLanguage, "lesson", l.Id, result);
            if (result.Count >= 1000) return result;
        }
        var exercises = await db.Exercises.AsNoTracking().Where(e => lang == null || e.TargetLanguage == lang)
            .Select(e => new { e.Id, e.TargetLanguage, e.PayloadJson }).ToListAsync(ct);
        foreach (var e in exercises)
        {
            Walk(L10n.Parse(e.PayloadJson), "", e.TargetLanguage, "exercise", e.Id, result);
            if (result.Count >= 1000) return result;
        }
        var grammar = await db.GrammarTopics.AsNoTracking().Where(g => lang == null || g.TargetLanguage == lang).ToListAsync(ct);
        foreach (var g in grammar) Walk(L10n.Parse(g.ContentJson), "", g.TargetLanguage, "grammar", g.Id, result);
        return result.Take(1000).ToList();
    }

    private static readonly HashSet<string> NonLanguageKeys = ["t", "id", "type"];

    private static void Walk(JsonNode? node, string path, string target, string type, string id, List<MissingTranslationDto> into)
    {
        switch (node)
        {
            case JsonObject o when L10n.IsLocalized(o):
                var missing = L10n.Missing(o, target).ToList();
                if (missing.Count > 0) into.Add(new MissingTranslationDto(type, id, path.TrimStart('.'), missing));
                break;
            case JsonObject o:
                foreach (var (k, v) in o) if (!NonLanguageKeys.Contains(k)) Walk(v, $"{path}.{k}", target, type, id, into);
                break;
            case JsonArray a:
                for (var i = 0; i < a.Count; i++) Walk(a[i], $"{path}[{i}]", target, type, id, into);
                break;
        }
    }

    public async Task<List<DuplicateDto>> DuplicatesAsync(string? lang, CancellationToken ct)
    {
        var vocab = await db.VocabularyEntries.AsNoTracking().Where(v => lang == null || v.Language == lang)
            .Select(v => new { v.Id, v.Language, v.Text, v.Pos }).ToListAsync(ct);
        var dups = vocab.GroupBy(v => (v.Language, Text: v.Text.Trim().ToLowerInvariant(), v.Pos))
            .Where(g => g.Count() > 1)
            .Select(g => new DuplicateDto("vocabulary", g.Key.Language, g.First().Text, g.Select(x => x.Id).ToList()))
            .ToList();
        var titles = await db.Lessons.AsNoTracking().Where(l => l.IsAuthored && (lang == null || l.TargetLanguage == lang))
            .Select(l => new { l.Id, l.TargetLanguage, l.TitleJson }).ToListAsync(ct);
        dups.AddRange(titles.GroupBy(l => (l.TargetLanguage, Title: L10n.Get(l.TitleJson, "en").Trim().ToLowerInvariant()))
            .Where(g => g.Count() > 1 && g.Key.Title.Length > 0)
            .Select(g => new DuplicateDto("lesson-title", g.Key.TargetLanguage, g.Key.Title, g.Select(x => x.Id).ToList())));
        return dups.Take(1000).ToList();
    }

    public async Task<List<CoverageLanguageDto>> CoverageAsync(CancellationToken ct)
    {
        var result = new List<CoverageLanguageDto>();
        foreach (var lang in Languages.All)
        {
            var levels = new List<CoverageLevelDto>();
            foreach (var level in CefrLevels.All)
            {
                var byStatus = new Dictionary<string, int>();
                foreach (var s in Enum.GetValues<ContentStatus>())
                    byStatus[StatusName(s)] = await db.Lessons.CountAsync(l => l.TargetLanguage == lang && l.Level == level && l.IsAuthored && l.Status == s, ct);
                levels.Add(new CoverageLevelDto(level,
                    await db.Chapters.CountAsync(c => c.TargetLanguage == lang && c.Level == level, ct),
                    await db.Lessons.CountAsync(l => l.TargetLanguage == lang && l.Level == level, ct),
                    await db.Lessons.CountAsync(l => l.TargetLanguage == lang && l.Level == level && l.IsAuthored, ct),
                    await db.Exercises.CountAsync(e => e.TargetLanguage == lang && e.Level == level, ct),
                    await db.VocabularyEntries.CountAsync(v => v.Language == lang && v.Level == level, ct),
                    await db.GrammarTopics.CountAsync(g => g.TargetLanguage == lang && g.Level == level, ct),
                    await db.LibraryItems.CountAsync(i => i.TargetLanguage == lang && i.Level == level && i.Kind == "reading", ct),
                    await db.LibraryItems.CountAsync(i => i.TargetLanguage == lang && i.Level == level && i.Kind == "listening", ct),
                    byStatus));
            }
            result.Add(new CoverageLanguageDto(lang, levels, 0));
        }
        return result;
    }

    // ------------------------------------------------------------------ import / export

    public async Task<byte[]> ExportAsync(string? lang, CancellationToken ct)
    {
        using var ms = new MemoryStream();
        using (var zip = new ZipArchive(ms, ZipArchiveMode.Create, leaveOpen: true))
        {
            async Task Add(string type, string id, string folder)
            {
                var doc = await GetAsync(type, id, ct);
                var entry = zip.CreateEntry($"{folder}/{id}.json", CompressionLevel.Optimal);
                await using var s = entry.Open();
                var payload = new JsonObject { ["entityType"] = type, ["status"] = doc.Status, ["version"] = doc.Version, ["document"] = doc.Document.DeepClone() };
                await s.WriteAsync(Encoding.UTF8.GetBytes(payload.ToJsonString(new JsonSerializerOptions(L10n.Json) { WriteIndented = true })), ct);
            }
            foreach (var id in await db.Lessons.AsNoTracking().Where(l => l.IsAuthored && (lang == null || l.TargetLanguage == lang)).OrderBy(l => l.Sequence).Select(l => l.Id).ToListAsync(ct))
                await Add("lesson", id, $"{IdLang(id)}/lessons");
            foreach (var id in await db.GrammarTopics.AsNoTracking().Where(g => lang == null || g.TargetLanguage == lang).Select(g => g.Id).ToListAsync(ct))
                await Add("grammar", id, $"{IdLang(id)}/grammar");
            foreach (var i in await db.LibraryItems.AsNoTracking().Where(i => lang == null || i.TargetLanguage == lang).Select(i => new { i.Id, i.Kind, i.TargetLanguage }).ToListAsync(ct))
                await Add(i.Kind == "reading" ? "reading" : "dialogue", i.Id, $"{i.TargetLanguage}/{(i.Kind == "reading" ? "reading" : "dialogues")}");
        }
        await audit.LogAsync("content.export", "content", lang ?? "all", null, ct);
        return ms.ToArray();
    }

    private static string IdLang(string id) => id.Length >= 2 ? id[..2] : "xx";

    /// <summary>Imports an uploaded zip of dist packages ({lang}.json, shared.json) or, without a file, the server's content folder.</summary>
    public async Task<ContentImportJobDto> ImportAsync(Stream? zip, CancellationToken ct)
    {
        ContentImportResult result;
        if (zip is null)
        {
            result = await importer.ImportFromDiskAsync(By, onlyChanged: false, ct);
        }
        else
        {
            var dir = Path.Combine(Path.GetTempPath(), "gentle-import-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(dir);
            try
            {
                using var archive = new ZipArchive(zip, ZipArchiveMode.Read);
                long total = 0;
                foreach (var entry in archive.Entries)
                {
                    var name = Path.GetFileName(entry.FullName);
                    var allowed = name == "shared.json" || Languages.All.Any(l => name == $"{l}.json");
                    if (!allowed) continue;
                    total += entry.Length;
                    if (total > 200L * 1024 * 1024) throw AppException.Validation("file", "Archive is too large.");
                    entry.ExtractToFile(Path.Combine(dir, name), overwrite: true); // flat names only: no path traversal
                }
                result = await importer.ImportFromDiskAsync(By, onlyChanged: false, ct, dir);
            }
            catch (InvalidDataException) { throw AppException.Validation("file", "The file is not a valid zip archive."); }
            finally { try { Directory.Delete(dir, true); } catch { /* temp cleanup best effort */ } }
        }
        await audit.LogAsync("content.import", "content", result.JobId.ToString(), new { result.Status }, ct);
        return (await ImportJobsAsync(ct)).First(j => j.Id == result.JobId);
    }

    public async Task<List<ContentImportJobDto>> ImportJobsAsync(CancellationToken ct) =>
        (await db.ContentImportJobs.AsNoTracking().OrderByDescending(j => j.StartedAt).Take(50).ToListAsync(ct))
        .Select(j => new ContentImportJobDto(j.Id, j.StartedAt, j.FinishedAt, j.Status, j.Source,
            JsonSerializer.Deserialize<Dictionary<string, int>>(j.SummaryJson) ?? [],
            JsonSerializer.Deserialize<List<string>>(j.ErrorsJson) ?? [], j.TriggeredBy)).ToList();
}
