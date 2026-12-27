using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public class GrammarService(IAppDbContext db, CatalogService catalog, IOptions<ContentOptions> content)
{
    private IQueryable<GrammarTopic> Visible() => content.Value.ServeDraft ? db.GrammarTopics : db.GrammarTopics.Where(g => g.Status == ContentStatus.Published);

    public async Task<List<GrammarTopicSummaryDto>> ListAsync(Guid userId, string courseId, string? level, string? q, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        var query = Visible().AsNoTracking().Where(g => g.TargetLanguage == e.TargetLanguage);
        if (!string.IsNullOrWhiteSpace(level)) query = query.Where(g => g.Level == level);
        var topics = await query.OrderBy(g => g.Level).ThenBy(g => g.Category).ThenBy(g => g.Id).ToListAsync(ct);
        // mastery: ≥ 80% correct on this topic's exercises (at least 3 attempts)
        var topicIds = topics.Select(t => t.Id).ToList();
        var stats = await db.ExerciseAttempts.Where(a => a.UserId == userId)
            .Join(db.Exercises.Where(x => x.GrammarTopicId != null && topicIds.Contains(x.GrammarTopicId!)), a => a.ExerciseId, x => x.Id, (a, x) => new { x.GrammarTopicId, a.Score })
            .GroupBy(x => x.GrammarTopicId).Select(g => new { Id = g.Key!, Count = g.Count(), Avg = g.Average(v => v.Score) }).ToListAsync(ct);
        var list = topics.Select(t =>
        {
            var s = stats.FirstOrDefault(x => x.Id == t.Id);
            return new GrammarTopicSummaryDto(t.Id, t.Level, t.Category, L10n.Get(t.TitleJson, e.InstructionLanguage), s is { Count: >= 3, Avg: >= 0.8 });
        });
        if (!string.IsNullOrWhiteSpace(q)) list = list.Where(t => t.Title.Contains(q, StringComparison.CurrentCultureIgnoreCase) || t.Category.Contains(q, StringComparison.OrdinalIgnoreCase));
        return list.ToList();
    }

    public async Task<GrammarTopicDto> GetAsync(Guid userId, string id, string courseId, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        var t = await Visible().AsNoTracking().FirstOrDefaultAsync(g => g.Id == id && g.TargetLanguage == e.TargetLanguage, ct) ?? throw AppException.NotFound("Grammar topic");
        var lang = e.InstructionLanguage;
        var c = L10n.Parse(t.ContentJson) as JsonObject ?? [];
        var exercises = await db.Exercises.AsNoTracking().Where(x => x.GrammarTopicId == id).OrderBy(x => x.Order).ToListAsync(ct);
        var relatedIds = (c["related"] as JsonArray ?? []).Select(x => x!.GetValue<string>()).ToList();
        var related = await db.GrammarTopics.AsNoTracking().Where(g => relatedIds.Contains(g.Id)).Select(g => new { g.Id, g.TitleJson }).ToListAsync(ct);
        return new GrammarTopicDto(t.Id, t.TargetLanguage, t.Level, t.Category, L10n.Get(t.TitleJson, lang), t.Status.ToString().ToLowerInvariant(),
            L10n.Text(c["explanation"], lang) ?? "",
            (c["rules"] as JsonArray ?? []).Select(r => new GrammarRuleDto(L10n.Text(r?["title"], lang) ?? "", L10n.Text(r?["body"], lang) ?? "", ContentMapper.Examples(r?["examples"], lang))).ToList(),
            (c["commonMistakes"] as JsonArray ?? []).Select(m => new CommonMistakeDto(m?["wrong"]?.GetValue<string>() ?? "", m?["right"]?.GetValue<string>() ?? "", L10n.Text(m?["explanation"], lang) ?? "")).ToList(),
            exercises.Select(x => ContentMapper.ResolveExercise(x, t.TargetLanguage, lang)).ToList(),
            related.Select(r => new RelatedDto(r.Id, L10n.Get(r.TitleJson, lang))).ToList());
    }
}

public class LibraryService(IAppDbContext db, CatalogService catalog, IOptions<ContentOptions> content, TimeProvider clock)
{
    private IQueryable<LibraryItem> Visible() => content.Value.ServeDraft ? db.LibraryItems : db.LibraryItems.Where(g => g.Status == ContentStatus.Published);

