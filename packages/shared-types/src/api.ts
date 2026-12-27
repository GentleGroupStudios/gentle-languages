/**
 * Gentlingo — REST API contract (v1).
 *
 * Base URL: {API_BASE_URL}/api/v1
 * Conventions:
 *  - JSON, camelCase. Timestamps are ISO-8601 UTC strings.
 *  - Success: DTO body with standard status codes (200/201/204).
 *  - Errors: RFC 7807 Problem Details: { type, title, status, detail?, code, errors? }
 *    `code` is a stable machine-readable string (see ErrorCode).
 *  - Paging: ?page=1&pageSize=20 → Paged<T>.
 *  - Auth: Authorization: Bearer {accessToken}. Web clients additionally receive the refresh token as
 *    an httpOnly cookie when sending header `X-Client: web` (then `refreshToken` in the body is null).
 *  - Idempotency: mutation endpoints that grant XP accept a client-generated UUID (`attemptId`,
 *    operation `id`, `idempotencyKey`); replays return the original result.
 *  - Localization: content endpoints take `instruction` (instruction language) — text fields are
 *    resolved server-side to that language. UI strings are localized in the client.
 * Keep in sync with backend DTOs (GentleLanguages.Application/Contracts).
 */
import type { ExerciseType, Skill } from './exercise-types';

export type LanguageCode = 'en' | 'de' | 'tr' | 'bs' | 'es' | 'fr';
export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type ContentStatus = 'draft' | 'reviewed' | 'approved' | 'published';
export type LessonKind =
  | 'vocabulary' | 'grammar' | 'dialogue' | 'reading' | 'listening' | 'writing' | 'speaking'
  | 'culture' | 'review' | 'checkpoint';
export type Role = 'User' | 'ContentCreator' | 'Translator' | 'Reviewer' | 'Administrator' | 'SuperAdministrator';
export type ThemePreference = 'system' | 'light' | 'dark';
export type LearningGoal =
  | 'travel' | 'work' | 'education' | 'living_abroad' | 'conversation' | 'family' | 'exam' | 'personal';

export type ErrorCode =
  | 'validation_failed' | 'not_found' | 'unauthorized' | 'forbidden' | 'conflict'
  | 'invalid_credentials' | 'email_not_verified' | 'account_locked' | 'email_taken'
  | 'invalid_token' | 'rate_limited' | 'premium_required' | 'ai_unavailable' | 'ai_limit_reached'
  | 'speech_unavailable' | 'tts_unavailable' | 'provider_not_configured' | 'not_enrolled'
  | 'internal_error';

export interface ProblemDetails {
  type?: string; title: string; status: number; detail?: string; code: ErrorCode;
  errors?: Record<string, string[]>; traceId?: string;
}

export interface Paged<T> { items: T[]; page: number; pageSize: number; totalCount: number }

// ============================================================ Auth

export interface RegisterRequest { email: string; password: string; displayName: string; interfaceLanguage: LanguageCode; acceptTerms: true }
export interface LoginRequest { email: string; password: string }
export interface GuestRequest { interfaceLanguage: LanguageCode }
export interface UpgradeGuestRequest { email: string; password: string; displayName: string; acceptTerms: true }
export interface RefreshRequest { refreshToken?: string | null }
export interface ForgotPasswordRequest { email: string }
export interface ResetPasswordRequest { email: string; token: string; newPassword: string }
export interface VerifyEmailRequest { userId: string; token: string }
export interface ChangePasswordRequest { currentPassword: string; newPassword: string }
export interface ExternalLoginRequest { provider: 'google' | 'apple'; idToken: string; displayName?: string }

export interface UserDto {
  id: string; email: string | null; displayName: string; isGuest: boolean; emailVerified: boolean;
  roles: Role[]; createdAt: string;
}
export interface AuthResponse {
  accessToken: string; accessTokenExpiresAt: string;
  refreshToken: string | null; refreshTokenExpiresAt: string;
  user: UserDto;
}
export interface SessionDto { id: string; device: string | null; createdAt: string; lastUsedAt: string | null; current: boolean }

