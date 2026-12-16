import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Chip, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';
import { seededShuffle } from '@/lib/shuffle';
import type { ExerciseOf, RendererProps } from '../types';

/** Select an item, then the category it belongs to. Tap an assigned item to move it back. */
export function CategorizeRenderer({ exercise, value, onChange, locked }: RendererProps<ExerciseOf<'categorize'>>) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const d = exercise.data;
  const all = useMemo(() => seededShuffle(d.categories.flatMap((c) => c.items), exercise.id), [d.categories, exercise.id]);
  const assignments: Record<string, number> = value?.kind === 'categorize' ? value.assignments : {};
  const [selected, setSelected] = useState<string | null>(null);
  const pool = all.filter((i) => assignments[i] === undefined);
  const truth = (item: string) => d.categories.findIndex((c) => c.items.includes(item));
  const emit = (next: Record<string, number>) => onChange(Object.keys(next).length ? { kind: 'categorize', assignments: next } : null);

  return (
    <View style={{ gap: 16 }}>
      <Text variant="caption" color="textMuted">{selected ? t('exercise.categorizePick', { item: selected }) : t('exercise.categorizeHelp')}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, minHeight: 44 }}>
        {pool.map((item) => (
          <Chip key={item} label={item} selected={selected === item} onPress={locked ? undefined : () => setSelected(selected === item ? null : item)} />
        ))}
        {pool.length === 0 && !locked ? <Text variant="callout" color="textSubtle">{t('exercise.allPlaced')}</Text> : null}
      </View>
      <View style={{ gap: 12 }}>
        {d.categories.map((c, ci) => {
          const items = all.filter((i) => assignments[i] === ci);
          return (
            <Pressable
              key={c.label}
              onPress={() => {
                if (locked || !selected) return;
                emit({ ...assignments, [selected]: ci });
                setSelected(null);
              }}
              accessibilityRole="button"
              accessibilityLabel={t('exercise.categoryWithItems', { label: c.label, count: items.length })}
              accessibilityHint={selected ? t('exercise.placeHere', { item: selected }) : undefined}
              style={(s) => [{ borderWidth: 2, borderStyle: 'dashed', borderColor: selected && !locked ? colors.primary : colors.border, borderRadius: radius.lg, padding: 12, gap: 10, minHeight: 84, backgroundColor: colors.surface }, focusRing(s as InteractionState, colors, radius.lg)]}>
              <Text variant="bodyStrong">{c.label}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {items.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    tone={locked ? (truth(item) === ci ? 'success' : 'danger') : 'primary'}
                    icon={locked ? (truth(item) === ci ? 'check' : 'close') : undefined}
                    onPress={locked ? undefined : () => {
                      const next = { ...assignments };
                      delete next[item];
                      emit(next);
                    }}
                    accessibilityLabel={locked ? item : t('exercise.removeTile', { text: item })}
                  />
                ))}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
