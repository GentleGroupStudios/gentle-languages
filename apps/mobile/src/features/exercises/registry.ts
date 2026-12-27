import type { Archetype, EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';
import { evaluate } from '@gentle/shared';
import { createElement, type ComponentType } from 'react';

import { CategorizeRenderer } from './renderers/Categorize';
import { ChoiceRenderer } from './renderers/Choice';
import { ClozeRenderer } from './renderers/Cloze';
import { FlashcardRenderer } from './renderers/Flashcard';
import { InputRenderer } from './renderers/Input';
import { MatchRenderer } from './renderers/Match';
import { OpenRenderer } from './renderers/Open';
import { OrderRenderer } from './renderers/Order';
import { RoleplayRenderer } from './renderers/Roleplay';
import { SpeakRenderer } from './renderers/Speak';
import type { RendererProps } from './types';

/**
 * Archetype → renderer. Renderers are driven entirely by ExerciseDto; the 70 exercise types only change
 * instruction text, audio/microphone behaviour and skill attribution (see exercise-types.ts).
 */
export const RENDERERS: Record<Archetype, ComponentType<RendererProps<never>>> = {
  choice: ChoiceRenderer,
  cloze: ClozeRenderer,
  input: InputRenderer,
  order: OrderRenderer,
  match: MatchRenderer,
  categorize: CategorizeRenderer,
  open: OpenRenderer,
  speak: SpeakRenderer,
  roleplay: RoleplayRenderer,
  flashcard: FlashcardRenderer,
};

export function rendererFor(ex: ExerciseDto) {
  return RENDERERS[ex.archetype] as unknown as ComponentType<RendererProps>;
}

/** Renders the registered renderer for the exercise's archetype (stable component identity per archetype). */
export function ExerciseRenderer(props: RendererProps) {
  return createElement(rendererFor(props.exercise), props);
}

/** Archetypes that submit themselves (rating buttons) instead of using the Check button. */
export const SELF_SUBMITTING: ReadonlySet<Archetype> = new Set(['flashcard']);

/** Whether a draft response is complete enough to be checked. */
export function isResponseComplete(ex: ExerciseDto, r: ExerciseResponse | null): boolean {
  if (!r) return false;
  switch (ex.archetype) {
    case 'choice': return r.kind === 'choice' && r.selected.length > 0;
    case 'cloze': return r.kind === 'cloze' && r.values.length === ex.data.blanks.length && r.values.every((v) => !!v?.trim());
    case 'input': return r.kind === 'input' && !!r.value.trim();
    case 'order': return r.kind === 'order' && r.sequence.length > 0;
    case 'match': return r.kind === 'match' && r.pairs.length === ex.data.pairs.length;
    case 'categorize': return r.kind === 'categorize' && Object.keys(r.assignments).length === ex.data.categories.reduce((n, c) => n + c.items.length, 0);
    case 'open': return r.kind === 'open' && !!r.text.trim();
    case 'speak': return r.kind === 'speak' && (!!r.transcript || !!r.selfRating);
    case 'roleplay': return r.kind === 'roleplay' && r.choices.length === ex.data.turns.filter((t) => t.learner && t.options).length;
    case 'flashcard': return r.kind === 'flashcard';
    default: return false;
  }
}

/** Instant local evaluation (server re-evaluates authoritatively on submit). */
export function evaluateLocal(ex: ExerciseDto, r: ExerciseResponse, opts: { acceptMissingDiacritics: boolean }): EvaluationResult {
  return evaluate(ex, r, { acceptMissingDiacritics: opts.acceptMissingDiacritics, allowTypos: true });
}

/** Archetypes where the learner has to type: they offer "I don't know" so nobody is forced to type to move on. */
export function allowsDontKnow(ex: ExerciseDto): boolean {
  switch (ex.archetype) {
    case 'input':
    case 'open':
      return true;
    case 'cloze':
      return ex.data.blanks.some((b) => !b.options?.length);
    default:
      return false;
  }
}

/**
 * "I don't know" as an ordinary, empty answer of the exercise's own kind: the local and the server evaluator both grade
 * it incorrect (show the correct answer, count it as a miss, spaced repetition rates it "again"), with no new API.
 */
export function dontKnowResponse(ex: ExerciseDto): ExerciseResponse | null {
  switch (ex.archetype) {
    case 'input': return { kind: 'input', value: '' };
    case 'open': return { kind: 'open', text: '' };
    case 'cloze': return { kind: 'cloze', values: ex.data.blanks.map(() => '') };
    default: return null;
  }
}

/** Tests: "I don't know" on any objective item, as an empty answer that both evaluators grade incorrect. */
export function emptyResponse(ex: ExerciseDto): ExerciseResponse | null {
  switch (ex.archetype) {
    case 'choice': return { kind: 'choice', selected: [] };
    case 'order': return { kind: 'order', sequence: [] };
    case 'match': return { kind: 'match', pairs: [] };
    case 'categorize': return { kind: 'categorize', assignments: {} };
    default: return dontKnowResponse(ex);
  }
}
