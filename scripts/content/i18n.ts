/**
 * Translation memory for optional instruction languages (es, fr) of existing courses.
 *
 *   content/<course>/i18n/<lang>/<part>.json   key -> { src, <lang>, byT? }
 *
 *  - src  = the map's source text exactly as in the content: English, or German when the course is English
 *           (string or array, see sourceLang()).
 *  - key  = first 12 hex chars of sha1(JSON.stringify(src)).
 *  - <lang> = the translation (same type as src; arrays are lists of accepted alternatives).
 *  - byT  = optional context overrides: { "<target-language text of the item>": translation } for the rare
 *           short glosses whose source is ambiguous (e.g. en "light" for both "leicht" and "Licht").
 *
 * Generators rewrite lesson JSON without these languages; apply-translations.ts writes them back from the
 * memory, so the memory (not the lesson JSON) is the source of truth for es/fr in en/de/tr/bs courses (and fr in es).
 * The i18n folders are never read by load.ts / validate.ts / build.ts (they only glob lessons, grammar,
 * reading, dialogues and curriculum).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import fg from 'fast-glob';
import { CONTENT, ROOT } from './load';
import { LANGS, Lang } from './schema';

/**
 * Courses whose content is retrofitted with optional languages. A course never gets its own language as
 * instruction language (course es + lang es does not exist): use isPair() before touching a course/lang pair.
 */
export const I18N_COURSES = ['de', 'en', 'tr', 'bs', 'es'] as const;
export type I18nCourse = (typeof I18N_COURSES)[number];
/** Languages handled by the memory (must be optional, not-yet-required instruction languages). */
export const I18N_LANGS = ['es', 'fr'] as const;
export type I18nLang = (typeof I18N_LANGS)[number];
export const PARTS = ['a1', 'a2', 'b1', 'b2', 'c1', 'grammar', 'curriculum', 'other'] as const;
export type Part = (typeof PARTS)[number];

export type Src = string | string[];
export interface Entry { src: Src; [lang: string]: unknown; byT?: Record<string, Src> }
export type Memory = Map<string, { part: Part; entry: Entry }>;

const LANG_SET = new Set<string>(LANGS);

/** Language the memory key is computed from: English, or German for the English course. */
export const sourceLang = (course: string): Lang => (course === 'en' ? 'de' : 'en');

export const keyOf = (src: Src): string => crypto.createHash('sha1').update(JSON.stringify(src)).digest('hex').slice(0, 12);

export const scratchDir = (course: string, lang: string) => path.join(ROOT, 'scratch', 'i18n', course, lang);
export const memoryDir = (course: string, lang: string) => path.join(CONTENT, course, 'i18n', lang);

export function isL10nLike(v: unknown): v is Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length > 0 && keys.every((k) => LANG_SET.has(k));
}

