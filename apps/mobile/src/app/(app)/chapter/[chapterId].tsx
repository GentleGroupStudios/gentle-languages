import type { CefrLevel, LessonSummaryDto } from '@gentle/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang, useLevel } from '@/api/hooks';
import { DownloadChapterButton } from '@/components/shared/DownloadButton';
import { Button, Card, Chip, EmptyState, Icon, type IconName, ProgressBar, QueryView, Screen, Section, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { formatPercent, scoreRatio } from '@/i18n/format';

const kindIcon: Record<LessonSummaryDto['kind'], IconName> = {
  vocabulary: 'cards', grammar: 'layers', dialogue: 'tutor', reading: 'book', listening: 'headphones', writing: 'pen', speaking: 'mic', culture: 'globe', review: 'refresh', checkpoint: 'trophy',
};

/** Chapter path: units → lessons with locked / available / completed and "not yet available" states. */
export default function ChapterOverview() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, radius } = useTheme();
  const { chapterId, level: raw } = useLocalSearchParams<{ chapterId: string; level: string }>();
  const level = (CEFR_LEVELS as readonly string[]).includes(raw ?? '') ? (raw as CefrLevel) : null;
  const { courseId } = useActiveCourse();
  const q = useLevel(courseId, level);
  const chapter = q.data?.chapters.find((c) => c.id === chapterId);

  return (
    <Screen title={chapter?.title ?? t('chapter.title')} subtitle={level ?? undefined} back refreshing={q.isRefetching} onRefresh={() => q.refetch()}>
      <QueryView query={q}>
        {() =>
          !chapter ? (
            <EmptyState icon="search" title={t('errors.notFoundTitle')} />
          ) : (
            <>
              <Card tone="sunken">
                <Text color="textMuted">{chapter.description}</Text>
                <View style={{ marginTop: 10, gap: 6 }}>
                  <ProgressBar value={chapter.progressPercent / 100} label={t('level.chapterProgress')} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <Text variant="caption" color="textMuted">{formatPercent(chapter.progressPercent / 100, lang)}</Text>
                    {courseId && level ? <DownloadChapterButton courseId={courseId} chapterId={chapter.id} level={level} title={chapter.title} /> : null}
                  </View>
                </View>
              </Card>
              {chapter.objectives.length ? (
                <Section title={t('chapter.youWillLearn')}>
                  {chapter.objectives.map((o, i) => (
                    <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
                      <Icon name="leaf" size={18} color={colors.primary} />
                      <Text style={{ flex: 1 }}>{o}</Text>
                    </View>
                  ))}
                </Section>
              ) : null}
              {chapter.units.map((u) => (
                <Section key={u.id} title={t('chapter.unit', { n: u.order, title: u.title })}>
                  <View style={{ gap: 0 }}>
                    {u.lessons.map((l, i) => {
                      const unavailable = !l.available;
                      const locked = l.state === 'locked';
                      const disabled = unavailable || locked;
                      const done = l.state === 'completed';
                      const nodeColor = done ? colors.success : disabled ? colors.borderStrong : colors.primary;
                      return (
                        <View key={l.id} style={{ flexDirection: 'row', gap: 12 }}>
                          <View style={{ alignItems: 'center', width: 44 }}>
                            <View style={{ width: 2, flex: 1, backgroundColor: i === 0 ? 'transparent' : colors.border }} />
                            <View style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 2.5, borderColor: nodeColor, backgroundColor: done ? colors.successSoft : colors.surface, alignItems: 'center', justifyContent: 'center' }}>
                              <Icon name={done ? 'check' : locked ? 'lock' : kindIcon[l.kind]} size={20} color={nodeColor} />
                            </View>
                            <View style={{ width: 2, flex: 1, backgroundColor: i === u.lessons.length - 1 ? 'transparent' : colors.border }} />
                          </View>
                          <View style={{ flex: 1, paddingVertical: 6 }}>
                            <Card
                              onPress={disabled ? undefined : () => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: l.id } })}
                              disabled={disabled}
                              accessibilityLabel={[l.title, t(`lessonKind.${l.kind}`), unavailable ? t('chapter.notYetAvailable') : t(`lessonState.${l.state}`)].join(', ')}
                              style={disabled ? { opacity: 0.7 } : undefined}>
                              <View style={{ gap: 4 }}>
                                <Text variant="bodyStrong">{l.title}</Text>
                                {l.targetTitle ? <Text variant="caption" color="textMuted">{l.targetTitle}</Text> : null}
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                                  <Chip size="sm" label={t(`lessonKind.${l.kind}`)} />
                                  {unavailable ? <Chip size="sm" tone="warning" label={t('chapter.notYetAvailable')} /> : <Chip size="sm" icon="clock" label={t('common.minutesShort', { count: l.estimatedMinutes })} />}
                                  {l.bestScore !== null ? <Chip size="sm" tone="success" label={formatPercent(scoreRatio(l.bestScore), lang)} /> : null}
                                  {l.bookmarked ? <Chip size="sm" tone="accent" icon="bookmark" label={t('lesson.bookmarked')} /> : null}
                                </View>
                              </View>
                            </Card>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </Section>
              ))}
              {chapter.testAvailable && courseId ? (
                <Card tone="accent" style={{ borderRadius: radius.lg }}>
                  <Text variant="bodyStrong">{t('chapter.testTitle')}</Text>
                  <Text color="textMuted">{t('chapter.testBody')}</Text>
                  {chapter.testBestScore !== null ? <Text variant="caption" color="textMuted">{t('level.bestScore', { score: formatPercent(scoreRatio(chapter.testBestScore), lang) })}</Text> : null}
                  <Button style={{ marginTop: 10 }} variant="accent" icon="trophy" label={t('chapter.startTest')} onPress={() => router.push({ pathname: '/assessment/[kind]', params: { kind: 'chapter', id: chapter.id, courseId } })} />
                </Card>
              ) : null}
            </>
          )
        }
      </QueryView>
    </Screen>
  );
}
