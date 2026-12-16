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
  getLanguage: () => usePreferences.getState().settings.interfaceLanguage,
  onAuthChange: (auth, reason) => useSession.getState().setAuth(auth, reason),
});

export const api = createEndpoints(apiClient);

export * from './errors';