// ============================================================ Me / profile / settings

export interface UserSettingsDto {
  interfaceLanguage: LanguageCode;
  theme: ThemePreference;
  dailyGoalMinutes: 5 | 10 | 15 | 20 | 30;
  learningGoal: LearningGoal | null;
  soundEffects: boolean;
  autoplayAudio: boolean;
  speakingEnabled: boolean;
  listeningEnabled: boolean;
  playbackRate: number; // 0.5 – 1.5
  fontScale: number; // 0.85 – 1.6
  reducedMotion: boolean;
  highContrast: boolean;
  acceptMissingDiacritics: boolean;
  showTransliteration: boolean;
  leaderboardOptIn: boolean;
  notificationsEnabled: boolean;
  reminderTime: string | null; // "19:00" local
  quietHoursStart: string | null; // "22:00"
  quietHoursEnd: string | null; // "07:00"
  notifyStreak: boolean; notifyReviews: boolean; notifyWeeklySummary: boolean; notifyAchievements: boolean; notifyNewContent: boolean;
  timeZone: string; // IANA
  preferredActivities: Skill[];
}

export interface EnrollmentDto {
  id: string; courseId: string; targetLanguage: LanguageCode; instructionLanguage: LanguageCode;
  currentLevel: CefrLevel; startedAt: string; lastActivityAt: string | null; isActive: boolean;
  progressPercent: number; xp: number; continueLessonId: string | null;
}

export interface EntitlementDto { key: 'premium'; active: boolean; expiresAt: string | null; source: 'app_store' | 'play_store' | 'stripe' | 'sandbox' | 'promotional' | null; sandbox: boolean }

export interface MeDto {
  user: UserDto;
  settings: UserSettingsDto;
  onboardingCompleted: boolean;
  enrollments: EnrollmentDto[];
  activeEnrollmentId: string | null;
  entitlements: EntitlementDto[];
}

export interface UpdateProfileRequest { displayName: string }
export type UpdateSettingsRequest = Partial<UserSettingsDto>;
export interface OnboardingRequest {
  interfaceLanguage: LanguageCode; instructionLanguage: LanguageCode; targetLanguage: LanguageCode;
  learningGoal: LearningGoal; startLevel: CefrLevel; dailyGoalMinutes: 5 | 10 | 15 | 20 | 30;
  notificationsEnabled: boolean; reminderTime: string | null; timeZone: string; preferredActivities: Skill[];
}
export interface ConsentDto { type: 'terms' | 'privacy' | 'marketing' | 'analytics' | 'ai_processing' | 'voice_processing'; version: string; granted: boolean; recordedAt: string }
export interface DeleteAccountRequest { password?: string | null; confirm: 'DELETE' }

// ============================================================ Languages & courses

export interface LanguageDto { code: LanguageCode; nativeName: string; name: string; specialCharacters: string[]; isActive: boolean }

export interface CourseDto {
  id: string; // "{target}-{instruction}" e.g. "de-en"
  targetLanguage: LanguageCode; instructionLanguage: LanguageCode;
  title: string; description: string;
  levels: { level: CefrLevel; chapters: number; lessons: number; lessonsAvailable: number }[];
  isEnrolled: boolean;
}

/** Progress state only — levels, chapters and lessons are never locked (anyone may start at any CEFR level). */
export type LessonState = 'available' | 'in_progress' | 'completed';

export interface LessonSummaryDto {
  id: string; order: number; kind: LessonKind; title: string; targetTitle: string | null;
  estimatedMinutes: number; state: LessonState; bestScore: number | null; bookmarked: boolean;
  available: boolean; // false = planned in curriculum but content not yet authored
}
export interface UnitDto { id: string; order: number; title: string; lessons: LessonSummaryDto[] }
export interface ChapterDto {
  id: string; order: number; title: string; description: string; topic: string;
  objectives: string[]; progressPercent: number; state: LessonState; units: UnitDto[];
  testAvailable: boolean; testBestScore: number | null;
}
export interface LevelOverviewDto {
  level: CefrLevel; title: string; description: string; objectives: string[];
  chapters: number; lessons: number; lessonsAvailable: number; completedLessons: number; progressPercent: number;
  state: LessonState; assessmentBestScore: number | null;
}
export interface CourseOverviewDto {
  course: CourseDto; enrollment: EnrollmentDto; levels: LevelOverviewDto[];
  continueLesson: (LessonSummaryDto & { chapterId: string; chapterTitle: string; level: CefrLevel }) | null;
}
export interface LevelDetailDto { level: LevelOverviewDto; chapters: ChapterDto[] }

