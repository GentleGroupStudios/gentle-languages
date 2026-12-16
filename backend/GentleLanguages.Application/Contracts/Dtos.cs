using System.Text.Json.Nodes;

namespace GentleLanguages.Application.Contracts;

// Mirrors packages/shared-types/src/api.ts. Exercises are transported as JsonObject (ExerciseDto shape
// produced by ExerciseResolver) because their payload is polymorphic per archetype.

public record Paged<T>(IReadOnlyList<T> Items, int Page, int PageSize, int TotalCount);

// ---------------------------------------------------------------- auth
public record RegisterRequest(string Email, string Password, string DisplayName, string InterfaceLanguage, bool AcceptTerms);
public record LoginRequest(string Email, string Password);
public record GuestRequest(string InterfaceLanguage);
public record UpgradeGuestRequest(string Email, string Password, string DisplayName, bool AcceptTerms);
public record RefreshRequest(string? RefreshToken);
public record ForgotPasswordRequest(string Email);
public record ResetPasswordRequest(string Email, string Token, string NewPassword);
public record VerifyEmailRequest(string UserId, string Token);
public record ChangePasswordRequest(string CurrentPassword, string NewPassword);
public record ExternalLoginRequest(string Provider, string IdToken, string? DisplayName);
public record UserDto(Guid Id, string? Email, string DisplayName, bool IsGuest, bool EmailVerified, IReadOnlyList<string> Roles, DateTime CreatedAt);
public record AuthResponse(string AccessToken, DateTime AccessTokenExpiresAt, string? RefreshToken, DateTime RefreshTokenExpiresAt, UserDto User);
public record SessionDto(Guid Id, string? Device, DateTime CreatedAt, DateTime? LastUsedAt, bool Current);

// ---------------------------------------------------------------- me
public record UserSettingsDto(
    string InterfaceLanguage, string Theme, int DailyGoalMinutes, string? LearningGoal, bool SoundEffects, bool AutoplayAudio,
    bool SpeakingEnabled, bool ListeningEnabled, double PlaybackRate, double FontScale, bool ReducedMotion, bool HighContrast,
    bool AcceptMissingDiacritics, bool ShowTransliteration, bool LeaderboardOptIn, bool NotificationsEnabled, string? ReminderTime,
    string? QuietHoursStart, string? QuietHoursEnd, bool NotifyStreak, bool NotifyReviews, bool NotifyWeeklySummary,
    bool NotifyAchievements, bool NotifyNewContent, string TimeZone, IReadOnlyList<string> PreferredActivities);

public record UpdateSettingsRequest(
    string? InterfaceLanguage = null, string? Theme = null, int? DailyGoalMinutes = null, string? LearningGoal = null, bool? SoundEffects = null,
    bool? AutoplayAudio = null, bool? SpeakingEnabled = null, bool? ListeningEnabled = null, double? PlaybackRate = null, double? FontScale = null,
    bool? ReducedMotion = null, bool? HighContrast = null, bool? AcceptMissingDiacritics = null, bool? ShowTransliteration = null,
    bool? LeaderboardOptIn = null, bool? NotificationsEnabled = null, string? ReminderTime = null, string? QuietHoursStart = null,
    string? QuietHoursEnd = null, bool? NotifyStreak = null, bool? NotifyReviews = null, bool? NotifyWeeklySummary = null,
    bool? NotifyAchievements = null, bool? NotifyNewContent = null, string? TimeZone = null, IReadOnlyList<string>? PreferredActivities = null);

public record EnrollmentDto(Guid Id, string CourseId, string TargetLanguage, string InstructionLanguage, string CurrentLevel, DateTime StartedAt,
    DateTime? LastActivityAt, bool IsActive, double ProgressPercent, int Xp, string? ContinueLessonId);
public record EntitlementDto(string Key, bool Active, DateTime? ExpiresAt, string? Source, bool Sandbox);
public record MeDto(UserDto User, UserSettingsDto Settings, bool OnboardingCompleted, IReadOnlyList<EnrollmentDto> Enrollments, Guid? ActiveEnrollmentId, IReadOnlyList<EntitlementDto> Entitlements);
public record UpdateProfileRequest(string DisplayName);
public record OnboardingRequest(string InterfaceLanguage, string InstructionLanguage, string TargetLanguage, string LearningGoal, string StartLevel,
    int DailyGoalMinutes, bool NotificationsEnabled, string? ReminderTime, string TimeZone, IReadOnlyList<string>? PreferredActivities);
