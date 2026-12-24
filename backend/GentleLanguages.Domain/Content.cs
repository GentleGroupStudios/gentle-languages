namespace GentleLanguages.Domain;

/*
 * Content entities use stable string ids that match the version-controlled content source
 * (content/{lang}/...). Multilingual text (titles, objectives, explanations) is stored as JSON maps
 * {"en": "...", "de": "...", "tr": "...", "bs": "...", "es": "...", "fr": "..."} in *Json columns (one row per item instead of one
 * row per item × language), which keeps imports idempotent and lets a target-language lesson serve all
 * instruction languages. Data that must be searched (vocabulary translations) is fully normalized.
 */

public class Language
{
    public string Code { get; set; } = "";
    public string NativeName { get; set; } = "";
    public string NamesJson { get; set; } = "{}";
    public string SpecialCharacters { get; set; } = "";
    public string Locale { get; set; } = "";
    public bool IsActive { get; set; } = true;
    public int SortOrder { get; set; }
}

public class Course
{
    public string Id { get; set; } = ""; // "{target}-{instruction}"
    public string TargetLanguage { get; set; } = "";
    public string InstructionLanguage { get; set; } = "";
    public bool IsActive { get; set; } = true;
    public static string MakeId(string target, string instruction) => $"{target}-{instruction}";
}

public class CefrLevelInfo
{
    public string TargetLanguage { get; set; } = "";
    public string Level { get; set; } = "";
    public string TitleJson { get; set; } = "{}";
    public string DescriptionJson { get; set; } = "{}";
    public string ObjectivesJson { get; set; } = "[]";
}

