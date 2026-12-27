import type { AuthResponse } from '@gentle/shared';

import { ApiError, isAbortError, NetworkError, toProblem } from './errors';
import type { TokenStore } from './tokens';

export type QueryValue = string | number | boolean | null | undefined;
export type Query = Record<string, QueryValue | QueryValue[]>;

export interface RequestOptions {
  query?: Query;
  body?: unknown;
  form?: FormData;
  signal?: AbortSignal;
  /** default true: attach the bearer token and transparently refresh it on 401 */
  auth?: boolean;
  responseType?: 'json' | 'text';
  headers?: Record<string, string>;
  timeoutMs?: number;
}

export type AuthChangeReason = 'signed_in' | 'refreshed' | 'expired' | 'signed_out';

export interface ApiClientOptions {
  baseUrl: string;
  tokenStore: TokenStore;
  /** web clients: X-Client: web + cookies (refresh token is an httpOnly cookie) */
  web: boolean;
  fetch?: typeof fetch;
  getLanguage?: () => string;
  /** readable device name sent as X-Device, shown in the list of signed-in devices (native only) */
  deviceName?: string | null;
  onAuthChange?: (auth: AuthResponse | null, reason: AuthChangeReason) => void;
  timeoutMs?: number;
  /** seconds before expiry at which the access token is refreshed proactively */
  refreshLeewaySec?: number;
  now?: () => number;
}

/**
 * Typed fetch wrapper for the Gentlingo API.
 * - Problem Details → ApiError, transport failures → NetworkError, cancellation via AbortSignal.
 * - Access token in memory only; refresh token persisted by TokenStore (native) or cookie (web).
 * - Refresh is single-flight: concurrent 401s share one /auth/refresh call.
 */
export class ApiClient {
  private accessToken: string | null = null;
  private accessExpiresAt = 0;
  private refreshing: Promise<boolean> | null = null;
  private readonly fetchImpl: typeof fetch;
  private readonly now: () => number;

  constructor(private readonly opts: ApiClientOptions) {
    this.fetchImpl = opts.fetch ?? ((...args) => fetch(...args));
    this.now = opts.now ?? Date.now;
  }

  get baseUrl() {
    return this.opts.baseUrl;
  }

  get hasAccessToken() {
    return !!this.accessToken;
  }

  /** Bearer token for requests made outside the client (e.g. audio uploads via native APIs). */
  getAccessToken() {
    return this.accessToken;
  }

  async setSession(auth: AuthResponse, reason: AuthChangeReason = 'signed_in') {
    this.accessToken = auth.accessToken;
    this.accessExpiresAt = Date.parse(auth.accessTokenExpiresAt) || 0;
    if (!this.opts.tokenStore.cookieMode) await this.opts.tokenStore.setRefreshToken(auth.refreshToken);
    this.opts.onAuthChange?.(auth, reason);
  }

  async clearSession(reason: AuthChangeReason = 'signed_out') {
    this.accessToken = null;
    this.accessExpiresAt = 0;
    await this.opts.tokenStore.setRefreshToken(null);
    this.opts.onAuthChange?.(null, reason);
  }

  /** Persisted refresh token (null in cookie mode). */
  currentRefreshToken(): Promise<string | null> {
    return this.opts.tokenStore.cookieMode ? Promise.resolve(null) : this.opts.tokenStore.getRefreshToken();
  }

  /** Whether a refresh could succeed (cookie mode always tries). */
  async canRefresh(): Promise<boolean> {
    return this.opts.tokenStore.cookieMode || !!(await this.opts.tokenStore.getRefreshToken());
  }

  /** Exchange the refresh token for a new access token. Single-flight. Throws NetworkError when offline. */
  refresh(): Promise<boolean> {
    if (!this.refreshing) {
      this.refreshing = this.doRefresh().finally(() => {
        this.refreshing = null;
      });
    }
    return this.refreshing;
  }

  private async doRefresh(): Promise<boolean> {
    const store = this.opts.tokenStore;
    const refreshToken = store.cookieMode ? null : await store.getRefreshToken();
    if (!store.cookieMode && !refreshToken) return false;
    let res: Response;
    try {
      res = await this.send('POST', '/auth/refresh', { body: { refreshToken }, auth: false });
    } catch (e) {
      if (e instanceof ApiError && (e.status === 400 || e.status === 401 || e.status === 403)) {
        await this.clearSession('expired');
        return false;
      }
      throw e;
    }
    const auth = (await res.json()) as AuthResponse;
    await this.setSession(auth, 'refreshed');
    return true;
  }