export interface EnrollRequest { startLevel: CefrLevel }

// ============================================================ Lessons & exercises

export interface AudioRef { text: string; lang: LanguageCode; url: string | null }

export interface ChoiceOption { text: string; image?: string | null }
export interface ChoicePayload {
  question: string | null; questionIsTarget: boolean; passage: string | null;
  options: ChoiceOption[]; optionsAreTarget: boolean; correct: number[]; multiple: boolean;
}
export interface ClozePayload { text: string; translation: string | null; blanks: { answers: string[]; options: string[] | null }[] }
export interface InputPayload { question: string; questionIsTarget: boolean; answers: string[]; answerLang: LanguageCode }
export interface OrderPayload { question: string | null; items: string[]; distractors: string[]; unit: 'word' | 'sentence'; alternatives: string[][] }
export interface MatchPayload { pairs: { left: string; right: string }[]; leftIsTarget: boolean; rightIsTarget: boolean }
export interface CategorizePayload { categories: { label: string; items: string[] }[] }
export interface OpenPayload {
  task: string; minWords: number | null; maxWords: number | null; rubric: string[];
  modelAnswer: string | null; sourceText: string | null; checklist: string[];
}
export interface SpeakPayload { text: string | null; question: string | null; modelAnswer: string | null; expected: string[] }
export interface RoleplayTurn { speaker: string; t: string; translation: string | null; learner: boolean; options: string[] | null; correct: number | null }
export interface RoleplayPayload { setup: string; scenarioId: string | null; turns: RoleplayTurn[] }
export interface FlashcardPayload {
  front: string; back: string; vocabularyId: string | null;
  gender: 'm' | 'f' | 'n' | null; plural: string | null; ipa: string | null; example: string | null; exampleTranslation: string | null;
}

export type ExercisePayload =
  | { archetype: 'choice'; data: ChoicePayload }
  | { archetype: 'cloze'; data: ClozePayload }
  | { archetype: 'input'; data: InputPayload }
  | { archetype: 'order'; data: OrderPayload }
  | { archetype: 'match'; data: MatchPayload }
  | { archetype: 'categorize'; data: CategorizePayload }
  | { archetype: 'open'; data: OpenPayload }
  | { archetype: 'speak'; data: SpeakPayload }
  | { archetype: 'roleplay'; data: RoleplayPayload }
  | { archetype: 'flashcard'; data: FlashcardPayload };

export type ExerciseDto = {
  id: string; type: ExerciseType; skill: Skill; difficulty: number; xp: number; level: CefrLevel;
  targetLanguage: LanguageCode; instructionLanguage: LanguageCode;
  instruction: string | null; // null → client uses i18n default `exercise.instruction.{type}`
  hint: string | null; explanation: string | null;
  audio: AudioRef | null; image: string | null; timeLimitSec: number | null;
  vocabularyIds: string[]; generated: boolean;
} & ExercisePayload;

export interface VocabularyBriefDto {
  id: string; text: string; translation: string; translations: string[]; pos: string;
  gender: 'm' | 'f' | 'n' | null; plural: string | null; ipa: string | null;
  example: string | null; exampleTranslation: string | null; register: string; notes: string | null; image: string | null;
}

