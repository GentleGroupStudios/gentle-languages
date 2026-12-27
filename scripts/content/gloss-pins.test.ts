import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPins, containsWord, loadPins, vocabIndex } from './gloss-pins';
import { Issue, availableLanguages, loadLanguage } from './load';
import type { VocabItem } from './schema';

const item = (id: string, t: string, tr: Record<string, string[]>): VocabItem => ({ id, t, pos: 'particle', translations: tr }) as VocabItem;

test('containsWord matches whole words only, case- and apostrophe-insensitive', () => {
  assert.ok(containsWord('malo', 'malo'));
  assert.ok(containsWord('(čestica) malo, de', 'malo'));
  assert.ok(!containsWord('malopredaja', 'malo'));
  assert.ok(containsWord('donc, un peu', 'un peu'));
  assert.ok(containsWord('S’embrasser', "s'embrasser"));
});

test('the reported errors are caught: de "mal" → bs "malo", de "ja" → bs "pa, ionako"', () => {
  const pins = loadPins();
  const bad = new Map([
    ['de-v-ja', { file: 'x', item: item('de-v-ja', 'ja', { en: ['yes'], tr: ['evet'], bs: ['pa, ionako'], es: ['sí'], fr: ['oui'] }) }],
    ['de-v-mal-particle', { file: 'x', item: item('de-v-mal-particle', 'mal', { en: ['just'], tr: ['bir'], bs: ['malo', 'de'], es: ['a ver'], fr: ['donc'] }) }],
  ]);
  const msgs = checkPins('de', bad, pins).map((v) => v.message);
  assert.ok(msgs.some((m) => m.includes('de-v-ja bs primary gloss must be "da"')));
  assert.ok(msgs.some((m) => m.includes('de-v-mal-particle (mal) bs gloss "malo" contains forbidden "malo"')));
  assert.ok(msgs.some((m) => m.includes('de-v-mal-particle bs primary gloss must start with')));
});

test('all courses satisfy the gloss pins (content/tests/gloss-pins.json)', () => {
  const pins = loadPins();
  const violations: string[] = [];
  for (const lang of availableLanguages()) {
    const issues: Issue[] = [];
    const L = loadLanguage(lang, issues);
    for (const v of checkPins(lang, vocabIndex(L), pins)) violations.push(`${v.file}: ${v.message}`);
  }
  assert.deepEqual(violations, []);
});
