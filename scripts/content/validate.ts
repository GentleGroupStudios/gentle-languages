/**
 * Content validation.
 *   npx tsx content/validate.ts [--lang de] [--strict]
 * Exit code 1 if errors (or warnings in --strict).
 */
import fs from 'node:fs';
import path from 'node:path';
import { EXERCISE_TYPES, exerciseTypeInfo } from '../../packages/shared-types/src/exercise-types';
import { Issue, LoadedLanguage, availableLanguages, requiredInstructionLangs, loadLanguage, CONTENT } from './load';
import { LANGS, Lang, ExplicitExercise, OPTIONAL_TRANSLATION_LANGS } from './schema';
import { validateGlossPins } from './gloss-pins';

const LANG_SET = new Set<string>(LANGS);

function isL10nLike(v: unknown): v is Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length > 0 && keys.every((k) => LANG_SET.has(k));
}

/**
 * Optional-translation tally per target language: how many localized maps carry each optional language
 * (OPTIONAL_TRANSLATION_LANGS, currently "es" and "fr"). Reported as one summary line per course, never per field.
 */
export type OptionalTally = Record<string, { maps: number; present: Record<string, number> }>;
let optionalTally: OptionalTally = {};
export function resetOptionalTally(): OptionalTally { const t = optionalTally; optionalTally = {}; return t; }

/** Walk any object and verify that every localized map contains all required instruction languages. */
function checkL10n(node: unknown, target: Lang, file: string, p: string, issues: Issue[]) {
  if (Array.isArray(node)) { node.forEach((n, i) => checkL10n(n, target, file, `${p}[${i}]`, issues)); return; }
  if (!node || typeof node !== 'object') return;
  if (isL10nLike(node)) {
    const missing = requiredInstructionLangs(target).filter((l) => !(l in node));
    if (missing.length) issues.push({ level: 'error', file, message: `Missing translation [${missing.join(',')}] at ${p}` });
    const optional = OPTIONAL_TRANSLATION_LANGS.filter((l) => l !== target);
    if (optional.length) {
      const t = (optionalTally[target] ??= { maps: 0, present: {} });
      t.maps++;
      for (const l of optional) if (l in node) t.present[l] = (t.present[l] ?? 0) + 1;
    }
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k === 'forms') continue;
    checkL10n(v, target, file, p ? `${p}.${k}` : k, issues);
  }
}

function checkExercise(ex: ExplicitExercise, file: string, where: string, issues: Issue[], hasDialogue = false) {
  const info = exerciseTypeInfo(ex.type);
  if (!info) { issues.push({ level: 'error', file, message: `${where}: unknown exercise type "${ex.type}"` }); return; }
  if (info.archetype !== ex.archetype) {
    issues.push({ level: 'error', file, message: `${where}: type ${ex.type} requires archetype ${info.archetype}, got ${ex.archetype}` });
  }
  // Audio-prompt types (listen_*, dictation, dialogue comprehension …) are unplayable without a target-language text.
  const spoken = ex.archetype === 'speak' && !!((ex as { text?: string }).text || (ex as { question?: string }).question);
  if (info.audioPrompt && !ex.audioText && !hasDialogue && !spoken) {
    issues.push({ level: 'error', file, message: `${where}: ${ex.type} needs audioText (the text the learner hears) or a lesson dialogue` });
  }
  switch (ex.archetype) {
    case 'choice': {
      const idx = Array.isArray(ex.correct) ? ex.correct : [ex.correct];
      if (idx.some((i) => i >= ex.options.length)) issues.push({ level: 'error', file, message: `${where}: correct index out of range` });
      const seen = new Set(ex.options.map((o) => JSON.stringify(o)));
      if (seen.size !== ex.options.length) issues.push({ level: 'error', file, message: `${where}: duplicate options` });
      break;
    }
    case 'cloze': {
      const n = (ex.text.match(/___/g) ?? []).length;
      if (n !== ex.blanks.length) issues.push({ level: 'error', file, message: `${where}: ${n} blanks in text but ${ex.blanks.length} blank definitions` });
      ex.blanks.forEach((b, i) => {
        if (b.options && !b.answers.some((a) => b.options!.includes(a))) {
          issues.push({ level: 'error', file, message: `${where}: blank ${i} answers not among options` });
        }
      });
      break;
    }
    case 'roleplay':
      ex.turns.forEach((t, i) => {
        if (t.options && (t.correct === undefined || t.correct >= t.options.length)) {
          issues.push({ level: 'error', file, message: `${where}: turn ${i} has options without valid correct index` });
        }
      });
      break;
    case 'open':
      if (ex.minWords && ex.maxWords && ex.minWords > ex.maxWords) issues.push({ level: 'error', file, message: `${where}: minWords > maxWords` });
      break;
    default:
      break;
  }
}

