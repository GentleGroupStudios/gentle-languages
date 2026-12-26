import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useCourseOverview, useHomeData, useLang } from '@/api/hooks';
import { AccountBanner } from '@/components/shared/GuestBanner';
import {
  Button, Card, Chip, CoursePairBadge, EmptyState, ErrorState, Icon, IconButton, ProgressBar, ProgressRing, Screen, Section, Skeleton, SkeletonList, Text,
} from '@/components/ui';
import { useTheme } from '@/design/theme';
import { formatNumber, formatPercent } from '@/i18n/format';
import { dailyGoalView } from '@/lib/goal';
import { recommendationHref, recommendationIcon } from '@/lib/routes';
import { useSession } from '@/stores/session';

/** Learn tab — home dashboard for the active course. */
export default function LearnHome() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const user = useSession((s) => s.user);
  const { courseId, target, instruction } = useActiveCourse();
  const overview = useCourseOverview(courseId);
  const { gamification, recommendations } = useHomeData(courseId);
  const refreshing = overview.isRefetching || gamification.isRefetching;
  const g = gamification.data;
  const goal = g ? dailyGoalView(g.dailyGoal.minutesToday, g.dailyGoal.targetMinutes, g.dailyGoal.completed) : null;

  if (!courseId || !target || !instruction) {
    return (
      <Screen header={false} tabRoot>
        <EmptyState icon="globe" title={t('home.noCourseTitle')} message={t('home.noCourseBody')} actionLabel={t('home.chooseCourse')} onAction={() => router.push('/courses')} />
      </Screen>
    );
  }

  const cont = overview.data?.continueLesson;
  return (
    <Screen
      header={false}
      tabRoot
      refreshing={refreshing}
      onRefresh={() => {
        void overview.refetch();
        void gamification.refetch();
        void recommendations.refetch();
      }}>
      {/* wraps the course badge below the title on narrow screens instead of squeezing the title mid-word */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 12, rowGap: 8, paddingTop: 12 }}>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 150 }}>
          <Text variant="caption" color="textMuted">{t('home.greeting', { name: user?.displayName ?? '' })}</Text>
          <Text variant="title" accessibilityRole="header">{t('tabs.learn')}</Text>
        </View>
        <Card onPress={() => router.push('/courses')} padded={false} accessibilityLabel={t('home.switchCourse')} style={{ paddingHorizontal: 12, paddingVertical: 8, flexShrink: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <CoursePairBadge target={target} instruction={instruction} />
            <Icon name="chevronDown" size={18} color={colors.textSubtle} />
          </View>
        </Card>
      </View>

      <AccountBanner />

      {/* Today: daily goal + streak */}
      <Card>
        {gamification.isPending ? (
          <Skeleton height={72} />
        ) : g ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <ProgressRing value={goal!.ratio} label={t('home.dailyGoalA11y', { done: goal!.minutes, target: goal!.target })} size={76} color={goal!.reached ? colors.success : colors.primary}>
              {goal!.reached ? (
                <View style={{ alignItems: 'center' }}>
                  <Icon name="check" size={22} color={colors.success} />
                  <Text variant="caption" color="textMuted">{t('common.minutesShort', { count: goal!.minutes })}</Text>
                </View>
              ) : (
                <Text variant="bodyStrong">{goal!.fraction}</Text>
              )}
            </ProgressRing>
            <View style={{ flex: 1, gap: 4 }}>
              <Text variant="subheading">{goal!.reached ? t('home.goalDone') : t('home.goalProgress', { count: goal!.remaining })}</Text>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                <Chip icon="flame" tone={g.streak.todayCompleted ? 'accent' : 'neutral'} label={t('home.streakDays', { count: g.streak.current })} />
                <Chip icon="star" tone="primary" label={t('home.xpToday', { xp: formatNumber(g.dailyGoal.xpToday, lang) })} />
              </View>
            </View>
          </View>
        ) : gamification.error ? (
          <ErrorState error={gamification.error} onRetry={() => gamification.refetch()} compact />
        ) : null}
      </Card>

      {/* Continue */}
      <Section title={t('home.continue')}>
        {overview.isPending ? (
          <SkeletonList rows={1} />
        ) : overview.error && !overview.data ? (
          <ErrorState error={overview.error} onRetry={() => overview.refetch()} compact />
        ) : cont ? (
          <Card tone="primary" onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: cont.id } })} accessibilityLabel={t('home.continueA11y', { title: cont.title })} testID="continue-lesson">
            <View style={{ gap: 10 }}>
              <Text variant="overline" color="primary">{cont.level} · {cont.chapterTitle}</Text>
              <Text variant="heading">{cont.title}</Text>
              {cont.targetTitle ? <Text color="textMuted">{cont.targetTitle}</Text> : null}
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Chip icon="clock" label={t('common.minutes', { count: cont.estimatedMinutes })} size="sm" />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text variant="bodyStrong" color="primary">{cont.state === 'in_progress' ? t('home.resume') : t('home.start')}</Text>
                  <Icon name="arrowRight" color={colors.primary} />
                </View>
              </View>
            </View>
          </Card>
        ) : (
          <Card tone="success">
            <Text variant="bodyStrong">{t('home.allCaughtUp')}</Text>
            <Text color="textMuted">{t('home.allCaughtUpBody')}</Text>
          </Card>
        )}
      </Section>

      {/* Recommendations */}
      {recommendations.data && recommendations.data.length ? (
        <Section title={t('home.recommended')}>
          <View style={{ gap: 10 }}>
            {[...recommendations.data].sort((a, b) => b.priority - a.priority).slice(0, 4).map((rec, i) => {
              // weak_skill carries the raw skill key (e.g. "vocabulary") as subtitle: show the localized skill name
              const r = rec.kind === 'weak_skill' ? { ...rec, subtitle: t(`skills.${rec.subtitle}`, { defaultValue: rec.subtitle }) } : rec;
              return (
              <Card key={`${r.kind}-${i}`} onPress={() => router.push(recommendationHref(r, courseId))} accessibilityLabel={`${r.title}. ${r.subtitle}`}>
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={recommendationIcon(r.kind)} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodyStrong">{r.title}</Text>
                    <Text variant="caption" color="textMuted">{r.subtitle}</Text>
                  </View>
                  <Text variant="caption" color="textSubtle">{t('common.minutesShort', { count: r.estimatedMinutes })}</Text>
                </View>
              </Card>
              );
            })}
          </View>
        </Section>
      ) : null}

      {/* Levels */}
      <Section title={t('home.levels')} action={<IconButton icon="download" label={t('downloads.title')} onPress={() => router.push('/downloads')} />}>
        {overview.data ? (
          <View style={{ gap: 10 }}>
            {overview.data.levels.map((l) => (
              <Card key={l.level} onPress={() => router.push({ pathname: '/level/[level]', params: { level: l.level } })} accessibilityLabel={t('home.levelA11y', { level: l.level, title: l.title, percent: formatPercent(l.progressPercent / 100, lang) })} disabled={l.lessonsAvailable === 0 && l.state === 'locked'}>
                <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                  <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: l.state === 'completed' ? colors.successSoft : colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                    <Text variant="heading" color={l.state === 'completed' ? 'success' : 'primary'}>{l.level}</Text>
                  </View>
                  <View style={{ flex: 1, gap: 6 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                      <Text variant="bodyStrong" style={{ flex: 1 }}>{l.title}</Text>
                      {l.state === 'locked' ? <Icon name="lock" size={18} color={colors.textSubtle} /> : null}
                    </View>
                    <ProgressBar value={l.progressPercent / 100} label={t('home.levelProgress', { level: l.level })} />
                    <Text variant="caption" color="textMuted">
                      {t('home.lessonsDone', { done: l.completedLessons, total: l.lessons })}
                      {l.lessonsAvailable < l.lessons ? ` · ${t('home.lessonsAvailable', { count: l.lessonsAvailable })}` : ''}
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        ) : overview.isPending ? (
          <SkeletonList rows={3} />
        ) : null}
      </Section>
      <Button variant="ghost" icon="globe" label={t('home.manageCourses')} onPress={() => router.push('/courses')} />
    </Screen>
  );
}
