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