export function validateLanguage(L: LoadedLanguage, issues: Issue[]) {
  const target = L.lang;
  const outlineIds = new Map<string, { level: string; chapter: string }>();
  const grammarRefs = new Set<string>();

  const emptyCourse = !L.curriculum && L.lessons.size === 0 && L.grammar.size === 0 && L.readings.size === 0 && L.dialogues.size === 0;
  if (emptyCourse) {
    // A course folder without any content yet (e.g. a newly added language): nothing to validate, coverage shows 0.
  } else if (!L.curriculum) {
    issues.push({ level: 'warning', file: `content/${target}/curriculum.json`, message: 'No curriculum' });
  } else {
    const cfile = `content/${target}/curriculum.json`;
    if (L.curriculum.targetLanguage !== target) issues.push({ level: 'error', file: cfile, message: 'targetLanguage mismatch' });
    checkL10n(L.curriculum, target, cfile, '', issues);
    const ids = new Set<string>();
    for (const lv of L.curriculum.levels) {
      for (const ch of lv.chapters) {
        for (const id of [ch.id]) { if (ids.has(id)) issues.push({ level: 'error', file: cfile, message: `Duplicate id ${id}` }); ids.add(id); }
        ch.grammarTopics.forEach((g) => grammarRefs.add(g));
        for (const u of ch.units) {
          if (ids.has(u.id)) issues.push({ level: 'error', file: cfile, message: `Duplicate id ${u.id}` }); ids.add(u.id);
          for (const ls of u.lessons) {
            if (ids.has(ls.id)) issues.push({ level: 'error', file: cfile, message: `Duplicate id ${ls.id}` }); ids.add(ls.id);
            outlineIds.set(ls.id, { level: lv.level, chapter: ch.id });
            ls.grammarTopics.forEach((g) => grammarRefs.add(g));
          }
        }
      }
    }
  }

  // Lessons
  const vocabIds = new Map<string, string>();
  const sentenceSeen = new Map<string, string>();
  const orderedLessons = [...L.lessons.values()].sort((a, b) => a.data.id.localeCompare(b.data.id));
  for (const { file, data } of orderedLessons) {
    checkL10n(data, target, file, '', issues);
    if (L.curriculum && !outlineIds.has(data.id)) issues.push({ level: 'error', file, message: `Lesson ${data.id} not in curriculum` });
    const contentCount = data.vocabulary.length + data.sentences.length + data.exercises.length
      + (data.dialogue ? 1 : 0) + (data.reading ? 1 : 0);
    if (contentCount === 0) issues.push({ level: 'error', file, message: 'Empty lesson' });
    for (const v of data.vocabulary) {
      if (vocabIds.has(v.id)) issues.push({ level: 'error', file, message: `Duplicate vocabulary id ${v.id} (first in ${vocabIds.get(v.id)})` });
      vocabIds.set(v.id, file);
      if (!v.id.startsWith(`${target}-`)) issues.push({ level: 'warning', file, message: `Vocabulary id ${v.id} should start with "${target}-"` });
      if (v.example && !v.example.t) issues.push({ level: 'error', file, message: `Empty example for ${v.id}` });
    }
    for (const r of data.reviewVocabulary) {
      if (!vocabIds.has(r)) issues.push({ level: 'warning', file, message: `reviewVocabulary "${r}" not defined in an earlier lesson` });
    }
    data.sentences.forEach((s, i) => {
      if (s.focus && !s.t.includes(s.focus)) issues.push({ level: 'error', file, message: `sentences[${i}].focus "${s.focus}" not found in "${s.t}"` });
      const key = s.t.toLocaleLowerCase(target);
      if (sentenceSeen.has(key)) issues.push({ level: 'warning', file, message: `Repeated sentence "${s.t}" (also in ${sentenceSeen.get(key)})` });
      else sentenceSeen.set(key, file);
    });
    data.exercises.forEach((ex, i) => checkExercise(ex, file, `exercises[${i}]`, issues, !!data.dialogue));
    if (data.grammarNote) grammarRefs.add(data.grammarNote.topicId);
    data.reading?.questions.forEach((q, i) => {
      if (q.correct >= q.options.length) issues.push({ level: 'error', file, message: `reading.questions[${i}] correct out of range` });
    });
  }

  // Grammar
  for (const { file, data } of L.grammar.values()) {
    checkL10n(data, target, file, '', issues);
    if (data.targetLanguage !== target) issues.push({ level: 'error', file, message: 'targetLanguage mismatch' });
    data.exercises.forEach((ex, i) => checkExercise(ex, file, `exercises[${i}]`, issues));
  }
  for (const { file, data } of L.grammar.values()) {
    for (const r of data.related) {
      if (!L.grammar.has(r)) issues.push({ level: 'warning', file, message: `related grammar topic "${r}" does not exist` });
    }
  }
  for (const g of grammarRefs) {
    if (!L.grammar.has(g)) issues.push({ level: 'warning', file: `content/${target}`, message: `Grammar topic "${g}" referenced but not authored` });
  }
  for (const { file, data } of [...L.readings.values(), ...L.dialogues.values()]) {
    checkL10n(data, target, file, '', issues);
    (data as { questions: { correct: number; options: unknown[] }[] }).questions.forEach((q, i) => {
      if (q.correct >= q.options.length) issues.push({ level: 'error', file, message: `questions[${i}] correct out of range` });
    });
  }
  // known false friends / sense errors (content/tests/gloss-pins.json)
  validateGlossPins(L, issues);
}

