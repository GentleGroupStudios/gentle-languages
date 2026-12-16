import type {
  AchievementDto, AiConversationDto, AiConversationSummaryDto, AiStatusDto, AssessmentDto, AssessmentResultDto,
  AuthResponse, CefrLevel, ChangePasswordRequest, ChapterPackageDto, CollectionDto, ConsentDto, ContentManifestDto,
  ConversationResultDto, CourseDto, CourseOverviewDto, CreateConversationRequest, CreateCollectionRequest,
  DeleteAccountRequest, DictionaryEntryDto, EnrollmentDto, EvaluationResult, ExerciseResponse, ExternalLoginRequest, AuthProvidersDto,
  FeedbackRequest, ForgotPasswordRequest, GamificationSummaryDto, GrammarTopicDto, GrammarTopicSummaryDto,
  GuestRequest, LanguageCode, LanguageDto, LeaderboardDto, LegalDocumentDto, LessonAttemptRequest, LessonDto,
  LessonResultDto, LevelDetailDto, LibraryItemSummaryDto, LibraryProgressRequest, ListeningDto, LoginRequest, MeDto,
  MistakeDto, OnboardingRequest, Paged, PracticeSessionDto, PracticeSummaryDto, QuestDto, ReadingDto,
  RecommendationDto, RegisterDeviceRequest, RegisterRequest, ResetPasswordRequest, ReviewAnswersRequest,
  ReviewAnswersResultDto, ReviewMode, ReviewSessionDto, ReviewSummaryDto, RoleplayScenarioDto, SandboxPurchaseRequest,
  SendMessageRequest, SendMessageResponse, SessionDto, Skill, SpeechAssessmentDto, SpeechCapabilitiesDto,
  StatisticsDto, SubscriptionPlanDto, SubscriptionStatusDto, SupportRequestDto, SyncRequest, SyncResponse,
  TtsRequest, TtsResponse, UpdateProfileRequest, UpdateSettingsRequest, UpgradeGuestRequest, UserSettingsDto,
  VerifyEmailRequest, VocabularyDetailDto, VocabularySummaryDto, WritingEvaluationRequest, WritingFeedbackDto,
} from '@gentle/shared';

import type { ApiClient } from './client';

type S = AbortSignal | undefined;
const enc = encodeURIComponent;

