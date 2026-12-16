import type { LearningGoal, Skill } from '@gentle/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Card, Chip, ListGroup, ListRow, Screen, Section, SwitchRow, Text } from '@/components/ui';
import { DAILY_GOALS, LEARNING_GOALS, SKILLS } from '@/config/languages';
import { useSettings } from '@/stores/preferences';

/** Learning preferences: daily goal, motivation, answer tolerance, skill toggles. */
export default function LearningSettings() {
  const { t } = useTranslation();
  const s = useSettings();
  const update = useUpdateSettings();
  return (
    <Screen back title={t('settings.learning')}>
      <Section title={t('settings.dailyGoal')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
          {DAILY_GOALS.map((g) => <Chip key={g} role="radio" selected={s.dailyGoalMinutes === g} label={t('settings.minutesPerDay', { count: g })} onPress={() => update.mutate({ dailyGoalMinutes: g })} />)}
        </View>
      </Section>
      <Section title={t('onboarding.goalTitle')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
          {LEARNING_GOALS.map((g) => <Chip key={g} role="radio" selected={s.learningGoal === g} label={t(`goals.${g}`)} onPress={() => update.mutate({ learningGoal: g as LearningGoal })} />)}
        </View>
      </Section>
      <Section title={t('settings.answers')}>
        <Card padded={false}>
          <SwitchRow title={t('settings.acceptMissingDiacritics')} subtitle={t('settings.acceptMissingDiacriticsSub')} value={s.acceptMissingDiacritics} onValueChange={(v) => update.mutate({ acceptMissingDiacritics: v })} />
          <SwitchRow title={t('settings.speakingEnabled')} subtitle={t('settings.speakingEnabledSub')} value={s.speakingEnabled} onValueChange={(v) => update.mutate({ speakingEnabled: v })} icon="mic" />
          <SwitchRow title={t('settings.listeningEnabled')} subtitle={t('settings.listeningEnabledSub')} value={s.listeningEnabled} onValueChange={(v) => update.mutate({ listeningEnabled: v })} icon="headphones" />
        </Card>
      </Section>
      <Section title={t('settings.preferredActivities')}>
        <Text variant="caption" color="textMuted">{t('settings.preferredActivitiesSub')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {SKILLS.map((k) => {
            const on = s.preferredActivities.includes(k);
            return <Chip key={k} role="checkbox" selected={on} label={t(`skills.${k}`)} onPress={() => update.mutate({ preferredActivities: on ? s.preferredActivities.filter((x) => x !== k) : [...s.preferredActivities, k as Skill] })} />;
          })}
        </View>
      </Section>
      <ListGroup>
        <ListRow icon="globe" title={t('courses.title')} subtitle={t('settings.coursesSub')} onPress={() => router.push('/courses')} />
      </ListGroup>
    </Screen>
  );
}
