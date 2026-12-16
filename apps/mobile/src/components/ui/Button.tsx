import { forwardRef, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type HostInstance, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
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
  const { colors, radius } = useTheme();
  const palette: Record<ButtonVariant, { bg: string; fg: string; border: string; pressed: string }> = {
    primary: { bg: colors.primary, fg: colors.onPrimary, border: colors.primary, pressed: colors.primaryPressed },
    accent: { bg: colors.accent, fg: colors.onAccent, border: colors.accent, pressed: colors.accent },
    secondary: { bg: colors.surface, fg: colors.text, border: colors.borderStrong, pressed: colors.surfaceAlt },
    soft: { bg: colors.primarySoft, fg: colors.primary, border: colors.primarySoft, pressed: colors.primarySoft },
    ghost: { bg: 'transparent', fg: colors.primary, border: 'transparent', pressed: colors.surfaceAlt },
    danger: { bg: colors.dangerSoft, fg: colors.danger, border: colors.dangerSoft, pressed: colors.dangerSoft },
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
          { minHeight: height, borderRadius: radius.md, backgroundColor: st.pressed ? p.pressed : p.bg, borderColor: p.border, paddingHorizontal: size === 'sm' ? 14 : 20 },
          st.hovered && !inactive ? { opacity: 0.92 } : null,
          inactive ? { opacity: 0.5 } : null,
          fullWidth ? { alignSelf: 'stretch' } : null,
          focusRing(st, colors, radius.md),
          style,
        ];
      }}>
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={size === 'sm' ? 18 : 20} color={p.fg} /> : null}
          <Text variant={size === 'sm' ? 'caption' : 'bodyStrong'} color={p.fg} numberOfLines={2} align="center" style={size === 'sm' ? { fontWeight: '600', fontSize: 14 } : null}>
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
