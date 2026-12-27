import type { AiMode } from '@gentle/shared';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse, useAiStatus, useLang } from '@/api/hooks';
import { Illustration } from '@/components/brand';
import { Button, Card, Chip, EmptyState, ErrorState, Icon, type IconName, ListGroup, ListRow, Notice, ProgressBar, Screen, Section, Skeleton, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline';
import { useStartConversation } from '@/features/tutor/useStartConversation';
import { formatRelative } from '@/i18n/format';

const MODES: { mode: AiMode; icon: IconName }[] = [
  { mode: 'chat', icon: 'chat' },
  { mode: 'grammar', icon: 'layers' },
  { mode: 'writing', icon: 'pen' },
];

/** AI tutor dashboard: availability, usage, start modes, scenarios, recent conversations. */
export default function TutorTab() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const online = useIsOnline();
  const { courseId } = useActiveCourse();
  const status = useAiStatus();
  const recent = useQuery({ queryKey: ['ai', 'conversations'], enabled: online && !!status.data?.enabled, queryFn: ({ signal }) => api.ai.conversations(signal) });
  const start = useStartConversation(courseId);

  if (!courseId) return <Screen header={false} tabRoot><EmptyState icon="tutor" title={t('home.noCourseTitle')} actionLabel={t('home.chooseCourse')} onAction={() => router.push('/courses')} /></Screen>;

  const s = status.data;
  const limitReached = !!s && s.usedToday >= s.dailyLimit;
  const body = !online ? (
    <EmptyState icon="offline" title={t('tutor.offlineTitle')} message={t('tutor.offlineBody')} />
  ) : status.isPending ? (
    <Skeleton height={160} />
  ) : status.error ? (
    <ErrorState error={status.error} onRetry={() => status.refetch()} />
  ) : !s?.enabled ? (
    <EmptyState icon="tutor" title={t('tutor.unavailableTitle')} message={t('tutor.unavailableBody')} />
  ) : (
    <>
      <Card tone="primary">
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Illustration name="tomo-head-badge" width={44} />
            <Text variant="bodyStrong" style={{ flex: 1 }}>{t('tutor.usage', { used: s.usedToday, limit: s.dailyLimit })}</Text>
            {s.premium ? <Chip size="sm" tone="accent" icon="gem" label={t('subscription.premium')} /> : null}
          </View>
          <ProgressBar value={s.dailyLimit ? s.usedToday / s.dailyLimit : 0} label={t('tutor.usageLabel')} height={6} />
          {limitReached ? <Text variant="caption" color="warning">{s.premium ? t('tutor.limitReached') : t('tutor.limitReachedFree')}</Text> : <Text variant="caption" color="textMuted">{t('tutor.disclaimer')}</Text>}
          {limitReached && !s.premium ? <Button size="sm" variant="accent" label={t('subscription.upgradeCta')} onPress={() => router.push('/subscription')} style={{ alignSelf: 'flex-start' }} /> : null}
        </View>
      </Card>

      <Section title={t('tutor.start')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {MODES.map((m) => (
            <Card key={m.mode} onPress={() => start.mutate({ mode: m.mode })} disabled={limitReached || start.isPending} style={{ flexGrow: 1, flexBasis: 150 }} accessibilityLabel={t(`tutor.mode.${m.mode}`)} testID={`tutor-mode-${m.mode}`}>
              <View style={{ gap: 6 }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}><Icon name={m.icon} color={colors.primary} /></View>
                <Text variant="bodyStrong">{t(`tutor.mode.${m.mode}`)}</Text>
                <Text variant="caption" color="textMuted">{t(`tutor.modeSub.${m.mode}`)}</Text>
              </View>
            </Card>
          ))}
          <Card tone="accent" onPress={() => router.push('/tutor/scenarios')} disabled={limitReached} style={{ flexGrow: 1, flexBasis: 150 }} accessibilityLabel={t('tutor.mode.roleplay')}>
            <View style={{ gap: 6 }}>
              <Illustration name="spot-map" width={44} style={{ marginLeft: -4 }} />
              <Text variant="bodyStrong">{t('tutor.mode.roleplay')}</Text>
              <Text variant="caption" color="textMuted">{t('tutor.modeSub.roleplay')}</Text>
            </View>
          </Card>
        </View>
      </Section>

      <Section title={t('tutor.recent')} action={<Button size="sm" variant="ghost" label={t('tutor.history')} onPress={() => router.push('/tutor/history')} />}>
        {recent.isPending ? <Skeleton height={60} /> : recent.error ? <ErrorState error={recent.error} onRetry={() => recent.refetch()} compact /> : !recent.data?.length ? (
          <Text color="textMuted">{t('tutor.noConversations')}</Text>
        ) : (
          <ListGroup>
            {recent.data.slice(0, 3).map((c) => (
              <ListRow key={c.id} icon={c.mode === 'roleplay' ? 'globe' : 'tutor'} title={c.title || t(`tutor.mode.${c.mode}`)} subtitle={`${t('tutor.messages', { count: c.messageCount })} · ${formatRelative(c.updatedAt, lang)}`} onPress={() => router.push({ pathname: '/tutor/chat/[id]', params: { id: c.id } })} />
            ))}
          </ListGroup>
        )}
      </Section>
      <Notice tone="info" icon="shield" message={t('tutor.privacyNote')} />
    </>
  );

  return (
    <Screen header={false} tabRoot refreshing={status.isRefetching} onRefresh={() => { void status.refetch(); void recent.refetch(); }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingTop: 14 }}>
        <Illustration name="tomo-wave" width={92} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="title" accessibilityRole="header">{t('tabs.tutor')}</Text>
          <Text color="textMuted">{t('tutor.subtitle')}</Text>
        </View>
      </View>
      {body}
    </Screen>
  );
}
