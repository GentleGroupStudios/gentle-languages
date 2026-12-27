import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

import { ProgressBar } from '@/components/ui';
import { useTheme } from '@/design/theme';

export type SegmentMark = 'ok' | 'bad' | null;

interface Props {
  /** one entry per item: null = not answered yet */
  marks: SegmentMark[];
  current: number;
  label: string;
  height?: number;
}

/** Above this many items the segments get too thin to read: fall back to one continuous bar. */
const MAX_SEGMENTS = 24;

/**
 * Lesson progress as a row of postage-strip segments. Each answered segment springs full (teal when right,
 * rust when it will come back for another try); the current one carries a mustard underline.
 */
export function SegmentedProgress({ marks, current, label, height = 12 }: Props) {
  const { colors } = useTheme();
  const total = marks.length;
  const done = marks.filter(Boolean).length;
  if (total > MAX_SEGMENTS) return <ProgressBar value={total ? done / total : 0} label={label} height={height} />;
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: total, now: done }}
      style={{ flexDirection: 'row', gap: total > 14 ? 2 : 4, height }}>
      {marks.map((m, i) => (
        <Segment key={i} mark={m} active={i === current && !m} height={height} track={colors.surfaceSunken} ok={colors.primary} bad={colors.accent} cue={colors.highlight} />
      ))}
    </View>
  );
}

function Segment({ mark, active, height, track, ok, bad, cue }: { mark: SegmentMark; active: boolean; height: number; track: string; ok: string; bad: string; cue: string }) {
  const { reducedMotion } = useTheme();
  const fill = useSharedValue(mark ? 1 : 0);
  useEffect(() => {
    const to = mark ? 1 : 0;
    fill.value = reducedMotion ? to : to ? withSpring(1, { damping: 11, stiffness: 180, mass: 0.7 }) : withTiming(0, { duration: 120 });
  }, [mark, reducedMotion, fill]);
  const style = useAnimatedStyle(() => ({ width: `${Math.min(1.08, fill.value) * 100}%` }));
  return (
    <View style={{ flex: 1, height, borderRadius: height / 2, backgroundColor: track, overflow: 'hidden', borderWidth: active ? 2 : 0, borderColor: cue }}>
      <Animated.View style={[{ height: '100%', borderRadius: height / 2, backgroundColor: mark === 'bad' ? bad : ok }, style]} />
    </View>
  );
}
