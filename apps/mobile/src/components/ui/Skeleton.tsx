import { useEffect } from 'react';
import { View, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { useTheme } from '@/design/theme';

export function Skeleton({ width = '100%', height = 16, radius, style }: { width?: DimensionValue; height?: number; radius?: number; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  const o = useSharedValue(1);
  useEffect(() => {
    if (theme.reducedMotion) return;
    o.value = withRepeat(withTiming(0.45, { duration: 800 }), -1, true);
    return () => cancelAnimation(o);
  }, [theme.reducedMotion, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[{ width, height, borderRadius: radius ?? theme.radius.sm, backgroundColor: theme.colors.surfaceSunken }, anim, style]} />;
}

/** Generic loading placeholder for lists / pages. Announced once to screen readers. */
export function SkeletonList({ rows = 4, card = true }: { rows?: number; card?: boolean }) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={t('common.loading')} style={{ gap: 12 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <View key={i} style={card ? { backgroundColor: colors.surface, borderRadius: radius.card, padding: 16, gap: 10, borderWidth: 1, borderColor: colors.border, borderBottomWidth: 4 } : { gap: 8 }}>
          <Skeleton width="55%" height={18} />
          <Skeleton width="85%" height={12} />
        </View>
      ))}
    </View>
  );
}
