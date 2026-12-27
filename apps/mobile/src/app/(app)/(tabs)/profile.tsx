import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useCourseOverview, useHomeData, useLang } from '@/api/hooks';
import { AirmailStripe, HandNote, LevelStamp, Postmark } from '@/components/brand';
import { AccountBanner } from '@/components/shared/GuestBanner';
import { Card, Chip, Dialog, ListGroup, ListRow, Logo, ProgressBar, Screen, Section, Skeleton, StatTile, Text } from '@/components/ui';
import { CEFR_LEVELS, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { syncNow, useOutboxCount, useSyncStatus } from '@/features/offline';
import { signOut } from '@/features/session/bootstrap';
import { formatNumber, formatRelative } from '@/i18n/format';
import { isPremium, useSession } from '@/stores/session';

/** Profile tab: identity, progress summary and every account/settings destination. */
export default function ProfileTab() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, radius, scheme } = useTheme();
  const { courseId, target } = useActiveCourse();
  const overview = useCourseOverview(courseId);
  const levels = overview.data?.levels ?? [];
  const collected = levels.filter((l) => l.state === 'completed').length;
  const me = useSession((s) => s.me);
  const user = me?.user ?? null;
  const { gamification } = useHomeData(null);
  const g = gamification.data;
  const pending = useOutboxCount();
  const sync = useSyncStatus();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const premium = isPremium(me);
  const initials = (user?.displayName || '?').split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();

  return (
    <Screen header={false} tabRoot refreshing={gamification.isRefetching} onRefresh={() => void gamification.refetch()}>
      {/* The learner's passport: identity page with the level stamps collected so far */}
      <View style={{ paddingTop: 16 }}>
        <Card padded={false}>
          <View style={{ backgroundColor: scheme === 'dark' ? '#1E3F45' : colors.primary, paddingHorizontal: 18, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text variant="overline" style={{ color: '#FFF8EC', letterSpacing: 2.4 }}>{t('profile.passport')}</Text>
            <Chip icon="edit" label={t('profile.edit')} onPress={() => router.push('/profile/edit')} size="sm" />
          </View>
          <View style={{ flexDirection: 'row', gap: 16, padding: 18, alignItems: 'center' }}>
            <View accessibilityElementsHidden importantForAccessibility="no" style={{ width: 84, height: 100, borderRadius: radius.sm, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-2deg' }] }}>
              <Logo size={60} />
              <Text variant="code" color="primary" style={{ marginTop: 4 }}>{initials}</Text>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="overline" color="textSubtle">{t('profile.holder')}</Text>
              <Text variant="title" accessibilityRole="header" numberOfLines={2} style={{ fontSize: 24, lineHeight: 30 }}>{user?.displayName ?? t('profile.title')}</Text>
              <Text color="textMuted" numberOfLines={1}>{user?.isGuest ? t('profile.guest') : user?.email}</Text>
              <View style={{ flexDirection: 'row', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                {target ? <Chip size="sm" tone="primary" icon="globe" label={LANGUAGES[target].nativeName} /> : null}
                {premium ? <Chip size="sm" tone="accent" icon="gem" label={t('subscription.premium')} /> : null}
                {user && !user.isGuest && !user.emailVerified ? <Chip size="sm" tone="warning" label={t('profile.unverified')} onPress={() => router.push('/verify-email')} /> : null}
              </View>
            </View>
          </View>
          <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, padding: 18, gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
              <Text variant="heading">{t('profile.stamps')}</Text>
              <Text variant="caption" weight="800" color="textMuted">{t('profile.stampsCount', { n: collected, total: CEFR_LEVELS.length })}</Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
              {CEFR_LEVELS.map((lv, i) => {
                const info = levels.find((l) => l.level === lv);
                const done = info?.state === 'completed';
                return (
                  <Pressable
                    key={lv}
                    onPress={() => router.push({ pathname: '/level/[level]', params: { level: lv } })}
                    accessibilityRole="button"
                    accessibilityLabel={`${lv}, ${done ? t('home.stampCollected') : t('profile.stampOpen')}`}
                    style={{ alignItems: 'center', transform: [{ rotate: `${[-6, 4, -3, 5, -4][i]}deg` }] }}>
                    <LevelStamp level={lv} size={58} collected={done} />
                  </Pressable>
                );
              })}
            </View>
            {collected === 0 ? <HandNote size={21} color={colors.textMuted} rotate={-1}>{t('profile.stampsHint')}</HandNote> : null}
          </View>
          <AirmailStripe height={6} />
        </Card>
        <Postmark label={`${new Date().getFullYear()}`} size={52} color={colors.accent} rotate={14} style={{ position: 'absolute', left: 62, top: 150, opacity: 0.75 }} />
      </View>

      <AccountBanner />

      {gamification.isPending ? <Skeleton height={120} /> : g ? (
        <Card>
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyStrong">{t('profile.userLevel', { level: g.userLevel })}</Text>
              <Text variant="caption" color="textMuted">{t('profile.xpToNext', { xp: formatNumber(Math.max(0, g.nextLevelXp - g.levelXp), lang) })}</Text>
            </View>
            <ProgressBar value={g.nextLevelXp ? g.levelXp / g.nextLevelXp : 0} label={t('profile.levelProgress')} />
            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              <View style={{ flex: 1, minWidth: 120 }}><StatTile icon="flame" value={formatNumber(g.streak.current, lang)} label={t('home.streakDays', { count: g.streak.current })} tone="accent" /></View>
              <View style={{ flex: 1, minWidth: 120 }}><StatTile icon="star" value={formatNumber(g.xpTotal, lang)} label={t('profile.totalXp')} /></View>
              <View style={{ flex: 1, minWidth: 120 }}><StatTile icon="trophy" value={formatNumber(g.streak.longest, lang)} label={t('profile.longestStreak')} tone="info" /></View>
            </View>
          </View>
        </Card>
      ) : null}

      <Section title={t('profile.progress')}>
        <ListGroup>
          <ListRow icon="chart" title={t('stats.title')} onPress={() => router.push('/statistics')} />
          <ListRow icon="trophy" title={t('achievements.title')} onPress={() => router.push('/achievements')} />
          <ListRow icon="list" title={t('leaderboard.title')} onPress={() => router.push('/leaderboard')} />
          <ListRow icon="globe" title={t('courses.title')} onPress={() => router.push('/courses')} />
          <ListRow icon="download" title={t('downloads.title')} onPress={() => router.push('/downloads')} />
        </ListGroup>
      </Section>

      <Section title={t('profile.account')}>
        <ListGroup>
          <ListRow icon="settings" title={t('settings.title')} onPress={() => router.push('/settings')} testID="open-settings" />
          <ListRow icon="gem" title={t('subscription.title')} value={premium ? t('subscription.premium') : t('subscription.free')} onPress={() => router.push('/subscription')} />
          <ListRow icon="shield" title={t('privacy.title')} onPress={() => router.push('/privacy')} />
          <ListRow icon="help" title={t('help.title')} onPress={() => router.push('/help')} />
          <ListRow icon="info" title={t('about.title')} onPress={() => router.push('/about')} />
        </ListGroup>
      </Section>

      <ListGroup>
        <ListRow icon="refresh" title={t('sync.title')} subtitle={pending ? t('sync.pending', { count: pending }) : sync.lastSyncAt ? t('sync.last', { when: formatRelative(sync.lastSyncAt, lang) }) : t('sync.upToDate')} onPress={() => void syncNow()} chevron={false} />
        <ListRow icon="logout" title={t('auth.signOut')} danger onPress={() => setConfirm(true)} testID="sign-out" />
      </ListGroup>

      <Dialog
        visible={confirm}
        title={t('auth.signOutTitle')}
        message={user?.isGuest ? t('auth.signOutGuestWarning') : pending ? t('auth.signOutPendingWarning', { count: pending }) : t('auth.signOutBody')}
        onDismiss={() => setConfirm(false)}
        actions={[
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setConfirm(false) },
          { label: t('auth.signOut'), variant: 'danger', loading: busy, onPress: async () => { setBusy(true); try { await signOut(); } finally { setBusy(false); setConfirm(false); } } },
        ]}
      />
    </Screen>
  );
}
