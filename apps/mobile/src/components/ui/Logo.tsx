import Svg, { Path, Rect } from 'react-native-svg';

import { useTheme } from '@/design/theme';

/** Brand mark (Gentlingo): a speech bubble with a two-leaf sprout, a new language growing gently. Same geometry as store-assets/marketing/brand/icon.svg. */
export function Logo({ size = 56, label }: { size?: number; label?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="180 184 664 696" accessible={!!label} accessibilityLabel={label} accessibilityRole={label ? 'image' : undefined}>
      <Rect x={196} y={200} width={632} height={560} rx={176} fill={colors.primary} />
      <Path d="M300 690 Q306 800 232 864 Q372 846 470 748 Z" fill={colors.primary} />
      <Path d="M512 640 C512 590 506 520 514 446" stroke={colors.background} strokeWidth={30} strokeLinecap="round" fill="none" />
      <Path d="M506 505 Q383 506 338 392 Q461 390 506 505 Z" fill={colors.background} />
      <Path d="M518 455 Q657 462 700 330 Q561 322 518 455 Z" fill={colors.accent} />
    </Svg>
  );
}
