using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Application.Services;

/// <summary>Languages, courses, enrollments and the learning path (progress-aware curriculum views).</summary>
public class CatalogService(IAppDbContext db, CurriculumCache curriculum)
{
    public const double ChapterUnlockRatio = 0.8;
    public static string ChapterTestKey(string chapterId) => $"test:{chapterId}";
    public static string LevelTestKey(string target, string level) => $"test:{target}-{level.ToLowerInvariant()}";

    public async Task<List<LanguageDto>> LanguagesAsync(string ui, CancellationToken ct) =>
        (await db.Languages.AsNoTracking().OrderBy(l => l.SortOrder).ToListAsync(ct))
        .Select(l => new LanguageDto(l.Code, l.NativeName, L10n.Get(l.NamesJson, ui) is { Length: > 0 } n ? n : l.NativeName, Csv.Split(l.SpecialCharacters), l.IsActive)).ToList();

    public async Task<Course> RequireCourse(string courseId, CancellationToken ct) =>
        await db.Courses.AsNoTracking().FirstOrDefaultAsync(c => c.Id == courseId && c.IsActive, ct) ?? throw AppException.NotFound("Course");

    public async Task<CourseEnrollment> RequireEnrollment(Guid userId, string courseId, CancellationToken ct) =>
        await db.CourseEnrollments.FirstOrDefaultAsync(e => e.UserId == userId && e.CourseId == courseId && !e.IsArchived, ct)
        ?? throw new AppException(403, "not_enrolled", "Not enrolled", "Enroll in the course first");

    private async Task<Dictionary<string, string>> LanguageNames(string ui, CancellationToken ct) =>
        (await db.Languages.AsNoTracking().ToListAsync(ct)).ToDictionary(l => l.Code, l => L10n.Get(l.NamesJson, ui) is { Length: > 0 } n ? n : l.NativeName);

    public async Task<CourseDto> ToCourseDto(Course c, string ui, bool enrolled, Dictionary<string, string>? names, CancellationToken ct)
    {
        names ??= await LanguageNames(ui, ct);
        var snap = await curriculum.GetAsync(c.TargetLanguage, ct);
        var levels = snap.Levels.Select(l => new CourseLevelInfo(l.Level, l.Chapters.Count, l.Lessons.Count(), l.Lessons.Count(x => x.Available))).ToList();
        var target = names.GetValueOrDefault(c.TargetLanguage, c.TargetLanguage);
        var instruction = names.GetValueOrDefault(c.InstructionLanguage, c.InstructionLanguage);
        return new CourseDto(c.Id, c.TargetLanguage, c.InstructionLanguage, target, CourseDescription(ui, target, instruction), levels, enrolled);
    }

    private static string CourseDescription(string ui, string target, string instruction) => ui switch
    {
        "de" => $"{target} lernen – Erklärungen auf {instruction}",
        "tr" => $"{target} öğrenin – açıklamalar {instruction} dilinde",
        "bs" => $"Učite {target} – objašnjenja na jeziku: {instruction}",
        "es" => $"Aprende {target.ToLowerInvariant()}: explicaciones en {instruction.ToLowerInvariant()}", // Spanish writes language names in lower case
        "fr" => $"Apprenez {FrenchArticle(target)} : explications en {instruction.ToLowerInvariant()}", // French: lower-case language names, article l’/le
        _ => $"Learn {target} — explained in {instruction}",
    };

    /// <summary>"anglais" → "l’anglais", "turc" → "le turc" (French needs the definite article before a language name).</summary>
    private static string FrenchArticle(string name)
    {
        var n = name.ToLowerInvariant();
        return n.Length > 0 && "aeiouéèêâîô".Contains(n[0]) ? $"l’{n}" : $"le {n}";
    }

    public async Task<List<CourseDto>> CoursesAsync(Guid? userId, string ui, CancellationToken ct)
    {
        var courses = await db.Courses.AsNoTracking().Where(c => c.IsActive).OrderBy(c => c.TargetLanguage).ThenBy(c => c.InstructionLanguage).ToListAsync(ct);
        var enrolled = userId is null ? [] : await db.CourseEnrollments.Where(e => e.UserId == userId && !e.IsArchived).Select(e => e.CourseId).ToListAsync(ct);
        var names = await LanguageNames(ui, ct);
        var result = new List<CourseDto>();
        foreach (var c in courses) result.Add(await ToCourseDto(c, ui, enrolled.Contains(c.Id), names, ct));
        return result;
    }