public class Chapter
{
    public string Id { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public string Level { get; set; } = "";
    public int Order { get; set; }
    public string TitleJson { get; set; } = "{}";
    public string DescriptionJson { get; set; } = "{}";
    public string Topic { get; set; } = "";
    public string ObjectivesJson { get; set; } = "[]";
    public string GrammarTopics { get; set; } = "";
    public List<Unit> Units { get; set; } = [];
}

public class Unit
{
    public string Id { get; set; } = "";
    public string ChapterId { get; set; } = "";
    public int Order { get; set; }
    public string TitleJson { get; set; } = "{}";
    public List<Lesson> Lessons { get; set; } = [];
}

public class Lesson
{
    public string Id { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public string Level { get; set; } = "";
    public string ChapterId { get; set; } = "";
    public string UnitId { get; set; } = "";
    public int Order { get; set; }
    /// <summary>Global position within the target-language course (for sequencing).</summary>
    public int Sequence { get; set; }
    public string Kind { get; set; } = "vocabulary";
    public string TitleJson { get; set; } = "{}";
    public string? TargetTitle { get; set; }
    public string ObjectivesJson { get; set; } = "[]";
    public int EstimatedMinutes { get; set; } = 10;
    public string GrammarTopics { get; set; } = "";
    /// <summary>False while only planned in the curriculum (no lesson source yet).</summary>
    public bool IsAuthored { get; set; }
    public ContentStatus Status { get; set; } = ContentStatus.Draft;
    public int Version { get; set; } = 1;
    /// <summary>intro, culturalNote, grammarNote, dialogue, reading, vocabularyIds, reviewVocabularyIds</summary>
    public string ContentJson { get; set; } = "{}";
    public string? ContentHash { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string? UpdatedBy { get; set; }
    public Guid ConcurrencyStamp { get; set; } = Guid.NewGuid();
    public List<Exercise> Exercises { get; set; } = [];
}

public class Exercise
{
    public string Id { get; set; } = "";
    public string? LessonId { get; set; }
    public string? GrammarTopicId { get; set; }
    public string TargetLanguage { get; set; } = "";
    public string Type { get; set; } = "";
    public string Archetype { get; set; } = "";
    public string Skill { get; set; } = "";
    public string Level { get; set; } = "";
    public int Difficulty { get; set; } = 1;
    public int Xp { get; set; } = 5;
    public bool Generated { get; set; }
    public int Order { get; set; }
    /// <summary>Full multilingual exercise document (dist format, see scripts/content/build.ts).</summary>
    public string PayloadJson { get; set; } = "{}";
    public string VocabularyIds { get; set; } = "";
}

public class VocabularyEntry
{
    public string Id { get; set; } = "";
    public string Language { get; set; } = "";
    public string Text { get; set; } = "";
    public string? Lemma { get; set; }
    public string Pos { get; set; } = "";
    public string? Gender { get; set; }
    public string? Plural { get; set; }
    public string? Ipa { get; set; }
    public string Level { get; set; } = "A1";
    public string? Topic { get; set; }
    public string? LessonId { get; set; }
    public string? ChapterId { get; set; }
    public string Register { get; set; } = "neutral";
    public string? Region { get; set; }
    public string? Image { get; set; }
    /// <summary>forms, example, notes, synonyms, antonyms, definition</summary>
    public string DataJson { get; set; } = "{}";
    public ContentStatus Status { get; set; } = ContentStatus.Draft;
    public List<VocabularyTranslation> Translations { get; set; } = [];
}

public class VocabularyTranslation
{
    public long Id { get; set; }
    public string VocabularyEntryId { get; set; } = "";
    public string Language { get; set; } = "";
    public string Text { get; set; } = "";
    public string NormalizedText { get; set; } = "";
    public bool IsPrimary { get; set; }
    public int Order { get; set; }
}

public class GrammarTopic
{
    public string Id { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public string Level { get; set; } = "";
    public string Category { get; set; } = "";
    public string TitleJson { get; set; } = "{}";
    public ContentStatus Status { get; set; } = ContentStatus.Draft;
    public int Version { get; set; } = 1;
    /// <summary>explanation, rules, commonMistakes, related</summary>
    public string ContentJson { get; set; } = "{}";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public Guid ConcurrencyStamp { get; set; } = Guid.NewGuid();
}

public class LibraryItem
{
    public string Id { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public string Level { get; set; } = "";
    public string Kind { get; set; } = "reading"; // reading | listening
    public string Genre { get; set; } = "";
    public string? Topic { get; set; }
    public string TitleJson { get; set; } = "{}";
    public int WordCount { get; set; }
    public ContentStatus Status { get; set; } = ContentStatus.Draft;
    public int Version { get; set; } = 1;
    public string ContentJson { get; set; } = "{}";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public Guid ConcurrencyStamp { get; set; } = Guid.NewGuid();
}

public class RoleplayScenario
{
    public string Id { get; set; } = "";
    public string MinLevel { get; set; } = "A1";
    public string Icon { get; set; } = "chat";
    public string TitleJson { get; set; } = "{}";
    public string DescriptionJson { get; set; } = "{}";
    public string AiRoleJson { get; set; } = "{}";
    public string LearnerRoleJson { get; set; } = "{}";
    public string GoalsJson { get; set; } = "[]";
    public bool IsActive { get; set; } = true;
    public int SortOrder { get; set; }
}

public class Achievement
{
    public string Key { get; set; } = "";
    public string Category { get; set; } = "";
    public string Icon { get; set; } = "star";
    public string Metric { get; set; } = "";
    public int Target { get; set; }
    public int XpReward { get; set; }
    public string TitleJson { get; set; } = "{}";
    public string DescriptionJson { get; set; } = "{}";
    public int SortOrder { get; set; }
}

public class QuestDefinition
{
    public string Key { get; set; } = "";
    public string Period { get; set; } = "daily"; // daily | weekly
    public string Metric { get; set; } = "";
    public int Target { get; set; }
    public int XpReward { get; set; }
    public string TitleJson { get; set; } = "{}";
    public bool IsActive { get; set; } = true;
}

public class ContentVersion
{
    public long Id { get; set; }
    public string EntityType { get; set; } = "";
    public string EntityId { get; set; } = "";
    public int Version { get; set; }
    public ContentStatus Status { get; set; }
    public string DocumentJson { get; set; } = "{}";
    public DateTime ChangedAt { get; set; } = DateTime.UtcNow;
    public string? ChangedBy { get; set; }
    public string? Note { get; set; }
}

public class ContentReviewRecord
{
    public long Id { get; set; }
    public string EntityType { get; set; } = "";
    public string EntityId { get; set; } = "";
    public ContentStatus FromStatus { get; set; }
    public ContentStatus ToStatus { get; set; }
    public Guid ReviewerId { get; set; }
    public DateTime At { get; set; } = DateTime.UtcNow;
    public string? Note { get; set; }
}

public class ContentImportJob
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime? FinishedAt { get; set; }
    public string Status { get; set; } = "running";
    public string Source { get; set; } = "";
    public string SummaryJson { get; set; } = "{}";
    public string ErrorsJson { get; set; } = "[]";
    public string? TriggeredBy { get; set; }
    public string VersionsJson { get; set; } = "{}";
}

public class AudioAsset
{
    public string Hash { get; set; } = "";
    public string Language { get; set; } = "";
    public string Text { get; set; } = "";
    public string Voice { get; set; } = "";
    public string Provider { get; set; } = "";
    public string Path { get; set; } = "";
    public long SizeBytes { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
