using Microsoft.AspNetCore.Identity;

namespace GentleLanguages.Domain;

public class AppUser : IdentityUser<Guid>
{
    public string DisplayName { get; set; } = "";
    public bool IsGuest { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastActiveAt { get; set; }
    public DateTime? SuspendedAt { get; set; }
    public string? SuspensionReason { get; set; }
    public bool OnboardingCompleted { get; set; }
    public Guid? ActiveEnrollmentId { get; set; }
    public string? ExternalProvider { get; set; }
    public string? ExternalSubject { get; set; }

    public UserSettings? Settings { get; set; }
}

public class AppRole : IdentityRole<Guid>
{
    public AppRole() { }
    public AppRole(string name) : base(name) { }
}

public class UserSettings
{
    public Guid UserId { get; set; }
    public string InterfaceLanguage { get; set; } = "en";
    public string Theme { get; set; } = "system";
    public int DailyGoalMinutes { get; set; } = 10;
    public string? LearningGoal { get; set; }
    public bool SoundEffects { get; set; } = true;
    public bool AutoplayAudio { get; set; } = true;
    public bool SpeakingEnabled { get; set; } = true;
    public bool ListeningEnabled { get; set; } = true;
    public double PlaybackRate { get; set; } = 1.0;
    public double FontScale { get; set; } = 1.0;
    public bool ReducedMotion { get; set; }
    public bool HighContrast { get; set; }
    public bool AcceptMissingDiacritics { get; set; } = true;
    public bool ShowTransliteration { get; set; }
    public bool LeaderboardOptIn { get; set; }
    public bool NotificationsEnabled { get; set; }
    public string? ReminderTime { get; set; }
    public string? QuietHoursStart { get; set; } = "22:00";
    public string? QuietHoursEnd { get; set; } = "07:00";
    public bool NotifyStreak { get; set; } = true;
    public bool NotifyReviews { get; set; } = true;
    public bool NotifyWeeklySummary { get; set; } = true;
    public bool NotifyAchievements { get; set; } = true;
    public bool NotifyNewContent { get; set; }
    public string TimeZone { get; set; } = "UTC";
    public string PreferredActivities { get; set; } = "";
    /// <summary>Local date of the last reminder push (prevents duplicates).</summary>
    public DateOnly? LastReminderDate { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class RefreshToken
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string TokenHash { get; set; } = "";
    public Guid FamilyId { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public string? RevokedReason { get; set; }
    public Guid? ReplacedById { get; set; }
    public DateTime? LastUsedAt { get; set; }
    public string? Device { get; set; }
    public string? CreatedByIp { get; set; }
    public bool IsActive(DateTime now) => RevokedAt is null && ExpiresAt > now;
}

public class UserDevice
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Token { get; set; } = "";
    public string Platform { get; set; } = "";
    public string TimeZone { get; set; } = "UTC";
    public string? AppVersion { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime LastSeenAt { get; set; } = DateTime.UtcNow;
}

public class ConsentRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Type { get; set; } = "";
    public string Version { get; set; } = "";
    public bool Granted { get; set; }
    public DateTime RecordedAt { get; set; } = DateTime.UtcNow;
}
