# Store release checklist

Legend: ☐ open · ☑ done · **[Owner]** needs the project owner's account, decision or legal approval. Nothing is submitted or published without explicit authorization.

Public app name: **Gentlingo** (decided 2026-12-26). Step-by-step upload instructions: [store-assets/SUBMISSION_GUIDE.md](store-assets/SUBMISSION_GUIDE.md).

Store requirements change. Re-check the current Apple App Store Review Guidelines, App Store Connect screenshot specifications and Google Play policies right before submission. The sizes below were current at the time of writing.

## 1. Accounts and legal — [Owner]
- ☐ Apple Developer Program membership (organization), App Store Connect access, agreements, tax and banking.
- ☐ Google Play Console developer account (organization), payments profile; identity verification completed.
- ☐ Expo account and EAS project (`npx eas init`) → `EAS_PROJECT_ID`.
- ☑ Final app name chosen: **Gentlingo** (default of `EXPO_PUBLIC_APP_NAME`). Only a quick store search was done; no existing language app with that name was found.
- ☐ Trademark search (EUIPO/DPMA/USPTO/WIPO) and domain for "Gentlingo"; reserve the name by creating the App Store Connect record early.
- ☐ Bundle id / package name confirmed (`APP_BUNDLE_ID`, default `de.gentlegroup.languages`; deliberately not renamed to Gentlingo; it cannot be changed after the first upload).
- ☐ Privacy policy and terms reviewed by a lawyer; placeholders in `docs/legal/*.md` filled (company, address, contact, age, retention). Remove the DRAFT banner only after review.
- ☐ Public URLs for privacy policy, terms, support and **account deletion** (e.g. pages on the website) — required by both stores.
- ☐ Data processing agreements with processors (hosting, Anthropic, Microsoft Azure, RevenueCat, email provider) and an EU transfer mechanism where needed.
- ☐ Course content reviewed by qualified speakers for each target language before marketing claims about quality. Currently all content is draft (see CONTENT_COVERAGE.md).

## 2. Production backend
- ☐ API deployed with HTTPS and `appsettings.Production.json` (DEPLOYMENT.md). `/api/health/ready` returns 200.
- ☐ Database migrated from the reviewed script, with a backup taken beforehand.
- ☐ First SuperAdministrator created; bootstrap values removed from config.
- ☐ SMTP configured and `App:RequireEmailVerification=true`.
- ☐ Decide which optional providers ship at launch: AI tutor (Anthropic), speech (Azure), billing (RevenueCat). Unconfigured features show as unavailable; nothing is faked.
- ☐ `node scripts/smoke-test.mjs https://<api>` passes against production.

## 3. Subscriptions — [Owner] if monetization ships
- ☐ Products created in App Store Connect and Play Console: `gentle_premium_monthly`, `gentle_premium_annual` (7-day trial optional), with prices per territory.
- ☐ RevenueCat project with entitlement `premium`, offerings, the iOS and Android public SDK keys (mobile env) and a secret key plus webhook authorization (server).
- ☐ Sandbox purchases tested on both platforms with sandbox/test accounts, including restore purchases and cancellation.
- ☐ Paywall shows price, period, trial terms, auto-renewal notice, and links to terms and privacy (Apple 3.1.2).
- ☐ If monetization is not ready: set `Billing:MonetizationEnabled=false` so no purchase UI appears.

