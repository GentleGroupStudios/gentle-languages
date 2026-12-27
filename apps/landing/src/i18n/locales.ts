import en from './en';
import de from './de';
import tr from './tr';
import bs from './bs';
import es from './es';
import fr from './fr';

export const locales = ['en', 'de', 'tr', 'bs', 'es', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Name of each locale in its own language (for the language switcher). */
export const nativeNames: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  tr: 'Türkçe',
  bs: 'Bosanski',
  es: 'Español',
  fr: 'Français',
};
export const ogLocale: Record<Locale, string> = { en: 'en_US', de: 'de_DE', tr: 'tr_TR', bs: 'bs_BA', es: 'es_ES', fr: 'fr_FR' };

export type Dict = typeof en;
const dicts: Record<Locale, Dict> = { en, de, tr, bs, es, fr };
export const t = (l: Locale): Dict => dicts[l];

export type PageKey = 'home' | 'privacy' | 'terms' | 'support' | 'delete-account' | 'imprint';
export const pages: PageKey[] = ['home', 'privacy', 'terms', 'support', 'delete-account', 'imprint'];

/** Path of a page in a locale, always with a trailing slash: /, /de/, /privacy/, /de/privacy/ */
export function pathFor(locale: Locale, page: PageKey = 'home'): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return page === 'home' ? `${prefix}/` : `${prefix}/${page}/`;
}

export const otherLocales = locales.filter((l) => l !== defaultLocale);