    public async Task<Paged<LibraryItemSummaryDto>> ListAsync(Guid userId, string courseId, string? kind, string? level, string? genre, int page, int pageSize, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var q = Visible().AsNoTracking().Where(i => i.TargetLanguage == e.TargetLanguage);
        if (!string.IsNullOrWhiteSpace(kind)) q = q.Where(i => i.Kind == kind);
        if (!string.IsNullOrWhiteSpace(level)) q = q.Where(i => i.Level == level);
        if (!string.IsNullOrWhiteSpace(genre)) q = q.Where(i => i.Genre == genre);
        var total = await q.CountAsync(ct);
        var items = await q.OrderBy(i => i.Level).ThenBy(i => i.Id).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        var ids = items.Select(i => i.Id).ToList();
        var progress = await db.LibraryProgress.AsNoTracking().Where(p => p.UserId == userId && ids.Contains(p.LibraryItemId)).ToDictionaryAsync(p => p.LibraryItemId, ct);
        return new Paged<LibraryItemSummaryDto>(items.Select(i =>
        {
            progress.TryGetValue(i.Id, out var p);
            var minutes = i.Kind == "reading" ? ContentMapper.ReadingMinutes(i.WordCount, i.Level) : Math.Max(1, i.WordCount / 100);
            return new LibraryItemSummaryDto(i.Id, i.Kind, i.Level, L10n.Get(i.TitleJson, e.InstructionLanguage), i.Genre, i.Topic, minutes, p?.Percent ?? 0, p?.Completed ?? false, p?.Bookmarked ?? false);
        }).ToList(), page, pageSize, total);
    }

    private async Task<(LibraryItem Item, CourseEnrollment E)> Load(Guid userId, string id, string courseId, string kind, CancellationToken ct)
    {
        var e = await catalog.RequireEnrollment(userId, courseId, ct);
        var item = await Visible().AsNoTracking().FirstOrDefaultAsync(i => i.Id == id && i.Kind == kind && i.TargetLanguage == e.TargetLanguage, ct) ?? throw AppException.NotFound("Item");
        return (item, e);
    }

    public async Task<ReadingDto> ReadingAsync(Guid userId, string id, string courseId, CancellationToken ct)
    {
        var (item, e) = await Load(userId, id, courseId, "reading", ct);
        return ContentMapper.Reading(L10n.Parse(item.ContentJson), e.InstructionLanguage, item.Level, item.Id) ?? throw AppException.NotFound("Item");
    }

    public async Task<ListeningDto> ListeningAsync(Guid userId, string id, string courseId, CancellationToken ct)
    {
        var (item, e) = await Load(userId, id, courseId, "listening", ct);
        var c = L10n.Parse(item.ContentJson) as JsonObject ?? [];
        var dialogue = ContentMapper.Dialogue(c, e.InstructionLanguage) ?? throw AppException.NotFound("Item");
        // Audio is synthesized on demand by the client (device TTS or /tts) per line; no recordings are claimed.
        return new ListeningDto(item.Id, item.Level, item.Genre, dialogue, ContentMapper.Questions(c["questions"], e.InstructionLanguage),
            dialogue.Lines.Select((_, i) => new ListeningAudioDto(i, null, null)).ToList(), true);
    }

    public async Task ProgressAsync(Guid userId, string id, LibraryProgressRequest r, CancellationToken ct)
    {
        var item = await db.LibraryItems.AsNoTracking().FirstOrDefaultAsync(i => i.Id == id, ct) ?? throw AppException.NotFound("Item");
        var p = await db.LibraryProgress.FindAsync([userId, id], ct);
        if (p is null) { p = new LibraryProgress { UserId = userId, LibraryItemId = id }; db.LibraryProgress.Add(p); }
        var wasCompleted = p.Completed;
        p.Percent = Math.Clamp(Math.Max(p.Percent, r.Percent), 0, 100);
        p.Completed |= r.Completed;
        if (r.Bookmarked is { } b) p.Bookmarked = b;
        p.UpdatedAt = clock.GetUtcNow().UtcDateTime;
        if (p.Completed && !wasCompleted)
        {
            var courseIds = await db.CourseEnrollments.Where(x => x.UserId == userId && x.TargetLanguage == item.TargetLanguage).Select(x => x.CourseId).FirstOrDefaultAsync(ct);
            db.XpTransactions.Add(new XpTransaction { UserId = userId, CourseId = courseIds, Amount = item.Kind == "reading" ? 15 : 12, Reason = "library_complete", SourceId = id, LocalDate = DateOnly.FromDateTime(DateTime.UtcNow) });
        }
        try { await db.SaveChangesAsync(ct); }
        catch (DbUpdateException) { /* duplicate completion XP from concurrent request — unique index protects; ignore */ }
    }
}

