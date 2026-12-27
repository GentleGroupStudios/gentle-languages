import { useEffect, useState } from 'react';
import { Linking, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Button, Card, Notice, Screen, Section, SwitchRow, Text } from '@/components/ui';
import { TimeChooser } from '@/components/shared/TimeChooser';
import { getPermission, notificationsSupported, registerPushToken, requestPermission } from '@/features/notifications';
import { isWithinQuietHours } from '@/features/notifications/schedule';
import { useSettings } from '@/stores/preferences';

/** Reminder time, quiet hours and notification categories. Permission is requested only when the user turns reminders on. */
export default function NotificationSettings() {
  const { t } = useTranslation();
  const s = useSettings();
  const update = useUpdateSettings();
  const [permission, setPermission] = useState<'granted' | 'denied' | 'undetermined'>('undetermined');

  useEffect(() => {
    void getPermission().then(setPermission).catch(() => {});
  }, []);

  const toggleEnabled = async (on: boolean) => {
    if (on && notificationsSupported) {
      const granted = await requestPermission();
      setPermission(granted ? 'granted' : await getPermission());
      if (!granted) return;
      void registerPushToken();
    }
    update.mutate({ notificationsEnabled: on, reminderTime: on ? (s.reminderTime ?? '19:00') : s.reminderTime });
  };

  const quiet = !!(s.quietHoursStart && s.quietHoursEnd);
  const reminderInQuiet = quiet && s.reminderTime ? isWithinQuietHours(s.reminderTime, s.quietHoursStart, s.quietHoursEnd) : false;

  return (
    <Screen back title={t('settings.notifications')}>
      {!notificationsSupported ? <Notice tone="info" message={t('notifications.webUnsupported')} /> : null}
      {notificationsSupported && permission === 'denied' ? (
        <Notice tone="warning" title={t('notifications.deniedTitle')} message={t('notifications.denied')} action={Platform.OS !== 'web' ? <Button size="sm" variant="ghost" label={t('speak.openSettings')} onPress={() => Linking.openSettings()} /> : undefined} />
      ) : null}
      <Card padded={false}>
        <SwitchRow title={t('notifications.enable')} subtitle={t('notifications.enableSub')} value={s.notificationsEnabled} onValueChange={(v) => void toggleEnabled(v)} icon="bell" disabled={!notificationsSupported} testID="notifications-enabled" />
      </Card>

      {s.notificationsEnabled ? (
        <>
          <Section title={t('notifications.reminderTime')}>
            <TimeChooser label={t('notifications.reminderTime')} value={s.reminderTime ?? '19:00'} onChange={(v) => update.mutate({ reminderTime: v })} />
          </Section>
          <Section title={t('notifications.quietHours')}>
            <Card padded={false}>
              <SwitchRow title={t('notifications.quietHoursEnable')} subtitle={t('notifications.quietHoursSub')} value={quiet} onValueChange={(v) => update.mutate(v ? { quietHoursStart: '22:00', quietHoursEnd: '07:00' } : { quietHoursStart: null, quietHoursEnd: null })} />
            </Card>
            {quiet ? (
              <>
                <TimeChooser label={t('notifications.quietFrom')} showLabel value={s.quietHoursStart!} onChange={(v) => update.mutate({ quietHoursStart: v })} />
                <TimeChooser label={t('notifications.quietTo')} showLabel value={s.quietHoursEnd!} onChange={(v) => update.mutate({ quietHoursEnd: v })} />
                {reminderInQuiet ? <Text variant="caption" color="warning">{t('notifications.reminderShifted')}</Text> : null}
              </>
            ) : null}
          </Section>
          <Section title={t('notifications.categories')}>
            <Card padded={false}>
              <SwitchRow title={t('notifications.streak')} value={s.notifyStreak} onValueChange={(v) => update.mutate({ notifyStreak: v })} />
              <SwitchRow title={t('notifications.reviews')} value={s.notifyReviews} onValueChange={(v) => update.mutate({ notifyReviews: v })} />
              <SwitchRow title={t('notifications.weekly')} value={s.notifyWeeklySummary} onValueChange={(v) => update.mutate({ notifyWeeklySummary: v })} />
              <SwitchRow title={t('notifications.achievements')} value={s.notifyAchievements} onValueChange={(v) => update.mutate({ notifyAchievements: v })} />
              <SwitchRow title={t('notifications.newContent')} value={s.notifyNewContent} onValueChange={(v) => update.mutate({ notifyNewContent: v })} />
            </Card>
          </Section>
        </>
      ) : null}
    </Screen>
  );
}
