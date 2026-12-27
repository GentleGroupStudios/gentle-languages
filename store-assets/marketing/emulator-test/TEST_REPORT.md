# Gentlingo – Android emulator test (redesign)

Date: 2026-12-27 · Build: local release APK `de.gentlegroup.languages.local` (Gradle, no EAS) · Device: AVD Pixel_10_Pro_XL (Android 16, x86_64), display override 1080x1920 @ 400 dpi · API: local `GentleLanguages.Api` (env `Screens`, LocalDB, AI/speech providers `none`, billing sandbox).

Screenshots: `NN-name.png` in this folder, overview in `contact-sheet.png`.

## Flows tested (all passed)

| Flow | Result |
|---|---|
| Fresh install → welcome → register → onboarding (UI en, explanations en, Deutsch, goals, B1 picked directly, 10 min, reminder + notification permission) | OK |
| Home → level B1 → chapter → lesson "Stages of life" (flashcard, choice, match, categorize, input, order, retry round) → results | OK |
| Practice → "Difficult" review session → results | OK |
| Explore: dictionary search "Haus" → word detail, grammar list → topic, reading library → reader, listening library → item, vocabulary, flashcards | OK |
| Profile, statistics, achievements, leaderboard, mistakes, speaking, writing, tutor scenarios / history, profile edit, verify email | OK |
| Settings: every subpage, appearance dark ↔ device, app language Bosnian and back to English, subscription (sandbox), privacy, help, about, legal, export, delete account (screen only) | OK |
| Download a chapter → Wi-Fi + mobile data off → offline banner, offline lesson incl. open writing task → back online, progress synced, banner gone | OK |
| Add a second course (Bosanski via English, A2), switch, switch back | OK |
| Sign out → sign in; session list shows the real device name | OK |
| Guest: "Try without an account" → onboarding (Español, placement test) → leave the test → guest home → lesson incl. speaking (mic permission, record, playback, self-rating), categorize, accent keys → results → guest sign-out warning | OK (after the fix below) |
| Tablet width (temporary 1800x2400 @ 240 dpi): sidebar navigation, multi-column home / practice / statistics / profile | OK |
| Dark mode on all main screens | OK |
| Unknown route → custom 404 | OK |

Logcat showed no JS errors or crashes during the runs.

## Bugs found and fixed (apps/mobile)

- The placement test opened from onboarding could not be left: "Leave" called `router.back()` with no history, so the user was stuck. The lesson, review, practice and test players now go home when there is nothing to go back to.
- The leave dialog in tests said "Leave this lesson?". It now says "Leave this test?" (new string in all six locales). The redundant "30 sections" row is hidden when every question is its own section.
- The "Needs practice" tag touched the skill icon tile and broke mid-word in narrow tablet columns. It now sits on its own line under the skill name.
- Subscription plans showed a lone large "per month" when the backend sends no price. The price line now shows only when a price exists.
- The offline banner sat under the status bar. It is now inset, and the screen below shifts down.
- Profile stat tiles stretched very large. The postmark overlapped the passport text. The streak lantern number was invisible in dark mode.
- The language badge (mustard EN) had low contrast. Match-pair dots now pick their ink colour by contrast.
- Onboarding steps kept the scroll position of the previous step. Goal tiles were not vertically centred.
- Level titles were inconsistent ("Beginner" vs "A2 — Elementary") and are now normalised in the app. The unit header used the wrong font for digits.
- The feedback panel covered the answers. The player now scrolls to them.
- Genre chips (story, email, dialogue …) were untranslated. They are now translated in all six locales.
- Quiet-hours "From/To" steppers had no labels. The Bosnian intro text wrapped awkwardly.
- The generic "Unmatched Route" screen was replaced with a Tomo 404 page. The error boundary was restyled.
- Sessions listed the device as "okhttp/4.12.0". The app now sends an `X-Device` header (manufacturer + model).
- Hardcoded colours were moved into stationery tones in the design tokens. Markdown bold now uses the bold font family instead of `fontWeight`. No emoji and no `@expo/vector-icons` remain in `src/`.

## Remaining issues (not fixed)

- Backend: the Deutsch → English dictionary also returns reverse-direction entries (e.g. "house → Haus", "pet → Haustier").
- Backend: the session list does not mark the current device as "This device".
- Content: level titles in the content files are inconsistent (the app works around it). "Draft" chips show because the local API runs with `ServeDraft=true`.
- Tutor chat could not be tested on the device: the backend only has the `anthropic` and `none` AI providers, with no local fake. The redesign was checked in code only.
- Statistics on tablet: the 6th tile stretches across its own row (cosmetic).
- Speaking exercise: the self-rating buttons appear below the fold after recording, so the user has to scroll (minor).
- Brand asset: the onboarding-ready illustration has a hard rectangular bottom edge. It was not changed because brand assets were out of scope.
- The placement test was not run to completion: uiautomator cannot reach idle while the timer ticks. Two questions were answered manually and the leave path was tested.

## Checks

- `npx tsc --noEmit`: clean
- `npx jest`: 10/10 suites, 76/76 tests pass
- `npx expo lint`: 0 errors, 4 warnings (existing i18next named-export warnings)