public class PracticeService(IAppDbContext db, CatalogService catalog, IOptions<ContentOptions> content, TimeProvider clock, IAiProvider ai)
{
    public async Task<PracticeSummaryDto> SummaryAsync(Guid userId, string courseId, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var completedLessons = ctx.Progress.Values.Where(p => p.Completed && !p.LessonId.StartsWith("test:")).Select(p => p.LessonId).ToList();
        var available = await db.Exercises.Where(x => x.LessonId != null && completedLessons.Contains(x.LessonId)).GroupBy(x => x.Skill).Select(g => new { g.Key, Count = g.Count() }).ToListAsync(ct);
        var skills = await db.UserSkillProgress.AsNoTracking().Where(s => s.UserId == userId && s.CourseId == courseId).ToListAsync(ct);
        var now = clock.GetUtcNow().UtcDateTime;
        var list = Skills.All.Select(s =>
        {
            var sp = skills.FirstOrDefault(x => x.Skill == s);
            var mastery = sp?.Mastery ?? 0;
            return new SkillMasteryDto(s, Math.Round(mastery, 3), available.FirstOrDefault(a => a.Key == s)?.Count ?? 0, sp is { Attempts: >= 5 } && mastery < 0.7);
        }).ToList();
        return new PracticeSummaryDto(list,
            await db.UserMistakes.CountAsync(m => m.UserId == userId && m.CourseId == courseId && m.ResolvedAt == null, ct),
            await db.UserVocabularyProgress.CountAsync(p => p.UserId == userId && p.Language == ctx.Enrollment.TargetLanguage && p.Reps > 0 && p.NextReviewAt <= now, ct));
    }

