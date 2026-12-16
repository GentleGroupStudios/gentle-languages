namespace GentleLanguages.Domain;

public class CourseEnrollment
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public string InstructionLanguage { get; set; } = "";
    public string CurrentLevel { get; set; } = "A1";
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastActivityAt { get; set; }
    public string? LastLessonId { get; set; }
    public int Xp { get; set; }
    public bool IsArchived { get; set; }
}

public class UserLessonProgress
{
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string LessonId { get; set; } = "";
    public bool Completed { get; set; }
    public double BestScore { get; set; }
    public int Attempts { get; set; }
    public DateTime? CompletedAt { get; set; }
    public DateTime? LastAttemptAt { get; set; }
    public bool Bookmarked { get; set; }
}

public class Assessment
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Kind { get; set; } = ""; // placement | chapter_test | level_test | practice_exam
    public string CourseId { get; set; } = "";
    public string? Level { get; set; }
    public string? ChapterId { get; set; }
    public string ExerciseIds { get; set; } = "";
    public double PassScore { get; set; } = 0.7;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class LessonAttempt
{
    public Guid Id { get; set; } // client-generated attemptId → idempotency
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string? LessonId { get; set; }
    public Guid? AssessmentId { get; set; }
    public AttemptMode Mode { get; set; }
    public DateTime StartedAt { get; set; }
    public DateTime CompletedAt { get; set; }
    public int DurationSeconds { get; set; }
    public double Score { get; set; }
    public double Accuracy { get; set; }
    public int CorrectCount { get; set; }
    public int TotalCount { get; set; }
    public int XpEarned { get; set; }
    public string ResultJson { get; set; } = "{}";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ExerciseAttempt
{
    public long Id { get; set; }
    public Guid LessonAttemptId { get; set; }
    public Guid UserId { get; set; }
    public string ExerciseId { get; set; } = "";
    public string Skill { get; set; } = "";
    public string Verdict { get; set; } = "";
    public double Score { get; set; }
    public int TimeMs { get; set; }
    public string ResponseJson { get; set; } = "{}";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class UserSkillProgress
{
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string Skill { get; set; } = "";
    public int Attempts { get; set; }
    public double ScoreSum { get; set; }
    /// <summary>Exponential moving average of scores (0..1).</summary>
    public double Mastery { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class UserMistake
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string ExerciseId { get; set; } = "";
    public string? LessonId { get; set; }
    public string Skill { get; set; } = "";
    public string Prompt { get; set; } = "";
    public string LastAnswer { get; set; } = "";
    public string? CorrectAnswer { get; set; }
    public int Count { get; set; } = 1;
    public DateTime LastAt { get; set; } = DateTime.UtcNow;
    public DateTime? ResolvedAt { get; set; }
}

public class UserVocabularyProgress
{
    public Guid UserId { get; set; }
    public string VocabularyEntryId { get; set; } = "";
    public string Language { get; set; } = "";
    public CardState State { get; set; } = CardState.New;
    public double Stability { get; set; }
    public double Difficulty { get; set; }
    public int Reps { get; set; }
    public int Lapses { get; set; }
    public int CorrectCount { get; set; }
    public int IncorrectCount { get; set; }
    public DateTime? FirstLearnedAt { get; set; }
    public DateTime? LastReviewAt { get; set; }
    public DateTime? NextReviewAt { get; set; }
    public bool IsFavorite { get; set; }
}

public class ReviewLog
{
    public long Id { get; set; }
    public Guid UserId { get; set; }
    public string VocabularyEntryId { get; set; } = "";
    public string IdempotencyKey { get; set; } = "";
    public int Rating { get; set; }
    public DateTime ReviewedAt { get; set; }
    public CardState StateBefore { get; set; }
    public double StabilityAfter { get; set; }
    public double DifficultyAfter { get; set; }
    public int TimeMs { get; set; }
}

public class ReviewSession
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string Mode { get; set; } = "due";
    public int ItemCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? CompletedAt { get; set; }
}

public class VocabularyCollection
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Name { get; set; } = "";
    public string TargetLanguage { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<VocabularyCollectionItem> Items { get; set; } = [];
}

public class VocabularyCollectionItem
{
    public Guid CollectionId { get; set; }
    public string VocabularyEntryId { get; set; } = "";
    public DateTime AddedAt { get; set; } = DateTime.UtcNow;
}

public class LibraryProgress
{
    public Guid UserId { get; set; }
    public string LibraryItemId { get; set; } = "";
    public double Percent { get; set; }
    public bool Completed { get; set; }
    public bool Bookmarked { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class Certificate
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string Level { get; set; } = "";
    public double Score { get; set; }
    public DateTime IssuedAt { get; set; } = DateTime.UtcNow;
}

/// <summary>Processed offline-sync operations (idempotency).</summary>
public class SyncOperationLog
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string Type { get; set; } = "";
    public string Status { get; set; } = "";
    public string? ResultJson { get; set; }
    public DateTime ProcessedAt { get; set; } = DateTime.UtcNow;
}
