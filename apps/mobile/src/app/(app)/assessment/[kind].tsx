import type { AssessmentDto, CefrLevel, LessonAttemptRequest } from '@gentle/shared';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { applyMe, useActiveCourse, useLang } from '@/api/hooks';
import { Button, Card, EmptyState, Icon, Notice, QueryView, Screen, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { placementPlan, placementPosition, shouldStopPlacement } from '@/features/assessment/placement';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { summarize, type SessionState } from '@/features/exercises/session';
import { useIsOnline } from '@/features/offline';
import { buildAttempt, mistakesOf } from '@/features/lesson/buildAttempt';
import { useRunStore } from '@/features/lesson/runStore';
import { submitAssessmentAttempt } from '@/features/lesson/submit';
import { formatPercent, scoreRatio } from '@/i18n/format';
import { uuid } from '@/lib/uuid';

type Kind = 'placement' | 'chapter' | 'level';

/** Placement test, chapter test and level test (no per-item feedback, optional time limit). */
export default function Assessment() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const qc = useQueryClient();
  const online = useIsOnline();
  const params = useLocalSearchParams<{ kind: string; id?: string; level?: string; courseId?: string }>();
  const active = useActiveCourse();
  const kind = (['placement', 'chapter', 'level'] as const).includes(params.kind as Kind) ? (params.kind as Kind) : null;
  const courseId = params.courseId || active.courseId;
  const level = (CEFR_LEVELS as readonly string[]).includes(params.level ?? '') ? (params.level as CefrLevel) : null;
  const [started, setStarted] = useState(false);
  const attemptId = useRef(uuid()).current;
  const startedAt = useRef<string>(new Date().toISOString());
  const setRun = useRunStore((s) => s.set);

  const q = useQuery({
    queryKey: ['assessment', kind, params.id, level, courseId],
    enabled: !!kind && !!courseId,
    gcTime: 0,
    staleTime: Infinity,
    queryFn: ({ signal }): Promise<AssessmentDto> => {
      if (kind === 'placement') return api.assessments.placement(courseId!, signal);
      if (kind === 'chapter') return api.assessments.chapter(params.id!, courseId!, signal);
      return api.assessments.level(level!, courseId!, signal);
    },
  });
  // placement runs easiest level first and stops by itself once a level is too hard
  const plan = useMemo(() => (kind === 'placement' && q.data ? placementPlan(q.data.sections) : null), [kind, q.data]);
  const exercises = useMemo(() => plan?.exercises ?? q.data?.sections.flatMap((s) => s.exercises) ?? [], [plan, q.data]);
  const stopWhen = useCallback((s: SessionState) => (plan ? shouldStopPlacement(s, plan.levelOf) : false), [plan]);
  const progressHint = useCallback(
    (s: SessionState) => {
      const p = plan ? placementPosition(s, plan.levelOf) : null;
      return p ? t('assessment.levelProgress', p) : null;
    },
    [plan, t],
  );
  const [deadline, setDeadline] = useState<number | null>(null);

  const onFinish = useCallback(
    async (state: SessionState) => {
      const a = q.data;
      if (!a || !courseId) return;
      const mode: LessonAttemptRequest['mode'] = kind === 'placement' ? 'placement' : kind === 'chapter' ? 'chapter_test' : 'level_test';
      const base = { kind: mode, title: a.title, lessonId: null, chapterId: a.chapterId, summary: summarize(state), lessonResult: null, mistakes: mistakesOf(exercises, state), nextLessonId: null };
      try {
        const { result, queued } = await submitAssessmentAttempt(a.id, buildAttempt(attemptId, courseId, startedAt.current, state, mode));
        if (result && kind === 'placement' && result.recommendedLevel) {
          // apply the recommended start level to this course's enrollment
          const me = await api.me.get();
          const enrollment = me.enrollments.find((e) => e.courseId === courseId);
          if (enrollment && enrollment.currentLevel !== result.recommendedLevel) await api.courses.setLevel(enrollment.id, result.recommendedLevel);
          applyMe(await api.me.get());
        }
        setRun({ ...base, assessmentResult: result, queued, error: null });
        void qc.invalidateQueries({ queryKey: ['course'] });
      } catch (e) {
        setRun({ ...base, assessmentResult: null, queued: false, error: t(errorMessageKey(e)) });
      }
      router.replace('/results');
    },
    [q.data, courseId, kind, exercises, attemptId, setRun, qc, t],
  );

  if (!kind || !courseId) {
    return <Screen back title={t('assessment.title')}><EmptyState icon="search" title={t('errors.notFoundTitle')} /></Screen>;
  }

  if (started && q.data) {
    return (
      <ExercisePlayer exercises={exercises} title={q.data.title} feedback={false} retryWrong={false} deadline={deadline} onFinish={onFinish} onExit={() => (router.canGoBack() ? router.back() : router.replace('/'))} exitConfirmTitle={t('assessment.exitTitle')} exitConfirmMessage={t('assessment.exitMessage')}
        dontKnowEverywhere
        {...(plan ? { stopWhen, progressHint, finishEarlyLabel: t('assessment.tooHard') } : null)}
      />
    );
  }

  return (
    <Screen
      back
      title={t(`assessment.${kind}Title`)}
      footer={q.data ? <Button label={t('assessment.start')} size="lg" disabled={!online || exercises.length === 0} onPress={() => { startedAt.current = new Date().toISOString(); setDeadline(q.data?.timeLimitMinutes ? Date.now() + q.data.timeLimitMinutes * 60000 : null); setStarted(true); }} /> : undefined}>
      {!online ? <Notice tone="warning" message={t('assessment.needsOnline')} /> : null}
      <QueryView query={q}>
        {(a) => (
          <>
            <Text variant="title">{a.title}</Text>
            <Text color="textMuted">{t(`assessment.${kind}Body`)}</Text>
            <Card>
              <View style={{ gap: 10 }}>
                <Row icon="list" text={t('assessment.questions', { count: exercises.length })} color={colors.primary} />
                {a.sections.length > 1 && a.sections.length < exercises.length ? <Row icon="layers" text={t('assessment.sections', { count: a.sections.length })} color={colors.primary} /> : null}
                <Row icon="clock" text={a.timeLimitMinutes ? t('assessment.timeLimit', { count: a.timeLimitMinutes }) : t('assessment.noTimeLimit')} color={colors.primary} />
                {kind !== 'placement' ? <Row icon="target" text={t('assessment.passScore', { score: formatPercent(scoreRatio(a.passScore), lang) })} color={colors.primary} /> : null}
              </View>
            </Card>
            <Notice tone="info" message={t('assessment.noFeedbackNote')} />
            {kind !== 'placement' ? <Text variant="caption" color="textSubtle">{t('assessment.certificateDisclaimer')}</Text> : null}
          </>
        )}
      </QueryView>
    </Screen>
  );
}

function Row({ icon, text, color }: { icon: 'list' | 'layers' | 'clock' | 'target'; text: string; color: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
      <Icon name={icon} size={20} color={color} />
      <Text>{text}</Text>
    </View>
  );
}