public record ConsentDto(string Type, string Version, bool Granted, DateTime RecordedAt);
public record ConsentRequest(string Type, string Version, bool Granted);
public record DeleteAccountRequest(string? Password, string Confirm);

// ---------------------------------------------------------------- catalog
public record LanguageDto(string Code, string NativeName, string Name, IReadOnlyList<string> SpecialCharacters, bool IsActive);
public record CourseLevelInfo(string Level, int Chapters, int Lessons, int LessonsAvailable);
public record CourseDto(string Id, string TargetLanguage, string InstructionLanguage, string Title, string Description, IReadOnlyList<CourseLevelInfo> Levels, bool IsEnrolled);
public record LessonSummaryDto(string Id, int Order, string Kind, string Title, string? TargetTitle, int EstimatedMinutes, string State, double? BestScore, bool Bookmarked, bool Available);
public record UnitDto(string Id, int Order, string Title, IReadOnlyList<LessonSummaryDto> Lessons);
public record ChapterDto(string Id, int Order, string Title, string Description, string Topic, IReadOnlyList<string> Objectives, double ProgressPercent,
    string State, IReadOnlyList<UnitDto> Units, bool TestAvailable, double? TestBestScore);
public record LevelOverviewDto(string Level, string Title, string Description, IReadOnlyList<string> Objectives, int Chapters, int Lessons, int LessonsAvailable,
    int CompletedLessons, double ProgressPercent, string State, double? AssessmentBestScore);
public record ContinueLessonDto(string Id, int Order, string Kind, string Title, string? TargetTitle, int EstimatedMinutes, string State, double? BestScore,
    bool Bookmarked, bool Available, string ChapterId, string ChapterTitle, string Level);
public record CourseOverviewDto(CourseDto Course, EnrollmentDto Enrollment, IReadOnlyList<LevelOverviewDto> Levels, ContinueLessonDto? ContinueLesson);
public record LevelDetailDto(LevelOverviewDto Level, IReadOnlyList<ChapterDto> Chapters);
public record EnrollRequest(string StartLevel);

// ---------------------------------------------------------------- lessons
public record VocabularyBriefDto(string Id, string Text, string Translation, IReadOnlyList<string> Translations, string Pos, string? Gender, string? Plural,
    string? Ipa, string? Example, string? ExampleTranslation, string Register, string? Notes, string? Image);
public record DialogueLineDto(string Speaker, string T, string Translation);
public record DialogueDto(string Title, string? Context, IReadOnlyList<DialogueLineDto> Lines);
public record ReadingQuestionDto(string Type, string Question, IReadOnlyList<string> Options, int Correct, string? Explanation);
public record GlossaryDto(string T, string Translation);
public record ReadingDto(string? Id, string Title, string Genre, string Text, string? Translation, IReadOnlyList<GlossaryDto> Glossary,
    IReadOnlyList<ReadingQuestionDto> Questions, int WordCount, int EstimatedMinutes);
public record ExampleDto(string T, string Translation);
public record GrammarNoteDto(string TopicId, string Title, string Summary, IReadOnlyList<ExampleDto> Examples);
public record LessonDto(string Id, string CourseId, string Level, string ChapterId, string UnitId, int Order, string Kind, string Title, string? TargetTitle,
    int EstimatedMinutes, string Status, int Version, string? Intro, IReadOnlyList<string> Objectives, string? CulturalNote,
    IReadOnlyList<VocabularyBriefDto> Vocabulary, GrammarNoteDto? GrammarNote, DialogueDto? Dialogue, ReadingDto? Reading,
    IReadOnlyList<JsonObject> Exercises, string? NextLessonId, bool Bookmarked);

