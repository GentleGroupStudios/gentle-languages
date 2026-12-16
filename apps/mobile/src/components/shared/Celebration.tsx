import { useEffect, useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/design/theme';

/** Falling leaves for lesson completion. Purely decorative; skipped entirely under reduced motion. */
export function Celebration({ count = 18 }: { count?: number }) {
  const { reducedMotion, colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const leaves = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ x: ((i * 37) % 100) / 100, delay: (i * 90) % 900, size: 14 + ((i * 7) % 12), color: colors.chart[i % 4], rot: (i * 53) % 360 })),
    [count, colors.chart],
  );
  if (reducedMotion) return null;
  return (
    <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 0, left: 0, width, height, overflow: 'hidden' }}>
      {leaves.map((l, i) => (
        <Leaf key={i} {...l} width={width} height={height} />
      ))}
    </View>
  );
}

function Leaf({ x, delay, size, color, rot, width, height }: { x: number; delay: number; size: number; color: string; rot: number; width: number; height: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration: 2600, easing: Easing.out(Easing.quad) }));
  }, [delay, p]);
  const style = useAnimatedStyle(() => ({
    opacity: p.value < 0.85 ? 1 : (1 - p.value) / 0.15,
    transform: [{ translateX: x * width + Math.sin(p.value * 6) * 24 }, { translateY: -40 + p.value * height * 0.75 }, { rotate: `${rot + p.value * 240}deg` }],
  }));
  return (
    <Animated.View style={[{ position: 'absolute', top: 0, left: 0 }, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M5 19c0-8 5-13.5 14-14-.5 9-6 14-14 14z" fill={color} />
      </Svg>
    </Animated.View>
  );
}
