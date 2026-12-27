// REAL SCREENSHOTS. The phone mockups on the home page are drawn in HTML/CSS while the app is being
// redesigned. To show real screenshots instead, put portrait PNG/WebP files (9:19.5, e.g. 1290×2796)
// in public/screenshots/<locale>/ and set the paths below. A slot with a path renders the image inside
// the phone frame; an empty slot keeps the drawn sketch (and its "sketch" label).
import type { Locale } from '../i18n/locales';

export type Screen = 'home' | 'lesson' | 'review';
export const screenshots: Record<Locale, Record<Screen, string>> = {
  en: { home: '', lesson: '', review: '' }, // e.g. home: '/screenshots/en/home.webp'
  de: { home: '', lesson: '', review: '' },
  tr: { home: '', lesson: '', review: '' },
  bs: { home: '', lesson: '', review: '' },
  es: { home: '', lesson: '', review: '' },
  fr: { home: '', lesson: '', review: '' },
};
