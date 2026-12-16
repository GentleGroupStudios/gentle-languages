import type { UserSettingsDto } from '@gentle/shared';
import * as Application from 'expo-application';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import i18next from 'i18next';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { api } from '@/api';
import { deviceTimeZone } from '@/config/defaults';
import { storage } from '@/features/offline/storage';
import { effectiveReminderTime } from './schedule';

const REMINDER_ID = 'gl-daily-reminder';
export const notificationsSupported = Platform.OS !== 'web';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

export async function getPermission(): Promise<'granted' | 'denied' | 'undetermined'> {
  if (!notificationsSupported) return 'denied';
  const p = await Notifications.getPermissionsAsync();
  return p.granted ? 'granted' : p.canAskAgain ? 'undetermined' : 'denied';
}

export async function requestPermission(): Promise<boolean> {
  if (!notificationsSupported) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: i18next.t('notifications.channelName'),
      // eslint-disable-next-line import/namespace -- enum is re-exported via `export *`, which the import plugin cannot follow (tsc verifies it)
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const p = await Notifications.requestPermissionsAsync();
  return p.granted;
}

/** (Re)schedule the local daily reminder from settings. Copy is passed in already localized. */
export async function scheduleDailyReminder(settings: UserSettingsDto, copy: { title: string; body: string }) {
  if (!notificationsSupported) return;
  await Notifications.cancelScheduledNotificationAsync(REMINDER_ID).catch(() => {});
  if (!settings.notificationsEnabled || !settings.reminderTime) return;
  if ((await getPermission()) !== 'granted') return;
  const { hour, minute } = effectiveReminderTime(settings.reminderTime, settings.quietHoursStart, settings.quietHoursEnd);
  await Notifications.scheduleNotificationAsync({
    identifier: REMINDER_ID,
    content: { title: copy.title, body: copy.body, data: { url: '/' } },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'reminders' },
  });
}

/** Register the Expo push token with the backend (requires an EAS project id and a physical device). */
export async function registerPushToken(): Promise<string | null> {
  if (!notificationsSupported || !Device.isDevice) return null;
  if ((await getPermission()) !== 'granted') return null;
  const projectId = (Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined)?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) return null;
  try {
    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    const last = await storage.get<string>('push:token');
    if (last !== token) {
      await api.devices.register({ token, platform: Platform.OS === 'ios' ? 'ios' : 'android', timeZone: deviceTimeZone(), appVersion: Application.nativeApplicationVersion ?? undefined });
      await storage.set('push:token', token);
    }
    return token;
  } catch {
    return null;
  }
}

export async function unregisterPushToken() {
  const token = await storage.get<string>('push:token');
  if (!token) return;
  try {
    await api.devices.unregister(token);
  } catch {
    // best effort
  }
  await storage.delete('push:token');
}

/** Route notification taps (data.url) — e.g. "/review" or "/lesson/{id}". */
export function useNotificationDeepLinks(enabled: boolean) {
  useEffect(() => {
    if (!notificationsSupported || !enabled) return;
    const open = (n: Notifications.Notification) => {
      const url = n.request.content.data?.url;
      if (typeof url === 'string' && url.startsWith('/')) router.push(url as never);
    };
    const last = Notifications.getLastNotificationResponse();
    if (last) open(last.notification);
    const sub = Notifications.addNotificationResponseReceivedListener((r) => open(r.notification));
    return () => sub.remove();
  }, [enabled]);
}
