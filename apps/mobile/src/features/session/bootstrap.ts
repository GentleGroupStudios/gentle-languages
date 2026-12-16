import { api, apiClient } from '@/api';
import { isNetworkError } from '@/api/errors';
import { applyMe, cachedMe, cacheMe } from '@/api/hooks';
import { queryClient } from '@/api/queryClient';
import { storage } from '@/features/offline/storage';
import { usePreferences } from '@/stores/preferences';
import { useSession } from '@/stores/session';

/**
 * Cold start: restore the session from the refresh token (secure store / httpOnly cookie).
 * Offline with a cached profile → signed in "offline" so downloaded lessons stay usable.
 */
export async function bootstrapSession(): Promise<void> {
  const set = useSession.getState().setBooted;
  const cached = await cachedMe().catch(() => null);
  try {
    const ok = await apiClient.refresh();
    if (!ok) {
      await cacheMe(null);
      set({ status: 'signedOut' });
      return;
    }
    const me = await api.me.get();
    applyMe(me);
    set({ status: 'signedIn', me });
  } catch (e) {
    if (isNetworkError(e) && cached) {
      usePreferences.getState().setSettings(cached.settings);
      set({ status: 'signedIn', me: cached, offline: true });
      return;
    }
    set({ status: 'signedOut' });
  }
}

/** After login/register/guest: load the profile and switch the app to signed-in. */
export async function completeSignIn() {
  const me = await api.me.get();
  applyMe(me);
  useSession.getState().setBooted({ status: 'signedIn', me });
  return me;
}

/** Sign out locally (and on the server when reachable); clears all user data on this device. */
export async function signOut() {
  await api.auth.logout();
  await clearLocalUserData();
}

export async function clearLocalUserData() {
  queryClient.clear();
  await storage.clear().catch(() => {});
  usePreferences.getState().reset();
  useSession.getState().setBooted({ status: 'signedOut', me: null });
}

/** React to session expiry signalled by the API client. */
useSession.subscribe((s, prev) => {
  if (prev.status === 'signedIn' && s.status === 'signedOut') {
    queryClient.clear();
    void cacheMe(null);
  }
});
