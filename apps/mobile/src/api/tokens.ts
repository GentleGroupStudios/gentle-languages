import * as SecureStore from 'expo-secure-store';

/**
 * Persists the refresh token. Native: Keychain / Keystore via expo-secure-store.
 * (Web uses tokens.web.ts — the refresh token lives in an httpOnly cookie there.)
 * The access token is never persisted; it is kept in memory by the ApiClient.
 */
export interface TokenStore {
  getRefreshToken(): Promise<string | null>;
  setRefreshToken(token: string | null): Promise<void>;
  /** true when refresh tokens are carried by cookies instead of the body */
  readonly cookieMode: boolean;
}

const KEY = 'gl.refreshToken';

export const tokenStore: TokenStore = {
  cookieMode: false,
  async getRefreshToken() {
    try {
      return await SecureStore.getItemAsync(KEY);
    } catch {
      return null;
    }
  },
  async setRefreshToken(token) {
    if (token) await SecureStore.setItemAsync(KEY, token, { keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK });
    else await SecureStore.deleteItemAsync(KEY);
  },
};

export function createMemoryTokenStore(cookieMode = false, initial: string | null = null): TokenStore {
  let value = initial;
  return {
    cookieMode,
    async getRefreshToken() { return value; },
    async setRefreshToken(t) { value = t; },
  };
}
