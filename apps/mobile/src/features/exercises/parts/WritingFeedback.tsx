import type { WritingFeedbackDto } from '@gentle/shared';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Card, ProgressBar, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';

/** AI writing feedback (practice score — explicitly not a certification). */
export function WritingFeedbackView({ feedback, locale }: { feedback: WritingFeedbackDto; locale: string }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  return (
    <View style={{ gap: 12 }}>
      <Card tone="primary">
        <Text variant="overline" color="primary">{t('writing.practiceScore')}</Text>
        <Text variant="display">{Math.round(feedback.overall)}<Text variant="subheading" color="textMuted"> / 100</Text></Text>
        <Text color="textMuted">{feedback.summary}</Text>
      </Card>
      {feedback.criteria.map((c) => (
        <View key={c.key} style={{ gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text variant="bodyStrong">{t(`writing.criteria.${c.key}`, { defaultValue: c.key })}</Text>
            <Text color="textMuted">{Math.round(c.score)}</Text>
          </View>
          <ProgressBar value={c.score / 100} label={c.key} />
          {c.comment ? <Text variant="callout" color="textMuted">{c.comment}</Text> : null}
        </View>
      ))}
      {feedback.corrections.length ? (
        <View style={{ gap: 8 }}>
          <Text variant="subheading" accessibilityRole="header">{t('writing.corrections')}</Text>
          {feedback.corrections.map((c, i) => (
            <Card key={i} tone="sunken">
              <Text lang={locale} style={{ textDecorationLine: 'line-through', color: colors.danger }}>{c.original}</Text>
              <Text lang={locale} variant="bodyStrong" color="success">{c.corrected}</Text>
              {c.explanation ? <Text variant="callout" color="textMuted">{c.explanation}</Text> : null}
            </Card>
          ))}
        </View>
      ) : null}
      {feedback.improvedVersion ? (
        <View style={{ gap: 6 }}>
          <Text variant="subheading" accessibilityRole="header">{t('writing.improvedVersion')}</Text>
          <Card tone="sunken"><Text lang={locale}>{feedback.improvedVersion}</Text></Card>
        </View>
      ) : null}
      <Text variant="caption" color="textSubtle">{feedback.disclaimer || t('writing.disclaimer')}</Text>
    </View>
  );
}
