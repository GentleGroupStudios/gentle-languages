# Deployment

| Part | Target | How |
|---|---|---|
| API (ASP.NET Core, .NET 10) | MonsterASP.NET site `site117704` → `gentle-languages.tryasp.net` | Web Deploy, self-contained win-x86 (`scripts/deploy-backend.ps1`; the app pool is 32-bit) |
| Database | MonsterASP SQL Server `db87713` on `db87713.databaseasp.net` | EF Core migrations, applied by reviewed idempotent script |
| Learner web app | Vercel (existing connection) | Expo web export of `apps/mobile` |
| Admin app | Vercel (separate project) | Vite build of `apps/admin` |
| iOS / Android | App Store / Google Play | EAS Build + Submit (needs owner accounts) |

Nothing is deployed automatically. Every production step below is run by the owner (or with the owner's explicit approval).

## 1. Secrets and configuration

No secret is stored in git. Each lives in one place only:

| Secret | Where |
|---|---|
| SQL connection string (password) | Server: `appsettings.Production.json` next to the deployed app (create from `backend/GentleLanguages.Api/appsettings.Production.example.json`). Local: `dotnet user-secrets`. |
| `Jwt:SigningKey` (≥ 32 random chars) | Server `appsettings.Production.json`. The API refuses to start in Production without it. |
| Web Deploy password | `MONSTERASP_DEPLOY_PASSWORD` environment variable when running the deploy script (value from the `.publishSettings` file, which is git-ignored). |
| Anthropic API key (AI tutor, writing feedback) | Server `Ai:ApiKey` with `Ai:Provider=anthropic`. Optional. |
| Azure Speech key + region | Server `Speech:Key`, `Speech:Region`, `Speech:Provider=azure`. Optional. |
| SMTP credentials | Server `Email:*`. Without them, verification and reset emails are not sent (logged as skipped). |
| Google client ids | Mobile build env (`EXPO_PUBLIC_*`) — public by design. |

**No billing.** Gentlingo is completely free (decision of 2026-12-27). There is no RevenueCat, no store products and no `Billing` section any more. Obsolete keys that can be deleted from the server's `appsettings.Production.json` if present (they are ignored): `Billing:*` (`Mode`, `RevenueCatSecretKey`, `WebhookAuthorization`, `EntitlementId`, `FreeOfflineChapters`, `MonetizationEnabled`), `Ai:FreeDailyMessages`, `Ai:PremiumDailyMessages`, `Ai:FreeDailyWritingEvaluations`, `Ai:PremiumDailyWritingEvaluations`. The per-user AI fair-use limits are now `Ai:DailyMessages` (default 200) and `Ai:DailyWritingEvaluations` (default 50), the same for every user. The mobile env keys `EXPO_PUBLIC_REVENUECAT_*` are not needed.

`appsettings.Production.json` survives deployments because the publish profile uses `SkipExtraFilesOnServer`. Upload it once with the MonsterASP file manager (or FTP).

## 2. Database

Remote access works through the public host name `db87713.public.databaseasp.net` (Encrypt=True; TrustServerCertificate=True). The internal name `db87713.databaseasp.net` is reachable only from the hosting network.

**First production setup (done 2026-12-26):** the reviewed idempotent script was applied to the empty database (64 tables), the API was deployed, and the content was imported from a developer machine with `GentleLanguages.Api.exe import-content` (64-bit build, `ASPNETCORE_ENVIRONMENT=Production`, run from `backend/GentleLanguages.Api` so it reads the local, git-ignored `appsettings.Production.json`). Startup auto-import is switched **off** on the server (`Content:AutoImport=false`): the 32-bit app pool on the shared plan recycled the process during the large first import. Import content updates the same way (from a developer machine), or switch the app pool to 64-bit first. Known issue: the CLI import writes all data but does not finalize its `ContentImportJobs` record (status stays "running").

**Recommended procedure (reviewed script):**
1. Generate the script: `dotnet ef migrations script --idempotent -p backend/GentleLanguages.Infrastructure -s backend/GentleLanguages.Api -o scripts/db/migrate-idempotent.sql` (already generated for `InitialCreate`).
2. Review it. The initial migration only creates tables (64 `CREATE TABLE`, no `DROP`). It does not touch tables that existed before, but if the database already contains tables with the same names (e.g. `AspNetUsers` from an earlier app), stop and resolve that first.
3. Back up the database in the MonsterASP control panel.
4. Run the script in the MonsterASP SQL web manager (or SSMS if remote access is enabled for your IP).
5. Start the API; it seeds reference data (languages, 12 courses, roles, achievements, quests, plans, feature flags) idempotently and imports content packages automatically (`Content:AutoImport=true`).

**Alternative:** set `Database:MigrateOnStartup=true` in `appsettings.Production.json` for one deployment, then set it back to `false`.

Future migrations: always review the generated script before applying it; never apply a migration that drops columns or tables holding user data without a data-migration plan and backup.

## 3. API deployment

```powershell
$env:MONSTERASP_DEPLOY_PASSWORD = '<from the .publishSettings file>'
./scripts/deploy-backend.ps1            # builds content, runs tests, publishes via Web Deploy
./scripts/deploy-backend.ps1 -WhatIf    # local folder publish to artifacts/api only (no upload)
```

The script uses `backend/GentleLanguages.Api/Properties/PublishProfiles/MonsterASP.template.pubxml` (site, URL and user name from the existing profile, without the password). It publishes **self-contained** for win-x86 (the MonsterASP app pool runs 32-bit; win-x64 fails with HTTP 500.32), so it works regardless of the .NET runtime installed on the host (≈150 MB). App offline (`app_offline.htm`) is used during the upload.

Visual Studio alternative: import the existing `.publishSettings` file (Publish → Import profile) and publish `GentleLanguages.Api`; set *Deployment mode: Self-contained*, *Target runtime: win-x86*.

**Verify after deploying:**
- `GET https://gentle-languages.tryasp.net/api/health` → `{"status":"healthy", …}`
- `GET /api/health/ready` → 200 (database reachable)
- `node scripts/smoke-test.mjs https://gentle-languages.tryasp.net` → all checks pass (creates and deletes a guest account)

**First administrator:** set `Bootstrap:AdminEmail` and `Bootstrap:AdminPassword` in `appsettings.Production.json`, start once, then remove both values. (Or run `GENTLE_ADMIN_PASSWORD=… GentleLanguages.Api.exe create-admin you@example.com` on a machine that can reach the database.) No default administrator exists.

**HTTPS:** enable the free certificate for the site in the MonsterASP panel, then set `App:HttpsRedirect=true`. Mobile release builds must use the `https://` URL.

### Rollback

- Web Deploy keeps a backup (`EnableMSDeployBackup`); restore it from the MonsterASP panel, or redeploy the previous git commit with the script.
- Migrations are forward-only. To roll back a schema change, restore the database backup taken in step 2.3, or apply a reviewed down-script: `dotnet ef migrations script <current> <previous> -p … -s …`.

## 4. Learner web app (Vercel)

Vercel project settings for `apps/mobile`:
- Root directory: `apps/mobile`
- Build command: `npx expo export --platform web`
- Output directory: `dist`
- Environment: `EXPO_PUBLIC_API_URL=https://gentle-languages.tryasp.net` (and the optional `EXPO_PUBLIC_*` values from `apps/mobile/.env.example`)

`apps/mobile/vercel.json` rewrites unknown paths to the SPA entry so direct navigation to routes works, and sets security headers. Add the Vercel domain to the API's `Cors:Origins`.

## 5. Admin app (Vercel, second project)

- Root directory: `apps/admin`, build `npm run build`, output `dist`.
- `apps/admin/vercel.json` proxies `/api/*` to the API, so the admin and API share an origin. This lets the httpOnly refresh cookie (SameSite=Strict) work and keeps tokens out of browser storage. Update the destination URL there if the API domain changes.
- The admin sets `noindex`. Restrict the Vercel project with Vercel password protection or SSO if available.

## 6. Mobile builds (EAS)

Requires the owner's Expo account, Apple Developer Program membership and Google Play Console account.

```bash
cd apps/mobile
npx eas login
npx eas init                       # creates the EAS project id → set EAS_PROJECT_ID
npx eas build --profile preview --platform android   # internal test APK
npx eas build --profile production --platform all    # store builds (AAB / IPA)
npx eas submit --platform ios|android                 # only after explicit approval
```

Profiles (`apps/mobile/eas.json`): `development` (dev client), `preview` (internal distribution), `production` (auto-incremented build numbers). Signing credentials are managed by EAS or supplied by the owner; none are invented or stored in the repo.

## 7. Monitoring

- Health: `/api/health`, `/api/health/live`, `/api/health/ready` (use an uptime monitor on `/ready`).
- Logs: Serilog to stdout; on IIS enable `stdoutLogEnabled` in `web.config` temporarily for troubleshooting. Request logs never include query strings, bodies or tokens.
- Admin → System shows environment, version, database reachability, pending migrations, provider configuration and content versions.
- Admin → AI usage shows daily tokens and cost; `Ai:GlobalDailyCostLimitUsd` is a hard daily stop.
