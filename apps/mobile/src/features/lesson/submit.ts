import type { AssessmentResultDto, LessonAttemptRequest, LessonResultDto } from '@gentle/shared';

import { api } from '@/api';
import { isNetworkError } from '@/api/errors';
import { outbox } from '@/features/offline/syncEngine';
import type { QueuedAttemptPayload } from '@/features/offline/syncEngine';

/** POST the attempt (lesson, or practice when lessonId is null); when offline, queue it in the outbox under the same idempotent attemptId. */
export async function submitLessonAttempt(lessonId: string | null, req: LessonAttemptRequest): Promise<{ result: LessonResultDto | null; queued: boolean }> {
  try {
    const result = lessonId ? await api.lessons.submit(lessonId, req) : await api.practice.submit(req);
    return { result, queued: false };
  } catch (e) {
    if (isNetworkError(e)) {
      const payload: QueuedAttemptPayload = { lessonId, request: req };
      await outbox.enqueue('lesson_attempt', payload, req.attemptId);
      return { result: null, queued: true };
    }
    throw e;
  }
}

export async function submitAssessmentAttempt(assessmentId: string, req: LessonAttemptRequest): Promise<{ result: AssessmentResultDto | null; queued: boolean }> {
  try {
    return { result: await api.assessments.submit(assessmentId, req), queued: false };
  } catch (e) {
    if (isNetworkError(e)) {
      const payload: QueuedAttemptPayload = { lessonId: null, assessmentId, request: req };
      await outbox.enqueue('lesson_attempt', payload, req.attemptId);
      return { result: null, queued: true };
    }
    throw e;
  }
}
