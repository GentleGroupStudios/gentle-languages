import { useRef, useState } from 'react';
import { Pressable, TextInput, View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Chip, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { fonts } from '@/design/tokens';
import { AudioButton } from '../parts/AudioButton';
import { insertAt, SpecialCharBar } from '../parts/SpecialCharBar';
import type { ExerciseOf, RendererProps } from '../types';

export function ClozeRenderer({ exercise, value, onChange, onSubmit, locked, evaluation }: RendererProps<ExerciseOf<'cloze'>>) {
  const { t } = useTranslation();
  const { colors, radius, fontScale } = useTheme();
  const d = exercise.data;
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const parts = d.text.split('___');
  const values = value?.kind === 'cloze' ? value.values : d.blanks.map(() => '');
  const [active, setActive] = useState(0);
  const sels = useRef<({ start: number; end: number } | null)[]>([]);
  const refs = useRef<(TextInputInstance | null)[]>([]);

  const setValue = (i: number, v: string) => {
    const next = d.blanks.map((_, j) => (j === i ? v : (values[j] ?? '')));
    onChange(next.every((x) => x.trim()) ? { kind: 'cloze', values: next } : next.some((x) => x.trim()) ? { kind: 'cloze', values: next } : null);
  };
  const complete = values.length === d.blanks.length && values.every((x) => x?.trim());
  const blankOk = (i: number) => evaluation?.details?.find((x) => x.index === i)?.correct;

  const renderBlank = (i: number) => {
    const b = d.blanks[i];
    if (!b) return null;
    const ok = locked ? blankOk(i) : undefined;
    const border = locked ? (ok ? colors.success : colors.danger) : active === i ? colors.primary : colors.borderStrong;
    const width = Math.max(72, Math.min(220, (Math.max(...b.answers.map((a) => a.length), (values[i] ?? '').length, 4) + 2) * 11 * fontScale));
    if (b.options) {
      return (
        <Pressable
          key={`b${i}`}
          onPress={() => !locked && setActive(i)}
          accessibilityRole="button"
          accessibilityLabel={t('exercise.blankN', { n: i + 1 }) + (values[i] ? `: ${values[i]}` : '')}
          accessibilityState={{ selected: active === i }}
          style={(s) => [{ minWidth: width, minHeight: 40, borderBottomWidth: 2.5, borderColor: border, marginHorizontal: 4, paddingHorizontal: 6, justifyContent: 'center', backgroundColor: active === i && !locked ? colors.primarySoft : 'transparent', borderTopLeftRadius: radius.sm, borderTopRightRadius: radius.sm }, focusRing(s as InteractionState, colors, radius.sm)]}>
          <Text variant="target" lang={locale} align="center" color={values[i] ? 'text' : 'textSubtle'}>{values[i] || '   '}</Text>
        </Pressable>
      );
    }
    return (
      <TextInput
        key={`b${i}`}
        ref={(r) => {
          refs.current[i] = r;
        }}
        testID={`blank-${i}`}
        value={values[i] ?? ''}
        onChangeText={(v) => setValue(i, v)}
        onFocus={() => setActive(i)}
        onSelectionChange={(e) => {
          sels.current[i] = e.nativeEvent.selection;
        }}
        editable={!locked}
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        accessibilityLabel={t('exercise.blankN', { n: i + 1 })}
        returnKeyType={i < d.blanks.length - 1 ? 'next' : 'done'}
        onSubmitEditing={() => {
          if (i < d.blanks.length - 1) refs.current[i + 1]?.focus();
          else if (complete && !locked) onSubmit({ kind: 'cloze', values });
        }}
        blurOnSubmit={false}
        maxFontSizeMultiplier={2}
        {...({ lang: locale } as object)}
        style={[{ width, minHeight: 40, borderBottomWidth: 2.5, borderColor: border, marginHorizontal: 4, paddingHorizontal: 6, fontFamily: fonts.serif, fontSize: 20 * fontScale, color: colors.text, textAlign: 'center', outlineStyle: 'none' } as object]}
      />
    );
  };

  const activeBlank = d.blanks[active];
  return (
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', rowGap: 10 }}>
        {parts.map((p, i) => (
          <View key={i} style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {p ? p.split(/(\s+)/).filter(Boolean).map((w, k) => (
              <Text key={k} variant="target" lang={locale}>{w}</Text>
            )) : null}
            {i < parts.length - 1 ? renderBlank(i) : null}
          </View>
        ))}
      </View>
      {d.translation ? <Text variant="callout" color="textMuted" lang={LANGUAGES[exercise.instructionLanguage].locale}>{d.translation}</Text> : null}
      {locked && evaluation?.correctAnswer ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AudioButton text={evaluation.correctAnswer} lang={exercise.targetLanguage} />
        </View>
      ) : null}
      {!locked && activeBlank?.options ? (
        <View accessibilityRole="radiogroup" accessibilityLabel={t('exercise.optionsForBlank', { n: active + 1 })} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {activeBlank.options.map((o) => (
            <Chip
              key={o}
              label={o}
              role="radio"
              selected={values[active] === o}
              onPress={() => {
                setValue(active, o);
                const nextEmpty = d.blanks.findIndex((_, j) => j !== active && !(values[j] ?? '').trim());
                if (nextEmpty >= 0) setActive(nextEmpty);
              }}
            />
          ))}
        </View>
      ) : null}
      {!locked && activeBlank && !activeBlank.options ? (
        <SpecialCharBar
          lang={exercise.targetLanguage}
          onInsert={(ch) => {
            const r = insertAt(values[active] ?? '', sels.current[active] ?? null, ch);
            sels.current[active] = { start: r.cursor, end: r.cursor };
            setValue(active, r.value);
            refs.current[active]?.focus();
          }}
        />
      ) : null}
    </View>
  );
}
