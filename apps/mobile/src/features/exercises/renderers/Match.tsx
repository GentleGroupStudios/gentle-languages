import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { seededShuffle } from '@/lib/shuffle';
import { OptionButton } from '../parts/OptionButton';
import type { ExerciseOf, RendererProps } from '../types';

/** Tap an item on the left, then its partner on the right. Pairs are colour-coded and numbered. */
export function MatchRenderer({ exercise, value, onChange, locked }: RendererProps<ExerciseOf<'match'>>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const d = exercise.data;
  const rightOrder = useMemo(() => seededShuffle(d.pairs.map((_, i) => i), exercise.id), [d.pairs, exercise.id]);
  const pairs: [number, number][] = value?.kind === 'match' ? value.pairs : [];
  const [pendingLeft, setPendingLeft] = useState<number | null>(null);
  const tLocale = LANGUAGES[exercise.targetLanguage].locale;
  const iLocale = LANGUAGES[exercise.instructionLanguage].locale;
  const leftOf = (r: number) => pairs.find((p) => p[1] === r)?.[0];
  const rightOf = (l: number) => pairs.find((p) => p[0] === l)?.[1];
  const emit = (next: [number, number][]) => onChange(next.length ? { kind: 'match', pairs: next } : null);
  const pairNo = (l: number) => pairs.findIndex((p) => p[0] === l) + 1;

  const pressLeft = (l: number) => {
    if (locked) return;
    if (rightOf(l) !== undefined) {
      emit(pairs.filter((p) => p[0] !== l));
      setPendingLeft(l);
      return;
    }
    setPendingLeft(pendingLeft === l ? null : l);
  };
  const pressRight = (r: number) => {
    if (locked) return;
    const existing = leftOf(r);
    if (existing !== undefined) {
      emit(pairs.filter((p) => p[1] !== r));
      return;
    }
    if (pendingLeft === null) return;
    emit([...pairs.filter((p) => p[0] !== pendingLeft), [pendingLeft, r]]);
    setPendingLeft(null);
  };

  const state = (paired: boolean, ok: boolean | undefined, pending: boolean) => {
    if (locked) return ok ? 'correct' : 'wrong';
    if (pending) return 'selected';
    return paired ? 'selected' : 'idle';
  };

  return (
    <View style={{ gap: 10 }}>
      <Text variant="caption" color="textMuted">{pendingLeft !== null ? t('exercise.matchPickRight', { item: d.pairs[pendingLeft].left }) : t('exercise.matchHelp')}</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1, gap: 10 }}>
          {d.pairs.map((p, l) => {
            const r = rightOf(l);
            return (
              <OptionButton
                key={`l${l}`}
                testID={`match-left-${l}`}
                role="button"
                label={p.left}
                accessibilityLabel={r !== undefined ? t('exercise.pairedWith', { a: p.left, b: d.pairs[r].right }) : p.left}
                lang={d.leftIsTarget ? tLocale : iLocale}
                state={state(r !== undefined, r === l, pendingLeft === l) as never}
                onPress={() => pressLeft(l)}
                disabled={locked}>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  {r !== undefined && !locked ? <PairDot n={pairNo(l)} color={colors.chart[(pairNo(l) - 1) % 7]} /> : null}
                  <Text style={{ flex: 1 }} lang={d.leftIsTarget ? tLocale : iLocale}>{p.left}</Text>
                </View>
              </OptionButton>
            );
          })}
        </View>
        <View style={{ flex: 1, gap: 10 }}>
          {rightOrder.map((r) => {
            const l = leftOf(r);
            return (
              <OptionButton
                key={`r${r}`}
                testID={`match-right-${r}`}
                role="button"
                label={d.pairs[r].right}
                lang={d.rightIsTarget ? tLocale : iLocale}
                state={state(l !== undefined, l === r, false) as never}
                onPress={() => pressRight(r)}
                disabled={locked}>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  {l !== undefined && !locked ? <PairDot n={pairNo(l)} color={colors.chart[(pairNo(l) - 1) % 7]} /> : null}
                  <Text style={{ flex: 1 }} lang={d.rightIsTarget ? tLocale : iLocale}>{d.pairs[r].right}</Text>
                </View>
              </OptionButton>
            );
          })}
        </View>
      </View>
    </View>
  );
}

/** Relative luminance of a #RRGGBB colour (WCAG), to pick readable ink on a pair colour. */
function luminance(hex: string) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}

function PairDot({ n, color }: { n: number; color: string }) {
  const { tones, colors } = useTheme();
  // light pair colours (mustard, sage) take dark ink, the deep ones white
  const ink = /^#[0-9a-f]{6}$/i.test(color) && luminance(color) > 0.25 ? colors.onHighlight : tones.onFilled;
  return (
    <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <Text variant="code" color={ink} style={{ fontSize: 12 }}>{n}</Text>
    </View>
  );
}
