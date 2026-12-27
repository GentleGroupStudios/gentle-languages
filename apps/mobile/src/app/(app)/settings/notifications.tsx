import { useEffect, useState } from 'react';
import { Linking, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Button, Card, Notice, Screen, Section, SwitchRow, Text, toast } from '@/components/ui';
import { TimeChooser } from '@/components/shared/TimeChooser';
import { getPermission, notificationsSupported, registerPushToken, requestPermission, sendTestReminder } from '@/features/notifications';
import { isWithinQuietHours } from '@/features/notifications/schedule';
import { useSettings } from '@/stores/preferences';

/**
 * Daily reminder (a local notification scheduled on this phone, works offline) and quiet hours. Permission is
 * requested only when the user turns reminders on (Android 13+: POST_NOTIFICATIONS prompt).
 */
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

  // The API ignores null in a settings patch, so "off" is stored as an empty range (start = end), which matches
  // nothing on the phone or on the server.
  const quiet = !!(s.quietHoursStart && s.quietHoursEnd && s.quietHoursStart !== s.quietHoursEnd);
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
              <SwitchRow title={t('notifications.quietHoursEnable')} subtitle={t('notifications.quietHoursSub')} value={quiet} onValueChange={(v) => update.mutate(v ? { quietHoursStart: '22:00', quietHoursEnd: '07:00' } : { quietHoursStart: '00:00', quietHoursEnd: '00:00' })} />
            </Card>
            {quiet ? (
              <>
                <TimeChooser label={t('notifications.quietFrom')} showLabel value={s.quietHoursStart!} onChange={(v) => update.mutate({ quietHoursStart: v })} />
                <TimeChooser label={t('notifications.quietTo')} showLabel value={s.quietHoursEnd!} onChange={(v) => update.mutate({ quietHoursEnd: v })} />
                {reminderInQuiet ? <Text variant="caption" color="warning">{t('notifications.reminderShifted')}</Text> : null}
              </>
            ) : null}
          </Section>
          {/* The per-category switches (streak, reviews, weekly summary, achievements, new content) were removed: no such
              notifications are sent by the app or the server yet, so they did nothing. */}
          <Text variant="caption" color="textMuted">{t('notifications.howItWorks')}</Text>
          <Button
            variant="secondary"
            icon="bell"
            label={t('notifications.test')}
            onPress={async () => {
              const ok = await sendTestReminder({ title: t('notifications.reminderTitle'), body: t('notifications.reminderBody', { minutes: s.dailyGoalMinutes }) });
              toast(ok ? t('notifications.testSent') : t('notifications.denied'), ok ? 'success' : 'warning');
            }}
            testID="notifications-test"
          />
        </>
      ) : null}
    </Screen>
  );
}
