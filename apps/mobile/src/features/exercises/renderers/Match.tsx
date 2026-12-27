import * as Haptics from 'expo-haptics';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { seededShuffle } from '@/lib/shuffle';
import { useSettings } from '@/stores/preferences';
import { OptionButton, type OptionState } from '../parts/OptionButton';
import type { ExerciseOf, RendererProps } from '../types';

type Side = 'l' | 'r';

/**
 * Two tap columns. Tap a card on either side, then its partner: a right pair pops and settles (faded, locked),
 * a wrong pair shakes and you simply try again. The answer sent for grading is each left card's FIRST attempt,
 * so the score stays honest even though every pair ends up matched. When all pairs are found it checks itself.
 */
export function MatchRenderer({ exercise, value, onChange, onSubmit, locked }: RendererProps<ExerciseOf<'match'>>) {
  const { t } = useTranslation();
  const settings = useSettings();
  const d = exercise.data;
  const n = d.pairs.length;
  const rightOrder = useMemo(() => seededShuffle(d.pairs.map((_, i) => i), exercise.id), [d.pairs, exercise.id]);
  const [pending, setPending] = useState<{ side: Side; i: number } | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const firstTry = useRef(new Map<number, number>());
  const [shake, setShake] = useState<{ l: number; r: number; n: number } | null>(null);
  const tLocale = LANGUAGES[exercise.targetLanguage].locale;
  const iLocale = LANGUAGES[exercise.instructionLanguage].locale;

  // After "Check" (or when re-shown locked) read the first attempts back from the response.
  const lockedPairs = locked && value?.kind === 'match' ? value.pairs : null;
  const lockedFirst = (l: number) => lockedPairs?.find((p) => p[0] === l)?.[1];

  const tryPair = (l: number, r: number) => {
    if (!firstTry.current.has(l)) firstTry.current.set(l, r);
    setPending(null);
    if (l === r) {
      const next = [...matched, l];
      setMatched(next);
      if (next.length === n) {
        const response = { kind: 'match' as const, pairs: d.pairs.map((_, i) => [i, firstTry.current.get(i) ?? i] as [number, number]) };
        onChange(response);
        setTimeout(() => onSubmit(response), 420);
      }
    } else {
      setShake((s) => ({ l, r, n: (s?.n ?? 0) + 1 }));
      AccessibilityInfo.announceForAccessibility?.(t('exercise.matchTryAgain'));
      if (Platform.OS !== 'web' && settings.soundEffects) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  };

  const press = (side: Side, i: number) => {
    if (locked || matched.includes(i)) return;
    if (!pending || pending.side === side) {
      setPending(pending?.side === side && pending.i === i ? null : { side, i });
      return;
    }
    if (side === 'r') tryPair(pending.i, i);
    else tryPair(i, pending.i);
  };

  const stateOf = (side: Side, i: number): OptionState => {
    if (lockedPairs) return lockedFirst(i) === i ? 'correct' : 'missed';
    if (matched.includes(i)) return 'correct';
    if (shake && (side === 'l' ? shake.l === i : shake.r === i)) return 'wrong';
    return pending?.side === side && pending.i === i ? 'selected' : 'idle';
  };

  // the rust "wrong" tint is only a flash: clear it after the shake
  useEffect(() => {
    if (!shake) return;
    const id = setTimeout(() => setShake(null), 650);
    return () => clearTimeout(id);
  }, [shake]);

  const help = pending ? t('exercise.matchPickRight', { item: pending.side === 'l' ? d.pairs[pending.i].left : d.pairs[pending.i].right }) : t('exercise.matchHelp');

  return (
    <View style={{ gap: 10 }}>
      <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">{help}</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1, gap: 10 }}>
          {d.pairs.map((p, l) => (
            <MatchTile key={`l${l}`} done={matched.includes(l) && !locked} shakeKey={shake?.l === l ? shake.n : 0}>
              <OptionButton
                testID={`match-left-${l}`}
                role="button"
                label={p.left}
                lang={d.leftIsTarget ? tLocale : iLocale}
                state={stateOf('l', l)}
                onPress={() => press('l', l)}
                disabled={locked || matched.includes(l)}>
                <Text style={{ flex: 1 }} lang={d.leftIsTarget ? tLocale : iLocale}>{p.left}</Text>
              </OptionButton>
            </MatchTile>
          ))}
        </View>
        <View style={{ flex: 1, gap: 10 }}>
          {rightOrder.map((r) => (
            <MatchTile key={`r${r}`} done={matched.includes(r) && !locked} shakeKey={shake?.r === r ? shake.n : 0}>
              <OptionButton
                testID={`match-right-${r}`}
                role="button"
                label={d.pairs[r].right}
                lang={d.rightIsTarget ? tLocale : iLocale}
                state={stateOf('r', r)}
                onPress={() => press('r', r)}
                disabled={locked || matched.includes(r)}>
                <Text style={{ flex: 1 }} lang={d.rightIsTarget ? tLocale : iLocale}>{d.pairs[r].right}</Text>
              </OptionButton>
            </MatchTile>
          ))}
        </View>
      </View>
    </View>
  );
}

/** Pop + settle when a pair is found, a short horizontal shake on a wrong try. Reduced motion: no movement. */
function MatchTile({ done, shakeKey, children }: { done: boolean; shakeKey: number; children: ReactNode }) {
  const { reducedMotion } = useTheme();
  const x = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  useEffect(() => {
    if (!shakeKey || reducedMotion) return;
    x.value = withSequence(withTiming(-9, { duration: 55 }), withTiming(9, { duration: 70 }), withTiming(-6, { duration: 70 }), withTiming(4, { duration: 60 }), withTiming(0, { duration: 55 }));
  }, [shakeKey, reducedMotion, x]);
  useEffect(() => {
    if (!done) {
      opacity.value = 1;
      return;
    }
    if (!reducedMotion) scale.value = withSequence(withSpring(1.07, { damping: 6, stiffness: 400 }), withSpring(1, { damping: 12 }));
    opacity.value = withTiming(0.55, { duration: reducedMotion ? 0 : 420 });
  }, [done, reducedMotion, scale, opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ translateX: x.value }, { scale: scale.value }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}
