using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public record XpGrant(string Reason, string SourceId, int Amount);

public record ActivityInput(
    Guid UserId, string? CourseId, IReadOnlyList<XpGrant> Xp, int Seconds = 0, int Lessons = 0, int Exercises = 0, int Correct = 0,
    int Reviews = 0, int Listening = 0, int Speaking = 0, DateTime? OccurredAt = null);

public record ActivityResult(int XpEarned, IReadOnlyList<XpItem> Breakdown, StreakDto Streak, DailyGoalDto DailyGoal, IReadOnlyList<AchievementDto> NewAchievements);

/// <summary>XP, streaks, daily goals, quests, achievements, leaderboards.</summary>
public class GamificationService(IAppDbContext db, IOptions<AppOptions> appOptions, TimeProvider clock)
{
    public static int LevelFromXp(int xp) => (int)Math.Floor(Math.Sqrt(xp / 50.0)) + 1;
    public static int XpForLevel(int level) => 50 * (level - 1) * (level - 1);

    public static DateOnly LocalDate(DateTime utc, string? timeZone)
    {
        try
        {
            var tz = TimeZoneInfo.FindSystemTimeZoneById(string.IsNullOrWhiteSpace(timeZone) ? "UTC" : timeZone);
            return DateOnly.FromDateTime(TimeZoneInfo.ConvertTimeFromUtc(DateTime.SpecifyKind(utc, DateTimeKind.Utc), tz));
        }
        catch (Exception e) when (e is TimeZoneNotFoundException or InvalidTimeZoneException)
        {
            return DateOnly.FromDateTime(utc);
        }
    }

    private async Task<string> TimeZoneOf(Guid userId, CancellationToken ct) =>
        await db.UserSettings.Where(s => s.UserId == userId).Select(s => s.TimeZone).FirstOrDefaultAsync(ct) ?? "UTC";

    public async Task<DateOnly> TodayFor(Guid userId, CancellationToken ct) => LocalDate(clock.GetUtcNow().UtcDateTime, await TimeZoneOf(userId, ct));

    /// <summary>
    /// Records learning activity. XP grants are idempotent by (user, reason, sourceId) so replays and
    /// duplicate submissions cannot add XP twice. Caller must SaveChanges afterwards (single transaction).
    /// </summary>
    public async Task<ActivityResult> RecordAsync(ActivityInput input, CancellationToken ct)
    {
        var now = input.OccurredAt is { } o && o <= clock.GetUtcNow().UtcDateTime ? o : clock.GetUtcNow().UtcDateTime;
        var tz = await TimeZoneOf(input.UserId, ct);
        var today = LocalDate(now, tz);

        var reasons = input.Xp.Select(x => x.Reason).Distinct().ToList();
        var sources = input.Xp.Select(x => x.SourceId).Distinct().ToList();
        var existing = await db.XpTransactions
            .Where(x => x.UserId == input.UserId && reasons.Contains(x.Reason) && sources.Contains(x.SourceId))
            .Select(x => new { x.Reason, x.SourceId }).ToListAsync(ct);
        var existingSet = existing.Select(x => (x.Reason, x.SourceId)).ToHashSet();

        var activity = await db.DailyActivities.FindAsync([input.UserId, today], ct);
        if (activity is null)
        {
            activity = new DailyActivity { UserId = input.UserId, Date = today };
            db.DailyActivities.Add(activity);
        }

        var cap = appOptions.Value.DailyXpCap;
        var breakdown = new List<XpItem>();
        var earned = 0;
        foreach (var g in input.Xp.Where(g => g.Amount > 0))
        {
            if (!existingSet.Add((g.Reason, g.SourceId))) continue;
            var amount = Math.Min(g.Amount, Math.Max(0, cap - activity.Xp - earned));
            if (amount <= 0) break;
            db.XpTransactions.Add(new XpTransaction
            {
                UserId = input.UserId, CourseId = input.CourseId, Amount = amount, Reason = g.Reason, SourceId = g.SourceId, LocalDate = today, CreatedAt = now,
            });
            breakdown.Add(new XpItem(g.Reason, amount));
            earned += amount;
        }

        activity.Xp += earned;
        activity.Seconds += Math.Clamp(input.Seconds, 0, 3 * 3600);
        activity.Lessons += input.Lessons;
        activity.Exercises += input.Exercises;
        activity.Correct += input.Correct;
        activity.Reviews += input.Reviews;
        activity.ListeningExercises += input.Listening;
        activity.SpeakingExercises += input.Speaking;

        if (input.CourseId is not null && earned > 0)
        {
            var enrollment = await db.CourseEnrollments.FirstOrDefaultAsync(e => e.UserId == input.UserId && e.CourseId == input.CourseId, ct);
            if (enrollment is not null) { enrollment.Xp += earned; enrollment.LastActivityAt = now; }
        }

        var streak = await UpdateStreak(input.UserId, today, earned > 0 || input.Lessons > 0 || input.Reviews > 0, ct);
        await UpdateQuests(input, earned, today, ct);
        var newAchievements = await CheckAchievements(input.UserId, streak, activity, earned, ct);

        var settingsGoal = await db.UserSettings.Where(s => s.UserId == input.UserId).Select(s => s.DailyGoalMinutes).FirstOrDefaultAsync(ct);
        var goal = settingsGoal == 0 ? 10 : settingsGoal;
        var minutes = activity.Seconds / 60;
        return new ActivityResult(earned, breakdown, ToDto(streak, today), new DailyGoalDto(goal, minutes, activity.Xp, minutes >= goal), newAchievements);
    }

