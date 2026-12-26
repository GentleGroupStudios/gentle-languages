# Store assets: Gentlingo

Everything the App Store and Google Play listings need for **Gentlingo** (public app name; the technical name `gentle-languages` stays in code, bundle id and URLs). Text files here are **drafts**: have a native speaker check each language and check every claim against the build being submitted.

**Start with [SUBMISSION_GUIDE.md](SUBMISSION_GUIDE.md).** It says what to paste where in App Store Connect and Play Console, and what is still the owner's job.

```text
store-assets/
  SUBMISSION_GUIDE.md          # step-by-step for App Store Connect and Play Console
  review-notes.md              # App Review notes / Play "App access" (demo account placeholder)
  privacy-answers.md           # Apple App Privacy, Play Data safety, age rating / IARC answers
  generate-listings.cjs        # source of all listing texts; writes listing.md files and checks store limits
  ios/{en,de,tr,bs,es,fr}/listing.md            # name, subtitle, promotional text, keywords, what's new, description
  ios/{lang}/screenshots/01-home.png …          # 1290×2796 framed marketing screenshots (upload these)
  ios/{lang}/screenshots/raw/…                  # 1290×2796 raw captures of the real app (no frame)
  ios/{lang}/screenshots-ipad/01-home.png …     # 2064×2752 framed iPad 13" screenshots (upload these)
  ios/{lang}/screenshots-ipad/raw/…             # 2064×2752 raw iPad captures (tablet layout)
  android/{lang}/listing.md                     # title, short + full description, release notes
  android/{lang}/screenshots/01-home.png …      # 1080×1920 framed (upload these)
  android/{lang}/screenshots/raw/…              # 1080×1920 raw captures
  marketing/brand/*.svg        # source artwork: icon, adaptive icon layers, splash, feature graphic
  marketing/brand/png/         # rendered PNGs (node scripts/render-brand.mjs)
```

## Listing text

Edit the texts in `generate-listings.cjs`, then run:

```bash
node store-assets/generate-listings.cjs
```

The script fails if a field is over its store limit, if the keywords repeat a word from the app name, or if they contain the app name:

| Field | Limit |
|---|---|
| App name / Play title | 30 characters |
| iOS subtitle | 30 characters |
| iOS promotional text | 170 characters |
| iOS keywords | 100 bytes (comma separated, no spaces) |
| Play short description | 80 characters |
| Description (incl. all optional blocks) | 4,000 characters |
| What's new / release notes | 500 characters |

**The main description is true without any optional provider.** The optional blocks in each `listing.md` may be appended only when the matching feature is live in the submitted build:

| Block | Requires (server / build) |
|---|---|
| `ai`: AI tutor, role-play, writing feedback | `Ai:Provider=anthropic` + `Ai:ApiKey` |
| `speech`: pronunciation feedback, natural voices | `Speech:Provider=azure` + `Speech:Key` + `Speech:Region` (pronunciation assessment only for `Speech:PronunciationAssessmentLanguages`, default `en,de`) |
| `premium`: subscription terms | `Billing:MonetizationEnabled=true` + RevenueCat keys + store products |

Rules for every text: no official certificates, no "native-speaker reviewed" or "expert-reviewed" (all course content is draft), no competitor names, no numbers that cannot be traced to the repo. Course numbers come from `cd scripts && npx tsx content/build.ts`: 1,410 lessons per course, 4,478–5,795 words per course, ~153,000 exercises in total, and 70 exercise types in `packages/shared-types/src/exercise-types.ts`.

## Icons and graphics

The brand mark is a speech bubble with a two-leaf sprout: a new language growing gently. The same geometry is used in `apps/mobile/src/components/ui/Logo.tsx`. Colours: teal `#1E5A55` (gradient `#2A7169`→`#164541`), cream `#FBF8F3`, terracotta `#C2603A`.

```bash
node scripts/render-brand.mjs   # needs Chrome or Edge installed
```

The script renders:

- `marketing/brand/png/icon-1024.png`: App Store icon, opaque (no transparency).
- `play-icon-512.png`: Play icon.
- `feature-graphic-1024x500.png`: Play feature graphic. It is language-neutral, so the same file works for all languages.
- The Expo app assets in `apps/mobile/assets/images`: icon, adaptive icon foreground/background/monochrome, splash icon and favicon.

## Screenshots: capture workflow

Screenshots must show **real screens of the app**. Never mock up features that don't exist. The current set (iPhone, iPad and Play, retaken 2026-12-26 after the display fixes) was captured from the Expo **web build** against a **local** API with LocalDB and real progress. Retake it when the UI changes.

1. **Local backend, LocalDB only.** Never point a screenshot run at a remote database. Run the built API with a non-Development environment, so .NET user-secrets (which may hold production values) are **not loaded**, and pass the connection string on the command line:

   ```bash
   cd backend && dotnet build GentleLanguages.Api
   cd GentleLanguages.Api/bin/Debug/net10.0
   ASPNETCORE_ENVIRONMENT=Screens Database__MigrateOnStartup=true \
   Content__DistPath=<repo>/content/dist Content__LegalPath=<repo>/docs/legal \
   Ai__Provider=none Speech__Provider=none Cors__Origins=http://localhost:8099 \
   dotnet GentleLanguages.Api.dll --urls http://localhost:5090 \
     "--ConnectionStrings:Default=Server=(localdb)\MSSQLLocalDB;Database=GentleLanguagesScreens;Trusted_Connection=True;TrustServerCertificate=True"
   ```

   The log must say `Hosting environment: Screens` and `Jwt:SigningKey is not configured` (proof that no secrets were loaded). Content is imported from `content/dist` automatically.

   For verification emails, point `Email__SmtpHost` to a local SMTP sink (e.g. `127.0.0.1:2525`, `Email__UseSsl=false`) and use the link from the captured mail.
