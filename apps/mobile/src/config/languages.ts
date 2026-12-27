import type { LanguageCode } from '@gentle/shared';

/**
 * Static, non-content language facts the client needs before the server answers (or offline):
 * native names (badges never rely on flags), BCP-47 tags for TTS/Intl, and the special-character bar.
 * The server's LanguageDto.specialCharacters takes precedence when available.
 */
export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  /** BCP-47 tag used for Intl formatting and as preferred TTS voice */
  locale: string;
  /** additional TTS locales to try when the preferred voice is not installed */
  ttsFallbacks: string[];
  specialCharacters: string[];
}

export const LANGUAGES: Record<LanguageCode, LanguageMeta> = {
  en: { code: 'en', nativeName: 'English', locale: 'en-US', ttsFallbacks: ['en-GB', 'en'], specialCharacters: [] },
  de: { code: 'de', nativeName: 'Deutsch', locale: 'de-DE', ttsFallbacks: ['de-AT', 'de-CH', 'de'], specialCharacters: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] },
  tr: { code: 'tr', nativeName: 'Türkçe', locale: 'tr-TR', ttsFallbacks: ['tr'], specialCharacters: ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'] },
  bs: { code: 'bs', nativeName: 'Bosanski', locale: 'bs-BA', ttsFallbacks: ['hr-HR', 'sr-Latn-RS', 'bs'], specialCharacters: ['č', 'ć', 'dž', 'đ', 'š', 'ž'] },
  // European Spanish (Castilian) is the course standard; Latin American voices are only a fallback.
  es: { code: 'es', nativeName: 'Español', locale: 'es-ES', ttsFallbacks: ['es-MX', 'es-US', 'es'], specialCharacters: ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'] },
  // Standard French of France is the course standard; Canadian, Belgian and Swiss voices are only a fallback.
  fr: { code: 'fr', nativeName: 'Français', locale: 'fr-FR', ttsFallbacks: ['fr-CA', 'fr-BE', 'fr-CH', 'fr'], specialCharacters: ['à', 'â', 'ç', 'é', 'è', 'ê', 'ë', 'î', 'ï', 'ô', 'ù', 'û', 'ü', 'ÿ', 'œ', 'æ', '«', '»'] },
};

export const LANGUAGE_CODES = Object.keys(LANGUAGES) as LanguageCode[];
export const isLanguageCode = (v: unknown): v is LanguageCode => typeof v === 'string' && v in LANGUAGES;

export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const DAILY_GOALS = [5, 10, 15, 20, 30] as const;
export const LEARNING_GOALS = ['travel', 'work', 'education', 'living_abroad', 'conversation', 'family', 'exam', 'personal'] as const;
export const SKILLS = ['vocabulary', 'grammar', 'reading', 'writing', 'listening', 'speaking', 'communication'] as const;

/**
 * Level name without a leading level code. Course content titles levels inconsistently ("Beginner" next to
 * "A2 — Elementary"); the stamp beside the title already shows the code, so the code is stripped here.
 */
export const levelTitle = (title: string) => title.replace(/^\s*[ABC][12]\s*[—–:·-]\s*/, '').trim() || title;
