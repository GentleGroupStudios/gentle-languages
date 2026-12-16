import type { LanguageCode } from '@gentle/shared';

import { LANGUAGES } from '@/config/languages';

const tag = (lang: LanguageCode) => LANGUAGES[lang]?.locale ?? 'en-US';

export function formatNumber(n: number, lang: LanguageCode, opts?: Intl.NumberFormatOptions) {
  try {
    return new Intl.NumberFormat(tag(lang), opts).format(n);
  } catch {
    return String(n);
  }
}

export const formatPercent = (ratio: number, lang: LanguageCode) => formatNumber(Math.max(0, Math.min(1, ratio || 0)), lang, { style: 'percent', maximumFractionDigits: 0 });

export function formatDate(iso: string | Date | null | undefined, lang: LanguageCode, opts: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }) {
  if (!iso) return '';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(tag(lang), opts).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

export const formatDateTime = (iso: string | Date | null | undefined, lang: LanguageCode) => formatDate(iso, lang, { dateStyle: 'medium', timeStyle: 'short' });

export function formatRelative(iso: string | Date, lang: LanguageCode, now = new Date()) {
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const diffSec = Math.round((d.getTime() - now.getTime()) / 1000);
  const abs = Math.abs(diffSec);
  const [value, unit]: [number, Intl.RelativeTimeFormatUnit] =
    abs < 60 ? [diffSec, 'second'] : abs < 3600 ? [Math.round(diffSec / 60), 'minute'] : abs < 86400 ? [Math.round(diffSec / 3600), 'hour'] : abs < 86400 * 30 ? [Math.round(diffSec / 86400), 'day'] : abs < 86400 * 365 ? [Math.round(diffSec / (86400 * 30)), 'month'] : [Math.round(diffSec / (86400 * 365)), 'year'];
  try {
    return new Intl.RelativeTimeFormat(tag(lang), { numeric: 'auto' }).format(value, unit);
  } catch {
    return formatDate(d, lang);
  }
}

export function formatBytes(bytes: number, lang: LanguageCode) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = bytes;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${formatNumber(v, lang, { maximumFractionDigits: i === 0 ? 0 : 1 })} ${units[i]}`;
}

/** "19:00" → localized short time */
export function formatClock(hhmm: string | null | undefined, lang: LanguageCode) {
  if (!hhmm) return '';
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date();
  d.setHours(h || 0, m || 0, 0, 0);
  return formatDate(d, lang, { hour: '2-digit', minute: '2-digit' });
}

/** Scores may arrive as 0..1 or 0..100 — normalise to a ratio for display. */
export const scoreRatio = (v: number | null | undefined) => (v == null ? 0 : v > 1 ? v / 100 : v);
