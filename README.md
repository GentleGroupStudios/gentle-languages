# Gentlingo

> Public app name: **Gentlingo**. The repository, solution, namespaces, bundle id (`de.gentlegroup.languages`), URL scheme and database keep the technical name `gentle-languages` / `GentleLanguages`.

A language-learning platform for iOS, Android and the web. It teaches **English, German, Turkish, Bosnian, Spanish and French** (all course content is draft) in all **30 directed course pairs** (for example, German explained in Turkish) on a CEFR **A1–C1** path. Features: structured lessons, a generic exercise engine, FSRS spaced repetition, reading, listening, writing and speaking practice, placement tests and assessments, an optional AI tutor, gamification, offline learning, and an administration panel.

> Status: in active development. See [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for what is implemented and verified, and [CONTENT_COVERAGE.md](CONTENT_COVERAGE.md) for the actual amount of course content. All course content is currently AI-assisted **draft** content that has not been professionally reviewed.

## Repository

```text
apps/mobile      Expo (React Native + TypeScript) app for iOS, Android and web
apps/admin       React + Vite administration panel
backend/         ASP.NET Core .NET 10 API (Domain / Application / Infrastructure / Api / Tests)
packages/shared-types  TypeScript API contracts, exercise catalog, answer evaluation (shared by both apps)
content/         Course source files (JSON) per target language + shared data; content/dist = built packages
scripts/         Content validation/build/coverage/AI drafting, smoke test, deploy script, SQL migration script
docs/            API map, legal drafts (docs/legal), examples
store-assets/    App Store / Google Play assets (per locale)
```

## Architecture

- **API**: minimal-API endpoints over application services. EF Core on SQL Server (SQLite for tests), ASP.NET Core Identity with JWT access tokens and rotating refresh tokens, Problem Details errors, rate limiting, health checks, OpenAPI with Scalar UI, Serilog. Background services handle content auto-import, data retention and reminder push notifications.
- **Content pipeline**: lessons are authored once per *target* language as JSON with translations for the three other languages. `scripts/content` validates them (zod schema, duplicates, translations, answers), generates practice exercises and builds versioned packages. The API imports them idempotently (by hash), and admin edits are versioned with a draft → reviewed → approved → published workflow.
- **Exercise engine**: 70 exercise types share a small set of archetypes. Exercises are rendered from data. Answers are evaluated with the same algorithm in TypeScript (offline, instant feedback) and C# (authoritative), tested against shared vectors (`content/tests/answer-normalization.json`). Language-aware case folding (Turkish İ/ı), diacritics, typos and word-order alternatives are handled without accepting meaning changes.
- **Learning data**: per-course progress, FSRS-5 review scheduling, idempotent XP (one grant per source), streaks in the user's time zone, and an offline sync outbox with per-operation idempotency.
- **Providers** (optional, server-side only): Anthropic Claude for the AI tutor and writing feedback (default model `claude-opus-5-5`, with usage limits and a daily cost cap), Azure AI Speech for recognition, pronunciation assessment and neural TTS, SMTP for email, and Expo push notifications. Every feature degrades gracefully when its provider is not configured (for example, device TTS, or AI shown as unavailable rather than faked).
- **Free for everyone** (owner decision 2026-12-27): no plans, subscription, in-app purchases, trials or ads. Every feature is available to every user; the AI features share one daily fair-use limit that is the same for all users.

## Prerequisites

- .NET SDK 10, Node.js 22, npm
- SQL Server or LocalDB for local development (tests use SQLite)
- Optional: `dotnet-ef` (`dotnet tool install -g dotnet-ef`), Expo Go / Android Studio / Xcode, `eas-cli`

## Run locally

```bash
# 1. Content packages
cd scripts && npm ci && npx tsx content/validate.ts && npx tsx content/build.ts && cd ..

# 2. API (http://localhost:5080, docs at /scalar)
dotnet user-secrets --project backend/GentleLanguages.Api set "ConnectionStrings:Default" "Server=(localdb)\MSSQLLocalDB;Database=GentleLanguagesDev;Trusted_Connection=True;TrustServerCertificate=True"
dotnet run --project backend/GentleLanguages.Api --launch-profile http
#   Development applies migrations on startup, seeds reference data and imports content.
#   Create a staff account:  GENTLE_ADMIN_PASSWORD=... dotnet run --project backend/GentleLanguages.Api -- create-admin you@example.com
#   No SQL Server? set Database:Provider=sqlite (dotnet user-secrets ... set "Database:Provider" "sqlite").

# 3. Learner app (web, iOS, Android)
cd apps/mobile && npm ci && cp .env.example .env.local && npx expo start

# 4. Admin (http://localhost:5173, proxies /api to the API)
cd apps/admin && npm ci && npm run dev
```

## Tests

```bash
dotnet test backend/GentleLanguages.Tests          # unit + API integration tests (SQLite, real HTTP pipeline)
cd scripts && npx tsx --test content/*.test.ts      # shared answer-evaluation vectors (TypeScript)
cd scripts && npx tsx content/validate.ts           # content schema, references, translations, answers
cd apps/mobile && npx tsc --noEmit && npm test      # app typecheck and component tests
cd apps/admin && npm run build                      # admin typecheck + build
node scripts/smoke-test.mjs [baseUrl]               # end-to-end flow against a running API
```

## Content

- Guidelines: [CONTENT_GUIDELINES.md](CONTENT_GUIDELINES.md). Coverage (real counts): [CONTENT_COVERAGE.md](CONTENT_COVERAGE.md), regenerated with `npx tsx content/coverage-report.ts`.
- AI-assisted drafting of empty lesson slots: `npx tsx content/generate-ai.ts --lang tr --level A1 --chapter c01 --limit 8`. This needs `ant auth login` or `ANTHROPIC_API_KEY` and is billed to that account. Output is always `draft` and schema-validated, and drafts must be reviewed before publishing.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) (API to MonsterASP via Web Deploy, database migration procedure, Vercel for web and admin, EAS for mobile) and [STORE_RELEASE_CHECKLIST.md](STORE_RELEASE_CHECKLIST.md).

## Security

Secrets are never committed: the publish profile, `.env*`, `appsettings.Production.json` and signing material are git-ignored. Local secrets use .NET user-secrets and production secrets live in the server's configuration. API keys for AI and speech exist only on the server. See DEPLOYMENT.md § Secrets.
