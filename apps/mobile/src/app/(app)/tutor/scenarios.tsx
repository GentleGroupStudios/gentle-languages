import type { RoleplayScenarioDto } from '@gentle/shared';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { BottomSheet, Button, Card, Chip, EmptyState, Icon, type IconName, QueryView, Screen, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline';
import { useStartConversation } from '@/features/tutor/useStartConversation';

const KNOWN_ICONS: IconName[] = ['globe', 'book', 'heart', 'calendar', 'clock', 'mail', 'star', 'target', 'tutor', 'headphones'];

/** Roleplay scenario picker; starting one opens a roleplay conversation. */
export default function Scenarios() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const online = useIsOnline();
  const { courseId, level } = useActiveCourse();
  const q = useQuery({ queryKey: ['ai', 'scenarios', courseId], enabled: !!courseId && online, queryFn: ({ signal }) => api.ai.scenarios(courseId!, signal) });
  const [selected, setSelected] = useState<RoleplayScenarioDto | null>(null);
  const start = useStartConversation(courseId);
  const levelIdx = level ? CEFR_LEVELS.indexOf(level) : 0;

  return (
    <Screen back title={t('tutor.scenariosTitle')}>
      {!online ? <EmptyState icon="offline" title={t('tutor.offlineTitle')} message={t('tutor.offlineBody')} /> : (
        <QueryView query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="globe" title={t('tutor.noScenarios')} />}>
          {(list) => (
            <View style={{ gap: 10 }}>
              {list.map((s) => {
                const above = CEFR_LEVELS.indexOf(s.minLevel) > levelIdx;
                const icon = (KNOWN_ICONS as string[]).includes(s.icon) ? (s.icon as IconName) : 'globe';
                return (
                  <Card key={s.id} onPress={() => setSelected(s)} accessibilityLabel={`${s.title}. ${s.description}`}>
                    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                      <Icon name={icon} color={colors.accent} size={26} />
                      <View style={{ flex: 1, gap: 4 }}>
                        <Text variant="bodyStrong">{s.title}</Text>
                        <Text variant="caption" color="textMuted" numberOfLines={2}>{s.description}</Text>
                      </View>
                      <Chip size="sm" tone={above ? 'warning' : 'neutral'} label={t('tutor.fromLevel', { level: s.minLevel })} />
                    </View>
                  </Card>
                );
              })}
            </View>
          )}
        </QueryView>
      )}
      <BottomSheet visible={!!selected} onDismiss={() => setSelected(null)} title={selected?.title}>
        {selected ? (
          <View style={{ gap: 12 }}>
            <Text>{selected.description}</Text>
            <Text variant="callout"><Text variant="callout" style={{ fontWeight: '700' }}>{t('tutor.aiRole')}: </Text>{selected.aiRole}</Text>
            <Text variant="callout"><Text variant="callout" style={{ fontWeight: '700' }}>{t('tutor.yourRole')}: </Text>{selected.learnerRole}</Text>
            {selected.goals.length ? (
              <View style={{ gap: 4 }}>
                <Text variant="bodyStrong">{t('tutor.goals')}</Text>
                {selected.goals.map((g, i) => <Text key={i} variant="callout">• {g}</Text>)}
              </View>
            ) : null}
            {CEFR_LEVELS.indexOf(selected.minLevel) > levelIdx ? <Text variant="caption" color="warning">{t('tutor.aboveLevel')}</Text> : null}
            <Button label={t('tutor.startRoleplay')} loading={start.isPending} onPress={() => { const s = selected; setSelected(null); start.mutate({ mode: 'roleplay', scenarioId: s.id }); }} />
          </View>
        ) : null}
      </BottomSheet>
    </Screen>
  );
}
