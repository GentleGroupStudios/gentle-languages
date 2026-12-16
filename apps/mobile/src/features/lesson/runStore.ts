import type { AssessmentResultDto, LessonResultDto } from '@gentle/shared';
import { create } from 'zustand';

import type { SessionSummary } from '@/features/exercises/session';

export interface CompletedRun {
  kind: 'lesson' | 'practice' | 'review' | 'chapter_test' | 'level_test' | 'placement';
  title: string;
  lessonId: string | null;
  chapterId?: string | null;
  summary: SessionSummary;
  lessonResult: LessonResultDto | null;
  assessmentResult: AssessmentResultDto | null;
  reviewXp?: number | null;
  /** saved locally and queued for sync (no server result yet) */
  queued: boolean;
  error: string | null;
  mistakes: { prompt: string; correctAnswer: string | null }[];
  nextLessonId: string | null;
}

/** Hand-off from the player to the results screen (kept out of URL params). */
export const useRunStore = create<{ last: CompletedRun | null; set: (r: CompletedRun | null) => void }>()((set) => ({
  last: null,
  set: (last) => set({ last }),
}));
