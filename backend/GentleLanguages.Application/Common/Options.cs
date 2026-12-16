namespace GentleLanguages.Application.Common;

public class AppOptions
{
    public const string Section = "App";
    public string Name { get; set; } = "Gentle Languages";
    public string PublicWebUrl { get; set; } = "http://localhost:8081";
    public string? PublicApiUrl { get; set; }
    public string SupportEmail { get; set; } = "support@example.com";
    /// <summary>Maximum XP that can be earned per user per local day (anti-abuse).</summary>
    public int DailyXpCap { get; set; } = 5000;
    public bool RequireEmailVerification { get; set; }
}

public class JwtOptions
{
    public const string Section = "Jwt";
    public string Issuer { get; set; } = "gentle-languages";
    public string Audience { get; set; } = "gentle-languages-clients";
    /// <summary>≥ 32 characters. Must come from secret configuration in production.</summary>
    public string SigningKey { get; set; } = "";
    public int AccessTokenMinutes { get; set; } = 15;
    public int RefreshTokenDays { get; set; } = 60;
}

public class ContentOptions
{
    public const string Section = "Content";
    /// <summary>Serve draft/reviewed/approved content (not only published). True during pre-release.</summary>
    public bool ServeDraft { get; set; } = true;
    /// <summary>Folder containing content dist packages ({lang}.json, shared.json).</summary>
    public string DistPath { get; set; } = "content-dist";
    /// <summary>Import content on startup when the package version changed.</summary>
    public bool AutoImport { get; set; }
    public string LegalPath { get; set; } = "legal";
}

public class AiOptions
{
    public const string Section = "Ai";
    /// <summary>"anthropic" or "none".</summary>
    public string Provider { get; set; } = "none";
    public string? ApiKey { get; set; }
    public string Model { get; set; } = "claude-opus-5-5";
    public string WritingModel { get; set; } = "claude-opus-5-5";
    public int MaxOutputTokens { get; set; } = 4000;
    public int FreeDailyMessages { get; set; } = 15;
    public int PremiumDailyMessages { get; set; } = 200;
    public int FreeDailyWritingEvaluations { get; set; } = 3;
    public int PremiumDailyWritingEvaluations { get; set; } = 50;
    /// <summary>Hard stop for all AI calls once the platform-wide daily cost reaches this amount.</summary>
    public decimal GlobalDailyCostLimitUsd { get; set; } = 20m;
    public decimal InputCostPerMTokUsd { get; set; } = 4m;
    public decimal OutputCostPerMTokUsd { get; set; } = 20m;
    public int ConversationRetentionDays { get; set; } = 180;
    public bool Enabled => Provider != "none" && !string.IsNullOrWhiteSpace(ApiKey);
}

public class SpeechOptions
{
    public const string Section = "Speech";
    /// <summary>"azure" or "none".</summary>
    public string Provider { get; set; } = "none";
    public string? Key { get; set; }
    public string? Region { get; set; }
    public string AudioCachePath { get; set; } = "audio-cache";
    /// <summary>Languages where pronunciation assessment was verified with the provider (e.g. "en,de").</summary>
    public string PronunciationAssessmentLanguages { get; set; } = "en,de";
    public string RecognitionLanguages { get; set; } = "en,de,tr,bs";
    public string TtsLanguages { get; set; } = "en,de,tr,bs";
    public bool Enabled => Provider != "none" && !string.IsNullOrWhiteSpace(Key) && !string.IsNullOrWhiteSpace(Region);
}

public class BillingOptions
{
    public const string Section = "Billing";
    /// <summary>"disabled", "sandbox" (development entitlements, no payment) or "live" (RevenueCat).</summary>
    public string Mode { get; set; } = "sandbox";
    public string? RevenueCatSecretKey { get; set; }
    public string? WebhookAuthorization { get; set; }
    public string EntitlementId { get; set; } = "premium";
    /// <summary>When true, free users can download only this many chapters for offline use.</summary>
    public int FreeOfflineChapters { get; set; } = 2;
    public bool MonetizationEnabled { get; set; } = true;
}

public class EmailOptions
{
    public const string Section = "Email";
    public string? SmtpHost { get; set; }
    public int SmtpPort { get; set; } = 587;
    public bool UseSsl { get; set; } = true;
    public string? Username { get; set; }
    public string? Password { get; set; }
    public string From { get; set; } = "no-reply@example.com";
    public string FromName { get; set; } = "Gentle Languages";
}

public class ExternalAuthOptions
{
    public const string Section = "ExternalAuth";
    public string? GoogleClientIds { get; set; }
    public string? AppleBundleIds { get; set; }
}

public static class AppPaths
{
    /// <summary>Relative paths are resolved against the application folder (where content-dist and legal are copied).</summary>
    public static string Resolve(string path) => Path.IsPathRooted(path) ? path : Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, path));
}
