import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline/connectivity';
import { useOutboxCount } from '@/features/offline/syncEngine';
import { Icon } from './Icon';
import { Text } from './Text';

/** Persistent, polite banner shown while offline (and while queued changes wait for sync). */
export function OfflineBanner() {
  const online = useIsOnline();
  const pending = useOutboxCount();
  const { colors } = useTheme();
  const { t } = useTranslation();
  if (online && pending === 0) return null;
  const msg = !online ? (pending ? t('offline.bannerPending', { count: pending }) : t('offline.banner')) : t('offline.syncing', { count: pending });
  return (
    <View
      accessibilityRole="summary"
      accessibilityLiveRegion="polite"
      style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: online ? colors.infoSoft : colors.warningSoft }}>
      <Icon name={online ? 'refresh' : 'offline'} size={16} color={online ? colors.info : colors.warning} />
      <Text variant="caption" color="text" style={{ flex: 1 }}>{msg}</Text>
    </View>
  );
}
