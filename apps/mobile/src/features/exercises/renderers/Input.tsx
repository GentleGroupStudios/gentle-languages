import { useRef, useState } from 'react';
import { View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Text, TextField } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { languageNameIn } from '@/lib/languageNames';
import { AudioButton } from '../parts/AudioButton';
import { insertAt, SpecialCharBar } from '../parts/SpecialCharBar';
import { useWordBankPref, useWordPool, useWordTiles, WordBank, wordBankEligible } from '../parts/WordBank';
import type { ExerciseOf, RendererProps } from '../types';

export function InputRenderer({ exercise, value, onChange, onSubmit, locked, evaluation }: RendererProps<ExerciseOf<'input'>>) {
  const { t, i18n } = useTranslation();
  const d = exercise.data;
  const text = value?.kind === 'input' ? value.value : '';
  const sel = useRef<{ start: number; end: number } | null>(null);
  const inputRef = useRef<TextInputInstance>(null);

  const answerLocale = LANGUAGES[d.answerLang].locale;
  const set = (v: string) => onChange(v.trim() ? { kind: 'input', value: v } : null);

  // word-bank mode (lessons only): build the sentence from tiles, or switch to the keyboard
  const pool = useWordPool();
  const bankable = !!pool && wordBankEligible(exercise);
  const keyboard = useWordBankPref((p) => p.keyboard);
  const setKeyboard = useWordBankPref((p) => p.setKeyboard);
  const tiles = useWordTiles(exercise, pool ?? []);
  const [placed, setPlaced] = useState<number[]>([]);
  const useTiles = bankable && !keyboard;
  const placeTiles = (ids: number[]) => {
    setPlaced(ids);
    set(ids.map((id) => tiles.find((x) => x.id === id)!.text).join(' '));
  };
  const toggle = bankable && !locked ? (
    <Button
      variant="ghost"
      size="sm"
      icon={useTiles ? 'edit' : 'grid'}
      label={useTiles ? t('exercise.useKeyboard') : t('exercise.useTiles')}
      onPress={() => {
        setKeyboard(useTiles);
        if (!useTiles) placeTiles([]);
      }}
      testID="input-mode-toggle"
      style={{ alignSelf: 'center' }}
    />
  ) : null;

  return (
    <View style={{ gap: 14 }}>
      {d.question ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text variant={d.questionIsTarget ? 'target' : 'subheading'} lang={LANGUAGES[d.questionIsTarget ? exercise.targetLanguage : exercise.instructionLanguage].locale} style={{ flex: 1 }}>
            {d.question}
          </Text>
          {d.questionIsTarget ? <AudioButton text={d.question} lang={exercise.targetLanguage} autoPlay /> : null}
        </View>
      ) : null}
      {useTiles ? (
        <>
          <WordBank tiles={tiles} placed={placed} onChange={placeTiles} locked={locked} correct={evaluation ? evaluation.verdict === 'correct' || evaluation.verdict === 'almost' : undefined} locale={answerLocale} />
          {toggle}
        </>
      ) : (
      <>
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
      {toggle}
      </>
      )}
    </View>
  );
}