    public async Task<CourseEnrollment> EnrollAsync(Guid userId, string courseId, string startLevel, CancellationToken ct)
    {
        if (!CefrLevels.IsValid(startLevel)) throw AppException.Validation("startLevel", "Invalid CEFR level");
        var course = await RequireCourse(courseId, ct);
        var e = await db.CourseEnrollments.FirstOrDefaultAsync(x => x.UserId == userId && x.CourseId == courseId, ct);
        if (e is null)
        {
            e = new CourseEnrollment { UserId = userId, CourseId = course.Id, TargetLanguage = course.TargetLanguage, InstructionLanguage = course.InstructionLanguage, CurrentLevel = startLevel };
            db.CourseEnrollments.Add(e);
        }
        else
        {
            e.IsArchived = false;
            e.CurrentLevel = startLevel;
        }
        var user = await db.Users.FirstAsync(u => u.Id == userId, ct);
        user.ActiveEnrollmentId = e.Id;
        await db.SaveChangesAsync(ct);
        return e;
    }

    private async Task<CourseEnrollment> OwnEnrollment(Guid userId, Guid id, CancellationToken ct) =>
        await db.CourseEnrollments.FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId, ct) ?? throw AppException.NotFound("Enrollment");

    public async Task<EnrollmentDto> ActivateAsync(Guid userId, Guid enrollmentId, CancellationToken ct)
    {
        var e = await OwnEnrollment(userId, enrollmentId, ct);
        e.IsArchived = false;
        var user = await db.Users.FirstAsync(u => u.Id == userId, ct);
        user.ActiveEnrollmentId = e.Id;
        await db.SaveChangesAsync(ct);
        return ToEnrollmentDto(e, e.Id, await LoadContext(userId, e.CourseId, ct));
    }

    /// <summary>Manual level choice (learners may pick a different level than the placement result).</summary>
    public async Task<EnrollmentDto> SetLevelAsync(Guid userId, Guid enrollmentId, string level, CancellationToken ct)
    {
        if (!CefrLevels.IsValid(level)) throw AppException.Validation("startLevel", "Invalid CEFR level");
        var e = await OwnEnrollment(userId, enrollmentId, ct);
        e.CurrentLevel = level;
        e.LastLessonId = null;
        await db.SaveChangesAsync(ct);
        var activeId = await db.Users.Where(u => u.Id == userId).Select(u => u.ActiveEnrollmentId).FirstAsync(ct);
        return ToEnrollmentDto(e, activeId, await LoadContext(userId, e.CourseId, ct));
    }

    /// <summary>Leaves a course. Progress is kept (archived) unless <paramref name="purge"/> is set.</summary>
    public async Task RemoveEnrollmentAsync(Guid userId, Guid enrollmentId, bool purge, CancellationToken ct)
    {
        var e = await OwnEnrollment(userId, enrollmentId, ct);
        var user = await db.Users.FirstAsync(u => u.Id == userId, ct);
        if (purge)
        {
            await db.UserLessonProgress.Where(p => p.UserId == userId && p.CourseId == e.CourseId).ExecuteDeleteAsync(ct);
            await db.UserMistakes.Where(m => m.UserId == userId && m.CourseId == e.CourseId).ExecuteDeleteAsync(ct);
            db.CourseEnrollments.Remove(e);
        }
        else e.IsArchived = true;
        if (user.ActiveEnrollmentId == e.Id)
            user.ActiveEnrollmentId = await db.CourseEnrollments.Where(x => x.UserId == userId && x.Id != e.Id && !x.IsArchived)
                .OrderByDescending(x => x.LastActivityAt).Select(x => (Guid?)x.Id).FirstOrDefaultAsync(ct);
        await db.SaveChangesAsync(ct);
    }

    // ------------------------------------------------------------ progress views

    public record ProgressContext(CurriculumSnapshot Snap, CourseEnrollment Enrollment, Dictionary<string, UserLessonProgress> Progress);

    public async Task<ProgressContext> LoadContext(Guid userId, string courseId, CancellationToken ct)
    {
        var enrollment = await RequireEnrollment(userId, courseId, ct);
        var snap = await curriculum.GetAsync(enrollment.TargetLanguage, ct);
        var progress = await db.UserLessonProgress.AsNoTracking().Where(p => p.UserId == userId && p.CourseId == courseId).ToDictionaryAsync(p => p.LessonId, ct);
        return new ProgressContext(snap, enrollment, progress);
    }

    public static bool ChapterDone(ChapterMeta ch, ProgressContext ctx)
    {
        if (ctx.Progress.TryGetValue(ChapterTestKey(ch.Id), out var test) && test.Completed) return true;
        var available = ch.Lessons.Where(l => l.Available).ToList();
        if (available.Count == 0) return true; // nothing authored yet → never block progression
        var completed = available.Count(l => ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed);
        return completed >= Math.Ceiling(available.Count * ChapterUnlockRatio);
    }

    public static bool ChapterUnlocked(ChapterMeta ch, ProgressContext ctx)
    {
        var levelIdx = CefrLevels.Index(ch.Level);
        var current = CefrLevels.Index(ctx.Enrollment.CurrentLevel);
        if (levelIdx < current) return true;
        if (levelIdx > current) return false;
        var level = ctx.Snap.Level(ch.Level)!;
        var prev = level.Chapters.Where(c => c.Order < ch.Order).OrderByDescending(c => c.Order).FirstOrDefault();
        return prev is null || ChapterDone(prev, ctx) && ChapterUnlocked(prev, ctx);
    }

    public static bool LessonAccessible(LessonMeta l, ProgressContext ctx)
    {
        if (!l.Available) return false;
        if (ctx.Progress.TryGetValue(l.Id, out var p) && (p.Completed || p.Attempts > 0)) return true;
        var ch = ctx.Snap.Chapter(l.ChapterId);
        return ch is not null && ChapterUnlocked(ch, ctx);
    }

    private static string LessonStateOf(LessonMeta l, ProgressContext ctx)
    {
        ctx.Progress.TryGetValue(l.Id, out var p);
        if (p?.Completed == true) return "completed";
        if (!LessonAccessible(l, ctx)) return "locked";
        return p is { Attempts: > 0 } ? "in_progress" : "available";
    }

    public static LessonSummaryDto ToSummary(LessonMeta l, ProgressContext ctx, string lang)
    {
        ctx.Progress.TryGetValue(l.Id, out var p);
        return new LessonSummaryDto(l.Id, l.Order, l.Kind, L10n.Get(l.TitleJson, lang), l.TargetTitle, l.EstimatedMinutes, LessonStateOf(l, ctx),
            p is { Attempts: > 0 } ? Math.Round(p.BestScore, 3) : null, p?.Bookmarked ?? false, l.Available);
    }

    private static double Percent(int done, int total) => total == 0 ? 0 : Math.Round(100.0 * done / total, 1);

    private LevelOverviewDto LevelOverview(LevelMeta lv, ProgressContext ctx, string lang)
    {
        var lessons = lv.Lessons.ToList();
        var available = lessons.Count(l => l.Available);
        var completed = lessons.Count(l => ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed);
        var idx = CefrLevels.Index(lv.Level);
        var current = CefrLevels.Index(ctx.Enrollment.CurrentLevel);
        var state = idx < current ? "completed" : idx == current ? (completed > 0 ? "in_progress" : "available") : "locked";
        if (idx < current && completed < available) state = "available";
        ctx.Progress.TryGetValue(LevelTestKey(ctx.Snap.TargetLanguage, lv.Level), out var test);
        return new LevelOverviewDto(lv.Level, L10n.Get(lv.TitleJson, lang), L10n.Get(lv.DescriptionJson, lang), L10n.GetList(lv.ObjectivesJson, lang),
            lv.Chapters.Count, lessons.Count, available, completed, Percent(completed, available), state, test is { Attempts: > 0 } ? test.BestScore : null);
    }

    public EnrollmentDto ToEnrollmentDto(CourseEnrollment e, Guid? activeId, ProgressContext? ctx)
    {
        double percent = 0;
        string? cont = null;
        if (ctx is not null)
        {
            var available = ctx.Snap.Sequence.Count(l => l.Available);
            var done = ctx.Snap.Sequence.Count(l => l.Available && ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed);
            percent = Percent(done, available);
            cont = ContinueLesson(ctx)?.Id;
        }
        return new EnrollmentDto(e.Id, e.CourseId, e.TargetLanguage, e.InstructionLanguage, e.CurrentLevel, e.StartedAt, e.LastActivityAt, e.Id == activeId, percent, e.Xp, cont);
    }

    public static LessonMeta? ContinueLesson(ProgressContext ctx)
    {
        var start = CefrLevels.Index(ctx.Enrollment.CurrentLevel);
        if (ctx.Enrollment.LastLessonId is { } last && ctx.Snap.LessonsById.TryGetValue(last, out var lastMeta)
            && !(ctx.Progress.TryGetValue(last, out var lp) && lp.Completed) && lastMeta.Available)
            return lastMeta;
        return ctx.Snap.Sequence.FirstOrDefault(l => CefrLevels.Index(l.Level) >= start && l.Available
            && !(ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed) && LessonAccessible(l, ctx));
    }

    public async Task<CourseOverviewDto> OverviewAsync(Guid userId, string courseId, string ui, CancellationToken ct)
    {
        var ctx = await LoadContext(userId, courseId, ct);
        var course = await RequireCourse(courseId, ct);
        var lang = ctx.Enrollment.InstructionLanguage;
        var activeId = await db.Users.Where(u => u.Id == userId).Select(u => u.ActiveEnrollmentId).FirstAsync(ct);
        var cont = ContinueLesson(ctx);
        ContinueLessonDto? contDto = null;
        if (cont is not null)
        {
            var s = ToSummary(cont, ctx, lang);
            var ch = ctx.Snap.Chapter(cont.ChapterId)!;
            contDto = new ContinueLessonDto(s.Id, s.Order, s.Kind, s.Title, s.TargetTitle, s.EstimatedMinutes, s.State, s.BestScore, s.Bookmarked, s.Available,
                ch.Id, L10n.Get(ch.TitleJson, lang), cont.Level);
        }
        return new CourseOverviewDto(await ToCourseDto(course, ui, true, null, ct), ToEnrollmentDto(ctx.Enrollment, activeId, ctx),
            ctx.Snap.Levels.Select(l => LevelOverview(l, ctx, lang)).ToList(), contDto);
    }

    public async Task<LevelDetailDto> LevelAsync(Guid userId, string courseId, string level, CancellationToken ct)
    {
        var ctx = await LoadContext(userId, courseId, ct);
        var lv = ctx.Snap.Level(level) ?? throw AppException.NotFound("Level");
        var lang = ctx.Enrollment.InstructionLanguage;
        var chapters = lv.Chapters.Select(ch =>
        {
            var available = ch.Lessons.Count(l => l.Available);
            var done = ch.Lessons.Count(l => ctx.Progress.TryGetValue(l.Id, out var p) && p.Completed);
            var unlocked = ChapterUnlocked(ch, ctx);
            var state = available > 0 && done >= available ? "completed" : !unlocked ? "locked" : done > 0 ? "in_progress" : "available";
            ctx.Progress.TryGetValue(ChapterTestKey(ch.Id), out var test);
            return new ChapterDto(ch.Id, ch.Order, L10n.Get(ch.TitleJson, lang), L10n.Get(ch.DescriptionJson, lang), ch.Topic, L10n.GetList(ch.ObjectivesJson, lang),
                Percent(done, available), state,
                ch.Units.Select(u => new UnitDto(u.Id, u.Order, L10n.Get(u.TitleJson, lang), u.Lessons.Select(l => ToSummary(l, ctx, lang)).ToList())).ToList(),
                unlocked && available > 0, test is { Attempts: > 0 } ? test.BestScore : null);
        }).ToList();
        return new LevelDetailDto(LevelOverview(lv, ctx, lang), chapters);
    }
}
