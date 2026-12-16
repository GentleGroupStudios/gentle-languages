using GentleLanguages.Application.Common;
using GentleLanguages.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Infrastructure.Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<AppUser, AppRole, Guid>(options), IAppDbContext
{
    public DbSet<UserSettings> UserSettings => Set<UserSettings>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<UserDevice> UserDevices => Set<UserDevice>();
    public DbSet<ConsentRecord> ConsentRecords => Set<ConsentRecord>();
    public DbSet<Language> Languages => Set<Language>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<CefrLevelInfo> CefrLevels => Set<CefrLevelInfo>();
    public DbSet<Chapter> Chapters => Set<Chapter>();
    public DbSet<Unit> Units => Set<Unit>();
    public DbSet<Lesson> Lessons => Set<Lesson>();
    public DbSet<Exercise> Exercises => Set<Exercise>();
    public DbSet<VocabularyEntry> VocabularyEntries => Set<VocabularyEntry>();
    public DbSet<VocabularyTranslation> VocabularyTranslations => Set<VocabularyTranslation>();
    public DbSet<GrammarTopic> GrammarTopics => Set<GrammarTopic>();
    public DbSet<LibraryItem> LibraryItems => Set<LibraryItem>();
    public DbSet<RoleplayScenario> RoleplayScenarios => Set<RoleplayScenario>();
    public DbSet<Achievement> Achievements => Set<Achievement>();
    public DbSet<QuestDefinition> QuestDefinitions => Set<QuestDefinition>();
    public DbSet<ContentVersion> ContentVersions => Set<ContentVersion>();
    public DbSet<ContentReviewRecord> ContentReviewRecords => Set<ContentReviewRecord>();
    public DbSet<ContentImportJob> ContentImportJobs => Set<ContentImportJob>();
    public DbSet<AudioAsset> AudioAssets => Set<AudioAsset>();
    public DbSet<CourseEnrollment> CourseEnrollments => Set<CourseEnrollment>();
    public DbSet<UserLessonProgress> UserLessonProgress => Set<UserLessonProgress>();
    public DbSet<Assessment> Assessments => Set<Assessment>();
    public DbSet<LessonAttempt> LessonAttempts => Set<LessonAttempt>();
    public DbSet<ExerciseAttempt> ExerciseAttempts => Set<ExerciseAttempt>();
    public DbSet<UserSkillProgress> UserSkillProgress => Set<UserSkillProgress>();
    public DbSet<UserMistake> UserMistakes => Set<UserMistake>();
    public DbSet<UserVocabularyProgress> UserVocabularyProgress => Set<UserVocabularyProgress>();
    public DbSet<ReviewLog> ReviewLogs => Set<ReviewLog>();
    public DbSet<ReviewSession> ReviewSessions => Set<ReviewSession>();
    public DbSet<VocabularyCollection> VocabularyCollections => Set<VocabularyCollection>();
    public DbSet<VocabularyCollectionItem> VocabularyCollectionItems => Set<VocabularyCollectionItem>();
    public DbSet<LibraryProgress> LibraryProgress => Set<LibraryProgress>();
    public DbSet<Certificate> Certificates => Set<Certificate>();
    public DbSet<SyncOperationLog> SyncOperations => Set<SyncOperationLog>();
    public DbSet<XpTransaction> XpTransactions => Set<XpTransaction>();
    public DbSet<UserStreak> UserStreaks => Set<UserStreak>();
    public DbSet<DailyActivity> DailyActivities => Set<DailyActivity>();
    public DbSet<UserAchievement> UserAchievements => Set<UserAchievement>();
    public DbSet<UserQuest> UserQuests => Set<UserQuest>();
    public DbSet<AiConversation> AiConversations => Set<AiConversation>();
    public DbSet<AiMessage> AiMessages => Set<AiMessage>();
    public DbSet<AiUsageRecord> AiUsageRecords => Set<AiUsageRecord>();
    public DbSet<AiFeedbackRecord> AiFeedbackRecords => Set<AiFeedbackRecord>();
    public DbSet<SubscriptionPlan> SubscriptionPlans => Set<SubscriptionPlan>();
    public DbSet<UserSubscription> UserSubscriptions => Set<UserSubscription>();
    public DbSet<Entitlement> Entitlements => Set<Entitlement>();
    public DbSet<PurchaseTransaction> PurchaseTransactions => Set<PurchaseTransaction>();
    public DbSet<ProviderWebhookEvent> ProviderWebhookEvents => Set<ProviderWebhookEvent>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
    public DbSet<FeatureFlag> FeatureFlags => Set<FeatureFlag>();
    public DbSet<ApplicationSetting> ApplicationSettings => Set<ApplicationSetting>();
    public DbSet<UserFeedback> UserFeedback => Set<UserFeedback>();
    public DbSet<SupportRequest> SupportRequests => Set<SupportRequest>();

    Task<int> IAppDbContext.SaveChangesAsync(CancellationToken ct) => base.SaveChangesAsync(ct);

    protected override void ConfigureConventions(ModelConfigurationBuilder b)
    {
        // Unicode everywhere (nvarchar); explicit lengths below for keyed/indexed columns.
        b.Properties<string>().AreUnicode();
        b.Properties<ContentStatus>().HaveConversion<string>().HaveMaxLength(16);
        b.Properties<CardState>().HaveConversion<string>().HaveMaxLength(16);
        b.Properties<AttemptMode>().HaveConversion<string>().HaveMaxLength(16);
        b.Properties<SubscriptionStatus>().HaveConversion<string>().HaveMaxLength(16);
        b.Properties<decimal>().HavePrecision(18, 6);
    }

    protected override void OnModelCreating(ModelBuilder m)
    {
        base.OnModelCreating(m);
        const int Id = 128, Short = 64, Lang = 8, Level = 4;

        // Identity
        m.Entity<AppUser>(e =>
        {
            e.Property(x => x.DisplayName).HasMaxLength(100);
            e.Property(x => x.ExternalProvider).HasMaxLength(32);
            e.Property(x => x.ExternalSubject).HasMaxLength(256);
            e.Property(x => x.SuspensionReason).HasMaxLength(500);
            e.HasIndex(x => new { x.ExternalProvider, x.ExternalSubject });
            e.HasIndex(x => x.CreatedAt);
            e.HasIndex(x => x.LastActiveAt);
            e.HasOne(x => x.Settings).WithOne().HasForeignKey<UserSettings>(s => s.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<UserSettings>(e =>
        {
            e.HasKey(x => x.UserId);
            e.Property(x => x.InterfaceLanguage).HasMaxLength(Lang);
            e.Property(x => x.Theme).HasMaxLength(16);
            e.Property(x => x.LearningGoal).HasMaxLength(32);
            e.Property(x => x.ReminderTime).HasMaxLength(5);
            e.Property(x => x.QuietHoursStart).HasMaxLength(5);
            e.Property(x => x.QuietHoursEnd).HasMaxLength(5);
            e.Property(x => x.TimeZone).HasMaxLength(64);
            e.Property(x => x.PreferredActivities).HasMaxLength(200);
        });
        m.Entity<RefreshToken>(e =>
        {
            e.Property(x => x.TokenHash).HasMaxLength(128);
            e.Property(x => x.Device).HasMaxLength(200);
            e.Property(x => x.CreatedByIp).HasMaxLength(64);
            e.Property(x => x.RevokedReason).HasMaxLength(64);
            e.HasIndex(x => x.TokenHash).IsUnique();
            e.HasIndex(x => new { x.UserId, x.FamilyId });
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<UserDevice>(e =>
        {
            e.Property(x => x.Token).HasMaxLength(512);
            e.Property(x => x.Platform).HasMaxLength(16);
            e.Property(x => x.TimeZone).HasMaxLength(64);
            e.Property(x => x.AppVersion).HasMaxLength(32);
            e.HasIndex(x => x.Token).IsUnique();
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<ConsentRecord>(e =>
        {
            e.Property(x => x.Type).HasMaxLength(32);
            e.Property(x => x.Version).HasMaxLength(32);
            e.HasIndex(x => new { x.UserId, x.Type, x.RecordedAt });
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });

        // Content
        m.Entity<Language>(e =>
        {
            e.HasKey(x => x.Code);
            e.Property(x => x.Code).HasMaxLength(Lang);
            e.Property(x => x.NativeName).HasMaxLength(64);
            e.Property(x => x.Locale).HasMaxLength(16);
            e.Property(x => x.SpecialCharacters).HasMaxLength(200);
        });
        m.Entity<Course>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(16);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.InstructionLanguage).HasMaxLength(Lang);
            e.HasIndex(x => new { x.TargetLanguage, x.InstructionLanguage }).IsUnique();
        });
        m.Entity<CefrLevelInfo>(e =>
        {
            e.HasKey(x => new { x.TargetLanguage, x.Level });
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Level).HasMaxLength(Level);
        });
        m.Entity<Chapter>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.Topic).HasMaxLength(Short);
            e.Property(x => x.GrammarTopics).HasMaxLength(2000);
            e.HasIndex(x => new { x.TargetLanguage, x.Level, x.Order });
            e.HasMany(x => x.Units).WithOne().HasForeignKey(x => x.ChapterId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Unit>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.ChapterId).HasMaxLength(Id);
            e.HasMany(x => x.Lessons).WithOne().HasForeignKey(x => x.UnitId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Lesson>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.ChapterId).HasMaxLength(Id);
            e.Property(x => x.UnitId).HasMaxLength(Id);
            e.Property(x => x.Kind).HasMaxLength(16);
            e.Property(x => x.TargetTitle).HasMaxLength(300);
            e.Property(x => x.GrammarTopics).HasMaxLength(2000);
            e.Property(x => x.ContentHash).HasMaxLength(64);
            e.Property(x => x.UpdatedBy).HasMaxLength(256);
            e.Property(x => x.ConcurrencyStamp).IsConcurrencyToken();
            e.HasIndex(x => new { x.TargetLanguage, x.Sequence });
            e.HasIndex(x => new { x.TargetLanguage, x.Level, x.Status });
            e.HasIndex(x => x.ChapterId);
            e.HasMany(x => x.Exercises).WithOne().HasForeignKey(x => x.LessonId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Exercise>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.LessonId).HasMaxLength(Id);
            e.Property(x => x.GrammarTopicId).HasMaxLength(Id);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Type).HasMaxLength(48);
            e.Property(x => x.Archetype).HasMaxLength(16);
            e.Property(x => x.Skill).HasMaxLength(16);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.VocabularyIds).HasMaxLength(2000);
            e.HasIndex(x => new { x.LessonId, x.Order });
            e.HasIndex(x => x.GrammarTopicId);
            e.HasIndex(x => new { x.TargetLanguage, x.Level, x.Skill });
        });
        m.Entity<VocabularyEntry>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.Language).HasMaxLength(Lang);
            e.Property(x => x.Text).HasMaxLength(300);
            e.Property(x => x.Lemma).HasMaxLength(300);
            e.Property(x => x.Pos).HasMaxLength(16);
            e.Property(x => x.Gender).HasMaxLength(2);
            e.Property(x => x.Plural).HasMaxLength(300);
            e.Property(x => x.Ipa).HasMaxLength(300);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.Topic).HasMaxLength(Short);
            e.Property(x => x.LessonId).HasMaxLength(Id);
            e.Property(x => x.ChapterId).HasMaxLength(Id);
            e.Property(x => x.Register).HasMaxLength(16);
            e.Property(x => x.Region).HasMaxLength(100);
            e.Property(x => x.Image).HasMaxLength(200);
            e.HasIndex(x => new { x.Language, x.Level, x.Topic });
            e.HasIndex(x => new { x.Language, x.Text });
            e.HasMany(x => x.Translations).WithOne().HasForeignKey(x => x.VocabularyEntryId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<VocabularyTranslation>(e =>
        {
            e.Property(x => x.VocabularyEntryId).HasMaxLength(Id);
            e.Property(x => x.Language).HasMaxLength(Lang);
            e.Property(x => x.Text).HasMaxLength(400);
            e.Property(x => x.NormalizedText).HasMaxLength(400);
            e.HasIndex(x => new { x.Language, x.NormalizedText });
        });
        m.Entity<GrammarTopic>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.Category).HasMaxLength(Short);
            e.Property(x => x.ConcurrencyStamp).IsConcurrencyToken();
            e.HasIndex(x => new { x.TargetLanguage, x.Level });
        });
        m.Entity<LibraryItem>(e =>
        {
            e.Property(x => x.Id).HasMaxLength(Id);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.Kind).HasMaxLength(16);
            e.Property(x => x.Genre).HasMaxLength(32);
            e.Property(x => x.Topic).HasMaxLength(Short);
            e.Property(x => x.ConcurrencyStamp).IsConcurrencyToken();
            e.HasIndex(x => new { x.TargetLanguage, x.Kind, x.Level });
        });
        m.Entity<RoleplayScenario>(e => { e.Property(x => x.Id).HasMaxLength(Short); e.Property(x => x.MinLevel).HasMaxLength(Level); e.Property(x => x.Icon).HasMaxLength(32); });
        m.Entity<Achievement>(e => { e.HasKey(x => x.Key); e.Property(x => x.Key).HasMaxLength(Short); e.Property(x => x.Category).HasMaxLength(32); e.Property(x => x.Icon).HasMaxLength(32); e.Property(x => x.Metric).HasMaxLength(32); });
        m.Entity<QuestDefinition>(e => { e.HasKey(x => x.Key); e.Property(x => x.Key).HasMaxLength(Short); e.Property(x => x.Period).HasMaxLength(8); e.Property(x => x.Metric).HasMaxLength(32); });
        m.Entity<ContentVersion>(e =>
        {
            e.Property(x => x.EntityType).HasMaxLength(32);
            e.Property(x => x.EntityId).HasMaxLength(Id);
            e.Property(x => x.ChangedBy).HasMaxLength(256);
            e.Property(x => x.Note).HasMaxLength(1000);
            e.HasIndex(x => new { x.EntityType, x.EntityId, x.Version });
        });
        m.Entity<ContentReviewRecord>(e =>
        {
            e.Property(x => x.EntityType).HasMaxLength(32);
            e.Property(x => x.EntityId).HasMaxLength(Id);
            e.Property(x => x.Note).HasMaxLength(1000);
            e.HasIndex(x => new { x.EntityType, x.EntityId });
        });
        m.Entity<ContentImportJob>(e => { e.Property(x => x.Status).HasMaxLength(16); e.Property(x => x.Source).HasMaxLength(200); e.Property(x => x.TriggeredBy).HasMaxLength(256); e.HasIndex(x => x.StartedAt); });
        m.Entity<AudioAsset>(e => { e.HasKey(x => x.Hash); e.Property(x => x.Hash).HasMaxLength(64); e.Property(x => x.Language).HasMaxLength(Lang); e.Property(x => x.Voice).HasMaxLength(64); e.Property(x => x.Provider).HasMaxLength(32); e.Property(x => x.Path).HasMaxLength(300); });

        // Progress
        m.Entity<CourseEnrollment>(e =>
        {
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.Property(x => x.InstructionLanguage).HasMaxLength(Lang);
            e.Property(x => x.CurrentLevel).HasMaxLength(Level);
            e.Property(x => x.LastLessonId).HasMaxLength(Id);
            e.HasIndex(x => new { x.UserId, x.CourseId }).IsUnique();
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<UserLessonProgress>(e =>
        {
            e.HasKey(x => new { x.UserId, x.CourseId, x.LessonId });
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.LessonId).HasMaxLength(Id);
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Assessment>(e =>
        {
            e.Property(x => x.Kind).HasMaxLength(16);
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.Level).HasMaxLength(Level);
            e.Property(x => x.ChapterId).HasMaxLength(Id);
            e.HasIndex(x => new { x.UserId, x.CreatedAt });
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<LessonAttempt>(e =>
        {
            e.Property(x => x.Id).ValueGeneratedNever();
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.LessonId).HasMaxLength(Id);
            e.HasIndex(x => new { x.UserId, x.CompletedAt });
            e.HasIndex(x => new { x.UserId, x.CourseId, x.LessonId });
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<ExerciseAttempt>(e =>
        {
            e.Property(x => x.ExerciseId).HasMaxLength(Id);
            e.Property(x => x.Skill).HasMaxLength(16);
            e.Property(x => x.Verdict).HasMaxLength(16);
            e.HasIndex(x => new { x.UserId, x.CreatedAt });
            e.HasIndex(x => x.LessonAttemptId);
        });
        m.Entity<UserSkillProgress>(e =>
        {
            e.HasKey(x => new { x.UserId, x.CourseId, x.Skill });
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.Skill).HasMaxLength(16);
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<UserMistake>(e =>
        {
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.ExerciseId).HasMaxLength(Id);
            e.Property(x => x.LessonId).HasMaxLength(Id);
            e.Property(x => x.Skill).HasMaxLength(16);
            e.Property(x => x.Prompt).HasMaxLength(400);
            e.Property(x => x.LastAnswer).HasMaxLength(1000);
            e.Property(x => x.CorrectAnswer).HasMaxLength(1000);
            e.HasIndex(x => new { x.UserId, x.CourseId, x.ExerciseId }).IsUnique();
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<UserVocabularyProgress>(e =>
        {
            e.HasKey(x => new { x.UserId, x.VocabularyEntryId });
            e.Property(x => x.VocabularyEntryId).HasMaxLength(Id);
            e.Property(x => x.Language).HasMaxLength(Lang);
            e.HasIndex(x => new { x.UserId, x.Language, x.NextReviewAt });
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<ReviewLog>(e =>
        {
            e.Property(x => x.VocabularyEntryId).HasMaxLength(Id);
            e.Property(x => x.IdempotencyKey).HasMaxLength(64);
            e.HasIndex(x => new { x.UserId, x.IdempotencyKey }).IsUnique();
            e.HasIndex(x => new { x.UserId, x.ReviewedAt });
        });
        m.Entity<ReviewSession>(e => { e.Property(x => x.CourseId).HasMaxLength(16); e.Property(x => x.Mode).HasMaxLength(16); e.HasIndex(x => x.UserId); });
        m.Entity<VocabularyCollection>(e =>
        {
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.TargetLanguage).HasMaxLength(Lang);
            e.HasIndex(x => x.UserId);
            e.HasMany(x => x.Items).WithOne().HasForeignKey(x => x.CollectionId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<VocabularyCollectionItem>(e => { e.HasKey(x => new { x.CollectionId, x.VocabularyEntryId }); e.Property(x => x.VocabularyEntryId).HasMaxLength(Id); });
        m.Entity<LibraryProgress>(e =>
        {
            e.HasKey(x => new { x.UserId, x.LibraryItemId });
            e.Property(x => x.LibraryItemId).HasMaxLength(Id);
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<Certificate>(e => { e.Property(x => x.CourseId).HasMaxLength(16); e.Property(x => x.Level).HasMaxLength(Level); e.HasIndex(x => x.UserId); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<SyncOperationLog>(e => { e.Property(x => x.Id).ValueGeneratedNever(); e.Property(x => x.Type).HasMaxLength(32); e.Property(x => x.Status).HasMaxLength(16); e.HasIndex(x => x.UserId); });

        // Engagement
        m.Entity<XpTransaction>(e =>
        {
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.Reason).HasMaxLength(48);
            e.Property(x => x.SourceId).HasMaxLength(Id);
            e.HasIndex(x => new { x.UserId, x.Reason, x.SourceId }).IsUnique();
            e.HasIndex(x => new { x.UserId, x.LocalDate });
            e.HasIndex(x => x.CreatedAt);
        });
        m.Entity<UserStreak>(e => { e.HasKey(x => x.UserId); e.HasOne<AppUser>().WithOne().HasForeignKey<UserStreak>(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<DailyActivity>(e => { e.HasKey(x => new { x.UserId, x.Date }); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<UserAchievement>(e => { e.HasKey(x => new { x.UserId, x.AchievementKey }); e.Property(x => x.AchievementKey).HasMaxLength(Short); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<UserQuest>(e => { e.Property(x => x.QuestKey).HasMaxLength(Short); e.HasIndex(x => new { x.UserId, x.QuestKey, x.PeriodStart }).IsUnique(); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });

        m.Entity<AiConversation>(e =>
        {
            e.Property(x => x.CourseId).HasMaxLength(16);
            e.Property(x => x.Mode).HasMaxLength(16);
            e.Property(x => x.ScenarioId).HasMaxLength(Short);
            e.Property(x => x.Title).HasMaxLength(200);
            e.HasIndex(x => new { x.UserId, x.UpdatedAt });
            e.HasMany(x => x.Messages).WithOne().HasForeignKey(x => x.ConversationId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        });
        m.Entity<AiMessage>(e => { e.Property(x => x.Role).HasMaxLength(16); e.Property(x => x.IdempotencyKey).HasMaxLength(64); e.HasIndex(x => new { x.ConversationId, x.CreatedAt }); });
        m.Entity<AiUsageRecord>(e => { e.Property(x => x.Feature).HasMaxLength(32); e.Property(x => x.Provider).HasMaxLength(32); e.Property(x => x.Model).HasMaxLength(64); e.HasIndex(x => new { x.UserId, x.Date }); e.HasIndex(x => x.Date); });
        m.Entity<AiFeedbackRecord>(e => { e.Property(x => x.CourseId).HasMaxLength(16); e.Property(x => x.ExerciseId).HasMaxLength(Id); e.Property(x => x.Kind).HasMaxLength(16); e.HasIndex(x => x.UserId); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });

        m.Entity<SubscriptionPlan>(e => { e.Property(x => x.Id).HasMaxLength(Short); e.Property(x => x.Key).HasMaxLength(Short); e.Property(x => x.Period).HasMaxLength(8); e.Property(x => x.IosProductId).HasMaxLength(128); e.Property(x => x.AndroidProductId).HasMaxLength(128); e.Property(x => x.PriceDisplay).HasMaxLength(32); e.HasIndex(x => x.Key).IsUnique(); });
        m.Entity<UserSubscription>(e => { e.Property(x => x.PlanKey).HasMaxLength(Short); e.Property(x => x.Store).HasMaxLength(32); e.Property(x => x.OriginalTransactionId).HasMaxLength(128); e.HasIndex(x => x.UserId); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<Entitlement>(e => { e.Property(x => x.Key).HasMaxLength(32); e.Property(x => x.Source).HasMaxLength(32); e.HasIndex(x => new { x.UserId, x.Key }); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<PurchaseTransaction>(e => { e.Property(x => x.Store).HasMaxLength(32); e.Property(x => x.ProductId).HasMaxLength(128); e.Property(x => x.TransactionId).HasMaxLength(128); e.HasIndex(x => new { x.Store, x.TransactionId }).IsUnique(); e.HasOne<AppUser>().WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Cascade); });
        m.Entity<ProviderWebhookEvent>(e => { e.Property(x => x.Provider).HasMaxLength(32); e.Property(x => x.EventId).HasMaxLength(128); e.Property(x => x.Type).HasMaxLength(64); e.HasIndex(x => new { x.Provider, x.EventId }).IsUnique(); });

        m.Entity<AuditLog>(e => { e.Property(x => x.UserEmail).HasMaxLength(256); e.Property(x => x.Action).HasMaxLength(64); e.Property(x => x.EntityType).HasMaxLength(32); e.Property(x => x.EntityId).HasMaxLength(Id); e.Property(x => x.Ip).HasMaxLength(64); e.HasIndex(x => x.At); e.HasIndex(x => x.UserId); });
        m.Entity<FeatureFlag>(e => { e.HasKey(x => x.Key); e.Property(x => x.Key).HasMaxLength(Short); e.Property(x => x.Description).HasMaxLength(500); });
        m.Entity<ApplicationSetting>(e => { e.HasKey(x => x.Key); e.Property(x => x.Key).HasMaxLength(Short); e.Property(x => x.Description).HasMaxLength(500); });
        m.Entity<UserFeedback>(e => { e.Property(x => x.Type).HasMaxLength(16); e.Property(x => x.Status).HasMaxLength(16); e.Property(x => x.Message).HasMaxLength(4000); e.HasIndex(x => x.CreatedAt); });
        m.Entity<SupportRequest>(e => { e.Property(x => x.Email).HasMaxLength(256); e.Property(x => x.Subject).HasMaxLength(200); e.Property(x => x.Message).HasMaxLength(4000); e.Property(x => x.Status).HasMaxLength(16); e.HasIndex(x => x.CreatedAt); });
    }
}