    /// <summary>Practice exercises drawn from completed lessons (or mistakes), weighted toward weak skills.</summary>
    public async Task<PracticeSessionDto> SessionAsync(Guid userId, string courseId, string skill, int limit, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        limit = Math.Clamp(limit, 5, 30);
        var lang = ctx.Enrollment.InstructionLanguage;
        var target = ctx.Enrollment.TargetLanguage;
        List<Exercise> pool;
        if (skill == "mistakes")
        {
            var ids = await db.UserMistakes.Where(m => m.UserId == userId && m.CourseId == courseId && m.ResolvedAt == null).OrderByDescending(m => m.Count).ThenByDescending(m => m.LastAt)
                .Select(m => m.ExerciseId).Take(limit).ToListAsync(ct);
            pool = await db.Exercises.AsNoTracking().Where(x => ids.Contains(x.Id)).ToListAsync(ct);
        }
        else
        {
            if (skill != "mixed" && !Skills.All.Contains(skill)) throw AppException.Validation("skill", "Unknown skill");
            var completed = ctx.Progress.Values.Where(p => p.Completed && !p.LessonId.StartsWith("test:")).Select(p => p.LessonId).ToList();
            if (completed.Count == 0)
            {
                // nothing completed yet → practise from the first open lessons of the learner's chosen level
                var start = CefrLevels.Index(ctx.Enrollment.CurrentLevel);
                completed = ctx.Snap.Sequence.Where(l => CatalogService.LessonAccessible(l) && CefrLevels.Index(l.Level) >= start).Take(3).Select(l => l.Id).ToList();
            }
            var q = db.Exercises.AsNoTracking().Where(x => x.LessonId != null && completed.Contains(x.LessonId) && x.Type != "flashcards");
            if (skill != "mixed") q = q.Where(x => x.Skill == skill);
            pool = await q.OrderBy(x => x.Id).Take(600).ToListAsync(ct);
            var settings = await db.UserSettings.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);
            if (settings is { SpeakingEnabled: false }) pool = pool.Where(x => x.Skill != "speaking").ToList();
            if (settings is { ListeningEnabled: false }) pool = pool.Where(x => x.Skill != "listening").ToList();
        }
        var rnd = new Random();
        var chosen = pool.OrderBy(_ => rnd.Next()).Take(limit).ToList();
        return new PracticeSessionDto(Guid.NewGuid(), skill, chosen.Select(x => ContentMapper.ResolveExercise(x, target, lang)).ToList());
    }

    public async Task<Paged<MistakeDto>> MistakesAsync(Guid userId, string courseId, int page, int pageSize, CancellationToken ct)
    {
        await catalog.RequireEnrollment(userId, courseId, ct);
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var q = db.UserMistakes.AsNoTracking().Where(m => m.UserId == userId && m.CourseId == courseId);
        var total = await q.CountAsync(ct);
        var items = await q.OrderBy(m => m.ResolvedAt != null).ThenByDescending(m => m.LastAt).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        return new Paged<MistakeDto>(items.Select(m => new MistakeDto(m.Id, m.ExerciseId, m.LessonId, m.Prompt, m.LastAnswer, m.CorrectAnswer, m.Skill, m.LastAt, m.Count, m.ResolvedAt != null)).ToList(), page, pageSize, total);
    }

    public async Task ResolveMistakeAsync(Guid userId, Guid id, CancellationToken ct)
    {
        var m = await db.UserMistakes.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId, ct) ?? throw AppException.NotFound("Mistake");
        m.ResolvedAt ??= clock.GetUtcNow().UtcDateTime;
        await db.SaveChangesAsync(ct);
    }

    /// <summary>Personalized daily plan: continue lesson, due reviews, mistakes, weak skills, library, AI.</summary>
    public async Task<List<RecommendationDto>> RecommendationsAsync(Guid userId, string courseId, string ui, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var summary = await SummaryAsync(userId, courseId, ct);
        var settings = await db.UserSettings.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);
        var goal = settings?.DailyGoalMinutes ?? 10;
        var lang = ctx.Enrollment.InstructionLanguage;
        var T = RecommendationText.For(ui);
        var list = new List<RecommendationDto>();
        var cont = CatalogService.ContinueLesson(ctx);
        if (cont is not null) list.Add(new("continue_lesson", T.Continue, L10n.Get(cont.TitleJson, lang), cont.EstimatedMinutes, cont.Id, 100));
        if (summary.DueReviews > 0) list.Add(new("review", T.Review, string.Format(T.ReviewSub, summary.DueReviews), Math.Clamp(summary.DueReviews / 4, 2, 10), null, 90));
        if (summary.Mistakes > 0) list.Add(new("mistakes", T.Mistakes, string.Format(T.MistakesSub, summary.Mistakes), 5, null, 70));
        foreach (var w in summary.Skills.Where(s => s.Weak && s.Available > 0).OrderBy(s => s.Mastery).Take(2))
            list.Add(new("weak_skill", T.Weak, w.Skill, 5, w.Skill, 60));
        var nextTestChapter = ctx.Snap.Levels.SelectMany(l => l.Chapters)
            .FirstOrDefault(c => CatalogService.ChapterDone(c, ctx) && c.Lessons.Any(l => l.Available) && !(ctx.Progress.TryGetValue(CatalogService.ChapterTestKey(c.Id), out var t) && t.Attempts > 0)
                && c.Lessons.Any(l => ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed));
        if (nextTestChapter is not null) list.Add(new("chapter_test", T.Test, L10n.Get(nextTestChapter.TitleJson, lang), 10, nextTestChapter.Id, 50));
        var preferred = Csv.Split(settings?.PreferredActivities);
        var hasReading = await db.LibraryItems.AnyAsync(i => i.TargetLanguage == ctx.Enrollment.TargetLanguage && i.Kind == "reading" && i.Level == ctx.Enrollment.CurrentLevel, ct);
        if (hasReading) list.Add(new("reading", T.Reading, ctx.Enrollment.CurrentLevel, 8, null, preferred.Contains("reading") ? 55 : 40));
        var hasListening = await db.LibraryItems.AnyAsync(i => i.TargetLanguage == ctx.Enrollment.TargetLanguage && i.Kind == "listening" && i.Level == ctx.Enrollment.CurrentLevel, ct);
        if (hasListening && settings?.ListeningEnabled != false) list.Add(new("listening", T.Listening, ctx.Enrollment.CurrentLevel, 6, null, preferred.Contains("listening") ? 55 : 35));
        if (settings?.SpeakingEnabled != false) list.Add(new("speaking", T.Speaking, ctx.Enrollment.CurrentLevel, 5, null, preferred.Contains("speaking") ? 50 : 30));
        if (ai.Enabled) list.Add(new("ai_tutor", T.Ai, T.AiSub, 10, null, 20)); // never recommend a disabled feature
        // Fit the plan into the daily goal: always keep top item, then add while time allows.
        var ordered = list.OrderByDescending(r => r.Priority).ToList();
        var plan = new List<RecommendationDto>();
        var minutes = 0;
        foreach (var r in ordered)
        {
            if (plan.Count > 0 && minutes + r.EstimatedMinutes > goal + 5 && plan.Count >= 2) continue;
            plan.Add(r); minutes += r.EstimatedMinutes;
        }
        return plan.Concat(ordered.Except(plan)).ToList();
    }
}

