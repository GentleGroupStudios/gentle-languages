using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;

namespace GentleLanguages.Application.Common;

public interface IAppDbContext
{
    DbSet<AppUser> Users { get; }
    DbSet<AppRole> Roles { get; }
    DbSet<Microsoft.AspNetCore.Identity.IdentityUserRole<Guid>> UserRoles { get; }
    DbSet<UserSettings> UserSettings { get; }
    DbSet<RefreshToken> RefreshTokens { get; }
    DbSet<UserDevice> UserDevices { get; }
    DbSet<ConsentRecord> ConsentRecords { get; }

    DbSet<Language> Languages { get; }
    DbSet<Course> Courses { get; }
    DbSet<CefrLevelInfo> CefrLevels { get; }
    DbSet<Chapter> Chapters { get; }
    DbSet<Unit> Units { get; }
    DbSet<Lesson> Lessons { get; }
    DbSet<Exercise> Exercises { get; }
    DbSet<VocabularyEntry> VocabularyEntries { get; }
    DbSet<VocabularyTranslation> VocabularyTranslations { get; }
    DbSet<GrammarTopic> GrammarTopics { get; }
    DbSet<LibraryItem> LibraryItems { get; }
    DbSet<RoleplayScenario> RoleplayScenarios { get; }
    DbSet<Achievement> Achievements { get; }
    DbSet<QuestDefinition> QuestDefinitions { get; }
    DbSet<ContentVersion> ContentVersions { get; }
    DbSet<ContentReviewRecord> ContentReviewRecords { get; }
    DbSet<ContentImportJob> ContentImportJobs { get; }
    DbSet<AudioAsset> AudioAssets { get; }

    DbSet<CourseEnrollment> CourseEnrollments { get; }
    DbSet<UserLessonProgress> UserLessonProgress { get; }
    DbSet<Assessment> Assessments { get; }
    DbSet<LessonAttempt> LessonAttempts { get; }
    DbSet<ExerciseAttempt> ExerciseAttempts { get; }
    DbSet<UserSkillProgress> UserSkillProgress { get; }
    DbSet<UserMistake> UserMistakes { get; }
    DbSet<UserVocabularyProgress> UserVocabularyProgress { get; }
    DbSet<ReviewLog> ReviewLogs { get; }
    DbSet<ReviewSession> ReviewSessions { get; }
    DbSet<VocabularyCollection> VocabularyCollections { get; }
    DbSet<VocabularyCollectionItem> VocabularyCollectionItems { get; }
    DbSet<LibraryProgress> LibraryProgress { get; }
    DbSet<Certificate> Certificates { get; }
    DbSet<SyncOperationLog> SyncOperations { get; }

    DbSet<XpTransaction> XpTransactions { get; }
    DbSet<UserStreak> UserStreaks { get; }
    DbSet<DailyActivity> DailyActivities { get; }
    DbSet<UserAchievement> UserAchievements { get; }
    DbSet<UserQuest> UserQuests { get; }

    DbSet<AiConversation> AiConversations { get; }
    DbSet<AiMessage> AiMessages { get; }
    DbSet<AiUsageRecord> AiUsageRecords { get; }
    DbSet<AiFeedbackRecord> AiFeedbackRecords { get; }

    DbSet<SubscriptionPlan> SubscriptionPlans { get; }
    DbSet<UserSubscription> UserSubscriptions { get; }
    DbSet<Entitlement> Entitlements { get; }
    DbSet<PurchaseTransaction> PurchaseTransactions { get; }
    DbSet<ProviderWebhookEvent> ProviderWebhookEvents { get; }

    DbSet<AuditLog> AuditLogs { get; }
    DbSet<FeatureFlag> FeatureFlags { get; }
    DbSet<ApplicationSetting> ApplicationSettings { get; }
    DbSet<UserFeedback> UserFeedback { get; }
    DbSet<SupportRequest> SupportRequests { get; }

    DatabaseFacade Database { get; }
    Microsoft.EntityFrameworkCore.ChangeTracking.ChangeTracker ChangeTracker { get; }
    Task<int> SaveChangesAsync(CancellationToken ct = default);
}

public interface ICurrentUser
{
    Guid? Id { get; }
    bool IsAuthenticated { get; }
    bool IsGuest { get; }
    string? Email { get; }
    IReadOnlyList<string> Roles { get; }
    string? Ip { get; }
    bool IsInRole(string role);
    Guid RequireId();
}

public interface IAuditLogger
{
    Task LogAsync(string action, string? entityType = null, string? entityId = null, object? details = null, CancellationToken ct = default);
}

public interface IEmailSender
{
    bool IsConfigured { get; }
    Task SendAsync(string to, string subject, string htmlBody, CancellationToken ct = default);
}

public interface ITokenService
{
    (string Token, DateTime ExpiresAt) CreateAccessToken(AppUser user, IList<string> roles);
    string CreateRefreshTokenValue();
    string Hash(string value);
}
