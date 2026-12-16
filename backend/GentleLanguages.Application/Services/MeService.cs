using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Application.Services;

public class MeService(IAppDbContext db, UserManager<AppUser> users, AuthService auth, CatalogService catalog, SubscriptionService subscriptions, IAuditLogger audit)
{
    private static readonly int[] Goals = [5, 10, 15, 20, 30];
    private static readonly string[] Themes = ["system", "light", "dark"];
    private static readonly string[] LearningGoals = ["travel", "work", "education", "living_abroad", "conversation", "family", "exam", "personal"];

    public static UserSettingsDto ToDto(UserSettings s) => new(
        s.InterfaceLanguage, s.Theme, s.DailyGoalMinutes, s.LearningGoal, s.SoundEffects, s.AutoplayAudio, s.SpeakingEnabled, s.ListeningEnabled,
        s.PlaybackRate, s.FontScale, s.ReducedMotion, s.HighContrast, s.AcceptMissingDiacritics, s.ShowTransliteration, s.LeaderboardOptIn,
        s.NotificationsEnabled, s.ReminderTime, s.QuietHoursStart, s.QuietHoursEnd, s.NotifyStreak, s.NotifyReviews, s.NotifyWeeklySummary,
        s.NotifyAchievements, s.NotifyNewContent, s.TimeZone, Csv.Split(s.PreferredActivities));

    public async Task<UserSettings> SettingsOf(Guid userId, CancellationToken ct)
    {
        var s = await db.UserSettings.FirstOrDefaultAsync(x => x.UserId == userId, ct);
        if (s is null) { s = new UserSettings { UserId = userId }; db.UserSettings.Add(s); await db.SaveChangesAsync(ct); }
        return s;
    }

