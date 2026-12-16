namespace GentleLanguages.Domain;

public class XpTransaction
{
    public long Id { get; set; }
    public Guid UserId { get; set; }
    public string? CourseId { get; set; }
    public int Amount { get; set; }
    public string Reason { get; set; } = "";
    /// <summary>Unique per (UserId, Reason, SourceId) → duplicate submissions cannot grant XP twice.</summary>
    public string SourceId { get; set; } = "";
    public DateOnly LocalDate { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class UserStreak
{
    public Guid UserId { get; set; }
    public int Current { get; set; }
    public int Longest { get; set; }
    public DateOnly? LastActivityDate { get; set; }
    public int FreezesAvailable { get; set; } = 1;
    public DateOnly? LastFreezeUsedOn { get; set; }
}

public class DailyActivity
{
    public Guid UserId { get; set; }
    public DateOnly Date { get; set; }
    public int Seconds { get; set; }
    public int Xp { get; set; }
    public int Lessons { get; set; }
    public int Exercises { get; set; }
    public int Correct { get; set; }
    public int Reviews { get; set; }
    public int ListeningExercises { get; set; }
    public int SpeakingExercises { get; set; }
}

public class UserAchievement
{
    public Guid UserId { get; set; }
    public string AchievementKey { get; set; } = "";
    public DateTime UnlockedAt { get; set; } = DateTime.UtcNow;
}

public class UserQuest
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string QuestKey { get; set; } = "";
    public DateOnly PeriodStart { get; set; }
    public int Progress { get; set; }
    public int Target { get; set; }
    public DateTime? CompletedAt { get; set; }
}

public class AiConversation
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string Mode { get; set; } = "chat";
    public string? ScenarioId { get; set; }
    public string Title { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? FinishedAt { get; set; }
    public string? ResultJson { get; set; }
    public List<AiMessage> Messages { get; set; } = [];
}

public class AiMessage
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ConversationId { get; set; }
    public string Role { get; set; } = "user";
    public string Content { get; set; } = "";
    public string? MetaJson { get; set; }
    public string? IdempotencyKey { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class AiUsageRecord
{
    public long Id { get; set; }
    public Guid UserId { get; set; }
    public DateOnly Date { get; set; }
    public string Feature { get; set; } = "";
    public string Provider { get; set; } = "";
    public string Model { get; set; } = "";
    public int InputTokens { get; set; }
    public int OutputTokens { get; set; }
    public decimal CostUsd { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class AiFeedbackRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = "";
    public string? ExerciseId { get; set; }
    public string Kind { get; set; } = "writing";
    public int InputLength { get; set; }
    public string ResultJson { get; set; } = "{}";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class SubscriptionPlan
{
    public string Id { get; set; } = "";
    public string Key { get; set; } = "";
    public string Period { get; set; } = "month";
    public int TrialDays { get; set; }
    public string TitleJson { get; set; } = "{}";
    public string DescriptionJson { get; set; } = "{}";
    public string FeaturesJson { get; set; } = "[]";
    public string? IosProductId { get; set; }
    public string? AndroidProductId { get; set; }
    public string? PriceDisplay { get; set; }
    public bool IsActive { get; set; } = true;
}

public class UserSubscription
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string PlanKey { get; set; } = "";
    public SubscriptionStatus Status { get; set; }
    public string Store { get; set; } = "";
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime? RenewsAt { get; set; }
    public DateTime? ExpiresAt { get; set; }
    public string? OriginalTransactionId { get; set; }
    public bool IsSandbox { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class Entitlement
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Key { get; set; } = "premium";
    public string Source { get; set; } = "";
    public DateTime GrantedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public bool IsSandbox { get; set; }
    public bool IsActive(DateTime now) => RevokedAt is null && (ExpiresAt is null || ExpiresAt > now);
}

public class PurchaseTransaction
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Store { get; set; } = "";
    public string ProductId { get; set; } = "";
    public string TransactionId { get; set; } = "";
    public DateTime PurchasedAt { get; set; }
    public DateTime? ExpiresAt { get; set; }
    public bool IsSandbox { get; set; }
    public string RawJson { get; set; } = "{}";
}

public class ProviderWebhookEvent
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Provider { get; set; } = "";
    public string EventId { get; set; } = "";
    public string Type { get; set; } = "";
    public DateTime ReceivedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ProcessedAt { get; set; }
    public string PayloadJson { get; set; } = "{}";
    public string? Error { get; set; }
}

public class AuditLog
{
    public long Id { get; set; }
    public DateTime At { get; set; } = DateTime.UtcNow;
    public Guid? UserId { get; set; }
    public string? UserEmail { get; set; }
    public string Action { get; set; } = "";
    public string? EntityType { get; set; }
    public string? EntityId { get; set; }
    public string? Details { get; set; }
    public string? Ip { get; set; }
}

public class FeatureFlag
{
    public string Key { get; set; } = "";
    public bool Enabled { get; set; }
    public string? Description { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class ApplicationSetting
{
    public string Key { get; set; } = "";
    public string Value { get; set; } = "";
    public string? Description { get; set; }
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class UserFeedback
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid? UserId { get; set; }
    public string Type { get; set; } = "other";
    public string Message { get; set; } = "";
    public string? ContextJson { get; set; }
    public string Status { get; set; } = "new";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class SupportRequest
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid? UserId { get; set; }
    public string? Email { get; set; }
    public string Subject { get; set; } = "";
    public string Message { get; set; } = "";
    public string Status { get; set; } = "open";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