    private async Task<UserStreak> UpdateStreak(Guid userId, DateOnly today, bool counts, CancellationToken ct)
    {
        var s = await db.UserStreaks.FindAsync([userId], ct);
        if (s is null) { s = new UserStreak { UserId = userId }; db.UserStreaks.Add(s); }
        if (!counts || s.LastActivityDate == today) return s;
        if (s.LastActivityDate is { } last && last == today.AddDays(-1)) s.Current++;
        else if (s.LastActivityDate is { } l2 && l2 == today.AddDays(-2) && s.FreezesAvailable > 0)
        {
            // one missed day is bridged by a streak freeze (earned weekly) — respectful, not punitive
            s.FreezesAvailable--;
            s.LastFreezeUsedOn = today.AddDays(-1);
            s.Current++;
        }
        else s.Current = 1;
        s.LastActivityDate = today;
        s.Longest = Math.Max(s.Longest, s.Current);
        if (s.Current % 7 == 0 && s.FreezesAvailable < 2) s.FreezesAvailable++;
        return s;
    }

    public static StreakDto ToDto(UserStreak? s, DateOnly today)
    {
        if (s is null) return new StreakDto(0, 0, false, null, 1);
        var alive = s.LastActivityDate is { } d && (d == today || d == today.AddDays(-1) || (d == today.AddDays(-2) && s.FreezesAvailable > 0));
        return new StreakDto(alive ? s.Current : 0, s.Longest, s.LastActivityDate == today, s.LastActivityDate?.ToString("yyyy-MM-dd"), s.FreezesAvailable);
    }

    // ------------------------------------------------------------ quests

    public static DateOnly WeekStart(DateOnly d) => d.AddDays(-(((int)d.DayOfWeek + 6) % 7));

    private async Task UpdateQuests(ActivityInput input, int earned, DateOnly today, CancellationToken ct)
    {
        var defs = await db.QuestDefinitions.Where(q => q.IsActive).ToListAsync(ct);
        if (defs.Count == 0) return;
        var weekStart = WeekStart(today);
        var keys = defs.Select(d => d.Key).ToList();
        var quests = await db.UserQuests.Where(q => q.UserId == input.UserId && keys.Contains(q.QuestKey) && (q.PeriodStart == today || q.PeriodStart == weekStart)).ToListAsync(ct);
        foreach (var def in defs)
        {
            var period = def.Period == "weekly" ? weekStart : today;
            var increment = def.Metric switch
            {
                "xp" => earned,
                "lessons" => input.Lessons,
                "exercises" => input.Exercises,
                "correct" => input.Correct,
                "reviews" => input.Reviews,
                "listening" => input.Listening,
                "speaking" => input.Speaking,
                "minutes" => input.Seconds / 60,
                _ => 0,
            };
            if (increment <= 0) continue;
            var q = quests.FirstOrDefault(x => x.QuestKey == def.Key && x.PeriodStart == period);
            if (q is null)
            {
                q = new UserQuest { UserId = input.UserId, QuestKey = def.Key, PeriodStart = period, Target = def.Target };
                db.UserQuests.Add(q);
                quests.Add(q);
            }
            if (q.CompletedAt is not null) continue;
            q.Progress = Math.Min(q.Target, q.Progress + increment);
            if (q.Progress >= q.Target)
            {
                q.CompletedAt = clock.GetUtcNow().UtcDateTime;
                if (def.XpReward > 0 && !await db.XpTransactions.AnyAsync(x => x.UserId == input.UserId && x.Reason == "quest" && x.SourceId == q.Id.ToString(), ct))
                    db.XpTransactions.Add(new XpTransaction { UserId = input.UserId, Amount = def.XpReward, Reason = "quest", SourceId = q.Id.ToString(), LocalDate = today });
            }
        }
    }

