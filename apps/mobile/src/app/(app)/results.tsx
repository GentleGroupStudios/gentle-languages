import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang } from '@/api/hooks';
import { Celebration } from '@/components/shared/Celebration';
import { Illustration, Postmark, StreakLantern, type IllustrationName } from '@/components/brand';
import { Button, Card, Chip, EmptyState, Notice, ProgressRing, Screen, Section, StatTile, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useRunStore } from '@/features/lesson/runStore';
import { formatNumber, formatPercent, scoreRatio } from '@/i18n/format';

/** Counts from 0 up to `target` over ~0.9 s (instant under reduced motion). */
function useCountUp(target: number | null, reducedMotion: boolean) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!target || reducedMotion) return;
    const start = Date.now();
    const id = setInterval(() => {
      const next = Math.min(1, (Date.now() - start) / 900);
      setP(next);
      if (next >= 1) clearInterval(id);
    }, 33);
    return () => clearInterval(id);
  }, [target, reducedMotion]);
  if (!target || reducedMotion) return target ?? 0;
  return Math.round(target * (1 - (1 - p) ** 3));
}

const formatDuration = (ms: number) => {
  const sec = Math.max(1, Math.round(ms / 1000));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
};

/** Lesson / practice / review / test results. */
export default function Results() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, reducedMotion } = useTheme();
  const run = useRunStore((s) => s.last);
  const [today] = useState(() => new Date());
  const { courseId } = useActiveCourse();
  const shownXp = useCountUp(run ? (run.assessmentResult?.xpEarned ?? run.lessonResult?.xpEarned ?? run.reviewXp ?? null) : null, reducedMotion);

  useEffect(() => {
    if (run) AccessibilityInfo.announceForAccessibility?.(t('results.announce', { percent: formatPercent(run.summary.accuracy, lang) }));
  }, [run, t, lang]);

  if (!run) {
    return (
      <Screen back title={t('results.title')}>
        <EmptyState icon="leaf" title={t('results.none')} actionLabel={t('common.home')} onAction={() => router.replace('/')} />
      </Screen>
    );
  }

  const lr = run.lessonResult;
  const ar = run.assessmentResult;
  const isTest = run.kind === 'chapter_test' || run.kind === 'level_test' || run.kind === 'placement';
  const accuracy = ar ? scoreRatio(ar.score) : lr ? scoreRatio(lr.accuracy) : run.summary.accuracy;
  const xp = ar?.xpEarned ?? lr?.xpEarned ?? run.reviewXp ?? null;
  const celebrate = !run.error && (isTest ? !!ar?.passed : true);
  const art: IllustrationName = run.error ? 'tomo-oops' : isTest ? (ar?.passed ? 'tomo-proud-stamp' : 'tomo-read-letter') : accuracy >= 0.6 ? 'tomo-celebrate' : 'tomo-hero';
  const headline = run.error ? t('results.savedError') : isTest ? (ar ? (ar.passed ? t('results.testPassed') : t('results.testNotPassed')) : t('results.testSaved')) : accuracy >= 0.9 ? t('results.great') : accuracy >= 0.6 ? t('results.good') : t('results.keepGoing');

  return (
    <View style={{ flex: 1 }}>
      <Screen
        header={false}
        footer={
          <View style={{ gap: 10 }}>
            {run.kind === 'lesson' && run.nextLessonId ? (
              <Button label={t('results.nextLesson')} size="lg" iconRight="arrowRight" onPress={() => router.replace({ pathname: '/lesson/[lessonId]', params: { lessonId: run.nextLessonId! } })} />
            ) : null}
            {run.kind === 'placement' && ar?.recommendedLevel ? (
              <Button label={t('results.startAtLevel', { level: ar.recommendedLevel })} size="lg" onPress={() => router.replace('/')} />
            ) : null}
            <Button label={t('results.done')} variant={run.nextLessonId || ar?.recommendedLevel ? 'secondary' : 'primary'} size="lg" onPress={() => router.replace('/')} testID="results-done" />
          </View>
        }>
        <View style={{ alignItems: 'center', gap: 6, paddingTop: 28 }}>
          <Animated.View entering={reducedMotion ? undefined : ZoomIn.springify().damping(9).delay(120)}>
            <Illustration name={art} width={190} />
          </Animated.View>
          <Text variant="title" align="center" accessibilityRole="header">{headline}</Text>
          <Text color="textMuted" align="center">{run.title}</Text>
        </View>
        <Card padded={false}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18, padding: 18 }}>
            <ProgressRing value={accuracy} size={112} stroke={11} label={t('results.accuracyA11y', { percent: formatPercent(accuracy, lang) })} color={accuracy >= 0.6 ? colors.success : colors.accent}>
              <Text variant="stat" style={{ fontSize: 26 }}>{formatPercent(accuracy, lang)}</Text>
            </ProgressRing>
            <View style={{ flex: 1, gap: 4 }}>
              <Text variant="overline" color="textMuted">{t('results.accuracy')}</Text>
              <Text variant="bodyStrong">{t('results.correct')}: {run.summary.correct + run.summary.almost}/{run.summary.graded}</Text>
              {xp !== null ? <Text variant="bodyStrong" color="accent" testID="results-xp">+{formatNumber(shownXp, lang)} {t('results.xp')}</Text> : null}
            </View>
            <Postmark label={`${today.getDate()}.${today.getMonth() + 1}`} sub={String(today.getFullYear())} size={64} color={colors.primary} style={{ position: 'absolute', top: 10, right: 12 }} />
          </View>
        </Card>
        {!isTest && run.summary.timeMs != null ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <StatTile icon="star" tone="warning" value={xp !== null ? `+${formatNumber(shownXp, lang)}` : '–'} label={t('results.xpShort')} minWidth={96} />
            <StatTile icon="clock" tone="primary" value={formatDuration(run.summary.timeMs)} label={t('results.time')} minWidth={96} />
            <StatTile icon="lantern" tone="accent" value={`×${run.summary.bestCombo ?? 0}`} label={t('results.bestCombo')} minWidth={96} />
          </View>
        ) : null}
        {run.queued ? <Notice tone="info" icon="cloud" message={t('results.queued')} /> : null}
        {run.error ? <Notice tone="danger" message={run.error} /> : null}

        {lr ? <View style={{ alignItems: 'center' }}><StreakLantern days={lr.streak.current} lit={lr.streak.todayCompleted ?? true} /></View> : null}

        {run.summary.retried ? <Text color="textMuted">{t('results.fixedOnRetry', { fixed: run.summary.fixedOnRetry, count: run.summary.retried })}</Text> : null}
        {run.summary.skipped ? <Text variant="caption" color="textSubtle">{t('results.skipped', { count: run.summary.skipped })}</Text> : null}

        {lr?.dailyGoal ? (
          <Card tone={lr.dailyGoal.completed ? 'success' : 'sunken'}>
            <Text variant="bodyStrong">{lr.dailyGoal.completed ? t('home.goalDone') : t('home.goalProgress', { count: Math.max(0, lr.dailyGoal.targetMinutes - lr.dailyGoal.minutesToday) })}</Text>
          </Card>
        ) : null}

        {lr?.xpBreakdown?.length ? (
          <Section title={t('results.xpBreakdown')}>
            {lr.xpBreakdown.map((b, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text color="textMuted">{t(`xpReason.${b.reason}`, { defaultValue: b.reason })}</Text>
                <Text variant="bodyStrong">+{b.amount}</Text>
              </View>
            ))}
          </Section>
        ) : null}

        {lr?.newAchievements?.length ? (
          <Section title={t('results.newAchievements')}>
            {lr.newAchievements.map((a) => (
              <Card key={a.key} tone="accent">
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                  <Illustration name="spot-stamp" width={52} />
                  <View style={{ flex: 1 }}>
                    <Text variant="bodyStrong">{a.title}</Text>
                    <Text variant="caption" color="textMuted">{a.description}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </Section>
        ) : null}

        {ar ? (
          <Section title={t('results.skills')}>
            {ar.skillBreakdown.map((s) => (
              <View key={s.skill} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text>{t(`skills.${s.skill}`)}</Text>
                <Text variant="bodyStrong">{s.score}/{s.total}</Text>
              </View>
            ))}
            {ar.recommendedLevel ? <Chip tone="primary" label={t('results.recommendedLevel', { level: ar.recommendedLevel })} /> : null}
            {ar.recommendations.map((r, i) => <Text key={i} color="textMuted">• {r}</Text>)}
            {ar.certificateId ? <Notice tone="success" icon="trophy" message={t('results.certificateEarned')} /> : null}
          </Section>
        ) : null}

        {run.mistakes.length ? (
          <Section title={t('results.toReview')} action={courseId ? <Button size="sm" variant="ghost" label={t('results.practiceMistakes')} onPress={() => router.replace('/mistakes')} /> : undefined}>
            {run.mistakes.slice(0, 8).map((m, i) => (
              <Card key={i} tone="sunken">
                <Text>{m.prompt}</Text>
                {m.correctAnswer ? <Text variant="bodyStrong" color="success">{m.correctAnswer}</Text> : null}
              </Card>
            ))}
          </Section>
        ) : null}
      </Screen>
      {celebrate ? <Celebration /> : null}
    </View>
  );
}
