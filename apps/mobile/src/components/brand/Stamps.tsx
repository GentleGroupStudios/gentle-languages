import { useEffect, useState } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import type { CefrLevel } from '@gentle/shared';
import { illustrations, walkFrames } from '@gentlingo/brand/illustrations';
import { Text } from '@/components/ui/Text';
import { useTheme } from '@/design/theme';
import { motion } from '@/design/tokens';
import { Illustration } from './Illustration';

const BADGE = { A1: 'badge-a1', A2: 'badge-a2', B1: 'badge-b1', B2: 'badge-b2', C1: 'badge-c1' } as const;

/**
 * A level as a collectible passport stamp (A1 teal postmark, A2 mustard rosette, B1 rust perforated stamp, B2 sage
 * octagon, C1 red wax seal). Levels are never locked: a stamp that is not collected yet is simply printed faintly
 * in its slot, and it stays tappable wherever it is used.
 */
export function LevelStamp({ level, size = 64, collected = true, land = false, style }: { level: CefrLevel; size?: number; collected?: boolean; land?: boolean; style?: StyleProp<ViewStyle> }) {
  const { colors, reducedMotion } = useTheme();
  const scale = useSharedValue(land && !reducedMotion ? 1.15 : 1);
  const opacity = useSharedValue(land && !reducedMotion ? 0 : 1);
  useEffect(() => {
    if (!land || reducedMotion) return;
    opacity.value = withTiming(1, { duration: 90 });
    scale.value = withSpring(1, motion.spring.pop);
  }, [land, reducedMotion, scale, opacity]);
  const anim = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ scale: scale.value }] }));
  const key = BADGE[level] ?? 'badge-a1';
  return (
    <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]} accessible={false} importantForAccessibility="no-hide-descendants">
      {!collected ? (
        <View style={{ position: 'absolute', width: size - 4, height: size - 4, borderRadius: size * 0.2, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.borderStrong, opacity: 0.6 }} />
      ) : null}
      <Animated.View style={anim}>
        <Image source={illustrations[key]} style={{ width: size * (collected ? 1 : 0.82), height: size * (collected ? 1 : 0.82), opacity: collected ? 1 : 0.42 }} resizeMode="contain" />
      </Animated.View>
    </View>
  );
}

/**
 * Streak as a small lantern ("your light is on"), never a flame. Unlit (no practice yet today) it rests dimmed.
 */
export function StreakLantern({ days, lit, size = 'md' }: { days: number; lit: boolean; size?: 'sm' | 'md' }) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const img = size === 'sm' ? 26 : 34;
  return (
    <View
      accessible
      accessibilityLabel={t('home.streakDays', { count: days })}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 4, paddingRight: 12, minHeight: size === 'sm' ? 32 : 40, borderRadius: radius.pill, backgroundColor: lit ? colors.highlightSoft : colors.surfaceAlt, alignSelf: 'flex-start' }}>
      <Image source={illustrations['spot-lantern']} style={{ width: img, height: img, opacity: lit ? 1 : 0.55 }} resizeMode="contain" />
      <Text variant={size === 'sm' ? 'caption' : 'bodyStrong'} weight="800" color={lit ? 'onHighlight' : 'textMuted'}>
        {t('home.streakDays', { count: days })}
      </Text>
    </View>
  );
}

/** Tomo walking with his satchel: the loading indicator. Static under Reduce Motion. */
export function TomoLoader({ size = 120, label }: { size?: number; label?: string }) {
  const { t } = useTranslation();
  const { reducedMotion, scheme, colors } = useTheme();
  const [frame, setFrame] = useState(1);
  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % walkFrames.length), 180);
    return () => clearInterval(id);
  }, [reducedMotion]);
  const dark = scheme === 'dark';
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={label ?? t('common.loading')} style={{ alignItems: 'center', justifyContent: 'center' }}>
      <View style={dark ? { width: size * 1.1, height: size * 1.1, borderRadius: size, backgroundColor: colors.illustrationPlate, alignItems: 'center', justifyContent: 'center' } : null}>
        {reducedMotion ? (
          <Illustration name="tomo-hero" width={size} plate="never" />
        ) : (
          <Image source={walkFrames[frame]} style={{ width: size, height: size }} resizeMode="contain" />
        )}
      </View>
    </View>
  );
}

/** Gentle wobble (2°) for a wrong answer: never a shake, flash or buzz. Returns an animated style and a trigger. */
export function useWobble() {
  const { reducedMotion } = useTheme();
  const r = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${r.value}deg` }] }));
  const wobble = () => {
    if (reducedMotion) return;
    r.value = withSequence(withTiming(-2, { duration: 90 }), withTiming(2, { duration: 120 }), withTiming(-1, { duration: 110 }), withTiming(0, { duration: 120 }));
  };
  return { style, wobble };
}
