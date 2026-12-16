import type { ExerciseDto, LanguageCode, VocabularyBriefDto } from '@gentle/shared';

/** Present a vocabulary item (real server data) as a flashcard exercise for the flashcard player. */
export function flashcardFromVocabulary(v: VocabularyBriefDto, target: LanguageCode, instruction: LanguageCode, level: ExerciseDto['level']): ExerciseDto {
  return {
    id: `fc-${v.id}`, type: 'flashcards', skill: 'vocabulary', difficulty: 1, xp: 3, level,
    targetLanguage: target, instructionLanguage: instruction, instruction: null, hint: null, explanation: v.notes,
    audio: { text: v.text, lang: target, url: null }, image: v.image, timeLimitSec: null, vocabularyIds: [v.id], generated: true,
    archetype: 'flashcard',
    data: { front: v.text, back: v.translation, vocabularyId: v.id, gender: v.gender, plural: v.plural, ipa: v.ipa, example: v.example, exampleTranslation: v.exampleTranslation },
  };
}
