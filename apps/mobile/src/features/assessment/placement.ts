import type { AssessmentDto, CefrLevel, ExerciseDto } from '@gentle/shared';
import { isAccepted } from '@gentle/shared';

import type { SessionState } from '@/features/exercises/session';

/** Share of a level's questions that must be right to go on to the next level. */
export const PLACEMENT_PASS = 0.6;
const ORDER: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export interface PlacementPlan {
  exercises: ExerciseDto[];
  levelOf: Map<string, CefrLevel>;
}

/**
 * Adaptive placement on the client: questions run from the easiest level up (A1 → C1, sections sorted by level,
 * stable within a level). After each level's block the learner goes on only with at least 60% right on that
 * level; otherwise the test ends and is submitted (questions not reached count as wrong on the server).
 */
export function placementPlan(sections: AssessmentDto['sections']): PlacementPlan {
  const sorted = sections.map((s, i) => ({ s, i })).sort((a, b) => ORDER.indexOf(a.s.level) - ORDER.indexOf(b.s.level) || a.i - b.i);
  const levelOf = new Map<string, CefrLevel>();
  const exercises: ExerciseDto[] = [];
  for (const { s } of sorted) {
    for (const ex of s.exercises) {
      levelOf.set(ex.id, s.level);
      exercises.push(ex);
    }
  }
  return { exercises, levelOf };
}

const levelAt = (s: SessionState, i: number, levelOf: Map<string, CefrLevel>) => {
  const it = s.items[i];
  return it ? levelOf.get(it.exercise.id) ?? null : null;
};

/** Score (0..1) on one level: right answers / questions of that level in the session. */
export function levelScore(s: SessionState, level: CefrLevel, levelOf: Map<string, CefrLevel>): number {
  const ids = s.items.filter((it) => levelOf.get(it.exercise.id) === level).map((it) => it.exercise.id);
  if (!ids.length) return 1;
  const right = s.answers.filter((a) => !a.retry && ids.includes(a.exerciseId) && isAccepted(a.evaluation.verdict)).length;
  return right / ids.length;
}

/**
 * Call after `advance`: true when the learner just finished a level block below the pass mark.
 * (s.index now points at the next item; the block that just ended is the one before it.)
 */
export function shouldStopPlacement(s: SessionState, levelOf: Map<string, CefrLevel>): boolean {
  if (s.done || s.index === 0) return false;
  const prev = levelAt(s, s.index - 1, levelOf);
  const next = levelAt(s, s.index, levelOf);
  if (!prev || prev === next) return false;
  return levelScore(s, prev, levelOf) < PLACEMENT_PASS;
}

/** "Level A2 · question 3/5" data for the current item. */
export function placementPosition(s: SessionState, levelOf: Map<string, CefrLevel>): { level: CefrLevel; current: number; total: number } | null {
  const level = levelAt(s, s.index, levelOf);
  if (!level) return null;
  const block = s.items.map((it, i) => ({ i, l: levelOf.get(it.exercise.id) })).filter((x) => x.l === level);
  return { level, current: block.findIndex((x) => x.i === s.index) + 1, total: block.length };
}
