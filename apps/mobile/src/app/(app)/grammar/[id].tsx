import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { InlineMarkdown, Markdown } from '@/components/shared/Markdown';
import { Button, Card, Chip, Icon, QueryView, Screen, Section, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '@/features/exercises/parts/AudioButton';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';

/** Grammar topic: markdown explanation, rules with examples, common mistakes, practice. */
export default function GrammarDetail() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { courseId } = useActiveCourse();
  const [practising, setPractising] = useState(false);
  const q = useQuery({ queryKey: ['grammar', 'detail', id, courseId], enabled: !!id && !!courseId, queryFn: ({ signal }) => api.grammar.get(id!, courseId!, signal) });

  if (practising && q.data?.exercises.length) {
    return <ExercisePlayer exercises={q.data.exercises} title={q.data.title} onFinish={() => setPractising(false)} onExit={() => setPractising(false)} />;
  }
  return (
    <Screen back title={q.data?.title ?? t('grammar.title')} footer={q.data?.exercises.length ? <Button label={t('grammar.practice', { count: q.data.exercises.length })} icon="play" onPress={() => setPractising(true)} /> : undefined}>
      <QueryView query={q}>
        {(g) => {
          const locale = LANGUAGES[g.targetLanguage].locale;
          return (
            <>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                <Chip size="sm" label={g.level} />
                <Chip size="sm" label={g.category} />
                {g.status !== 'published' ? <Chip size="sm" tone="warning" label={t(`contentStatus.${g.status}`)} /> : null}
              </View>
              <Markdown source={g.explanation} />
              {g.rules.map((r, i) => (
                <Card key={i}>
                  <Text variant="subheading">{r.title}</Text>
                  <Markdown source={r.body} />
                  {r.examples.map((ex, j) => (
                    <View key={j} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 }}>
                      <View style={{ flex: 1 }}>
                        <Text lang={locale} style={{ fontStyle: 'italic' }}>{ex.t}</Text>
                        <Text variant="caption" color="textMuted">{ex.translation}</Text>
                      </View>
                      <AudioButton text={ex.t} lang={g.targetLanguage} />
                    </View>
                  ))}
                </Card>
              ))}
              {g.commonMistakes.length ? (
                <Section title={t('grammar.commonMistakes')}>
                  {g.commonMistakes.map((m, i) => (
                    <Card key={i} tone="sunken">
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <Icon name="close" size={18} color={colors.danger} />
                        <Text lang={locale} style={{ textDecorationLine: 'line-through', flex: 1 }}><InlineMarkdown text={m.wrong} /></Text>
                      </View>
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <Icon name="check" size={18} color={colors.success} />
                        <Text lang={locale} variant="bodyStrong" style={{ flex: 1 }}><InlineMarkdown text={m.right} /></Text>
                      </View>
                      <Text variant="caption" color="textMuted"><InlineMarkdown text={m.explanation} /></Text>
                    </Card>
                  ))}
                </Section>
              ) : null}
              {g.related.length ? (
                <Section title={t('grammar.related')}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {g.related.map((r) => <Chip key={r.id} label={r.title} onPress={() => router.push({ pathname: '/grammar/[id]', params: { id: r.id } })} />)}
                  </View>
                </Section>
              ) : null}
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}
