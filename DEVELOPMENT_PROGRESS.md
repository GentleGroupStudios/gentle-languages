# Development progress

Last updated: 2026-12-15. Status words in this file:

- **done**: implemented and verified by a build, a test or a manual run.
- **partial**: works but incomplete.
- **open**: not started.

The definition of done is in [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md). Content counts come from [CONTENT_COVERAGE.md](CONTENT_COVERAGE.md).

## Verified checks (latest run)

| Check | Result |
|---|---|
| `dotnet build` (backend) | done: 0 errors, no vulnerable-package warnings |
| `dotnet test` | done: 55 / 55 pass (unit and in-process API tests on SQLite) |
| EF migrations | done: `InitialCreate`; `has-pending-model-changes` reports none; idempotent script `scripts/db/migrate-idempotent.sql` (0 DROP statements) |
| Local SQL Server (LocalDB) | done: migrate, seed and content auto-import for all 4 languages |
| `node scripts/smoke-test.mjs` | done: guest → enroll → lesson → attempt (idempotent) → bookmark |
| Admin smoke (scripted) | done: login, refresh via cookie, lesson edit + 409 on a stale version, review, export, system page |
| Admin `tsc -b` + `vite build` | done |
| Mobile `tsc` / jest / lint / web export | done: 0 errors · 35/35 tests · 0 lint errors · export OK |
| TS answer-evaluator tests | done: 30 pass (shared vectors with C#) |
| Content validation | done: schema and reference checks, plus audio for every listening/speaking prompt (348 such exercises built, 0 without audio) |
| Self-contained publish (`win-x64`) | done: 149 MB in `artifacts/api`, includes content and legal docs |
| Production deployment | **not done**: needs the owner's approval and the WebDeploy password |
| Production DB migration | **not done**: needs approval; the DB is not reachable from the dev machine |

## Completed

- **Repository and security**
  - Monorepo layout, `.gitignore`, `.env.example` files and CI workflow (`.github/workflows/ci.yml`).
  - No secrets in tracked files. The publish profile with credentials is gitignored; a password-free `MonsterASP.template.pubxml` is tracked.
- **Backend**
  - Built on .NET 10, EF Core and SQL Server, with Clean-architecture projects.
  - Identity:
    - Access and refresh tokens with rotation; reuse detection revokes the whole token family.
    - Guest accounts that upgrade to registered accounts; lockout; email verification and password reset flows.
  - Platform: role policies, rate limiting, Problem Details errors, Serilog, health checks (`/health`, `/health/ready`), OpenAPI with Scalar docs.
  - Endpoints for the catalog, learning and progress, practice, FSRS reviews, assessments, gamification (idempotent XP), sync (operation log), AI, speech, admin and GDPR (data export, account deletion).
- **Exercise evaluation**: the answer evaluator handles normalization, Turkish/German case rules, optional diacritics, typo tolerance and alternative answers. TypeScript and C# share one set of test vectors.
- **Content pipeline**: schema, validation, build, coverage report, database import (idempotent, versioned) and an AI draft generator (`generate-ai.ts`, never run without approval).
- **Admin panel**: dashboard, users and roles, a content editor with versioning and review workflow, vocabulary, duplicate and missing-translation reports, imports, feature flags, settings, audit log, inbox, AI usage, and system diagnostics.
- **Mobile, web and admin clients**
  - Expo app with about 60 routes: auth, onboarding, learn, practice, AI tutor, explore and profile/settings.
  - Light and dark design system; UI in 4 languages; offline outbox.
- **Legal drafts**: privacy and terms in en/de/tr/bs/es/fr, marked as drafts that need legal review.
- **Branding**:
  - SVG artwork, plus rendered icon, adaptive icon, splash and feature graphic.
  - Store listing drafts for iOS and Android in 4 languages (`store-assets/`).
- **Documentation**: README, DEVELOPMENT_PLAN, DEPLOYMENT, CONTENT_GUIDELINES, CONTENT_COVERAGE, STORE_RELEASE_CHECKLIST, docs/API.md.

## In progress

- **Mobile app**
  - Done:
    - `tsc` passes. Jest: 6 of 6 suites, 35 tests pass. `expo lint`: 0 errors, 4 warnings, all of the import-style kind. The web export succeeds.
    - `apps/mobile/vercel.json` and `apps/mobile/README.md` exist. Social sign-in buttons are now shown only if the server lists the provider in `GET /auth/providers`. Changes the server rejected during sync are listed on the Downloads screen and can be dismissed.
  - Not done:
    - The app has not been run against a live backend or on a device.
    - The AI tutor has no voice mode yet; chat replies are played with TTS.
    - Google sign-in uses `expo-auth-session`; move it to native Google Sign-In later.
- **German content**: A1–C1 complete (1,410 lessons, 4,478 words, 170 grammar topics); all 150 chapter blueprints A1–C1 exist; 20 library readings and 15 dialogues. B1 sources are in content/de/_src, B2 and C1 sources in content/de/_src/b2 and content/de/_src/c1 (run `node build.js cNN`); reviewer questions are in content/de/REVIEW_NOTES.md. All levels drafted; next is native review.
- **English content**: A1–C1 complete (1,410 lessons, 5,216 words, 128 grammar topics, 63 C1 exercise types). Sources are in content/en/_src (run `node build.js all`). Reviewer questions are in content/en/REVIEW_NOTES.md.
- **Bosnian content**: A1–C1 complete (1,410 lessons, 5,132 words, 175 grammar topics, 66 C1 exercise types); blueprints A1–C1 exist. Sources are in content/bs/_src (run `node gen.js`); reviewer questions are in content/bs/REVIEW_NOTES.md.
- **Turkish content**: A1–C1 complete (1,410 lessons, 5,795 words, 143 grammar topics, 60 C1 exercise types); blueprints A1–C1 exist. Sources are in content/tr/_src (run `./run.sh`); reviewer questions are in content/tr/REVIEW_NOTES.md.
- **Spanish (es)**: added as fifth language in code (backend, mobile with full es UI texts, admin, content tooling, store texts, draft legal texts; 81 backend tests pass). Spanish translations of all existing content are done (2026-12-25; translation memory in content/<course>/i18n/es, applied with scripts/content/apply-translations.ts, see content/i18n/README.md), and es is now a required translation language (`REQUIRED_TRANSLATION_LANGS`, `Languages.RequiredTranslations`, admin `REQUIRED_LANGS`). Course content: A1 complete (160 lessons, 832 words, 36 grammar topics, 62 exercise types; sources in content/es/_src, run `node gen.js`; reviewer points in content/es/REVIEW_NOTES.md); A2 complete (200 lessons, 1,004 new words, 36 grammar topics); B1 complete (300 lessons, 1,202 new words, 46 grammar topics, 68 exercise types); B2 complete (350 lessons, 1,232 new words, 44 grammar topics); C1 complete (400 lessons, 1,243 new words, 41 grammar topics). Spanish A1–C1 complete as drafts: 1,410 lessons, 5,513 words, 203 grammar topics, 69 exercise types. All 7,050 of 7,050 target lessons now exist. Spanish speakers now get Spanish explanations in all five other courses: de 23,310, en 35,500, tr 40,021, bs 34,005 localized fields (122,970 unique strings translated).
- **French (fr)**: added as sixth language in code (backend, mobile with full fr UI texts, admin, content tooling, French answer normalisation for accents, minimal pairs, elision apostrophes, typographic spaces and œ/æ, store texts, draft legal texts; 115 backend tests pass). French translations of existing content are optional, exactly like Spanish (same three switches). Course content: not started (conventions in content/fr/PROGRESS.md; target 1,410 lessons, total target now 8,460). Course content: A1 complete (160 lessons, 889 words, 37 grammar topics, 67 exercise types; all explanations in en/de/tr/bs/es); A2 complete (200 lessons, 1,054 new words, 39 grammar topics); B1 complete (300 lessons, 1,214 new words, 50 grammar topics, 69 exercise types); B2 complete (350 lessons, 1,332 new words, 51 grammar topics); C1 complete (400 lessons, 1,260 new words, 43 grammar topics). French A1–C1 complete as drafts: 1,410 lessons, 5,749 words, 220 grammar topics, 69 exercise types. French translations of all existing content done (2026-12-26; memory in content/<course>/i18n/fr): de 23,310, en 35,500, tr 40,021, bs 34,005, es 38,171 localized fields (156,114 unique strings). fr is now a required translation language (validate, backend, admin). Every course is explained in all five other languages.

## Remaining

- **Content**: all 8,460 of 8,460 target lessons exist as drafts (153,083 exercises, 31,883 words; 6 languages); next is native-speaker review (see CONTENT_COVERAGE.md). Vulgar words were removed from all languages at the owner's request.

  | Target language | Status |
  |---|---|
  | German | A1–C1 done (draft) |
  | English | A1–C1 done (draft) |
  | Turkish | A1–C1 done (draft) |
  | Bosnian | A1–C1 done (draft; A2 readings have no parallel translation yet) |
  | French | A1–C1 done (draft) |

  - 31 of the 70 exercise types are not used in content yet.
  - Paths to scale: run `scripts/content/generate-ai.ts` per language and level (needs an Anthropic API key and cost approval), then native-speaker review. Nothing may be marked `reviewed` without a real review.
- **Real screenshots**: need the finished mobile build (workflow in `store-assets/README.md`).
- **End-to-end tests**: no device or browser E2E suite yet (Maestro or Playwright).
- **External services not configured** (the code paths exist, but nothing has been tested against the real services):
  - Anthropic (AI tutor and writing feedback)
  - Azure Speech (STT, pronunciation, TTS)
  - SMTP (email verification and password reset links are logged in development)
  - Google/Apple sign-in
  - Expo push (EAS project id)

## Decisions

- **2026-12-27: Gentlingo is completely free.** No plans, subscription, in-app purchases, trials or ads. The backend grants every user full access (`FreeAccess`): the `/subscriptions/*` and `/webhooks/revenuecat` endpoints and the admin "grant premium" endpoint were removed (404), offline downloads are unlimited, and the AI features use one fair-use limit for everyone (`Ai:DailyMessages`, `Ai:DailyWritingEvaluations`). The legacy billing tables stay in the schema unchanged (no migration) and are no longer read or written. Store texts, legal drafts and the admin panel were updated accordingly.

## Known issues and technical debt

- No pre-generated audio ships. Playback uses server TTS when configured, otherwise device TTS.
- Leaderboards are opt-in and only simple weekly XP rankings.
- Content schema gaps:
  - No reading genre for notices and ads.
  - `match_headings` is not allowed as a reading question.
  - Rubrics accept `formality` but not `register`.
  - A word form can have only one vocabulary id, so words with two meanings (de-v-husten, de-v-umzug) need a sense field. These changes touch the shared types, the C# DTOs and the importer.
- Pronunciation scoring stays off until Azure language support is verified per language. Bosnian is likely unsupported, so speech-to-text is used as a fallback and is not labeled as scoring.
- Pre-release dependency risk: the project is pinned to .NET 10 and Expo SDK 58. Confirm that MonsterASP supports .NET 10. If not, publish self-contained, which is the current setting.

## Blockers (owner actions)

1. Approve the production DB migration and backend deployment. Set the server environment variables:
   - `ConnectionStrings__Default`
   - `Jwt__SigningKey`
   - `Cors__Origins`
   - `Bootstrap__AdminEmail` / `Bootstrap__AdminPassword` (one-time)
2. Provide the WebDeploy password in `MONSTERASP_DEPLOY_PASSWORD` when deploying.
3. Choose the API keys and budgets: Anthropic, Azure Speech, SMTP.
4. Apple Developer and Google Play Console accounts, signing. (No RevenueCat or store products: the app is free.)
5. Legal review of the privacy policy and terms. Trademark check for the app name.
6. Native-speaker reviewers for content.
