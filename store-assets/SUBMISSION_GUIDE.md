# Gentlingo: store submission guide (App Store and Google Play)

Step by step: what to paste where and what to upload. Everything here is prepared in the repository. **Nothing has been submitted.** All texts are **drafts**: have a native speaker check each language before upload, and have the legal texts reviewed.

Store forms and requirements change. Recheck the current Apple and Google requirements while you work through this guide.

## 0. Your part before you start

These steps need your accounts, money or decisions. Nobody can do them for you.

1. **Developer accounts.** Apple Developer Program (organization, D-U-N-S number) and Google Play Console (organization account, identity verification, payments profile).
2. **Trademark and name check for "Gentlingo".** So far only a quick store search has been done (no existing language app found). Run a trademark search (EUIPO/DPMA/USPTO/WIPO) and register the domain. App Store names are unique: reserve the name early by creating the app record (step A1).
3. **Legal review.** Have a lawyer review `docs/legal/privacy.*.md` and `docs/legal/terms.*.md`, fill the [placeholders] (company, address, contact, minimum age, retention), then remove the DRAFT banner.
4. **Public URLs.** Both stores require these as web pages:
   - Privacy policy: `https://<your-domain>/privacy` (also per language if possible)
   - Terms: `https://<your-domain>/terms`
   - Support: `https://<your-domain>/support`, or a support email page
   - **Account deletion** (Google requires it): `https://<your-domain>/delete-account`. Explain the in-app deletion (Profile → Privacy → Delete account) and offer a request route (email or form) for people who no longer have the app.
5. **Production deploy** (DEPLOYMENT.md): API over HTTPS, database migrated, SMTP configured with `App:RequireEmailVerification=true`, `node scripts/smoke-test.mjs https://<api>` green.
6. **Decide which optional providers ship**, and set the keys on the server:
   - AI tutor: `Ai:Provider=anthropic` + `Ai:ApiKey`
   - Pronunciation and neural voices: `Speech:Provider=azure` + `Speech:Key` / `Speech:Region`
   - Subscription: `Billing:MonetizationEnabled=true` + RevenueCat (server secret, webhook) and `EXPO_PUBLIC_REVENUECAT_IOS_KEY` / `..._ANDROID_KEY` in the app build. If you are not ready, set `Billing:MonetizationEnabled=false`.

   This decision controls which optional description blocks, review notes and privacy rows you keep.
7. **EAS build and signing.** Run `npx eas-cli@latest init` (→ `EAS_PROJECT_ID`), then `eas build --profile production` for iOS and Android. EAS manages certificates and the upload key; Play App Signing manages the release key. Set `EXPO_PUBLIC_API_URL` to the production API. `EXPO_PUBLIC_APP_NAME` defaults to "Gentlingo".
8. **Demo account for review.** Register it in the production app, verify the email, enroll in "German from English" and complete a few lessons and reviews. Do this in the app, not by editing the database. Put the credentials into `review-notes.md` when you submit (do not commit them).
9. **Google Play closed testing.** New *personal* developer accounts must run a closed test with at least 12 testers for 14 days before production access. Organization accounts are currently exempt; check your account type.

## Files at a glance