export function coverage(L: LoadedLanguage) {
  const levels: Record<string, Record<string, number>> = {};
  for (const lv of L.curriculum?.levels ?? []) {
    let lessons = 0; let authored = 0; let vocab = 0; let sentences = 0; let explicit = 0; let dialogues = 0; let readings = 0;
    const status: Record<string, number> = {};
    const skillKinds: Record<string, number> = {};
    for (const ch of lv.chapters) for (const u of ch.units) for (const ls of u.lessons) {
      lessons++;
      skillKinds[ls.kind] = (skillKinds[ls.kind] ?? 0) + 1;
      const src = L.lessons.get(ls.id)?.data;
      if (!src) continue;
      authored++;
      vocab += src.vocabulary.length; sentences += src.sentences.length; explicit += src.exercises.length;
      if (src.dialogue) dialogues++; if (src.reading) readings++;
      status[src.status] = (status[src.status] ?? 0) + 1;
    }
    levels[lv.level] = {
      chapters: lv.chapters.length, lessonsPlanned: lessons, lessonsAuthored: authored,
      vocabulary: vocab, sentences, explicitExercises: explicit, dialogues, readings,
      ...Object.fromEntries(Object.entries(status).map(([k, v]) => [`status_${k}`, v])),
    };
  }
  const grammarByLevel: Record<string, number> = {};
  for (const { data } of L.grammar.values()) grammarByLevel[data.level] = (grammarByLevel[data.level] ?? 0) + 1;
  return {
    levels, grammarTopics: L.grammar.size, grammarByLevel,
    libraryReadings: L.readings.size, libraryDialogues: L.dialogues.size,
  };
}

function main() {
  const args = process.argv.slice(2);
  const only = args.includes('--lang') ? args[args.indexOf('--lang') + 1] as Lang : undefined;
  const strict = args.includes('--strict');
  const quiet = args.includes('--quiet');
  const issues: Issue[] = [];
  const langs = availableLanguages().filter((l) => !only || l === only);
  const report: Record<string, unknown> = {};
  for (const lang of langs) {
    const L = loadLanguage(lang, issues);
    validateLanguage(L, issues);
    report[lang] = coverage(L);
  }
  const errors = issues.filter((i) => i.level === 'error');
  const warnings = issues.filter((i) => i.level === 'warning');
  const show = (list: Issue[], max: number) => list.slice(0, max).forEach((i) => console.log(`${i.level.toUpperCase()} ${i.file}: ${i.message}`));
  show(errors, 200);
  if (!quiet) show(warnings, 100);
  // One line per course for optional (not yet required) translation languages — informational, not a warning.
  for (const [target, t] of Object.entries(resetOptionalTally())) {
    for (const l of OPTIONAL_TRANSLATION_LANGS.filter((x) => x !== target)) {
      console.log(`INFO ${target}: optional "${l}" translations: ${t.present[l] ?? 0} of ${t.maps} localized fields present (missing ones fall back to English)`);
    }
  }
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
  console.log(JSON.stringify(report, null, 2));
  if (!only) fs.writeFileSync(path.join(CONTENT, 'coverage.json'), JSON.stringify({ generatedAt: new Date().toISOString(), exerciseTypes: Object.keys(EXERCISE_TYPES).length, languages: report }, null, 2));
  if (errors.length || (strict && warnings.length)) process.exit(1);
}

if (require.main === module) main();
