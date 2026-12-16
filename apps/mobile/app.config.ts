import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Dynamic Expo config. All values that differ between environments come from EXPO_PUBLIC_* / build env vars
 * (see .env.example and eas.json). Nothing secret belongs here: EXPO_PUBLIC_* values are embedded in the bundle.
 */
const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME?.trim() || 'Gentle Languages';
const BUNDLE_ID = process.env.APP_BUNDLE_ID?.trim() || 'de.gentlegroup.languages';
const EAS_PROJECT_ID = process.env.EAS_PROJECT_ID?.trim() || undefined;
const VERSION = process.env.APP_VERSION?.trim() || '1.0.0';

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
        'Gentle Languages uses the microphone only while you record a speaking exercise, so you can hear yourself and get pronunciation feedback.',
      NSSpeechRecognitionUsageDescription:
        'Speech recognition is used to check what you said in speaking exercises.',
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: BUNDLE_ID,
    adaptiveIcon: {
      backgroundColor: '#1E5A55',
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
    shortName: 'Gentle',
    themeColor: '#1E5A55',
    backgroundColor: '#FBF8F3',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#FBF8F3',
        image: './assets/images/splash-icon.png',
        imageWidth: 96,
        dark: { backgroundColor: '#111615', image: './assets/images/splash-icon.png' },
      },
    ],
    'expo-sqlite',
    'expo-secure-store',
    [
      'expo-audio',
      {
        microphonePermission:
          'Gentle Languages uses the microphone only while you record a speaking exercise, so you can hear yourself and get pronunciation feedback.',
      },
    ],
    'expo-localization',
    [
      'expo-notifications',
      { color: '#1E5A55', defaultChannel: 'reminders' },
    ],
    'expo-apple-authentication',
    'expo-web-browser',
    'expo-sharing',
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
