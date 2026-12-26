# Local Android testing (emulator, no EAS, no signing secrets)

This guide builds an installable **release** APK on your machine, with the JS bundle embedded. The APK talks to a **local** API on the host, and you install it on an Android emulator. It uses no EAS cloud, no upload keystore and no production database.

> The local build allows cleartext HTTP so that it can reach `http://10.0.2.2`. This is enabled **only** when `LOCAL_ANDROID_CLEARTEXT=true` is set, through the config plugin `apps/mobile/plugins/with-local-cleartext.js`.
> `app.config.ts` refuses to combine it with `APP_ENV=production` or an `https` API URL. Store builds (EAS) never set it, so they keep cleartext disabled.

## 1. Start the API against LocalDB (never production)

Use a **non-Development** environment name. .NET only loads user secrets, which may hold the production connection string, in `Development`.
Always pass the LocalDB connection string explicitly.

```bash
cd backend
dotnet build GentleLanguages.Api
cd GentleLanguages.Api/bin/Debug/net10.0
unset DOTNET_ENVIRONMENT
export ASPNETCORE_ENVIRONMENT=LocalTest
export Database__Provider=sqlserver
export Database__MigrateOnStartup=true   # first run only; set it to false afterwards
export Database__SeedOnStartup=false
export Content__DistPath="$(git rev-parse --show-toplevel)/content/dist" Content__AutoImport=true Content__ServeDraft=true
export Ai__Provider=none Speech__Provider=none Billing__Mode=sandbox
export App__RequireEmailVerification=false
dotnet GentleLanguages.Api.dll --urls http://localhost:5090 \
  "--ConnectionStrings:Default=Server=(localdb)\\MSSQLLocalDB;Database=GentleLanguagesLocal;Trusted_Connection=True;TrustServerCertificate=True"
```

Before any migration runs, check the log. It must show `Hosting environment: LocalTest`, and the database must be `(localdb)\MSSQLLocalDB`.
Build the content first if `content/dist` is missing: `npx tsx scripts/content/build.ts`.
The emulator reaches the host's `localhost:5090` as `http://10.0.2.2:5090`.

## 2. Build the release APK

The native folders `apps/mobile/android` and `apps/mobile/ios` are generated and git-ignored.

```bash
cd apps/mobile
export APP_BUNDLE_ID=de.gentlegroup.languages.local      # separate app id, can be installed next to a store build
export EXPO_PUBLIC_APP_NAME="Gentlingo (Local)"
export EXPO_PUBLIC_API_URL=http://10.0.2.2:5090
export LOCAL_ANDROID_CLEARTEXT=true
npx expo prebuild -p android --clean --no-install
git checkout package.json        # prebuild rewrites the android/ios scripts; keep the repo version

cd android
export JAVA_HOME="/c/Program Files/Android/Android Studio/jbr"
export ANDROID_HOME="$LOCALAPPDATA/Android/Sdk"
NODE_ENV=production ./gradlew assembleRelease -PreactNativeArchitectures=x86_64 --no-daemon
# -> app/build/outputs/apk/release/app-release.apk (signed with the debug keystore)
```

**Windows path-length workaround.** The default NDK CMake 3.22.1 ships ninja 1.10.2, which fails on long paths with `ninja: error: mkdir(...): No such file or directory`.
To fix it, install CMake 3.31.6 (SDK Manager → SDK Tools → CMake) and add it to the git-ignored `android/local.properties`:

```properties
sdk.dir=C\:\\Users\\<you>\\AppData\\Local\\Android\\Sdk
cmake.dir=C\:\\Users\\<you>\\AppData\\Local\\Android\\Sdk\\cmake\\3.31.6
```

Then delete any stale `node_modules/**/android/.cxx` folders and build again. A `subst` drive does not help, because Gradle and Node resolve the real path.

## 3. Install and run on the emulator

```bash
"$ANDROID_HOME/emulator/emulator" -avd Pixel_10_Pro_XL &      # or start it from Android Studio
adb wait-for-device
adb install -r app/build/outputs/apk/release/app-release.apk
adb shell monkey -p de.gentlegroup.languages.local -c android.intent.category.LAUNCHER 1
adb exec-out screencap -p > ../../../scratch/android-home.png
```

## 4. Test account

Register in the app, or use a local test account:

- Email: `<local-test-account>@localhost.test`
- Password: `<see scratch/ (git-ignored); never commit it>`

Accounts exist only in your LocalDB database.

## Checklist

Check each of these:

- login
- home (goal ring, streak)
- start a lesson and answer exercises
- review session
- switch the UI language in Settings
- log out and back in
