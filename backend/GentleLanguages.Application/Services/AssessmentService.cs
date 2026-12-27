using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Application.Services;

/// <summary>Placement tests, chapter tests, level tests, internal completion certificates.</summary>
public class AssessmentService(IAppDbContext db, CatalogService catalog, LessonService lessons, GamificationService gamification, TimeProvider clock)
{
    private static readonly string[] Gradable = ["choice", "cloze", "input", "order", "match", "categorize"];

    private const int PlacementPerLevel = 5;

    /// <summary>Item types allowed in the placement test, easiest first (recognition before production).</summary>
    private static readonly Dictionary<string, int> PlacementRank = new()
    {
        ["multiple_choice_translation"] = 0, ["image_to_word"] = 1, ["reverse_translation"] = 2, ["word_matching"] = 3,
        ["article_selection"] = 4, ["vocabulary_in_context"] = 5, ["correct_sentence_selection"] = 6, ["word_ordering"] = 7,
        ["tense_selection"] = 8, ["case_selection"] = 9, ["synonym_selection"] = 10, ["true_false"] = 11, ["mc_comprehension"] = 12,
        ["definition_matching"] = 13, ["antonym_selection"] = 14, ["sentence_ordering"] = 15,
    };

    private static int SkillRank(string skill) => skill switch { "vocabulary" => 0, "grammar" => 1, "reading" => 2, _ => 3 };
    public const string CertificateDisclaimer = "Internal course completion certificate. This is not an officially recognized CEFR language qualification.";

    private async Task<List<Exercise>> Pool(string target, IEnumerable<string> lessonIds, CancellationToken ct)
    {
        var ids = lessonIds.ToList();
        return await db.Exercises.AsNoTracking()
            .Where(x => x.LessonId != null && ids.Contains(x.LessonId) && Gradable.Contains(x.Archetype) && x.Type != "flashcards" && x.TargetLanguage == target)
            .ToListAsync(ct);
    }

    /// <summary>Picks a skill-balanced sample.</summary>
    private static List<Exercise> Balanced(List<Exercise> pool, int count, Random rnd) =>
        pool.GroupBy(x => x.Skill)
            .SelectMany(g => g.OrderBy(_ => rnd.Next()).Select((x, i) => (x, i)))
            .OrderBy(t => t.i).ThenBy(_ => rnd.Next()).Take(count).Select(t => t.x).ToList();

    private async Task<AssessmentDto> Create(Guid userId, string kind, CourseEnrollment e, string? level, string? chapterId, string title, int? minutes, double pass, List<Exercise> chosen, CancellationToken ct)
    {
        if (chosen.Count == 0) throw AppException.NotFound("Assessment content");
        var a = new Assessment { UserId = userId, Kind = kind, CourseId = e.CourseId, Level = level, ChapterId = chapterId, ExerciseIds = Csv.Join(chosen.Select(x => x.Id)), PassScore = pass };
        db.Assessments.Add(a);
        await db.SaveChangesAsync(ct);
        var sections = chosen.GroupBy(x => (x.Level, x.Skill)).OrderBy(g => CefrLevels.Index(g.Key.Level))
            .Select(g => new AssessmentSectionDto(g.Key.Skill, g.Key.Level, g.Select(x => ContentMapper.ResolveExercise(x, e.TargetLanguage, e.InstructionLanguage)).ToList())).ToList();
        return new AssessmentDto(a.Id, kind, e.CourseId, level, chapterId, title, minutes, pass, sections);
    }

