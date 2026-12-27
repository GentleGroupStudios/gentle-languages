import { forwardRef, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
import { usePaperEdge } from '@/components/brand/Paper';
import { focusRing, type InteractionState } from './focus';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent' | 'soft';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'lg' | 'sm';
  icon?: IconName;
  iconRight?: IconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children?: ReactNode;
}

export const Button = forwardRef<HostInstance, ButtonProps>(function Button(
  { label, onPress, variant = 'primary', size = 'md', icon, iconRight, loading, disabled, fullWidth, accessibilityLabel, accessibilityHint, style, testID },
  ref,
) {
  const { colors, scheme } = useTheme();
  const edge = usePaperEdge();
  const dark = scheme === 'dark';
  // every solid button stands on a darker edge, like a letterpress key; pressing pushes it down onto the edge
  const palette: Record<ButtonVariant, { bg: string; fg: string; border: string; pressed: string; edge: string }> = {
    primary: { bg: colors.primary, fg: colors.onPrimary, border: colors.primary, pressed: colors.primaryPressed, edge: dark ? '#4E8F90' : '#123840' },
    accent: { bg: colors.accent, fg: colors.onAccent, border: colors.accent, pressed: colors.accent, edge: dark ? '#B86C4C' : '#7E2E17' },
    secondary: { bg: colors.surface, fg: colors.text, border: colors.border, pressed: colors.surfaceAlt, edge },
    soft: { bg: colors.primarySoft, fg: colors.primary, border: colors.primarySoft, pressed: colors.primarySoft, edge: dark ? '#14292B' : '#B5D1CC' },
    ghost: { bg: 'transparent', fg: colors.primary, border: 'transparent', pressed: colors.surfaceAlt, edge: 'transparent' },
    danger: { bg: colors.dangerSoft, fg: colors.danger, border: colors.dangerSoft, pressed: colors.dangerSoft, edge: dark ? '#2E1512' : '#E6AFA4' },
  };
  const p = palette[variant];
  const inactive = disabled || loading;
  const height = size === 'lg' ? 54 : size === 'sm' ? minTouch : 48;
  return (
    <Pressable
      ref={ref}
      testID={testID}
      onPress={inactive ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      style={(s) => {
        const st = s as InteractionState;
        return [
          styles.base,
          {
            minHeight: height, borderRadius: size === 'sm' ? 12 : 16, backgroundColor: st.pressed ? p.pressed : p.bg, borderColor: p.border, paddingHorizontal: size === 'sm' ? 14 : 22,
            borderBottomColor: p.edge, borderBottomWidth: variant === 'ghost' ? 1.5 : st.pressed && !inactive ? 1.5 : 4.5, marginTop: st.pressed && !inactive && variant !== 'ghost' ? 3 : 0,
          },
          st.hovered && !inactive ? { opacity: 0.92 } : null,
          inactive ? { opacity: 0.5 } : null,
          fullWidth ? { alignSelf: 'stretch' } : null,
          focusRing(st, colors, 16),
          style,
        ];
      }}>
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={size === 'sm' ? 18 : 20} color={p.fg} /> : null}
          <Text variant={size === 'sm' ? 'caption' : 'button'} color={p.fg} numberOfLines={2} align="center" weight={size === 'sm' ? '800' : undefined} style={size === 'sm' ? { fontSize: 14 } : size === 'lg' ? { fontSize: 17 } : null}>
            {label}
          </Text>
          {iconRight ? <Icon name={iconRight} size={size === 'sm' ? 18 : 20} color={p.fg} /> : null}
        </View>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
});