export interface DialogueDto { title: string; context: string | null; lines: { speaker: string; t: string; translation: string }[] }
export interface ReadingQuestionDto { type: string; question: string; options: string[]; correct: number; explanation: string | null }
export interface ReadingDto {
  id: string | null; title: string; genre: string; text: string; translation: string | null;
  glossary: { t: string; translation: string }[]; questions: ReadingQuestionDto[];
  wordCount: number; estimatedMinutes: number;
}
export interface GrammarNoteDto { topicId: string; title: string; summary: string; examples: { t: string; translation: string }[] }

export interface LessonDto {
  id: string; courseId: string; level: CefrLevel; chapterId: string; unitId: string; order: number;
  kind: LessonKind; title: string; targetTitle: string | null; estimatedMinutes: number;
  status: ContentStatus; version: number;
  intro: string | null; objectives: string[]; culturalNote: string | null;
  vocabulary: VocabularyBriefDto[]; grammarNote: GrammarNoteDto | null; dialogue: DialogueDto | null; reading: ReadingDto | null;
  exercises: ExerciseDto[];
  nextLessonId: string | null; bookmarked: boolean;
}

/** Learner response per archetype (sent to server for authoritative evaluation) */
export type ExerciseResponse =
  | { kind: 'choice'; selected: number[] }
  | { kind: 'cloze'; values: string[] }
  | { kind: 'input'; value: string }
  | { kind: 'order'; sequence: string[] }
  | { kind: 'match'; pairs: [number, number][] } // [leftIndex, rightIndex as in payload order]
  | { kind: 'categorize'; assignments: Record<string, number> } // item → category index
  | { kind: 'open'; text: string; selfAssessment?: number[] }
  | { kind: 'speak'; transcript: string | null; selfRating?: 1 | 2 | 3 | 4; assessmentScore?: number | null }
  | { kind: 'roleplay'; choices: number[] }
  | { kind: 'flashcard'; rating: 1 | 2 | 3 | 4 }
  | { kind: 'skipped'; reason: 'no_microphone' | 'no_audio' | 'user' };

export type EvaluationVerdict = 'correct' | 'almost' | 'incorrect' | 'ungraded';
export interface EvaluationResult {
  verdict: EvaluationVerdict; score: number; // 0..1
  correctAnswer: string | null; // best matching answer for display
  feedback: 'typo' | 'missing_diacritic' | 'case' | 'punctuation' | 'word_order' | 'partial' | null;
  details?: { index: number; correct: boolean }[];
}

export interface AnswerSubmission { exerciseId: string; response: ExerciseResponse; timeMs: number; clientVerdict: EvaluationVerdict }
export interface LessonAttemptRequest {
  attemptId: string; courseId: string; startedAt: string; completedAt: string; answers: AnswerSubmission[];
  mode: 'lesson' | 'practice' | 'review' | 'chapter_test' | 'level_test' | 'placement';
}
export interface LessonResultDto {
  attemptId: string; lessonId: string | null; score: number; accuracy: number; correctCount: number; totalCount: number;
  xpEarned: number; xpBreakdown: { reason: string; amount: number }[];
  streak: StreakDto; dailyGoal: DailyGoalDto; newAchievements: AchievementDto[];
  lessonCompleted: boolean; chapterCompleted: boolean; levelCompleted: boolean;
  nextLessonId: string | null; mistakes: { exerciseId: string; correctAnswer: string | null }[];
  duplicate: boolean;
}

// ============================================================ Assessments

export interface AssessmentDto {
  id: string; kind: 'chapter_test' | 'level_test' | 'placement' | 'practice_exam';
  courseId: string; level: CefrLevel | null; chapterId: string | null; title: string;
  timeLimitMinutes: number | null; passScore: number;
  sections: { skill: Skill; level: CefrLevel; exercises: ExerciseDto[] }[];
}
export interface AssessmentResultDto {
  attemptId: string; score: number; passed: boolean;
  skillBreakdown: { skill: Skill; score: number; total: number }[];
  levelBreakdown: { level: CefrLevel; score: number; total: number }[];
  recommendedLevel: CefrLevel | null; recommendations: string[]; certificateId: string | null; xpEarned: number;
}
export interface CertificateDto {
  id: string; userDisplayName: string; courseTitle: string; level: CefrLevel; score: number; issuedAt: string;
  disclaimer: string; // "Internal completion certificate — not an officially recognized CEFR qualification."
}

