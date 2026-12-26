/**
 * Course-language names as written inside a sentence of the UI language, e.g. "Auf Englisch eingeben",
 * "Écrivez en anglais". The forms match the `{{language}}` slots in the locale files: lower case where
 * the language requires it, nominative for Bosnian ("na jeziku: engleski").
 */
const NAMES: Record<string, Record<string, string>> = {
  en: { en: 'English', de: 'German', tr: 'Turkish', bs: 'Bosnian', es: 'Spanish', fr: 'French' },
  de: { en: 'Englisch', de: 'Deutsch', tr: 'Türkisch', bs: 'Bosnisch', es: 'Spanisch', fr: 'Französisch' },
  tr: { en: 'İngilizce', de: 'Almanca', tr: 'Türkçe', bs: 'Boşnakça', es: 'İspanyolca', fr: 'Fransızca' },
  bs: { en: 'engleski', de: 'njemački', tr: 'turski', bs: 'bosanski', es: 'španski', fr: 'francuski' },
  es: { en: 'inglés', de: 'alemán', tr: 'turco', bs: 'bosnio', es: 'español', fr: 'francés' },
  fr: { en: 'anglais', de: 'allemand', tr: 'turc', bs: 'bosnien', es: 'espagnol', fr: 'français' },
};

export function languageNameIn(code: string, uiLanguage: string): string {
  const ui = (uiLanguage || 'en').slice(0, 2).toLowerCase();
  return NAMES[ui]?.[code] ?? NAMES.en[code] ?? code;
}