    public async Task<AssessmentDto> PlacementAsync(Guid userId, string courseId, CancellationToken ct)
    {
        // Placement does not require enrollment yet: create a temporary context from the course.
        var course = await catalog.RequireCourse(courseId, ct);
        var e = await db.CourseEnrollments.FirstOrDefaultAsync(x => x.UserId == userId && x.CourseId == courseId, ct)
                ?? new CourseEnrollment { UserId = userId, CourseId = course.Id, TargetLanguage = course.TargetLanguage, InstructionLanguage = course.InstructionLanguage };
        var lessonRows = await db.Lessons.AsNoTracking().Where(l => l.TargetLanguage == course.TargetLanguage && l.IsAuthored).Select(l => new { l.Id, l.Level }).ToListAsync(ct);
        var rnd = new Random();
        var chosen = new List<Exercise>();
        // Easy first, harder later: only quick objective items (pick / match / order; no typing, writing,
        // speaking or listening), 5 per level strictly A1 → C1, and the easiest item types first in each level.
        // The client stops after the first level scored below 60% (unanswered items count as wrong).
        foreach (var level in CefrLevels.All)
        {
            var pool = (await Pool(course.TargetLanguage, lessonRows.Where(l => l.Level == level).Select(l => l.Id), ct))
                .Where(x => PlacementRank.ContainsKey(x.Type)).ToList();
            var pick = pool.GroupBy(x => x.Type).OrderBy(g => PlacementRank[g.Key])
                .SelectMany(g => g.OrderBy(x => x.Difficulty).ThenBy(_ => rnd.Next()).Take(2))
                .Take(PlacementPerLevel).ToList();
            if (pick.Count < PlacementPerLevel) pick.AddRange(pool.Except(pick).OrderBy(_ => rnd.Next()).Take(PlacementPerLevel - pick.Count));
            chosen.AddRange(pick.OrderBy(x => SkillRank(x.Skill)).ThenBy(x => PlacementRank[x.Type]).ThenBy(x => x.Difficulty));
        }
        var title = e.InstructionLanguage switch { "de" => "Einstufungstest", "tr" => "Seviye belirleme sınavı", "bs" => "Test za određivanje nivoa", "es" => "Prueba de nivel", "fr" => "Test de niveau", _ => "Placement test" };
        return await Create(userId, "placement", e, null, null, title, 15, 0.6, chosen, ct);
    }

    public async Task<AssessmentDto> ChapterTestAsync(Guid userId, string chapterId, string courseId, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var ch = ctx.Snap.Chapter(chapterId) ?? throw AppException.NotFound("Chapter");
        var pool = await Pool(ctx.Enrollment.TargetLanguage, ch.Lessons.Where(l => l.Available).Select(l => l.Id), ct);
        var title = L10n.Get(ch.TitleJson, ctx.Enrollment.InstructionLanguage);
        return await Create(userId, "chapter_test", ctx.Enrollment, ch.Level, ch.Id, title, 15, 0.7, Balanced(pool, 15, new Random()), ct);
    }

    public async Task<AssessmentDto> LevelTestAsync(Guid userId, string level, string courseId, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var lv = ctx.Snap.Level(level) ?? throw AppException.NotFound("Level");
        var pool = await Pool(ctx.Enrollment.TargetLanguage, lv.Lessons.Where(l => l.Available).Select(l => l.Id), ct);
        return await Create(userId, "level_test", ctx.Enrollment, level, null, $"{level} — {L10n.Get(lv.TitleJson, ctx.Enrollment.InstructionLanguage)}", 40, 0.7, Balanced(pool, 30, new Random()), ct);
    }

