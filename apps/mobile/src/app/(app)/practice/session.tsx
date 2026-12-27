import type { Skill } from '@gentle/shared';
import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { errorMessageKey } from '@/api/errors';
import { useActiveCourse, usePracticeSession } from '@/api/hooks';
import { EmptyState, QueryView, Screen } from '@/components/ui';
import { SKILLS } from '@/config/languages';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { summarize, type SessionState } from '@/features/exercises/session';
import { syncNow } from '@/features/offline';
import { buildAttempt, mistakesOf } from '@/features/lesson/buildAttempt';
import { useRunStore } from '@/features/lesson/runStore';
import { submitLessonAttempt } from '@/features/lesson/submit';
import { uuid } from '@/lib/uuid';

/** Focused practice by skill, mixed, or mistakes. Results are posted to /practice/attempts (queued via /sync offline). */
export default function PracticeSession() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { skill: raw } = useLocalSearchParams<{ skill?: string }>();
  const skill = ([...SKILLS, 'mistakes', 'mixed'] as string[]).includes(raw ?? '') ? (raw as Skill | 'mistakes' | 'mixed') : 'mixed';
  const { courseId } = useActiveCourse();
  const q = usePracticeSession(courseId, skill);
  const attemptId = useRef(uuid()).current;
  const startedAt = useRef(new Date().toISOString()).current;
  const setRun = useRunStore((s) => s.set);
  const title = skill === 'mixed' ? t('practice.mixed') : skill === 'mistakes' ? t('mistakes.title') : t(`skills.${skill}`);

  const onFinish = useCallback(
    async (state: SessionState) => {
      if (!q.data || !courseId) return;
      const base = { kind: 'practice' as const, title, lessonId: null, summary: summarize(state), lessonResult: null, assessmentResult: null, mistakes: mistakesOf(q.data.exercises, state), nextLessonId: null };
      try {
        const r = await submitLessonAttempt(null, buildAttempt(attemptId, courseId, startedAt, state, 'practice'));
        if (r.queued) void syncNow();
        setRun({ ...base, lessonResult: r.result, queued: r.queued, error: null });
      } catch (e) {
        setRun({ ...base, queued: false, error: t(errorMessageKey(e)) });
      }
      void qc.invalidateQueries({ queryKey: ['practice'] });
      router.replace('/results');
    },
    [q.data, courseId, title, attemptId, startedAt, setRun, qc, t],
  );

  if (q.data && q.data.exercises.length) return <ExercisePlayer exercises={q.data.exercises} title={title} onFinish={onFinish} onExit={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
  return (
    <Screen back title={title}>
      <QueryView query={q}>{() => <EmptyState icon="leaf" title={t('practice.emptyTitle')} message={t('practice.emptyBody')} actionLabel={t('common.back')} onAction={() => router.back()} />}</QueryView>
    </Screen>
  );
}
