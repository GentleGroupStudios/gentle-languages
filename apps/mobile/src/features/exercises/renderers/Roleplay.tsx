import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Card, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '../parts/AudioButton';
import { OptionButton, type OptionState } from '../parts/OptionButton';
import type { ExerciseOf, RendererProps } from '../types';

/** Scripted dialogue: partner lines appear in sequence; at each learner turn pick the fitting reply. */
export function RoleplayRenderer({ exercise, value, onChange, locked }: RendererProps<ExerciseOf<'roleplay'>>) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const d = exercise.data;
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const choices = value?.kind === 'roleplay' ? value.choices : [];

  // reveal turns up to (and including) the first unanswered learner choice
  const visible: { idx: number; choiceIdx: number | null }[] = [];
  let ci = 0;
  for (let i = 0; i < d.turns.length; i++) {
    const turn = d.turns[i];
    if (turn.learner && turn.options) {
      visible.push({ idx: i, choiceIdx: ci });
      if (choices[ci] === undefined && !locked) break;
      ci++;
    } else visible.push({ idx: i, choiceIdx: null });
  }
  const pick = (choiceIdx: number, opt: number) => {
    const next = [...choices.slice(0, choiceIdx), opt];
    onChange({ kind: 'roleplay', choices: next });
  };

  return (
    <View style={{ gap: 12 }}>
      <Card tone="sunken"><Text variant="callout" lang={LANGUAGES[exercise.instructionLanguage].locale}>{d.setup}</Text></Card>
      {visible.map(({ idx, choiceIdx }) => {
        const turn = d.turns[idx];
        if (choiceIdx !== null && turn.options) {
          const chosen = choices[choiceIdx];
          if (chosen !== undefined) {
            const ok = chosen === turn.correct;
            return (
              <View key={idx} style={{ alignSelf: 'flex-end', maxWidth: '85%', gap: 4 }}>
                <View style={{ backgroundColor: locked ? (ok ? colors.successSoft : colors.dangerSoft) : colors.primarySoft, borderRadius: radius.lg, borderBottomRightRadius: 4, padding: 12 }}>
                  <Text lang={locale}>{turn.options[chosen]}</Text>
                </View>
                {locked && !ok && turn.correct !== null ? <Text variant="caption" color="success" lang={locale}>{t('exercise.better')}: {turn.options[turn.correct]}</Text> : null}
              </View>
            );
          }
          return (
            <View key={idx} accessibilityRole="radiogroup" accessibilityLabel={t('roleplay.yourReply')} style={{ gap: 8 }}>
              <Text variant="caption" color="textMuted">{t('roleplay.yourReply')}</Text>
              {turn.options.map((o, oi) => {
                const st: OptionState = chosen === oi ? 'selected' : 'idle';
                return <OptionButton key={oi} label={o} state={st} lang={locale} target onPress={() => pick(choiceIdx, oi)} disabled={locked} />;
              })}
            </View>
          );
        }
        return (
          <View key={idx} style={{ alignSelf: turn.learner ? 'flex-end' : 'flex-start', maxWidth: '85%', gap: 2 }}>
            <Text variant="caption" color="textMuted">{turn.speaker}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: turn.learner ? colors.primarySoft : colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 12 }}>
              <View style={{ flexShrink: 1 }}>
                <Text lang={locale}>{turn.t}</Text>
                {turn.translation && locked ? <Text variant="caption" color="textMuted">{turn.translation}</Text> : null}
              </View>
              {!turn.learner ? <AudioButton text={turn.t} lang={exercise.targetLanguage} /> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