    public async Task<List<QuestDto>> GetQuestsAsync(Guid userId, string ui, CancellationToken ct)
    {
        var today = await TodayFor(userId, ct);
        var weekStart = WeekStart(today);
        var defs = await db.QuestDefinitions.Where(q => q.IsActive).ToListAsync(ct);
        var keys = defs.Select(d => d.Key).ToList();
        var quests = await db.UserQuests.Where(q => q.UserId == userId && keys.Contains(q.QuestKey) && (q.PeriodStart == today || q.PeriodStart == weekStart)).ToListAsync(ct);
        return defs.Select(def =>
        {
            var period = def.Period == "weekly" ? weekStart : today;
            var q = quests.FirstOrDefault(x => x.QuestKey == def.Key && x.PeriodStart == period);
            var expires = (def.Period == "weekly" ? period.AddDays(7) : period.AddDays(1)).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
            return new QuestDto(q?.Id ?? Guid.Empty, def.Key, L10n.Get(def.TitleJson, ui), def.Period, q?.Progress ?? 0, def.Target, def.XpReward, q?.CompletedAt is not null, expires);
        }).ToList();
    }

    // ------------------------------------------------------------ achievements

    public async Task<Dictionary<string, int>> MetricsAsync(Guid userId, UserStreak? streak, CancellationToken ct)
    {
        var m = new Dictionary<string, int>
        {
            ["lessons_completed"] = await db.UserLessonProgress.CountAsync(p => p.UserId == userId && p.Completed, ct),
            ["words_learned"] = await db.UserVocabularyProgress.CountAsync(p => p.UserId == userId && p.Reps > 0, ct),
            ["streak_days"] = Math.Max(streak?.Current ?? 0, streak?.Longest ?? 0),
            ["listening_exercises"] = await db.DailyActivities.Where(a => a.UserId == userId).SumAsync(a => (int?)a.ListeningExercises, ct) ?? 0,
            ["speaking_exercises"] = await db.DailyActivities.Where(a => a.UserId == userId).SumAsync(a => (int?)a.SpeakingExercises, ct) ?? 0,
            ["reviews"] = await db.DailyActivities.Where(a => a.UserId == userId).SumAsync(a => (int?)a.Reviews, ct) ?? 0,
            ["xp_total"] = await db.XpTransactions.Where(x => x.UserId == userId).SumAsync(x => (int?)x.Amount, ct) ?? 0,
            ["courses_enrolled"] = await db.CourseEnrollments.CountAsync(e => e.UserId == userId && !e.IsArchived, ct),
            ["certificates"] = await db.Certificates.CountAsync(c => c.UserId == userId, ct),
        };
        foreach (var level in CefrLevels.All)
            m[$"level_{level.ToLowerInvariant()}_completed"] = await db.Certificates.CountAsync(c => c.UserId == userId && c.Level == level, ct);
        return m;
    }

    private async Task<List<AchievementDto>> CheckAchievements(Guid userId, UserStreak streak, DailyActivity today, int earnedNow, CancellationToken ct)
    {
        var unlocked = await db.UserAchievements.Where(a => a.UserId == userId).Select(a => a.AchievementKey).ToListAsync(ct);
        var candidates = await db.Achievements.Where(a => !unlocked.Contains(a.Key)).ToListAsync(ct);
        if (candidates.Count == 0) return [];
        var metrics = await MetricsAsync(userId, streak, ct);
        // include not-yet-saved activity of this request
        metrics["xp_total"] += earnedNow;
        var result = new List<AchievementDto>();
        var ui = await db.UserSettings.Where(s => s.UserId == userId).Select(s => s.InterfaceLanguage).FirstOrDefaultAsync(ct) ?? "en";
        foreach (var a in candidates)
        {
            if (!metrics.TryGetValue(a.Metric, out var value) || value < a.Target) continue;
            db.UserAchievements.Add(new UserAchievement { UserId = userId, AchievementKey = a.Key });
            result.Add(new AchievementDto(a.Key, L10n.Get(a.TitleJson, ui), L10n.Get(a.DescriptionJson, ui), a.Icon, a.Category, true, DateTime.UtcNow, a.Target, a.Target));
        }
        return result;
    }