    public async Task<MeDto> GetAsync(Guid userId, CancellationToken ct)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Id == userId, ct) ?? throw AppException.Unauthorized();
        var settings = await SettingsOf(userId, ct);
        var enrollments = await db.CourseEnrollments.Where(e => e.UserId == userId && !e.IsArchived).OrderByDescending(e => e.LastActivityAt ?? e.StartedAt).ToListAsync(ct);
        var dtos = new List<EnrollmentDto>();
        foreach (var e in enrollments) dtos.Add(catalog.ToEnrollmentDto(e, user.ActiveEnrollmentId, await catalog.LoadContext(userId, e.CourseId, ct)));
        var active = enrollments.Any(e => e.Id == user.ActiveEnrollmentId) ? user.ActiveEnrollmentId : enrollments.FirstOrDefault()?.Id;
        return new MeDto(await auth.ToUserDto(user), ToDto(settings), user.OnboardingCompleted, dtos, active, await subscriptions.EntitlementsAsync(userId, ct));
    }

    public async Task<MeDto> UpdateProfileAsync(Guid userId, UpdateProfileRequest req, CancellationToken ct)
    {
        var name = req.DisplayName.Trim();
        if (name.Length is < 1 or > 100) throw AppException.Validation("displayName", "Display name must be 1–100 characters");
        var user = await db.Users.FirstAsync(u => u.Id == userId, ct);
        user.DisplayName = name;
        await db.SaveChangesAsync(ct);
        return await GetAsync(userId, ct);
    }

    private static bool IsTime(string? s) => s is null || TimeOnly.TryParseExact(s, "HH:mm", out _);

    public async Task<UserSettingsDto> UpdateSettingsAsync(Guid userId, UpdateSettingsRequest r, CancellationToken ct)
    {
        var s = await SettingsOf(userId, ct);
        var errors = new Dictionary<string, string[]>();
        if (r.InterfaceLanguage is not null && !Languages.IsValid(r.InterfaceLanguage)) errors["interfaceLanguage"] = ["Unsupported language"];
        if (r.Theme is not null && !Themes.Contains(r.Theme)) errors["theme"] = ["Invalid theme"];
        if (r.DailyGoalMinutes is { } g && !Goals.Contains(g)) errors["dailyGoalMinutes"] = ["Allowed: 5, 10, 15, 20, 30"];
        if (r.LearningGoal is not null && !LearningGoals.Contains(r.LearningGoal)) errors["learningGoal"] = ["Invalid goal"];
        if (r.PlaybackRate is { } pr && (pr < 0.5 || pr > 1.5)) errors["playbackRate"] = ["0.5 – 1.5"];
        if (r.FontScale is { } fs && (fs < 0.85 || fs > 1.6)) errors["fontScale"] = ["0.85 – 1.6"];
        if (!IsTime(r.ReminderTime) || !IsTime(r.QuietHoursStart) || !IsTime(r.QuietHoursEnd)) errors["time"] = ["Use HH:mm"];
        if (r.TimeZone is not null && !IsValidTimeZone(r.TimeZone)) errors["timeZone"] = ["Unknown time zone"];
        if (r.PreferredActivities?.Any(a => !Skills.All.Contains(a)) == true) errors["preferredActivities"] = ["Unknown skill"];
        if (errors.Count > 0) throw AppException.Validation(errors);

        if (r.InterfaceLanguage is not null) s.InterfaceLanguage = r.InterfaceLanguage;
        if (r.Theme is not null) s.Theme = r.Theme;
        if (r.DailyGoalMinutes is { } dg) s.DailyGoalMinutes = dg;
        if (r.LearningGoal is not null) s.LearningGoal = r.LearningGoal;
        if (r.SoundEffects is { } a1) s.SoundEffects = a1;
        if (r.AutoplayAudio is { } a2) s.AutoplayAudio = a2;
        if (r.SpeakingEnabled is { } a3) s.SpeakingEnabled = a3;
        if (r.ListeningEnabled is { } a4) s.ListeningEnabled = a4;
        if (r.PlaybackRate is { } a5) s.PlaybackRate = a5;
        if (r.FontScale is { } a6) s.FontScale = a6;
        if (r.ReducedMotion is { } a7) s.ReducedMotion = a7;
        if (r.HighContrast is { } a8) s.HighContrast = a8;
        if (r.AcceptMissingDiacritics is { } a9) s.AcceptMissingDiacritics = a9;
        if (r.ShowTransliteration is { } a10) s.ShowTransliteration = a10;
        if (r.LeaderboardOptIn is { } a11) s.LeaderboardOptIn = a11;
        if (r.NotificationsEnabled is { } a12) s.NotificationsEnabled = a12;
        if (r.ReminderTime is not null) s.ReminderTime = r.ReminderTime;
        if (r.QuietHoursStart is not null) s.QuietHoursStart = r.QuietHoursStart;
        if (r.QuietHoursEnd is not null) s.QuietHoursEnd = r.QuietHoursEnd;
        if (r.NotifyStreak is { } b1) s.NotifyStreak = b1;
        if (r.NotifyReviews is { } b2) s.NotifyReviews = b2;
        if (r.NotifyWeeklySummary is { } b3) s.NotifyWeeklySummary = b3;
        if (r.NotifyAchievements is { } b4) s.NotifyAchievements = b4;
        if (r.NotifyNewContent is { } b5) s.NotifyNewContent = b5;
        if (r.TimeZone is not null) s.TimeZone = r.TimeZone;
        if (r.PreferredActivities is not null) s.PreferredActivities = Csv.Join(r.PreferredActivities);
        s.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync(ct);
        return ToDto(s);
    }

    private static bool IsValidTimeZone(string tz)
    {
        try { TimeZoneInfo.FindSystemTimeZoneById(tz); return true; }
        catch (Exception e) when (e is TimeZoneNotFoundException or InvalidTimeZoneException) { return false; }
    }

    public async Task<MeDto> OnboardAsync(Guid userId, OnboardingRequest r, CancellationToken ct)
    {
        if (!Languages.IsValid(r.TargetLanguage) || !Languages.IsValid(r.InstructionLanguage) || r.TargetLanguage == r.InstructionLanguage)
            throw AppException.Validation("targetLanguage", "Choose two different supported languages");
        await UpdateSettingsAsync(userId, new UpdateSettingsRequest(
            InterfaceLanguage: r.InterfaceLanguage, DailyGoalMinutes: r.DailyGoalMinutes, LearningGoal: r.LearningGoal,
            NotificationsEnabled: r.NotificationsEnabled, ReminderTime: r.ReminderTime, TimeZone: r.TimeZone, PreferredActivities: r.PreferredActivities), ct);
        await catalog.EnrollAsync(userId, Course.MakeId(r.TargetLanguage, r.InstructionLanguage), r.StartLevel, ct);
        var user = await db.Users.FirstAsync(u => u.Id == userId, ct);
        user.OnboardingCompleted = true;
        await db.SaveChangesAsync(ct);
        return await GetAsync(userId, ct);
    }

    public async Task<List<ConsentDto>> ConsentsAsync(Guid userId, CancellationToken ct)
    {
        var all = await db.ConsentRecords.Where(c => c.UserId == userId).OrderByDescending(c => c.RecordedAt).ToListAsync(ct);
        return all.GroupBy(c => c.Type).Select(g => g.First()).Select(c => new ConsentDto(c.Type, c.Version, c.Granted, c.RecordedAt)).ToList();
    }

    private static readonly string[] ConsentTypes = ["terms", "privacy", "marketing", "analytics", "ai_processing", "voice_processing"];

    public async Task<List<ConsentDto>> RecordConsentAsync(Guid userId, ConsentRequest r, CancellationToken ct)
    {
        if (!ConsentTypes.Contains(r.Type)) throw AppException.Validation("type", "Unknown consent type");
        db.ConsentRecords.Add(new ConsentRecord { UserId = userId, Type = r.Type, Version = r.Version, Granted = r.Granted });
        await db.SaveChangesAsync(ct);
        return await ConsentsAsync(userId, ct);
    }

    public async Task<bool> HasConsentAsync(Guid userId, string type, CancellationToken ct) =>
        await db.ConsentRecords.Where(c => c.UserId == userId && c.Type == type).OrderByDescending(c => c.RecordedAt).Select(c => (bool?)c.Granted).FirstOrDefaultAsync(ct) ?? false;

    /// <summary>GDPR Art. 15/20 export of personal data held about the user.</summary>
    public async Task<object> ExportAsync(Guid userId, CancellationToken ct)
    {
        var user = await db.Users.AsNoTracking().FirstAsync(u => u.Id == userId, ct);
        await audit.LogAsync("me.export", "user", userId.ToString(), ct: ct);
        return new
        {
            exportedAt = DateTime.UtcNow,
            account = new { user.Id, user.Email, user.DisplayName, user.IsGuest, user.EmailConfirmed, user.CreatedAt, user.LastActiveAt, user.ExternalProvider },
            settings = await db.UserSettings.AsNoTracking().Where(s => s.UserId == userId).FirstOrDefaultAsync(ct),
            consents = await db.ConsentRecords.AsNoTracking().Where(c => c.UserId == userId).ToListAsync(ct),
            enrollments = await db.CourseEnrollments.AsNoTracking().Where(e => e.UserId == userId).ToListAsync(ct),
            lessonProgress = await db.UserLessonProgress.AsNoTracking().Where(p => p.UserId == userId).ToListAsync(ct),
            attempts = await db.LessonAttempts.AsNoTracking().Where(a => a.UserId == userId).Select(a => new { a.Id, a.CourseId, a.LessonId, a.Mode, a.CompletedAt, a.Score, a.XpEarned }).ToListAsync(ct),
            vocabulary = await db.UserVocabularyProgress.AsNoTracking().Where(v => v.UserId == userId).ToListAsync(ct),
            collections = await db.VocabularyCollections.AsNoTracking().Where(c => c.UserId == userId).Include(c => c.Items).ToListAsync(ct),
            mistakes = await db.UserMistakes.AsNoTracking().Where(m => m.UserId == userId).ToListAsync(ct),
            xp = await db.XpTransactions.AsNoTracking().Where(x => x.UserId == userId).Select(x => new { x.Amount, x.Reason, x.CreatedAt }).ToListAsync(ct),
            streak = await db.UserStreaks.AsNoTracking().Where(s => s.UserId == userId).FirstOrDefaultAsync(ct),
            achievements = await db.UserAchievements.AsNoTracking().Where(a => a.UserId == userId).ToListAsync(ct),
            aiConversations = await db.AiConversations.AsNoTracking().Where(c => c.UserId == userId).Include(c => c.Messages).ToListAsync(ct),
            subscriptions = await db.UserSubscriptions.AsNoTracking().Where(s => s.UserId == userId).ToListAsync(ct),
            devices = await db.UserDevices.AsNoTracking().Where(d => d.UserId == userId).Select(d => new { d.Platform, d.CreatedAt, d.LastSeenAt }).ToListAsync(ct),
            feedback = await db.UserFeedback.AsNoTracking().Where(f => f.UserId == userId).ToListAsync(ct),
        };
    }

    /// <summary>Permanently deletes the account and all personal data (cascade).</summary>
    public async Task DeleteAccountAsync(Guid userId, DeleteAccountRequest r, CancellationToken ct)
    {
        if (r.Confirm != "DELETE") throw AppException.Validation("confirm", "Type DELETE to confirm");
        var user = await users.FindByIdAsync(userId.ToString()) ?? throw AppException.NotFound("User");
        if (!user.IsGuest && await users.HasPasswordAsync(user) && (r.Password is null || !await users.CheckPasswordAsync(user, r.Password)))
            throw AppException.Validation("password", "Password is incorrect");
        // Tables without FK cascade to users
        await db.ExerciseAttempts.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.ReviewLogs.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.ReviewSessions.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.XpTransactions.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.AiUsageRecords.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.SyncOperations.Where(x => x.UserId == userId).ExecuteDeleteAsync(ct);
        await db.UserFeedback.Where(x => x.UserId == userId).ExecuteUpdateAsync(s => s.SetProperty(f => f.UserId, (Guid?)null), ct);
        await db.SupportRequests.Where(x => x.UserId == userId).ExecuteUpdateAsync(s => s.SetProperty(f => f.UserId, (Guid?)null).SetProperty(f => f.Email, (string?)null), ct);
        await audit.LogAsync("me.delete_account", "user", userId.ToString(), ct: ct);
        var result = await users.DeleteAsync(user);
        if (!result.Succeeded) throw new AppException(500, "internal_error", "Account deletion failed");
    }
}

public class LegalService(Microsoft.Extensions.Options.IOptions<ContentOptions> options)
{
    public const string CurrentVersion = "2026-12-draft";

    public LegalDocumentDto Get(string key, string lang)
    {
        if (key is not ("privacy" or "terms")) throw AppException.NotFound("Document");
        if (!Languages.IsValid(lang)) lang = "en";
        var dir = AppPaths.Resolve(options.Value.LegalPath);
        var file = Path.Combine(dir, $"{key}.{lang}.md");
        if (!File.Exists(file)) file = Path.Combine(dir, $"{key}.en.md");
        if (!File.Exists(file)) throw AppException.NotFound("Document");
        return new LegalDocumentDto(key, lang, CurrentVersion, File.ReadAllText(file), true, File.GetLastWriteTimeUtc(file));
    }
}
