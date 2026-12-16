import { View } from 'react-native';

import { useTheme } from '@/design/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export function StatTile({ icon, value, label, tone = 'primary' }: { icon: IconName; value: string; label: string; tone?: 'primary' | 'accent' | 'info' | 'success' | 'warning' }) {
  const { colors, radius } = useTheme();
  const fg = { primary: colors.primary, accent: colors.accent, info: colors.info, success: colors.success, warning: colors.warning }[tone];
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flex: 1, minWidth: 130, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 14, gap: 6 }}>
      <Icon name={icon} size={20} color={fg} />
      <Text variant="title" style={{ fontSize: 24 }}>{value}</Text>
      <Text variant="caption" color="textMuted">{label}</Text>
    </View>
  );
}
