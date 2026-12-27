import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useActiveCourse, useBookmarkLesson, useLesson } from '@/api/hooks';
import { InlineMarkdown } from '@/components/shared/Markdown';
import { HandNote, Illustration, LevelStamp } from '@/components/brand';
import { Button, Card, Chip, EmptyState, Icon, IconButton, Notice, QueryView, Screen, Section, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '@/features/exercises/parts/AudioButton';

/** Lesson intro: objectives, new vocabulary, grammar note, dialogue preview. */
export default function LessonIntro() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const { courseId, target } = useActiveCourse();
  const q = useLesson(lessonId, courseId);
  const bookmark = useBookmarkLesson(courseId);
  const lesson = q.data?.lesson;

  return (
    <Screen
      title={lesson?.title ?? t('lesson.title')}
      subtitle={lesson ? `${lesson.level} · ${t(`lessonKind.${lesson.kind}`)}` : undefined}
      back
      right={lesson ? <IconButton icon="bookmark" filled={lesson.bookmarked} label={lesson.bookmarked ? t('lesson.removeBookmark') : t('lesson.bookmark')} selected={lesson.bookmarked} onPress={() => bookmark.mutate({ lessonId: lesson.id, on: !lesson.bookmarked })} /> : null}
      footer={lesson && lesson.exercises.length ? <Button label={t('lesson.start')} size="lg" icon="play" onPress={() => router.push({ pathname: '/lesson/[lessonId]/play', params: { lessonId: lesson.id } })} testID="lesson-start" /> : undefined}>
      <QueryView query={q}>
        {({ lesson: l, offline }) => {
          const tLang = target ?? 'en';
          const tLocale = LANGUAGES[tLang].locale;
          return (
            <>
              {offline ? <Notice tone="info" icon="downloaded" message={t('lesson.offlineCopy')} /> : null}
              {l.status !== 'published' ? <Chip label={t(`contentStatus.${l.status}`)} tone="warning" size="sm" /> : null}
              <Card padded={false}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, paddingHorizontal: 14, paddingTop: 14 }}>
                  <Illustration name="tomo-read-letter" width={120} />
                  <View style={{ flex: 1, gap: 8, paddingBottom: 12 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}><LevelStamp level={l.level} size={54} /></View>
                    {l.targetTitle ? <Text variant="target" color="primary" lang={tLocale}>{l.targetTitle}</Text> : null}
                  </View>
                </View>
                <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, padding: 16, gap: 10 }}>
                  {l.intro ? <Text><InlineMarkdown text={l.intro} /></Text> : null}
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <Chip icon="clock" label={t('common.minutes', { count: l.estimatedMinutes })} />
                    {l.vocabulary.length ? <HandNote size={21} rotate={-2}>{t('lesson.newWords', { count: l.vocabulary.length })}</HandNote> : null}
                  </View>
                </View>
              </Card>
              {l.objectives.length ? (
                <Section title={t('lesson.objectives')}>
                  {l.objectives.map((o, i) => (
                    <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
                      <View style={{ marginTop: 2 }}><Icon name="check" size={18} color={colors.success} /></View>
                      <Text style={{ flex: 1 }}>{o}</Text>
                    </View>
                  ))}
                </Section>
              ) : null}
              {l.vocabulary.length ? (
                <Section title={t('lesson.newWords', { count: l.vocabulary.length })}>
                  <Card padded={false}>
                    {l.vocabulary.map((v, i) => (
                      <View key={v.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderTopWidth: i ? 1 : 0, borderStyle: 'dashed', borderTopColor: colors.border }}>
                        <AudioButton text={v.text} lang={tLang} />
                        <View style={{ flex: 1 }}>
                          <Text variant="target" style={{ fontSize: 19, lineHeight: 25 }} lang={tLocale}>
                            {v.text}
                            {v.gender ? <Text variant="caption" color="textMuted">  {t(`grammar.genderShort.${v.gender}`)}</Text> : null}
                          </Text>
                          <Text variant="caption" color="textMuted">{v.translation}{v.plural ? ` · ${t('vocab.plural')}: ${v.plural}` : ''}</Text>
                        </View>
                        <IconButton icon="chevronRight" label={t('vocab.openDetail', { word: v.text })} onPress={() => router.push({ pathname: '/vocabulary/[id]', params: { id: v.id } })} size={18} />
                      </View>
                    ))}
                  </Card>
                </Section>
              ) : null}
              {l.grammarNote ? (
                <Section title={t('lesson.grammarNote')}>
                  <Card tone="primary" onPress={() => router.push({ pathname: '/grammar/[id]', params: { id: l.grammarNote!.topicId } })} accessibilityLabel={l.grammarNote.title}>
                    <Text variant="bodyStrong">{l.grammarNote.title}</Text>
                    <Text color="textMuted"><InlineMarkdown text={l.grammarNote.summary} /></Text>
                    {l.grammarNote.examples.map((ex, i) => (
                      <View key={i} style={{ marginTop: 6 }}>
                        <Text lang={tLocale} style={{ fontStyle: 'italic' }}>{ex.t}</Text>
                        <Text variant="caption" color="textMuted">{ex.translation}</Text>
                      </View>
                    ))}
                    <Text variant="caption" color="primary" style={{ marginTop: 8 }}>{t('lesson.openGrammar')}</Text>
                  </Card>
                </Section>
              ) : null}
              {l.dialogue ? (
                <Section title={l.dialogue.title || t('lesson.dialogue')}>
                  {l.dialogue.context ? <Text color="textMuted">{l.dialogue.context}</Text> : null}
                  <Card padded>
                    {l.dialogue.lines.map((ln, i) => (
                      <View key={i} style={{ flexDirection: 'row', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                        <Text variant="caption" color="accent" weight="800" style={{ width: 70 }}>{ln.speaker}</Text>
                        <View style={{ flex: 1 }}>
                          <Text lang={tLocale}>{ln.t}</Text>
                          <Text variant="caption" color="textMuted">{ln.translation}</Text>
                        </View>
                        <AudioButton text={ln.t} lang={tLang} />
                      </View>
                    ))}
                  </Card>
                </Section>
              ) : null}
              {l.culturalNote ? <Notice tone="info" icon="globe" title={t('lesson.culturalNote')} message={<InlineMarkdown text={l.culturalNote} />} /> : null}
              {!l.exercises.length ? <EmptyState icon="leaf" title={t('lesson.noExercises')} message={t('lesson.noExercisesBody')} compact /> : null}
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}