| What | File |
|---|---|
| iOS texts per language (name, subtitle, promotional text, keywords, description, what's new) | `store-assets/ios/<lang>/listing.md` |
| Play texts per language (title, short and full description, release notes) | `store-assets/android/<lang>/listing.md` |
| Source of all texts and limit check | `store-assets/generate-listings.cjs` (`node store-assets/generate-listings.cjs`) |
| App icon 1024 (iOS, no transparency) | `store-assets/marketing/brand/png/icon-1024.png` |
| Play icon 512 | `store-assets/marketing/brand/png/play-icon-512.png` |
| Play feature graphic 1024×500 | `store-assets/marketing/brand/png/feature-graphic-1024x500.png` |
| iPhone 6.9" screenshots 1290×2796 (upload these) | `store-assets/ios/<lang>/screenshots/*.png` |
| iPad 13" screenshots 2064×2752 (upload these) | `store-assets/ios/<lang>/screenshots-ipad/*.png` |
| Play phone screenshots 1080×1920 (upload these) | `store-assets/android/<lang>/screenshots/*.png` |
| Raw captures without frame (backup / alternative) | `store-assets/{ios,android}/<lang>/screenshots/raw/`, `store-assets/ios/<lang>/screenshots-ipad/raw/` |
| App Review notes / App access | `store-assets/review-notes.md` |
| App Privacy and Data safety answers, age ratings | `store-assets/privacy-answers.md` |

Languages: `en` (English, primary), `de`, `tr`, `bs`, `es`, `fr`. The stores call some of these locales differently:

| Repo | App Store Connect | Play Console |
|---|---|---|
| en | English (U.S.) and/or English (U.K.) | English (United States) – en-US, optionally en-GB |
| de | German | German – de-DE |
| tr | Turkish | Turkish – tr-TR |
| bs | **not offered as a store language.** Use the English listing for Bosnia; the app itself is in Bosnian. If you want, add the Bosnian text as an alternative under Croatian, but only after a native check. | Bosnian is not offered; use the English listing (or check the current list of languages) |
| es | Spanish (Spain), optionally Spanish (Mexico) | Spanish (Spain) – es-ES, optionally es-419 |
| fr | French | French (France) – fr-FR |

Language availability changes. Check it in the console while you set up the listing.

## A. App Store Connect (iOS)

**A1. Create the app** (My Apps → +):
- Platform iOS
- Name: **Gentlingo: Learn Languages**
- Primary language: English (U.S.)
- Bundle ID: `de.gentlegroup.languages`
- SKU: e.g. `gentlingo-ios`

**A2. App Information:**
- Category: **Education** (secondary, optional: Reference)
- Content rights: the app does not contain third-party content you need rights for. Course content is authored by you; confirm this.
- Age rating: answer the questionnaire as in `privacy-answers.md` → "Apple: Age rating".
- Privacy policy URL, plus a localized URL per language if you have one.

**A3. Pricing and Availability:**
- Price: Free (in-app purchases optional).
- Countries: as you decide. EU distribution needs the DSA "trader" information (address, phone, email are shown publicly).

**A4. App Privacy:** copy the table from `privacy-answers.md`.

**A5. Subscriptions** (only if Premium ships):
- Subscription group "Gentlingo Premium" with products `gentle_premium_monthly` and `gentle_premium_annual`.
- A localized display name and description per language.
- A review screenshot of the paywall.
- Optional 7-day introductory offer.
- Because there are auto-renewing subscriptions, the description or the EULA field must link the terms of use (EULA) and the privacy policy. Add at the end of each description: "Terms of Use: https://<your-domain>/terms · Privacy: https://<your-domain>/privacy". Also append the optional `premium` block from the listing.

**A6. Version 1.0 → per localization** (paste from `ios/<lang>/listing.md`):

| App Store Connect field | Section in listing.md |
|---|---|
| Promotional Text | Promotional text |
| Description | Description (+ optional blocks for the features that ship) |
| Keywords | Keywords |
| Support URL / Marketing URL | your URLs |
| What's New | not shown for the first version; keep it for 1.0.1 |
| Name / Subtitle (App Information, per language) | Name, Subtitle |

Screenshots: under "iPhone 6.9" Display", upload `ios/<lang>/screenshots/01-…08-…png` in order. Apple uses these for the smaller iPhones too.

**iPad:** `supportsTablet` is `true`, so Apple asks for 13" iPad screenshots. Under "iPad 13" Display", upload `ios/<lang>/screenshots-ipad/01-…08-…png` (2064×2752, portrait) in order. They show the app's tablet layout (navigation sidebar, centred reading column), captured from the same build and accounts as the iPhone set. If you set `supportsTablet: false` instead, skip them.

**A7. Build:** upload the production build via EAS (`eas submit -p ios`, or Transporter). Export compliance is answered by `ITSAppUsesNonExemptEncryption=false`.

**A8. App Review Information:**
- Contact details.
- Demo account (sign-in required: Yes).
- Notes from `review-notes.md`, keeping only the paragraphs that apply.

**A9. Sign in with Apple:** if Google sign-in is offered, Sign in with Apple must be offered too (guideline 4.8). Configure both, or neither (`EXPO_PUBLIC_APPLE_SIGN_IN`, `ExternalAuth:*`).

**A10. Submit for review** only after your explicit go-ahead.

## B. Google Play Console (Android)

**B1. Create the app:**
- Name: **Gentlingo: Learn Languages**
- Default language: English (United States)
- App (not game), free
- Accept the declarations.

**B2. App content** (Policy → App content):
- Privacy policy: URL.
- Ads: **No**.
- App access: "All or some functionality is restricted" → demo account and instructions from `review-notes.md`.
- Content rating: IARC questionnaire, see `privacy-answers.md`. Category Education.
- Target audience: see `privacy-answers.md`. Do not include children under 13 unless you decide to.
- Data safety: table in `privacy-answers.md`.
- Account deletion: deletion URL.
- Government apps, financial features, health: No.
- News app: No.

**B3. Store settings:**
- Category: **Education**
- Tags: e.g. "Language learning", "Education"
- Contact email, website

**B4. Main store listing** (per language, from `android/<lang>/listing.md`):

| Play field | Section |
|---|---|
| App name | Title |
| Short description | Short description |
| Full description | Full description (+ optional blocks) |

- App icon: `marketing/brand/png/play-icon-512.png`
- Feature graphic: `marketing/brand/png/feature-graphic-1024x500.png`. It is language-neutral, so the same file works for all languages.
- Phone screenshots: `android/<lang>/screenshots/01-…08-…png` (1080×1920, 8 per language, which is the maximum).
- Tablet screenshots: only if you want the tablet badge. Optional, not prepared for Play (the iPad set in `ios/<lang>/screenshots-ipad/` has a 3:4 ratio and could be reused for a 10" tablet slot after checking Play's current tablet rules).

**B5. Monetize** (only if Premium ships): create subscriptions `gentle_premium_monthly` and `gentle_premium_annual` with base plans and prices, link them in RevenueCat, and test with license testers.

**B6. Release:**
- Personal account: Testing → Closed testing → track with at least 12 testers for 14 days, then apply for production access.
- Organization account: internal testing first, then Production → create release → upload the AAB from `eas build -p android --profile production` (or `eas submit -p android`) → release notes from "Release notes (1.0)" → review → roll out after your go-ahead.

## C. Pricing and subscription notes

- All lessons are usable without a subscription. Premium adds unlimited offline chapters (free: `Billing:FreeOfflineChapters`, currently 2) and higher daily AI limits (free 15 / premium 200 messages; free 3 / premium 50 writing evaluations; configurable under `Ai:*`).
- If the AI tutor does not ship, the main Premium benefit is offline chapters. Consider launching without monetization (`Billing:MonetizationEnabled=false`) and adding Premium in an update.
- Prices per territory are set in each console; RevenueCat reads the products from there.

## D. Final checklist on submission day

- [ ] Native-speaker check of the listing texts (all 6 languages) and the screenshot captions.
- [ ] Legal texts reviewed, DRAFT banner removed, URLs live.
- [ ] Production API live; demo account works on the production build.
- [ ] Description optional blocks and `review-notes.md` match the providers that are actually enabled.
- [ ] Screenshots still match the build (retake them after UI changes: `store-assets/README.md`).
- [ ] Physical device test (iPhone and Android): onboarding, lesson, review, offline, deletion, purchase (sandbox).
- [ ] Explicit go-ahead to submit.