  private buildUrl(path: string, query?: Query) {
    const url = `${this.opts.baseUrl}${path}`;
    if (!query) return url;
    const parts: string[] = [];
    for (const [k, v] of Object.entries(query)) {
      const values = Array.isArray(v) ? v : [v];
      for (const item of values) {
        if (item === undefined || item === null || item === '') continue;
        parts.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(item))}`);
      }
    }
    return parts.length ? `${url}${url.includes('?') ? '&' : '?'}${parts.join('&')}` : url;
  }

  /** Low-level send: returns the Response for 2xx, throws ApiError / NetworkError / AbortError otherwise. */
  private async send(method: string, path: string, o: RequestOptions): Promise<Response> {
    const headers: Record<string, string> = { Accept: 'application/json', ...o.headers };
    const lang = this.opts.getLanguage?.();
    if (lang) headers['Accept-Language'] = lang;
    if (this.opts.web) headers['X-Client'] = 'web';
    if (this.opts.deviceName) headers['X-Device'] = this.opts.deviceName;
    if (o.auth !== false && this.accessToken) headers.Authorization = `Bearer ${this.accessToken}`;
    let body: BodyInit | undefined;
    if (o.form) body = o.form;
    else if (o.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(o.body);
    }

    const controller = new AbortController();
    let timedOut = false;
    const timeoutMs = o.timeoutMs ?? this.opts.timeoutMs ?? 30000;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
    const onAbort = () => controller.abort();
    if (o.signal) {
      if (o.signal.aborted) controller.abort();
      else o.signal.addEventListener('abort', onAbort);
    }

    let res: Response;
    try {
      res = await this.fetchImpl(this.buildUrl(path, o.query), {
        method,
        headers,
        body,
        signal: controller.signal,
        ...(this.opts.web ? { credentials: 'include' as RequestCredentials } : {}),
      });
    } catch (e) {
      if (isAbortError(e) && !timedOut) throw e;
      throw new NetworkError(timedOut ? 'Request timed out' : 'Network request failed', e);
    } finally {
      clearTimeout(timer);
      o.signal?.removeEventListener('abort', onAbort);
    }

    if (!res.ok) {
      let payload: unknown = null;
      try {
        const text = await res.text();
        payload = text ? JSON.parse(text) : null;
      } catch {
        payload = null;
      }
      throw new ApiError(toProblem(res.status, payload, res.statusText));
    }
    return res;
  }

  async request<T>(method: string, path: string, o: RequestOptions = {}): Promise<T> {
    const wantsAuth = o.auth !== false;
    if (wantsAuth && this.accessToken && this.accessExpiresAt) {
      const leeway = (this.opts.refreshLeewaySec ?? 30) * 1000;
      if (this.accessExpiresAt - leeway <= this.now()) {
        try {
          await this.refresh();
        } catch (e) {
          if (!(e instanceof NetworkError)) throw e;
        }
      }
    }

    let res: Response;
    try {
      res = await this.send(method, path, o);
    } catch (e) {
      if (wantsAuth && e instanceof ApiError && e.status === 401 && (await this.canRefresh())) {
        const ok = await this.refresh();
        if (!ok) throw e;
        res = await this.send(method, path, o);
      } else {
        throw e;
      }
    }
    if (res.status === 204) return undefined as T;
    if (o.responseType === 'text') return (await res.text()) as T;
    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  get<T>(path: string, o?: Omit<RequestOptions, 'body'>) {
    return this.request<T>('GET', path, o);
  }
  post<T>(path: string, body?: unknown, o?: RequestOptions) {
    return this.request<T>('POST', path, { ...o, body });
  }
  put<T>(path: string, body?: unknown, o?: RequestOptions) {
    return this.request<T>('PUT', path, { ...o, body });
  }
  patch<T>(path: string, body?: unknown, o?: RequestOptions) {
    return this.request<T>('PATCH', path, { ...o, body });
  }
  delete<T>(path: string, o?: RequestOptions) {
    return this.request<T>('DELETE', path, o);
  }
}
