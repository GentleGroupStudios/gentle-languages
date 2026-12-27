import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Icon } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';

interface Props {
  recording: boolean;
  /** live input level 0…1 from the recorder metering (0 while idle) */
  level: number;
  onPress: () => void;
  label: string;
  size?: number;
  disabled?: boolean;
  testID?: string;
}

/**
 * Round record button with a live voice level: while recording, a soft disc inside the circle and a halo around it
 * grow with the input level (fast attack, slower release), so the learner sees that the mic hears them. Silence stays
 * calm. With reduced motion nothing scales: the inner disc only brightens.
 */
export function MicButton({ recording, level, onPress, label, size = 88, disabled, testID }: Props) {
  const { colors, reducedMotion } = useTheme();
  const v = useSharedValue(0);

  useEffect(() => {
    const target = recording ? level : 0;
    v.value = withTiming(target, { duration: target > v.value ? 90 : 260, easing: Easing.out(Easing.quad) });
  }, [level, recording, v]);

  const inner = useAnimatedStyle(() =>
    reducedMotion
      ? { opacity: 0.15 + 0.55 * v.value, transform: [{ scale: 0.82 }] }
      : { opacity: 0.25 + 0.45 * v.value, transform: [{ scale: 0.3 + 0.62 * v.value }] },
  );
  const halo = useAnimatedStyle(() =>
    reducedMotion
      ? { opacity: recording ? 0.35 : 0, transform: [{ scale: 1.12 }] }
      : { opacity: recording ? 0.18 + 0.5 * v.value : 0, transform: [{ scale: 1.04 + 0.42 * v.value }] },
  );

  const bg = recording ? colors.accent : colors.primary;
  // small margin only: the halo may draw past the box (overflow is visible), so the layout keeps its height
  const box = size + 16;
  return (
    <View style={{ width: box, height: box, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        pointerEvents="none"
        style={[{ position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: colors.accentSoft, borderWidth: 2, borderColor: colors.accent }, halo]}
      />
      <Pressable
        testID={testID}
        onPress={disabled ? undefined : onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: !!disabled, selected: recording }}
        style={(s) => {
          const st = s as InteractionState;
          return [
            { width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderBottomWidth: st.pressed ? 0 : 3, borderBottomColor: recording ? colors.accent : colors.primaryPressed },
            st.pressed ? { opacity: 0.9 } : null,
            disabled ? { opacity: 0.4 } : null,
            focusRing(st, colors, size / 2),
          ];
        }}>
        {recording ? (
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: colors.highlight }, inner]} />
        ) : null}
        <Icon name={recording ? 'stop' : 'mic'} size={Math.round(size * 0.38)} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}
