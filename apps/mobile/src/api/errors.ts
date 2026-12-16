import type { ErrorCode, ProblemDetails } from '@gentle/shared';
import i18next from 'i18next';

/** Error returned by the API as RFC 7807 Problem Details. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: ErrorCode;
  readonly problem: ProblemDetails;

  constructor(problem: ProblemDetails) {
    super(problem.detail || problem.title || `HTTP ${problem.status}`);
    this.name = 'ApiError';
    this.status = problem.status;
    this.code = problem.code;
    this.problem = problem;
  }

  /** Field validation errors keyed by camelCase field name. */
  get fieldErrors(): Record<string, string[]> {
    const out: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(this.problem.errors ?? {})) out[k.charAt(0).toLowerCase() + k.slice(1)] = v;
    return out;
  }
}

/** The request never reached the server (offline, DNS, CORS, timeout). */
export class NetworkError extends Error {
  constructor(message = 'Network request failed', readonly cause?: unknown) {
    super(message);
    this.name = 'NetworkError';
  }
}

export const isAbortError = (e: unknown): boolean =>
  !!e && typeof e === 'object' && (e as { name?: string }).name === 'AbortError';

export const isNetworkError = (e: unknown): e is NetworkError => e instanceof NetworkError;
export const isApiError = (e: unknown, code?: ErrorCode): e is ApiError =>
  e instanceof ApiError && (code === undefined || e.code === code);

const STATUS_CODES: Record<number, ErrorCode> = {
  400: 'validation_failed', 401: 'unauthorized', 403: 'forbidden', 404: 'not_found', 409: 'conflict', 429: 'rate_limited',
};

/** Build a ProblemDetails even when the server (or a proxy) returned something else. */
export function toProblem(status: number, body: unknown, statusText = ''): ProblemDetails {
  if (body && typeof body === 'object' && 'title' in body) {
    const p = body as Partial<ProblemDetails>;
    return {
      title: String(p.title ?? statusText),
      status: typeof p.status === 'number' ? p.status : status,
      code: (p.code as ErrorCode) ?? STATUS_CODES[status] ?? 'internal_error',
      detail: p.detail, errors: p.errors, type: p.type, traceId: p.traceId,
    };
  }
  return { title: statusText || `HTTP ${status}`, status, code: STATUS_CODES[status] ?? 'internal_error' };
}

/** i18n key for a user-facing message describing an error. */
export function errorMessageKey(e: unknown): string {
  if (isNetworkError(e)) return 'errors.network';
  if (e instanceof ApiError) {
    if (e.status >= 500 && e.code === 'internal_error') return 'errors.server';
    const key = `errors.code.${e.code}`;
    if (!i18next.isInitialized || i18next.exists(key)) return key;
    return e.status >= 500 ? 'errors.server' : 'errors.unknown';
  }
  return 'errors.unknown';
}
