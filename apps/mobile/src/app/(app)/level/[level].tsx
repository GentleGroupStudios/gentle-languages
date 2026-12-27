import type { CefrLevel } from '@gentle/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang, useLevel } from '@/api/hooks';
import { Illustration, LevelStamp, PostmarkWaves } from '@/components/brand';
import { Button, Card, Chip, Icon, ProgressBar, QueryView, Screen, Section, Text } from '@/components/ui';
import { CEFR_LEVELS, levelTitle } from '@/config/languages';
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
              <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
                <View style={{ alignItems: 'center' }}>
                  <LevelStamp level={d.level.level} size={92} land />
                  <PostmarkWaves width={80} style={{ marginTop: -22, marginLeft: 40 }} opacity={0.35} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text variant="overline" color="primary">{d.level.level} · {t(`levels.${d.level.level}.name`)}</Text>
                  <Text variant="title" style={{ fontSize: 24, lineHeight: 30 }}>{levelTitle(d.level.title)}</Text>
                </View>
              </View>
              <Text color="textMuted" style={{ marginTop: 10 }}>{d.level.description}</Text>
              <View style={{ marginTop: 12, gap: 6 }}>
                <ProgressBar value={d.level.progressPercent / 100} label={t('home.levelProgress', { level: d.level.level })} />
                <Text variant="caption" color="textMuted">{t('home.lessonsDone', { done: d.level.completedLessons, total: d.level.lessons })} · {formatPercent(d.level.progressPercent / 100, lang)}</Text>
              </View>
            </Card>
            {d.level.objectives.length ? (
              <Section title={t('level.objectives')}>
                <Card>
                  <View style={{ gap: 10 }}>
                    {d.level.objectives.map((o, i) => (
                      <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                        <View style={{ marginTop: 2 }}><Icon name="check" size={18} color={colors.success} /></View>
                        <Text style={{ flex: 1 }}>{o}</Text>
                      </View>
                    ))}
                  </View>
                </Card>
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
                        <View style={{ width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderStyle: c.state === 'completed' ? 'solid' : 'dashed', borderColor: c.state === 'completed' ? colors.success : colors.borderStrong, backgroundColor: c.state === 'completed' ? colors.successSoft : colors.surface, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: c.order % 2 ? '-6deg' : '5deg' }] }}>
                          {c.state === 'completed' ? <Icon name="stamp" size={24} color={colors.success} /> : <Text variant="stat" style={{ fontSize: 18, lineHeight: 22 }} color="primary">{c.order}</Text>}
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
                <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                  <Illustration name="tomo-proud-stamp" width={96} />
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text variant="heading">{t('level.testTitle')}</Text>
                    <Text color="textMuted">{t('level.testBody')}</Text>
                  </View>
                </View>
                {d.level.assessmentBestScore !== null ? <Text variant="caption" color="textMuted">{t('level.bestScore', { score: formatPercent(scoreRatio(d.level.assessmentBestScore), lang) })}</Text> : null}
                <Button style={{ marginTop: 10 }} variant="accent" icon="trophy" label={t('level.startTest')} disabled={d.level.lessonsAvailable === 0} onPress={() => router.push({ pathname: '/assessment/[kind]', params: { kind: 'level', level: d.level.level, courseId } })} />
              </Card>
            ) : null}
          </>
        )}
      </QueryView>
    </Screen>
  );
}
