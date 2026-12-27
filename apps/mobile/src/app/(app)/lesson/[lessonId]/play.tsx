import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';

import { errorMessageKey } from '@/api/errors';
import { useActiveCourse, useLesson } from '@/api/hooks';
import { QueryView, Screen } from '@/components/ui';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { summarize, type SessionState } from '@/features/exercises/session';
import { buildAttempt, mistakesOf } from '@/features/lesson/buildAttempt';
import { useRunStore } from '@/features/lesson/runStore';
import { submitLessonAttempt } from '@/features/lesson/submit';
import { uuid } from '@/lib/uuid';

export default function LessonPlay() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const { courseId } = useActiveCourse();
  const q = useLesson(lessonId, courseId);
  const attemptId = useRef(uuid()).current;
  const startedAt = useRef(new Date().toISOString()).current;
  const setRun = useRunStore((s) => s.set);

  const onFinish = useCallback(
    async (state: SessionState) => {
      const lesson = q.data?.lesson;
      if (!lesson || !courseId) return;
      const summary = summarize(state);
      const base = { kind: 'lesson' as const, title: lesson.title, lessonId: lesson.id, chapterId: lesson.chapterId, summary, assessmentResult: null, mistakes: mistakesOf(lesson.exercises, state), nextLessonId: lesson.nextLessonId };
      try {
        const { result, queued } = await submitLessonAttempt(lesson.id, buildAttempt(attemptId, courseId, startedAt, state, 'lesson'));
        setRun({ ...base, lessonResult: result, queued, error: null, nextLessonId: result?.nextLessonId ?? lesson.nextLessonId });
        void qc.invalidateQueries({ queryKey: ['course', courseId] });
        void qc.invalidateQueries({ queryKey: ['gamification'] });
        void qc.invalidateQueries({ queryKey: ['home'] });
      } catch (e) {
        setRun({ ...base, lessonResult: null, queued: false, error: t(errorMessageKey(e)) });
      }
      router.replace('/results');
    },
    [q.data, courseId, attemptId, startedAt, setRun, qc, t],
  );

  if (!q.data) {
    return (
      <Screen back title={t('lesson.title')}>
        <QueryView query={q}>{() => null}</QueryView>
      </Screen>
    );
  }
  return <ExercisePlayer exercises={q.data.lesson.exercises} title={q.data.lesson.title} onFinish={onFinish} onExit={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
}