/** Content JSON files of a course (same folders as load.ts), with the memory part they belong to. */
export function contentFiles(course: string): { file: string; rel: string; part: Part }[] {
  const dir = path.join(CONTENT, course);
  const files = fg.sync(['curriculum.json', 'curriculum/**/*.json', 'lessons/**/*.json', 'grammar/**/*.json',
    'reading/**/*.json', 'dialogues/**/*.json'], { cwd: dir }).sort();
  return files.map((rel) => {
    let part: Part = 'other';
    const m = rel.match(/^lessons\/(a1|a2|b1|b2|c1)\//i);
    if (m) part = m[1].toLowerCase() as Part;
    else if (rel.startsWith('grammar/')) part = 'grammar';
    else if (rel.startsWith('curriculum')) part = 'curriculum';
    return { file: path.join(dir, rel), rel: `content/${course}/${rel}`, part };
  });
}

export interface MapVisit {
  map: Record<string, unknown>;
  /** Nearest target-language text ("t") of an enclosing item, used as disambiguation context. */
  ctx?: string;
  path: string;
}

/** Visit every localized map (L10n / L10nList) of a JSON tree, skipping vocabulary "forms" like validate.ts. */
export function walkMaps(node: unknown, cb: (v: MapVisit) => void, ctx?: string, p = ''): void {
  if (Array.isArray(node)) { node.forEach((n, i) => walkMaps(n, cb, ctx, `${p}[${i}]`)); return; }
  if (!node || typeof node !== 'object') return;
  if (isL10nLike(node)) { cb({ map: node as Record<string, unknown>, ctx, path: p }); return; }
  const obj = node as Record<string, unknown>;
  const here = typeof obj.t === 'string' ? obj.t : ctx;
  for (const [k, v] of Object.entries(obj)) {
    if (k === 'forms') continue;
    walkMaps(v, cb, here, p ? `${p}.${k}` : k);
  }
}

/** Insert `lang` into a map keeping key order stable: right after the closest preceding language in LANGS order. */
export function setLang(map: Record<string, unknown>, lang: string, value: unknown): void {
  if (lang in map) { map[lang] = value; return; }
  const order = LANGS as readonly string[];
  const idx = order.indexOf(lang);
  const entries = Object.entries(map);
  let insertAt = 0;
  entries.forEach(([k], i) => { const o = order.indexOf(k); if (o >= 0 && o < idx) insertAt = i + 1; });
  entries.splice(insertAt, 0, [lang, value]);
  for (const k of Object.keys(map)) delete map[k];
  for (const [k, v] of entries) map[k] = v;
}

export function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}
export function writeJson(file: string, data: unknown): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

export function loadMemory(course: string, lang: string): Memory {
  const mem: Memory = new Map();
  for (const part of PARTS) {
    const f = path.join(memoryDir(course, lang), `${part}.json`);
    if (!fs.existsSync(f)) continue;
    const data = readJson(f) as Record<string, Entry>;
    for (const [key, entry] of Object.entries(data)) {
      if (keyOf(entry.src) !== key) throw new Error(`${f}: key ${key} does not match its src (expected ${keyOf(entry.src)})`);
      if (mem.has(key)) throw new Error(`${f}: key ${key} also in ${mem.get(key)!.part}.json`);
      mem.set(key, { part, entry });
    }
  }
  return mem;
}

/** Write the memory back, one file per part, sorted keys, entry fields in order src, <lang>, byT. */
export function saveMemory(course: string, lang: string, mem: Memory): void {
  for (const part of PARTS) {
    const keys = [...mem.entries()].filter(([, v]) => v.part === part).map(([k]) => k).sort();
    const f = path.join(memoryDir(course, lang), `${part}.json`);
    if (!keys.length) { if (fs.existsSync(f)) fs.unlinkSync(f); continue; }
    const out: Record<string, Entry> = {};
    for (const k of keys) {
      const e = mem.get(k)!.entry;
      const o: Entry = { src: e.src, [lang]: e[lang] };
      if (e.byT && Object.keys(e.byT).length) o.byT = Object.fromEntries(Object.entries(e.byT).sort(([a], [b]) => a.localeCompare(b)));
      out[k] = o;
    }
    writeJson(f, out);
  }
}

const CYR = /[\u0400-\u04FF]/;
const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;
const placeholders = (s: string) => (s.match(/\{\{[^}]+\}\}/g) ?? []).sort().join(',');

/**
 * Vulgar or crude words that must never appear in a translation (owner's rule: no vulgar words in any language,
 * including idioms, glosses and alternatives). Matched as whole words, case-insensitive. A word that also occurs
 * in the source text is allowed, because it is then quoted target-language material (Bosnian "puta" = "times").
 */
