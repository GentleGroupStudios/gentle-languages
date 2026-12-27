import type { StatisticsDto } from '@gentle/shared';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { useActiveCourse, useLang, useStatistics } from '@/api/hooks';
import { BarChart, MasteryBars, StreakCalendar } from '@/components/charts';
import { Card, QueryView, Screen, Section, Segmented, StatTile, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { formatDate, formatNumber, formatPercent, scoreRatio } from '@/i18n/format';

type Range = StatisticsDto['range'];

/** Learning statistics with SVG charts: daily minutes/XP, skill mastery, streak calendar, common mistakes. */
export default function Statistics() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const { courseId } = useActiveCourse();
  const [range, setRange] = useState<Range>('week');
  const [metric, setMetric] = useState<'minutes' | 'xp'>('minutes');
  const [scope, setScope] = useState<'course' | 'all'>('course');
  const q = useStatistics(scope === 'course' ? courseId : null, range);
  // Six tiles: 2 or 3 per row, so no tile is left alone on a stretched row (5 used to fit a tablet column).
  const [tilesWidth, setTilesWidth] = useState(0);
  const tileCols = tilesWidth >= 520 ? 3 : 2;
  const tileWidth = tilesWidth ? Math.floor((tilesWidth - 10 * (tileCols - 1)) / tileCols) - 1 : 130;

  return (
    <Screen back title={t('stats.title')} refreshing={q.isRefetching} onRefresh={() => void q.refetch()}>
      <PageIntro art="tomo-streak-lantern" artWidth={92} lead={t('intro.stats')} />
      <Segmented label={t('stats.range')} value={range} onChange={setRange} options={(['week', 'month', 'year', 'all'] as Range[]).map((r) => ({ value: r, label: t(`stats.ranges.${r}`) }))} />
      {courseId ? <Segmented label={t('stats.scope')} value={scope} onChange={setScope} options={[{ value: 'course', label: t('stats.thisCourse') }, { value: 'all', label: t('stats.allCourses') }]} /> : null}
      <QueryView query={q}>
        {(s) => {
          const daily = s.daily.slice(range === 'year' || range === 'all' ? -90 : range === 'month' ? -31 : -7);
          const total = metric === 'minutes' ? s.summary.periodMinutes : s.summary.periodXp;
          const prev = metric === 'minutes' ? s.summary.previousPeriodMinutes : s.summary.previousPeriodXp;
          const delta = prev ? (total - prev) / prev : null;
          return (
            <>
              <View onLayout={(e) => setTilesWidth(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                <StatTile icon="clock" value={formatNumber(s.totals.minutes, lang)} label={t('stats.minutes')} minWidth={tileWidth} />
                <StatTile icon="star" value={formatNumber(s.totals.xp, lang)} label={t('stats.xp')} tone="accent" minWidth={tileWidth} />
                <StatTile icon="check" value={formatNumber(s.totals.lessonsCompleted, lang)} label={t('stats.lessons')} tone="success" minWidth={tileWidth} />
                <StatTile icon="cards" value={formatNumber(s.totals.wordsLearned, lang)} label={t('stats.words')} tone="info" minWidth={tileWidth} />
                <StatTile icon="target" value={formatPercent(scoreRatio(s.totals.accuracy), lang)} label={t('stats.accuracy')} minWidth={tileWidth} />
                <StatTile icon="flame" value={formatNumber(s.streak.current, lang)} label={t('home.streakDays', { count: s.streak.current })} tone="accent" minWidth={tileWidth} />
              </View>

              <Card>
                <View style={{ gap: 12 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <Text variant="heading">{t('stats.activity')}</Text>
                    <Segmented label={t('stats.metric')} value={metric} onChange={setMetric} options={[{ value: 'minutes', label: t('stats.minutes') }, { value: 'xp', label: t('stats.xp') }]} />
                  </View>
                  <Text color="textMuted">
                    {t(metric === 'minutes' ? 'stats.periodMinutes' : 'stats.periodXp', { value: formatNumber(total, lang) })}
                    {delta != null ? ` · ${delta >= 0 ? '+' : '−'}${formatPercent(Math.abs(delta), lang)} ${t('stats.vsPrevious')}` : ''}
                  </Text>
                  {daily.length ? (
                    <BarChart
                      data={daily.map((d) => ({ key: d.date, label: formatDate(d.date, lang, daily.length > 10 ? { day: 'numeric', month: 'numeric' } : { weekday: 'short' }), value: metric === 'minutes' ? d.minutes : d.xp, a11y: '' }))}
                      color={metric === 'minutes' ? colors.primary : colors.accent}
                      summary={t('stats.chartSummary', { metric: t(metric === 'minutes' ? 'stats.minutes' : 'stats.xp'), total: formatNumber(total, lang), days: daily.length, best: formatNumber(Math.max(...daily.map((d) => (metric === 'minutes' ? d.minutes : d.xp))), lang) })}
                    />
                  ) : <Text color="textMuted">{t('stats.noActivity')}</Text>}
                </View>
              </Card>

              <Section title={t('stats.skills')}>
                {s.skills.length ? (
                  <Card>
                    <MasteryBars items={s.skills.map((k) => ({ key: k.skill, label: t(`skills.${k.skill}`), value: scoreRatio(k.mastery), valueLabel: `${formatPercent(scoreRatio(k.mastery), lang)} · ${t('stats.accuracyShort', { value: formatPercent(scoreRatio(k.accuracy), lang) })}` }))} />
                  </Card>
                ) : <Text color="textMuted">{t('stats.noSkills')}</Text>}
              </Section>

              <Section title={t('stats.streakCalendar')}>
                <Card>
                  <View style={{ gap: 8 }}>
                    <StreakCalendar days={s.daily} summary={t('stats.calendarSummary', { current: s.streak.current, longest: s.streak.longest })} />
                    <Text variant="caption" color="textMuted">{t('stats.streakInfo', { current: s.streak.current, longest: s.streak.longest })}</Text>
                  </View>
                </Card>
              </Section>

              {s.commonMistakes.length ? (
                <Section title={t('stats.commonMistakes')}>
                  <Card padded={false}>
                    {s.commonMistakes.slice(0, 8).map((m, i) => (
                      <View key={i} style={{ padding: 12, gap: 2, borderTopWidth: i ? 1 : 0, borderTopColor: colors.border }}>
                        <Text variant="callout">{m.prompt}</Text>
                        {m.correctAnswer ? <Text variant="caption" color="success">{m.correctAnswer}</Text> : null}
                        <Text variant="caption" color="textSubtle">{t('stats.timesMissed', { count: m.count })}</Text>
                      </View>
                    ))}
                  </Card>
                </Section>
              ) : null}
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}
