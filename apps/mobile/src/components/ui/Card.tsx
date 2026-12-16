import type { ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/design/theme';
import { focusRing, type InteractionState } from './focus';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  tone?: 'default' | 'primary' | 'accent' | 'sunken' | 'success' | 'warning' | 'danger' | 'info';
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  testID?: string;
  selected?: boolean;
}

export function Card({ children, onPress, accessibilityLabel, accessibilityHint, tone = 'default', padded = true, style, disabled, testID, selected }: CardProps) {
  const { colors, radius, elevation } = useTheme();
  const tones = {
    default: { bg: colors.surface, border: colors.border },
    primary: { bg: colors.primarySoft, border: colors.primarySoft },
    accent: { bg: colors.accentSoft, border: colors.accentSoft },
    sunken: { bg: colors.surfaceAlt, border: colors.surfaceAlt },
    success: { bg: colors.successSoft, border: colors.successSoft },
    warning: { bg: colors.warningSoft, border: colors.warningSoft },
    danger: { bg: colors.dangerSoft, border: colors.dangerSoft },
    info: { bg: colors.infoSoft, border: colors.infoSoft },
  }[tone];
  const base: ViewStyle = {
    backgroundColor: tones.bg, borderColor: selected ? colors.primary : tones.border, borderWidth: selected ? 2 : 1,
    borderRadius: radius.lg, padding: padded ? 16 : 0, overflow: 'hidden',
  };
  if (!onPress) {
    return <View testID={testID} style={[base, tone === 'default' ? elevation.low : null, style]}>{children}</View>;
  }
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled, ...(selected !== undefined ? { selected } : {}) }}
      style={(s) => {
        const st = s as InteractionState;
        return [base, tone === 'default' ? elevation.low : null, st.pressed ? { opacity: 0.85, transform: [{ scale: 0.995 }] } : null, st.hovered ? { borderColor: colors.borderStrong } : null, disabled ? { opacity: 0.55 } : null, focusRing(st, colors, radius.lg), style];
      }}>
      {children}
    </Pressable>
  );
}
