import { View } from 'react-native';

import { usePaperEdge } from '@/components/brand/Paper';
import { useTheme } from '@/design/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export function StatTile({ icon, value, label, tone = 'primary', minWidth = 130 }: { icon: IconName; value: string; label: string; tone?: 'primary' | 'accent' | 'info' | 'success' | 'warning'; /** narrower tiles fit three in a row on a phone */ minWidth?: number }) {
  const { colors, radius } = useTheme();
  const edge = usePaperEdge();
  const fg = { primary: colors.primary, accent: colors.accent, info: colors.info, success: colors.success, warning: colors.warning }[tone];
  const bg = { primary: colors.primarySoft, accent: colors.accentSoft, info: colors.infoSoft, success: colors.successSoft, warning: colors.highlightSoft }[tone];
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flexGrow: 1, flexBasis: minWidth, minWidth, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderBottomWidth: 4, borderBottomColor: edge, borderRadius: radius.card, padding: 14, gap: 6 }}>
      <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={20} color={fg} />
      </View>
      <Text variant="stat">{value}</Text>
      <Text variant="caption" color="textMuted">{label}</Text>
    </View>
  );
}