    public async Task<List<AchievementDto>> GetAchievementsAsync(Guid userId, string ui, CancellationToken ct)
    {
        var all = await db.Achievements.OrderBy(a => a.SortOrder).ToListAsync(ct);
        var unlocked = await db.UserAchievements.Where(a => a.UserId == userId).ToDictionaryAsync(a => a.AchievementKey, a => a.UnlockedAt, ct);
        var streak = await db.UserStreaks.FindAsync([userId], ct);
        var metrics = await MetricsAsync(userId, streak, ct);
        return all.Select(a =>
        {
            var has = unlocked.TryGetValue(a.Key, out var at);
            var progress = has ? a.Target : Math.Min(a.Target, metrics.GetValueOrDefault(a.Metric));
            return new AchievementDto(a.Key, L10n.Get(a.TitleJson, ui), L10n.Get(a.DescriptionJson, ui), a.Icon, a.Category, has, has ? at : null, progress, a.Target);
        }).ToList();
    }

    // ------------------------------------------------------------ summary & leaderboard

    public async Task<GamificationSummaryDto> GetSummaryAsync(Guid userId, CancellationToken ct)
    {
        var today = await TodayFor(userId, ct);
        var xpTotal = await db.XpTransactions.Where(x => x.UserId == userId).SumAsync(x => (int?)x.Amount, ct) ?? 0;
        var weekStart = WeekStart(today);
        var weeklyXp = await db.XpTransactions.Where(x => x.UserId == userId && x.LocalDate >= weekStart).SumAsync(x => (int?)x.Amount, ct) ?? 0;
        var streak = await db.UserStreaks.FindAsync([userId], ct);
        var activity = await db.DailyActivities.FindAsync([userId, today], ct);
        var goalMinutes = await db.UserSettings.Where(s => s.UserId == userId).Select(s => s.DailyGoalMinutes).FirstOrDefaultAsync(ct);
        if (goalMinutes == 0) goalMinutes = 10;
        var level = LevelFromXp(xpTotal);
        var minutes = (activity?.Seconds ?? 0) / 60;
        return new GamificationSummaryDto(xpTotal, level, xpTotal - XpForLevel(level), XpForLevel(level + 1) - XpForLevel(level),
            ToDto(streak, today), new DailyGoalDto(goalMinutes, minutes, activity?.Xp ?? 0, minutes >= goalMinutes), weeklyXp, goalMinutes * 7 * 10);
    }

    public async Task<LeaderboardDto> GetWeeklyLeaderboardAsync(Guid userId, CancellationToken ct)
    {
        var today = DateOnly.FromDateTime(clock.GetUtcNow().UtcDateTime);
        var weekStart = WeekStart(today);
        var optedIn = await db.UserSettings.Where(s => s.UserId == userId).Select(s => s.LeaderboardOptIn).FirstOrDefaultAsync(ct);
        var rows = await (from x in db.XpTransactions
                          where x.LocalDate >= weekStart
                          join s in db.UserSettings on x.UserId equals s.UserId
                          where s.LeaderboardOptIn
                          group x by x.UserId into g
                          select new { UserId = g.Key, Xp = g.Sum(v => v.Amount) })
            .OrderByDescending(r => r.Xp).Take(100).ToListAsync(ct);
        var ids = rows.Select(r => r.UserId).ToList();
        var names = await db.Users.Where(u => ids.Contains(u.Id)).ToDictionaryAsync(u => u.Id, u => u.DisplayName, ct);
        var entries = rows.Select((r, i) => new LeaderboardEntryDto(i + 1, r.UserId, names.GetValueOrDefault(r.UserId, "—"), r.Xp, r.UserId == userId)).ToList();
        var me = entries.FirstOrDefault(e => e.IsMe);
        var start = weekStart.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        return new LeaderboardDto("weekly", start, start.AddDays(7), entries, me, optedIn);
    }
}