    public async Task<AssessmentResultDto> SubmitAsync(Guid userId, Guid assessmentId, LessonAttemptRequest req, CancellationToken ct)
    {
        var existing = await db.LessonAttempts.AsNoTracking().FirstOrDefaultAsync(a => a.Id == req.AttemptId, ct);
        if (existing is not null)
        {
            if (existing.UserId != userId) throw AppException.Conflict("conflict", "Attempt id already used");
            return System.Text.Json.JsonSerializer.Deserialize<AssessmentResultDto>(existing.ResultJson, L10n.Json)!;
        }
        var a = await db.Assessments.AsNoTracking().FirstOrDefaultAsync(x => x.Id == assessmentId && x.UserId == userId, ct) ?? throw AppException.NotFound("Assessment");
        var course = await catalog.RequireCourse(a.CourseId, ct);
        var ids = Csv.Split(a.ExerciseIds);
        var exercises = (await db.Exercises.AsNoTracking().Where(x => ids.Contains(x.Id)).ToListAsync(ct))
            .ToDictionary(x => x.Id, x => ContentMapper.ResolveExercise(x, course.TargetLanguage, course.InstructionLanguage));
        var graded = await lessons.GradeAsync(userId, a.CourseId, req.AttemptId, exercises, req.Answers, null, scheduleVocabulary: false, ct);
        var firsts = graded.Where(g => !g.IsRetry && g.Result.Graded).ToList();
        // unanswered items count as wrong
        double score = ids.Count == 0 ? 0 : Math.Round(firsts.Sum(g => g.Result.Score) / ids.Count, 4);
        var passed = score >= a.PassScore;

        var skillBreakdown = firsts.GroupBy(g => g.Exercise["skill"]?.GetValue<string>() ?? "")
            .Select(g => new SkillScore(g.Key, Math.Round(g.Average(x => x.Result.Score), 3), g.Count())).ToList();
        var levelBreakdown = firsts.GroupBy(g => g.Exercise["level"]?.GetValue<string>() ?? "")
            .OrderBy(g => CefrLevels.Index(g.Key)).Select(g => new LevelScore(g.Key, Math.Round(g.Average(x => x.Result.Score), 3), g.Count())).ToList();

        string? recommended = null;
        var lang = course.InstructionLanguage;
        var recs = new List<string>();
        foreach (var s in skillBreakdown.Where(s => s.Score < 0.6)) recs.Add(AssessmentText.Weak(lang, s.Skill));
        Guid? certificateId = null;
        var grants = new List<XpGrant>();
        var now = clock.GetUtcNow().UtcDateTime;

        if (a.Kind == "placement")
        {
            // First level with < 60% becomes the starting level; all passed → C1.
            recommended = "A1";
            foreach (var lv in CefrLevels.All)
            {
                var ls = levelBreakdown.FirstOrDefault(x => x.Level == lv);
                if (ls is null || ls.Score < 0.6) { recommended = lv; break; }
                recommended = lv == "C1" ? "C1" : CefrLevels.All[CefrLevels.Index(lv) + 1];
            }
            grants.Add(new XpGrant("placement", req.AttemptId.ToString(), 20));
        }
        else
        {
            var key = a.Kind == "chapter_test" ? CatalogService.ChapterTestKey(a.ChapterId!) : CatalogService.LevelTestKey(course.TargetLanguage, a.Level!);
            var p = await db.UserLessonProgress.FindAsync([userId, a.CourseId, key], ct);
            if (p is null) { p = new UserLessonProgress { UserId = userId, CourseId = a.CourseId, LessonId = key }; db.UserLessonProgress.Add(p); }
            p.Attempts++; p.LastAttemptAt = now; p.BestScore = Math.Max(p.BestScore, score);
            if (passed && !p.Completed) { p.Completed = true; p.CompletedAt = now; }
            grants.Add(new XpGrant(a.Kind, req.AttemptId.ToString(), (int)Math.Round(score * (a.Kind == "chapter_test" ? 40 : 100))));
            if (passed && a.Kind == "level_test")
            {
                if (!await db.Certificates.AnyAsync(c => c.UserId == userId && c.CourseId == a.CourseId && c.Level == a.Level, ct))
                {
                    var cert = new Certificate { UserId = userId, CourseId = a.CourseId, Level = a.Level!, Score = score };
                    db.Certificates.Add(cert);
                    certificateId = cert.Id;
                }
                var e = await db.CourseEnrollments.FirstOrDefaultAsync(x => x.UserId == userId && x.CourseId == a.CourseId, ct);
                if (e is not null && e.CurrentLevel == a.Level && a.Level != "C1") e.CurrentLevel = CefrLevels.All[CefrLevels.Index(a.Level!) + 1];
            }
            if (!passed) recs.Add(AssessmentText.Retry(lang));
        }

        var (listening, speaking) = LessonService.SkillCounts(graded);
        var seconds = (int)Math.Clamp((req.CompletedAt - req.StartedAt).TotalSeconds, 0, Math.Max(60, graded.Count * 120));
        var activity = await gamification.RecordAsync(new ActivityInput(userId, a.CourseId, grants, seconds, 0, firsts.Count, firsts.Count(g => g.Result.Accepted), 0, listening, speaking), ct);
        var result = new AssessmentResultDto(req.AttemptId, score, passed, skillBreakdown, levelBreakdown, recommended, recs, certificateId, activity.XpEarned);
        db.LessonAttempts.Add(new LessonAttempt
        {
            Id = req.AttemptId, UserId = userId, CourseId = a.CourseId, AssessmentId = a.Id,
            Mode = a.Kind switch { "placement" => AttemptMode.Placement, "chapter_test" => AttemptMode.ChapterTest, "level_test" => AttemptMode.LevelTest, _ => AttemptMode.PracticeExam },
            StartedAt = req.StartedAt, CompletedAt = req.CompletedAt, DurationSeconds = seconds, Score = score, Accuracy = score,
            CorrectCount = firsts.Count(g => g.Result.Accepted), TotalCount = ids.Count, XpEarned = activity.XpEarned, ResultJson = L10n.Serialize(result),
        });
        await db.SaveChangesAsync(ct);
        return result;
    }

