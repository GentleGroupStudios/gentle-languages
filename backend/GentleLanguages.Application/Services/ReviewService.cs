using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Application.Services;

/// <summary>Spaced repetition (FSRS) review sessions.</summary>
public class ReviewService(IAppDbContext db, CatalogService catalog, GamificationService gamification, TimeProvider clock)
{
    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    public static readonly string[] Modes = ["due", "difficult", "recent", "forgotten", "favorites", "chapter", "collection", "mixed"];

    private IQueryable<UserVocabularyProgress> Learned(Guid userId, string lang) =>
        db.UserVocabularyProgress.Where(p => p.UserId == userId && p.Language == lang && p.Reps > 0);

    public async Task<ReviewSummaryDto> SummaryAsync(Guid userId, string courseId, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        var now = Now;
        var learned = Learned(userId, e.TargetLanguage);
        var forecastEnd = now.Date.AddDays(7);
        var upcoming = await learned.Where(p => p.NextReviewAt != null && p.NextReviewAt < forecastEnd).Select(p => p.NextReviewAt!.Value).ToListAsync(ct);
        var forecast = Enumerable.Range(0, 7).Select(i => now.Date.AddDays(i))
            .Select(d => new ForecastDay(d.ToString("yyyy-MM-dd"), upcoming.Count(x => x.Date == d || (d == now.Date && x < d)))).ToList();
        return new ReviewSummaryDto(
            Due: await learned.CountAsync(p => p.NextReviewAt <= now, ct),
            Difficult: await learned.CountAsync(p => p.Difficulty >= 7 || p.Lapses >= 2, ct),
            Recent: await learned.CountAsync(p => p.FirstLearnedAt >= now.AddDays(-7), ct),
            Forgotten: await learned.CountAsync(p => p.State == CardState.Relearning, ct),
            Favorites: await db.UserVocabularyProgress.CountAsync(p => p.UserId == userId && p.Language == e.TargetLanguage && p.IsFavorite, ct),
            Learned: await learned.CountAsync(ct),
            Total: await db.VocabularyEntries.CountAsync(v => v.Language == e.TargetLanguage, ct),
            NextDueAt: await learned.Where(p => p.NextReviewAt > now).OrderBy(p => p.NextReviewAt).Select(p => p.NextReviewAt).FirstOrDefaultAsync(ct),
            Forecast: forecast);
    }

    public async Task<ReviewSessionDto> SessionAsync(Guid userId, string courseId, string mode, string? chapterId, Guid? collectionId, int limit, CancellationToken ct)
    {
        if (!Modes.Contains(mode)) throw AppException.Validation("mode", "Unknown review mode");
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        limit = Math.Clamp(limit, 5, 50);
        var now = Now;
        var lang = e.TargetLanguage;
        IQueryable<string> ids = mode switch
        {
            "due" => Learned(userId, lang).Where(p => p.NextReviewAt <= now).OrderBy(p => p.NextReviewAt).Select(p => p.VocabularyEntryId),
            "difficult" => Learned(userId, lang).OrderByDescending(p => p.Difficulty + p.Lapses).Select(p => p.VocabularyEntryId),
            "recent" => Learned(userId, lang).Where(p => p.FirstLearnedAt >= now.AddDays(-7)).OrderByDescending(p => p.FirstLearnedAt).Select(p => p.VocabularyEntryId),
            "forgotten" => Learned(userId, lang).Where(p => p.State == CardState.Relearning || p.Lapses > 0).OrderByDescending(p => p.LastReviewAt).Select(p => p.VocabularyEntryId),
            "favorites" => db.UserVocabularyProgress.Where(p => p.UserId == userId && p.Language == lang && p.IsFavorite).Select(p => p.VocabularyEntryId),
            "chapter" => db.VocabularyEntries.Where(v => v.Language == lang && v.ChapterId == chapterId).Select(v => v.Id),
            "collection" => db.VocabularyCollectionItems.Where(i => i.CollectionId == collectionId && db.VocabularyCollections.Any(c => c.Id == collectionId && c.UserId == userId)).Select(i => i.VocabularyEntryId),
            _ => Learned(userId, lang).OrderBy(p => p.NextReviewAt).Select(p => p.VocabularyEntryId),
        };
        if (mode == "chapter" && string.IsNullOrWhiteSpace(chapterId)) throw AppException.Validation("chapterId", "Required for chapter mode");
        if (mode == "collection" && collectionId is null) throw AppException.Validation("collectionId", "Required for collection mode");
        var selected = await ids.Take(limit).ToListAsync(ct);
        var entries = await db.VocabularyEntries.AsNoTracking().Include(v => v.Translations).Where(v => selected.Contains(v.Id)).ToListAsync(ct);
        var levels = entries.Select(v => v.Level).Distinct().ToList();
        var pool = await db.VocabularyEntries.AsNoTracking().Include(v => v.Translations).Where(v => v.Language == lang && levels.Contains(v.Level)).OrderBy(v => v.Id).Take(400).ToListAsync(ct);
        var progress = await db.UserVocabularyProgress.AsNoTracking().Where(p => p.UserId == userId && selected.Contains(p.VocabularyEntryId)).ToDictionaryAsync(p => p.VocabularyEntryId, ct);
        var session = new ReviewSession { UserId = userId, CourseId = courseId, Mode = mode, ItemCount = entries.Count };
        db.ReviewSessions.Add(session);
        await db.SaveChangesAsync(ct);
        var rnd = new Random(session.Id.GetHashCode());
        var items = selected.Select(id => entries.FirstOrDefault(v => v.Id == id)).Where(v => v is not null).Select(v =>
        {
            progress.TryGetValue(v!.Id, out var p);
            // weaker memories get recognition, stronger ones get recall
            var exMode = p is null || p.Stability < 3 ? (rnd.Next(2) == 0 ? "mc" : "reverse") : "recall";
            var samePos = pool.Where(x => x.Pos == v.Pos).ToList();
            return new ReviewItemDto(v.Id, ContentMapper.Brief(v, e.InstructionLanguage),
                ContentMapper.VocabularyExercise(v, samePos.Count >= 4 ? samePos : pool, e.InstructionLanguage, exMode, rnd), VocabularyService.ToDto(p));
        }).ToList();
        return new ReviewSessionDto(session.Id, mode, items);
    }

