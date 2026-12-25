/**
 * Content SOURCE schema (authoring format).
 *
 * Authors write compact lesson sources (vocabulary, sentence pairs, dialogues,
 * readings, grammar notes and hand-authored exercises). The build step
 * (build.ts) validates them and derives the full exercise set deterministically.
 *
 * Conventions
 *  - `t` always holds TARGET-language text.
 *  - L10n objects hold text in INSTRUCTION languages (every language in
 *    REQUIRED_TRANSLATION_LANGS except the target language is required; the
 *    target itself and not-yet-required languages such as "es" and "fr" are optional).
 *  - Translation arrays: the first entry is the primary translation, further
 *    entries are additional ACCEPTED answers (same meaning, different wording).
 */
import { z } from 'zod';

export const LANGS = ['en', 'de', 'tr', 'bs', 'es', 'fr'] as const;
export type Lang = (typeof LANGS)[number];

/**
 * Instruction languages every localized map (L10n / L10nList) MUST contain, minus the target language itself.
 *
 * Spanish ("es") became required on 2026-12-25 after all en/de/tr/bs content was translated (content/<course>/i18n/es,
 * applied with scripts/content/apply-translations.ts). French ("fr") is a supported course and UI language but is NOT required yet:
 * the existing en/de/tr/bs content was written before they existed and has no Spanish/French strings (Spanish
 * content has no French strings either). Missing "es"/"fr" entries fall back to English at runtime (mobile
 * i18n/content helpers and backend L10n.Pick), and the validator prints one summary line per course and optional
 * language instead of a warning per field. Spanish and French course content (content/es, content/fr) still has
 * to carry en, de, tr and bs, because those are all in this list.
 *
 * To switch a language on once the retrofit of existing content is done: add it here, to
 * Languages.RequiredTranslations in backend/GentleLanguages.Domain/Enums.cs and to REQUIRED_LANGS in
 * apps/admin/src/components/ui.tsx.
 */
export const REQUIRED_TRANSLATION_LANGS: readonly Lang[] = ['en', 'de', 'tr', 'bs', 'es'];
/** Supported languages whose translations are tracked but optional (currently: fr). */
export const OPTIONAL_TRANSLATION_LANGS: readonly Lang[] = LANGS.filter((l) => !REQUIRED_TRANSLATION_LANGS.includes(l));
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export type Level = (typeof LEVELS)[number];

export const SKILLS = [
  'vocabulary', 'grammar', 'reading', 'writing', 'listening', 'speaking', 'communication',
] as const;

export const STATUSES = ['draft', 'reviewed', 'approved', 'published'] as const;

export const LESSON_KINDS = [
  'vocabulary', 'grammar', 'dialogue', 'reading', 'listening', 'writing', 'speaking',
  'culture', 'review', 'checkpoint',
] as const;

export const REGISTERS = ['neutral', 'formal', 'informal', 'colloquial', 'literary', 'technical'] as const;

const nonEmpty = z.string().trim().min(1);

/** Partial map; completeness against instruction languages is checked in validate.ts */
export const L10n = z.record(z.enum(LANGS), nonEmpty);
export type L10n = z.infer<typeof L10n>;
export const L10nList = z.record(z.enum(LANGS), z.array(nonEmpty).min(1));
export type L10nList = z.infer<typeof L10nList>;

/** Text: plain string = target-language (or language-neutral) text; object = localized instruction text */
export const Text = z.union([nonEmpty, L10n]);
export type Text = z.infer<typeof Text>;

// ---------------------------------------------------------------- curriculum

export const LessonOutline = z.object({
  id: nonEmpty,
  order: z.number().int().positive(),
  kind: z.enum(LESSON_KINDS),
  title: L10n,
  targetTitle: nonEmpty.optional(),
  objectives: z.array(L10n).min(1),
  grammarTopics: z.array(nonEmpty).default([]),
  estimatedMinutes: z.number().int().min(3).max(45).default(10),
});

export const UnitOutline = z.object({
  id: nonEmpty,
  order: z.number().int().positive(),
  title: L10n,
  lessons: z.array(LessonOutline).min(1),
});

export const ChapterOutline = z.object({
  id: nonEmpty,
  order: z.number().int().positive(),
  title: L10n,
  description: L10n,
  topic: nonEmpty,
  objectives: z.array(L10n).min(1),
  grammarTopics: z.array(nonEmpty).default([]),
  units: z.array(UnitOutline).min(1),
});

export const LevelOutline = z.object({
  level: z.enum(LEVELS),
  title: L10n,
  description: L10n,
  objectives: z.array(L10n).min(1),
  chapters: z.array(ChapterOutline),
});

export const LevelMeta = LevelOutline.omit({ chapters: true });

export const Curriculum = z.object({
  targetLanguage: z.enum(LANGS),
  version: z.number().int().positive(),
  levels: z.array(LevelOutline),
});
export type Curriculum = z.infer<typeof Curriculum>;

// ---------------------------------------------------------------- lesson items

