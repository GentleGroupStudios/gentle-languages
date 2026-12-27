import { Pressable, View } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
import { focusRing, type InteractionState } from './focus';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  tone?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  accessibilityLabel?: string;
  size?: 'sm' | 'md';
  /** single-select groups should pass 'radio' */
  role?: 'button' | 'radio' | 'checkbox';
  testID?: string;
}

export function Chip({ label, selected, onPress, icon, tone = 'neutral', accessibilityLabel, size = 'md', role = 'button', testID }: ChipProps) {
  const { colors, radius } = useTheme();
  const toneMap = {
    neutral: [colors.surfaceAlt, colors.textMuted],
    primary: [colors.primarySoft, colors.primary],
    accent: [colors.accentSoft, colors.accent],
    success: [colors.successSoft, colors.success],
    warning: [colors.warningSoft, colors.warning],
    danger: [colors.dangerSoft, colors.danger],
    info: [colors.infoSoft, colors.info],
  } as const;
  const [bg, fg] = selected ? [colors.primary, colors.onPrimary] : toneMap[tone];
  const content = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
      {selected && onPress ? <Icon name="check" size={16} color={fg} /> : icon ? <Icon name={icon} size={16} color={fg} /> : null}
      <Text variant="caption" color={fg} weight="600" style={{ flexShrink: 1 }}>{label}</Text>
    </View>
  );
  const box = { backgroundColor: bg, borderRadius: radius.pill, paddingHorizontal: size === 'sm' ? 10 : 14, minHeight: size === 'sm' ? 28 : 36, justifyContent: 'center' as const, alignSelf: 'flex-start' as const, maxWidth: '100%' as const };
  if (!onPress) return <View style={box} testID={testID}>{content}</View>;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={role === 'button' ? { selected: !!selected } : { checked: !!selected }}
      hitSlop={{ top: (minTouch - 36) / 2, bottom: (minTouch - 36) / 2 }}
      style={(s) => [box, { minHeight: 40 }, (s as InteractionState).pressed ? { opacity: 0.8 } : null, focusRing(s as InteractionState, colors, radius.pill)]}>
      {content}
    </Pressable>
  );
}