internal record RecommendationText(string Continue, string Review, string ReviewSub, string Mistakes, string MistakesSub, string Weak, string Test, string Reading, string Listening, string Speaking, string Ai, string AiSub)
{
    public static RecommendationText For(string ui) => ui switch
    {
        "de" => new("Weiterlernen", "Wiederholen", "{0} Wörter sind fällig", "Fehler üben", "{0} offene Fehler", "Schwäche stärken", "Kapiteltest", "Lesen", "Hören", "Sprechen üben", "KI-Tutor", "Ein kurzes Gespräch führen"),
        "tr" => new("Öğrenmeye devam et", "Tekrar et", "{0} kelimenin tekrar zamanı", "Hataları çalış", "{0} açık hata", "Zayıf beceriyi güçlendir", "Bölüm testi", "Okuma", "Dinleme", "Konuşma pratiği", "Yapay zekâ öğretmeni", "Kısa bir sohbet yap"),
        "bs" => new("Nastavi učiti", "Ponavljanje", "{0} riječi čeka ponavljanje", "Vježbaj greške", "{0} otvorenih grešaka", "Ojačaj slabu vještinu", "Test poglavlja", "Čitanje", "Slušanje", "Vježba govora", "AI tutor", "Vodi kratak razgovor"),
        "es" => new("Seguir aprendiendo", "Repasar", "{0} palabras para repasar", "Practicar errores", "{0} errores pendientes", "Refuerza un punto débil", "Prueba del capítulo", "Lectura", "Comprensión auditiva", "Práctica oral", "Tutor de IA", "Ten una conversación breve"),
        "fr" => new("Continuer à apprendre", "Réviser", "{0} mots à réviser", "Revoir vos erreurs", "{0} erreurs à revoir", "Renforcer un point faible", "Test du chapitre", "Lecture", "Compréhension orale", "Expression orale", "Tuteur IA", "Avoir une courte conversation"),
        _ => new("Continue learning", "Review", "{0} words are due", "Practice mistakes", "{0} open mistakes", "Strengthen a weak skill", "Chapter test", "Reading", "Listening", "Speaking practice", "AI tutor", "Have a short conversation"),
    };
}

