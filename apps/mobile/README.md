# Gentle Languages — learner app

Expo SDK 58 (expo-router, React 19, RN 0.88, Reanimated 4, React Compiler) app for iOS, Android and web.
Learners study English, German, Turkish, Bosnian, Spanish and French (30 directed course pairs, CEFR A1–C1). All course
content comes from the backend described in [`docs/API.md`](../../docs/API.md). The app ships no course data.

## Setup

```bash
cd apps/mobile
npm install
cp .env.example .env.local      # adjust EXPO_PUBLIC_API_URL
npx expo start                  # i / a / w
```

The backend dev server defaults to `http://localhost:5080`. Android emulators reach it at `http://10.0.2.2:5080`, which is used automatically when no URL is set.

The shared API contract is imported from `packages/shared-types/src` as `@gentle/shared`:
- `tsconfig.json` defines the `paths` alias.
- Metro resolves it through `watchFolders` and `nodeModulesPaths` in `metro.config.js`.
- Jest resolves it through `moduleNameMapper`.

## Environment variables

Every `EXPO_PUBLIC_*` value is embedded in the bundle, so never put secrets in them.

| Variable | Purpose |
| --- | --- |
| `EXPO_PUBLIC_API_URL` | Backend origin, without `/api/v1`. Set it to `/` for same-origin web deployments (Vercel rewrite). |
| `EXPO_PUBLIC_APP_NAME` | Display name. Default: "Gentle Languages". |
| `APP_BUNDLE_ID` | iOS bundle id / Android package. Build time only. Default: `de.gentlegroup.languages`. |
| `EAS_PROJECT_ID` | EAS project id. Required for Expo push tokens and EAS Update. |
| `EXPO_PUBLIC_APPLE_SIGN_IN` | `true` shows Sign in with Apple (iOS). |
| `EXPO_PUBLIC_GOOGLE_{WEB,IOS,ANDROID}_CLIENT_ID` | Google sign-in. The button is shown only when the current platform's id is set. |
| `EXPO_PUBLIC_REVENUECAT_{IOS,ANDROID}_KEY` | RevenueCat public SDK keys for store purchases and restore. |
| `EXPO_PUBLIC_SUPPORT_EMAIL` | Support address shown under Help. Optional. |

`eas.json` defines three profiles:
- `development`: dev client, local API.
- `preview`: internal distribution.
- `production`: store build.

`preview` and `production` set their API URLs per environment.

## Scripts

| Script | |
| --- | --- |
| `npm test` | Jest (jest-expo): API client refresh, outbox/sync, exercise renderers and player, i18n parity, notifications, navigation smoke test |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | `expo lint` (eslint-config-expo flat config) |
| `npm run build:web` | `expo export -p web` builds a static single-page app into `dist/` |

**Web deployment.** `vercel.json` handles the Vercel setup:
- builds with `EXPO_PUBLIC_API_URL=/`;
- rewrites `/api/*` and `/media/*` to the backend;
- falls back to `index.html` for client-side routes.

Because the API is then same-origin, the httpOnly refresh cookie is first-party.

## Architecture

```
src/
  app/                 expo-router routes (lazy-loaded per route on web)
    (auth)/            welcome, sign-in, register, verify-email, forgot/reset password
    (app)/onboarding   interface/instruction/target language, goal, level/placement, daily goal, reminders
    (app)/(tabs)/      Learn · Practice · AI Tutor · Explore · Profile (bottom tabs; sidebar ≥ 900 px on web)
    (app)/…            courses, level/chapter/lesson, player, results, assessments, review, mistakes,
                       vocabulary, flashcards, grammar, reading, listening, writing, speaking, tutor/*,
                       statistics, achievements, leaderboard, settings/*, subscription, privacy,
                       export, delete-account, help, about, downloads, upgrade
    legal/[doc]        terms / privacy (from /legal/*, DRAFT badge), public
  api/                 fetch client, typed endpoints, Problem Details errors, token storage, TanStack hooks
  stores/              zustand: session (user/tokens/guest), preferences (theme, a11y, audio, learning)
  design/              tokens (color light/dark, type scale × font scale, spacing, radius, elevation), theme
  components/ui        Button, IconButton, TextField, Card, Chip, ProgressBar/Ring, Dialog, BottomSheet,
                       Toast, Skeleton, EmptyState, ErrorState, OfflineBanner, LanguageBadge, …
  features/exercises   archetype registry → renderers, ExercisePlayer, feedback sheet, special-char bar
  features/offline     storage (SQLite / IndexedDB), downloads, outbox, sync engine, audio cache, local FSRS
  features/audio       TTS (server /tts → expo-audio, fallback expo-speech), recorder, speech capabilities
  features/…           auth (social), lesson submit, notifications, billing (RevenueCat), tutor, export
  i18n/                i18next setup, locale-aware formatting, locales/{en,de,tr,bs,es,fr}.json
```