public record AnswerSubmission(string ExerciseId, JsonObject Response, int TimeMs, string? ClientVerdict);
public record LessonAttemptRequest(Guid AttemptId, string CourseId, DateTime StartedAt, DateTime CompletedAt, IReadOnlyList<AnswerSubmission> Answers, string Mode);
public record XpItem(string Reason, int Amount);
public record StreakDto(int Current, int Longest, bool TodayCompleted, string? LastActivityDate, int FreezesAvailable);
public record DailyGoalDto(int TargetMinutes, int MinutesToday, int XpToday, bool Completed);
public record AchievementDto(string Key, string Title, string Description, string Icon, string Category, bool Unlocked, DateTime? UnlockedAt, int Progress, int Target);
public record MistakeRef(string ExerciseId, string? CorrectAnswer);
public record LessonResultDto(Guid AttemptId, string? LessonId, double Score, double Accuracy, int CorrectCount, int TotalCount, int XpEarned,
    IReadOnlyList<XpItem> XpBreakdown, StreakDto Streak, DailyGoalDto DailyGoal, IReadOnlyList<AchievementDto> NewAchievements,
    bool LessonCompleted, bool ChapterCompleted, bool LevelCompleted, string? NextLessonId, IReadOnlyList<MistakeRef> Mistakes, bool Duplicate);
public record EvaluationResultDto(string Verdict, double Score, string? CorrectAnswer, string? Feedback, IReadOnlyList<Learning.BlankDetail>? Details);

// ---------------------------------------------------------------- assessments
public record AssessmentSectionDto(string Skill, string Level, IReadOnlyList<JsonObject> Exercises);
public record AssessmentDto(Guid Id, string Kind, string CourseId, string? Level, string? ChapterId, string Title, int? TimeLimitMinutes, double PassScore, IReadOnlyList<AssessmentSectionDto> Sections);
public record SkillScore(string Skill, double Score, int Total);
public record LevelScore(string Level, double Score, int Total);
public record AssessmentResultDto(Guid AttemptId, double Score, bool Passed, IReadOnlyList<SkillScore> SkillBreakdown, IReadOnlyList<LevelScore> LevelBreakdown,
    string? RecommendedLevel, IReadOnlyList<string> Recommendations, Guid? CertificateId, int XpEarned);
public record CertificateDto(Guid Id, string UserDisplayName, string CourseTitle, string Level, double Score, DateTime IssuedAt, string Disclaimer);

// ---------------------------------------------------------------- vocabulary
public record VocabularySummaryDto(string Id, string Text, string Translation, string Pos, string Level, string? Topic, string? Gender, bool Favorite, double? Mastery);
public record VocabularyProgressDto(string State, double Stability, double Difficulty, int Reps, int Lapses, int Correct, int Incorrect,
    DateTime? FirstLearnedAt, DateTime? LastReviewAt, DateTime? NextReviewAt, double Mastery);
public record VocabularyDetailDto(string Id, string Text, string Translation, IReadOnlyList<string> Translations, string Pos, string? Gender, string? Plural,
    string? Ipa, string? Example, string? ExampleTranslation, string Register, string? Notes, string? Image, string Language, string Level, string? Topic,
    string? Lemma, string? Definition, IReadOnlyList<string> Synonyms, IReadOnlyList<string> Antonyms, IReadOnlyDictionary<string, string> Forms,
    string? Region, IReadOnlyList<string> RelatedIds, string? LessonId, bool Favorite, VocabularyProgressDto? Progress, IReadOnlyList<string> Collections);
public record DictionaryMeaningDto(string Translation, IReadOnlyList<string> Alternatives, string? Example, string? ExampleTranslation, string Register, string? Notes);
public record DictionaryEntryDto(string VocabularyId, string Language, string Text, string Pos, string Level, IReadOnlyList<DictionaryMeaningDto> Meanings);
public record CollectionDto(Guid Id, string Name, string TargetLanguage, int ItemCount, DateTime CreatedAt, bool System);
public record CreateCollectionRequest(string Name, string TargetLanguage);

// ---------------------------------------------------------------- reviews
public record ForecastDay(string Date, int Count);
public record ReviewSummaryDto(int Due, int Difficult, int Recent, int Forgotten, int Favorites, int Learned, int Total, DateTime? NextDueAt, IReadOnlyList<ForecastDay> Forecast);
public record ReviewItemDto(string VocabularyId, VocabularyBriefDto Vocabulary, JsonObject Exercise, VocabularyProgressDto? Progress);
public record ReviewSessionDto(Guid SessionId, string Mode, IReadOnlyList<ReviewItemDto> Items);
public record ReviewAnswer(string IdempotencyKey, string VocabularyId, int Rating, DateTime AnsweredAt, int TimeMs);
public record ReviewAnswersRequest(Guid SessionId, string CourseId, IReadOnlyList<ReviewAnswer> Answers);
public record ReviewUpdate(string VocabularyId, VocabularyProgressDto Progress);
public record ReviewAnswersResultDto(IReadOnlyList<ReviewUpdate> Updated, int XpEarned, StreakDto Streak);

