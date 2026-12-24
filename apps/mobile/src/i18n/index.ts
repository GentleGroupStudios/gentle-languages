import type { LanguageCode } from '@gentle/shared';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { usePreferences } from '@/stores/preferences';
import bs from './locales/bs.json';
import de from './locales/de.json';
import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import tr from './locales/tr.json';

export const resources = { en: { translation: en }, de: { translation: de }, tr: { translation: tr }, bs: { translation: bs }, es: { translation: es }, fr: { translation: fr } } as const;

/** Any UI string missing in the selected language (e.g. a key not yet translated to Spanish or French) falls back to English. */
export const FALLBACK_LANGUAGE = 'en';

let initialized = false;

/** UI language = interface language (independent of the course instruction language). */
export function initI18n(lang?: LanguageCode) {
  if (initialized) return i18n;
  initialized = true;
  void i18n.use(initReactI18next).init({
    resources,
    lng: lang ?? usePreferences.getState().settings.interfaceLanguage,
    fallbackLng: FALLBACK_LANGUAGE,
    interpolation: { escapeValue: false },
    returnNull: false,
    initAsync: false,
    react: { useSuspense: false },
  });
  // follow interface-language changes from settings
  usePreferences.subscribe((s, prev) => {
    if (s.settings.interfaceLanguage !== prev.settings.interfaceLanguage) void i18n.changeLanguage(s.settings.interfaceLanguage);
  });
  return i18n;
}

export default i18n;