// ============================================================ Vocabulary, dictionary, collections

export interface VocabularySummaryDto {
  id: string; text: string; translation: string; pos: string; level: CefrLevel; topic: string | null;
  gender: 'm' | 'f' | 'n' | null; favorite: boolean; mastery: number | null; // 0..1
}
export interface VocabularyDetailDto extends VocabularyBriefDto {
  language: LanguageCode; level: CefrLevel; topic: string | null; lemma: string | null;
  definition: string | null; synonyms: string[]; antonyms: string[]; forms: Record<string, string>;
  region: string | null; relatedIds: string[]; lessonId: string | null;
  favorite: boolean; progress: VocabularyProgressDto | null; collections: string[];
}
export interface VocabularyProgressDto {
  state: 'new' | 'learning' | 'review' | 'relearning'; stability: number; difficulty: number;
  reps: number; lapses: number; correct: number; incorrect: number;
  firstLearnedAt: string | null; lastReviewAt: string | null; nextReviewAt: string | null; mastery: number;
}
export interface DictionaryEntryDto {
  vocabularyId: string; language: LanguageCode; text: string; pos: string; level: CefrLevel;
  meanings: { translation: string; alternatives: string[]; example: string | null; exampleTranslation: string | null; register: string; notes: string | null }[];
}
export interface CollectionDto { id: string; name: string; targetLanguage: LanguageCode; itemCount: number; createdAt: string; system: boolean }
export interface CreateCollectionRequest { name: string; targetLanguage: LanguageCode }

// ============================================================ Spaced repetition

export type ReviewMode = 'due' | 'difficult' | 'recent' | 'forgotten' | 'favorites' | 'chapter' | 'collection' | 'mixed';
export interface ReviewSummaryDto {
  due: number; difficult: number; recent: number; forgotten: number; favorites: number; learned: number; total: number;
  nextDueAt: string | null; forecast: { date: string; count: number }[];
}
export interface ReviewItemDto { vocabularyId: string; vocabulary: VocabularyBriefDto; exercise: ExerciseDto; progress: VocabularyProgressDto | null }
export interface ReviewSessionDto { sessionId: string; mode: ReviewMode; items: ReviewItemDto[] }
export interface ReviewAnswer { idempotencyKey: string; vocabularyId: string; rating: 1 | 2 | 3 | 4; answeredAt: string; timeMs: number }
export interface ReviewAnswersRequest { sessionId: string; courseId: string; answers: ReviewAnswer[] }
export interface ReviewAnswersResultDto { updated: { vocabularyId: string; progress: VocabularyProgressDto }[]; xpEarned: number; streak: StreakDto }

// ============================================================ Grammar, reading, listening

export interface GrammarTopicSummaryDto { id: string; level: CefrLevel; category: string; title: string; mastered: boolean }
export interface GrammarTopicDto {
  id: string; targetLanguage: LanguageCode; level: CefrLevel; category: string; title: string; status: ContentStatus;
  explanation: string; // markdown
  rules: { title: string; body: string; examples: { t: string; translation: string }[] }[];
  commonMistakes: { wrong: string; right: string; explanation: string }[];
  exercises: ExerciseDto[]; related: { id: string; title: string }[];
}
export interface LibraryItemSummaryDto {
  id: string; kind: 'reading' | 'listening'; level: CefrLevel; title: string; genre: string; topic: string | null;
  estimatedMinutes: number; progressPercent: number; completed: boolean; bookmarked: boolean;
}
export interface ListeningDto {
  id: string; level: CefrLevel; genre: string; dialogue: DialogueDto; questions: ReadingQuestionDto[];
  audio: { lineIndex: number; url: string | null; voice: string | null }[]; synthetic: boolean;
}
export interface LibraryProgressRequest { percent: number; completed: boolean; bookmarked?: boolean; idempotencyKey?: string }

// ============================================================ Writing & speaking

