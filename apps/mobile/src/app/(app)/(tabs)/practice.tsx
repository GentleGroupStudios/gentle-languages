import type { ReviewMode } from '@gentle/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang, usePracticeSummary, useReviewSummary } from '@/api/hooks';
import { Illustration } from '@/components/brand';
import { Button, Card, Chip, EmptyState, ErrorState, Icon, type IconName, ListGroup, ListRow, Notice, ProgressBar, Screen, Section, Skeleton, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { formatDate, formatPercent } from '@/i18n/format';
import { useSettings } from '@/stores/preferences';

const skillIcon: Record<string, IconName> = { vocabulary: 'cards', grammar: 'layers', reading: 'book', writing: 'pen', listening: 'headphones', speaking: 'mic', communication: 'tutor' };

/** Practice tab: spaced repetition, weak skills, mistakes and focused tools. */
export default function PracticeHome() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const settings = useSettings();
  const { courseId } = useActiveCourse();
  const reviews = useReviewSummary(courseId);
  const practice = usePracticeSummary(courseId);
  const summary = reviews.data?.summary;
  const estimated = reviews.data?.estimatedDue;

  if (!courseId) return <Screen header={false} tabRoot><EmptyState icon="practice" title={t('home.noCourseTitle')} actionLabel={t('home.chooseCourse')} onAction={() => router.push('/courses')} /></Screen>;

  const modes: ReviewMode[] = ['difficult', 'recent', 'forgotten', 'favorites', 'mixed'];
  return (
    <Screen header={false} tabRoot refreshing={reviews.isRefetching} onRefresh={() => { void reviews.refetch(); void practice.refetch(); }}>
      <View style={{ paddingTop: 14, gap: 2 }}>
        <Text variant="title" accessibilityRole="header">{t('tabs.practice')}</Text>
        <Text color="textMuted">{t('practice.subtitle')}</Text>
      </View>

      <Card tone="primary">
        {reviews.isPending ? <Skeleton height={80} /> : reviews.error ? <ErrorState error={reviews.error} onRetry={() => reviews.refetch()} compact /> : (
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Illustration name={summary && summary.due === 0 ? 'tomo-sleep-mailbag' : 'spot-mailbag'} width={summary && summary.due === 0 ? 96 : 72} />
              <View style={{ flex: 1 }}>
                <Text variant="heading">{summary ? t('practice.dueCount', { count: summary.due }) : t('practice.dueEstimated', { count: estimated ?? 0 })}</Text>
                <Text variant="caption" color="textMuted">
                  {summary ? (summary.due === 0 && summary.nextDueAt ? t('practice.nextDue', { date: formatDate(summary.nextDueAt, lang, { dateStyle: 'medium', timeStyle: 'short' }) }) : t('practice.learnedOf', { learned: summary.learned, total: summary.total })) : t('practice.offlineEstimate')}
                </Text>
              </View>
            </View>
            <Button label={t('practice.startReview')} onPress={() => router.push({ pathname: '/review', params: { mode: 'due' } })} disabled={!!summary && summary.due === 0 && summary.total === 0} testID="start-review" />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {modes.map((m) => (
                <Chip key={m} label={t(`reviewMode.${m}`) + (summary && m !== 'mixed' ? ` · ${summary[m as 'difficult' | 'recent' | 'forgotten' | 'favorites']}` : '')} onPress={() => router.push({ pathname: '/review', params: { mode: m } })} />
              ))}
            </View>
          </View>
        )}
      </Card>

      <Section title={t('practice.skills')}>
        {practice.isPending ? <Skeleton height={120} /> : practice.error ? <ErrorState error={practice.error} onRetry={() => practice.refetch()} compact /> : practice.data ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {practice.data.skills.map((s) => {
              const disabled = (s.skill === 'speaking' && !settings.speakingEnabled) || (s.skill === 'listening' && !settings.listeningEnabled) || s.available === 0;
              return (
                <Card key={s.skill} onPress={() => router.push({ pathname: '/practice/session', params: { skill: s.skill } })} disabled={disabled} style={{ flexGrow: 1, flexBasis: 150 }} accessibilityLabel={t('practice.skillA11y', { skill: t(`skills.${s.skill}`), percent: formatPercent(s.mastery, lang) })}>
                  <View style={{ gap: 8 }}>
                    <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}><Icon name={skillIcon[s.skill] ?? 'target'} color={colors.primary} /></View>
                    <Text variant="bodyStrong">{t(`skills.${s.skill}`)}</Text>
                    {/* the tag gets its own line under the title so it never collides with the icon tile, even in narrow tablet columns */}
                    {s.weak ? <View style={{ alignSelf: 'flex-start', maxWidth: '100%' }}><Chip size="sm" tone="accent" icon="target" label={t('practice.weak')} /></View> : null}
                    <ProgressBar value={s.mastery} label={t('practice.mastery')} height={6} />
                    <Text variant="caption" color="textMuted">{disabled && s.available > 0 ? t('practice.disabledInSettings') : t('practice.available', { count: s.available })}</Text>
                  </View>
                </Card>
              );
            })}
          </View>
        ) : null}
        <Button variant="secondary" icon="sparkles" label={t('practice.mixed')} onPress={() => router.push({ pathname: '/practice/session', params: { skill: 'mixed' } })} />
      </Section>

      {practice.data && practice.data.mistakes > 0 ? (
        <Notice tone="info" icon="refresh" title={t('practice.mistakesTitle', { count: practice.data.mistakes })} message={t('practice.mistakesBody')} action={<Button size="sm" variant="ghost" label={t('practice.reviewMistakes')} onPress={() => router.push('/mistakes')} style={{ alignSelf: 'flex-start' }} />} />
      ) : null}

      <Section title={t('practice.tools')}>
        <ListGroup>
          <ListRow icon="list" title={t('vocab.title')} subtitle={t('practice.vocabSub')} onPress={() => router.push('/vocabulary')} />
          <ListRow icon="cards" title={t('flashcards.title')} subtitle={t('practice.flashSub')} onPress={() => router.push('/flashcards')} />
          <ListRow icon="refresh" title={t('mistakes.title')} subtitle={t('practice.mistakesSub')} onPress={() => router.push('/mistakes')} />
          <ListRow icon="pen" title={t('writing.title')} subtitle={t('practice.writingSub')} onPress={() => router.push('/writing')} />
          <ListRow icon="mic" title={t('speaking.title')} subtitle={settings.speakingEnabled ? t('practice.speakingSub') : t('practice.disabledInSettings')} onPress={() => router.push('/speaking')} />
        </ListGroup>
      </Section>
    </Screen>
  );
}
