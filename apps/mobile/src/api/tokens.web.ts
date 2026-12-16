import type { TokenStore } from './tokens';

export type { TokenStore } from './tokens';
export { createMemoryTokenStore } from './tokens';

/** Web: the refresh token is an httpOnly cookie set by the API (X-Client: web) — nothing to store in JS. */
export const tokenStore: TokenStore = {
  cookieMode: true,
  async getRefreshToken() { return null; },
  async setRefreshToken() { /* cookie managed by the server */ },
};
