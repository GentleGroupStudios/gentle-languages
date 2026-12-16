import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { useMe, useSpeechCapabilities } from '@/api/hooks';
import { toast } from '@/components/ui';
import { setCloudTtsLanguages } from '@/features/audio/speech';
import { registerPushToken, scheduleDailyReminder, useNotificationDeepLinks } from '@/features/notifications';
import { startSyncEngine, syncNow } from '@/features/offline';
import { useSettings } from '@/stores/preferences';
import { useSession } from '@/stores/session';

/** Side effects that run while the app is mounted: sync engine, reminders, push token, capability discovery. */
export function AppEffects() {
  const { t } = useTranslation();
  const status = useSession((s) => s.status);
  const expired = useSession((s) => s.expired);
  const signedIn = status === 'signedIn';
  const settings = useSettings();
  useMe();
  const caps = useSpeechCapabilities();
  useNotificationDeepLinks(signedIn);

  useEffect(() => {
    startSyncEngine(() => useSession.getState().status === 'signedIn');
    if (signedIn) void syncNow();
  }, [signedIn]);

  useEffect(() => {
    if (caps.data) setCloudTtsLanguages(caps.data.languages.filter((l) => l.cloudTts).map((l) => l.code));
  }, [caps.data]);

  useEffect(() => {
    if (!signedIn) return;
    void scheduleDailyReminder(settings, { title: t('notifications.reminderTitle'), body: t('notifications.reminderBody', { minutes: settings.dailyGoalMinutes }) }).catch(() => {});
    if (settings.notificationsEnabled) void registerPushToken();
  }, [signedIn, settings, t]);

  useEffect(() => {
    if (expired) toast(t('auth.sessionExpired'), 'warning');
  }, [expired, t]);

  return null;
}
