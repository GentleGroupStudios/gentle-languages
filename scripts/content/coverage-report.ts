/**
 * Writes CONTENT_COVERAGE.md from the built content packages (content/dist). Every number in the report is counted
 * from the actual files — nothing is estimated. Run after `npm run content:build`.
 *   npx tsx content/coverage-report.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { EXERCISE_TYPE_KEYS } from '../../packages/shared-types/src/exercise-types';

const LANGS = ['en', 'de', 'tr', 'bs'] as const;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
const NAMES: Record<string, string> = { en: 'English', de: 'German (Deutsch)', tr: 'Turkish (Türkçe)', bs: 'Bosnian (Bosanski)' };
const TARGETS: Record<string, { chapters: number; lessons: number; words: number }> = {
  A1: { chapters: 20, lessons: 160, words: 800 }, A2: { chapters: 25, lessons: 200, words: 1000 }, B1: { chapters: 30, lessons: 300, words: 1500 },
  B2: { chapters: 35, lessons: 350, words: 2000 }, C1: { chapters: 40, lessons: 400, words: 2500 },
};

const root = path.resolve(__dirname, '../..');
const dist = path.join(root, 'content', 'dist');
type Any = Record<string, any>; // package JSON is validated by validate.ts; this report only counts

function load(lang: string): Any | null {
  const f = path.join(dist, `${lang}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}

/** Instruction languages = every supported language except the target. Counts L10n maps missing one of them. */
function missingTranslations(node: unknown, instruction: string[], acc = { maps: 0, missing: 0 }) {
  if (Array.isArray(node)) node.forEach((n) => missingTranslations(n, instruction, acc));
  else if (node && typeof node === 'object') {
    const o = node as Any;
    const keys = Object.keys(o);
    const isL10n = keys.length > 0 && keys.every((k) => (LANGS as readonly string[]).includes(k)) && keys.some((k) => typeof o[k] === 'string' || Array.isArray(o[k]));
    if (isL10n) {
      acc.maps++;
      if (instruction.some((l) => o[l] === undefined || o[l] === '' || (Array.isArray(o[l]) && o[l].length === 0))) acc.missing++;
    } else Object.values(o).forEach((v) => missingTranslations(v, instruction, acc));
  }
  return acc;
}

const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : '—');
const out: string[] = [];
const now = new Date().toISOString().slice(0, 10);
out.push('# Content coverage', '');
out.push(`Generated ${now} by \`scripts/content/coverage-report.ts\` from \`content/dist\`. All counts are real file counts.`, '');
out.push('**Review status:** all content is AI-assisted and has the status `draft` unless shown otherwise. Nothing has been professionally reviewed yet. Planning targets are the project targets per target language, not CEFR requirements.', '');