export interface WritingEvaluationRequest { courseId: string; exerciseId?: string | null; task?: string | null; text: string }
export interface WritingFeedbackDto {
  provider: string; overall: number; // 0..100 — "practice score", NOT a CEFR certification
  criteria: { key: string; score: number; comment: string }[];
  corrections: { original: string; corrected: string; explanation: string }[];
  improvedVersion: string | null; summary: string; disclaimer: string;
}
export interface SpeechCapabilitiesDto {
  languages: { code: LanguageCode; recognition: boolean; pronunciationAssessment: boolean; cloudTts: boolean }[];
  provider: string | null;
}
export interface SpeechAssessmentDto {
  provider: string; transcript: string; recognized: boolean;
  pronunciation: { accuracy: number; fluency: number; completeness: number; overall: number } | null; // null when not supported
  words: { word: string; accuracy: number | null; error: string | null }[];
  disclaimer: string | null;
}
export interface TtsRequest { text: string; lang: LanguageCode; voice?: string | null; rate?: number }
export interface TtsResponse { url: string; synthetic: true; voice: string; cached: boolean }

// ============================================================ Practice, mistakes, recommendations

export interface PracticeSummaryDto {
  skills: { skill: Skill; mastery: number; available: number; weak: boolean }[];
  mistakes: number; dueReviews: number;
}
export interface PracticeSessionDto { sessionId: string; skill: Skill | 'mistakes' | 'mixed'; exercises: ExerciseDto[] }
export interface MistakeDto { id: string; exerciseId: string; lessonId: string | null; prompt: string; yourAnswer: string; correctAnswer: string | null; skill: Skill; occurredAt: string; count: number; resolved: boolean }
export interface RecommendationDto {
  kind: 'continue_lesson' | 'review' | 'mistakes' | 'weak_skill' | 'reading' | 'listening' | 'speaking' | 'writing' | 'ai_tutor' | 'chapter_test';
  title: string; subtitle: string; estimatedMinutes: number; targetId: string | null; priority: number;
}

// ============================================================ Statistics & gamification

export interface StreakDto { current: number; longest: number; todayCompleted: boolean; lastActivityDate: string | null; freezesAvailable: number }
export interface DailyGoalDto { targetMinutes: number; minutesToday: number; xpToday: number; completed: boolean }
export interface GamificationSummaryDto {
  xpTotal: number; userLevel: number; levelXp: number; nextLevelXp: number;
  streak: StreakDto; dailyGoal: DailyGoalDto; weeklyXp: number; weeklyGoalXp: number;
}
export interface AchievementDto {
  key: string; title: string; description: string; icon: string; category: string;
  unlocked: boolean; unlockedAt: string | null; progress: number; target: number;
}
export interface QuestDto { id: string; key: string; title: string; period: 'daily' | 'weekly'; progress: number; target: number; xpReward: number; completed: boolean; expiresAt: string }
export interface LeaderboardEntryDto { rank: number; userId: string; displayName: string; xp: number; isMe: boolean }
export interface LeaderboardDto { period: 'weekly'; startsAt: string; endsAt: string; entries: LeaderboardEntryDto[]; me: LeaderboardEntryDto | null; optedIn: boolean }

export interface StatisticsDto {
  courseId: string | null; range: 'week' | 'month' | 'year' | 'all';
  totals: {
    minutes: number; lessonsCompleted: number; chaptersCompleted: number; levelsCompleted: number;
    wordsLearned: number; wordsMastered: number; exercises: number; accuracy: number; xp: number;
  };
  daily: { date: string; minutes: number; xp: number; lessons: number }[];
  skills: { skill: Skill; accuracy: number; mastery: number; exercises: number }[];
  streak: StreakDto;
  commonMistakes: { prompt: string; correctAnswer: string | null; count: number }[];
  summary: { periodXp: number; previousPeriodXp: number; periodMinutes: number; previousPeriodMinutes: number };
}

// ============================================================ AI tutor

