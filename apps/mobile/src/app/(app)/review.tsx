import type { ReviewAnswer, ReviewMode } from '@gentle/shared';
import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { Grade } from 'ts-fsrs';

import { api } from '@/api';
import { errorMessageKey, isNetworkError, NetworkError } from '@/api/errors';
import { useActiveCourse, useReviewSession } from '@/api/hooks';
import { EmptyState, QueryView, Screen } from '@/components/ui';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { summarize, type AnswerRecord, type SessionState } from '@/features/exercises/session';
import { localSrs, outbox, syncNow } from '@/features/offline';
import { flashcardFromVocabulary } from '@/features/exercises/fromVocabulary';
import { mistakesOf } from '@/features/lesson/buildAttempt';
import { useRunStore } from '@/features/lesson/runStore';
import { uuid } from '@/lib/uuid';

const MODES: ReviewMode[] = ['due', 'difficult', 'recent', 'forgotten', 'favorites', 'chapter', 'collection', 'mixed'];

function ratingFor(r: AnswerRecord): 1 | 2 | 3 | 4 {
  if (r.response.kind === 'flashcard') return r.response.rating;
  if (r.evaluation.verdict === 'correct' || r.evaluation.verdict === 'ungraded') return 3;
  if (r.evaluation.verdict === 'almost') return 2;
  return 1;
}

/** Spaced-repetition review session (FSRS on the server; local estimate offline). */
export default function Review() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const params = useLocalSearchParams<{ mode?: string; chapterId?: string; collectionId?: string; style?: string }>();
  const flashcards = params.style === 'flashcards';
  const mode = (MODES as string[]).includes(params.mode ?? '') ? (params.mode as ReviewMode) : 'due';
  const { courseId, target, instruction, level } = useActiveCourse();
  const q = useReviewSession(courseId, mode, { chapterId: params.chapterId, collectionId: params.collectionId });
  const answers = useRef<ReviewAnswer[]>([]);
  const setRun = useRunStore((s) => s.set);
  const exercises = useMemo(
    () => q.data?.items.map((i) => (flashcards && target && instruction ? flashcardFromVocabulary(i.vocabulary, target, instruction, level ?? 'A1') : i.exercise)) ?? [],
    [q.data, flashcards, target, instruction, level],
  );
  const vocabByExercise = useMemo(() => new Map(q.data?.items.map((i, idx) => [exercises[idx]?.id ?? i.exercise.id, i.vocabularyId]) ?? []), [q.data, exercises]);

  const onAnswer = useCallback(
    (rec: AnswerRecord) => {
      if (rec.retry) return; // FSRS gets the first, honest answer
      const vocabularyId = vocabByExercise.get(rec.exerciseId);
      if (!vocabularyId) return;
      const rating = ratingFor(rec);
      answers.current.push({ idempotencyKey: uuid(), vocabularyId, rating, answeredAt: new Date().toISOString(), timeMs: Math.round(rec.timeMs) });
      if (courseId) void localSrs.answer(courseId, vocabularyId, rating as Grade);
    },
    [vocabByExercise, courseId],
  );

  const onFinish = useCallback(
    async (state: SessionState) => {
      if (!q.data || !courseId) return;
      const req = { sessionId: q.data.sessionId, courseId, answers: answers.current };
      const base = { kind: 'review' as const, title: t('review.title'), lessonId: null, summary: summarize(state), lessonResult: null, assessmentResult: null, mistakes: mistakesOf(exercises, state), nextLessonId: null };
      try {
        if (q.data.offline) throw new NetworkError();
        const res = await api.reviews.answers(req);
        setRun({ ...base, reviewXp: res.xpEarned, queued: false, error: null });
      } catch (e) {
        if (isNetworkError(e)) {
          await outbox.enqueue('review_answers', req, `review-${q.data.sessionId}`);
          void syncNow();
          setRun({ ...base, reviewXp: null, queued: true, error: null });
        } else setRun({ ...base, reviewXp: null, queued: false, error: t(errorMessageKey(e)) });
      }
      void qc.invalidateQueries({ queryKey: ['reviews'] });
      router.replace('/results');
    },
    [q.data, courseId, exercises, setRun, qc, t],
  );

  if (q.data && q.data.items.length > 0) {
    return <ExercisePlayer exercises={exercises} title={flashcards ? t('flashcards.title') : t(`reviewMode.${mode}`)} onAnswer={onAnswer} onFinish={onFinish} onExit={() => (router.canGoBack() ? router.back() : router.replace('/'))} exitConfirmMessage={t('review.exitMessage')} />;
  }
  return (
    <Screen back title={t('review.title')}>
      <QueryView query={q}>
        {() => <EmptyState icon="check" illustration="tomo-sleep-mailbag" title={t('review.emptyTitle')} message={t('review.emptyBody')} actionLabel={t('common.back')} onAction={() => router.back()} />}
      </QueryView>
    </Screen>
  );
}