    public async Task<List<CertificateDto>> CertificatesAsync(Guid userId, CancellationToken ct)
    {
        var user = await db.Users.AsNoTracking().FirstAsync(u => u.Id == userId, ct);
        var ui = await db.UserSettings.Where(s => s.UserId == userId).Select(s => s.InterfaceLanguage).FirstOrDefaultAsync(ct) ?? "en";
        var names = await db.Languages.AsNoTracking().ToDictionaryAsync(l => l.Code, l => L10n.Get(l.NamesJson, ui), ct);
        var certs = await db.Certificates.AsNoTracking().Where(c => c.UserId == userId).OrderByDescending(c => c.IssuedAt).ToListAsync(ct);
        return certs.Select(c => new CertificateDto(c.Id, user.DisplayName, names.GetValueOrDefault(c.CourseId.Split('-')[0], c.CourseId), c.Level, c.Score, c.IssuedAt, CertificateDisclaimer)).ToList();
    }
}

internal static class AssessmentText
{
    public static string Weak(string lang, string skill) => lang switch
    {
        "de" => $"Übe mehr im Bereich: {skill}",
        "tr" => $"Şu alanda daha fazla pratik yapın: {skill}",
        "bs" => $"Više vježbajte oblast: {skill}",
        "es" => $"Practica más: {skill}",
        "fr" => $"Entraînez-vous davantage : {skill}",
        _ => $"Practise more: {skill}",
    };
    public static string Retry(string lang) => lang switch
    {
        "de" => "Wiederhole die Lektionen dieses Abschnitts und versuche es erneut – du kannst den Test jederzeit wiederholen.",
        "tr" => "Bu bölümün derslerini tekrar edin ve yeniden deneyin – testi istediğiniz zaman tekrarlayabilirsiniz.",
        "bs" => "Ponovite lekcije ovog dijela i pokušajte ponovo – test možete ponoviti bilo kada.",
        "es" => "Repasa las lecciones de esta sección y vuelve a intentarlo: puedes repetir la prueba cuando quieras.",
        "fr" => "Révisez les leçons de cette section et réessayez : vous pouvez repasser le test à tout moment.",
        _ => "Review this section's lessons and try again — you can retake the test at any time.",
    };
}
