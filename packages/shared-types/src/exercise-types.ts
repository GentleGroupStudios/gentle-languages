/**
 * Catalog of exercise types. Each type is rendered by one of a small set of
 * archetype renderers; the type controls default instructions, skill
 * attribution and minor rendering options. Adding a type = adding an entry.
 * Keep in sync with backend: GentleLanguages.Domain/Exercises/ExerciseTypes.cs
 */
export type Archetype =
  | 'choice' | 'cloze' | 'input' | 'order' | 'match' | 'categorize'
  | 'open' | 'speak' | 'roleplay' | 'flashcard';

export type Skill =
  | 'vocabulary' | 'grammar' | 'reading' | 'writing' | 'listening' | 'speaking' | 'communication';

export interface ExerciseTypeInfo {
  archetype: Archetype;
  skill: Skill;
  /** audio is played as the stimulus (listening) */
  audioPrompt?: boolean;
  /** requires microphone */
  microphone?: boolean;
  /** evaluated by rubric (AI or self-assessment), not exact matching */
  rubric?: boolean;
  /** XP base reward */
  xp: number;
}

export const EXERCISE_TYPES = {
  // Vocabulary
  multiple_choice_translation: { archetype: 'choice', skill: 'vocabulary', xp: 5 },
  reverse_translation: { archetype: 'choice', skill: 'vocabulary', xp: 5 },
  word_matching: { archetype: 'match', skill: 'vocabulary', xp: 8 },
  image_to_word: { archetype: 'choice', skill: 'vocabulary', xp: 5 },
  word_to_image: { archetype: 'choice', skill: 'vocabulary', xp: 5 },
  flashcards: { archetype: 'flashcard', skill: 'vocabulary', xp: 3 },
  vocabulary_recall: { archetype: 'input', skill: 'vocabulary', xp: 8 },
  synonym_selection: { archetype: 'choice', skill: 'vocabulary', xp: 6 },
  antonym_selection: { archetype: 'choice', skill: 'vocabulary', xp: 6 },
  definition_matching: { archetype: 'match', skill: 'vocabulary', xp: 8 },
  word_categorization: { archetype: 'categorize', skill: 'vocabulary', xp: 8 },
  vocabulary_in_context: { archetype: 'choice', skill: 'vocabulary', xp: 6 },
  // Grammar
  fill_blank: { archetype: 'cloze', skill: 'grammar', xp: 6 },
  multiple_blanks: { archetype: 'cloze', skill: 'grammar', xp: 10 },
  sentence_ordering: { archetype: 'order', skill: 'grammar', xp: 10 },
  word_ordering: { archetype: 'order', skill: 'grammar', xp: 8 },
  verb_conjugation: { archetype: 'cloze', skill: 'grammar', xp: 8 },
  article_selection: { archetype: 'choice', skill: 'grammar', xp: 5 },
  case_selection: { archetype: 'choice', skill: 'grammar', xp: 6 },
  grammar_correction: { archetype: 'input', skill: 'grammar', xp: 10 },
  sentence_transformation: { archetype: 'input', skill: 'grammar', xp: 10 },
  correct_sentence_selection: { archetype: 'choice', skill: 'grammar', xp: 6 },
  tense_selection: { archetype: 'choice', skill: 'grammar', xp: 6 },
  affix_exercise: { archetype: 'cloze', skill: 'grammar', xp: 8 },
  // Reading
  short_reading: { archetype: 'choice', skill: 'reading', xp: 8 },
  long_reading: { archetype: 'choice', skill: 'reading', xp: 12 },
  true_false: { archetype: 'choice', skill: 'reading', xp: 5 },
  mc_comprehension: { archetype: 'choice', skill: 'reading', xp: 6 },
  main_idea: { archetype: 'choice', skill: 'reading', xp: 8 },
  specific_information: { archetype: 'choice', skill: 'reading', xp: 6 },
  match_headings: { archetype: 'match', skill: 'reading', xp: 10 },
  missing_paragraph: { archetype: 'choice', skill: 'reading', xp: 10 },
  contextual_vocabulary: { archetype: 'choice', skill: 'reading', xp: 6 },
  summarization: { archetype: 'open', skill: 'reading', rubric: true, xp: 15 },
  // Writing
  write_word: { archetype: 'input', skill: 'writing', xp: 6 },
  translate_sentence: { archetype: 'input', skill: 'writing', xp: 10 },
  complete_sentence: { archetype: 'input', skill: 'writing', xp: 8 },
  open_question: { archetype: 'open', skill: 'writing', rubric: true, xp: 12 },
  short_message: { archetype: 'open', skill: 'writing', rubric: true, xp: 15 },
  informal_email: { archetype: 'open', skill: 'writing', rubric: true, xp: 20 },
  formal_email: { archetype: 'open', skill: 'writing', rubric: true, xp: 20 },
  description: { archetype: 'open', skill: 'writing', rubric: true, xp: 20 },
  story: { archetype: 'open', skill: 'writing', rubric: true, xp: 25 },
  essay: { archetype: 'open', skill: 'writing', rubric: true, xp: 30 },
  argument: { archetype: 'open', skill: 'writing', rubric: true, xp: 30 },
  text_correction: { archetype: 'open', skill: 'writing', rubric: true, xp: 15 },
  // Listening
  listen_select: { archetype: 'choice', skill: 'listening', audioPrompt: true, xp: 6 },
  listen_type: { archetype: 'input', skill: 'listening', audioPrompt: true, xp: 8 },
  dictation: { archetype: 'input', skill: 'listening', audioPrompt: true, xp: 10 },
  listen_match: { archetype: 'match', skill: 'listening', audioPrompt: true, xp: 8 },
  listen_complete: { archetype: 'cloze', skill: 'listening', audioPrompt: true, xp: 8 },
  dialogue_comprehension: { archetype: 'choice', skill: 'listening', audioPrompt: true, xp: 8 },
  identify_spoken_word: { archetype: 'choice', skill: 'listening', audioPrompt: true, xp: 5 },
  speaker_intention: { archetype: 'choice', skill: 'listening', audioPrompt: true, xp: 8 },
  extended_listening: { archetype: 'choice', skill: 'listening', audioPrompt: true, xp: 12 },
  // Speaking
  repeat_word: { archetype: 'speak', skill: 'speaking', microphone: true, xp: 5 },
  repeat_sentence: { archetype: 'speak', skill: 'speaking', microphone: true, xp: 8 },
  read_aloud: { archetype: 'speak', skill: 'speaking', microphone: true, xp: 10 },
  answer_spoken_question: { archetype: 'speak', skill: 'speaking', microphone: true, audioPrompt: true, xp: 10 },
  describe_image: { archetype: 'speak', skill: 'speaking', microphone: true, rubric: true, xp: 12 },
  spoken_dialogue: { archetype: 'speak', skill: 'speaking', microphone: true, xp: 10 },
  guided_conversation: { archetype: 'roleplay', skill: 'speaking', microphone: true, xp: 15 },
  free_conversation: { archetype: 'roleplay', skill: 'speaking', microphone: true, rubric: true, xp: 20 },
  pronunciation: { archetype: 'speak', skill: 'speaking', microphone: true, xp: 8 },
  presentation: { archetype: 'speak', skill: 'speaking', microphone: true, rubric: true, xp: 25 },
  // Practical communication
  dialogue_completion: { archetype: 'choice', skill: 'communication', xp: 6 },
  appropriate_response: { archetype: 'choice', skill: 'communication', xp: 6 },
  scenario_decision: { archetype: 'choice', skill: 'communication', xp: 8 },
  roleplay: { archetype: 'roleplay', skill: 'communication', xp: 15 },
  interactive_conversation: { archetype: 'roleplay', skill: 'communication', xp: 20 },
} as const satisfies Record<string, ExerciseTypeInfo>;

export type ExerciseType = keyof typeof EXERCISE_TYPES;
export const EXERCISE_TYPE_KEYS = Object.keys(EXERCISE_TYPES) as ExerciseType[];

export function exerciseTypeInfo(type: string): ExerciseTypeInfo | undefined {
  return (EXERCISE_TYPES as Record<string, ExerciseTypeInfo>)[type];
}
