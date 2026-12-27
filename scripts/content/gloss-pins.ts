/**
 * Gloss regression pins (content/tests/gloss-pins.json): known false friends and sense errors that must never
 * come back, e.g. de "ja" → bs "da" (not the particle "pa, ionako"), de "mal" never glossed as bs "malo".
 * Checked by validate.ts (errors, so build.ts refuses to write a package) and by gloss-pins.test.ts.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Issue, LoadedLanguage } from './load';
import { CONTENT } from './load';
import type { Lang, VocabItem } from './schema';

export interface GlossPins {
  primary: { course: Lang; id: string; lang: Lang; gloss: string; why?: string }[];
  labelled: { course: Lang; id: string }[];
  forbid: { course: Lang; t: string; lang: Lang; words: string[]; why?: string }[];
}

export const PINS_FILE = path.join(CONTENT, 'tests', 'gloss-pins.json');

export function loadPins(file = PINS_FILE): GlossPins {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) as GlossPins;
}

const norm = (s: string) => s.normalize('NFC').toLocaleLowerCase('en').replace(/[’]/g, "'");
/** Whole-word (or whole-phrase) match, Unicode-aware. */
export function containsWord(gloss: string, word: string): boolean {
  const g = norm(gloss); const w = norm(word);
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^\\p{L}\\p{M}])${esc}($|[^\\p{L}\\p{M}])`, 'u').test(g);
}

export interface PinViolation { file: string; message: string }

/** Check one course's vocabulary (id → {file, item}) against the pins. Also reports pins that match nothing. */
export function checkPins(course: Lang, vocab: Map<string, { file: string; item: VocabItem }>, pins: GlossPins): PinViolation[] {
  const out: PinViolation[] = [];
  const where = `content/tests/gloss-pins.json`;
  for (const p of pins.primary.filter((x) => x.course === course)) {
    const v = vocab.get(p.id);
    if (!v) { out.push({ file: where, message: `gloss pin: vocabulary ${p.id} not found` }); continue; }
    const got = v.item.translations[p.lang]?.[0];
    if (got !== p.gloss) out.push({ file: v.file, message: `gloss pin: ${p.id} ${p.lang} primary gloss must be "${p.gloss}", is "${got}"${p.why ? ` (${p.why})` : ''}` });
  }
  for (const p of pins.labelled.filter((x) => x.course === course)) {
    const v = vocab.get(p.id);
    if (!v) { out.push({ file: where, message: `gloss pin: vocabulary ${p.id} not found` }); continue; }
    for (const [lang, list] of Object.entries(v.item.translations)) {
      if (!list?.[0]?.startsWith('(')) out.push({ file: v.file, message: `gloss pin: ${p.id} ${lang} primary gloss must start with a "(…)" sense label, is "${list?.[0]}"` });
    }
  }
  for (const p of pins.forbid.filter((x) => x.course === course)) {
    const items = [...vocab.values()].filter((v) => norm(v.item.t) === norm(p.t));
    if (!items.length) { out.push({ file: where, message: `gloss pin: no ${course} vocabulary with t "${p.t}"` }); continue; }
    for (const { file, item } of items) {
      for (const g of item.translations[p.lang] ?? []) {
        for (const w of p.words) {
          if (containsWord(g, w)) out.push({ file, message: `gloss pin: ${item.id} (${item.t}) ${p.lang} gloss "${g}" contains forbidden "${w}"${p.why ? ` (${p.why})` : ''}` });
        }
      }
    }
  }
  return out;
}

export function vocabIndex(L: LoadedLanguage): Map<string, { file: string; item: VocabItem }> {
  const m = new Map<string, { file: string; item: VocabItem }>();
  for (const { file, data } of L.lessons.values()) for (const item of data.vocabulary) m.set(item.id, { file, item });
  return m;
}

/** validate.ts hook: pin violations are errors. */
export function validateGlossPins(L: LoadedLanguage, issues: Issue[]): void {
  if (!fs.existsSync(PINS_FILE)) return;
  for (const v of checkPins(L.lang, vocabIndex(L), loadPins())) issues.push({ level: 'error', ...v });
}
