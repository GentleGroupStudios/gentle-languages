import type { ReviewMode } from '@gentle/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { useActiveCourse, useReviewSummary } from '@/api/hooks';
import { Card, Icon, type IconName, Notice, Screen, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';

const DECKS: { mode: ReviewMode; icon: IconName }[] = [
  { mode: 'due', icon: 'clock' },
  { mode: 'recent', icon: 'history' },
  { mode: 'difficult', icon: 'target' },
  { mode: 'favorites', icon: 'heart' },
  { mode: 'mixed', icon: 'sparkles' },
];

/** Flashcard decks — ratings feed the same FSRS schedule as reviews. */
export default function Flashcards() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { courseId } = useActiveCourse();
  const summary = useReviewSummary(courseId).data?.summary;
  return (
    <Screen back title={t('flashcards.title')}>
      <PageIntro art="spot-postcard" lead={t('flashcards.intro')} />
      <Notice tone="info" message={t('flashcards.ratingsNote')} />
      <View style={{ gap: 10 }}>
        {DECKS.map((d) => {
          const count = summary && d.mode !== 'mixed' ? summary[d.mode as 'due' | 'recent' | 'difficult' | 'favorites'] : null;
          return (
            <Card key={d.mode} onPress={() => router.push({ pathname: '/review', params: { mode: d.mode, style: 'flashcards' } })} disabled={count === 0} accessibilityLabel={t(`reviewMode.${d.mode}`)}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Icon name={d.icon} color={colors.primary} />
                <Text variant="bodyStrong" style={{ flex: 1 }}>{t(`reviewMode.${d.mode}`)}</Text>
                {count !== null ? <Text color="textMuted">{t('flashcards.cards', { count })}</Text> : null}
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}
