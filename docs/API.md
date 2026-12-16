# API v1 — endpoint map

Base: `{API_BASE_URL}/api/v1`. Types: [packages/shared-types/src/api.ts](../packages/shared-types/src/api.ts).
OpenAPI document at runtime: `/openapi/v1.json`, UI at `/scalar` (Development and when `Api:ExposeDocs=true`).
Auth column: `-` anonymous, `U` any signed-in user (guest included), `R` registered (non-guest), `A:{roles}` admin roles.

## Conventions
- Errors are RFC 7807 Problem Details (`application/problem+json`) with a stable `code` extension and optional `errors` map.
- Web clients send `X-Client: web`: the refresh token is then set as an httpOnly, Secure, SameSite=Strict cookie scoped to `/api/v1/auth` and omitted from the body. Native clients receive it in the body and store it in SecureStore.
- Rate limits (configurable under `RateLimits`): 300 requests/min per user or IP, 10/min per IP for auth endpoints, 20/min per user for AI and speech. Exceeding returns 429 `rate_limited`.
- Pagination: `page` (1-based) and `pageSize` (max 100; admin 200) → `Paged<T>`.
- Course ids are `{target}-{instruction}`, e.g. `de-en` = German explained in English.

## Health
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/api/health` (no version prefix), `/api/health/live`, `/api/health/ready` | - | health JSON |

## Auth — `/auth`
| Method | Path | Auth | Body → Response |
|---|---|---|---|
| POST | `/auth/register` | - | RegisterRequest → AuthResponse (201) |
| POST | `/auth/login` | - | LoginRequest → AuthResponse |
| POST | `/auth/guest` | - | GuestRequest → AuthResponse |
| POST | `/auth/upgrade-guest` | U (guest) | UpgradeGuestRequest → AuthResponse |
| POST | `/auth/external` | - | ExternalLoginRequest → AuthResponse (503 `provider_not_configured` if not set up) |
| POST | `/auth/refresh` | - | RefreshRequest (or cookie) → AuthResponse |
| POST | `/auth/logout` | - | RefreshRequest → 204 |
| POST | `/auth/verify-email` | - | VerifyEmailRequest → 204 |
| POST | `/auth/resend-verification` | R | → 204 |
| POST | `/auth/forgot-password` | - | ForgotPasswordRequest → 204 (always) |
| POST | `/auth/reset-password` | - | ResetPasswordRequest → 204 |
| POST | `/auth/change-password` | R | ChangePasswordRequest → 204 |
| GET | `/auth/providers` | – | AuthProvidersDto (which sign-in options are configured) |
| GET | `/auth/sessions` | U | SessionDto[] |
| DELETE | `/auth/sessions` | U | 204 (sign out everywhere) |
| DELETE | `/auth/sessions/{id}` | U | 204 |

## Me — `/me`
| Method | Path | Auth | Body → Response |
|---|---|---|---|
| GET | `/me` | U | MeDto |
| PUT | `/me/profile` | U | UpdateProfileRequest → MeDto |
| PATCH | `/me/settings` | U | UpdateSettingsRequest → UserSettingsDto |
| POST | `/me/onboarding` | U | OnboardingRequest → MeDto |
| GET | `/me/consents` · POST `/me/consents` | U | ConsentDto[] · ConsentDto → ConsentDto[] |
| GET | `/me/export` | U | JSON download of all personal data |
| DELETE | `/me` | U | DeleteAccountRequest → 204 |

## Languages & courses
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/languages?ui={lang}` | - | LanguageDto[] |
| GET | `/courses?ui={lang}` | - (U adds isEnrolled) | CourseDto[] |
| POST | `/courses/{courseId}/enroll` | U | EnrollRequest → EnrollmentDto |
| PUT | `/enrollments/{id}/activate` | U | EnrollmentDto |
| PUT | `/enrollments/{id}/level` | U | EnrollRequest → EnrollmentDto |
| DELETE | `/enrollments/{id}` | U | 204 (progress kept unless `?purge=true`) |
| GET | `/courses/{courseId}/overview` | U | CourseOverviewDto |
| GET | `/courses/{courseId}/levels/{level}` | U | LevelDetailDto |

