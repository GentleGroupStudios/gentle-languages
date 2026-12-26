import { useRef } from 'react';
import { View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Text, TextField } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { languageNameIn } from '@/lib/languageNames';
import { AudioButton } from '../parts/AudioButton';
import { insertAt, SpecialCharBar } from '../parts/SpecialCharBar';
import type { ExerciseOf, RendererProps } from '../types';

export function InputRenderer({ exercise, value, onChange, onSubmit, locked }: RendererProps<ExerciseOf<'input'>>) {
  const { t, i18n } = useTranslation();
  const d = exercise.data;
  const text = value?.kind === 'input' ? value.value : '';
  const sel = useRef<{ start: number; end: number } | null>(null);
  const inputRef = useRef<TextInputInstance>(null);

  const answerLocale = LANGUAGES[d.answerLang].locale;
  const set = (v: string) => onChange(v.trim() ? { kind: 'input', value: v } : null);

  return (
    <View style={{ gap: 14 }}>
      {d.question ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text variant={d.questionIsTarget ? 'target' : 'subheading'} lang={LANGUAGES[d.questionIsTarget ? exercise.targetLanguage : exercise.instructionLanguage].locale} style={{ flex: 1 }}>
            {d.question}
          </Text>
          {d.questionIsTarget ? <AudioButton text={d.question} lang={exercise.targetLanguage} /> : null}
        </View>
      ) : null}
      <TextField
        ref={inputRef}
        testID="input-answer"
        label={t('exercise.yourAnswer')}
        hideLabel
        placeholder={t('exercise.typeAnswer', { language: languageNameIn(d.answerLang, i18n.language) })}
        value={text}
        onChangeText={set}
        editable={!locked}
        large
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        autoComplete="off"
        {...({ lang: answerLocale } as object)}
        returnKeyType="done"


        onSelectionChange={(e) => {
          sel.current = e.nativeEvent.selection;
        }}
        onSubmitEditing={() => (text.trim() && !locked ? onSubmit({ kind: 'input', value: text }) : undefined)}
        blurOnSubmit={false}
      />
      {!locked ? (
        <SpecialCharBar
          lang={d.answerLang}
          onInsert={(ch) => {
            const r = insertAt(text, sel.current, ch);
            sel.current = { start: r.cursor, end: r.cursor };
            set(r.value);
            inputRef.current?.focus();
          }}
        />
      ) : null}
    </View>
  );
}
