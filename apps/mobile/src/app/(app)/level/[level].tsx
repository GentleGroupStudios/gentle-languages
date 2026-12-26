import type { CefrLevel } from '@gentle/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang, useLevel } from '@/api/hooks';
import { Button, Card, Chip, Icon, ProgressBar, QueryView, Screen, Section, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { formatPercent, scoreRatio } from '@/i18n/format';

export default function LevelOverview() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const { level: raw } = useLocalSearchParams<{ level: string }>();
  const level = (CEFR_LEVELS as readonly string[]).includes(raw ?? '') ? (raw as CefrLevel) : null;
  const { courseId } = useActiveCourse();
  const q = useLevel(courseId, level);

  return (
    <Screen title={level ? t('level.title', { level }) : t('errors.notFoundTitle')} back refreshing={q.isRefetching} onRefresh={() => q.refetch()}>
      <QueryView query={q}>
        {(d) => (
          <>
            <Card tone="primary">
              <Text variant="overline" color="primary">{d.level.level} · {t(`levels.${d.level.level}.name`)}</Text>
              <Text variant="heading">{d.level.title}</Text>
              <Text color="textMuted">{d.level.description}</Text>
              <View style={{ marginTop: 10, gap: 6 }}>
                <ProgressBar value={d.level.progressPercent / 100} label={t('home.levelProgress', { level: d.level.level })} />
                <Text variant="caption" color="textMuted">{t('home.lessonsDone', { done: d.level.completedLessons, total: d.level.lessons })} · {formatPercent(d.level.progressPercent / 100, lang)}</Text>
              </View>
            </Card>
            {d.level.objectives.length ? (
              <Section title={t('level.objectives')}>
                {d.level.objectives.map((o, i) => (
                  <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
                    <Icon name="check" size={18} color={colors.success} />
                    <Text style={{ flex: 1 }}>{o}</Text>
                  </View>
                ))}
              </Section>
            ) : null}
            <Section title={t('level.chapters')}>
              <View style={{ gap: 10 }}>
                {d.chapters.map((c) => {
                  const lessons = c.units.flatMap((u) => u.lessons);
                  const authored = lessons.filter((l) => l.available).length;
                  return (
                    <Card key={c.id} onPress={() => router.push({ pathname: '/chapter/[chapterId]', params: { chapterId: c.id, level: d.level.level } })} accessibilityLabel={t('level.chapterA11y', { n: c.order, title: c.title })}>
                      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.state === 'completed' ? colors.successSoft : colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' }}>
                          {c.state === 'completed' ? <Icon name="check" color={colors.success} /> : c.state === 'locked' ? <Icon name="lock" size={18} color={colors.textSubtle} /> : <Text variant="bodyStrong">{c.order}</Text>}
                        </View>
                        <View style={{ flex: 1, gap: 4 }}>
                          <Text variant="bodyStrong">{c.title}</Text>
                          {/* c.topic is an internal tag (e.g. "countries-languages"); show the localized description instead */}
                          <Text variant="caption" color="textMuted" numberOfLines={2}>{c.description.trim() || t('home.lessonsAvailable', { count: authored })}</Text>
                          <ProgressBar value={c.progressPercent / 100} label={t('level.chapterProgress')} height={6} />
                          {authored < lessons.length ? <Chip size="sm" label={t('level.partiallyAvailable', { count: authored, total: lessons.length })} tone="warning" /> : null}
                        </View>
                        <Icon name="chevronRight" color={colors.textSubtle} />
                      </View>
                    </Card>
                  );
                })}
              </View>
            </Section>
            {courseId ? (
              <Card tone="accent">
                <Text variant="bodyStrong">{t('level.testTitle')}</Text>
                <Text color="textMuted">{t('level.testBody')}</Text>
                {d.level.assessmentBestScore !== null ? <Text variant="caption" color="textMuted">{t('level.bestScore', { score: formatPercent(scoreRatio(d.level.assessmentBestScore), lang) })}</Text> : null}
                <Button style={{ marginTop: 10 }} variant="accent" icon="trophy" label={t('level.startTest')} disabled={d.level.state === 'locked'} onPress={() => router.push({ pathname: '/assessment/[kind]', params: { kind: 'level', level: d.level.level, courseId } })} />
              </Card>
            ) : null}
          </>
        )}
      </QueryView>
    </Screen>
  );
}