## Lessons & exercises
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/lessons/{lessonId}?courseId=` | U | LessonDto |
| POST | `/lessons/{lessonId}/attempts` | U | LessonAttemptRequest → LessonResultDto (idempotent by attemptId) |
| PUT/DELETE | `/lessons/{lessonId}/bookmark?courseId=` | U | 204 |
| POST | `/exercises/{exerciseId}/evaluate?courseId=` | U | ExerciseResponse → EvaluationResult |
| POST | `/practice/attempts` | U | LessonAttemptRequest (practice session, no lesson) → LessonResultDto (idempotent by attemptId) |

## Assessments
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/assessments/placement/{courseId}` | U | AssessmentDto |
| GET | `/assessments/chapter/{chapterId}?courseId=` | U | AssessmentDto |
| GET | `/assessments/level/{level}?courseId=` | U | AssessmentDto |
| POST | `/assessments/{assessmentId}/attempts` | U | LessonAttemptRequest → AssessmentResultDto |
| GET | `/certificates` · `/certificates/{id}` | U | CertificateDto[] · CertificateDto |

## Vocabulary, dictionary, collections
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/vocabulary?lang=&instruction=&level=&topic=&q=&favorites=&collectionId=&page=&pageSize=` | U | Paged<VocabularySummaryDto> |
| GET | `/vocabulary/topics?lang=` | U | string[] |
| GET | `/vocabulary/{id}?instruction=` | U | VocabularyDetailDto |
| PUT/DELETE | `/vocabulary/{id}/favorite` | U | 204 |
| GET | `/dictionary?from=&to=&q=` | - | DictionaryEntryDto[] |
| GET/POST | `/collections` | U | CollectionDto[] / CreateCollectionRequest → CollectionDto |
| PUT/DELETE | `/collections/{id}` | U | CollectionDto / 204 |
| PUT/DELETE | `/collections/{id}/items/{vocabularyId}` | U | 204 |

## Reviews (spaced repetition, FSRS)
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/reviews/summary?courseId=` | U | ReviewSummaryDto |
| GET | `/reviews/session?courseId=&mode=&chapterId=&collectionId=&limit=` | U | ReviewSessionDto |
| POST | `/reviews/answers` | U | ReviewAnswersRequest → ReviewAnswersResultDto |

## Grammar, reading, listening
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/grammar?courseId=&level=&q=` | U | GrammarTopicSummaryDto[] |
| GET | `/grammar/{id}?courseId=` | U | GrammarTopicDto |
| GET | `/library?courseId=&kind=reading|listening&level=&genre=&page=` | U | Paged<LibraryItemSummaryDto> |
| GET | `/reading/{id}?courseId=` | U | ReadingDto |
| GET | `/listening/{id}?courseId=` | U | ListeningDto |
| POST | `/library/{id}/progress` | U | LibraryProgressRequest → 204 |

## Writing, speaking, audio
| Method | Path | Auth | Response |
|---|---|---|---|
| POST | `/writing/evaluate` | U | WritingEvaluationRequest → WritingFeedbackDto (503 `ai_unavailable`) |
| GET | `/speech/capabilities` | - | SpeechCapabilitiesDto |
| POST | `/speech/assess` (multipart: audio, referenceText, lang) | U | SpeechAssessmentDto (503 `speech_unavailable`) |
| POST | `/tts` | U | TtsRequest → TtsResponse (503 `tts_unavailable` → use device TTS) |
| GET | `/media/{key}` (no version prefix; absolute URL returned in TtsResponse.url) | - | cached synthesized audio (content-addressed, immutable) |

## Practice, mistakes, recommendations, statistics
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/practice/summary?courseId=` | U | PracticeSummaryDto |
| GET | `/practice/session?courseId=&skill=&limit=` | U | PracticeSessionDto |
| GET | `/mistakes?courseId=&page=` | U | Paged<MistakeDto> |
| POST | `/mistakes/{id}/resolve` | U | 204 |
| GET | `/recommendations?courseId=` | U | RecommendationDto[] |
| GET | `/statistics?courseId=&range=` | U | StatisticsDto |

