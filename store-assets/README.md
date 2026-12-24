# Store assets

Everything the App Store and Google Play listings need. Text files here are **drafts**. Check them against the build being submitted before you upload anything.

```text
store-assets/
  generate-listings.cjs        # writes the listing.md files below and checks store length limits
  ios/{en,de,tr,bs,es,fr}/listing.md      # name, subtitle, promotional text, keywords, description
  ios/{en,de,tr,bs,es,fr}/screenshots/    # (captured, see below)
  android/{en,de,tr,bs,es,fr}/listing.md  # title, short + full description
  android/{en,de,tr,bs,es,fr}/screenshots/
  marketing/brand/*.svg        # source artwork: icon, adaptive icon layers, splash, feature graphic
  marketing/brand/png/         # rendered PNGs (node scripts/render-brand.mjs)
```

## Listing text

Edit the texts in `generate-listings.cjs`, then run:

```bash
node store-assets/generate-listings.cjs
```

The script fails if a field is over its store limit:

| Field | Limit |
|---|---|
| App name / Play title | 30 characters |
| iOS subtitle | 30 characters |
| iOS promotional text | 170 characters |
| iOS keywords | 100 bytes |
| Play short description | 80 characters |
| Description | 4,000 characters |

Before submission, recheck the limits in App Store Connect and Play Console. Keep every claim true for the build being submitted:

- If the AI tutor is not enabled at launch, remove its paragraph.
- If offline downloads stay premium-only, say so.
- Never imply that the app issues official certificates.

The name "Gentle Languages" is a working title. Run a trademark and store-name search before you commit to it.

## Icons and graphics

```bash
node scripts/render-brand.mjs   # needs Chrome or Edge installed
```

The script renders:

- `marketing/brand/png/icon-1024.png`: App Store icon, no transparency.
- `icon-512.png`: Play icon.
- `feature-graphic-1024x500.png`: Play feature graphic.
- The Expo app assets in `apps/mobile/assets/images`: icon, adaptive icon foreground/background/monochrome, splash icon and favicon.

## Screenshots: capture workflow

Screenshots must show **real screens of the build being submitted**. Do not use mockups of features that don't exist.

1. **Backend with seeded content.** Run the API locally (`dotnet run --project backend/GentleLanguages.Api`). Content is imported automatically from `content/dist`.
2. **Screenshot account with realistic progress.** Register a new account in the app (for example `screens-de@localhost.test`) and enroll in the course to show. For screenshot 1, use German explained in English (de-en) for the English listing, de-tr for Turkish and so on. Complete a few lessons and a review session by hand so the streak, XP and statistics are real. Never use a real user's account.
3. **Interface language.** Set the app interface language to the listing locale (Profile → Settings → Language).
4. **Capture.**
   - Web build at device size: run `cd apps/mobile && npx expo start --web`, open Chrome DevTools device mode at 430×932 with DPR 3. That gives 1290×2796 for the iPhone 6.9" class. Use 1080×1920 for Play phone screenshots. Capture with "Capture full size screenshot" or "Capture screenshot".
   - Native screens: use the iOS Simulator (iPhone 16 Pro Max class), `xcrun simctl io booted screenshot`, or an Android emulator with `adb exec-out screencap -p > shot.png`. Use native captures when a screen looks different natively, such as the speaking recorder or notifications.
5. **Sequence** (same order in every locale):
   1. Home: Learn every day
   2. Learning path A1–C1
   3. Vocabulary review (spaced repetition)
   4. Grammar lesson / exercise
   5. Dialogue / real-life conversation
   6. Listening or speaking exercise
   7. AI tutor (**only if AI is enabled in the release**)
   8. Statistics and achievements
6. **Captions.** If you add caption overlays, translate them from the screenshot list in `STORE_RELEASE_CHECKLIST.md` §6. Keep them short and truthful.
7. **File names and folders.** Save as `ios/<lang>/screenshots/01-home.png` … and `android/<lang>/screenshots/01-home.png` ….

Screenshots are not captured yet. They need a finished mobile build and a running backend with content for the course shown.
