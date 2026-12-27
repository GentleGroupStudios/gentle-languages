import type { ExerciseDto } from '@gentle/shared';
import { createContext, useContext, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import { create } from 'zustand';

import { Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { usePaperEdge } from '@/components/brand/Paper';
import { useTheme } from '@/design/theme';
import { seededShuffle } from '@/lib/shuffle';
import type { ExerciseOf } from '../types';

/**
 * Word-bank mode for "translate into the target language" input items: the sentence is built from word tiles
 * (the answer's words plus a few words borrowed from the other items of the same lesson), with a toggle back
 * to the keyboard. Only offered when the player provides a pool (lessons and practice, never tests).
 */
export const WordPoolContext = createContext<string[] | null>(null);

/** Session-wide choice between tiles and keyboard (not persisted: tiles are the default each launch). */
export const useWordBankPref = create<{ keyboard: boolean; setKeyboard: (v: boolean) => void }>()((set) => ({
  keyboard: false,
  setKeyboard: (keyboard) => set({ keyboard }),
}));

const MIN_WORDS = 3;
const MAX_WORDS = 12;
const tokens = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const bare = (w: string) => w.toLocaleLowerCase().replace(/[.,!?;:¡¿"„“”«»()]/g, '');

/** Is this input item a sentence to build in the target language? */
export function wordBankEligible(ex: ExerciseDto): ex is ExerciseOf<'input'> {
  if (ex.archetype !== 'input') return false;
  const d = ex.data;
  const n = tokens(d.answers[0] ?? '').length;
  return !d.questionIsTarget && d.answerLang === ex.targetLanguage && n >= MIN_WORDS && n <= MAX_WORDS;
}

/** Target-language words of the whole lesson, used as distractor tiles. */
export function buildWordPool(exercises: ExerciseDto[]): string[] {
  const out = new Set<string>();
  for (const ex of exercises) {
    if (ex.archetype === 'input' && ex.data.answerLang === ex.targetLanguage) tokens(ex.data.answers[0] ?? '').forEach((w) => out.add(w));
    if (ex.archetype === 'order' && ex.data.unit === 'word') [...ex.data.items, ...ex.data.distractors].forEach((w) => out.add(w));
  }
  return [...out];
}

interface Tile { id: number; text: string }

export function useWordTiles(ex: ExerciseOf<'input'>, pool: string[]): Tile[] {
  return useMemo(() => {
    const answer = tokens(ex.data.answers[0] ?? '');
    const taken = new Set(ex.data.answers.flatMap((a) => tokens(a).map(bare)));
    const extra = Math.min(4, Math.max(2, Math.ceil(answer.length / 2)));
    const distractors = seededShuffle(pool.filter((w) => !taken.has(bare(w))), `${ex.id}:d`)
      .filter((w, i, a) => a.findIndex((x) => bare(x) === bare(w)) === i)
      .slice(0, extra);
    return seededShuffle([...answer, ...distractors].map((text, id) => ({ id, text })), ex.id);
  }, [ex, pool]);
}

export function useWordPool() {
  return useContext(WordPoolContext);
}

interface BankProps {
  tiles: Tile[];
  placed: number[];
  onChange: (placed: number[]) => void;
  locked: boolean;
  correct?: boolean;
  locale: string;
}

/** The answer line plus the tile tray. Tap a tray tile to add it, a placed tile to send it back. */
export function WordBank({ tiles, placed, onChange, locked, correct, locale }: BankProps) {
  const { t } = useTranslation();
  const { colors, radius, reducedMotion } = useTheme();
  const edge = usePaperEdge();
  const byId = (id: number) => tiles.find((x) => x.id === id)!;
  const layout = reducedMotion ? undefined : LinearTransition.springify().damping(16);

  const tile = (tl: Tile, isPlaced: boolean) => (
    <Animated.View key={`${isPlaced ? 'p' : 't'}${tl.id}`} layout={layout} entering={reducedMotion ? undefined : FadeIn.duration(140)} exiting={reducedMotion ? undefined : FadeOut.duration(90)}>
      <Pressable
        testID={`wordbank-${isPlaced ? 'placed' : 'tile'}-${tl.id}`}
        onPress={locked ? undefined : () => onChange(isPlaced ? placed.filter((id) => id !== tl.id) : [...placed, tl.id])}
        accessibilityRole="button"
        accessibilityLabel={isPlaced ? t('exercise.removeTile', { text: tl.text }) : t('exercise.addTile', { text: tl.text })}
        accessibilityState={{ disabled: locked }}
        style={(s) => [
          {
            minHeight: 46, paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.md, borderWidth: 1.5, justifyContent: 'center',
            borderColor: isPlaced && locked ? (correct ? colors.success : colors.accent) : colors.borderStrong,
            backgroundColor: colors.surface,
            borderBottomWidth: (s as InteractionState).pressed ? 1.5 : 4,
            borderBottomColor: isPlaced && locked ? (correct ? colors.success : colors.accent) : edge,
            marginTop: (s as InteractionState).pressed ? 2.5 : 0,
          },
          focusRing(s as InteractionState, colors, radius.md),
        ]}>
        <Text variant="subheading" lang={locale} style={{ fontSize: 18 }}>{tl.text}</Text>
      </Pressable>
    </Animated.View>
  );

  return (
    <View style={{ gap: 18 }}>
      <View accessibilityLabel={t('exercise.answerLine')} style={{ minHeight: 112, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start', gap: 8, paddingVertical: 8 }}>
        {/* ruled lines, like writing on a postcard */}
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 54, borderBottomWidth: 1.5, borderColor: colors.border }} />
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 108, borderBottomWidth: 1.5, borderColor: colors.border }} />
        {placed.length === 0 ? <Text color="textSubtle" variant="callout" style={{ paddingTop: 12 }}>{t('exercise.tapTiles')}</Text> : null}
        {placed.map((id) => tile(byId(id), true))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        {tiles.map((tl) =>
          placed.includes(tl.id) ? (
            // keep the slot so the tray does not jump around
            <View key={`slot${tl.id}`} style={{ minHeight: 46, paddingHorizontal: 14, borderRadius: radius.md, backgroundColor: colors.surfaceSunken, justifyContent: 'center' }}>
              <Text variant="subheading" style={{ fontSize: 18, opacity: 0 }}>{tl.text}</Text>
            </View>
          ) : (
            tile(tl, false)
          ),
        )}
      </View>
    </View>
  );
}
