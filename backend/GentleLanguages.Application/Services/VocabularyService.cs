using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public class VocabularyService(IAppDbContext db, IOptions<ContentOptions> content)
{
    private IQueryable<VocabularyEntry> Visible() => content.Value.ServeDraft ? db.VocabularyEntries : db.VocabularyEntries.Where(v => v.Status == ContentStatus.Published);

    public static VocabularyProgressDto? ToDto(UserVocabularyProgress? p) => p is null ? null : new VocabularyProgressDto(
        p.State.ToString().ToLowerInvariant(), Math.Round(p.Stability, 2), Math.Round(p.Difficulty, 2), p.Reps, p.Lapses, p.CorrectCount, p.IncorrectCount,
        p.FirstLearnedAt, p.LastReviewAt, p.NextReviewAt, Fsrs.Mastery(p.Stability, p.State));

    public async Task<Paged<VocabularySummaryDto>> ListAsync(Guid userId, string lang, string instruction, string? level, string? topic, string? q,
        bool favorites, Guid? collectionId, int page, int pageSize, CancellationToken ct)
    {
        if (!Languages.IsValid(lang) || !Languages.IsValid(instruction)) throw AppException.Validation("lang", "Unsupported language");
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var query = Visible().AsNoTracking().Where(v => v.Language == lang);
        if (!string.IsNullOrWhiteSpace(level)) query = query.Where(v => v.Level == level);
        if (!string.IsNullOrWhiteSpace(topic)) query = query.Where(v => v.Topic == topic);
        if (!string.IsNullOrWhiteSpace(q))
        {
            var nq = AnswerEvaluator.Normalize(q, instruction);
            var nqTarget = q.Trim();
            query = query.Where(v => v.Text.Contains(nqTarget) || v.Translations.Any(t => t.Language == instruction && t.NormalizedText.Contains(nq)));
        }
        if (favorites) query = query.Where(v => db.UserVocabularyProgress.Any(p => p.UserId == userId && p.VocabularyEntryId == v.Id && p.IsFavorite));
        if (collectionId is { } cid)
        {
            if (!await db.VocabularyCollections.AnyAsync(c => c.Id == cid && c.UserId == userId, ct)) throw AppException.NotFound("Collection");
            query = query.Where(v => db.VocabularyCollectionItems.Any(i => i.CollectionId == cid && i.VocabularyEntryId == v.Id));
        }
        var total = await query.CountAsync(ct);
        var items = await query.OrderBy(v => v.Level).ThenBy(v => v.LessonId).ThenBy(v => v.Text)
            .Skip((page - 1) * pageSize).Take(pageSize)
            .Select(v => new
            {
                v.Id, v.Text, v.Pos, v.Level, v.Topic, v.Gender,
                Translation = v.Translations.Where(t => t.Language == instruction).OrderBy(t => t.Order).Select(t => t.Text).FirstOrDefault(),
            }).ToListAsync(ct);
        var ids = items.Select(i => i.Id).ToList();
        var progress = await db.UserVocabularyProgress.AsNoTracking().Where(p => p.UserId == userId && ids.Contains(p.VocabularyEntryId)).ToDictionaryAsync(p => p.VocabularyEntryId, ct);
        return new Paged<VocabularySummaryDto>(items.Select(i =>
        {
            progress.TryGetValue(i.Id, out var p);
            return new VocabularySummaryDto(i.Id, i.Text, i.Translation ?? "", i.Pos, i.Level, i.Topic, i.Gender, p?.IsFavorite ?? false, p is null ? null : Fsrs.Mastery(p.Stability, p.State));
        }).ToList(), page, pageSize, total);
    }

    public async Task<List<string>> TopicsAsync(string lang, CancellationToken ct) =>
        await Visible().Where(v => v.Language == lang && v.Topic != null).Select(v => v.Topic!).Distinct().OrderBy(t => t).ToListAsync(ct);

    public async Task<VocabularyDetailDto> DetailAsync(Guid userId, string id, string instruction, CancellationToken ct)
    {
        var v = await Visible().AsNoTracking().Include(x => x.Translations).FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Word");
        var brief = ContentMapper.Brief(v, instruction);
        var data = L10n.Parse(v.DataJson) as JsonObject ?? [];
        var progress = await db.UserVocabularyProgress.AsNoTracking().FirstOrDefaultAsync(p => p.UserId == userId && p.VocabularyEntryId == id, ct);
        var collections = await db.VocabularyCollectionItems.Where(i => i.VocabularyEntryId == id)
            .Join(db.VocabularyCollections.Where(c => c.UserId == userId), i => i.CollectionId, c => c.Id, (i, c) => c.Id.ToString()).ToListAsync(ct);
        var forms = (data["forms"] as JsonObject ?? []).ToDictionary(kv => kv.Key, kv => kv.Value?.GetValue<string>() ?? "");
        var related = await db.VocabularyEntries.AsNoTracking()
            .Where(x => x.Id != id && x.Language == v.Language && (x.LessonId == v.LessonId || (v.Lemma != null && x.Lemma == v.Lemma)))
            .Select(x => x.Id).Take(8).ToListAsync(ct);
        static List<string> Strs(JsonNode? n) => (n as JsonArray ?? []).Select(x => x?.GetValue<string>() ?? "").Where(s => s.Length > 0).ToList();
        return new VocabularyDetailDto(brief.Id, brief.Text, brief.Translation, brief.Translations, brief.Pos, brief.Gender, brief.Plural, brief.Ipa, brief.Example,
            brief.ExampleTranslation, brief.Register, brief.Notes, brief.Image, v.Language, v.Level, v.Topic, v.Lemma, data["definition"]?.GetValue<string>(),
            Strs(data["synonyms"]), Strs(data["antonyms"]), forms, v.Region, related, v.LessonId, progress?.IsFavorite ?? false, ToDto(progress), collections);
    }

    public async Task SetFavoriteAsync(Guid userId, string id, bool favorite, CancellationToken ct)
    {
        var lang = await db.VocabularyEntries.Where(v => v.Id == id).Select(v => v.Language).FirstOrDefaultAsync(ct) ?? throw AppException.NotFound("Word");
        var p = await db.UserVocabularyProgress.FindAsync([userId, id], ct);
        if (p is null) { p = new UserVocabularyProgress { UserId = userId, VocabularyEntryId = id, Language = lang }; db.UserVocabularyProgress.Add(p); }
        p.IsFavorite = favorite;
        await db.SaveChangesAsync(ct);
    }

    /// <summary>Bidirectional dictionary: searches target words and translations in the source language.</summary>
    public async Task<List<DictionaryEntryDto>> DictionaryAsync(string from, string to, string q, CancellationToken ct)
    {
        if (!Languages.IsValid(from) || !Languages.IsValid(to) || from == to) throw AppException.Validation("from", "Choose two different supported languages");
        q = q.Trim();
        if (q.Length < 1) return [];
        var nq = AnswerEvaluator.Normalize(q, from);
        // Direction A: `to` is the target language of the entry; search translations written in `from`.
        var a = Visible().AsNoTracking().Include(v => v.Translations)
            .Where(v => v.Language == to && v.Translations.Any(t => t.Language == from && (t.NormalizedText == nq || t.NormalizedText.StartsWith(nq))));
        // Direction B: entry language is `from` (search headword), show translations into `to`.
        var b = Visible().AsNoTracking().Include(v => v.Translations)
            .Where(v => v.Language == from && (v.Text == q || v.Text.StartsWith(q)));
        var list = (await a.Take(25).ToListAsync(ct)).Concat(await b.Take(25).ToListAsync(ct)).DistinctBy(v => v.Id)
            // Most useful meaning first: exact matches, then beginner levels (A1 before C1), special senses
            // such as modal particles last (so "ja" leads with "yes", not the particle).
            .OrderBy(v => (v.Language == from ? v.Text == q : v.Translations.Any(t => t.Language == from && t.NormalizedText == nq)) ? 0 : 1)
            .ThenBy(v => v.Level ?? "Z")
            .ThenBy(v => v.Id.EndsWith("-particle", StringComparison.Ordinal) ? 1 : 0)
            .ToList();
        return list.Select(v =>
        {
            var showLang = v.Language == to ? from : to;
            var trs = v.Translations.Where(t => t.Language == showLang).OrderBy(t => t.Order).Select(t => t.Text).ToList();
            var data = L10n.Parse(v.DataJson) as JsonObject ?? [];
            var meaning = new DictionaryMeaningDto(trs.FirstOrDefault() ?? "", trs.Skip(1).ToList(), data["example"]?["t"]?.GetValue<string>(),
                L10n.Text(data["example"]?["translations"], showLang), v.Register, L10n.Text(data["notes"], showLang));
            return new DictionaryEntryDto(v.Id, v.Language, v.Text, v.Pos, v.Level, [meaning]);
        })
        .OrderBy(e => e.Text.Equals(q, StringComparison.OrdinalIgnoreCase) || e.Meanings.Any(m => AnswerEvaluator.Normalize(m.Translation, from) == nq) ? 0 : 1)
        .ThenBy(e => CefrLevels.Index(e.Level)).Take(30).ToList();
    }

    // ------------------------------------------------------------ collections

    public async Task<List<CollectionDto>> CollectionsAsync(Guid userId, CancellationToken ct) =>
        await db.VocabularyCollections.AsNoTracking().Where(c => c.UserId == userId).OrderBy(c => c.Name)
            .Select(c => new CollectionDto(c.Id, c.Name, c.TargetLanguage, c.Items.Count, c.CreatedAt, false)).ToListAsync(ct);

    public async Task<CollectionDto> CreateCollectionAsync(Guid userId, CreateCollectionRequest r, CancellationToken ct)
    {
        var name = r.Name.Trim();
        if (name.Length is < 1 or > 100) throw AppException.Validation("name", "Name must be 1–100 characters");
        if (!Languages.IsValid(r.TargetLanguage)) throw AppException.Validation("targetLanguage", "Unsupported language");
        if (await db.VocabularyCollections.CountAsync(c => c.UserId == userId, ct) >= 100) throw AppException.BadRequest("Collection limit reached");
        var c = new VocabularyCollection { UserId = userId, Name = name, TargetLanguage = r.TargetLanguage };
        db.VocabularyCollections.Add(c);
        await db.SaveChangesAsync(ct);
        return new CollectionDto(c.Id, c.Name, c.TargetLanguage, 0, c.CreatedAt, false);
    }

    private async Task<VocabularyCollection> Own(Guid userId, Guid id, CancellationToken ct) =>
        await db.VocabularyCollections.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId, ct) ?? throw AppException.NotFound("Collection");

    public async Task<CollectionDto> RenameCollectionAsync(Guid userId, Guid id, CreateCollectionRequest r, CancellationToken ct)
    {
        var c = await Own(userId, id, ct);
        var name = r.Name.Trim();
        if (name.Length is < 1 or > 100) throw AppException.Validation("name", "Name must be 1–100 characters");
        c.Name = name;
        await db.SaveChangesAsync(ct);
        return new CollectionDto(c.Id, c.Name, c.TargetLanguage, await db.VocabularyCollectionItems.CountAsync(i => i.CollectionId == id, ct), c.CreatedAt, false);
    }

    public async Task DeleteCollectionAsync(Guid userId, Guid id, CancellationToken ct)
    {
        db.VocabularyCollections.Remove(await Own(userId, id, ct));
        await db.SaveChangesAsync(ct);
    }

    public async Task SetCollectionItemAsync(Guid userId, Guid id, string vocabularyId, bool add, CancellationToken ct)
    {
        var c = await Own(userId, id, ct);
        var item = await db.VocabularyCollectionItems.FindAsync([id, vocabularyId], ct);
        if (add && item is null)
        {
            var lang = await db.VocabularyEntries.Where(v => v.Id == vocabularyId).Select(v => v.Language).FirstOrDefaultAsync(ct) ?? throw AppException.NotFound("Word");
            if (lang != c.TargetLanguage) throw AppException.Validation("vocabularyId", "Word language does not match the collection");
            db.VocabularyCollectionItems.Add(new VocabularyCollectionItem { CollectionId = id, VocabularyEntryId = vocabularyId });
        }
        else if (!add && item is not null) db.VocabularyCollectionItems.Remove(item);
        await db.SaveChangesAsync(ct);
    }
}
