namespace GentleLanguages.Domain;

public static class Languages
{
    public static readonly string[] All = ["en", "de", "tr", "bs"];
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
