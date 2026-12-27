/**
 * Content build: validate sources, derive exercises deterministically, write import packages.
 *   npx tsx content/build.ts [--lang de] [--allow-errors]
 * Output: content/dist/{lang}.json + content/dist/shared.json + content/dist/manifest.json
 * The backend importer (GentleLanguages.Infrastructure/Content/ContentImporter.cs) consumes these.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { EXERCISE_TYPES, ExerciseType } from '../../packages/shared-types/src/exercise-types';
import { CONTENT, Issue, LoadedLanguage, availableLanguages, loadLanguage } from './load';
import { ExplicitExercise, L10n, L10nList, Lang, Level, LessonSource, SentenceItem, Text, VocabItem } from './schema';
import { coverage, validateLanguage } from './validate';

// ------------------------------------------------------------------ dist types (unresolved, multilingual)

export interface DistExercise {
  id: string; type: ExerciseType; archetype: string; skill: string; difficulty: number; xp: number; level: Level;
  generated: boolean; instruction?: L10n; hint?: L10n; explanation?: L10n;
  audio?: { text: string }; image?: string; timeLimitSec?: number; vocabularyIds: string[];
  data: Record<string, unknown>;
}

const LEVEL_DIFFICULTY: Record<Level, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

// ------------------------------------------------------------------ deterministic RNG

function seeded(seed: string) {
  let h = crypto.createHash('sha256').update(seed).digest().readUInt32LE(0) || 1;
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1_000_000) / 1_000_000; };
}
function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pick<T>(arr: T[], n: number, rnd: () => number): T[] { return shuffle(arr, rnd).slice(0, n); }

/** L10nList → primary-only L10n */
const primary = (l: L10nList): L10n => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, v[0]])) as L10n;

/** Split a target sentence into word tiles; punctuation stays attached to its word. */
export function tokenize(s: string): string[] { return s.trim().split(/\s+/).filter(Boolean); }

// ------------------------------------------------------------------ exercise derivation

interface Ctx {
  lang: Lang; level: Level; lessonId: string; rnd: () => number;
  pool: VocabItem[]; // distractor pool (chapter/level vocabulary)
  focusPool: string[];
}

/** Comparison key for generated answer options: case-, Unicode-form-, whitespace- and punctuation-insensitive (symbols such as − ° € stay). */
export function optionKey(s: string | undefined | null): string {
  return (s ?? '').normalize('NFKC').toLocaleLowerCase('en').replace(/[\s\p{P}]+/gu, ' ').trim();
}