export type AiMode = 'chat' | 'roleplay' | 'grammar' | 'writing' | 'voice';
export interface AiStatusDto { enabled: boolean; provider: string | null; dailyLimit: number; usedToday: number; premium: boolean; voiceEnabled: boolean }
export interface RoleplayScenarioDto { id: string; key: string; title: string; description: string; minLevel: CefrLevel; icon: string; aiRole: string; learnerRole: string; goals: string[] }
export interface AiConversationSummaryDto { id: string; courseId: string; mode: AiMode; title: string; scenarioId: string | null; createdAt: string; updatedAt: string; messageCount: number; finished: boolean }
export interface AiMessageDto {
  id: string; role: 'user' | 'assistant'; content: string; createdAt: string;
  translation: string | null;
  corrections: { original: string; corrected: string; explanation: string }[];
  suggestions: string[];
}
export interface AiConversationDto extends AiConversationSummaryDto { messages: AiMessageDto[] }
export interface CreateConversationRequest { courseId: string; mode: AiMode; scenarioId?: string | null; topic?: string | null }
export interface SendMessageRequest { content: string; idempotencyKey?: string }
export interface SendMessageResponse { userMessage: AiMessageDto; assistantMessage: AiMessageDto; usage: { usedToday: number; dailyLimit: number } }
export interface ConversationResultDto { summary: string; strengths: string[]; improvements: string[]; newVocabulary: { t: string; translation: string }[]; xpEarned: number }

// ============================================================ Subscriptions

export interface SubscriptionPlanDto {
  id: string; key: 'premium_monthly' | 'premium_annual'; title: string; description: string;
  period: 'month' | 'year'; priceDisplay: string | null; trialDays: number; features: string[];
  storeProductIds: { ios: string | null; android: string | null };
}
export interface SubscriptionStatusDto {
  mode: 'live' | 'sandbox' | 'disabled'; entitlements: EntitlementDto[];
  subscription: { planKey: string; status: 'active' | 'trial' | 'grace' | 'cancelled' | 'expired'; renewsAt: string | null; expiresAt: string | null; store: string | null } | null;
  managementUrl: string | null;
}
export interface SandboxPurchaseRequest { planKey: 'premium_monthly' | 'premium_annual' }

// ============================================================ Offline sync & content packages

export type SyncOperationType = 'lesson_attempt' | 'review_answers' | 'bookmark' | 'library_progress' | 'settings' | 'favorite';
export interface SyncOperation { id: string; type: SyncOperationType; occurredAt: string; payload: unknown }
export interface SyncRequest { deviceId: string; operations: SyncOperation[] }
export interface SyncResponse { serverTime: string; results: { id: string; status: 'applied' | 'duplicate' | 'rejected'; error?: string; result?: unknown }[] }
export interface ContentManifestDto { courseId: string; contentVersion: string; chapters: { chapterId: string; level: CefrLevel; version: string; lessons: number; sizeBytes: number }[] }
export interface ChapterPackageDto { courseId: string; chapterId: string; version: string; lessons: LessonDto[]; audio: string[] }

// ============================================================ Notifications, feedback, legal

export interface RegisterDeviceRequest { token: string; platform: 'ios' | 'android' | 'web'; timeZone: string; appVersion?: string }
export interface FeedbackRequest { type: 'bug' | 'content' | 'idea' | 'other'; message: string; context?: Record<string, string> }
export interface SupportRequestDto { subject: string; message: string; email?: string | null }
export interface LegalDocumentDto { key: 'privacy' | 'terms'; language: LanguageCode; version: string; markdown: string; draft: boolean; updatedAt: string }

// ============================================================ Admin

