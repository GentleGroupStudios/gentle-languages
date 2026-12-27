import type { EvaluationResult, ExerciseDto, WritingFeedbackDto } from '@gentle/shared';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, SlideInDown } from 'react-native-reanimated';

import { api } from '@/api';
import { useActiveCourse, useAiStatus } from '@/api/hooks';
import { Illustration, useWobble, type IllustrationName } from '@/components/brand';
import { Button, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline/connectivity';
import { AudioButton } from './parts/AudioButton';
import { ComboChip, isComboMilestone } from './parts/ComboChip';
import { WritingFeedbackView } from './parts/WritingFeedback';

interface Props {
  exercise: ExerciseDto;
  evaluation: EvaluationResult;
  responseText?: string | null;
  onContinue: () => void;
  continueLabel: string;
  /** the learner tapped "I don't know": a calm "here is the answer" instead of "not quite" */
  dontKnow?: boolean;
  /** right answers in a row including this one (Tomo cheers at 3, 5, 10 …) */
  combo?: number;
}

/** Tomo's reaction per verdict: delighted, thoughtful, or calmly reading the right answer with you. */
const TOMO: Record<EvaluationResult['verdict'], IllustrationName> = { correct: 'tomo-celebrate', almost: 'tomo-think', incorrect: 'tomo-read-letter', ungraded: 'tomo-read-letter' };

/** Inline feedback after "Check": verdict, the "almost" note, correct answer (with audio), explanation. */
export function FeedbackPanel({ exercise, evaluation, responseText, onContinue, continueLabel, dontKnow, combo = 0 }: Props) {
  const { t } = useTranslation();
  const { colors, radius, reducedMotion } = useTheme();
  const v = evaluation.verdict;
  const { style: wobbleStyle, wobble } = useWobble();
  useEffect(() => {
    if (v === 'incorrect' || v === 'almost' || (v === 'correct' && isComboMilestone(combo))) wobble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v]);
  // teal when right, warm rust when not (never alarm red)
  const tone = v === 'correct' ? { bg: colors.primarySoft, fg: colors.primary, edge: colors.primary } : v === 'almost' ? { bg: colors.highlightSoft, fg: colors.warning, edge: colors.highlight } : v === 'ungraded' ? { bg: colors.infoSoft, fg: colors.info, edge: colors.info } : { bg: colors.accentSoft, fg: colors.accent, edge: colors.accent };
  const showAnswer = evaluation.correctAnswer && (v !== 'correct' || evaluation.feedback === 'case') && exercise.archetype !== 'open';
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const cheer = (v === 'correct' || v === 'almost') && isComboMilestone(combo);
  return (
    <Animated.View entering={reducedMotion ? FadeInDown.duration(1) : SlideInDown.springify().damping(18).stiffness(170)} style={{ backgroundColor: tone.bg, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, borderTopWidth: 4, borderColor: tone.edge, padding: 20, paddingTop: 16, gap: 10 }}>
      <View accessibilityRole="alert" accessibilityLiveRegion="assertive" style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Animated.View style={wobbleStyle}>
            <Illustration name={TOMO[v]} width={76} />
          </Animated.View>
          <View style={{ flex: 1, gap: 4 }}>
            <Text variant="title" color={tone.fg} style={{ fontSize: 24, lineHeight: 30 }}>{dontKnow ? t('feedback.dontKnow') : t(`feedback.verdict.${v}`)}</Text>
            {cheer ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <ComboChip count={combo} />
                <Text variant="callout" weight="700" color={tone.fg} style={{ flexShrink: 1 }}>{t('feedback.cheer', { count: combo })}</Text>
              </View>
            ) : null}
          </View>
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
      <Button label={continueLabel} onPress={onContinue} size="lg" variant={v === 'correct' || v === 'ungraded' ? 'primary' : 'accent'} testID="feedback-continue" />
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
