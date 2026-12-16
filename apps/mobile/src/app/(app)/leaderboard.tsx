import { useQuery } from '@tanstack/react-query';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useLang, useUpdateSettings } from '@/api/hooks';
import { Button, Card, EmptyState, QueryView, Screen, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline';
import { formatDate, formatNumber } from '@/i18n/format';
import { useSettings } from '@/stores/preferences';

/** Weekly XP leaderboard — strictly opt-in (privacy first). */
export default function Leaderboard() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, radius } = useTheme();
  const online = useIsOnline();
  const settings = useSettings();
  const update = useUpdateSettings();
  const q = useQuery({ queryKey: ['leaderboard', settings.leaderboardOptIn], enabled: settings.leaderboardOptIn && online, queryFn: ({ signal }) => api.gamification.leaderboard(signal) });

  if (!settings.leaderboardOptIn) {
    return (
      <Screen back title={t('leaderboard.title')}>
        <EmptyState icon="trophy" title={t('leaderboard.optInTitle')} message={t('leaderboard.optInBody')} actionLabel={t('leaderboard.optIn')} onAction={() => update.mutate({ leaderboardOptIn: true })} />
      </Screen>
    );
  }

  return (
    <Screen back title={t('leaderboard.title')} scroll={false}>
      {!online ? <EmptyState icon="offline" title={t('common.offlineTitle')} message={t('common.offlineBody')} /> : (
        <QueryView query={q}>
          {(lb) => (
            <FlatList
              data={lb.entries}
              keyExtractor={(e) => e.userId}
              contentContainerStyle={{ gap: 6, paddingBottom: 24 }}
              ListHeaderComponent={
                <View style={{ gap: 10, marginBottom: 8 }}>
                  <Text color="textMuted">{t('leaderboard.period', { start: formatDate(lb.startsAt, lang), end: formatDate(lb.endsAt, lang) })}</Text>
                  {lb.me && !lb.entries.some((e) => e.isMe) ? (
                    <Card tone="primary"><Text variant="bodyStrong">{t('leaderboard.yourRank', { rank: lb.me.rank, xp: formatNumber(lb.me.xp, lang) })}</Text></Card>
                  ) : null}
                </View>
              }
              ListEmptyComponent={<EmptyState compact icon="trophy" title={t('leaderboard.empty')} />}
              renderItem={({ item: e }) => (
                <View
                  accessible
                  accessibilityLabel={t('leaderboard.rowA11y', { rank: e.rank, name: e.isMe ? t('leaderboard.you') : e.displayName, xp: formatNumber(e.xp, lang) })}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: radius.md, backgroundColor: e.isMe ? colors.primarySoft : colors.surface, borderWidth: 1, borderColor: e.isMe ? colors.primary : colors.border }}>
                  <Text variant="bodyStrong" style={{ width: 32, textAlign: 'center' }} color={e.rank <= 3 ? 'accent' : 'textMuted'}>{e.rank}</Text>
                  <Text style={{ flex: 1 }} numberOfLines={1}>{e.isMe ? `${e.displayName} (${t('leaderboard.you')})` : e.displayName}</Text>
                  <Text variant="bodyStrong">{formatNumber(e.xp, lang)} XP</Text>
                </View>
              )}
              ListFooterComponent={<Button variant="ghost" label={t('leaderboard.optOut')} onPress={() => update.mutate({ leaderboardOptIn: false })} style={{ marginTop: 16 }} />}
            />
          )}
        </QueryView>
      )}
    </Screen>
  );
}