// ---------------------------------------------------------------- grammar & library
public record GrammarTopicSummaryDto(string Id, string Level, string Category, string Title, bool Mastered);
public record GrammarRuleDto(string Title, string Body, IReadOnlyList<ExampleDto> Examples);
public record CommonMistakeDto(string Wrong, string Right, string Explanation);
public record RelatedDto(string Id, string Title);
public record GrammarTopicDto(string Id, string TargetLanguage, string Level, string Category, string Title, string Status, string Explanation,
    IReadOnlyList<GrammarRuleDto> Rules, IReadOnlyList<CommonMistakeDto> CommonMistakes, IReadOnlyList<JsonObject> Exercises, IReadOnlyList<RelatedDto> Related);
public record LibraryItemSummaryDto(string Id, string Kind, string Level, string Title, string Genre, string? Topic, int EstimatedMinutes, double ProgressPercent, bool Completed, bool Bookmarked);
public record ListeningAudioDto(int LineIndex, string? Url, string? Voice);
public record ListeningDto(string Id, string Level, string Genre, DialogueDto Dialogue, IReadOnlyList<ReadingQuestionDto> Questions, IReadOnlyList<ListeningAudioDto> Audio, bool Synthetic);
public record LibraryProgressRequest(double Percent, bool Completed, bool? Bookmarked, string? IdempotencyKey);

// ---------------------------------------------------------------- writing & speech
public record WritingEvaluationRequest(string CourseId, string? ExerciseId, string? Task, string Text);
public record CriterionDto(string Key, int Score, string Comment);
public record CorrectionDto(string Original, string Corrected, string Explanation);
public record WritingFeedbackDto(string Provider, int Overall, IReadOnlyList<CriterionDto> Criteria, IReadOnlyList<CorrectionDto> Corrections, string? ImprovedVersion, string Summary, string Disclaimer);
public record SpeechLanguageCapability(string Code, bool Recognition, bool PronunciationAssessment, bool CloudTts);
public record SpeechCapabilitiesDto(IReadOnlyList<SpeechLanguageCapability> Languages, string? Provider);
public record PronunciationScores(double Accuracy, double Fluency, double Completeness, double Overall);
public record WordScore(string Word, double? Accuracy, string? Error);
public record SpeechAssessmentDto(string Provider, string Transcript, bool Recognized, PronunciationScores? Pronunciation, IReadOnlyList<WordScore> Words, string? Disclaimer);
public record TtsRequest(string Text, string Lang, string? Voice, double? Rate);
public record TtsResponse(string Url, bool Synthetic, string Voice, bool Cached);

// ---------------------------------------------------------------- practice & stats
public record SkillMasteryDto(string Skill, double Mastery, int Available, bool Weak);
public record PracticeSummaryDto(IReadOnlyList<SkillMasteryDto> Skills, int Mistakes, int DueReviews);
public record PracticeSessionDto(Guid SessionId, string Skill, IReadOnlyList<JsonObject> Exercises);
public record MistakeDto(Guid Id, string ExerciseId, string? LessonId, string Prompt, string YourAnswer, string? CorrectAnswer, string Skill, DateTime OccurredAt, int Count, bool Resolved);
public record RecommendationDto(string Kind, string Title, string Subtitle, int EstimatedMinutes, string? TargetId, int Priority);
public record GamificationSummaryDto(int XpTotal, int UserLevel, int LevelXp, int NextLevelXp, StreakDto Streak, DailyGoalDto DailyGoal, int WeeklyXp, int WeeklyGoalXp);
public record QuestDto(Guid Id, string Key, string Title, string Period, int Progress, int Target, int XpReward, bool Completed, DateTime ExpiresAt);
public record LeaderboardEntryDto(int Rank, Guid UserId, string DisplayName, int Xp, bool IsMe);
public record LeaderboardDto(string Period, DateTime StartsAt, DateTime EndsAt, IReadOnlyList<LeaderboardEntryDto> Entries, LeaderboardEntryDto? Me, bool OptedIn);
public record StatsTotals(int Minutes, int LessonsCompleted, int ChaptersCompleted, int LevelsCompleted, int WordsLearned, int WordsMastered, int Exercises, double Accuracy, int Xp);
public record StatsDaily(string Date, int Minutes, int Xp, int Lessons);
public record StatsSkill(string Skill, double Accuracy, double Mastery, int Exercises);
public record StatsMistake(string Prompt, string? CorrectAnswer, int Count);
public record StatsSummary(int PeriodXp, int PreviousPeriodXp, int PeriodMinutes, int PreviousPeriodMinutes);
public record StatisticsDto(string? CourseId, string Range, StatsTotals Totals, IReadOnlyList<StatsDaily> Daily, IReadOnlyList<StatsSkill> Skills, StreakDto Streak,
    IReadOnlyList<StatsMistake> CommonMistakes, StatsSummary Summary);