export const CRUDE_WORDS: Record<string, string[]> = {
  es: ['mierda', 'mierdas', 'joder', 'jodido', 'jodida', 'jodidos', 'jodidas', 'jódete', 'coño', 'coños', 'puta', 'putas',
    'puto', 'putos', 'putada', 'hijoputa', 'gilipollas', 'gilipollez', 'cabrón', 'cabrona', 'cabrones', 'hostia', 'hostias',
    'polla', 'pollas', 'cojones', 'cojón', 'follar', 'capullo', 'mamón', 'zorra'],
  fr: ['merde', 'merdes', 'merdique', 'putain', 'putains', 'pute', 'putes', 'con', 'conne', 'connes', 'connard', 'connasse',
    'connerie', 'conneries', 'salope', 'salopes', 'salaud', 'bordel', 'foutre', 'foutu', 'foutue', 'foutus', 'foutues',
    'chier', 'chiant', 'chiante', 'enculé', 'enculée', 'enculés', 'enfoiré', 'enfoirée', 'bite', 'couille', 'couilles'],
};
const words = (s: string) => new Set(s.toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}]+/u).filter(Boolean));

/** Crude words of `lang` found in `tr` that are not part of the source text. */
export function crudeWords(src: Src, tr: Src, lang: string): string[] {
  const list = CRUDE_WORDS[lang];
  if (!list) return [];
  const srcWords = words(Array.isArray(src) ? src.join(' ') : src);
  const trWords = words(Array.isArray(tr) ? tr.join(' ') : tr);
  return list.filter((w) => trWords.has(w) && !srcWords.has(w));
}

/**
 * Check a translation against its source. Errors make the entry unusable; warnings are reported only.
 * With `lang`, translations containing a crude word of that language (CRUDE_WORDS) are rejected.
 */
export function checkTranslation(src: Src, tr: unknown, lang?: string): { errors: string[]; warnings: string[] } {
  const errors: string[] = []; const warnings: string[] = [];
  const crude = () => {
    const found = lang ? crudeWords(src, tr as Src, lang) : [];
    if (found.length) errors.push(`crude word(s): ${found.join(', ')}`);
  };
  if (Array.isArray(src)) {
    if (!Array.isArray(tr) || !tr.length || tr.some((x) => typeof x !== 'string' || !x.trim())) {
      errors.push('expected a non-empty array of non-empty strings');
      return { errors, warnings };
    }
    if (new Set(tr).size !== tr.length) warnings.push('duplicate alternatives');
    for (const s of tr) if (CYR.test(s)) errors.push('Cyrillic characters');
    crude();
    return { errors, warnings };
  }
  if (typeof tr !== 'string' || !tr.trim()) { errors.push('expected a non-empty string'); return { errors, warnings }; }
  if (CYR.test(tr)) errors.push('Cyrillic characters');
  crude();
  if (count(src, /___/g) !== count(tr, /___/g)) errors.push('number of ___ blanks differs');
  if (placeholders(src) !== placeholders(tr)) errors.push('{{placeholders}} differ');
  if (count(src, / \/\/ /g) !== count(tr, / \/\/ /g)) warnings.push('number of " // " separators differs');
  if (count(src, /\n/g) !== count(tr, /\n/g)) warnings.push('number of line breaks differs');
  if (count(src, /\*\*/g) !== count(tr, /\*\*/g)) warnings.push('number of ** markers differs');
  if (count(src, /\|/g) !== count(tr, /\|/g)) warnings.push('number of | separators differs');
  return { errors, warnings };
}

export function parseArgs(argv: string[]) {
  const flags = new Map<string, string | true>();
  const pos: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      flags.set(k, v ?? true);
    } else pos.push(a);
  }
  return { flags, pos };
}

export const isCourse = (x: string | undefined): x is I18nCourse => !!x && (I18N_COURSES as readonly string[]).includes(x);
export const isI18nLang = (x: string | undefined): x is I18nLang => !!x && (I18N_LANGS as readonly string[]).includes(x);
/** A valid course/language pair: the instruction language is never the course language (no es/es). */
export const isPair = (course: string, lang: string): boolean => course !== lang;
