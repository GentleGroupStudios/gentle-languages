import type { TokenStore } from './tokens';

export type { TokenStore } from './tokens';
// (createMemoryTokenStore is not re-exported here: on web './tokens' resolves to this file, and a self re-export
// recursed forever in dev builds. Import it from '@/api/tokens' on native/tests only.)

/** Web: the refresh token is an httpOnly cookie set by the API (X-Client: web) — nothing to store in JS. */
export const tokenStore: TokenStore = {
  cookieMode: true,
  async getRefreshToken() { return null; },
  async setRefreshToken() { /* cookie managed by the server */ },
};
