import { useRef } from 'react';
import { View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Card, Text, TextField } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { countWords } from '@/lib/text';
import { Checklist } from '../parts/Checklist';
import { insertAt, SpecialCharBar } from '../parts/SpecialCharBar';
import type { ExerciseOf, RendererProps } from '../types';

export function OpenRenderer({ exercise, value, onChange, locked }: RendererProps<ExerciseOf<'open'>>) {
  const { t } = useTranslation();
  const d = exercise.data;
  const text = value?.kind === 'open' ? value.text : '';
  const self = value?.kind === 'open' ? (value.selfAssessment ?? []) : [];
  const words = countWords(text);
  const sel = useRef<{ start: number; end: number } | null>(null);
  const ref = useRef<TextInputInstance>(null);
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const emit = (nextText: string, nextSelf = self) => onChange(nextText.trim() ? { kind: 'open', text: nextText, selfAssessment: nextSelf } : null);
  const range = d.minWords || d.maxWords ? t('writing.wordRange', { min: d.minWords ?? 1, max: d.maxWords ?? '∞' }) : null;
  const tooShort = d.minWords ? words < d.minWords : false;
  const tooLong = d.maxWords ? words > d.maxWords : false;

  return (
    <View style={{ gap: 14 }}>
      <Text variant="subheading" lang={LANGUAGES[exercise.instructionLanguage].locale}>{d.task}</Text>
      {d.sourceText ? <Card tone="sunken"><Text lang={locale}>{d.sourceText}</Text></Card> : null}
      <TextField
        ref={ref}
        label={t('writing.yourText')}
        multiline
        multilineHeight={180}
        value={text}
        editable={!locked}
        onChangeText={(v) => emit(v)}
        onSelectionChange={(e) => {
          sel.current = e.nativeEvent.selection;
        }}
        autoCorrect={false}
        spellCheck={false}
        {...({ lang: locale } as object)}
        placeholder={t('writing.placeholder')}
      />
      <Text variant="caption" color={tooShort || tooLong ? 'warning' : 'textMuted'} accessibilityLiveRegion="polite">
        {t('writing.wordCount', { count: words })}{range ? ` · ${range}` : ''}
      </Text>
      {!locked ? <SpecialCharBar lang={exercise.targetLanguage} onInsert={(ch) => { const r = insertAt(text, sel.current, ch); sel.current = { start: r.cursor, end: r.cursor }; emit(r.value); ref.current?.focus(); }} /> : null}
      {d.checklist.length ? (
        <View style={{ gap: 6 }}>
          <Text variant="bodyStrong">{t('writing.checklistTitle')}</Text>
          <Checklist
            label={t('writing.checklistTitle')}
            items={d.checklist}
            checked={self}
            disabled={locked}
            onToggle={(i) => emit(text, self.includes(i) ? self.filter((x) => x !== i) : [...self, i])}
          />
        </View>
      ) : null}
    </View>
  );
}
