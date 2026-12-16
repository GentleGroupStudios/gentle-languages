import { Platform } from 'react-native';

/** Runtime configuration (EXPO_PUBLIC_* are inlined at build time). */
const trim = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

function defaultApiUrl(): string {
  // Android emulators reach the host machine via 10.0.2.2.
  return Platform.OS === 'android' ? 'http://10.0.2.2:5080' : 'http://localhost:5080';
}

export const env = {
  appName: trim(process.env.EXPO_PUBLIC_APP_NAME) ?? 'Gentle Languages',
  apiUrl: (trim(process.env.EXPO_PUBLIC_API_URL) ?? defaultApiUrl()).replace(/\/+$/, ''),
  appleSignIn: process.env.EXPO_PUBLIC_APPLE_SIGN_IN === 'true',
  google: {
    webClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID),
    iosClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
    androidClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID),
  },
  revenueCat: {
    ios: trim(process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY),
    android: trim(process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY),
  },
  supportEmail: trim(process.env.EXPO_PUBLIC_SUPPORT_EMAIL),
} as const;

export const apiBase = `${env.apiUrl}/api/v1`;

export function googleClientIdForPlatform(): string | undefined {
  if (Platform.OS === 'ios') return env.google.iosClientId;
  if (Platform.OS === 'android') return env.google.androidClientId;
  return env.google.webClientId;
}

export const isGoogleConfigured = () => !!googleClientIdForPlatform();
export const revenueCatKey = () =>
  Platform.OS === 'ios' ? env.revenueCat.ios : Platform.OS === 'android' ? env.revenueCat.android : undefined;