// ---------------------------------------------------------------- AI
public record AiStatusDto(bool Enabled, string? Provider, int DailyLimit, int UsedToday, bool Premium, bool VoiceEnabled);
public record RoleplayScenarioDto(string Id, string Key, string Title, string Description, string MinLevel, string Icon, string AiRole, string LearnerRole, IReadOnlyList<string> Goals);
public record AiConversationSummaryDto(Guid Id, string CourseId, string Mode, string Title, string? ScenarioId, DateTime CreatedAt, DateTime UpdatedAt, int MessageCount, bool Finished);
public record AiMessageDto(Guid Id, string Role, string Content, DateTime CreatedAt, string? Translation, IReadOnlyList<CorrectionDto> Corrections, IReadOnlyList<string> Suggestions);
public record AiConversationDto(Guid Id, string CourseId, string Mode, string Title, string? ScenarioId, DateTime CreatedAt, DateTime UpdatedAt, int MessageCount, bool Finished, IReadOnlyList<AiMessageDto> Messages);
public record CreateConversationRequest(string CourseId, string Mode, string? ScenarioId, string? Topic);
public record SendMessageRequest(string Content, string? IdempotencyKey);
public record AiUsageDto(int UsedToday, int DailyLimit);
public record SendMessageResponse(AiMessageDto UserMessage, AiMessageDto AssistantMessage, AiUsageDto Usage);
public record VocabPair(string T, string Translation);
public record ConversationResultDto(string Summary, IReadOnlyList<string> Strengths, IReadOnlyList<string> Improvements, IReadOnlyList<VocabPair> NewVocabulary, int XpEarned);

// ---------------------------------------------------------------- subscriptions
public record StoreProductIds(string? Ios, string? Android);
public record SubscriptionPlanDto(string Id, string Key, string Title, string Description, string Period, string? PriceDisplay, int TrialDays, IReadOnlyList<string> Features, StoreProductIds StoreProductIds);
public record SubscriptionInfoDto(string PlanKey, string Status, DateTime? RenewsAt, DateTime? ExpiresAt, string? Store);
public record SubscriptionStatusDto(string Mode, IReadOnlyList<EntitlementDto> Entitlements, SubscriptionInfoDto? Subscription, string? ManagementUrl);
public record SandboxPurchaseRequest(string PlanKey);

// ---------------------------------------------------------------- sync & packages
public record SyncOperation(Guid Id, string Type, DateTime OccurredAt, JsonNode? Payload);
public record SyncRequest(string DeviceId, IReadOnlyList<SyncOperation> Operations);
public record SyncResultItem(Guid Id, string Status, string? Error, object? Result);
public record SyncResponse(DateTime ServerTime, IReadOnlyList<SyncResultItem> Results);
public record ManifestChapterDto(string ChapterId, string Level, string Version, int Lessons, long SizeBytes);
public record ContentManifestDto(string CourseId, string ContentVersion, IReadOnlyList<ManifestChapterDto> Chapters);
public record ChapterPackageDto(string CourseId, string ChapterId, string Version, IReadOnlyList<LessonDto> Lessons, IReadOnlyList<string> Audio);

// ---------------------------------------------------------------- misc
public record RegisterDeviceRequest(string Token, string Platform, string TimeZone, string? AppVersion);
public record FeedbackRequest(string Type, string Message, Dictionary<string, string>? Context);
public record SupportRequestDto(string Subject, string Message, string? Email);
public record LegalDocumentDto(string Key, string Language, string Version, string Markdown, bool Draft, DateTime UpdatedAt);
