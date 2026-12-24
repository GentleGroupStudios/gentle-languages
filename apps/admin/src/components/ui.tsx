import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ApiError } from '../lib/api';

export function DataState<T>({ query, children, isEmpty }: {
  query: { data: T | undefined; isLoading: boolean; error: unknown; refetch: () => unknown };
  children: (data: T) => ReactNode;
  isEmpty?: (data: T) => boolean;
}) {
  const { t } = useTranslation();
  if (query.isLoading) return <div className="state" role="status" aria-live="polite"><span className="spinner" aria-hidden /> {t('common.loading')}</div>;
  if (query.error) {
    const e = query.error;
    if (e instanceof ApiError && e.status === 403) return <div className="state error">{t('forbidden')}</div>;
    return (
      <div className="state error" role="alert">
        <p>{e instanceof Error ? e.message : t('common.error')}</p>
        <button type="button" onClick={() => void query.refetch()}>{t('common.retry')}</button>
      </div>
    );
  }
  if (query.data === undefined) return null;
  if (isEmpty?.(query.data)) return <div className="state">{t('common.empty')}</div>;
  return <>{children(query.data)}</>;
}

export function Pager({ page, pageSize, total, onPage }: { page: number; pageSize: number; total: number; onPage: (p: number) => void }) {
  const { t } = useTranslation();
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  return (
    <nav className="pager" aria-label="pagination">
      <button type="button" disabled={page <= 1} onClick={() => onPage(page - 1)}>{t('common.previous')}</button>
      <span>{t('common.page', { page, pages })}</span>
      <button type="button" disabled={page >= pages} onClick={() => onPage(page + 1)}>{t('common.next')}</button>
    </nav>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const { t } = useTranslation();
  return <span className={`badge badge-${status}`}>{t(`status.${status}`, { defaultValue: status })}</span>;
}

export function ErrorText({ error }: { error: unknown }) {
  if (!error) return null;
  const msg = error instanceof ApiError
    ? [error.message, ...Object.entries(error.errors ?? {}).map(([k, v]) => `${k}: ${v.join(' ')}`)].join(' · ')
    : error instanceof Error ? error.message : String(error);
  return <p className="error-text" role="alert">{msg}</p>;
}

export const fmtDate = (s: string | null | undefined) => (s ? new Date(s).toLocaleString() : '—');
export const LANGS = ['en', 'de', 'tr', 'bs', 'es', 'fr'] as const;
/** Translations every localized field must have (mirrors REQUIRED_TRANSLATION_LANGS in scripts/content/schema.ts); "es" and "fr" are optional for now. */
export const REQUIRED_LANGS = ['en', 'de', 'tr', 'bs'] as const;
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const STATUSES = ['draft', 'reviewed', 'approved', 'published'] as const;

export function Select({ label, value, onChange, options, allLabel }: {
  label: string; value: string; onChange: (v: string) => void; options: readonly string[]; allLabel?: string;
}) {
  return (
    <label className="field inline">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {allLabel !== undefined && <option value="">{allLabel}</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
