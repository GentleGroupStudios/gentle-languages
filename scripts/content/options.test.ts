import { test } from 'node:test';
import assert from 'node:assert/strict';
import { optionKey, uniqueOptions, vocabChoices } from './build';
import type { VocabItem } from './schema';

const v = (id: string, t: string, tr: Record<string, string>, pos: VocabItem['pos'] = 'interjection'): VocabItem =>
  ({ id, t, pos, translations: Object.fromEntries(Object.entries(tr).map(([k, x]) => [k, [x]])) }) as VocabItem;

function rng(seed = 42) {
  let h = seed;
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1_000_000) / 1_000_000; };
}

test('optionKey ignores case, surrounding whitespace and punctuation', () => {
  assert.equal(optionKey('  Hallo! '), optionKey('hallo'));
  assert.equal(optionKey('Guten  Morgen.'), optionKey('guten morgen'));
  assert.notEqual(optionKey('hallo'), optionKey('hallo du'));
});

test('uniqueOptions keeps the first of options that look the same', () => {
  assert.deepEqual(uniqueOptions(['ist', 'Ist', 'sind', ' ist ', 'bin']), ['ist', 'sind', 'bin']);
});

test('vocabChoices never repeats the correct answer or another option in any language', () => {
  const hallo = v('de-v-hallo', 'Hallo', { en: 'hello', fr: 'salut', de: 'hallo' });
  const pool = [
    hallo,
    v('de-v-hallo2', 'hallo', { en: 'hi', fr: 'bonjour' }), // same target text as the answer (case only)
    v('de-v-tschuess', 'Tschüss', { en: 'bye', fr: 'salut' }), // same French gloss as the answer
    v('de-v-servus', 'Servus', { en: 'hi!', fr: 'coucou' }), // same English gloss as hallo2
    v('de-v-hi', 'Hi', { en: 'Hi', fr: 'coucou' }), // same English gloss as hallo2 and French as servus
    v('de-v-danke', 'Danke', { en: 'thanks', fr: 'merci' }),
    v('de-v-bitte', 'Bitte', { en: 'please', fr: "s'il te plaît" }),
    v('de-v-ja', 'ja', { en: 'yes', fr: 'oui' }, 'particle'),
    v('de-v-nein', 'nein', { en: 'no', fr: 'non' }, 'particle'),
  ];
  for (let seed = 1; seed < 200; seed++) {
    const chosen = vocabChoices(hallo, pool, rng(seed));
    assert.equal(chosen.length, 3, 'keeps three distractors when enough distinct words exist');
    const all = [hallo, ...chosen];
    assert.ok(!chosen.some((c) => c.id === hallo.id));
    for (const key of [(x: VocabItem) => x.t, (x: VocabItem) => x.translations.en?.[0], (x: VocabItem) => x.translations.fr?.[0]]) {
      const shown = all.map((x) => optionKey(key(x))).filter(Boolean);
      assert.equal(new Set(shown).size, shown.length, `duplicate option: ${shown.join(', ')}`);
    }
  }
});

test('vocabChoices falls back to other parts of speech instead of returning too few options', () => {
  const hallo = v('de-v-hallo', 'Hallo', { en: 'hello' });
  const pool = [hallo, v('a', 'Tschüss', { en: 'bye' }), v('b', 'ja', { en: 'yes' }, 'particle'), v('c', 'nein', { en: 'no' }, 'particle')];
  const chosen = vocabChoices(hallo, pool, rng());
  assert.equal(chosen.length, 3);
  assert.equal(chosen[0].id, 'a', 'same part of speech first');
});

test('vocabChoices skips distractors that share any accepted gloss with the answer', () => {
  const hello = { id: 'en-v-hello', t: 'hello', pos: 'interjection', translations: { fr: ['bonjour', 'salut'] } } as VocabItem;
  const hi = { id: 'en-v-hi', t: 'hi', pos: 'interjection', translations: { fr: ['salut', 'coucou'] } } as VocabItem;
  const pool = [hello, hi, v('b', 'bye', { fr: 'au revoir' }), v('c', 'thanks', { fr: 'merci' }), v('d', 'yes', { fr: 'oui' })];
  for (let seed = 1; seed < 50; seed++) assert.ok(!vocabChoices(hello, pool, rng(seed)).some((x) => x.id === 'en-v-hi'));
});