export interface AdminDashboardDto {
  users: { total: number; activeToday: number; active7d: number; newToday: number; new7d: number; guests: number };
  enrollments: number; lessonsCompleted7d: number;
  content: { languages: number; chapters: number; lessons: number; lessonsAvailable: number; vocabulary: number; grammar: number; exercises: number; readings: number; dialogues: number; byStatus: Record<ContentStatus, number> };
  subscriptions: { active: number; trial: number; sandbox: number };
  ai: { messagesToday: number; tokensToday: number; costTodayUsd: number };
  health: { database: 'healthy' | 'unhealthy'; ai: 'configured' | 'not_configured'; speech: 'configured' | 'not_configured'; email: 'configured' | 'not_configured' };
}
export interface AdminUserDto {
  id: string; email: string | null; displayName: string; isGuest: boolean; emailVerified: boolean; roles: Role[];
  createdAt: string; lastActiveAt: string | null; suspended: boolean; premium: boolean; enrollments: number; xp: number;
}
export interface AdminLessonListItemDto {
  id: string; courseTarget: LanguageCode; level: CefrLevel; chapterId: string; unitId: string; order: number; kind: LessonKind;
  title: string; status: ContentStatus; version: number; exerciseCount: number; vocabularyCount: number; updatedAt: string; authored: boolean;
}
/** Raw multilingual content documents are edited in admin as JSON validated against the content schema. */
export interface AdminContentDocumentDto<T = unknown> { id: string; entityType: 'lesson' | 'grammar' | 'reading' | 'dialogue' | 'chapter' | 'scenario'; status: ContentStatus; version: number; document: T; updatedAt: string; updatedBy: string | null; rowVersion: string }
export interface AdminContentHistoryDto { version: number; status: ContentStatus; changedAt: string; changedBy: string | null; note: string | null }
export interface AdminReviewRequest { status: ContentStatus; note?: string }
export interface ContentImportJobDto { id: string; startedAt: string; finishedAt: string | null; status: 'running' | 'succeeded' | 'failed'; source: string; summary: Record<string, number>; errors: string[]; triggeredBy: string | null }
export interface FeatureFlagDto { key: string; enabled: boolean; description: string | null; updatedAt: string }
export interface AppSettingDto { key: string; value: string; description: string | null; isSecret: false; updatedAt: string }
export interface AuditLogDto { id: string; at: string; userId: string | null; userEmail: string | null; action: string; entityType: string | null; entityId: string | null; details: string | null; ip: string | null }
export interface MissingTranslationDto { entityType: string; entityId: string; field: string; missing: LanguageCode[] }
export interface AdminFeedbackDto { id: string; userId: string | null; type: string; message: string; createdAt: string; status: 'new' | 'triaged' | 'closed' }
export interface AdminSupportDto { id: string; userId: string | null; email: string | null; subject: string; message: string; createdAt: string; status: 'open' | 'answered' | 'closed' }
export interface AdminAiUsageDto { date: string; messages: number; inputTokens: number; outputTokens: number; costUsd: number; users: number }
export interface DuplicateDto { entityType: string; language: LanguageCode; text: string; ids: string[] }
export interface AdminVocabularyDto { id: string; language: LanguageCode; text: string; pos: string; level: CefrLevel; topic: string | null; lessonId: string | null; status: ContentStatus; translations: number }
export interface CoverageLevelDto { level: CefrLevel; chapters: number; lessonsPlanned: number; lessonsAuthored: number; exercises: number; vocabulary: number; grammar: number; readings: number; dialogues: number; lessonsByStatus: Record<string, number> }
export interface CoverageLanguageDto { language: LanguageCode; levels: CoverageLevelDto[]; missingTranslations: number }
export interface SystemDiagnosticsDto {
  environment: string; version: string; framework: string; serverTime: string; databaseReachable: boolean; pendingMigrations: string[];
  providers: Record<string, string>; contentVersions: Record<string, string>; importedContentVersions: Record<string, string>;
}
export interface BulkStatusRequest { ids: string[]; entityType: AdminContentDocumentDto['entityType']; status: ContentStatus }
export interface SaveContentDocumentRequest<T = unknown> { document: T; rowVersion?: string | null; note?: string | null }

/** GET /auth/providers: sign-in options this server has configured. */
export interface AuthProvidersDto {
  password: boolean;
  guest: boolean;
  google: boolean;
  apple: boolean;
  /** false: verification/reset emails are not sent (development logs them). */
  emailDelivery: boolean;
}