export const Example = z.object({
  t: nonEmpty,
  translations: L10n,
});

export const VocabItem = z.object({
  id: nonEmpty, // e.g. "de-v-guten-morgen" — unique within the target language
  t: nonEmpty, // display form
  lemma: nonEmpty.optional(),
  pos: z.enum([
    'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction',
    'interjection', 'numeral', 'article', 'particle', 'phrase', 'expression', 'suffix', 'determiner',
  ]),
  gender: z.enum(['m', 'f', 'n']).optional(), // only where grammatically relevant (de, bs)
  plural: nonEmpty.optional(),
  ipa: nonEmpty.optional(),
  forms: z.record(nonEmpty, nonEmpty).optional(), // e.g. {"3sg":"heißt","perfect":"hat geheißen"} / Turkish suffix forms / Bosnian cases
  translations: L10nList,
  definition: nonEmpty.optional(), // monolingual definition in target language (B1+)
  synonyms: z.array(nonEmpty).optional(),
  antonyms: z.array(nonEmpty).optional(),
  example: Example.optional(),
  register: z.enum(REGISTERS).default('neutral'),
  region: nonEmpty.optional(), // e.g. "Austria", "US", "colloquial Sarajevo"
  notes: L10n.optional(), // usage notes, common mistakes
  topic: nonEmpty.optional(),
  image: nonEmpty.optional(), // asset key, e.g. "img/apple"
});
export type VocabItem = z.infer<typeof VocabItem>;

export const SentenceItem = z.object({
  t: nonEmpty,
  alt: z.array(nonEmpty).optional(), // other accepted target-language renderings
  translations: L10nList,
  focus: nonEmpty.optional(), // word/phrase inside `t` used for cloze exercises (must occur verbatim)
  register: z.enum(REGISTERS).optional(),
  noOrder: z.boolean().optional(), // set true when word-order tiles would be ambiguous
});
export type SentenceItem = z.infer<typeof SentenceItem>;

export const DialogueLine = z.object({
  speaker: nonEmpty,
  t: nonEmpty,
  translations: L10n,
});

export const Dialogue = z.object({
  title: L10n,
  context: L10n.optional(),
  lines: z.array(DialogueLine).min(2),
});

// ---------------------------------------------------------------- explicit exercises (archetypes)

const base = {
  type: nonEmpty, // one of EXERCISE_TYPES (see exercise-types.ts)
  instruction: L10n.optional(),
  hint: L10n.optional(),
  explanation: L10n.optional(),
  difficulty: z.number().int().min(1).max(5).optional(),
  skill: z.enum(SKILLS).optional(),
  audioText: nonEmpty.optional(), // target-language text to speak (TTS / audio asset)
  image: nonEmpty.optional(),
  timeLimitSec: z.number().int().positive().optional(),
};

export const ChoiceEx = z.object({
  ...base,
  archetype: z.literal('choice'),
  question: Text.optional(),
  passage: Text.optional(),
  options: z.array(Text).min(2),
  correct: z.union([z.number().int().min(0), z.array(z.number().int().min(0)).min(1)]),
});

export const ClozeEx = z.object({
  ...base,
  archetype: z.literal('cloze'),
  /** Use "___" for each blank, in order. Target-language text. */
  text: nonEmpty,
  translation: L10n.optional(),
  blanks: z.array(z.object({
    answers: z.array(nonEmpty).min(1),
    options: z.array(nonEmpty).optional(), // if present: rendered as choice per blank
  })).min(1),
});

export const InputEx = z.object({
  ...base,
  archetype: z.literal('input'),
  question: Text,
  /** answers in target language (string[]) or in instruction language (L10nList) */
  answers: z.union([z.array(nonEmpty).min(1), L10nList]),
  answerLang: z.enum(['target', 'instruction']).default('target'),
});

export const OrderEx = z.object({
  ...base,
  archetype: z.literal('order'),
  question: Text.optional(),
  items: z.array(nonEmpty).min(2), // in correct order
  distractors: z.array(nonEmpty).optional(),
  unit: z.enum(['word', 'sentence']).default('word'),
  alternatives: z.array(z.array(nonEmpty)).optional(), // other valid orders
});

export const MatchEx = z.object({
  ...base,
  archetype: z.literal('match'),
  pairs: z.array(z.object({ left: Text, right: Text })).min(2),
});

export const CategorizeEx = z.object({
  ...base,
  archetype: z.literal('categorize'),
  categories: z.array(z.object({ label: Text, items: z.array(Text).min(1) })).min(2),
});

export const OpenEx = z.object({
  ...base,
  archetype: z.literal('open'),
  task: L10n,
  minWords: z.number().int().positive().optional(),
  maxWords: z.number().int().positive().optional(),
  rubric: z.array(z.enum([
    'grammar', 'spelling', 'vocabulary', 'structure', 'clarity', 'coherence', 'formality', 'task',
  ])).default(['grammar', 'vocabulary', 'task']),
  modelAnswer: nonEmpty.optional(),
  sourceText: nonEmpty.optional(), // e.g. text to correct or summarize
  checklist: z.array(L10n).optional(), // self-assessment points when AI feedback is unavailable
});

