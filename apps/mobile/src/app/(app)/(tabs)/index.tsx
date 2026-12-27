import { router } from 'expo-router';
import { useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useCourseOverview, useHomeData, useLang } from '@/api/hooks';
import { AirmailStripe, HandNote, Illustration, LevelStamp, PostmarkWaves, StreakLantern } from '@/components/brand';
import { ExitConfirm } from '@/components/nav/ExitConfirm';
import { AccountBanner } from '@/components/shared/GuestBanner';
import {
  Button, Card, Chip, CoursePairBadge, EmptyState, ErrorState, Icon, IconButton, ProgressBar, ProgressRing, Screen, Section, Skeleton, SkeletonList, Text,
} from '@/components/ui';
import { levelTitle } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { formatNumber, formatPercent } from '@/i18n/format';
import { dailyGoalView } from '@/lib/goal';
import { recommendationHref, recommendationIcon } from '@/lib/routes';
import { useSession } from '@/stores/session';

/** Learn tab: today's desk. The daily goal is a postmark, the next lesson a postcard, the levels are passport stamps. */
export default function LearnHome() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, scheme } = useTheme();
  const { width } = useWindowDimensions();
  const user = useSession((s) => s.user);
  const { courseId, target, instruction } = useActiveCourse();
  const overview = useCourseOverview(courseId);
  const { gamification, recommendations } = useHomeData(courseId);
  const refreshing = overview.isRefetching || gamification.isRefetching;
  const g = gamification.data;
  const goal = g ? dailyGoalView(g.dailyGoal.minutesToday, g.dailyGoal.targetMinutes, g.dailyGoal.completed) : null;
  // the content column is at most 760 wide; two columns of level stamps once there is room
  // desktop/web: a two-column desk once the content area (window minus the 248 pt sidebar) is wide enough
  const desk = width >= 1200;
  const twoCol = !desk && Math.min(width, 1000) >= 700;

  if (!courseId || !target || !instruction) {
    return (
      <Screen header={false} tabRoot>
        <EmptyState icon="globe" illustration="tomo-search-map" title={t('home.noCourseTitle')} message={t('home.noCourseBody')} actionLabel={t('home.chooseCourse')} onAction={() => router.push('/courses')} />
        <ExitConfirm />
      </Screen>
    );
  }

  const cont = overview.data?.continueLesson;
  const currentLevel = overview.data?.enrollment.currentLevel;
  const name = user && !user.isGuest ? user.displayName?.split(' ')[0] ?? '' : '';
  const todayBlock = (
    <>
        {/* Today: daily goal as a postmark, streak as a lantern */}
        <Card tone="highlight" padded={false}>
          {gamification.isPending ? (
            <View style={{ padding: 16 }}><Skeleton height={84} /></View>
          ) : g ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 }}>
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                <ProgressRing value={goal!.ratio} label={t('home.dailyGoalA11y', { done: goal!.minutes, target: goal!.target })} size={88} stroke={9} color={goal!.reached ? colors.success : colors.primary}>
                  {goal!.reached ? (
                    <View style={{ alignItems: 'center' }}>
                      <Icon name="check" size={24} color={colors.success} />
                      <Text variant="caption" weight="800" color="textMuted">{t('common.minutesShort', { count: goal!.minutes })}</Text>
                    </View>
                  ) : (
                    <View style={{ alignItems: 'center' }}>
                      <Text variant="stat" style={{ fontSize: 24, lineHeight: 28 }}>{goal!.minutes}</Text>
                      <Text variant="caption" color="textMuted" style={{ fontSize: 11, lineHeight: 13 }}>/ {t('common.minutesShort', { count: goal!.target })}</Text>
                    </View>
                  )}
                </ProgressRing>
              </View>
              <View style={{ flex: 1, gap: 8 }}>
                <Text variant="overline" color="textMuted">{t('home.dailyGoal')}</Text>
                <Text variant="subheading" style={{ fontSize: 19, lineHeight: 25 }}>{goal!.reached ? t('home.goalDone') : t('home.goalProgress', { count: goal!.remaining })}</Text>
                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <StreakLantern days={g.streak.current} lit={g.streak.todayCompleted} size="sm" />
                  <Chip icon="star" tone="primary" size="sm" label={t('home.xpToday', { xp: formatNumber(g.dailyGoal.xpToday, lang) })} />
                </View>
              </View>
            </View>
          ) : gamification.error ? (
            <ErrorState error={gamification.error} onRetry={() => gamification.refetch()} compact />
          ) : null}
        </Card>
    </>
  );
  const continueBlock = (
    <>
        {/* Continue: the next postcard */}
        <Section title={t('home.continue')}>
          {overview.isPending ? (
            <SkeletonList rows={1} />
          ) : overview.error && !overview.data ? (
            <ErrorState error={overview.error} onRetry={() => overview.refetch()} compact />
          ) : cont ? (
            <View style={{ paddingTop: scheme === 'light' ? 44 : 0 }}>
              {scheme === 'light' ? (
                <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 28, zIndex: 1 }}>
                  <Illustration name="tomo-peek" width={96} />
                </View>
              ) : null}
              <Card onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: cont.id } })} accessibilityLabel={t('home.continueA11y', { title: cont.title })} testID="continue-lesson" padded={false}>
                <AirmailStripe height={7} />
                <View style={{ padding: 18, gap: 10 }}>
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flex: 1, gap: 6 }}>
                      <Text variant="overline" color="accent">{cont.level} · {cont.chapterTitle}</Text>
                      <Text variant="title" style={{ fontSize: 25, lineHeight: 31 }}>{cont.title}</Text>
                      {cont.targetTitle ? <Text variant="target" color="primary" style={{ fontSize: 19, lineHeight: 26 }} lang={target}>{cont.targetTitle}</Text> : null}
                    </View>
                    <View style={{ alignItems: 'center' }}>
                      <LevelStamp level={cont.level} size={60} />
                      <PostmarkWaves width={70} style={{ marginTop: -18, marginLeft: -28 }} opacity={0.3} />
                    </View>
                  </View>
                  <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, marginTop: 4, paddingTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <Chip icon="clock" label={t('common.minutes', { count: cont.estimatedMinutes })} size="sm" />
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.primary, borderRadius: 999, paddingVertical: 8, paddingLeft: 16, paddingRight: 12 }}>
                      <Text variant="button" color="onPrimary">{cont.state === 'in_progress' ? t('home.resume') : t('home.start')}</Text>
                      <Icon name="next" size={20} color={colors.onPrimary} />
                    </View>
                  </View>
                </View>
              </Card>
            </View>
          ) : (
            <Card tone="success">
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <Illustration name="tomo-sleep-mailbag" width={96} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text variant="bodyStrong">{t('home.allCaughtUp')}</Text>
                  <Text color="textMuted">{t('home.allCaughtUpBody')}</Text>
                </View>
              </View>
            </Card>
          )}
        </Section>
    </>
  );
  const recsBlock = (
    <>
        {/* Recommendations */}
        {recommendations.data && recommendations.data.length ? (
          <Section title={t('home.recommended')}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {[...recommendations.data].sort((a, b) => b.priority - a.priority).slice(0, 4).map((rec, i) => {
                // weak_skill carries the raw skill key (e.g. "vocabulary") as subtitle: show the localized skill name
                const r = rec.kind === 'weak_skill' ? { ...rec, subtitle: t(`skills.${rec.subtitle}`, { defaultValue: rec.subtitle }) } : rec;
                const tint = [colors.accentSoft, colors.primarySoft, colors.highlightSoft, colors.successSoft][i % 4];
                const ink = [colors.accent, colors.primary, colors.warning, colors.success][i % 4];
                return (
                  <Card key={`${r.kind}-${i}`} onPress={() => router.push(recommendationHref(r, courseId))} accessibilityLabel={`${r.title}. ${r.subtitle}`} style={{ flexGrow: 1, flexBasis: twoCol ? 300 : 260 }}>
                    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                      <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: tint, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: i % 2 ? '3deg' : '-3deg' }] }}>
                        <Icon name={recommendationIcon(r.kind)} color={ink} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text variant="bodyStrong">{r.title}</Text>
                        <Text variant="caption" color="textMuted">{r.subtitle}</Text>
                      </View>
                      <Text variant="caption" weight="800" color="textSubtle">{t('common.minutesShort', { count: r.estimatedMinutes })}</Text>
                    </View>
                  </Card>
                );
              })}
            </View>
          </Section>
        ) : null}
    </>
  );
  const levelsBlock = (
    <>
        {/* Levels: the passport. Levels are never locked: learners may jump straight to B1/B2 if they already know some of the language. */}
        <Section title={t('home.levels')} action={<IconButton icon="download" label={t('downloads.title')} onPress={() => router.push('/downloads')} variant="paper" />}>
          <HandNote size={21} color={colors.textMuted} rotate={-1}>{t('home.levelsHint')}</HandNote>
          {overview.data ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {overview.data.levels.map((l) => {
                const started = l.state === 'completed' || l.progressPercent > 0 || l.level === currentLevel;
                return (
                  <Card
                    key={l.level}
                    onPress={() => router.push({ pathname: '/level/[level]', params: { level: l.level } })}
                    style={{ flexGrow: 1, flexBasis: twoCol ? 320 : 280 }}
                    accessibilityLabel={[t('home.levelA11y', { level: l.level, title: l.title, percent: formatPercent(l.progressPercent / 100, lang) }), l.level === currentLevel ? t('home.yourLevel') : null, l.state === 'completed' ? t('home.stampCollected') : null].filter(Boolean).join(', ')}>
                    <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                      <LevelStamp level={l.level} size={64} collected={started} />
                      <View style={{ flex: 1, gap: 6 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                          <Text variant="bodyStrong" style={{ flex: 1 }}>{levelTitle(l.title)}</Text>
                          {l.state === 'completed' ? <Chip size="sm" tone="success" icon="stamp" label={t('home.collected')} /> : l.level === currentLevel ? <Chip size="sm" tone="accent" label={t('home.yourLevel')} /> : null}
                        </View>
                        <ProgressBar value={l.progressPercent / 100} label={t('home.levelProgress', { level: l.level })} color={l.state === 'completed' ? colors.success : colors.primary} />
                        <Text variant="caption" color="textMuted">
                          {t('home.lessonsDone', { done: l.completedLessons, total: l.lessons })}
                          {l.lessonsAvailable < l.lessons ? ` · ${t('home.lessonsAvailable', { count: l.lessonsAvailable })}` : ''}
                        </Text>
                      </View>
                    </View>
                  </Card>
                );
              })}
            </View>
          ) : overview.isPending ? (
            <SkeletonList rows={3} />
          ) : null}
        </Section>
    </>
  );
  return (
    <Screen
      header={false}
      tabRoot
      wide={desk}
      refreshing={refreshing}
      onRefresh={() => {
        void overview.refetch();
        void gamification.refetch();
        void recommendations.refetch();
      }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 14 }}>
        {/* narrow phones (360 dp): skip the small Tomo head so long titles like "Aujourd’hui" fit on one line */}
        {width >= 400 ? <Illustration name="tomo-head" width={48} plate="always" /> : null}
        {/* the title side always gets the room; the course chip is compact (flags + one name) */}
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text variant="caption" color="textMuted" numberOfLines={1}>{name ? t('home.greeting', { name }) : t('home.greetingPlain')}</Text>
          <Text variant="title" accessibilityRole="header" numberOfLines={1}>{t('home.today')}</Text>
        </View>
        <Card onPress={() => router.push('/courses')} padded={false} accessibilityLabel={t('home.switchCourse')} style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, maxWidth: '55%' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
            {/* phones: flags only, so the title never truncates; the full pair is the accessibility label */}
            <CoursePairBadge target={target} instruction={instruction} showName={width >= 600} />
            <Icon name="chevronDown" size={16} color={colors.textSubtle} />
          </View>
        </Card>
      </View>

      <AccountBanner />

      {desk ? (
        <View style={{ flexDirection: 'row', gap: 24, alignItems: 'flex-start' }}>
          <View style={{ flex: 1, gap: 16 }}>{todayBlock}{continueBlock}</View>
          <View style={{ flex: 1, gap: 16 }}>{recsBlock}{levelsBlock}</View>
        </View>
      ) : (
        <>
          {todayBlock}
          {continueBlock}
          {recsBlock}
          {levelsBlock}
        </>
      )}
      <Button variant="ghost" icon="globe" label={t('home.manageCourses')} onPress={() => router.push('/courses')} />
      <ExitConfirm />
    </Screen>
  );
}
