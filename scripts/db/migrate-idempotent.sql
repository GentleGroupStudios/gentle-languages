IF OBJECT_ID(N'[__EFMigrationsHistory]') IS NULL
BEGIN
    CREATE TABLE [__EFMigrationsHistory] (
        [MigrationId] nvarchar(150) NOT NULL,
        [ProductVersion] nvarchar(32) NOT NULL,
        CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    );
END;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Achievements] (
        [Key] nvarchar(64) NOT NULL,
        [Category] nvarchar(32) NOT NULL,
        [Icon] nvarchar(32) NOT NULL,
        [Metric] nvarchar(32) NOT NULL,
        [Target] int NOT NULL,
        [XpReward] int NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [DescriptionJson] nvarchar(max) NOT NULL,
        [SortOrder] int NOT NULL,
        CONSTRAINT [PK_Achievements] PRIMARY KEY ([Key])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AiUsageRecords] (
        [Id] bigint NOT NULL IDENTITY,
        [UserId] uniqueidentifier NOT NULL,
        [Date] date NOT NULL,
        [Feature] nvarchar(32) NOT NULL,
        [Provider] nvarchar(32) NOT NULL,
        [Model] nvarchar(64) NOT NULL,
        [InputTokens] int NOT NULL,
        [OutputTokens] int NOT NULL,
        [CostUsd] decimal(18,6) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_AiUsageRecords] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ApplicationSettings] (
        [Key] nvarchar(64) NOT NULL,
        [Value] nvarchar(max) NOT NULL,
        [Description] nvarchar(500) NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_ApplicationSettings] PRIMARY KEY ([Key])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetRoles] (
        [Id] uniqueidentifier NOT NULL,
        [Name] nvarchar(256) NULL,
        [NormalizedName] nvarchar(256) NULL,
        [ConcurrencyStamp] nvarchar(max) NULL,
        CONSTRAINT [PK_AspNetRoles] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetUsers] (
        [Id] uniqueidentifier NOT NULL,
        [DisplayName] nvarchar(100) NOT NULL,
        [IsGuest] bit NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [LastActiveAt] datetime2 NULL,
        [SuspendedAt] datetime2 NULL,
        [SuspensionReason] nvarchar(500) NULL,
        [OnboardingCompleted] bit NOT NULL,
        [ActiveEnrollmentId] uniqueidentifier NULL,
        [ExternalProvider] nvarchar(32) NULL,
        [ExternalSubject] nvarchar(256) NULL,
        [UserName] nvarchar(256) NULL,
        [NormalizedUserName] nvarchar(256) NULL,
        [Email] nvarchar(256) NULL,
        [NormalizedEmail] nvarchar(256) NULL,
        [EmailConfirmed] bit NOT NULL,
        [PasswordHash] nvarchar(max) NULL,
        [SecurityStamp] nvarchar(max) NULL,
        [ConcurrencyStamp] nvarchar(max) NULL,
        [PhoneNumber] nvarchar(max) NULL,
        [PhoneNumberConfirmed] bit NOT NULL,
        [TwoFactorEnabled] bit NOT NULL,
        [LockoutEnd] datetimeoffset NULL,
        [LockoutEnabled] bit NOT NULL,
        [AccessFailedCount] int NOT NULL,
        CONSTRAINT [PK_AspNetUsers] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AudioAssets] (
        [Hash] nvarchar(64) NOT NULL,
        [Language] nvarchar(8) NOT NULL,
        [Text] nvarchar(max) NOT NULL,
        [Voice] nvarchar(64) NOT NULL,
        [Provider] nvarchar(32) NOT NULL,
        [Path] nvarchar(300) NOT NULL,
        [SizeBytes] bigint NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_AudioAssets] PRIMARY KEY ([Hash])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AuditLogs] (
        [Id] bigint NOT NULL IDENTITY,
        [At] datetime2 NOT NULL,
        [UserId] uniqueidentifier NULL,
        [UserEmail] nvarchar(256) NULL,
        [Action] nvarchar(64) NOT NULL,
        [EntityType] nvarchar(32) NULL,
        [EntityId] nvarchar(128) NULL,
        [Details] nvarchar(max) NULL,
        [Ip] nvarchar(64) NULL,
        CONSTRAINT [PK_AuditLogs] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [CefrLevels] (
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [DescriptionJson] nvarchar(max) NOT NULL,
        [ObjectivesJson] nvarchar(max) NOT NULL,
        CONSTRAINT [PK_CefrLevels] PRIMARY KEY ([TargetLanguage], [Level])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Chapters] (
        [Id] nvarchar(128) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [Order] int NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [DescriptionJson] nvarchar(max) NOT NULL,
        [Topic] nvarchar(64) NOT NULL,
        [ObjectivesJson] nvarchar(max) NOT NULL,
        [GrammarTopics] nvarchar(2000) NOT NULL,
        CONSTRAINT [PK_Chapters] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ContentImportJobs] (
        [Id] uniqueidentifier NOT NULL,
        [StartedAt] datetime2 NOT NULL,
        [FinishedAt] datetime2 NULL,
        [Status] nvarchar(16) NOT NULL,
        [Source] nvarchar(200) NOT NULL,
        [SummaryJson] nvarchar(max) NOT NULL,
        [ErrorsJson] nvarchar(max) NOT NULL,
        [TriggeredBy] nvarchar(256) NULL,
        [VersionsJson] nvarchar(max) NOT NULL,
        CONSTRAINT [PK_ContentImportJobs] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ContentReviewRecords] (
        [Id] bigint NOT NULL IDENTITY,
        [EntityType] nvarchar(32) NOT NULL,
        [EntityId] nvarchar(128) NOT NULL,
        [FromStatus] nvarchar(16) NOT NULL,
        [ToStatus] nvarchar(16) NOT NULL,
        [ReviewerId] uniqueidentifier NOT NULL,
        [At] datetime2 NOT NULL,
        [Note] nvarchar(1000) NULL,
        CONSTRAINT [PK_ContentReviewRecords] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ContentVersions] (
        [Id] bigint NOT NULL IDENTITY,
        [EntityType] nvarchar(32) NOT NULL,
        [EntityId] nvarchar(128) NOT NULL,
        [Version] int NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [DocumentJson] nvarchar(max) NOT NULL,
        [ChangedAt] datetime2 NOT NULL,
        [ChangedBy] nvarchar(256) NULL,
        [Note] nvarchar(1000) NULL,
        CONSTRAINT [PK_ContentVersions] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Courses] (
        [Id] nvarchar(16) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [InstructionLanguage] nvarchar(8) NOT NULL,
        [IsActive] bit NOT NULL,
        CONSTRAINT [PK_Courses] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ExerciseAttempts] (
        [Id] bigint NOT NULL IDENTITY,
        [LessonAttemptId] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [ExerciseId] nvarchar(128) NOT NULL,
        [Skill] nvarchar(16) NOT NULL,
        [Verdict] nvarchar(16) NOT NULL,
        [Score] float NOT NULL,
        [TimeMs] int NOT NULL,
        [ResponseJson] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_ExerciseAttempts] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [FeatureFlags] (
        [Key] nvarchar(64) NOT NULL,
        [Enabled] bit NOT NULL,
        [Description] nvarchar(500) NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_FeatureFlags] PRIMARY KEY ([Key])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [GrammarTopics] (
        [Id] nvarchar(128) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [Category] nvarchar(64) NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [Version] int NOT NULL,
        [ContentJson] nvarchar(max) NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [ConcurrencyStamp] uniqueidentifier NOT NULL,
        CONSTRAINT [PK_GrammarTopics] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Languages] (
        [Code] nvarchar(8) NOT NULL,
        [NativeName] nvarchar(64) NOT NULL,
        [NamesJson] nvarchar(max) NOT NULL,
        [SpecialCharacters] nvarchar(200) NOT NULL,
        [Locale] nvarchar(16) NOT NULL,
        [IsActive] bit NOT NULL,
        [SortOrder] int NOT NULL,
        CONSTRAINT [PK_Languages] PRIMARY KEY ([Code])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [LibraryItems] (
        [Id] nvarchar(128) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [Kind] nvarchar(16) NOT NULL,
        [Genre] nvarchar(32) NOT NULL,
        [Topic] nvarchar(64) NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [WordCount] int NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [Version] int NOT NULL,
        [ContentJson] nvarchar(max) NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [ConcurrencyStamp] uniqueidentifier NOT NULL,
        CONSTRAINT [PK_LibraryItems] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ProviderWebhookEvents] (
        [Id] uniqueidentifier NOT NULL,
        [Provider] nvarchar(32) NOT NULL,
        [EventId] nvarchar(128) NOT NULL,
        [Type] nvarchar(64) NOT NULL,
        [ReceivedAt] datetime2 NOT NULL,
        [ProcessedAt] datetime2 NULL,
        [PayloadJson] nvarchar(max) NOT NULL,
        [Error] nvarchar(max) NULL,
        CONSTRAINT [PK_ProviderWebhookEvents] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [QuestDefinitions] (
        [Key] nvarchar(64) NOT NULL,
        [Period] nvarchar(8) NOT NULL,
        [Metric] nvarchar(32) NOT NULL,
        [Target] int NOT NULL,
        [XpReward] int NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [IsActive] bit NOT NULL,
        CONSTRAINT [PK_QuestDefinitions] PRIMARY KEY ([Key])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ReviewLogs] (
        [Id] bigint NOT NULL IDENTITY,
        [UserId] uniqueidentifier NOT NULL,
        [VocabularyEntryId] nvarchar(128) NOT NULL,
        [IdempotencyKey] nvarchar(64) NOT NULL,
        [Rating] int NOT NULL,
        [ReviewedAt] datetime2 NOT NULL,
        [StateBefore] nvarchar(16) NOT NULL,
        [StabilityAfter] float NOT NULL,
        [DifficultyAfter] float NOT NULL,
        [TimeMs] int NOT NULL,
        CONSTRAINT [PK_ReviewLogs] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ReviewSessions] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [Mode] nvarchar(16) NOT NULL,
        [ItemCount] int NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [CompletedAt] datetime2 NULL,
        CONSTRAINT [PK_ReviewSessions] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [RoleplayScenarios] (
        [Id] nvarchar(64) NOT NULL,
        [MinLevel] nvarchar(4) NOT NULL,
        [Icon] nvarchar(32) NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [DescriptionJson] nvarchar(max) NOT NULL,
        [AiRoleJson] nvarchar(max) NOT NULL,
        [LearnerRoleJson] nvarchar(max) NOT NULL,
        [GoalsJson] nvarchar(max) NOT NULL,
        [IsActive] bit NOT NULL,
        [SortOrder] int NOT NULL,
        CONSTRAINT [PK_RoleplayScenarios] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [SubscriptionPlans] (
        [Id] nvarchar(64) NOT NULL,
        [Key] nvarchar(64) NOT NULL,
        [Period] nvarchar(8) NOT NULL,
        [TrialDays] int NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [DescriptionJson] nvarchar(max) NOT NULL,
        [FeaturesJson] nvarchar(max) NOT NULL,
        [IosProductId] nvarchar(128) NULL,
        [AndroidProductId] nvarchar(128) NULL,
        [PriceDisplay] nvarchar(32) NULL,
        [IsActive] bit NOT NULL,
        CONSTRAINT [PK_SubscriptionPlans] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [SupportRequests] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NULL,
        [Email] nvarchar(256) NULL,
        [Subject] nvarchar(200) NOT NULL,
        [Message] nvarchar(4000) NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_SupportRequests] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [SyncOperations] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Type] nvarchar(32) NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [ResultJson] nvarchar(max) NULL,
        [ProcessedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_SyncOperations] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserFeedback] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NULL,
        [Type] nvarchar(16) NOT NULL,
        [Message] nvarchar(4000) NOT NULL,
        [ContextJson] nvarchar(max) NULL,
        [Status] nvarchar(16) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserFeedback] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [VocabularyEntries] (
        [Id] nvarchar(128) NOT NULL,
        [Language] nvarchar(8) NOT NULL,
        [Text] nvarchar(300) NOT NULL,
        [Lemma] nvarchar(300) NULL,
        [Pos] nvarchar(16) NOT NULL,
        [Gender] nvarchar(2) NULL,
        [Plural] nvarchar(300) NULL,
        [Ipa] nvarchar(300) NULL,
        [Level] nvarchar(4) NOT NULL,
        [Topic] nvarchar(64) NULL,
        [LessonId] nvarchar(128) NULL,
        [ChapterId] nvarchar(128) NULL,
        [Register] nvarchar(16) NOT NULL,
        [Region] nvarchar(100) NULL,
        [Image] nvarchar(200) NULL,
        [DataJson] nvarchar(max) NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        CONSTRAINT [PK_VocabularyEntries] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [XpTransactions] (
        [Id] bigint NOT NULL IDENTITY,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NULL,
        [Amount] int NOT NULL,
        [Reason] nvarchar(48) NOT NULL,
        [SourceId] nvarchar(128) NOT NULL,
        [LocalDate] date NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_XpTransactions] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetRoleClaims] (
        [Id] int NOT NULL IDENTITY,
        [RoleId] uniqueidentifier NOT NULL,
        [ClaimType] nvarchar(max) NULL,
        [ClaimValue] nvarchar(max) NULL,
        CONSTRAINT [PK_AspNetRoleClaims] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_AspNetRoleClaims_AspNetRoles_RoleId] FOREIGN KEY ([RoleId]) REFERENCES [AspNetRoles] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AiConversations] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [Mode] nvarchar(16) NOT NULL,
        [ScenarioId] nvarchar(64) NULL,
        [Title] nvarchar(200) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [FinishedAt] datetime2 NULL,
        [ResultJson] nvarchar(max) NULL,
        CONSTRAINT [PK_AiConversations] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_AiConversations_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AiFeedbackRecords] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [ExerciseId] nvarchar(128) NULL,
        [Kind] nvarchar(16) NOT NULL,
        [InputLength] int NOT NULL,
        [ResultJson] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_AiFeedbackRecords] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_AiFeedbackRecords_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetUserClaims] (
        [Id] int NOT NULL IDENTITY,
        [UserId] uniqueidentifier NOT NULL,
        [ClaimType] nvarchar(max) NULL,
        [ClaimValue] nvarchar(max) NULL,
        CONSTRAINT [PK_AspNetUserClaims] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_AspNetUserClaims_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetUserLogins] (
        [LoginProvider] nvarchar(450) NOT NULL,
        [ProviderKey] nvarchar(450) NOT NULL,
        [ProviderDisplayName] nvarchar(max) NULL,
        [UserId] uniqueidentifier NOT NULL,
        CONSTRAINT [PK_AspNetUserLogins] PRIMARY KEY ([LoginProvider], [ProviderKey]),
        CONSTRAINT [FK_AspNetUserLogins_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetUserRoles] (
        [UserId] uniqueidentifier NOT NULL,
        [RoleId] uniqueidentifier NOT NULL,
        CONSTRAINT [PK_AspNetUserRoles] PRIMARY KEY ([UserId], [RoleId]),
        CONSTRAINT [FK_AspNetUserRoles_AspNetRoles_RoleId] FOREIGN KEY ([RoleId]) REFERENCES [AspNetRoles] ([Id]) ON DELETE CASCADE,
        CONSTRAINT [FK_AspNetUserRoles_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AspNetUserTokens] (
        [UserId] uniqueidentifier NOT NULL,
        [LoginProvider] nvarchar(450) NOT NULL,
        [Name] nvarchar(450) NOT NULL,
        [Value] nvarchar(max) NULL,
        CONSTRAINT [PK_AspNetUserTokens] PRIMARY KEY ([UserId], [LoginProvider], [Name]),
        CONSTRAINT [FK_AspNetUserTokens_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Assessments] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Kind] nvarchar(16) NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [Level] nvarchar(4) NULL,
        [ChapterId] nvarchar(128) NULL,
        [ExerciseIds] nvarchar(max) NOT NULL,
        [PassScore] float NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_Assessments] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Assessments_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Certificates] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [Score] float NOT NULL,
        [IssuedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_Certificates] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Certificates_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [ConsentRecords] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Type] nvarchar(32) NOT NULL,
        [Version] nvarchar(32) NOT NULL,
        [Granted] bit NOT NULL,
        [RecordedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_ConsentRecords] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ConsentRecords_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [CourseEnrollments] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [InstructionLanguage] nvarchar(8) NOT NULL,
        [CurrentLevel] nvarchar(4) NOT NULL,
        [StartedAt] datetime2 NOT NULL,
        [LastActivityAt] datetime2 NULL,
        [LastLessonId] nvarchar(128) NULL,
        [Xp] int NOT NULL,
        [IsArchived] bit NOT NULL,
        CONSTRAINT [PK_CourseEnrollments] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_CourseEnrollments_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [DailyActivities] (
        [UserId] uniqueidentifier NOT NULL,
        [Date] date NOT NULL,
        [Seconds] int NOT NULL,
        [Xp] int NOT NULL,
        [Lessons] int NOT NULL,
        [Exercises] int NOT NULL,
        [Correct] int NOT NULL,
        [Reviews] int NOT NULL,
        [ListeningExercises] int NOT NULL,
        [SpeakingExercises] int NOT NULL,
        CONSTRAINT [PK_DailyActivities] PRIMARY KEY ([UserId], [Date]),
        CONSTRAINT [FK_DailyActivities_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Entitlements] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Key] nvarchar(32) NOT NULL,
        [Source] nvarchar(32) NOT NULL,
        [GrantedAt] datetime2 NOT NULL,
        [ExpiresAt] datetime2 NULL,
        [RevokedAt] datetime2 NULL,
        [IsSandbox] bit NOT NULL,
        CONSTRAINT [PK_Entitlements] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Entitlements_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [LessonAttempts] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [LessonId] nvarchar(128) NULL,
        [AssessmentId] uniqueidentifier NULL,
        [Mode] nvarchar(16) NOT NULL,
        [StartedAt] datetime2 NOT NULL,
        [CompletedAt] datetime2 NOT NULL,
        [DurationSeconds] int NOT NULL,
        [Score] float NOT NULL,
        [Accuracy] float NOT NULL,
        [CorrectCount] int NOT NULL,
        [TotalCount] int NOT NULL,
        [XpEarned] int NOT NULL,
        [ResultJson] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_LessonAttempts] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_LessonAttempts_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [LibraryProgress] (
        [UserId] uniqueidentifier NOT NULL,
        [LibraryItemId] nvarchar(128) NOT NULL,
        [Percent] float NOT NULL,
        [Completed] bit NOT NULL,
        [Bookmarked] bit NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_LibraryProgress] PRIMARY KEY ([UserId], [LibraryItemId]),
        CONSTRAINT [FK_LibraryProgress_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [PurchaseTransactions] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Store] nvarchar(32) NOT NULL,
        [ProductId] nvarchar(128) NOT NULL,
        [TransactionId] nvarchar(128) NOT NULL,
        [PurchasedAt] datetime2 NOT NULL,
        [ExpiresAt] datetime2 NULL,
        [IsSandbox] bit NOT NULL,
        [RawJson] nvarchar(max) NOT NULL,
        CONSTRAINT [PK_PurchaseTransactions] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_PurchaseTransactions_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [RefreshTokens] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [TokenHash] nvarchar(128) NOT NULL,
        [FamilyId] uniqueidentifier NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [ExpiresAt] datetime2 NOT NULL,
        [RevokedAt] datetime2 NULL,
        [RevokedReason] nvarchar(64) NULL,
        [ReplacedById] uniqueidentifier NULL,
        [LastUsedAt] datetime2 NULL,
        [Device] nvarchar(200) NULL,
        [CreatedByIp] nvarchar(64) NULL,
        CONSTRAINT [PK_RefreshTokens] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_RefreshTokens_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserAchievements] (
        [UserId] uniqueidentifier NOT NULL,
        [AchievementKey] nvarchar(64) NOT NULL,
        [UnlockedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserAchievements] PRIMARY KEY ([UserId], [AchievementKey]),
        CONSTRAINT [FK_UserAchievements_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserDevices] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Token] nvarchar(512) NOT NULL,
        [Platform] nvarchar(16) NOT NULL,
        [TimeZone] nvarchar(64) NOT NULL,
        [AppVersion] nvarchar(32) NULL,
        [CreatedAt] datetime2 NOT NULL,
        [LastSeenAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserDevices] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_UserDevices_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserLessonProgress] (
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [LessonId] nvarchar(128) NOT NULL,
        [Completed] bit NOT NULL,
        [BestScore] float NOT NULL,
        [Attempts] int NOT NULL,
        [CompletedAt] datetime2 NULL,
        [LastAttemptAt] datetime2 NULL,
        [Bookmarked] bit NOT NULL,
        CONSTRAINT [PK_UserLessonProgress] PRIMARY KEY ([UserId], [CourseId], [LessonId]),
        CONSTRAINT [FK_UserLessonProgress_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserMistakes] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [ExerciseId] nvarchar(128) NOT NULL,
        [LessonId] nvarchar(128) NULL,
        [Skill] nvarchar(16) NOT NULL,
        [Prompt] nvarchar(400) NOT NULL,
        [LastAnswer] nvarchar(1000) NOT NULL,
        [CorrectAnswer] nvarchar(1000) NULL,
        [Count] int NOT NULL,
        [LastAt] datetime2 NOT NULL,
        [ResolvedAt] datetime2 NULL,
        CONSTRAINT [PK_UserMistakes] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_UserMistakes_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserQuests] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [QuestKey] nvarchar(64) NOT NULL,
        [PeriodStart] date NOT NULL,
        [Progress] int NOT NULL,
        [Target] int NOT NULL,
        [CompletedAt] datetime2 NULL,
        CONSTRAINT [PK_UserQuests] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_UserQuests_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserSettings] (
        [UserId] uniqueidentifier NOT NULL,
        [InterfaceLanguage] nvarchar(8) NOT NULL,
        [Theme] nvarchar(16) NOT NULL,
        [DailyGoalMinutes] int NOT NULL,
        [LearningGoal] nvarchar(32) NULL,
        [SoundEffects] bit NOT NULL,
        [AutoplayAudio] bit NOT NULL,
        [SpeakingEnabled] bit NOT NULL,
        [ListeningEnabled] bit NOT NULL,
        [PlaybackRate] float NOT NULL,
        [FontScale] float NOT NULL,
        [ReducedMotion] bit NOT NULL,
        [HighContrast] bit NOT NULL,
        [AcceptMissingDiacritics] bit NOT NULL,
        [ShowTransliteration] bit NOT NULL,
        [LeaderboardOptIn] bit NOT NULL,
        [NotificationsEnabled] bit NOT NULL,
        [ReminderTime] nvarchar(5) NULL,
        [QuietHoursStart] nvarchar(5) NULL,
        [QuietHoursEnd] nvarchar(5) NULL,
        [NotifyStreak] bit NOT NULL,
        [NotifyReviews] bit NOT NULL,
        [NotifyWeeklySummary] bit NOT NULL,
        [NotifyAchievements] bit NOT NULL,
        [NotifyNewContent] bit NOT NULL,
        [TimeZone] nvarchar(64) NOT NULL,
        [PreferredActivities] nvarchar(200) NOT NULL,
        [LastReminderDate] date NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserSettings] PRIMARY KEY ([UserId]),
        CONSTRAINT [FK_UserSettings_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserSkillProgress] (
        [UserId] uniqueidentifier NOT NULL,
        [CourseId] nvarchar(16) NOT NULL,
        [Skill] nvarchar(16) NOT NULL,
        [Attempts] int NOT NULL,
        [ScoreSum] float NOT NULL,
        [Mastery] float NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserSkillProgress] PRIMARY KEY ([UserId], [CourseId], [Skill]),
        CONSTRAINT [FK_UserSkillProgress_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserStreaks] (
        [UserId] uniqueidentifier NOT NULL,
        [Current] int NOT NULL,
        [Longest] int NOT NULL,
        [LastActivityDate] date NULL,
        [FreezesAvailable] int NOT NULL,
        [LastFreezeUsedOn] date NULL,
        CONSTRAINT [PK_UserStreaks] PRIMARY KEY ([UserId]),
        CONSTRAINT [FK_UserStreaks_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserSubscriptions] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [PlanKey] nvarchar(64) NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [Store] nvarchar(32) NOT NULL,
        [StartedAt] datetime2 NOT NULL,
        [RenewsAt] datetime2 NULL,
        [ExpiresAt] datetime2 NULL,
        [OriginalTransactionId] nvarchar(128) NULL,
        [IsSandbox] bit NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_UserSubscriptions] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_UserSubscriptions_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [UserVocabularyProgress] (
        [UserId] uniqueidentifier NOT NULL,
        [VocabularyEntryId] nvarchar(128) NOT NULL,
        [Language] nvarchar(8) NOT NULL,
        [State] nvarchar(16) NOT NULL,
        [Stability] float NOT NULL,
        [Difficulty] float NOT NULL,
        [Reps] int NOT NULL,
        [Lapses] int NOT NULL,
        [CorrectCount] int NOT NULL,
        [IncorrectCount] int NOT NULL,
        [FirstLearnedAt] datetime2 NULL,
        [LastReviewAt] datetime2 NULL,
        [NextReviewAt] datetime2 NULL,
        [IsFavorite] bit NOT NULL,
        CONSTRAINT [PK_UserVocabularyProgress] PRIMARY KEY ([UserId], [VocabularyEntryId]),
        CONSTRAINT [FK_UserVocabularyProgress_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [VocabularyCollections] (
        [Id] uniqueidentifier NOT NULL,
        [UserId] uniqueidentifier NOT NULL,
        [Name] nvarchar(100) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_VocabularyCollections] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_VocabularyCollections_AspNetUsers_UserId] FOREIGN KEY ([UserId]) REFERENCES [AspNetUsers] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Units] (
        [Id] nvarchar(128) NOT NULL,
        [ChapterId] nvarchar(128) NOT NULL,
        [Order] int NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        CONSTRAINT [PK_Units] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Units_Chapters_ChapterId] FOREIGN KEY ([ChapterId]) REFERENCES [Chapters] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [VocabularyTranslations] (
        [Id] bigint NOT NULL IDENTITY,
        [VocabularyEntryId] nvarchar(128) NOT NULL,
        [Language] nvarchar(8) NOT NULL,
        [Text] nvarchar(400) NOT NULL,
        [NormalizedText] nvarchar(400) NOT NULL,
        [IsPrimary] bit NOT NULL,
        [Order] int NOT NULL,
        CONSTRAINT [PK_VocabularyTranslations] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_VocabularyTranslations_VocabularyEntries_VocabularyEntryId] FOREIGN KEY ([VocabularyEntryId]) REFERENCES [VocabularyEntries] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [AiMessages] (
        [Id] uniqueidentifier NOT NULL,
        [ConversationId] uniqueidentifier NOT NULL,
        [Role] nvarchar(16) NOT NULL,
        [Content] nvarchar(max) NOT NULL,
        [MetaJson] nvarchar(max) NULL,
        [IdempotencyKey] nvarchar(64) NULL,
        [CreatedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_AiMessages] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_AiMessages_AiConversations_ConversationId] FOREIGN KEY ([ConversationId]) REFERENCES [AiConversations] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [VocabularyCollectionItems] (
        [CollectionId] uniqueidentifier NOT NULL,
        [VocabularyEntryId] nvarchar(128) NOT NULL,
        [AddedAt] datetime2 NOT NULL,
        CONSTRAINT [PK_VocabularyCollectionItems] PRIMARY KEY ([CollectionId], [VocabularyEntryId]),
        CONSTRAINT [FK_VocabularyCollectionItems_VocabularyCollections_CollectionId] FOREIGN KEY ([CollectionId]) REFERENCES [VocabularyCollections] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Lessons] (
        [Id] nvarchar(128) NOT NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [ChapterId] nvarchar(128) NOT NULL,
        [UnitId] nvarchar(128) NOT NULL,
        [Order] int NOT NULL,
        [Sequence] int NOT NULL,
        [Kind] nvarchar(16) NOT NULL,
        [TitleJson] nvarchar(max) NOT NULL,
        [TargetTitle] nvarchar(300) NULL,
        [ObjectivesJson] nvarchar(max) NOT NULL,
        [EstimatedMinutes] int NOT NULL,
        [GrammarTopics] nvarchar(2000) NOT NULL,
        [IsAuthored] bit NOT NULL,
        [Status] nvarchar(16) NOT NULL,
        [Version] int NOT NULL,
        [ContentJson] nvarchar(max) NOT NULL,
        [ContentHash] nvarchar(64) NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [UpdatedBy] nvarchar(256) NULL,
        [ConcurrencyStamp] uniqueidentifier NOT NULL,
        CONSTRAINT [PK_Lessons] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Lessons_Units_UnitId] FOREIGN KEY ([UnitId]) REFERENCES [Units] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE TABLE [Exercises] (
        [Id] nvarchar(128) NOT NULL,
        [LessonId] nvarchar(128) NULL,
        [GrammarTopicId] nvarchar(128) NULL,
        [TargetLanguage] nvarchar(8) NOT NULL,
        [Type] nvarchar(48) NOT NULL,
        [Archetype] nvarchar(16) NOT NULL,
        [Skill] nvarchar(16) NOT NULL,
        [Level] nvarchar(4) NOT NULL,
        [Difficulty] int NOT NULL,
        [Xp] int NOT NULL,
        [Generated] bit NOT NULL,
        [Order] int NOT NULL,
        [PayloadJson] nvarchar(max) NOT NULL,
        [VocabularyIds] nvarchar(2000) NOT NULL,
        CONSTRAINT [PK_Exercises] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Exercises_Lessons_LessonId] FOREIGN KEY ([LessonId]) REFERENCES [Lessons] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AiConversations_UserId_UpdatedAt] ON [AiConversations] ([UserId], [UpdatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AiFeedbackRecords_UserId] ON [AiFeedbackRecords] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AiMessages_ConversationId_CreatedAt] ON [AiMessages] ([ConversationId], [CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AiUsageRecords_Date] ON [AiUsageRecords] ([Date]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AiUsageRecords_UserId_Date] ON [AiUsageRecords] ([UserId], [Date]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetRoleClaims_RoleId] ON [AspNetRoleClaims] ([RoleId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    EXEC(N'CREATE UNIQUE INDEX [RoleNameIndex] ON [AspNetRoles] ([NormalizedName]) WHERE [NormalizedName] IS NOT NULL');
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUserClaims_UserId] ON [AspNetUserClaims] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUserLogins_UserId] ON [AspNetUserLogins] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUserRoles_RoleId] ON [AspNetUserRoles] ([RoleId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [EmailIndex] ON [AspNetUsers] ([NormalizedEmail]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUsers_CreatedAt] ON [AspNetUsers] ([CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUsers_ExternalProvider_ExternalSubject] ON [AspNetUsers] ([ExternalProvider], [ExternalSubject]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AspNetUsers_LastActiveAt] ON [AspNetUsers] ([LastActiveAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    EXEC(N'CREATE UNIQUE INDEX [UserNameIndex] ON [AspNetUsers] ([NormalizedUserName]) WHERE [NormalizedUserName] IS NOT NULL');
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Assessments_UserId_CreatedAt] ON [Assessments] ([UserId], [CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AuditLogs_At] ON [AuditLogs] ([At]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_AuditLogs_UserId] ON [AuditLogs] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Certificates_UserId] ON [Certificates] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Chapters_TargetLanguage_Level_Order] ON [Chapters] ([TargetLanguage], [Level], [Order]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ConsentRecords_UserId_Type_RecordedAt] ON [ConsentRecords] ([UserId], [Type], [RecordedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ContentImportJobs_StartedAt] ON [ContentImportJobs] ([StartedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ContentReviewRecords_EntityType_EntityId] ON [ContentReviewRecords] ([EntityType], [EntityId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ContentVersions_EntityType_EntityId_Version] ON [ContentVersions] ([EntityType], [EntityId], [Version]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_CourseEnrollments_UserId_CourseId] ON [CourseEnrollments] ([UserId], [CourseId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_Courses_TargetLanguage_InstructionLanguage] ON [Courses] ([TargetLanguage], [InstructionLanguage]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Entitlements_UserId_Key] ON [Entitlements] ([UserId], [Key]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ExerciseAttempts_LessonAttemptId] ON [ExerciseAttempts] ([LessonAttemptId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ExerciseAttempts_UserId_CreatedAt] ON [ExerciseAttempts] ([UserId], [CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Exercises_GrammarTopicId] ON [Exercises] ([GrammarTopicId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Exercises_LessonId_Order] ON [Exercises] ([LessonId], [Order]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Exercises_TargetLanguage_Level_Skill] ON [Exercises] ([TargetLanguage], [Level], [Skill]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_GrammarTopics_TargetLanguage_Level] ON [GrammarTopics] ([TargetLanguage], [Level]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_LessonAttempts_UserId_CompletedAt] ON [LessonAttempts] ([UserId], [CompletedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_LessonAttempts_UserId_CourseId_LessonId] ON [LessonAttempts] ([UserId], [CourseId], [LessonId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Lessons_ChapterId] ON [Lessons] ([ChapterId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Lessons_TargetLanguage_Level_Status] ON [Lessons] ([TargetLanguage], [Level], [Status]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Lessons_TargetLanguage_Sequence] ON [Lessons] ([TargetLanguage], [Sequence]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Lessons_UnitId] ON [Lessons] ([UnitId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_LibraryItems_TargetLanguage_Kind_Level] ON [LibraryItems] ([TargetLanguage], [Kind], [Level]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ProviderWebhookEvents_Provider_EventId] ON [ProviderWebhookEvents] ([Provider], [EventId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_PurchaseTransactions_Store_TransactionId] ON [PurchaseTransactions] ([Store], [TransactionId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_PurchaseTransactions_UserId] ON [PurchaseTransactions] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_RefreshTokens_TokenHash] ON [RefreshTokens] ([TokenHash]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_RefreshTokens_UserId_FamilyId] ON [RefreshTokens] ([UserId], [FamilyId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ReviewLogs_UserId_IdempotencyKey] ON [ReviewLogs] ([UserId], [IdempotencyKey]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ReviewLogs_UserId_ReviewedAt] ON [ReviewLogs] ([UserId], [ReviewedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_ReviewSessions_UserId] ON [ReviewSessions] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_SubscriptionPlans_Key] ON [SubscriptionPlans] ([Key]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_SupportRequests_CreatedAt] ON [SupportRequests] ([CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_SyncOperations_UserId] ON [SyncOperations] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_Units_ChapterId] ON [Units] ([ChapterId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_UserDevices_Token] ON [UserDevices] ([Token]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_UserDevices_UserId] ON [UserDevices] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_UserFeedback_CreatedAt] ON [UserFeedback] ([CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_UserMistakes_UserId_CourseId_ExerciseId] ON [UserMistakes] ([UserId], [CourseId], [ExerciseId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_UserQuests_UserId_QuestKey_PeriodStart] ON [UserQuests] ([UserId], [QuestKey], [PeriodStart]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_UserSubscriptions_UserId] ON [UserSubscriptions] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_UserVocabularyProgress_UserId_Language_NextReviewAt] ON [UserVocabularyProgress] ([UserId], [Language], [NextReviewAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_VocabularyCollections_UserId] ON [VocabularyCollections] ([UserId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_VocabularyEntries_Language_Level_Topic] ON [VocabularyEntries] ([Language], [Level], [Topic]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_VocabularyEntries_Language_Text] ON [VocabularyEntries] ([Language], [Text]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_VocabularyTranslations_Language_NormalizedText] ON [VocabularyTranslations] ([Language], [NormalizedText]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_VocabularyTranslations_VocabularyEntryId] ON [VocabularyTranslations] ([VocabularyEntryId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_XpTransactions_CreatedAt] ON [XpTransactions] ([CreatedAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE INDEX [IX_XpTransactions_UserId_LocalDate] ON [XpTransactions] ([UserId], [LocalDate]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    CREATE UNIQUE INDEX [IX_XpTransactions_UserId_Reason_SourceId] ON [XpTransactions] ([UserId], [Reason], [SourceId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261215064529_InitialCreate'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261215064529_InitialCreate', N'10.0.16');
END;

COMMIT;
GO

