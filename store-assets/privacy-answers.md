<!-- DRAFT: based on STORE_RELEASE_CHECKLIST.md §6 and the code as of 2026-12-26. Before you submit, check it against the build and the final
     privacy policy, and have it legally reviewed. If a provider is not used in the submitted build, drop the rows marked (AI) or (speech).
     Gentlingo is completely free (no subscription, no in-app purchases, no ads), so no purchase data is collected. -->

# App privacy (Apple) and Data safety (Google Play): Gentlingo 1.0

Key facts used for every answer:

- **No tracking.** No ads, no advertising identifiers, no third-party analytics or crash-reporting SDK. Data is not shared with data brokers and is not linked with data from other companies' apps or websites.
- **Not sold.** No data is used for advertising.
- **No purchases.** The app is free, with no in-app purchases or subscriptions, so no purchase or payment data exists.
- **Encrypted in transit** (HTTPS only).
- **Deletion:** in the app (Profile → Privacy → Delete account), plus a web request route at the account-deletion URL. **Export:** Profile → Privacy → Export data (JSON).
- **Guest mode:** learning without an account is possible. A guest gets a server-side anonymous ID, but no email is collected.
- **Processors:** hosting provider; Anthropic (AI); Microsoft Azure (speech); email provider (verification and password-reset emails); Expo / Apple / Google push services (reminders).

## Apple: App Privacy ("nutrition label")

Answer "Yes, we collect data". For every type below, the answers are: **Linked to the user: Yes · Used for tracking: No**.

| Apple data type | Collected? | Purpose(s) | Notes |
|---|---|---|---|
| Contact Info → Email Address | Yes (registered accounts) | App Functionality | Sign-in, verification, password reset. Not for marketing unless the user opts in to marketing email. If marketing email ships, also tick "Developer's Advertising or Marketing". |
| Contact Info → Name | Yes | App Functionality | Display name (can be a nickname). Shown on the opt-in leaderboard. |
| User Content → Other User Content | Yes | App Functionality | Exercise answers, written texts, custom word lists, feedback and support messages. |
| User Content → Customer Support | Yes | App Functionality | Support and feedback forms. |
| User Content → Audio Data | (speech) Yes | App Functionality | Only while recording a speaking exercise. Processed by Azure for pronunciation feedback and not stored. Apple still counts transient collection; answer Yes if the feature ships. |
| User Content → Other (AI chat messages) | (AI) Yes | App Functionality | AI tutor messages, deleted after [180] days or earlier by the user. |
| Identifiers → User ID | Yes | App Functionality | Account ID (also for guests). |
| Identifiers → Device ID | Yes | App Functionality | Push token for reminders (only if notifications are allowed). |
| Usage Data → Product Interaction | Yes | App Functionality | Learning progress, XP, streaks and statistics shown to the user. Not used for analytics or ads. |
| Diagnostics → Other Diagnostic Data | Yes | App Functionality | Server request logs with IP address for security and abuse prevention, kept [30] days. Apple does not list IP as a type of its own; it is declared here. |

**Not collected:** Location (precise or coarse; Android location permissions are explicitly blocked), Contacts, Health and Fitness, Purchases (no in-app purchases), Financial Info, Browsing or Search History, Sensitive Info, Photos or Videos, Advertising Data, Crash Data (no crash SDK), Performance Data.

**Privacy policy URL:** `https://gentlingo.gentlegroup.de/privacy/` (localized: https://gentlingo.gentlegroup.de/{de,tr,bs,es,fr}/privacy/; account deletion: https://gentlingo.gentlegroup.de/delete-account/) (from `docs/legal/privacy.*.md` after legal review).

## Google Play: Data safety form

- Does your app collect or share any of the required user data types? **Yes.**
- Is all user data encrypted in transit? **Yes.**
- Do you provide a way for users to request that their data be deleted? **Yes** (in-app, plus the account-deletion URL `[https://your-domain/delete-account]`).
- Data shared with third parties: **No.** Processors acting on our behalf (hosting, Anthropic, Azure, email) count as service providers, which Google's definition does not treat as "sharing". **[Owner/legal: confirm this.]**

| Play category → type | Collected | Shared | Required or optional | Purposes | Ephemeral? |
|---|---|---|---|---|---|
| Personal info → Email address | Yes | No | Optional (guests need no email) | Account management, App functionality | No |
| Personal info → Name | Yes | No | Optional | Account management, App functionality | No |
| Personal info → User IDs | Yes | No | Required | Account management, App functionality | No |
| Messages → Other in-app messages | (AI) Yes | No | Optional | App functionality | No |
| Audio → Voice or sound recordings | (speech) Yes | No | Optional | App functionality | **Yes**, processed in memory and not stored |
| App activity → App interactions | Yes | No | Required | App functionality | No |
| App activity → Other user-generated content | Yes | No | Optional | App functionality | No |
| App info and performance → Diagnostics | Yes | No | Required | App functionality, Fraud prevention / security | No |
| Device or other IDs | Yes (push token) | No | Optional | App functionality | No |

**Not collected:** financial info (including purchase history), location, contacts, calendar, photos and videos, files and docs, health and fitness, web browsing, installed apps, SMS and call logs, advertising ID.

## Other questionnaires

**Google Play: Ads:** "Does your app contain ads?" → **No.**

**Google Play: Target audience:** 13–15, 16–17 and 18+ (recommended; the privacy policy draft sets a minimum age of [16 / with parental consent]). **Do not** select under-13 age groups unless the owner decides to support children: that triggers the Families policy and additional requirements. **[Owner decision]**

**Google Play: Content rating (IARC):** Category "Reference, News, or Educational". No violence, sexuality, profanity, drugs or gambling. User interaction: users can **not** chat with each other. The leaderboard shows other users' display names (opt-in). The AI tutor (if enabled) is an AI chat restricted to language practice; answer the "AI-generated content" question honestly. Digital purchases: **No**. Expected rating: PEGI 3 / Everyone (USK 0). The AI chat may lead to a "Users interact" or "AI" descriptor.

**Apple: Age rating (current questionnaire):** answer "None" for all violence, sexual content, profanity, horror, alcohol/drugs, gambling and medical items.
- Unrestricted web access: **No** (in-app browser only for our legal pages).
- User-generated content shared with other users: **No** (only the opt-in leaderboard name).
- Messaging and chat between users: **No**.
- AI chatbot / generated content: **Yes** if the AI tutor ships. Describe it as an educational tutor with content filtering and daily limits.
- Expected result: 4+ without AI. With the AI tutor, Apple may assign 9+ or 13+ depending on its current questionnaire. Accept whatever the questionnaire gives.

**Apple: Export compliance:** uses only exempt encryption (HTTPS) → `ITSAppUsesNonExemptEncryption = false` is already set in `app.config.ts`.
