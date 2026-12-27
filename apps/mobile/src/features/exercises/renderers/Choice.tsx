import { Image } from 'expo-image';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Card, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '../parts/AudioButton';
import { OptionButton, type OptionState } from '../parts/OptionButton';
import { imageUri } from '../parts/Prompt';
import type { ExerciseOf, RendererProps } from '../types';

export function ChoiceRenderer({ exercise, value, onChange, locked }: RendererProps<ExerciseOf<'choice'>>) {
  const { t } = useTranslation();
  const { radius } = useTheme();
  const d = exercise.data;
  const targetLocale = LANGUAGES[exercise.targetLanguage].locale;
  const instrLocale = LANGUAGES[exercise.instructionLanguage].locale;
  const selected = value?.kind === 'choice' ? value.selected : [];
  const hasImages = d.options.some((o) => !!o.image);

  const toggle = (i: number) => {
    if (locked) return;
    if (d.multiple) {
      const next = selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i];
      onChange(next.length ? { kind: 'choice', selected: next } : null);
    } else onChange({ kind: 'choice', selected: [i] });
  };

  const stateOf = (i: number): OptionState => {
    const isSel = selected.includes(i);
    if (!locked) return isSel ? 'selected' : 'idle';
    const isCorrect = d.correct.includes(i);
    if (isSel && isCorrect) return 'correct';
    if (isSel && !isCorrect) return 'wrong';
    if (isCorrect) return 'missed';
    return 'dimmed';
  };

  return (
    <View style={{ gap: 14 }}>
      {d.passage ? (
        <Card tone="sunken">
          <Text variant="body" lang={targetLocale} style={{ lineHeight: 26 }}>{d.passage}</Text>
        </Card>
      ) : null}
      {d.question ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text variant={d.questionIsTarget ? 'target' : 'subheading'} lang={d.questionIsTarget ? targetLocale : instrLocale} style={{ flex: 1 }}>{d.question}</Text>
          {d.questionIsTarget ? <AudioButton text={d.question.replace(/_{2,}/g, '…')} lang={exercise.targetLanguage} autoPlay /> : null}
        </View>
      ) : null}
      {d.multiple ? <Text variant="caption" color="textMuted">{t('exercise.selectAll')}</Text> : null}
      <View
        accessibilityRole={d.multiple ? undefined : 'radiogroup'}
        accessibilityLabel={t('exercise.options')}
        style={hasImages ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } : { gap: 10 }}>
        {d.options.map((o, i) => (
          <View key={`${i}-${o.text}`} style={hasImages ? { width: '47%', flexGrow: 1 } : null}>
            <OptionButton
              testID={`option-${i}`}
              label={o.text}
              state={stateOf(i)}
              onPress={() => toggle(i)}
              role={d.multiple ? 'checkbox' : 'radio'}
              lang={d.optionsAreTarget ? targetLocale : instrLocale}
              target={d.optionsAreTarget}
              index={hasImages ? undefined : i}
              disabled={locked}>
              {o.image ? (
                <View style={{ flex: 1, gap: 8, alignItems: 'center' }}>
                  <Image source={{ uri: imageUri(o.image) }} style={{ width: '100%', aspectRatio: 1, borderRadius: radius.sm }} contentFit="cover" accessible={false} />
                  {o.text ? <Text variant="bodyStrong" align="center" lang={d.optionsAreTarget ? targetLocale : instrLocale}>{o.text}</Text> : null}
                </View>
              ) : undefined}
            </OptionButton>
          </View>
        ))}
      </View>
    </View>
  );
}
