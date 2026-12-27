import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { useLang } from '@/api/hooks';
import { Card, Chip, EmptyState, Icon, type IconName, ProgressBar, QueryView, Screen, Section, Segmented, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { formatDate, formatNumber } from '@/i18n/format';

const ICONS: IconName[] = ['trophy', 'flame', 'star', 'book', 'cards', 'headphones', 'mic', 'pen', 'target', 'calendar', 'globe', 'tutor', 'gem', 'leaf'];
const iconFor = (s: string): IconName => ((ICONS as string[]).includes(s) ? (s as IconName) : 'trophy');

/** Achievements (unlocked / in progress) and daily/weekly quests. */
export default function Achievements() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, radius } = useTheme();
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const achievements = useQuery({ queryKey: ['achievements', lang], queryFn: ({ signal }) => api.gamification.achievements(lang, signal) });
  const quests = useQuery({ queryKey: ['quests', lang], queryFn: ({ signal }) => api.gamification.quests(lang, signal) });

  return (
    <Screen back title={t('achievements.title')} refreshing={achievements.isRefetching} onRefresh={() => { void achievements.refetch(); void quests.refetch(); }}>
      <PageIntro art="tomo-proud-stamp" artWidth={92} lead={t('intro.achievements')} />
      <Section title={t('achievements.quests')}>
        <QueryView query={quests} compact isEmpty={(d) => d.length === 0} empty={<Text color="textMuted">{t('achievements.noQuests')}</Text>}>
          {(list) => (
            <View style={{ gap: 8 }}>
              {list.map((q, i) => (
                <Card key={`${q.id}-${i}`} tone={q.completed ? 'success' : 'default'}>
                  <View style={{ gap: 6 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Text variant="bodyStrong" style={{ flex: 1 }}>{q.title}</Text>
                      <Chip size="sm" label={t(`achievements.period.${q.period}`)} />
                      <Chip size="sm" tone="accent" label={`+${q.xpReward} XP`} />
                    </View>
                    <ProgressBar value={q.target ? q.progress / q.target : 0} label={q.title} height={6} />
                    <Text variant="caption" color="textMuted">
                      {q.completed ? t('achievements.questDone') : t('achievements.progress', { progress: formatNumber(q.progress, lang), target: formatNumber(q.target, lang) })}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}
        </QueryView>
      </Section>

      <Section title={t('achievements.badges')}>
        <Segmented label={t('achievements.filter')} value={filter} onChange={setFilter} options={[{ value: 'all', label: t('achievements.all') }, { value: 'unlocked', label: t('achievements.unlocked') }, { value: 'locked', label: t('achievements.locked') }]} />
        <QueryView query={achievements} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="trophy" title={t('achievements.empty')} />}>
          {(list) => {
            const shown = list.filter((a) => filter === 'all' || (filter === 'unlocked' ? a.unlocked : !a.unlocked));
            const unlocked = list.filter((a) => a.unlocked).length;
            return (
              <>
                <Text color="textMuted">{t('achievements.summary', { unlocked, total: list.length })}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                  {shown.map((a) => (
                    <View
                      key={a.key}
                      accessible
                      accessibilityLabel={`${a.title}. ${a.description}. ${a.unlocked ? t('achievements.unlockedOn', { date: formatDate(a.unlockedAt, lang) }) : t('achievements.progress', { progress: a.progress, target: a.target })}`}
                      style={{ flexGrow: 1, flexBasis: 150, padding: 14, gap: 8, borderRadius: radius.lg, borderWidth: a.unlocked ? 1 : 1.5, borderStyle: a.unlocked ? 'solid' : 'dashed', borderColor: a.unlocked ? colors.accent : colors.borderStrong, borderBottomWidth: a.unlocked ? 4 : 1.5, backgroundColor: a.unlocked ? colors.accentSoft : colors.surface }}>
                      {/* an achievement is a stamp: inked when earned, a faint outline while in progress */}
                      <View style={{ width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderStyle: a.unlocked ? 'solid' : 'dashed', borderColor: a.unlocked ? colors.accent : colors.border, backgroundColor: a.unlocked ? colors.surface : colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: a.unlocked ? '-8deg' : '0deg' }] }}>
                        <Icon name={iconFor(a.icon)} color={a.unlocked ? colors.accent : colors.textSubtle} accent={a.unlocked ? colors.highlight : null} size={28} />
                      </View>
                      <Text variant="bodyStrong">{a.title}</Text>
                      <Text variant="caption" color="textMuted">{a.description}</Text>
                      {a.unlocked ? (
                        <Text variant="caption" color="accent">{t('achievements.unlockedOn', { date: formatDate(a.unlockedAt, lang) })}</Text>
                      ) : (
                        <ProgressBar value={a.target ? a.progress / a.target : 0} label={a.title} height={5} />
                      )}
                    </View>
                  ))}
                </View>
              </>
            );
          }}
        </QueryView>
      </Section>
    </Screen>
  );
}
