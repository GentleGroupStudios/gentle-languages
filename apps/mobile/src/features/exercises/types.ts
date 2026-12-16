import type { EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';

export type ExerciseOf<A extends ExerciseDto['archetype']> = Extract<ExerciseDto, { archetype: A }>;

export interface RendererProps<E extends ExerciseDto = ExerciseDto> {
  exercise: E;
  /** current (draft) response; null while incomplete */
  value: ExerciseResponse | null;
  onChange: (r: ExerciseResponse | null) => void;
  /** submit immediately (Enter key, flashcard rating, …) */
  onSubmit: (r: ExerciseResponse) => void;
  /** true after "Check" — inputs become read-only and feedback is shown inline */
  locked: boolean;
  evaluation: EvaluationResult | null;
}
