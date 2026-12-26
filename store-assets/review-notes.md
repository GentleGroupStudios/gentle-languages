<!-- DRAFT. Paste into App Store Connect → App Review Information → Notes, and Play Console → App content → App access.
     Replace every [placeholder] and delete the optional paragraphs that do not apply to the submitted build. -->

# App Review notes: Gentlingo 1.0

## Demo account

- Email: `[review-demo@your-domain]`
- Password: `[password]`

The account is registered and its email is verified. It is enrolled in **German for English speakers (de-en)** and has completed lessons and reviews, so the home screen, review queue, statistics and achievements show real data. **[Owner: create this account on the production server through the app — not by editing the database — and complete a few lessons with it before you submit.]**

You can also tap "Try without an account" on the welcome screen to try the app as a guest.

## What the app does

Gentlingo is a language-learning app with six languages: English, German, Turkish, Bosnian, Spanish and French. You can learn any of them from any other (30 course pairs). The interface and all explanations appear in the learner's own language.

- **Courses:** CEFR levels A1–C1 → chapters → units → short lessons (vocabulary, grammar, dialogue, reading, listening and review lessons) with 70 exercise types. There is a placement test, plus chapter and level tests.
- **Reviews:** spaced repetition (FSRS) for vocabulary (Learn → Review), a mistakes list, favourites and custom word lists.
- **Motivation:** daily goal, streak, XP, quests, badges and statistics. The weekly leaderboard is opt-in and shows only display name and XP.
- **Offline:** chapters can be downloaded. Progress is stored locally and synced later.
- **Audio:** uses on-device text-to-speech. If cloud speech is enabled on our server, it uses server-side neural voices instead (see below).
- **Account:** email registration, guest mode, data export and **in-app account deletion** (Profile → Privacy → Delete account).

## Optional features (keep only what applies to this build)

- **AI tutor** *(only if `Ai:Provider=anthropic` is configured)*: text chat, role-play and writing feedback, adapted to the learner's level, with daily limits. Requests go to our server, which calls Anthropic's API. Content is limited to the language-learning context. If the feature is disabled, the AI Tutor tab shows that it is unavailable.
- **Pronunciation feedback** *(only if `Speech:Provider=azure` is configured)*: recording starts only when the learner taps the microphone in a speaking exercise. The audio is sent to Microsoft Azure Speech for assessment and is not stored. Without the feature, speaking exercises use self-rating and can be skipped.
- **Subscription "Gentlingo Premium"** *(only if `Billing:MonetizationEnabled=true`)*: monthly or annual auto-renewing subscription (`gentle_premium_monthly`, `gentle_premium_annual`). It adds unlimited offline chapters and higher daily AI limits. All lessons stay usable without it. Purchases use StoreKit / Google Play Billing via RevenueCat. Restore purchases is available under Profile → Subscription.

If a provider is not configured, the related feature is shown as unavailable. Nothing is simulated.

## Things to know

- **No ads.** No tracking across apps, no advertising identifiers.
- **Certificates:** in-app certificates confirm only that in-app assessments were completed. They are **not** official language qualifications, and the app says so wherever they appear.
- **Course content** is new and still being refined.
- **Sign-in options:** [email only | email + Sign in with Apple + Google]. Sign in with Apple is offered whenever Google sign-in is offered.
- **Encryption:** standard HTTPS only (`ITSAppUsesNonExemptEncryption = false`).
- **Contact during review:** [name, phone, email].
