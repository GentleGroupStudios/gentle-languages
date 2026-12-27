import * as Device from 'expo-device';
import { Platform } from 'react-native';

import { apiBase } from '@/config/env';
import { usePreferences } from '@/stores/preferences';
import { useSession } from '@/stores/session';
import { ApiClient } from './client';
import { createEndpoints } from './endpoints';
import { tokenStore } from './tokens';

export const apiClient = new ApiClient({
  baseUrl: apiBase,
  tokenStore,
  web: Platform.OS === 'web',
  // "Google Pixel 10 Pro XL" instead of the HTTP library's user agent (okhttp/…) in Account › Signed-in devices
  deviceName: Platform.OS === 'web' ? null : [Device.manufacturer, Device.modelName].filter(Boolean).join(' ') || Device.deviceName || null,
  getLanguage: () => usePreferences.getState().settings.interfaceLanguage,
  onAuthChange: (auth, reason) => useSession.getState().setAuth(auth, reason),
});

export const api = createEndpoints(apiClient);

export * from './errors';