const totals = { lessons: 0, planned: 0, exercises: 0, words: 0, grammar: 0, readings: 0, dialogues: 0 };
const summary: string[] = ['| Target language | Chapters planned | Lessons authored / planned / target | Vocabulary (target) | Exercises | Grammar topics | Readings | Dialogues | L10n maps complete |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
const details: string[] = [];
const skillTotals: Record<string, number> = {};
const typesUsed = new Set<string>();

for (const lang of LANGS) {
  const pkg = load(lang);
  if (!pkg) { summary.push(`| ${NAMES[lang]} | — | package missing | | | | | | |`); continue; }
  const instruction = LANGS.filter((l) => l !== lang);
  const lessons: Any[] = pkg.lessons ?? [];
  const exercises = lessons.flatMap((l) => l.exercises ?? []);
  const chapters = (pkg.curriculum?.levels ?? []).flatMap((lv: Any) => lv.chapters ?? []);
  const planned = chapters.flatMap((c: Any) => (c.units ?? []).flatMap((u: Any) => u.lessons ?? [])).length;
  const tr = missingTranslations({ c: pkg.curriculum, l: lessons, v: pkg.vocabulary, g: pkg.grammar, r: pkg.readings, d: pkg.dialogues }, instruction);
  for (const e of exercises) { skillTotals[e.skill] = (skillTotals[e.skill] ?? 0) + 1; typesUsed.add(e.type); }
  totals.lessons += lessons.length; totals.planned += planned; totals.exercises += exercises.length; totals.words += (pkg.vocabulary ?? []).length;
  totals.grammar += (pkg.grammar ?? []).length; totals.readings += (pkg.readings ?? []).length; totals.dialogues += (pkg.dialogues ?? []).length;
  summary.push(`| ${NAMES[lang]} | ${chapters.length} / 150 | ${lessons.length} / ${planned} / 1,410 | ${(pkg.vocabulary ?? []).length} (7,800) | ${exercises.length} | ${(pkg.grammar ?? []).length} | ${(pkg.readings ?? []).length} | ${(pkg.dialogues ?? []).length} | ${pct(tr.maps - tr.missing, tr.maps)} |`);

  details.push(`## ${NAMES[lang]} (target \`${lang}\`, instruction languages: ${instruction.join(', ')})`, '');
  details.push('| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|');
  for (const level of LEVELS) {
    const lv = (pkg.curriculum?.levels ?? []).find((x: Any) => x.level === level);
    const t = TARGETS[level]!;
    const ls = lessons.filter((l) => l.level === level);
    const ex = ls.flatMap((l) => l.exercises ?? []);
    const by = (s: string) => ex.filter((e: Any) => e.skill === s).length;
    const lvChapters = lv?.chapters ?? [];
    const lvPlanned = lvChapters.flatMap((c: Any) => (c.units ?? []).flatMap((u: Any) => u.lessons ?? [])).length;
    const statuses = Object.entries(ls.reduce((a: Any, l) => ({ ...a, [l.status]: (a[l.status] ?? 0) + 1 }), {})).map(([k, v]) => `${k}: ${v}`).join(', ') || '—';
    details.push(`| ${level} | ${lvChapters.length} (${t.chapters}) | ${ls.length} / ${lvPlanned} (${t.lessons}) | ${(pkg.vocabulary ?? []).filter((v: Any) => v.level === level).length} (${t.words}) | ${ex.length} | ${by('vocabulary')} | ${by('grammar')} | ${by('reading')} | ${by('writing')} | ${by('listening')} | ${by('speaking')} | ${by('communication')} | ${(pkg.grammar ?? []).filter((g: Any) => g.level === level).length} | ${(pkg.readings ?? []).filter((r: Any) => r.level === level).length} | ${(pkg.dialogues ?? []).filter((d: Any) => d.level === level).length} | ${statuses} |`);
  }
  details.push('', `Translation completeness: ${tr.maps - tr.missing} of ${tr.maps} multilingual text fields have all instruction languages (${pct(tr.maps - tr.missing, tr.maps)}).`, '');

  const authoredChapters = chapters.filter((c: Any) => lessons.some((l) => l.chapterId === c.id));
  if (authoredChapters.length) {
    details.push('<details><summary>Per chapter</summary>', '', '| Chapter | Topic | Lessons authored / planned | Exercises |', '|---|---|---:|---:|');
    for (const c of chapters) {
      const cl = lessons.filter((l) => l.chapterId === c.id);
      const cp = (c.units ?? []).flatMap((u: Any) => u.lessons ?? []).length;
      if (cl.length) details.push(`| ${c.id} | ${c.topic ?? ''} | ${cl.length} / ${cp} | ${cl.flatMap((l) => l.exercises ?? []).length} |`);
    }
    details.push('', '</details>', '');
  }
}

out.push('## Summary per target language', '', ...summary, '');
out.push(`**Totals:** ${totals.lessons} of ${totals.planned} planned lesson slots authored (project target 5,640); ${totals.words} vocabulary entries (target 31,200); ${totals.exercises} exercises; ${totals.grammar} grammar topics; ${totals.readings} readings; ${totals.dialogues} library dialogues.`, '');
out.push('Course pairs: all 12 directed combinations are served from these 4 target-language packages. Each package carries explanations and translations for the 3 other languages, so a lesson is written once per target language and localized per instruction language.', '');
out.push('## Exercises by skill (all languages)', '', '| Skill | Exercises |', '|---|---:|', ...Object.entries(skillTotals).sort((a, b) => b[1] - a[1]).map(([s, n]) => `| ${s} | ${n} |`), '');
out.push(`Exercise types used in content: ${typesUsed.size} of ${EXERCISE_TYPE_KEYS.length} types in the engine catalog.`, '');
const unused = EXERCISE_TYPE_KEYS.filter((t) => !typesUsed.has(t));
if (unused.length) out.push(`Not yet used in content: ${unused.join(', ')}.`, '');
out.push('## Audio', '', 'No pre-recorded or pre-generated audio files are shipped. Exercises carry `audio.text`; the app plays it with server TTS when Azure Speech is configured, otherwise with the device text-to-speech. Synthetic voices are never presented as native-speaker recordings.', '');
out.push(...details);

fs.writeFileSync(path.join(root, 'CONTENT_COVERAGE.md'), out.join('\n'));
console.log(`CONTENT_COVERAGE.md written: ${totals.lessons}/${totals.planned} lessons, ${totals.exercises} exercises, ${totals.words} words`);