public class StatisticsService(IAppDbContext db, GamificationService gamification)
{
    public async Task<StatisticsDto> GetAsync(Guid userId, string? courseId, string range, CancellationToken ct)
    {
        var today = await gamification.TodayFor(userId, ct);
        var days = range switch { "week" => 7, "month" => 30, "year" => 365, _ => 3650 };
        var from = today.AddDays(-(days - 1));
        var prevFrom = from.AddDays(-days);
        var activities = await db.DailyActivities.AsNoTracking().Where(a => a.UserId == userId && a.Date >= prevFrom).ToListAsync(ct);
        var cur = activities.Where(a => a.Date >= from).ToList();
        var prev = activities.Where(a => a.Date < from).ToList();
        var xpQ = db.XpTransactions.Where(x => x.UserId == userId);
        if (courseId is not null) xpQ = xpQ.Where(x => x.CourseId == courseId);
        var xpByDay = await xpQ.Where(x => x.LocalDate >= from).GroupBy(x => x.LocalDate).Select(g => new { g.Key, Xp = g.Sum(v => v.Amount) }).ToListAsync(ct);
        var lessonQ = db.UserLessonProgress.Where(p => p.UserId == userId && p.Completed && !p.LessonId.StartsWith("test:"));
        if (courseId is not null) lessonQ = lessonQ.Where(p => p.CourseId == courseId);
        var lessonIds = await lessonQ.Select(p => p.LessonId).ToListAsync(ct);
        var chaptersCompleted = 0;
        if (lessonIds.Count > 0)
        {
            var byChapter = await db.Lessons.Where(l => l.IsAuthored).GroupBy(l => l.ChapterId).Select(g => new { g.Key, Ids = g.Select(x => x.Id).ToList() }).ToListAsync(ct);
            var set = lessonIds.ToHashSet();
            chaptersCompleted = byChapter.Count(c => c.Ids.Count > 0 && c.Ids.All(set.Contains));
        }
        string? lang = courseId is null ? null : await db.Courses.Where(c => c.Id == courseId).Select(c => c.TargetLanguage).FirstOrDefaultAsync(ct);
        var vocab = db.UserVocabularyProgress.Where(p => p.UserId == userId && p.Reps > 0);
        if (lang is not null) vocab = vocab.Where(p => p.Language == lang);
        var skillsQ = db.UserSkillProgress.AsNoTracking().Where(s => s.UserId == userId);
        if (courseId is not null) skillsQ = skillsQ.Where(s => s.CourseId == courseId);
        var skills = await skillsQ.ToListAsync(ct);
        var mistakesQ = db.UserMistakes.AsNoTracking().Where(m => m.UserId == userId);
        if (courseId is not null) mistakesQ = mistakesQ.Where(m => m.CourseId == courseId);
        var mistakes = await mistakesQ.OrderByDescending(m => m.Count).Take(10).Select(m => new StatsMistake(m.Prompt, m.CorrectAnswer, m.Count)).ToListAsync(ct);
        var dailyCount = Math.Min(days, 90);
        var daily = Enumerable.Range(0, dailyCount).Select(i => today.AddDays(-(dailyCount - 1) + i)).Select(d =>
        {
            var a = cur.FirstOrDefault(x => x.Date == d);
            return new StatsDaily(d.ToString("yyyy-MM-dd"), (a?.Seconds ?? 0) / 60, xpByDay.FirstOrDefault(x => x.Key == d)?.Xp ?? a?.Xp ?? 0, a?.Lessons ?? 0);
        }).ToList();
        var exercises = cur.Sum(a => a.Exercises);
        var skillDtos = Skills.All.Select(s =>
        {
            var list = skills.Where(x => x.Skill == s).ToList();
            var attempts = list.Sum(x => x.Attempts);
            return new StatsSkill(s, attempts == 0 ? 0 : Math.Round(list.Sum(x => x.ScoreSum) / attempts, 3), list.Count == 0 ? 0 : Math.Round(list.Average(x => x.Mastery), 3), attempts);
        }).ToList();
        var streak = await db.UserStreaks.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);
        var levelsCompleted = await db.Certificates.CountAsync(c => c.UserId == userId && (courseId == null || c.CourseId == courseId), ct);
        return new StatisticsDto(courseId, range,
            new StatsTotals(cur.Sum(a => a.Seconds) / 60, lessonIds.Count, chaptersCompleted, levelsCompleted, await vocab.CountAsync(ct),
                await vocab.CountAsync(p => p.Stability >= 21, ct), exercises, exercises == 0 ? 0 : Math.Round((double)cur.Sum(a => a.Correct) / exercises, 3), xpByDay.Sum(x => x.Xp)),
            daily, skillDtos, GamificationService.ToDto(streak, today), mistakes,
            new StatsSummary(cur.Sum(a => a.Xp), prev.Sum(a => a.Xp), cur.Sum(a => a.Seconds) / 60, prev.Sum(a => a.Seconds) / 60));
    }
}