## Gamification
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/gamification/summary` | U | GamificationSummaryDto |
| GET | `/achievements?ui=` | U | AchievementDto[] |
| GET | `/quests?ui=` | U | QuestDto[] |
| GET | `/leaderboards/weekly` | U | LeaderboardDto |

## AI tutor
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/ai/status` | U | AiStatusDto |
| GET | `/ai/scenarios?courseId=` | U | RoleplayScenarioDto[] |
| GET/POST | `/ai/conversations` | U | AiConversationSummaryDto[] / CreateConversationRequest → AiConversationDto |
| GET/DELETE | `/ai/conversations/{id}` | U | AiConversationDto / 204 |
| DELETE | `/ai/conversations` | U | 204 (delete all history) |
| POST | `/ai/conversations/{id}/messages` | U | SendMessageRequest → SendMessageResponse (503 `ai_unavailable`, 429 `ai_limit_reached`) |
| POST | `/ai/conversations/{id}/finish` | U | ConversationResultDto |

## Subscriptions
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/subscriptions/plans?ui=` | - | SubscriptionPlanDto[] |
| GET | `/subscriptions/me` | U | SubscriptionStatusDto |
| POST | `/subscriptions/sync` | U | → SubscriptionStatusDto (server re-validates with RevenueCat) |
| POST | `/subscriptions/sandbox/purchase` · `/sandbox/cancel` | U | SandboxPurchaseRequest → SubscriptionStatusDto (only when Billing:Mode=Sandbox) |
| POST | `/webhooks/revenuecat` | shared secret | 200 |

## Offline & sync
| Method | Path | Auth | Response |
|---|---|---|---|
| GET | `/content/manifest?courseId=` | U | ContentManifestDto |
| GET | `/content/chapters/{chapterId}?courseId=` | U (premium for >1 chapter offline when monetization on) | ChapterPackageDto |
| POST | `/sync` | U | SyncRequest → SyncResponse |

## Notifications, feedback, legal
| Method | Path | Auth | Response |
|---|---|---|---|
| POST | `/devices` · DELETE `/devices/{token}` | U | RegisterDeviceRequest → 204 |
| POST | `/feedback` | - / U | FeedbackRequest → 204 |
| POST | `/support` | - / U | SupportRequestDto → 204 |
| GET | `/legal/{privacy|terms}?lang=` | - | LegalDocumentDto |

## Admin — `/admin` (roles in brackets)
| Method | Path | Roles |
|---|---|---|
| GET | `/admin/dashboard` | all staff roles |
| GET | `/admin/users?q=&role=&page=` · GET `/admin/users/{id}` | Administrator+ |
| PUT | `/admin/users/{id}/roles` (Role[]) | SuperAdministrator (Administrator may grant non-admin roles) |
| POST | `/admin/users/{id}/suspend` · `/unsuspend` | Administrator+ |
| POST | `/admin/users/{id}/entitlements` ({ key, expiresAt }) | Administrator+ (promotional) |
| GET | `/admin/content/lessons?lang=&level=&status=&q=&page=` | ContentCreator, Translator, Reviewer, Admin+ |
| GET/PUT | `/admin/content/{entityType}/{id}` (AdminContentDocumentDto) | ContentCreator, Translator (PUT), Reviewer, Admin+ |
| POST | `/admin/content/{entityType}` (create) · DELETE `/admin/content/{entityType}/{id}` | ContentCreator, Admin+ |
| GET | `/admin/content/{entityType}/{id}/history` | staff |
| POST | `/admin/content/{entityType}/{id}/review` (AdminReviewRequest) | Reviewer (reviewed/approved), Admin+ (published) |
| POST | `/admin/content/bulk-status` ({ ids, entityType, status }) | Reviewer, Admin+ |
| GET | `/admin/content/vocabulary?lang=&q=&level=&page=` · GET/PUT `/admin/content/vocabulary/{id}` | staff |
| GET | `/admin/content/missing-translations?lang=` | staff |
| GET | `/admin/content/duplicates?lang=` | staff |
| GET | `/admin/content/export?lang=` | Admin+ (zip of source JSON) |
| POST | `/admin/content/import` (multipart zip or server `content/dist`) · GET `/admin/content/import-jobs` | Admin+ |
| GET | `/admin/content/coverage` | staff |
| GET/PUT | `/admin/feature-flags[/{key}]` | Admin+ |
| GET/PUT | `/admin/settings[/{key}]` | Admin+ |
| GET | `/admin/audit-logs?page=&userId=&action=` | Admin+ |
| GET/PUT | `/admin/feedback[/{id}]`, `/admin/support[/{id}]` | Admin+ |
| GET | `/admin/ai/usage?days=` | Admin+ |
| GET | `/admin/system` (diagnostics) | Admin+ |
