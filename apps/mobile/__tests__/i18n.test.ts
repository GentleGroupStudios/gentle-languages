import { EXERCISE_TYPE_KEYS } from '@gentle/shared';
import i18nextModule from 'i18next';

import { LANGUAGE_CODES } from '@/config/languages';

import bs from '@/i18n/locales/bs.json';
import de from '@/i18n/locales/de.json';
import en from '@/i18n/locales/en.json';
import es from '@/i18n/locales/es.json';
import fr from '@/i18n/locales/fr.json';
import tr from '@/i18n/locales/tr.json';

type Tree = { [k: string]: string | Tree };
const flatten = (o: Tree, prefix = '', out: Record<string, string> = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else flatten(v, key, out);
  }
  return out;
};
const PLURAL = /_(zero|one|two|few|many|other)$/;
const locales = { en, de, tr, bs, es, fr } as unknown as Record<string, Tree>;
const flat = Object.fromEntries(Object.entries(locales).map(([l, t]) => [l, flatten(t)]));
/** Key set with CLDR plural suffixes folded (bs needs _few, es and fr need _many; en/de/tr don't). */
const baseKeys = (l: string) => [...new Set(Object.keys(flat[l]).map((k) => k.replace(PLURAL, '')))].sort();

describe('i18n resources', () => {
  it.each(['de', 'tr', 'bs', 'es', 'fr'])('%s has exactly the same keys as en', (l) => {
    expect(baseKeys(l)).toEqual(baseKeys('en'));
  });

  it.each(Object.keys(locales))('%s provides every plural category its language needs', (l) => {
    const categories = new Intl.PluralRules(l).resolvedOptions().pluralCategories;
    const plurals = new Set(Object.keys(flat[l]).filter((k) => PLURAL.test(k)).map((k) => k.replace(PLURAL, '')));
    const missing = [...plurals].flatMap((p) => categories.filter((c) => !(`${p}_${c}` in flat[l])).map((c) => `${p}_${c}`));
    expect(missing).toEqual([]);
  });

  it.each(Object.keys(locales))('%s has no empty strings and keeps interpolation variables', (l) => {
    const vars = (s: string) => [...s.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
    for (const [k, v] of Object.entries(flat[l])) {
      expect(v.trim()).not.toBe('');
      const enKey = k in flat.en ? k : k.replace(PLURAL, '_other');
      if (enKey in flat.en) expect([k, vars(v)]).toEqual([k, vars(flat.en[enKey])]);
    }
  });

  it('has a default instruction for all 70 exercise types in every language', () => {
    expect(EXERCISE_TYPE_KEYS).toHaveLength(70);
    for (const l of Object.keys(locales)) for (const type of EXERCISE_TYPE_KEYS) expect(flat[l][`exercise.instruction.${type}`]).toBeTruthy();
  });

  it('uses correct special characters (spot check)', () => {
    expect(flat.tr['settings.title']).toBe('Ayarlar');
    expect(flat.tr['common.close']).toContain('Kapat');
    expect(flat.bs['common.delete']).toBe('Izbriši');
    expect(flat.de['common.close']).toBe('Schließen');
    expect(flat.es['common.delete']).toBe('Eliminar');
    expect(flat.es['auth.signOutTitle']).toBe('¿Cerrar sesión?');
    expect(flat.es['settings.previewSentence']).toContain('¡Hola!');
    expect(flat.fr['common.delete']).toBe('Supprimer');
    expect(flat.fr['auth.signOutTitle']).toBe('Se déconnecter\u00a0?');
    expect(flat.fr['settings.previewSentence']).toContain('Bonjour');
    expect(flat.fr['home.xpToday']).toContain('aujourd’hui');
  });

  it('falls back to English for keys missing in Spanish', () => {
    const { FALLBACK_LANGUAGE } = jest.requireActual<typeof import('@/i18n/index')>('@/i18n/index');
    const i18next = i18nextModule.createInstance();
    void i18next.init({ resources: { en: { translation: { ...en, only: { en: 'English only' } } }, es: { translation: es } }, lng: 'es', fallbackLng: FALLBACK_LANGUAGE, initAsync: false });
    expect(i18next.t('only.en')).toBe('English only');
    expect(i18next.t('common.delete')).toBe('Eliminar');
  });

  it('falls back to English for keys missing in French', () => {
    const { FALLBACK_LANGUAGE } = jest.requireActual<typeof import('@/i18n/index')>('@/i18n/index');
    const i18next = i18nextModule.createInstance();
    void i18next.init({ resources: { en: { translation: { ...en, only: { en: 'English only' } } }, fr: { translation: fr } }, lng: 'fr', fallbackLng: FALLBACK_LANGUAGE, initAsync: false });
    expect(i18next.t('only.en')).toBe('English only');
    expect(i18next.t('common.delete')).toBe('Supprimer');
    expect(i18next.t('common.minutes', { count: 1 })).toBe('1 minute');
    expect(i18next.t('common.minutes', { count: 5 })).toBe('5 minutes');
  });

  it('app i18n is configured with resources for every supported language and an English fallback', () => {
    const { resources, FALLBACK_LANGUAGE } = jest.requireActual<typeof import('@/i18n/index')>('@/i18n/index');
    expect(Object.keys(resources).sort()).toEqual([...LANGUAGE_CODES].sort());
    expect(FALLBACK_LANGUAGE).toBe('en');
  });
});