**Auth.**
- Access tokens are refreshed shortly before they expire. Concurrent 401s share a single in-flight refresh, and a failed refresh signs the user out.
- On native, both tokens are kept in `expo-secure-store`.
- On web, requests send `X-Client: web` with `credentials: 'include'`. The refresh token is an httpOnly cookie and the access token stays in memory only.
- Requests accept an `AbortSignal`, and TanStack Query cancels them.

**Exercise engine.**
- The `ExerciseDto.archetype` field selects one of 10 renderers: choice, cloze, input, order, match, categorize, open, speak, roleplay, flashcard.
- `type` only changes the default instruction (`exercise.instruction.{type}`), audio and mic behaviour.
- Answers are checked instantly by `evaluate()` from shared-types, respecting the "accept missing diacritics" setting. The feedback sheet shows the correct answer, the explanation and "almost" notes (typo, diacritic, case).
- Wrong items are retried at the end of the lesson. There are no hearts and no lock-out.
- Speaking and listening exercises are skipped when disabled in settings.
- Attempts are submitted with a client UUID `attemptId`, so retries are idempotent. Practice sessions post to `/practice/attempts`.

**i18n.** The interface language (app UI) is independent of the course's instruction language. Plurals use CLDR categories (Bosnian has `few`, Spanish and French have `many`). Missing keys fall back to English (`fallbackLng`). `__tests__/i18n.test.ts` checks:
- that all six locales have the same key set;
- that each locale has every plural category it needs;
- that interpolation variables match English;
- that all 70 exercise instructions exist.

## Offline design

- **Storage**: one key/value + table abstraction (`features/offline/storage.ts`). It uses expo-sqlite on native and IndexedDB on web (`storage.web.ts`).
- **Downloads**:
  - `/content/manifest` lists the chapter packages and their versions.
  - `/content/chapters/{id}` is stored locally together with its TTS audio files (native).
  - The Downloads screen shows storage usage, flags outdated packages for update, and removes one or all packages.
  - Lessons from downloaded chapters play offline.
- **Outbox**: lesson/practice attempts, review answers, bookmarks, library progress, favourites and settings are queued with idempotent ids. NetInfo reconnects and app foregrounding flush them through `POST /sync`.
  - Failed sends retry with exponential backoff (capped).
  - Items the server reports as duplicates count as done. Rejected items leave the queue and are kept in a local rejected log; it is not shown in the UI yet.
- **Offline UI**: an offline banner is shown app-wide. The AI tutor, cloud speech assessment and AI writing feedback are marked unavailable offline.
- **Local FSRS**: `ts-fsrs` only estimates the offline due list. The server's scheduling stays authoritative.

## Notifications & deep links

- **Daily reminder**: a local notification at the chosen time, moved out of quiet hours.
- **Push**: when permission is granted, the Expo push token is registered with `/devices`; it is unregistered on sign-out or account deletion.
- **Deep links**: the scheme `gentlelanguages://` and the matching web paths (`/lesson/{id}`, `/review`, …) resolve through expo-router.
- **Web**: notifications are not supported there, and the settings screen says so.

## Known limitations

- The app icon, splash image and favicon are still the Expo template assets. Final brand artwork is needed.
- Google sign-in uses `expo-auth-session/providers/google`, which is deprecated in favour of native Google Sign-In. It works, but should be migrated before release.
- No endpoint reports which social providers the backend has configured, so the buttons depend on the build-time env flags.
- The voice mode of the AI tutor (live speech conversation) is not implemented. The chat supports TTS playback of replies only.
- On web there are no store purchases, recordings are not cached offline, and downloaded audio is not stored (text content is).
- Store purchases need RevenueCat keys plus products configured in App Store Connect / Play Console. Without them, only the backend's sandbox mode can be used.
- Push needs `EAS_PROJECT_ID` plus APNs/FCM credentials in EAS.
