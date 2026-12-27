import type { EvaluationResult, ExerciseDto, WritingFeedbackDto } from '@gentle/shared';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { api } from '@/api';
import { useActiveCourse, useAiStatus } from '@/api/hooks';
import { Illustration, useWobble, type IllustrationName } from '@/components/brand';
import { Button, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline/connectivity';
import { AudioButton } from './parts/AudioButton';
import { WritingFeedbackView } from './parts/WritingFeedback';

interface Props {
  exercise: ExerciseDto;
  evaluation: EvaluationResult;
  responseText?: string | null;
  onContinue: () => void;
  continueLabel: string;
}

/** Tomo's reaction per verdict: delighted, thoughtful, or calmly reading the right answer with you. */
const TOMO: Record<EvaluationResult['verdict'], IllustrationName> = { correct: 'tomo-celebrate', almost: 'tomo-think', incorrect: 'tomo-read-letter', ungraded: 'tomo-read-letter' };

/** Inline feedback after "Check": verdict, the "almost" note, correct answer (with audio), explanation. */
export function FeedbackPanel({ exercise, evaluation, responseText, onContinue, continueLabel }: Props) {
  const { t } = useTranslation();
  const { colors, radius, reducedMotion } = useTheme();
  const v = evaluation.verdict;
  const { style: wobbleStyle, wobble } = useWobble();
  useEffect(() => {
    if (v === 'incorrect' || v === 'almost') wobble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v]);
  const tone = v === 'correct' ? { bg: colors.successSoft, fg: colors.success, edge: colors.success } : v === 'almost' ? { bg: colors.highlightSoft, fg: colors.warning, edge: colors.highlight } : v === 'ungraded' ? { bg: colors.infoSoft, fg: colors.info, edge: colors.info } : { bg: colors.accentSoft, fg: colors.accent, edge: colors.accent };
  const showAnswer = evaluation.correctAnswer && (v !== 'correct' || evaluation.feedback === 'case') && exercise.archetype !== 'open';
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  return (
    <Animated.View entering={reducedMotion ? undefined : FadeInDown.duration(200)} style={{ backgroundColor: tone.bg, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, borderTopWidth: 4, borderColor: tone.edge, padding: 20, paddingTop: 16, gap: 10 }}>
      <View accessibilityRole="alert" accessibilityLiveRegion="assertive" style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Animated.View style={wobbleStyle}>
            <Illustration name={TOMO[v]} width={76} />
          </Animated.View>
          <Text variant="title" color={tone.fg} style={{ flex: 1, fontSize: 24, lineHeight: 30 }}>{t(`feedback.verdict.${v}`)}</Text>
        </View>
        {evaluation.feedback ? <Text>{t(`feedback.note.${evaluation.feedback}`)}</Text> : null}
        {showAnswer ? (
          <View style={{ gap: 2 }}>
            <Text variant="caption" color="textMuted">{t('feedback.correctAnswer')}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text variant="target" lang={locale} style={{ flex: 1 }}>{evaluation.correctAnswer}</Text>
              <AudioButton text={evaluation.correctAnswer!} lang={exercise.archetype === 'input' ? exercise.data.answerLang : exercise.targetLanguage} />
            </View>
          </View>
        ) : null}
        {exercise.explanation ? <Text variant="callout" color="textMuted">{exercise.explanation}</Text> : null}
        {exercise.archetype === 'open' && exercise.data.modelAnswer ? (
          <View style={{ gap: 2 }}>
            <Text variant="caption" color="textMuted">{t('writing.modelAnswer')}</Text>
            <Text lang={locale}>{exercise.data.modelAnswer}</Text>
          </View>
        ) : null}
      </View>
      {exercise.archetype === 'open' && responseText ? <AiWritingFeedback exercise={exercise} text={responseText} /> : null}
      <Button label={continueLabel} onPress={onContinue} size="lg" variant={v === 'correct' ? 'primary' : 'primary'} testID="feedback-continue" />
    </Animated.View>
  );
}

function AiWritingFeedback({ exercise, text }: { exercise: ExerciseDto; text: string }) {
  const { t } = useTranslation();
  const online = useIsOnline();
  const ai = useAiStatus();
  const { courseId } = useActiveCourse();
  const [state, setState] = useState<{ loading: boolean; data: WritingFeedbackDto | null; error: boolean }>({ loading: false, data: null, error: false });
  if (!online || !ai.data?.enabled || !courseId) return null;
  if (state.data) return <WritingFeedbackView feedback={state.data} locale={LANGUAGES[exercise.targetLanguage].locale} />;
  return (
    <View style={{ gap: 6 }}>
      {state.error ? <Text variant="caption" color="danger">{t('writing.aiFailed')}</Text> : null}
      <Button
        variant="secondary"
        icon="sparkles"
        label={t('writing.getAiFeedback')}
        loading={state.loading}
        onPress={async () => {
          setState({ loading: true, data: null, error: false });
          try {
            const data = await api.writing.evaluate({ courseId, exerciseId: exercise.id, text });
            setState({ loading: false, data, error: false });
          } catch {
            setState({ loading: false, data: null, error: true });
          }
        }}
      />
    </View>
  );
}
