import type { ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { usePaperEdge } from '@/components/brand/Paper';
import { useTheme } from '@/design/theme';
import { focusRing, type InteractionState } from './focus';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  tone?: 'default' | 'primary' | 'accent' | 'sunken' | 'success' | 'warning' | 'danger' | 'info' | 'highlight';
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  testID?: string;
  selected?: boolean;
}

/**
 * A sheet of paper on the desk: warm surface, hairline border and a crisp printed bottom edge (brand shadow `paper`).
 * Pressing sinks the card onto its edge. Tinted tones keep the same shape, so every screen feels like one stationery set.
 */
export function Card({ children, onPress, accessibilityLabel, accessibilityHint, tone = 'default', padded = true, style, disabled, testID, selected }: CardProps) {
  const { colors, radius, scheme } = useTheme();
  const edge = usePaperEdge();
  const dark = scheme === 'dark';
  const tones = {
    default: { bg: colors.surface, border: colors.border, edge },
    sunken: { bg: colors.surfaceAlt, border: colors.border, edge: colors.border },
    primary: { bg: colors.primarySoft, border: dark ? '#2C4A4C' : '#C6DDD9', edge: dark ? '#14292B' : '#B5D1CC' },
    accent: { bg: colors.accentSoft, border: dark ? '#5E3627' : '#F1C9B5', edge: dark ? '#2E1A13' : '#E9B9A1' },
    highlight: { bg: colors.highlightSoft, border: dark ? '#56431F' : '#F1D79C', edge: dark ? '#2A200E' : '#E9C77F' },
    success: { bg: colors.successSoft, border: dark ? '#344A2C' : '#CADDB8', edge: dark ? '#172212' : '#B7CFA1' },
    warning: { bg: colors.warningSoft, border: dark ? '#56431F' : '#F1D79C', edge: dark ? '#2A200E' : '#E9C77F' },
    danger: { bg: colors.dangerSoft, border: dark ? '#5E2C27' : '#F0C3BA', edge: dark ? '#2E1512' : '#E6AFA4' },
    info: { bg: colors.infoSoft, border: dark ? '#2E3E52' : '#C5D5E6', edge: dark ? '#141D28' : '#B2C5DB' },
  }[tone];
  const r = radius.card;
  const base = (pressed: boolean): ViewStyle => ({
    backgroundColor: tones.bg,
    borderColor: selected ? colors.primary : tones.border,
    borderWidth: selected ? 2 : 1,
    borderBottomWidth: pressed ? (selected ? 2 : 1) : 4,
    borderBottomColor: selected ? colors.primary : tones.edge,
    marginTop: pressed ? 3 : 0,
    borderRadius: r,
    padding: padded ? 16 : 0,
    overflow: 'hidden',
  });
  if (!onPress) {
    return <View testID={testID} style={[base(false), style]}>{children}</View>;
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
        return [base(!!st.pressed && !disabled), st.hovered && !st.pressed ? { borderColor: selected ? colors.primary : colors.borderStrong } : null, disabled ? { opacity: 0.55 } : null, focusRing(st, colors, r), style];
      }}>
      {children}
    </Pressable>
  );
}
