import { useEffect, useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { illustration as art } from '@gentlingo/brand/tokens';
import { useTheme } from '@/design/theme';

const COLORS = [art.rust, art.teal, art.mustard, art.sage, art.plum, art.red];

/**
 * Paper confetti for a finished lesson: tiny postcards, pennants and paper dots drifting down (no sparkles).
 * Purely decorative; skipped entirely under reduced motion.
 */
export function Celebration({ count = 20 }: { count?: number }) {
  const { reducedMotion } = useTheme();
  const { width, height } = useWindowDimensions();
  const bits = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ x: ((i * 37) % 100) / 100, delay: (i * 90) % 900, size: 14 + ((i * 7) % 10), color: COLORS[i % COLORS.length], rot: (i * 53) % 360, shape: i % 3 })),
    [count],
  );
  if (reducedMotion) return null;
  return (
    <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 0, left: 0, width, height, overflow: 'hidden' }}>
      {bits.map((b, i) => (
        <Bit key={i} {...b} width={width} height={height} />
      ))}
    </View>
  );
}

function Bit({ x, delay, size, color, rot, shape, width, height }: { x: number; delay: number; size: number; color: string; rot: number; shape: number; width: number; height: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration: 2800, easing: Easing.out(Easing.quad) }));
  }, [delay, p]);
  const style = useAnimatedStyle(() => ({
    opacity: p.value < 0.85 ? 1 : (1 - p.value) / 0.15,
    transform: [{ translateX: x * width + Math.sin(p.value * 6) * 22 }, { translateY: -40 + p.value * height * 0.75 }, { rotate: `${rot + p.value * 200}deg` }],
  }));
  return (
    <Animated.View style={[{ position: 'absolute', top: 0, left: 0 }, style]}>
      <Svg width={size * 1.4} height={size} viewBox="0 0 28 20">
        {shape === 0 ? (
          <>
            <Rect x={1.5} y={1.5} width={25} height={17} rx={2} fill={art.paper} stroke={art.ink} strokeWidth={1.6} />
            <Rect x={18} y={4} width={6} height={6} fill={color} />
            <Path d="M5 9h8M5 13h10" stroke={art.ink} strokeWidth={1.4} strokeLinecap="round" opacity={0.5} />
          </>
        ) : shape === 1 ? (
          <Path d="M3 3h22L14 18z" fill={color} stroke={art.ink} strokeWidth={1.4} strokeLinejoin="round" />
        ) : (
          <Circle cx={14} cy={10} r={6} fill={color} stroke={art.ink} strokeWidth={1.4} />
        )}
      </Svg>
    </Animated.View>
  );
}
