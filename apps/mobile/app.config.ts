import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Dynamic Expo config. All values that differ between environments come from EXPO_PUBLIC_* / build env vars
 * (see .env.example and eas.json). Nothing secret belongs here: EXPO_PUBLIC_* values are embedded in the bundle.
 */
const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME?.trim() || 'Gentlingo';
const BUNDLE_ID = process.env.APP_BUNDLE_ID?.trim() || 'de.gentlegroup.languages';
const EAS_PROJECT_ID = process.env.EAS_PROJECT_ID?.trim() || undefined;
const VERSION = process.env.APP_VERSION?.trim() || '1.0.0';

/**
 * LOCAL TEST BUILDS ONLY: LOCAL_ANDROID_CLEARTEXT=true lets an Android release build talk to a plain-HTTP API on the
 * developer machine (emulator: http://10.0.2.2:5090). Never set it for store builds; it is refused together with
 * APP_ENV=production or an https API URL. See docs/LOCAL_ANDROID_TESTING.md.
 */
const LOCAL_CLEARTEXT = process.env.LOCAL_ANDROID_CLEARTEXT === 'true';
if (LOCAL_CLEARTEXT && (process.env.APP_ENV === 'production' || process.env.EXPO_PUBLIC_API_URL?.startsWith('https://'))) {
  throw new Error('LOCAL_ANDROID_CLEARTEXT is for local test builds against an http:// API only, never for production/store builds.');
}

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: APP_NAME,
  slug: 'gentle-languages',
  version: VERSION,
  orientation: 'default',
  icon: './assets/images/icon.png',
  scheme: 'gentlelanguages',
  userInterfaceStyle: 'automatic',
  runtimeVersion: { policy: 'appVersion' },
  ...(EAS_PROJECT_ID ? { updates: { url: `https://u.expo.dev/${EAS_PROJECT_ID}` } } : {}),
  ios: {
    bundleIdentifier: BUNDLE_ID,
    supportsTablet: true,
    usesAppleSignIn: process.env.EXPO_PUBLIC_APPLE_SIGN_IN === 'true',
    infoPlist: {
      NSMicrophoneUsageDescription:
        'Gentlingo uses the microphone only while you record a speaking exercise, so you can hear yourself and get pronunciation feedback.',
      NSSpeechRecognitionUsageDescription:
        'Speech recognition is used to check what you said in speaking exercises.',
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: BUNDLE_ID,
    adaptiveIcon: {
      backgroundColor: '#1F5660',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    permissions: ['android.permission.RECORD_AUDIO', 'android.permission.POST_NOTIFICATIONS'],
    blockedPermissions: ['android.permission.ACCESS_FINE_LOCATION', 'android.permission.ACCESS_COARSE_LOCATION'],
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'single',
    bundler: 'metro',
    favicon: './assets/images/favicon.png',
    name: APP_NAME,
    shortName: 'Gentlingo',
    themeColor: '#1F5660',
    backgroundColor: '#FBF3E6',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#FBF3E6',
        image: './assets/images/splash-icon.png',
        imageWidth: 96,
        dark: { backgroundColor: '#1C1412', image: './assets/images/splash-icon.png' },
      },
    ],
    'expo-sqlite',
    'expo-secure-store',
    [
      'expo-audio',
      {
        microphonePermission:
          'Gentlingo uses the microphone only while you record a speaking exercise, so you can hear yourself and get pronunciation feedback.',
      },
    ],
    'expo-localization',
    [
      'expo-notifications',
      { color: '#1F5660', defaultChannel: 'reminders' },
    ],
    'expo-apple-authentication',
    'expo-web-browser',
    'expo-sharing',
    ...(LOCAL_CLEARTEXT ? ['./plugins/with-local-cleartext'] : []),
  ],
  experiments: {
    typedRoutes: false,
    reactCompiler: true,
  },
  extra: {
    ...(EAS_PROJECT_ID ? { eas: { projectId: EAS_PROJECT_ID } } : {}),
    router: {},
  },
});
