namespace GentleLanguages.Domain;

public static class Languages
{
    public static readonly string[] All = ["en", "de", "tr", "bs", "es", "fr"];

    /// <summary>
    /// Instruction languages every localized content map must contain (minus the course's own target language).
    /// Mirrors REQUIRED_TRANSLATION_LANGS in scripts/content/schema.ts. Spanish ("es") is required since 2026-12-25; French ("fr") is
    /// not listed yet: existing content has no French translations so far and falls back to English at runtime
    /// (see L10n.Pick). Add "fr" here (and in schema.ts and the admin REQUIRED_LANGS) once its retrofit of
    /// existing content is complete.
    /// </summary>
    public static readonly string[] RequiredTranslations = ["en", "de", "tr", "bs", "es"];

    public static bool IsValid(string? code) => code is not null && All.Contains(code);
}

public static class CefrLevels
{
    public static readonly string[] All = ["A1", "A2", "B1", "B2", "C1"];
    public static bool IsValid(string? level) => level is not null && All.Contains(level);
    public static int Index(string level) => Array.IndexOf(All, level);
}

public static class Skills
{
    public const string Vocabulary = "vocabulary", Grammar = "grammar", Reading = "reading", Writing = "writing",
        Listening = "listening", Speaking = "speaking", Communication = "communication";
    public static readonly string[] All = [Vocabulary, Grammar, Reading, Writing, Listening, Speaking, Communication];
}

public enum ContentStatus { Draft, Reviewed, Approved, Published }

public enum LessonState { Locked, Available, InProgress, Completed }

public enum CardState { New, Learning, Review, Relearning }

public enum AttemptMode { Lesson, Practice, Review, ChapterTest, LevelTest, Placement, PracticeExam }

public enum SubscriptionStatus { Active, Trial, Grace, Cancelled, Expired }

public static class Roles
{
    public const string User = "User", ContentCreator = "ContentCreator", Translator = "Translator", Reviewer = "Reviewer",
        Administrator = "Administrator", SuperAdministrator = "SuperAdministrator";
    public static readonly string[] All = [User, ContentCreator, Translator, Reviewer, Administrator, SuperAdministrator];
    public static readonly string[] Staff = [ContentCreator, Translator, Reviewer, Administrator, SuperAdministrator];
    public static readonly string[] Admins = [Administrator, SuperAdministrator];
}