2. **Accounts with natural progress.** Register `screens-<lang>@localhost.test` through the API or app (random password, never committed; an old account is removed with `DELETE /me`, never in the database). Verify the email with the real link and complete onboarding with a 15-minute daily goal. Then complete the first **3** A1 lessons through the lesson-attempt API with realistic answer times (7–23 s per exercise), answer a few reviews and rate some words hard or forgotten, so a few cards are **due** about 10 minutes later for the review screen. Result: roughly 15 minutes and 270–330 XP today, goal just reached, 1-day streak (a longer streak needs real activity on several days; never backdate attempts). Never edit the database to fake progress. Chapter 2 is still locked for these accounts, so the dialogue comes from chapter 1 (`…-a1-c01-l04`); grammar topics and library items are not locked. Course per listing language:

   | Listing | Course | Learner name |
   |---|---|---|
   | en | German from English (`de-en`) | Emma |
   | de | English from German (`en-de`) | Lena |
   | tr | German from Turkish (`de-tr`) | Elif |
   | bs | German from Bosnian (`de-bs`) | Amra |
   | es | English from Spanish (`en-es`) | Lucía |
   | fr | English from French (`en-fr`) | Camille |

3. **Web build:** `cd apps/mobile && EXPO_PUBLIC_API_URL=http://localhost:5090 npx expo export -p web --output-dir <tmp>/web`. Serve it on `localhost:8099` with SPA fallback and the `Cross-Origin-Opener-Policy: same-origin` / `Cross-Origin-Embedder-Policy: credentialless` headers (needed by expo-sqlite on web).
4. **Capture:** use headless Chrome through the DevTools protocol (no extra npm dependency) with a light colour scheme and the locale emulated:
   - iOS 6.9": viewport 430×932 @3 → 1290×2796
   - Play phone: 360×640 @3 → 1080×1920 (Play rejects aspect ratios over 2:1; 360 px is also the narrowest common Android width, so it checks wrapping)
   - iPad 13": viewport 1032×1376 @2 → 2064×2752 with an iPad user agent. At this width the app uses its tablet layout: navigation sidebar on the left, content in a centred column of at most 760 px (`Screen` in `apps/mobile/src/components/ui/Screen.tsx`, breakpoint `wideBreakpoint` = 900).
5. **Sequence** (same in every locale):
   1. `01-home`: Home / daily goal
   2. `02-path`: Chapter path (A1 chapter 1, first lessons done)
   3. `03-review`: Vocabulary review (spaced repetition)
   4. `04-grammar`: Grammar topic explained in the UI language
   5. `05-dialogue`: Dialogue with translations
   6. `06-listening`: Listening (library item with transcript for German courses; listening practice session for English courses, which have no library items yet)
   7. `07-stats`: Statistics
   8. `08-achievements`: Quests and badges

   **Not captured:** the AI tutor (disabled in this build; capture it only if AI ships, as an extra screen) and speaking/pronunciation (needs a microphone and Azure speech, so it cannot be captured honestly from a headless browser).
6. **Frame:** brand-coloured background, logo mark and a short caption on top, the raw screenshot below (iPhone 1290×2796, iPad 2064×2752, Play 1080×1920; same captions). Captions (translated, truthful) are in the table below. The raw files stay in `screenshots/raw/`.

The scratch scripts used for this run (API launcher, learner, CDP driver, framer) are not committed. The steps above reproduce them.

## Screenshot captions

| # | en | de | tr | bs | es | fr |
|---|---|---|---|---|---|---|
| 1 | Learn a little every day | Jeden Tag ein bisschen lernen | Her gün biraz öğrenin | Učite pomalo svaki dan | Aprende un poco cada día | Apprenez un peu chaque jour |
| 2 | A clear path from A1 to C1 | Ein klarer Weg von A1 bis C1 | A1’den C1’e net bir yol | Jasan put od A1 do C1 | Un camino claro del A1 al C1 | Un parcours clair du A1 au C1 |
| 3 | Smart reviews make words stick | Kluge Wiederholung für Wörter, die bleiben | Akıllı tekrarla akılda kalan kelimeler | Pametno ponavljanje za riječi koje ostaju | Repasos inteligentes para no olvidar | Des révisions malines pour retenir les mots |
| 4 | Grammar explained in your language | Grammatik, erklärt in deiner Sprache | Kendi dilinizde anlatılan dilbilgisi | Gramatika objašnjena na vašem jeziku | Gramática explicada en tu idioma | La grammaire expliquée dans votre langue |
| 5 | Everyday dialogues with translations | Alltagsdialoge mit Übersetzung | Çevirili günlük diyaloglar | Svakodnevni dijalozi s prijevodom | Diálogos cotidianos con traducción | Des dialogues du quotidien, traduits |
| 6 | Train your ear | Trainiere dein Hörverstehen | Kulağınızı eğitin | Izvježbajte slušanje | Entrena tu oído | Entraînez votre oreille |
| 7 | See how far you have come | Sieh, wie weit du schon bist | Ne kadar ilerlediğinizi görün | Pogledajte koliko ste napredovali | Mira cuánto has avanzado | Voyez le chemin parcouru |
| 8 | Stay motivated, gently | Sanft motiviert bleiben | Nazikçe motive kalın | Motivacija bez pritiska | Motivación sin presión | Une motivation en douceur |
