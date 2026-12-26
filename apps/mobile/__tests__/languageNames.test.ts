import { languageNameIn } from '../src/lib/languageNames';

describe('languageNameIn', () => {
  it('uses the UI language form of the course language name', () => {
    expect(languageNameIn('en', 'de')).toBe('Englisch');
    expect(languageNameIn('en', 'fr')).toBe('anglais');
    expect(languageNameIn('de', 'bs')).toBe('njemački');
    expect(languageNameIn('fr', 'tr-TR')).toBe('Fransızca');
  });
  it('falls back to English, then to the code', () => {
    expect(languageNameIn('es', 'xx')).toBe('Spanish');
    expect(languageNameIn('zz', 'de')).toBe('zz');
  });
});
