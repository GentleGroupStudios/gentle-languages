// REAL SCREENSHOTS of the app, per locale (same captures as the store screenshots: store-assets/ios/<lang>/screenshots/raw,
// Expo web build against a local API with a demo account). Files: public/screenshots/<locale>/<screen>.webp, 600×1300.
// Regenerate them from the raw iPhone captures when the app UI changes. An empty slot falls back to the drawn sketch.
import type { Locale } from '../i18n/locales';

export type Screen = 'home' | 'lesson' | 'review';
const shots = (l: Locale): Record<Screen, string> => ({
  home: `/screenshots/${l}/home.webp`,
  lesson: `/screenshots/${l}/lesson.webp`,
  review: `/screenshots/${l}/review.webp`,
});
export const screenshots: Record<Locale, Record<Screen, string>> = {
  en: shots('en'),
  de: shots('de'),
  tr: shots('tr'),
  bs: shots('bs'),
  es: shots('es'),
  fr: shots('fr'),
};