## 4. Apple App Store
- ☑ App icon 1024×1024 PNG, no transparency: `store-assets/marketing/brand/png/icon-1024.png` (Gentlingo mark, 2026-12-26).
- ☑ iPhone 6.9" screenshots 1290×2796, 8 per locale (en, de, tr, bs, es, fr), framed + raw: `store-assets/ios/<lang>/screenshots/`. Captured from the real web build with real progress on a local LocalDB API; no AI tutor or speaking screen (not enabled / needs a microphone).
- ☑ 13" iPad screenshots 2064×2752, 8 per locale, framed + raw: `store-assets/ios/<lang>/screenshots-ipad/` (tablet layout of the real web build at 1032×1376 @2). Needed while `supportsTablet: true`.
- ☑ Name (≤ 30), subtitle (≤ 30), promotional text (≤ 170), description (≤ 4000), keywords (≤ 100 bytes), what's new: drafts in `store-assets/ios/{en,de,tr,bs,es,fr}/` (limits checked by `generate-listings.cjs`). ☐ Native-speaker check per language. Bosnian is not an App Store language: use the English listing for Bosnia.
- ☐ **French (`fr`) listing:** French translations of all course content exist (2026-12-26). Do not publish it before `docs/legal/*.fr.md` have been legally reviewed.
- ☐ Support URL, marketing URL (optional), privacy policy URL.
- ☐ Age rating questionnaire (expected 4+; AI chat is filtered and educational — answer the "unrestricted web access / user-generated content" questions truthfully).
- ☐ App Privacy ("nutrition label"): answers drafted in `store-assets/privacy-answers.md` (from section 6).
- ☐ Sign in with Apple is offered if Google sign-in is offered (guideline 4.8) — configure or disable both.
- ☐ Account deletion is available in-app (Profile → Privacy → Delete account) ✔ implemented.
- ☐ Review notes: drafted in `store-assets/review-notes.md`; create the production demo account (registered, verified, with progress made in the app) and fill in the credentials.
- ☐ Export compliance: the app uses only standard HTTPS encryption (`ITSAppUsesNonExemptEncryption=false`).

## 5. Google Play
- ☑ App icon 512×512 PNG, feature graphic 1024×500: `store-assets/marketing/brand/png/`.
- ☑ Phone screenshots 1080×1920 (9:16), 8 per locale, framed + raw: `store-assets/android/<lang>/screenshots/`. ☐ 7"/10" tablet screenshots (optional).
- ☑ Short description (≤ 80), full description (≤ 4000), release notes: drafts in `store-assets/android/{en,de,tr,bs,es,fr}/`. ☐ Native-speaker check.
- ☐ **French (`fr`) listing:** French translations of all course content exist (2026-12-26). Do not publish it before `docs/legal/*.fr.md` have been legally reviewed.
- ☐ Data safety form (drafted in `store-assets/privacy-answers.md`), content rating questionnaire (IARC), target audience (not designed for children unless decided otherwise), ads declaration: **no ads**.
- ☐ Account deletion URL (web page explaining in-app deletion and a request route) — required by Play.
- ☐ Closed testing track with at least 12 testers for 14 days if the developer account is a new personal account (current Play requirement for personal accounts).
- ☐ App signing by Google Play; upload key managed by EAS.

## 6. Data inventory (for App Privacy / Data safety)
Collected and linked to the user: email address (registered accounts), display name, learning progress and answers, AI tutor messages (only when used), audio for speaking exercises (processed transiently by Azure, not stored), purchase status, device push token, approximate time zone. Diagnostics: server request logs with IP (security; 30 days). **Not collected:** location, contacts, advertising identifiers, tracking across apps. No data is sold or used for advertising. Data can be exported and deleted in-app.

## 7. Screenshots and marketing (from the real app)
- ☑ Screenshot accounts with real progress (local LocalDB, lessons/reviews completed through the API, email verified via the real link) — store-assets/README.md.
- ☐ Review demo account on production (complete lessons through the app, not by editing the DB).
- ☑ Captured with the web build at device sizes (workflow in `store-assets/README.md`). Retake after UI changes.
- ☑ Sequence and captions (localized en/de/tr/bs/es/fr), same for iPhone, iPad and Play: 1 Home / daily goal · 2 Chapter path · 3 Vocabulary review · 4 Grammar · 5 Dialogue · 6 Listening · 7 Statistics · 8 Quests & badges. AI tutor and speaking are not shown (AI is disabled in this build, so the app hides the tutor tab; speaking needs a microphone). Add an AI tutor screenshot only if AI ships.
- ☐ No mock-ups that misrepresent features; no national flags as the only language indicator.

## 8. Final checks before submission
- ☐ `dotnet test`, content validation, mobile typecheck/tests, admin build all green (CI).
- ☐ Production build tested on a physical iPhone and Android phone: onboarding, guest → registration upgrade, lesson, review, offline lesson + sync, notifications, purchase (sandbox), account deletion.
- ☐ Accessibility pass: VoiceOver/TalkBack labels, dynamic type, contrast, reduced motion.
- ☐ Version and build numbers set (EAS auto-increment for production profile).
- ☐ **[Owner]** explicit go-ahead to submit.
