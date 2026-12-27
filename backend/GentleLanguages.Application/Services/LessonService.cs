using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public record GradedAnswer(string ExerciseId, JsonObject Exercise, EvaluationResult Result, int TimeMs, bool IsRetry);

public class LessonService(
    IAppDbContext db, CatalogService catalog, CurriculumCache curriculum, GamificationService gamification,
    IOptions<ContentOptions> content, TimeProvider clock)
{
    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private static readonly Fsrs Scheduler = new();

    public async Task<Lesson> RequireLesson(string lessonId, CancellationToken ct)
    {
        var l = await db.Lessons.AsNoTracking().FirstOrDefaultAsync(x => x.Id == lessonId, ct) ?? throw AppException.NotFound("Lesson");
        if (!l.IsAuthored || (!content.Value.ServeDraft && l.Status != ContentStatus.Published)) throw AppException.NotFound("Lesson");
        return l;
    }

    public async Task<List<VocabularyBriefDto>> VocabularyBriefs(IEnumerable<string> ids, string lang, CancellationToken ct)
    {
        var list = ids.Distinct().ToList();
        if (list.Count == 0) return [];
        var entries = await db.VocabularyEntries.AsNoTracking().Include(v => v.Translations).Where(v => list.Contains(v.Id)).ToListAsync(ct);
        return list.Select(id => entries.FirstOrDefault(e => e.Id == id)).Where(e => e is not null).Select(e => ContentMapper.Brief(e!, lang)).ToList();
    }

    public async Task<LessonDto> BuildLessonDto(Lesson l, CourseEnrollment enrollment, CatalogService.ProgressContext? ctx, CancellationToken ct)
    {
        var lang = enrollment.InstructionLanguage;
        var c = L10n.Parse(l.ContentJson) as JsonObject ?? [];
        var exercises = await db.Exercises.AsNoTracking().Where(e => e.LessonId == l.Id).OrderBy(e => e.Order).ToListAsync(ct);
        var vocabIds = (c["vocabularyIds"] as JsonArray ?? []).Select(x => x!.GetValue<string>());
        GrammarNoteDto? grammar = null;
        if (c["grammarNote"] is JsonObject g)
        {
            var topicId = g["topicId"]?.GetValue<string>() ?? "";
            var title = await db.GrammarTopics.Where(t => t.Id == topicId).Select(t => t.TitleJson).FirstOrDefaultAsync(ct);
            grammar = new GrammarNoteDto(topicId, L10n.Get(title, lang), L10n.Text(g["summary"], lang) ?? "", ContentMapper.Examples(g["examples"], lang));
        }
        var snap = ctx?.Snap ?? await curriculum.GetAsync(l.TargetLanguage, ct);
        var next = snap.Sequence.FirstOrDefault(x => x.Sequence > l.Sequence && x.Available);
        var bookmarked = ctx?.Progress.TryGetValue(l.Id, out var p) == true && p.Bookmarked;
        return new LessonDto(l.Id, enrollment.CourseId, l.Level, l.ChapterId, l.UnitId, l.Order, l.Kind, L10n.Get(l.TitleJson, lang), l.TargetTitle, l.EstimatedMinutes,
            l.Status.ToString().ToLowerInvariant(), l.Version, L10n.Text(c["intro"], lang), L10n.GetList(l.ObjectivesJson, lang), L10n.Text(c["culturalNote"], lang),
            await VocabularyBriefs(vocabIds, lang, ct), grammar, ContentMapper.Dialogue(c["dialogue"], lang), ContentMapper.Reading(c["reading"], lang, l.Level),
            exercises.Select(e => ContentMapper.ResolveExercise(e, l.TargetLanguage, lang)).ToList(), next?.Id, bookmarked);
    }

    public async Task<LessonDto> GetAsync(Guid userId, string lessonId, string courseId, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var lesson = await RequireLesson(lessonId, ct);
        if (lesson.TargetLanguage != ctx.Enrollment.TargetLanguage) throw AppException.NotFound("Lesson");
        // No progression gate: any published lesson of any level is open to every enrolled learner.
        if (!ctx.Snap.LessonsById.TryGetValue(lessonId, out var meta) || !CatalogService.LessonAccessible(meta))
            throw AppException.NotFound("Lesson");
        return await BuildLessonDto(lesson, ctx.Enrollment, ctx, ct);
    }

    public async Task SetBookmarkAsync(Guid userId, string lessonId, string courseId, bool value, CancellationToken ct)
    {
        await catalog.RequireEnrollment(userId, courseId, ct);
        var p = await db.UserLessonProgress.FindAsync([userId, courseId, lessonId], ct);
        if (p is null) { p = new UserLessonProgress { UserId = userId, CourseId = courseId, LessonId = lessonId }; db.UserLessonProgress.Add(p); }
        p.Bookmarked = value;
        await db.SaveChangesAsync(ct);
    }

    public async Task<EvaluationResultDto> EvaluateAsync(Guid userId, string exerciseId, string courseId, JsonObject response, CancellationToken ct)
    {
        var enrollment = await catalog.RequireEnrollment(userId, courseId, ct);
        var ex = await db.Exercises.AsNoTracking().FirstOrDefaultAsync(e => e.Id == exerciseId, ct) ?? throw AppException.NotFound("Exercise");
        var settings = await db.UserSettings.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);
        var r = AnswerEvaluator.Evaluate(ContentMapper.ResolveExercise(ex, enrollment.TargetLanguage, enrollment.InstructionLanguage), response,
            new MatchOptions(AcceptMissingDiacritics: settings?.AcceptMissingDiacritics ?? true));
        return new EvaluationResultDto(r.Verdict, r.Score, r.CorrectAnswer, r.Feedback, r.Details);
    }

    // ------------------------------------------------------------ attempts

    /// <summary>
    /// Server-authoritative grading of submitted answers against a known exercise set. Records exercise
    /// attempts, skill mastery, mistakes and vocabulary scheduling. Retries of the same exercise count
    /// for completion but accuracy uses the first answer.
    /// </summary>
    public async Task<List<GradedAnswer>> GradeAsync(Guid userId, string courseId, Guid attemptId, IReadOnlyDictionary<string, JsonObject> exercises,
        IReadOnlyList<AnswerSubmission> answers, string? lessonId, bool scheduleVocabulary, CancellationToken ct)
    {
        var settings = await db.UserSettings.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);
        var opts = new MatchOptions(AcceptMissingDiacritics: settings?.AcceptMissingDiacritics ?? true);
        var graded = new List<GradedAnswer>();
        var seen = new HashSet<string>();
        foreach (var a in answers.Take(400))
        {
            if (!exercises.TryGetValue(a.ExerciseId, out var ex)) continue; // ignore answers for unknown exercises (tampering)
            var result = AnswerEvaluator.Evaluate(ex, a.Response, opts);
            var retry = !seen.Add(a.ExerciseId);
            graded.Add(new GradedAnswer(a.ExerciseId, ex, result, Math.Clamp(a.TimeMs, 0, 600_000), retry));
            db.ExerciseAttempts.Add(new ExerciseAttempt
            {
                LessonAttemptId = attemptId, UserId = userId, ExerciseId = a.ExerciseId, Skill = ex["skill"]?.GetValue<string>() ?? "", Verdict = result.Verdict,
                Score = result.Score, TimeMs = Math.Clamp(a.TimeMs, 0, 600_000), ResponseJson = Truncate(a.Response.ToJsonString(), 4000)!,
            });
        }

        // skill mastery (first answers only, graded only)
        var firsts = graded.Where(g => !g.IsRetry && g.Result.Graded).ToList();
        var skillKeys = firsts.Select(g => g.Exercise["skill"]?.GetValue<string>() ?? "").Distinct().ToList();
        var skills = await db.UserSkillProgress.Where(s => s.UserId == userId && s.CourseId == courseId && skillKeys.Contains(s.Skill)).ToListAsync(ct);
        foreach (var g in firsts)
        {
            var key = g.Exercise["skill"]?.GetValue<string>() ?? "";
            var sp = skills.FirstOrDefault(s => s.Skill == key);
            if (sp is null) { sp = new UserSkillProgress { UserId = userId, CourseId = courseId, Skill = key }; db.UserSkillProgress.Add(sp); skills.Add(sp); }
            sp.Attempts++;
            sp.ScoreSum += g.Result.Score;
            sp.Mastery = sp.Attempts == 1 ? g.Result.Score : sp.Mastery * 0.9 + g.Result.Score * 0.1;
            sp.UpdatedAt = Now;
        }

        // mistakes
        var exIds = firsts.Select(g => g.ExerciseId).ToList();
        var mistakes = await db.UserMistakes.Where(m => m.UserId == userId && m.CourseId == courseId && exIds.Contains(m.ExerciseId)).ToListAsync(ct);
        foreach (var g in firsts)
        {
            var m = mistakes.FirstOrDefault(x => x.ExerciseId == g.ExerciseId);
            if (g.Result.Verdict == "incorrect")
            {
                var answerText = Truncate(DescribeResponse(answers.First(a => a.ExerciseId == g.ExerciseId).Response), 1000);
                if (m is null)
                {
                    db.UserMistakes.Add(new UserMistake
                    {
                        UserId = userId, CourseId = courseId, ExerciseId = g.ExerciseId, LessonId = lessonId, Skill = g.Exercise["skill"]?.GetValue<string>() ?? "",
                        Prompt = Truncate(ExerciseResolver.PromptOf(g.Exercise), 400)!, LastAnswer = answerText!, CorrectAnswer = Truncate(g.Result.CorrectAnswer, 1000),
                    });
                }
                else { m.Count++; m.LastAt = Now; m.LastAnswer = answerText!; m.ResolvedAt = null; }
            }
            else if (m is not null && g.Result.Accepted) m.ResolvedAt ??= Now;
        }

        // vocabulary scheduling (FSRS) from vocabulary-linked exercises
        if (scheduleVocabulary)
        {
            var byVocab = firsts.SelectMany(g => (g.Exercise["vocabularyIds"] as JsonArray ?? []).Select(v => (Vocab: v!.GetValue<string>(), g)))
                .GroupBy(x => x.Vocab).ToDictionary(x => x.Key, x => x.Select(y => y.g).ToList());
            if (byVocab.Count > 0)
            {
                var ids = byVocab.Keys.ToList();
                var lang = await db.Courses.Where(c => c.Id == courseId).Select(c => c.TargetLanguage).FirstAsync(ct);
                var states = await db.UserVocabularyProgress.Where(p => p.UserId == userId && ids.Contains(p.VocabularyEntryId)).ToListAsync(ct);
                foreach (var (vocabId, list) in byVocab)
                {
                    // the weakest result for this word in the session determines its rating
                    var rating = list.Select(g => Fsrs.RatingFromVerdict(g.Result.Verdict, g.TimeMs)).Min();
                    var st = states.FirstOrDefault(s => s.VocabularyEntryId == vocabId);
                    if (st is null) { st = new UserVocabularyProgress { UserId = userId, VocabularyEntryId = vocabId, Language = lang, FirstLearnedAt = Now }; db.UserVocabularyProgress.Add(st); }
                    if (st.LastReviewAt is { } lr && (Now - lr).TotalHours < 1) continue; // avoid over-scheduling inside one sitting
                    ApplyReview(st, rating, Now);
                }
            }
        }
        return graded;
    }

    public static void ApplyReview(UserVocabularyProgress st, int rating, DateTime now)
    {
        var r = Scheduler.Review(new Fsrs.CardSnapshot(st.State, st.Stability, st.Difficulty, st.Reps, st.Lapses, st.LastReviewAt), rating, now);
        st.State = r.State; st.Stability = r.Stability; st.Difficulty = r.Difficulty; st.Reps = r.Reps; st.Lapses = r.Lapses;
        st.LastReviewAt = now; st.NextReviewAt = r.NextReview;
        st.FirstLearnedAt ??= now;
        if (rating >= 2) st.CorrectCount++; else st.IncorrectCount++;
    }

    public static string? Truncate(string? s, int max) => s is null ? null : s.Length <= max ? s : s[..max];

    public static string DescribeResponse(JsonObject r) => r["kind"]?.GetValue<string>() switch
    {
        "input" => r["value"]?.GetValue<string>() ?? "",
        "cloze" => string.Join(" | ", (r["values"] as JsonArray ?? []).Select(x => x?.GetValue<string>())),
        "order" => string.Join(" ", (r["sequence"] as JsonArray ?? []).Select(x => x?.GetValue<string>())),
        "open" => r["text"]?.GetValue<string>() ?? "",
        "speak" => r["transcript"]?.GetValue<string>() ?? "",
        _ => r.ToJsonString(),
    };

    public static (double Score, double Accuracy, int Correct, int Total) Summarize(IReadOnlyList<GradedAnswer> graded)
    {
        var firsts = graded.Where(g => !g.IsRetry && g.Result.Graded).ToList();
        if (firsts.Count == 0) return (graded.Count > 0 ? 1 : 0, 1, 0, 0);
        var correct = firsts.Count(g => g.Result.Accepted);
        return (Math.Round(firsts.Average(g => g.Result.Score), 4), Math.Round((double)correct / firsts.Count, 4), correct, firsts.Count);
    }

    public static (int Listening, int Speaking) SkillCounts(IEnumerable<GradedAnswer> graded) =>
        (graded.Count(g => !g.IsRetry && g.Exercise["skill"]?.GetValue<string>() == "listening"),
         graded.Count(g => !g.IsRetry && g.Exercise["skill"]?.GetValue<string>() == "speaking" && g.Result.Graded));

    public async Task<LessonResultDto> SubmitAttemptAsync(Guid userId, string lessonId, LessonAttemptRequest req, CancellationToken ct)
    {
        var existing = await db.LessonAttempts.AsNoTracking().FirstOrDefaultAsync(a => a.Id == req.AttemptId, ct);
        if (existing is not null)
        {
            if (existing.UserId != userId) throw AppException.Conflict("conflict", "Attempt id already used");
            var stored = System.Text.Json.JsonSerializer.Deserialize<LessonResultDto>(existing.ResultJson, L10n.Json)!;
            return stored with { Duplicate = true };
        }

        var ctx = await catalog.LoadContext(userId, req.CourseId, ct);
        var lesson = await RequireLesson(lessonId, ct);
        if (lesson.TargetLanguage != ctx.Enrollment.TargetLanguage) throw AppException.NotFound("Lesson");
        var lang = ctx.Enrollment.InstructionLanguage;
        var exercises = (await db.Exercises.AsNoTracking().Where(e => e.LessonId == lessonId).ToListAsync(ct))
            .ToDictionary(e => e.Id, e => ContentMapper.ResolveExercise(e, lesson.TargetLanguage, lang));

        var graded = await GradeAsync(userId, req.CourseId, req.AttemptId, exercises, req.Answers, lessonId, scheduleVocabulary: true, ct);
        var (score, accuracy, correct, total) = Summarize(graded);
        var answeredIds = graded.Select(g => g.ExerciseId).Distinct().Count();
        var completed = exercises.Count == 0 || answeredIds >= Math.Ceiling(exercises.Count * 0.8);

        var progress = await db.UserLessonProgress.FindAsync([userId, req.CourseId, lessonId], ct);
        var firstCompletion = progress is null || !progress.Completed;
        if (progress is null) { progress = new UserLessonProgress { UserId = userId, CourseId = req.CourseId, LessonId = lessonId }; db.UserLessonProgress.Add(progress); }
        progress.Attempts++;
        progress.LastAttemptAt = Now;
        progress.BestScore = Math.Max(progress.BestScore, score);
        if (completed && !progress.Completed) { progress.Completed = true; progress.CompletedAt = Now; }

        // XP: per accepted exercise (retries half), completion & perfect bonuses; repeats of completed lessons earn half.
        var exerciseXp = graded.Where(g => g.Result.Accepted || g.Result.Verdict == "ungraded" && g.Result.Score > 0)
            .GroupBy(g => g.ExerciseId)
            .Sum(grp => { var first = grp.First(); var xp = first.Exercise["xp"]?.GetValue<int>() ?? 5; return first.IsRetry || !first.Result.Accepted && first.Result.Verdict != "ungraded" ? xp / 2 : xp; });
        if (!firstCompletion) exerciseXp /= 2;
        var grants = new List<XpGrant> { new("lesson", req.AttemptId.ToString(), exerciseXp) };
        if (completed && firstCompletion) grants.Add(new XpGrant("lesson_complete", $"{req.CourseId}:{lessonId}", 10));
        if (completed && total > 0 && accuracy >= 1) grants.Add(new XpGrant("perfect_lesson", req.AttemptId.ToString(), 5));

        var seconds = (int)Math.Clamp((req.CompletedAt - req.StartedAt).TotalSeconds, 0, Math.Max(60, graded.Count * 120));
        var (listening, speaking) = SkillCounts(graded);

        // Determine next lesson & chapter/level completion (with the just-updated progress)
        ctx.Progress[lessonId] = progress;
        var chapter = ctx.Snap.Chapter(lesson.ChapterId)!;
        var chapterAvailable = chapter.Lessons.Where(x => x.Available).ToList();
        var chapterCompleted = completed && chapterAvailable.All(x => ctx.Progress.TryGetValue(x.Id, out var p) && p.Completed);
        var levelMeta = ctx.Snap.Level(lesson.Level)!;
        var levelCompleted = chapterCompleted && levelMeta.Lessons.Where(x => x.Available).All(x => ctx.Progress.TryGetValue(x.Id, out var p) && p.Completed);
        if (chapterCompleted) grants.Add(new XpGrant("chapter_complete", $"{req.CourseId}:{chapter.Id}", 25));

        var enrollment = await db.CourseEnrollments.FirstAsync(e => e.Id == ctx.Enrollment.Id, ct);
        var next = ctx.Snap.Sequence.FirstOrDefault(x => x.Sequence > lesson.Sequence && x.Available);
        enrollment.LastLessonId = completed ? next?.Id ?? lessonId : lessonId;
        enrollment.LastActivityAt = Now;
        if (levelCompleted && lesson.Level == enrollment.CurrentLevel && CefrLevels.Index(enrollment.CurrentLevel) < CefrLevels.All.Length - 1)
            enrollment.CurrentLevel = CefrLevels.All[CefrLevels.Index(enrollment.CurrentLevel) + 1];

        var activity = await gamification.RecordAsync(new ActivityInput(userId, req.CourseId, grants, seconds, completed ? 1 : 0,
            graded.Count(g => !g.IsRetry), correct, 0, listening, speaking, req.CompletedAt), ct);

        var result = new LessonResultDto(req.AttemptId, lessonId, score, accuracy, correct, total, activity.XpEarned, activity.Breakdown, activity.Streak,
            activity.DailyGoal, activity.NewAchievements, completed, chapterCompleted, levelCompleted, next?.Id,
            graded.Where(g => !g.IsRetry && g.Result.Verdict == "incorrect").Select(g => new MistakeRef(g.ExerciseId, g.Result.CorrectAnswer)).ToList(), false);

        db.LessonAttempts.Add(new LessonAttempt
        {
            Id = req.AttemptId, UserId = userId, CourseId = req.CourseId, LessonId = lessonId, Mode = AttemptMode.Lesson, StartedAt = req.StartedAt, CompletedAt = req.CompletedAt,
            DurationSeconds = seconds, Score = score, Accuracy = accuracy, CorrectCount = correct, TotalCount = total, XpEarned = activity.XpEarned,
            ResultJson = L10n.Serialize(result),
        });
        await db.SaveChangesAsync(ct);
        return result;
    }

    /// <summary>Practice attempts (mixed exercises from any lesson of the course). Idempotent by attempt id; no lesson progress.</summary>
    public async Task<LessonResultDto> SubmitPracticeAsync(Guid userId, LessonAttemptRequest req, CancellationToken ct)
    {
        var existing = await db.LessonAttempts.AsNoTracking().FirstOrDefaultAsync(a => a.Id == req.AttemptId, ct);
        if (existing is not null)
        {
            if (existing.UserId != userId) throw AppException.Conflict("conflict", "Attempt id already used");
            return System.Text.Json.JsonSerializer.Deserialize<LessonResultDto>(existing.ResultJson, L10n.Json)! with { Duplicate = true };
        }
        var ctx = await catalog.LoadContext(userId, req.CourseId, ct);
        var target = ctx.Enrollment.TargetLanguage;
        var lang = ctx.Enrollment.InstructionLanguage;
        var ids = req.Answers.Select(a => a.ExerciseId).Distinct().Take(200).ToList();
        var exercises = (await db.Exercises.AsNoTracking().Where(e => ids.Contains(e.Id) && e.TargetLanguage == target).ToListAsync(ct))
            .ToDictionary(e => e.Id, e => ContentMapper.ResolveExercise(e, target, lang));

        var graded = await GradeAsync(userId, req.CourseId, req.AttemptId, exercises, req.Answers, null, scheduleVocabulary: true, ct);
        var (score, accuracy, correct, total) = Summarize(graded);
        var xp = graded.Where(g => !g.IsRetry && g.Result.Accepted).Select(g => g.ExerciseId).Distinct().Count() * 2;
        var seconds = (int)Math.Clamp((req.CompletedAt - req.StartedAt).TotalSeconds, 0, Math.Max(60, graded.Count * 120));
        var (listening, speaking) = SkillCounts(graded);
        var activity = await gamification.RecordAsync(new ActivityInput(userId, req.CourseId, [new XpGrant("practice", req.AttemptId.ToString(), xp)], seconds, 0,
            graded.Count(g => !g.IsRetry), correct, 0, listening, speaking, req.CompletedAt), ct);

        var result = new LessonResultDto(req.AttemptId, null, score, accuracy, correct, total, activity.XpEarned, activity.Breakdown, activity.Streak,
            activity.DailyGoal, activity.NewAchievements, false, false, false, null,
            graded.Where(g => !g.IsRetry && g.Result.Verdict == "incorrect").Select(g => new MistakeRef(g.ExerciseId, g.Result.CorrectAnswer)).ToList(), false);
        db.LessonAttempts.Add(new LessonAttempt
        {
            Id = req.AttemptId, UserId = userId, CourseId = req.CourseId, LessonId = null, Mode = AttemptMode.Practice, StartedAt = req.StartedAt, CompletedAt = req.CompletedAt,
            DurationSeconds = seconds, Score = score, Accuracy = accuracy, CorrectCount = correct, TotalCount = total, XpEarned = activity.XpEarned,
            ResultJson = L10n.Serialize(result),
        });
        await db.SaveChangesAsync(ct);
        return result;
    }
}