    public async Task<ReviewAnswersResultDto> AnswerAsync(Guid userId, ReviewAnswersRequest req, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, req.CourseId, ct);
        var keys = req.Answers.Select(a => a.IdempotencyKey).ToList();
        var done = await db.ReviewLogs.Where(l => l.UserId == userId && keys.Contains(l.IdempotencyKey)).Select(l => l.IdempotencyKey).ToListAsync(ct);
        var fresh = req.Answers.Where(a => !done.Contains(a.IdempotencyKey) && a.Rating is >= 1 and <= 4).DistinctBy(a => a.IdempotencyKey).Take(200).ToList();
        var vocabIds = fresh.Select(a => a.VocabularyId).Distinct().ToList();
        var valid = await db.VocabularyEntries.Where(v => vocabIds.Contains(v.Id) && v.Language == e.TargetLanguage).Select(v => v.Id).ToListAsync(ct);
        var states = await db.UserVocabularyProgress.Where(p => p.UserId == userId && vocabIds.Contains(p.VocabularyEntryId)).ToListAsync(ct);
        var updated = new List<UserVocabularyProgress>();
        foreach (var a in fresh.Where(a => valid.Contains(a.VocabularyId)).OrderBy(a => a.AnsweredAt))
        {
            var st = states.FirstOrDefault(s => s.VocabularyEntryId == a.VocabularyId);
            if (st is null) { st = new UserVocabularyProgress { UserId = userId, VocabularyEntryId = a.VocabularyId, Language = e.TargetLanguage }; db.UserVocabularyProgress.Add(st); states.Add(st); }
            var before = st.State;
            var at = a.AnsweredAt > Now || a.AnsweredAt < Now.AddDays(-30) ? Now : a.AnsweredAt; // offline answers keep their time, within bounds
            LessonService.ApplyReview(st, a.Rating, at);
            db.ReviewLogs.Add(new ReviewLog
            {
                UserId = userId, VocabularyEntryId = a.VocabularyId, IdempotencyKey = a.IdempotencyKey, Rating = a.Rating, ReviewedAt = at,
                StateBefore = before, StabilityAfter = st.Stability, DifficultyAfter = st.Difficulty, TimeMs = Math.Clamp(a.TimeMs, 0, 600_000),
            });
            updated.Add(st);
        }
        var session = await db.ReviewSessions.FirstOrDefaultAsync(s => s.Id == req.SessionId && s.UserId == userId, ct);
        if (session is not null) session.CompletedAt ??= Now;
        var grants = fresh.Where(a => valid.Contains(a.VocabularyId)).Select(a => new XpGrant("review", a.IdempotencyKey, a.Rating >= 3 ? 2 : 1)).ToList();
        var seconds = Math.Min(fresh.Sum(a => Math.Clamp(a.TimeMs, 0, 60_000)) / 1000, 3600);
        var activity = await gamification.RecordAsync(new ActivityInput(userId, req.CourseId, grants, seconds, 0, fresh.Count, fresh.Count(a => a.Rating >= 3), updated.Count), ct);
        await db.SaveChangesAsync(ct);
        return new ReviewAnswersResultDto(updated.DistinctBy(u => u.VocabularyEntryId).Select(u => new ReviewUpdate(u.VocabularyEntryId, VocabularyService.ToDto(u)!)).ToList(), activity.XpEarned, activity.Streak);
    }
}
