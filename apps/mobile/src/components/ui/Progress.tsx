import { useEffect } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { useTheme } from '@/design/theme';
import { motion } from '@/design/tokens';

const clamp = (v: number) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));

interface BarProps {
  value: number; // 0..1
  label: string; // accessibility label, e.g. "Lesson progress"
  height?: number;
  color?: string;
  track?: string;
  style?: StyleProp<ViewStyle>;
}

export function ProgressBar({ value, label, height = 8, color, track, style }: BarProps) {
  const { colors, reducedMotion } = useTheme();
  const v = clamp(value);
  const w = useSharedValue(v);
  useEffect(() => {
    w.value = reducedMotion ? v : withTiming(v, { duration: motion.slow });
  }, [v, reducedMotion, w]);
  const fill = useAnimatedStyle(() => ({ width: `${w.value * 100}%` }));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v * 100) }}
      style={[{ height, borderRadius: height, backgroundColor: track ?? colors.surfaceSunken, overflow: 'hidden' }, style]}>
      <Animated.View style={[{ height: '100%', borderRadius: height, backgroundColor: color ?? colors.primary }, fill]} />
    </View>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface RingProps {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  color?: string;
  children?: React.ReactNode;
}

export function ProgressRing({ value, label, size = 72, stroke = 8, color, children }: RingProps) {
  const { colors, reducedMotion } = useTheme();
  const v = clamp(value);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const p = useSharedValue(v);
  useEffect(() => {
    p.value = reducedMotion ? v : withTiming(v, { duration: motion.slow * 2 });
  }, [v, reducedMotion, p]);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: circ * (1 - p.value) }));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v * 100) }}
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.surfaceSunken} strokeWidth={stroke} fill="none" />
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={r} stroke={color ?? colors.primary} strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} animatedProps={animatedProps}
        />
      </Svg>
      {children}
    </View>
  );
}
