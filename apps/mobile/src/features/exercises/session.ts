import type { AnswerSubmission, EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';
import { exerciseTypeInfo, isAccepted } from '@gentle/shared';

/**
 * Pure exercise-session state machine (no React): main pass → one retry pass over items answered wrong →
 * done. There are no hearts and no lock-outs: mistakes simply come back once at the end.
 */
export interface SessionItem { exercise: ExerciseDto; retry: boolean }
export interface AnswerRecord { exerciseId: string; response: ExerciseResponse; evaluation: EvaluationResult; timeMs: number; retry: boolean }
export interface SessionState {
  items: SessionItem[];
  index: number;
  answers: AnswerRecord[];
  skipped: { exercise: ExerciseDto; reason: 'no_microphone' | 'no_audio' | 'user' }[];
  retryQueued: boolean;
  done: boolean;
}

export interface SessionOptions {
  speakingEnabled: boolean;
  listeningEnabled: boolean;
  /** retry wrong answers at the end (default true) */
  retryWrong?: boolean;
}

/** Why an exercise is skipped up-front given the learner's settings (null = playable). */
export function skipReason(ex: ExerciseDto, o: SessionOptions): 'no_microphone' | 'no_audio' | null {
  const info = exerciseTypeInfo(ex.type);
  if (!o.speakingEnabled && (info?.microphone || ex.archetype === 'speak')) return 'no_microphone';
  if (!o.listeningEnabled && info?.audioPrompt && ex.archetype !== 'speak') return 'no_audio';
  return null;
}

export function createSession(exercises: ExerciseDto[], o: SessionOptions): SessionState {
  const items: SessionItem[] = [];
  const skipped: SessionState['skipped'] = [];
  for (const ex of exercises) {
    const r = skipReason(ex, o);
    if (r) skipped.push({ exercise: ex, reason: r });
    else items.push({ exercise: ex, retry: false });
  }
  return { items, index: 0, answers: [], skipped, retryQueued: o.retryWrong === false, done: items.length === 0 };
}

export const currentItem = (s: SessionState): SessionItem | null => (s.done ? null : s.items[s.index] ?? null);

export function recordAnswer(s: SessionState, response: ExerciseResponse, evaluation: EvaluationResult, timeMs: number): SessionState {
  const item = currentItem(s);
  if (!item) return s;
  return { ...s, answers: [...s.answers, { exerciseId: item.exercise.id, response, evaluation, timeMs, retry: item.retry }] };
}

/** Skip the current exercise (e.g. "can't speak now"). It is reported to the server as skipped. */
export function skipCurrent(s: SessionState, reason: 'no_microphone' | 'no_audio' | 'user' = 'user'): SessionState {
  const item = currentItem(s);
  if (!item) return s;
  const skipped = item.retry ? s.skipped : [...s.skipped, { exercise: item.exercise, reason }];
  return advance({ ...s, skipped });
}

export function advance(s: SessionState): SessionState {
  const nextIndex = s.index + 1;
  if (nextIndex < s.items.length) return { ...s, index: nextIndex };
  if (!s.retryQueued) {
    const wrong = wrongFirstAttempts(s);
    if (wrong.length) return { ...s, items: [...s.items, ...wrong.map((exercise) => ({ exercise, retry: true }))], index: nextIndex, retryQueued: true };
  }
  return { ...s, index: nextIndex, done: true, retryQueued: true };
}

function wrongFirstAttempts(s: SessionState): ExerciseDto[] {
  const wrongIds = new Set(s.answers.filter((a) => !a.retry && !isAccepted(a.evaluation.verdict) && a.evaluation.verdict !== 'ungraded').map((a) => a.exerciseId));
  return s.items.filter((i) => !i.retry && wrongIds.has(i.exercise.id)).map((i) => i.exercise);
}

export function progress(s: SessionState): number {
  if (!s.items.length) return 1;
  return Math.min(1, (s.index + (s.done ? 0 : 0)) / s.items.length);
}

export interface SessionSummary {
  total: number;
  graded: number;
  correct: number;
  almost: number;
  accuracy: number;
  retried: number;
  fixedOnRetry: number;
  skipped: number;
  /** longest run of accepted answers in a row (retries included) */
  bestCombo: number;
  /** total answering time in ms */
  timeMs: number;
}

/** Current and best run of accepted answers in a row. */
export function comboStats(answers: AnswerRecord[]): { current: number; best: number } {
  let current = 0;
  let best = 0;
  for (const a of answers) {
    // self-rated flashcards and ungraded answers neither count nor break the run
    if (a.evaluation.verdict === 'ungraded' || a.response.kind === 'flashcard') continue;
    current = isAccepted(a.evaluation.verdict) ? current + 1 : 0;
    best = Math.max(best, current);
  }
  return { current, best };
}

export function summarize(s: SessionState): SessionSummary {
  const first = s.answers.filter((a) => !a.retry);
  const graded = first.filter((a) => a.evaluation.verdict !== 'ungraded');
  const correct = graded.filter((a) => a.evaluation.verdict === 'correct').length;
  const almost = graded.filter((a) => a.evaluation.verdict === 'almost').length;
  const retries = s.answers.filter((a) => a.retry);
  return {
    total: first.length,
    graded: graded.length,
    correct,
    almost,
    accuracy: graded.length ? (correct + almost) / graded.length : 1,
    retried: retries.length,
    fixedOnRetry: retries.filter((a) => isAccepted(a.evaluation.verdict)).length,
    skipped: s.skipped.length,
    bestCombo: comboStats(s.answers).best,
    timeMs: s.answers.reduce((n, a) => n + a.timeMs, 0),
  };
}

/** First attempt per exercise (server scoring) plus skipped exercises. */
export function toSubmissions(s: SessionState): AnswerSubmission[] {
  const out: AnswerSubmission[] = s.answers
    .filter((a) => !a.retry)
    .map((a) => ({ exerciseId: a.exerciseId, response: a.response, timeMs: Math.round(a.timeMs), clientVerdict: a.evaluation.verdict }));
  const answered = new Set(out.map((a) => a.exerciseId));
  for (const sk of s.skipped) {
    if (answered.has(sk.exercise.id)) continue;
    out.push({ exerciseId: sk.exercise.id, response: { kind: 'skipped', reason: sk.reason }, timeMs: 0, clientVerdict: 'ungraded' });
  }
  return out;
}
