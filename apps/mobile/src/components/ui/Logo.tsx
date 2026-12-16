import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/design/theme';

/** Brand mark: two overlapping speech leaves — one language growing out of another. */
export function Logo({ size = 56, label }: { size?: number; label?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessible={!!label} accessibilityLabel={label} accessibilityRole={label ? 'image' : undefined}>
      <Path d="M10 40C10 22 22 10 44 10c0 20-12 32-30 32l-6 8z" fill={colors.primary} />
      <Path d="M54 26c0 15-10 25-26 25 0-15 9-25 26-25z" fill={colors.accent} opacity={0.92} />
      <Path d="M18 36c6-6 12-11 20-15" stroke={colors.background} strokeWidth={2.5} strokeLinecap="round" fill="none" />
    </Svg>
  );
}
