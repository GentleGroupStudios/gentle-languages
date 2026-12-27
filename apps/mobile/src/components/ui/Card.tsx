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
  const { colors, radius, tones: tn } = useTheme();
  const edge = usePaperEdge();
  const tones = {
    default: { bg: colors.surface, border: colors.border, edge },
    sunken: { bg: colors.surfaceAlt, border: colors.border, edge: colors.border },
    primary: { bg: colors.primarySoft, ...tn.primary },
    accent: { bg: colors.accentSoft, ...tn.accent },
    highlight: { bg: colors.highlightSoft, ...tn.highlight },
    success: { bg: colors.successSoft, ...tn.success },
    warning: { bg: colors.warningSoft, ...tn.highlight },
    danger: { bg: colors.dangerSoft, ...tn.danger },
    info: { bg: colors.infoSoft, ...tn.info },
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
