import type { AuthResponse } from '@gentle/shared';

import { ApiClient } from '@/api/client';
import { ApiError, NetworkError } from '@/api/errors';
import type { TokenStore } from '@/api/tokens';

const auth = (n: number, expiresInMs = 15 * 60_000): AuthResponse =>
  ({
    accessToken: `access-${n}`,
    accessTokenExpiresAt: new Date(Date.now() + expiresInMs).toISOString(),
    refreshToken: `refresh-${n}`,
    refreshTokenExpiresAt: new Date(Date.now() + 30 * 86400_000).toISOString(),
    user: { id: 'u1', email: 'a@b.c', displayName: 'A', isGuest: false, emailVerified: true, roles: ['User'], createdAt: new Date().toISOString() },
  }) as AuthResponse;

const json = (status: number, body: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function memoryTokens(initial: string | null, cookieMode = false): TokenStore & { value: string | null } {
  const s = {
    value: initial,
    cookieMode,
    async getRefreshToken() {
      return s.value;
    },
    async setRefreshToken(t: string | null) {
      s.value = t;
    },
  };
  return s;
}

describe('ApiClient', () => {
  it('refreshes once for concurrent 401s (single-flight) and retries each request', async () => {
    const tokens = memoryTokens('refresh-0');
    let refreshCalls = 0;
    const fetchMock = jest.fn(async (url: string, init?: RequestInit) => {
      const headers = (init?.headers ?? {}) as Record<string, string>;
      if (url.endsWith('/auth/refresh')) {
        refreshCalls++;
        await new Promise((r) => setTimeout(r, 10));
        return json(200, auth(1));
      }
      return headers.Authorization === 'Bearer access-1' ? json(200, { ok: url }) : json(401, { status: 401, code: 'unauthorized', title: 'Unauthorized' });
    });
    const onAuthChange = jest.fn();
    const client = new ApiClient({ baseUrl: 'http://api/v1', tokenStore: tokens, web: false, fetch: fetchMock as unknown as typeof fetch, onAuthChange });

    const results = await Promise.all([client.get<{ ok: string }>('/a'), client.get<{ ok: string }>('/b'), client.get<{ ok: string }>('/c')]);

    expect(results.map((r) => r.ok)).toEqual(['http://api/v1/a', 'http://api/v1/b', 'http://api/v1/c']);
    expect(refreshCalls).toBe(1);
    expect(tokens.value).toBe('refresh-1');
    expect(onAuthChange).toHaveBeenCalledWith(expect.objectContaining({ accessToken: 'access-1' }), 'refreshed');
  });

  it('clears the session when the refresh token is rejected', async () => {
    const tokens = memoryTokens('stale');
    const fetchMock = jest.fn(async (url: string) =>
      url.endsWith('/auth/refresh') ? json(401, { status: 401, code: 'invalid_token' }) : json(401, { status: 401, code: 'unauthorized' }),
    );
    const onAuthChange = jest.fn();
    const client = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: false, fetch: fetchMock as unknown as typeof fetch, onAuthChange });

    await expect(client.get('/me')).rejects.toBeInstanceOf(ApiError);
    expect(tokens.value).toBeNull();
    expect(onAuthChange).toHaveBeenCalledWith(null, 'expired');
  });

  it('refreshes proactively shortly before the access token expires', async () => {
    const tokens = memoryTokens('refresh-0');
    const calls: string[] = [];
    const fetchMock = jest.fn(async (url: string) => {
      calls.push(url.replace('http://api', ''));
      return url.endsWith('/auth/refresh') ? json(200, auth(2)) : json(200, {});
    });
    const client = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: false, fetch: fetchMock as unknown as typeof fetch });
    await client.setSession(auth(1, 10_000)); // expires in 10 s < 30 s leeway
    await client.get('/me');
    expect(calls).toEqual(['/auth/refresh', '/me']);
    expect(client.getAccessToken()).toBe('access-2');
  });

  it('web mode sends X-Client: web, includes credentials and never stores the refresh token', async () => {
    const tokens = memoryTokens(null, true);
    const fetchMock = jest.fn(async (url: string, init?: RequestInit) => {
      expect((init?.headers as Record<string, string>)['X-Client']).toBe('web');
      expect(init?.credentials).toBe('include');
      if (url.endsWith('/auth/refresh')) {
        expect(JSON.parse(String(init?.body))).toEqual({ refreshToken: null });
        return json(200, { ...auth(1), refreshToken: null });
      }
      return json(200, {});
    });
    const client = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: true, fetch: fetchMock as unknown as typeof fetch });
    await expect(client.refresh()).resolves.toBe(true);
    expect(tokens.value).toBeNull();
    expect(client.getAccessToken()).toBe('access-1');
  });

  it('maps Problem Details to ApiError and transport failures to NetworkError', async () => {
    const tokens = memoryTokens(null);
    const problem = jest.fn(async () => json(409, { type: 'about:blank', title: 'Conflict', status: 409, code: 'email_taken', detail: 'taken' }));
    const client = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: false, fetch: problem as unknown as typeof fetch });
    await expect(client.post('/auth/register', {}, { auth: false })).rejects.toMatchObject({ status: 409, code: 'email_taken' });

    const offline = jest.fn(async () => {
      throw new TypeError('Network request failed');
    });
    const client2 = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: false, fetch: offline as unknown as typeof fetch });
    await expect(client2.get('/x', { auth: false })).rejects.toBeInstanceOf(NetworkError);
  });

  it('propagates cancellation through AbortSignal', async () => {
    const tokens = memoryTokens(null);
    const fetchMock = jest.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(Object.assign(new Error('Aborted'), { name: 'AbortError' })));
        }),
    );
    const client = new ApiClient({ baseUrl: 'http://api', tokenStore: tokens, web: false, fetch: fetchMock as unknown as typeof fetch });
    const controller = new AbortController();
    const p = client.get('/slow', { signal: controller.signal, auth: false });
    controller.abort();
    await expect(p).rejects.toMatchObject({ name: 'AbortError' });
  });
});
