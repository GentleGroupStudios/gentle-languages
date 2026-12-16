import { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { seededShuffle } from '@/lib/shuffle';
import type { ExerciseOf, RendererProps } from '../types';

interface Tile { id: number; text: string }

/** Tap tiles to build the answer; tap a placed tile to put it back. */
export function OrderRenderer({ exercise, value, onChange, locked, evaluation }: RendererProps<ExerciseOf<'order'>>) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const d = exercise.data;
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const sentence = d.unit === 'sentence';
  const tiles = useMemo<Tile[]>(() => seededShuffle([...d.items, ...d.distractors].map((text, id) => ({ id, text })), exercise.id), [d.items, d.distractors, exercise.id]);
  // the response stores strings; keep the tile ids to disambiguate duplicates
  const placedIds = useMemo(() => {
    const seq = value?.kind === 'order' ? value.sequence : [];
    const used = new Set<number>();
    return seq.map((s) => {
      const tile = tiles.find((tl) => tl.text === s && !used.has(tl.id));
      if (tile) used.add(tile.id);
      return tile?.id ?? -1;
    }).filter((x) => x >= 0);
  }, [value, tiles]);
  const placed = placedIds.map((id) => tiles.find((x) => x.id === id)!);
  const pool = tiles.filter((x) => !placedIds.includes(x.id));
  const emit = (ids: number[]) => onChange(ids.length ? { kind: 'order', sequence: ids.map((id) => tiles.find((x) => x.id === id)!.text) } : null);
  const correct = locked ? evaluation?.verdict === 'correct' : undefined;

  const TileView = ({ tile, onPress, placedTile }: { tile: Tile; onPress: () => void; placedTile: boolean }) => (
    <Pressable
      onPress={locked ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={placedTile ? t('exercise.removeTile', { text: tile.text }) : t('exercise.addTile', { text: tile.text })}
      accessibilityState={{ disabled: locked }}
      style={(s) => [
        {
          minHeight: 46, paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.md, borderWidth: 1.5, justifyContent: 'center',
          borderColor: placedTile && locked ? (correct ? colors.success : colors.danger) : colors.borderStrong,
          backgroundColor: placedTile ? colors.surface : colors.surfaceAlt,
          borderBottomWidth: 3.5,
        },
        sentence ? { alignSelf: 'stretch' } : null,
        (s as InteractionState).pressed ? { transform: [{ translateY: 1 }] } : null,
        focusRing(s as InteractionState, colors, radius.md),
      ]}>
      <Text variant={sentence ? 'body' : 'subheading'} lang={locale} style={sentence ? null : { fontSize: 18 }}>{tile.text}</Text>
    </Pressable>
  );

  return (
    <View style={{ gap: 18 }}>
      {d.question ? <Text variant="subheading" lang={LANGUAGES[exercise.instructionLanguage].locale}>{d.question}</Text> : null}
      <View
        accessibilityLabel={t('exercise.answerLine')}
        style={{ minHeight: sentence ? 120 : 64, borderBottomWidth: sentence ? 0 : 2, borderColor: colors.border, flexDirection: sentence ? 'column' : 'row', flexWrap: 'wrap', gap: 8, paddingBottom: 10, borderStyle: 'dashed', ...(sentence ? { borderWidth: 2, borderRadius: radius.md, padding: 10 } : {}) }}>
        {placed.length === 0 ? <Text color="textSubtle" variant="callout">{t('exercise.tapTiles')}</Text> : null}
        {placed.map((tile) => (
          <TileView key={tile.id} tile={tile} placedTile onPress={() => emit(placedIds.filter((id) => id !== tile.id))} />
        ))}
      </View>
      <View style={{ flexDirection: sentence ? 'column' : 'row', flexWrap: 'wrap', gap: 8 }}>
        {pool.map((tile) => (
          <TileView key={tile.id} tile={tile} placedTile={false} onPress={() => emit([...placedIds, tile.id])} />
        ))}
      </View>
    </View>
  );
}