export const SpeakEx = z.object({
  ...base,
  archetype: z.literal('speak'),
  text: nonEmpty.optional(), // text to repeat / read aloud
  question: Text.optional(), // spoken question / prompt
  modelAnswer: nonEmpty.optional(),
  expected: z.array(nonEmpty).optional(), // acceptable transcripts
});

export const RoleplayEx = z.object({
  ...base,
  archetype: z.literal('roleplay'),
  scenarioId: nonEmpty.optional(),
  setup: L10n,
  /** Scripted fallback (works without AI): learner picks/types replies */
  turns: z.array(z.object({
    speaker: nonEmpty,
    t: nonEmpty,
    translations: L10n.optional(),
    learner: z.boolean().optional(),
    options: z.array(nonEmpty).optional(),
    correct: z.number().int().min(0).optional(),
  })).min(2),
});

export const ExplicitExercise = z.discriminatedUnion('archetype', [
  ChoiceEx, ClozeEx, InputEx, OrderEx, MatchEx, CategorizeEx, OpenEx, SpeakEx, RoleplayEx,
]);
export type ExplicitExercise = z.infer<typeof ExplicitExercise>;

export const ReadingQuestion = z.object({
  type: z.enum(['true_false', 'mc_comprehension', 'main_idea', 'specific_information', 'contextual_vocabulary']),
  question: Text,
  options: z.array(Text).min(2),
  correct: z.number().int().min(0),
  explanation: L10n.optional(),
});

export const Reading = z.object({
  id: nonEmpty.optional(),
  title: Text,
  genre: z.enum([
    'story', 'conversation', 'article', 'message', 'email', 'news', 'culture', 'professional', 'academic', 'essay',
  ]),
  text: nonEmpty, // target language; paragraphs separated by \n\n
  translation: L10n.optional(), // parallel translation
  glossary: z.array(z.object({ t: nonEmpty, translations: L10n })).optional(),
  questions: z.array(ReadingQuestion).default([]),
});

export const GrammarNote = z.object({
  topicId: nonEmpty,
  summary: L10n, // short explanation in instruction language
  examples: z.array(Example).default([]),
});

export const LessonSource = z.object({
  id: nonEmpty,
  status: z.enum(STATUSES).default('draft'),
  version: z.number().int().positive().default(1),
  intro: L10n.optional(),
  vocabulary: z.array(VocabItem).default([]),
  reviewVocabulary: z.array(nonEmpty).default([]), // ids of earlier vocabulary to recycle
  sentences: z.array(SentenceItem).default([]),
  dialogue: Dialogue.optional(),
  reading: Reading.optional(),
  grammarNote: GrammarNote.optional(),
  culturalNote: L10n.optional(),
  exercises: z.array(ExplicitExercise).default([]),
});
export type LessonSource = z.infer<typeof LessonSource>;

// ---------------------------------------------------------------- grammar topics

export const GrammarTopic = z.object({
  id: nonEmpty, // e.g. "de-g-dative-case"
  targetLanguage: z.enum(LANGS),
  level: z.enum(LEVELS),
  category: nonEmpty, // e.g. "cases", "verbs", "word-order", "suffixes"
  title: L10n,
  status: z.enum(STATUSES).default('draft'),
  /** Explanation per instruction language. Markdown allowed (headings, lists, tables, **bold**). */
  explanation: L10n,
  rules: z.array(z.object({
    title: L10n,
    body: L10n,
    examples: z.array(Example).default([]),
  })).default([]),
  /** Mistakes are often instruction-language specific (interference). */
  commonMistakes: z.array(z.object({
    wrong: nonEmpty,
    right: nonEmpty,
    explanation: L10n,
  })).default([]),
  exercises: z.array(ExplicitExercise).default([]),
  related: z.array(nonEmpty).default([]),
});
export type GrammarTopic = z.infer<typeof GrammarTopic>;

/** Standalone reading library item: content/{lang}/reading/{level}/{id}.json */
export const LibraryReading = Reading.extend({
  id: nonEmpty,
  targetLanguage: z.enum(LANGS),
  level: z.enum(LEVELS),
  status: z.enum(STATUSES).default('draft'),
  topic: nonEmpty.optional(),
});

/** Standalone dialogue/listening item: content/{lang}/dialogues/{level}/{id}.json */
export const LibraryDialogue = Dialogue.extend({
  id: nonEmpty,
  targetLanguage: z.enum(LANGS),
  level: z.enum(LEVELS),
  status: z.enum(STATUSES).default('draft'),
  genre: z.enum([
    'dialogue', 'conversation', 'announcement', 'telephone', 'interview', 'story', 'podcast', 'discussion', 'lecture',
  ]).default('dialogue'),
  questions: z.array(ReadingQuestion).default([]),
});
