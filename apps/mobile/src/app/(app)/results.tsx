import { router } from 'expo-router';
import { useEffect } from 'react';
import { AccessibilityInfo, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang } from '@/api/hooks';
import { Celebration } from '@/components/shared/Celebration';
import { Button, Card, Chip, EmptyState, Icon, Notice, ProgressRing, Screen, Section, StatTile, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useRunStore } from '@/features/lesson/runStore';
import { formatNumber, formatPercent, scoreRatio } from '@/i18n/format';

/** Lesson / practice / review / test results. */
export default function Results() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const run = useRunStore((s) => s.last);
  const { courseId } = useActiveCourse();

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
        <View style={{ alignItems: 'center', gap: 12, paddingTop: 40 }}>
          <ProgressRing value={accuracy} size={132} stroke={12} label={t('results.accuracyA11y', { percent: formatPercent(accuracy, lang) })} color={accuracy >= 0.6 ? colors.success : colors.accent}>
            <Text variant="title">{formatPercent(accuracy, lang)}</Text>
          </ProgressRing>
          <Text variant="title" align="center" accessibilityRole="header">{headline}</Text>
          <Text color="textMuted" align="center">{run.title}</Text>
        </View>
        {run.queued ? <Notice tone="info" icon="cloud" message={t('results.queued')} /> : null}
        {run.error ? <Notice tone="danger" message={run.error} /> : null}

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <StatTile icon="check" value={`${run.summary.correct + run.summary.almost}/${run.summary.graded}`} label={t('results.correct')} tone="success" />
          {xp !== null ? <StatTile icon="star" value={`+${formatNumber(xp, lang)}`} label={t('results.xp')} tone="accent" /> : null}
          {lr ? <StatTile icon="flame" value={String(lr.streak.current)} label={t('results.streak')} tone="warning" /> : null}
        </View>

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
                  <Icon name="trophy" color={colors.accent} />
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
