import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';

import { ApiError, NetworkError } from './errors';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // run query functions even when offline: many fall back to downloaded content
      networkMode: 'offlineFirst',
      staleTime: 60_000,
      gcTime: 30 * 60_000,
      retry: (count, error) => {
        if (error instanceof ApiError) return error.status >= 500 && count < 2;
        if (error instanceof NetworkError) return count < 1;
        return false;
      },
      refetchOnWindowFocus: true,
    },
    mutations: { networkMode: 'offlineFirst', retry: false },
  },
});

let wired = false;
/** Connect TanStack Query's online/focus managers to NetInfo and AppState (native). */
export function wireQueryManagers() {
  if (wired) return;
  wired = true;
  onlineManager.setEventListener((setOnline) =>
    NetInfo.addEventListener((s) => setOnline(s.isConnected !== false && s.isInternetReachable !== false)),
  );
  if (Platform.OS !== 'web') {
    AppState.addEventListener('change', (s) => focusManager.setFocused(s === 'active'));
  }
}