/** Typed endpoint map — one function per route in docs/API.md (learner-facing subset). */
export function createEndpoints(c: ApiClient) {
  const withSession = async (p: Promise<AuthResponse>) => {
    const auth = await p;
    await c.setSession(auth, 'signed_in');
    return auth;
  };

  return {
    auth: {
      register: (b: RegisterRequest) => withSession(c.post<AuthResponse>('/auth/register', b, { auth: false })),
      login: (b: LoginRequest) => withSession(c.post<AuthResponse>('/auth/login', b, { auth: false })),
      guest: (b: GuestRequest) => withSession(c.post<AuthResponse>('/auth/guest', b, { auth: false })),
      upgradeGuest: (b: UpgradeGuestRequest) => withSession(c.post<AuthResponse>('/auth/upgrade-guest', b)),
      external: (b: ExternalLoginRequest) => withSession(c.post<AuthResponse>('/auth/external', b, { auth: false })),
      logout: async () => {
        try {
          const refreshToken = await c.currentRefreshToken();
          await c.post<void>('/auth/logout', { refreshToken }, { auth: false, timeoutMs: 8000 });
        } catch {
          // signing out locally must always succeed, even offline
        } finally {
          await c.clearSession('signed_out');
        }
      },
      verifyEmail: (b: VerifyEmailRequest) => c.post<void>('/auth/verify-email', b, { auth: false }),
      resendVerification: () => c.post<void>('/auth/resend-verification'),
      forgotPassword: (b: ForgotPasswordRequest) => c.post<void>('/auth/forgot-password', b, { auth: false }),
      resetPassword: (b: ResetPasswordRequest) => c.post<void>('/auth/reset-password', b, { auth: false }),
      changePassword: (b: ChangePasswordRequest) => c.post<void>('/auth/change-password', b),
      providers: (signal?: S) => c.get<AuthProvidersDto>('/auth/providers', { signal, auth: false }),
      sessions: (signal?: S) => c.get<SessionDto[]>('/auth/sessions', { signal }),
      revokeSession: (id: string) => c.delete<void>(`/auth/sessions/${enc(id)}`),
    },
    me: {
      get: (signal?: S) => c.get<MeDto>('/me', { signal }),
      updateProfile: (b: UpdateProfileRequest) => c.put<MeDto>('/me/profile', b),
      updateSettings: (b: UpdateSettingsRequest) => c.patch<UserSettingsDto>('/me/settings', b),
      onboarding: (b: OnboardingRequest) => c.post<MeDto>('/me/onboarding', b),
      consents: (signal?: S) => c.get<ConsentDto[]>('/me/consents', { signal }),
      setConsent: (b: ConsentDto) => c.post<ConsentDto[]>('/me/consents', b),
      exportData: () => c.get<string>('/me/export', { responseType: 'text', timeoutMs: 60000 }),
      deleteAccount: (b: DeleteAccountRequest) => c.delete<void>('/me', { body: b }),
    },
    languages: (ui: LanguageCode, signal?: S) => c.get<LanguageDto[]>('/languages', { query: { ui }, signal, auth: false }),
    courses: {
      list: (ui: LanguageCode, signal?: S) => c.get<CourseDto[]>('/courses', { query: { ui }, signal }),
      enroll: (courseId: string, startLevel: CefrLevel) => c.post<EnrollmentDto>(`/courses/${enc(courseId)}/enroll`, { startLevel }),
      activate: (enrollmentId: string) => c.put<EnrollmentDto>(`/enrollments/${enc(enrollmentId)}/activate`),
      setLevel: (enrollmentId: string, startLevel: CefrLevel) => c.put<EnrollmentDto>(`/enrollments/${enc(enrollmentId)}/level`, { startLevel }),
      unenroll: (enrollmentId: string, purge = false) => c.delete<void>(`/enrollments/${enc(enrollmentId)}`, { query: { purge: purge || undefined } }),
      overview: (courseId: string, signal?: S) => c.get<CourseOverviewDto>(`/courses/${enc(courseId)}/overview`, { signal }),
      level: (courseId: string, level: CefrLevel, signal?: S) => c.get<LevelDetailDto>(`/courses/${enc(courseId)}/levels/${level}`, { signal }),
    },
    lessons: {
      get: (lessonId: string, courseId: string, signal?: S) => c.get<LessonDto>(`/lessons/${enc(lessonId)}`, { query: { courseId }, signal }),
      submit: (lessonId: string, b: LessonAttemptRequest) => c.post<LessonResultDto>(`/lessons/${enc(lessonId)}/attempts`, b),
      bookmark: (lessonId: string, courseId: string, on: boolean) =>
        c.request<void>(on ? 'PUT' : 'DELETE', `/lessons/${enc(lessonId)}/bookmark`, { query: { courseId } }),
      evaluate: (exerciseId: string, courseId: string, r: ExerciseResponse) =>
        c.post<EvaluationResult>(`/exercises/${enc(exerciseId)}/evaluate`, r, { query: { courseId } }),
    },
    assessments: {
      placement: (courseId: string, signal?: S) => c.get<AssessmentDto>(`/assessments/placement/${enc(courseId)}`, { signal }),
      chapter: (chapterId: string, courseId: string, signal?: S) => c.get<AssessmentDto>(`/assessments/chapter/${enc(chapterId)}`, { query: { courseId }, signal }),
      level: (level: CefrLevel, courseId: string, signal?: S) => c.get<AssessmentDto>(`/assessments/level/${level}`, { query: { courseId }, signal }),
      submit: (assessmentId: string, b: LessonAttemptRequest) => c.post<AssessmentResultDto>(`/assessments/${enc(assessmentId)}/attempts`, b),
    },
    vocabulary: {
      list: (q: { lang: LanguageCode; instruction: LanguageCode; level?: CefrLevel; topic?: string; q?: string; favorites?: boolean; collectionId?: string; page?: number; pageSize?: number }, signal?: S) =>
        c.get<Paged<VocabularySummaryDto>>('/vocabulary', { query: q, signal }),
      topics: (lang: LanguageCode, signal?: S) => c.get<string[]>('/vocabulary/topics', { query: { lang }, signal }),
      get: (id: string, instruction: LanguageCode, signal?: S) => c.get<VocabularyDetailDto>(`/vocabulary/${enc(id)}`, { query: { instruction }, signal }),
      favorite: (id: string, on: boolean) => c.request<void>(on ? 'PUT' : 'DELETE', `/vocabulary/${enc(id)}/favorite`),
    },
    dictionary: (from: LanguageCode, to: LanguageCode, q: string, signal?: S) =>
      c.get<DictionaryEntryDto[]>('/dictionary', { query: { from, to, q }, signal, auth: false }),
    collections: {
      list: (signal?: S) => c.get<CollectionDto[]>('/collections', { signal }),
      create: (b: CreateCollectionRequest) => c.post<CollectionDto>('/collections', b),
      addItem: (id: string, vocabularyId: string) => c.put<void>(`/collections/${enc(id)}/items/${enc(vocabularyId)}`),
      removeItem: (id: string, vocabularyId: string) => c.delete<void>(`/collections/${enc(id)}/items/${enc(vocabularyId)}`),
      remove: (id: string) => c.delete<void>(`/collections/${enc(id)}`),
    },
    reviews: {
      summary: (courseId: string, signal?: S) => c.get<ReviewSummaryDto>('/reviews/summary', { query: { courseId }, signal }),
      session: (q: { courseId: string; mode: ReviewMode; chapterId?: string; collectionId?: string; limit?: number }, signal?: S) =>
        c.get<ReviewSessionDto>('/reviews/session', { query: q, signal }),
      answers: (b: ReviewAnswersRequest) => c.post<ReviewAnswersResultDto>('/reviews/answers', b),
    },
    grammar: {
      list: (courseId: string, q?: { level?: CefrLevel; q?: string }, signal?: S) => c.get<GrammarTopicSummaryDto[]>('/grammar', { query: { courseId, ...q }, signal }),
      get: (id: string, courseId: string, signal?: S) => c.get<GrammarTopicDto>(`/grammar/${enc(id)}`, { query: { courseId }, signal }),
    },
    library: {
      list: (q: { courseId: string; kind: 'reading' | 'listening'; level?: CefrLevel; genre?: string; page?: number }, signal?: S) =>
        c.get<Paged<LibraryItemSummaryDto>>('/library', { query: q, signal }),
      reading: (id: string, courseId: string, signal?: S) => c.get<ReadingDto>(`/reading/${enc(id)}`, { query: { courseId }, signal }),
      listening: (id: string, courseId: string, signal?: S) => c.get<ListeningDto>(`/listening/${enc(id)}`, { query: { courseId }, signal }),
      progress: (id: string, b: LibraryProgressRequest) => c.post<void>(`/library/${enc(id)}/progress`, b),
    },
    writing: {
      evaluate: (b: WritingEvaluationRequest) => c.post<WritingFeedbackDto>('/writing/evaluate', b, { timeoutMs: 60000 }),
    },
    speech: {
      capabilities: (signal?: S) => c.get<SpeechCapabilitiesDto>('/speech/capabilities', { signal, auth: false }),
      assess: (form: FormData) => c.request<SpeechAssessmentDto>('POST', '/speech/assess', { form, timeoutMs: 60000 }),
      tts: (b: TtsRequest, signal?: S) => c.post<TtsResponse>('/tts', b, { signal }),
    },
    practice: {
      summary: (courseId: string, signal?: S) => c.get<PracticeSummaryDto>('/practice/summary', { query: { courseId }, signal }),
      session: (courseId: string, skill: Skill | 'mistakes' | 'mixed', limit?: number, signal?: S) =>
        c.get<PracticeSessionDto>('/practice/session', { query: { courseId, skill, limit }, signal }),
      submit: (b: LessonAttemptRequest) => c.post<LessonResultDto>('/practice/attempts', b),
      mistakes: (courseId: string, page = 1, signal?: S) => c.get<Paged<MistakeDto>>('/mistakes', { query: { courseId, page }, signal }),
      resolveMistake: (id: string) => c.post<void>(`/mistakes/${enc(id)}/resolve`),
      recommendations: (courseId: string, signal?: S) => c.get<RecommendationDto[]>('/recommendations', { query: { courseId }, signal }),
      statistics: (courseId: string | undefined, range: StatisticsDto['range'], signal?: S) =>
        c.get<StatisticsDto>('/statistics', { query: { courseId, range }, signal }),
    },
    gamification: {
      summary: (signal?: S) => c.get<GamificationSummaryDto>('/gamification/summary', { signal }),
      achievements: (ui: LanguageCode, signal?: S) => c.get<AchievementDto[]>('/achievements', { query: { ui }, signal }),
      quests: (ui: LanguageCode, signal?: S) => c.get<QuestDto[]>('/quests', { query: { ui }, signal }),
      leaderboard: (signal?: S) => c.get<LeaderboardDto>('/leaderboards/weekly', { signal }),
    },
    ai: {
      status: (signal?: S) => c.get<AiStatusDto>('/ai/status', { signal }),
      scenarios: (courseId: string, signal?: S) => c.get<RoleplayScenarioDto[]>('/ai/scenarios', { query: { courseId }, signal }),
      conversations: (signal?: S) => c.get<AiConversationSummaryDto[]>('/ai/conversations', { signal }),
      create: (b: CreateConversationRequest) => c.post<AiConversationDto>('/ai/conversations', b),
      get: (id: string, signal?: S) => c.get<AiConversationDto>(`/ai/conversations/${enc(id)}`, { signal }),
      remove: (id: string) => c.delete<void>(`/ai/conversations/${enc(id)}`),
      removeAll: () => c.delete<void>('/ai/conversations'),
      send: (id: string, b: SendMessageRequest) => c.post<SendMessageResponse>(`/ai/conversations/${enc(id)}/messages`, b, { timeoutMs: 60000 }),
      finish: (id: string) => c.post<ConversationResultDto>(`/ai/conversations/${enc(id)}/finish`, undefined, { timeoutMs: 60000 }),
    },
    subscriptions: {
      plans: (ui: LanguageCode, signal?: S) => c.get<SubscriptionPlanDto[]>('/subscriptions/plans', { query: { ui }, signal, auth: false }),
      me: (signal?: S) => c.get<SubscriptionStatusDto>('/subscriptions/me', { signal }),
      sync: () => c.post<SubscriptionStatusDto>('/subscriptions/sync'),
      sandboxPurchase: (b: SandboxPurchaseRequest) => c.post<SubscriptionStatusDto>('/subscriptions/sandbox/purchase', b),
      sandboxCancel: () => c.post<SubscriptionStatusDto>('/subscriptions/sandbox/cancel'),
    },
    content: {
      manifest: (courseId: string, signal?: S) => c.get<ContentManifestDto>('/content/manifest', { query: { courseId }, signal }),
      chapter: (chapterId: string, courseId: string, signal?: S) =>
        c.get<ChapterPackageDto>(`/content/chapters/${enc(chapterId)}`, { query: { courseId }, signal, timeoutMs: 120000 }),
    },
    sync: (b: SyncRequest) => c.post<SyncResponse>('/sync', b),
    devices: {
      register: (b: RegisterDeviceRequest) => c.post<void>('/devices', b),
      unregister: (token: string) => c.delete<void>(`/devices/${enc(token)}`),
    },
    feedback: (b: FeedbackRequest) => c.post<void>('/feedback', b),
    support: (b: SupportRequestDto) => c.post<void>('/support', b),
    legal: (doc: 'privacy' | 'terms', lang: LanguageCode, signal?: S) =>
      c.get<LegalDocumentDto>(`/legal/${doc}`, { query: { lang }, signal, auth: false }),
  };
}

export type Endpoints = ReturnType<typeof createEndpoints>;
