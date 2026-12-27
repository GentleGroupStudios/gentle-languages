import { Platform } from 'react-native';

/** Publisher details (imprint / contact), shown in About. */
export const COMPANY = {
  name: 'Gentle Group',
  street: 'Girardetstraße 17',
  city: '42109 Wuppertal',
  country: 'Deutschland',
  vatId: 'DE346263022',
  taxNumber: '132/5007/3899',
  phone: '+49 175 4701892',
  email: 'office@gentlegroup.de',
} as const;

/** Runtime configuration (EXPO_PUBLIC_* are inlined at build time). */
const trim = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

function defaultApiUrl(): string {
  // Android emulators reach the host machine via 10.0.2.2.
  return Platform.OS === 'android' ? 'http://10.0.2.2:5080' : 'http://localhost:5080';
}

export const env = {
  appName: trim(process.env.EXPO_PUBLIC_APP_NAME) ?? 'Gentlingo',
  apiUrl: (trim(process.env.EXPO_PUBLIC_API_URL) ?? defaultApiUrl()).replace(/\/+$/, ''),
  appleSignIn: process.env.EXPO_PUBLIC_APPLE_SIGN_IN === 'true',
  google: {
    webClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID),
    iosClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
    androidClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID),
  },
  supportEmail: trim(process.env.EXPO_PUBLIC_SUPPORT_EMAIL) ?? COMPANY.email,
} as const;

export const apiBase = `${env.apiUrl}/api/v1`;

export function googleClientIdForPlatform(): string | undefined {
  if (Platform.OS === 'ios') return env.google.iosClientId;
  if (Platform.OS === 'android') return env.google.androidClientId;
  return env.google.webClientId;
}

export const isGoogleConfigured = () => !!googleClientIdForPlatform();