/** Drops options that would look the same as an earlier one (see optionKey). */
export function uniqueOptions(list: string[]): string[] {
  const seen = new Set<string>();
  return list.filter((o) => { const k = optionKey(o); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}

/** Option keys of an item: the target text and, per language, every accepted gloss (the primary one is shown). */
function optionKeys(v: VocabItem): { target: string; gloss: Map<string, Set<string>> } {
  return {
    target: optionKey(v.t),
    gloss: new Map(Object.entries(v.translations).map(([lang, list]) => [lang, new Set((list ?? []).map(optionKey).filter(Boolean))])),
  };
}

/**
 * True when two items would show the same option text, or share an accepted gloss, in the target language or in any
 * instruction language (fr "salut" is a gloss of both "hi" and "hello", so both answers would be right).
 */
function collides(a: ReturnType<typeof optionKeys>, b: ReturnType<typeof optionKeys>): boolean {
  if (a.target === b.target) return true;
  for (const [lang, ga] of a.gloss) {
    const gb = b.gloss.get(lang);
    if (gb) for (const g of ga) if (gb.has(g)) return true;
  }
  return false;
}

/**
 * Picks up to n distractors for v. No two options (v included) may show the same text in the target language or in
 * any instruction language, e.g. fr "salut" for both "Hallo" and "Tschüss", or "Hallo"/"hallo". Same part of speech
 * is preferred; other parts of speech fill up when the same-POS pool has too few distinct items.
 */
export function vocabChoices(v: VocabItem, pool: VocabItem[], rnd: () => number, n = 3): VocabItem[] {
  const taken = [optionKeys(v)];
  const chosen: VocabItem[] = [];
  const candidates = pool.filter((o) => o.id !== v.id);
  const ordered = [...shuffle(candidates.filter((o) => o.pos === v.pos), rnd), ...shuffle(candidates.filter((o) => o.pos !== v.pos), rnd)];
  for (const o of ordered) {
    if (chosen.length >= n) break;
    const k = optionKeys(o);
    if (taken.some((t) => collides(t, k))) continue;
    taken.push(k);
    chosen.push(o);
  }
  return chosen;
}

function deriveExercises(src: LessonSource, kind: string, ctx: Ctx, vocabById: Map<string, VocabItem>): DistExercise[] {
  const out: DistExercise[] = [];
  let g = 0;
  const diff = LEVEL_DIFFICULTY[ctx.level];
  const mk = (type: ExerciseType, data: Record<string, unknown>, extra: Partial<DistExercise> = {}): void => {
    const info = EXERCISE_TYPES[type];
    out.push({
      id: `${ctx.lessonId}-g${String(++g).padStart(2, '0')}`, type, archetype: info.archetype, skill: info.skill,
      difficulty: diff, xp: info.xp, level: ctx.level, generated: true, vocabularyIds: [], data, ...extra,
    });
  };

  const isReview = kind === 'review' || kind === 'checkpoint';
  const newVocab = src.vocabulary;
  const reviewVocab = src.reviewVocabulary.map((id) => vocabById.get(id)).filter((v): v is VocabItem => !!v);
  const focusVocab = isReview ? [...newVocab, ...reviewVocab] : newVocab;

  // 1. Flashcards for new words
  if (!isReview) {
    for (const v of newVocab) {
      mk('flashcards', {
        front: v.t, back: primary(v.translations), vocabularyId: v.id, gender: v.gender ?? null, plural: v.plural ?? null,
        ipa: v.ipa ?? null, example: v.example?.t ?? null, exampleTranslation: v.example?.translations ?? null,
      }, { vocabularyIds: [v.id], audio: { text: v.t }, image: v.image });
    }
  }

  // 2. Recognition: MC translation / reverse / listen-select
  focusVocab.forEach((v, i) => {
    const distractors = vocabChoices(v, ctx.pool, ctx.rnd);
    if (distractors.length < 2) return;
    const opts = shuffle([v, ...distractors], ctx.rnd);
    const correct = opts.findIndex((o) => o.id === v.id);
    const mode = i % 3;
    if (mode === 0) {
      mk('multiple_choice_translation', { question: v.t, options: opts.map((o) => primary(o.translations)), correct }, { vocabularyIds: [v.id], audio: { text: v.t } });
    } else if (mode === 1) {
      mk('reverse_translation', { question: primary(v.translations), options: opts.map((o) => o.t), correct }, { vocabularyIds: [v.id] });
    } else {
      mk('listen_select', { question: null, options: opts.map((o) => o.t), correct }, { vocabularyIds: [v.id], audio: { text: v.t } });
    }
  });

  // 3. Matching (groups of 4-5)
  const matchable = focusVocab.filter((v) => tokenize(v.t).length <= 4);
  for (let i = 0; i + 3 < matchable.length || (i === 0 && matchable.length >= 3); i += 5) {
    const group = matchable.slice(i, i + 5);
    if (group.length < 3) break;
    mk('word_matching', { pairs: group.map((v) => ({ left: v.t, right: primary(v.translations) })) }, { vocabularyIds: group.map((v) => v.id) });
    if (matchable.length < 5) break;
  }

  // 4. Production: typed recall (short items)
  focusVocab.filter((v) => tokenize(v.t).length <= 3).slice(0, isReview ? 6 : 3).forEach((v) => {
    const answers = [v.t, ...(v.lemma && v.lemma !== v.t ? [] : [])];
    mk('vocabulary_recall', { question: primary(v.translations), answers, answerLang: 'target' }, { vocabularyIds: [v.id], hint: v.notes });
  });

  // 5. Sentences
  src.sentences.forEach((s: SentenceItem, i) => {
    const targets = [s.t, ...(s.alt ?? [])];
    const tokens = tokenize(s.t);
    const rotation = i % 4;
    if (rotation === 0 && !s.noOrder && tokens.length >= 3 && tokens.length <= 12) {
      const tokenKeys = new Set(tokens.map(optionKey));
      const distractorWords = pick(uniqueOptions(ctx.pool.map((v) => v.t).filter((w) => !s.t.includes(w) && tokenize(w).length === 1 && !tokenKeys.has(optionKey(w)))), tokens.length > 6 ? 1 : 2, ctx.rnd);
      mk('word_ordering', { question: primary(s.translations), items: tokens, distractors: distractorWords, unit: 'word', alternatives: (s.alt ?? []).map(tokenize) });
    } else if (rotation === 1) {
      mk('translate_sentence', { question: primary(s.translations), answers: targets, answerLang: 'target' });
    } else if (rotation === 2) {
      mk(ctx.level === 'A1' ? 'listen_type' : 'dictation', { question: null, answers: targets, answerLang: 'target' }, { audio: { text: s.t } });
    } else {
      mk('translate_sentence', { question: s.t, answers: s.translations, answerLang: 'instruction' }, { audio: { text: s.t } });
    }
    if (s.focus) {
      const text = s.t.replace(s.focus, '___');
      const others = pick(uniqueOptions(ctx.focusPool.filter((f) => optionKey(f) !== optionKey(s.focus))), 2, ctx.rnd);
      const options = others.length >= 2 ? shuffle([s.focus, ...others], ctx.rnd) : null;
      mk('fill_blank', { text, translation: primary(s.translations), blanks: [{ answers: [s.focus], options }] });
    }
    if (i < 2 || kind === 'speaking') mk('repeat_sentence', { text: s.t, expected: targets }, { audio: { text: s.t } });
  });

  // 6. Dialogue completion
  if (src.dialogue && src.dialogue.lines.length >= 3) {
    const lines = src.dialogue.lines;
    const idxs = [Math.min(1, lines.length - 1), lines.length - 1].filter((v, k, a) => a.indexOf(v) === k);
    for (const idx of idxs) {
      const line = lines[idx];
      const pool = ctx.pool.flatMap((v) => (v.example ? [v.example.t] : [])).filter((t) => t !== line.t);
      const others = lines.filter((_, k) => k !== idx && k !== idx - 1).map((l) => l.t);
      const distractors = pick(uniqueOptions([...others, ...pool].filter((t) => optionKey(t) !== optionKey(line.t))), 2, ctx.rnd);
      if (distractors.length < 2) continue;
      const opts = shuffle([line.t, ...distractors], ctx.rnd);
      const context = lines.slice(Math.max(0, idx - 2), idx).map((l) => `${l.speaker}: ${l.t}`).join('\n');
      mk('dialogue_completion', { question: null, passage: context ? `${context}\n${line.speaker}: …` : `${line.speaker}: …`, options: opts, correct: opts.indexOf(line.t) }, { audio: { text: context.replace(/^[^:]+: /gm, '') } });
    }
  }

  // 7. Reading questions
  if (src.reading) {
    const r = src.reading;
    const long = r.text.split(/\s+/).length > 180;
    r.questions.forEach((q) => {
      mk(q.type, { question: q.question, passage: r.text, options: q.options, correct: q.correct }, { explanation: q.explanation, skill: 'reading', xp: long ? 12 : 8 });
    });
  }
  return out;
}

/** Speaking prompts are heard: the text to repeat, or the spoken question. */
function speakAudio(ex: ExplicitExercise): { text: string } | undefined {
  const e = ex as { text?: string; question?: string };
  const t = e.text ?? e.question;
  return t ? { text: t } : undefined;
}

/** fallbackAudio: the lesson dialogue, played for audio-prompt exercises that carry no audioText of their own. */
function explicitToDist(ex: ExplicitExercise, id: string, level: Level, fallbackAudio?: string): DistExercise {
  const info = EXERCISE_TYPES[ex.type as ExerciseType];
  const { type, archetype, instruction, hint, explanation, difficulty, skill, audioText, image, timeLimitSec, ...rest } = ex as ExplicitExercise & Record<string, unknown>;
  const data: Record<string, unknown> = { ...rest };
  return {
    id, type: type as ExerciseType, archetype, skill: skill ?? info.skill, difficulty: difficulty ?? LEVEL_DIFFICULTY[level],
    xp: info.xp, level, generated: false, instruction, hint, explanation,
    audio: audioText ? { text: audioText } : (info as { audioPrompt?: boolean }).audioPrompt && fallbackAudio ? { text: fallbackAudio } : (archetype === 'speak' ? speakAudio(ex) : undefined),
    image, timeLimitSec, vocabularyIds: [], data,
  };
}

/** Interleave: flashcards → recognition → explicit mixed with production. */
function arrange(generated: DistExercise[], explicit: DistExercise[], maxGenerated: number, rnd: () => number): DistExercise[] {
  const flash = generated.filter((e) => e.type === 'flashcards');
  const recog = generated.filter((e) => ['multiple_choice_translation', 'reverse_translation', 'listen_select', 'word_matching'].includes(e.type));
  const rest = generated.filter((e) => !flash.includes(e) && !recog.includes(e));
  const budget = Math.max(6, maxGenerated - flash.length);
  const recogKeep = recog.slice(0, Math.ceil(budget * 0.4));
  const restKeep = rest.slice(0, budget - recogKeep.length);
  const tail = shuffle([...restKeep, ...explicit], rnd);
  // keep open/speak/roleplay tasks at the end (they are longer)
  const long = tail.filter((e) => ['open', 'roleplay'].includes(e.archetype));
  const short = tail.filter((e) => !long.includes(e));
  return [...flash, ...recogKeep, ...short, ...long];
}

// ------------------------------------------------------------------ build per language

function hashOf(obj: unknown): string { return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex').slice(0, 16); }

export function buildLanguage(L: LoadedLanguage) {
  const lang = L.lang;
  const vocabById = new Map<string, VocabItem>();
  const vocabMeta = new Map<string, { lessonId: string; level: Level; chapterId: string }>();
  const lessonsOut: unknown[] = [];

  // first pass: vocabulary index (curriculum order)
  const outline: { level: Level; chapterId: string; unitId: string; lesson: NonNullable<LoadedLanguage['curriculum']>['levels'][number]['chapters'][number]['units'][number]['lessons'][number] }[] = [];
  for (const lv of L.curriculum?.levels ?? []) for (const ch of lv.chapters) for (const u of ch.units) for (const ls of u.lessons) outline.push({ level: lv.level, chapterId: ch.id, unitId: u.id, lesson: ls });
  for (const o of outline) {
    const src = L.lessons.get(o.lesson.id)?.data;
    src?.vocabulary.forEach((v) => { vocabById.set(v.id, v); vocabMeta.set(v.id, { lessonId: o.lesson.id, level: o.level, chapterId: o.chapterId }); });
  }

  for (const o of outline) {
    const src = L.lessons.get(o.lesson.id)?.data;
    if (!src) continue;
    const rnd = seeded(o.lesson.id);
    const chapterVocab = [...vocabById.values()].filter((v) => vocabMeta.get(v.id)?.chapterId === o.chapterId);
    const levelVocab = [...vocabById.values()].filter((v) => vocabMeta.get(v.id)?.level === o.level);
    const pool = chapterVocab.length >= 8 ? chapterVocab : levelVocab;
    const focusPool = [...L.lessons.values()]
      .filter((x) => x.data.id.startsWith(o.chapterId))
      .flatMap((x) => x.data.sentences.map((s) => s.focus).filter((f): f is string => !!f));
    const ctx: Ctx = { lang, level: o.level, lessonId: o.lesson.id, rnd, pool, focusPool };
    const generated = deriveExercises(src, o.lesson.kind, ctx, vocabById);
    const dialogueAudio = src.dialogue?.lines.map((l) => l.t).join('\n');
    const explicit = src.exercises.map((e, i) => explicitToDist(e, `${o.lesson.id}-x${String(i + 1).padStart(2, '0')}`, o.level, dialogueAudio));
    const maxGenerated = o.lesson.kind === 'review' ? 18 : o.lesson.kind === 'reading' || o.lesson.kind === 'writing' ? 10 : 14;
    const exercises = arrange(generated, explicit, maxGenerated, rnd);
    // reading questions must always survive
    for (const e of generated) if (e.skill === 'reading' && !exercises.includes(e)) exercises.push(e);

    lessonsOut.push({
      id: src.id, level: o.level, chapterId: o.chapterId, unitId: o.unitId, order: o.lesson.order, kind: o.lesson.kind,
      status: src.status, version: src.version, title: o.lesson.title, targetTitle: o.lesson.targetTitle ?? null,
      objectives: o.lesson.objectives, estimatedMinutes: o.lesson.estimatedMinutes, grammarTopics: o.lesson.grammarTopics,
      intro: src.intro ?? null, culturalNote: src.culturalNote ?? null,
      vocabularyIds: src.vocabulary.map((v) => v.id), reviewVocabularyIds: src.reviewVocabulary,
      grammarNote: src.grammarNote ?? null, dialogue: src.dialogue ?? null, reading: src.reading ?? null,
      // Hash covers the built exercises too, so changes to generated exercises (e.g. option de-duplication) are imported.
      exercises, hash: hashOf({ src, exercises }),
    });
  }

  const vocabulary = [...vocabById.values()].map((v) => ({ ...v, ...vocabMeta.get(v.id) }));
  const grammar = [...L.grammar.values()].map(({ data }) => ({
    ...data,
    exercises: data.exercises.map((e, i) => explicitToDist(e, `${data.id}-x${String(i + 1).padStart(2, '0')}`, data.level)),
  }));
  const readings = [...L.readings.values()].map(({ data }) => data);
  const dialogues = [...L.dialogues.values()].map(({ data }) => data);
  const pkg = {
    format: 1, targetLanguage: lang, curriculum: L.curriculum, lessons: lessonsOut, vocabulary, grammar, readings, dialogues,
  };
  return { ...pkg, contentVersion: hashOf(pkg) };
}

function main() {
  const args = process.argv.slice(2);
  const only = args.includes('--lang') ? args[args.indexOf('--lang') + 1] as Lang : undefined;
  const allowErrors = args.includes('--allow-errors');
  const issues: Issue[] = [];
  const dist = path.join(CONTENT, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  const manifest: Record<string, unknown> = {};
  for (const lang of availableLanguages().filter((l) => !only || l === only)) {
    const L = loadLanguage(lang, issues);
    validateLanguage(L, issues);
    const errs = issues.filter((i) => i.level === 'error' && i.file.includes(`content/${lang}`));
    if (errs.length && !allowErrors) {
      errs.slice(0, 30).forEach((e) => console.error(`ERROR ${e.file}: ${e.message}`));
      console.error(`✗ ${lang}: ${errs.length} validation error(s) — package not written (use --allow-errors to skip invalid files)`);
      process.exitCode = 1;
      continue;
    }
    const pkg = buildLanguage(L);
    fs.writeFileSync(path.join(dist, `${lang}.json`), JSON.stringify(pkg));
    const exCount = (pkg.lessons as { exercises: unknown[] }[]).reduce((s, l) => s + l.exercises.length, 0);
    manifest[lang] = { contentVersion: pkg.contentVersion, lessons: pkg.lessons.length, exercises: exCount, vocabulary: pkg.vocabulary.length, grammar: pkg.grammar.length, readings: pkg.readings.length, dialogues: pkg.dialogues.length, coverage: coverage(L) };
    console.log(`✓ ${lang}: ${pkg.lessons.length} lessons, ${exCount} exercises, ${pkg.vocabulary.length} words → dist/${lang}.json`);
  }
  const sharedDir = path.join(CONTENT, 'shared');
  const shared: Record<string, unknown> = {};
  if (fs.existsSync(sharedDir)) {
    for (const f of fs.readdirSync(sharedDir).filter((x) => x.endsWith('.json'))) shared[f.replace(/\.json$/, '')] = JSON.parse(fs.readFileSync(path.join(sharedDir, f), 'utf8'));
  }
  fs.writeFileSync(path.join(dist, 'shared.json'), JSON.stringify({ format: 1, ...shared, contentVersion: hashOf(shared) }));
  fs.writeFileSync(path.join(dist, 'manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), languages: manifest }, null, 2));
}

if (require.main === module) main();

export type { Text };
