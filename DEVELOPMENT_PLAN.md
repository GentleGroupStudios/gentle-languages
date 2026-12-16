# Development plan

## Goals
A production-quality language-learning platform: Expo app (iOS, Android, web), ASP.NET Core API on the existing MonsterASP hosting and SQL Server database, a React admin panel, and an extensible content pipeline for en/de/tr/bs × A1–C1 in 12 directed course pairs.

## Key technical decisions
| Decision | Reason |
|---|---|
| .NET 10 (LTS), **self-contained** publish for win-x64 | The host's installed runtime is unknown. Self-contained removes the dependency, at the cost of a larger package (~150 MB). |
| Clean architecture with minimal APIs; services in Application, EF/providers in Infrastructure | Testable without HTTP; small number of projects. |
| Multilingual text as JSON maps (`{"en":…, "de":…}`) inside content documents | One lesson per target language serves 3 instruction languages without duplication; translations stay with the source and can be validated. |
| Content as version-controlled JSON + build step → packages imported by hash | Reviewable diffs, idempotent seeding, safe re-imports that keep newer admin edits. |
| Same answer evaluator in TS and C#, shared test vectors | Instant offline feedback with server-authoritative grading and no drift. |
| FSRS-5 for spaced repetition | Documented, adaptive, open algorithm. |
| Idempotency everywhere progress changes (attempt ids, XP source keys, sync operation ids) | Offline retries and double taps cannot duplicate XP or progress. |
| Web refresh token in an httpOnly SameSite=Strict cookie; web apps call the API same-origin via Vercel rewrite | No tokens in localStorage on the web. |
| Optional providers behind interfaces (AI, speech, TTS, billing, email, push), disabled implementations by default | The core app works without paid services; nothing is faked when a provider is missing. |
| AI default model `claude-opus-5-5` with server-side refusal fallback, per-user quotas and a global daily cost cap | Quality with cost protection. The model is configurable (`Ai:Model`). |
| Migrations applied by reviewed idempotent SQL script | The production DB is not reachable from development machines, and changes must be reviewed. |

## Phases and status
| Phase | Scope | Status |
|---|---|---|
| 1 Repository & infrastructure | Monorepo, .gitignore, env templates, secrets handling | Done |
| 2 Backend foundation | Entities (64 tables), Identity/JWT/refresh rotation, Problem Details, rate limiting, health, OpenAPI, logging | Done, tested |
| 3 Mobile foundation | Navigation, design system, i18n (4 languages), auth, onboarding | Done by the mobile workstream (see progress) |
| 4 Learning engine | Courses/levels/chapters/lessons, exercise engine, progress, assessments | Backend done and tested; app see progress |
| 5 Content infrastructure | Schema, validation, build, import, admin editors, versioning, review workflow, coverage report, AI drafting | Done |
| 6 Educational content | 4 × 1,410 lessons | **In progress — largest remaining work** (see CONTENT_COVERAGE.md) |
| 7 Advanced practice | SRS, collections, dictionary, mistakes, library, writing, speaking | Backend done |
| 8 AI | Tutor, roleplay (17 scenarios), writing feedback, speech | Backend done; needs provider keys to run |
| 9 Engagement & monetization | XP, streaks, achievements, quests, leaderboard, reminders, subscriptions (sandbox + RevenueCat) | Backend done |
| 10 Offline & optimization | Content packages, sync outbox | Backend done |
| 11 QA | Automated tests, smoke tests, security review | Ongoing |
| 12 Release preparation | Deployment, store assets, legal drafts | Prepared; owner actions pending |

## Acceptance criteria (per feature)
A feature counts as done only when it works end to end in the running system (API + client), has automated tests for its core rules, handles loading, empty, error and offline states, and is localized. Placeholders, mocked responses and non-functional buttons do not count.

## Risks
| Risk | Mitigation |
|---|---|
| Content volume (5,640 lessons) vs. authoring capacity | AI drafting pipeline with schema validation; batch generation per chapter; coverage report; human review workflow in admin. |
| Content quality (AI drafts) | Draft status by default; reviewer roles; never marketed as reviewed. |
| Production DB not reachable from dev | Idempotent reviewed SQL script; migrate-on-startup switch for a single deployment. |
| Unknown .NET runtime on host | Self-contained publish. |
| Provider costs (AI, TTS) | Quotas, global daily cost cap, TTS cache (content-addressed). |
| Store rejection (privacy, payments, sign-in) | Checklist in STORE_RELEASE_CHECKLIST.md; in-app deletion; Apple sign-in parity. |
| Legal texts | Drafts marked for legal review; placeholders explicit. |
