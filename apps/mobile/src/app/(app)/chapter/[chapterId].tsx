import type { CefrLevel, LessonSummaryDto } from '@gentle/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useLang, useLevel } from '@/api/hooks';
import { DownloadChapterButton } from '@/components/shared/DownloadButton';
import { Illustration } from '@/components/brand';
import { Button, Card, Chip, EmptyState, Icon, type IconName, ProgressBar, QueryView, Screen, Section, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { formatPercent, scoreRatio } from '@/i18n/format';

const kindIcon: Record<LessonSummaryDto['kind'], IconName> = {
  vocabulary: 'cards', grammar: 'layers', dialogue: 'tutor', reading: 'book', listening: 'headphones', writing: 'pen', speaking: 'mic', culture: 'globe', review: 'refresh', checkpoint: 'trophy',
};

/** Chapter path: units → lessons with available / in progress / completed and "not yet available" states. Nothing is locked. */
export default function ChapterOverview() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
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
              <Card>
                <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                  <Illustration name="spot-postcard" width={64} />
                  <Text color="textMuted" style={{ flex: 1 }}>{chapter.description}</Text>
                </View>
                <View style={{ marginTop: 10, gap: 6 }}>
                  <ProgressBar value={chapter.progressPercent / 100} label={t('level.chapterProgress')} />
                  <Text variant="caption" color="textMuted">{formatPercent(chapter.progressPercent / 100, lang)}</Text>
                  {courseId && level ? (
                    <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, paddingTop: 10, marginTop: 4 }}>
                      <DownloadChapterButton courseId={courseId} chapterId={chapter.id} level={level} title={chapter.title} />
                    </View>
                  ) : null}
                </View>
              </Card>
              {chapter.objectives.length ? (
                <Section title={t('chapter.youWillLearn')}>
                  {chapter.objectives.map((o, i) => (
                    <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
                      <View style={{ marginTop: 2 }}><Icon name="leaf" size={18} color={colors.primary} /></View>
                      <Text style={{ flex: 1 }}>{o}</Text>
                    </View>
                  ))}
                </Section>
              ) : null}
              {chapter.units.map((u) => (
                <Section key={u.id}>
                  {/* unit number in Figtree (Young Serif's 1 reads like I), unit name in the serif */}
                  <View accessible accessibilityRole="header" accessibilityLabel={t('chapter.unit', { n: u.order, title: u.title })} style={{ gap: 2 }}>
                    <Text variant="overline" color="accent">{t('chapter.unitLabel', { n: u.order })}</Text>
                    <Text variant="heading">{u.title}</Text>
                  </View>
                  <View style={{ gap: 0 }}>
                    {u.lessons.map((l, i) => {
                      // only lessons whose content isn't published yet are disabled — there is no progression lock
                      const disabled = !l.available;
                      const done = l.state === 'completed';
                      const nodeColor = done ? colors.success : disabled ? colors.borderStrong : colors.primary;
                      return (
                        <View key={l.id} style={{ flexDirection: 'row', gap: 12 }}>
                          <View style={{ alignItems: 'center', width: 44 }}>
                            <View style={{ width: 0, flex: 1, borderLeftWidth: 2, borderStyle: 'dashed', borderColor: i === 0 ? 'transparent' : colors.borderStrong }} />
                            <View style={{ width: 46, height: 46, borderRadius: 23, borderWidth: 2.5, borderColor: nodeColor, borderStyle: disabled ? 'dashed' : 'solid', backgroundColor: done ? colors.successSoft : disabled ? colors.surfaceAlt : colors.surface, alignItems: 'center', justifyContent: 'center' }}>
                              <Icon name={done ? 'check' : kindIcon[l.kind]} size={20} color={nodeColor} />
                            </View>
                            <View style={{ width: 0, flex: 1, borderLeftWidth: 2, borderStyle: 'dashed', borderColor: i === u.lessons.length - 1 ? 'transparent' : colors.borderStrong }} />
                          </View>
                          <View style={{ flex: 1, paddingVertical: 6 }}>
                            <Card
                              onPress={disabled ? undefined : () => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: l.id } })}
                              disabled={disabled}
                              accessibilityLabel={[l.title, t(`lessonKind.${l.kind}`), disabled ? t('chapter.notYetAvailable') : t(`lessonState.${l.state}`)].join(', ')}
                              style={disabled ? { opacity: 0.7 } : undefined}>
                              <View style={{ gap: 4 }}>
                                <Text variant="bodyStrong">{l.title}</Text>
                                {l.targetTitle ? <Text variant="target" color="primary" style={{ fontSize: 16, lineHeight: 22 }}>{l.targetTitle}</Text> : null}
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                                  <Chip size="sm" label={t(`lessonKind.${l.kind}`)} />
                                  {disabled ? <Chip size="sm" tone="warning" label={t('chapter.notYetAvailable')} /> : <Chip size="sm" icon="clock" label={t('common.minutesShort', { count: l.estimatedMinutes })} />}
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
                <Card tone="accent">
                  <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                    <Illustration name="spot-stamp" width={64} />
                    <View style={{ flex: 1, gap: 4 }}>
                      <Text variant="heading">{t('chapter.testTitle')}</Text>
                      <Text color="textMuted">{t('chapter.testBody')}</Text>
                    </View>
                  </View>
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
