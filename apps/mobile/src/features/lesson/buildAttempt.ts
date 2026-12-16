import type { ExerciseDto, LessonAttemptRequest } from '@gentle/shared';

import type { SessionState } from '@/features/exercises/session';
import { toSubmissions } from '@/features/exercises/session';

export function buildAttempt(attemptId: string, courseId: string, startedAt: string, state: SessionState, mode: LessonAttemptRequest['mode']): LessonAttemptRequest {
  return { attemptId, courseId, startedAt, completedAt: new Date().toISOString(), answers: toSubmissions(state), mode };
}

/** Human-readable prompt for an exercise (for mistake lists). */
export function exercisePrompt(ex: ExerciseDto): string {
  switch (ex.archetype) {
    case 'choice': return ex.data.question ?? ex.data.passage?.slice(0, 80) ?? ex.instruction ?? '';
    case 'cloze': return ex.data.text.replace(/___/g, '…');
    case 'input': return ex.data.question;
    case 'order': return ex.data.question ?? ex.data.items.join(' ');
    case 'match': return ex.data.pairs.map((p) => p.left).join(', ');
    case 'categorize': return ex.data.categories.map((c) => c.label).join(' / ');
    case 'open': return ex.data.task;
    case 'speak': return ex.data.text ?? ex.data.question ?? '';
    case 'roleplay': return ex.data.setup;
    case 'flashcard': return ex.data.front;
    default: return '';
  }
}

export function mistakesOf(exercises: ExerciseDto[], state: SessionState) {
  const byId = new Map(exercises.map((e) => [e.id, e]));
  return state.answers
    .filter((a) => !a.retry && a.evaluation.verdict === 'incorrect')
    .map((a) => ({ prompt: byId.get(a.exerciseId) ? exercisePrompt(byId.get(a.exerciseId)!) : '', correctAnswer: a.evaluation.correctAnswer }));
}
