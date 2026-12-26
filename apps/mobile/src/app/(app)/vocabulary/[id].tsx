import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse, useFavoriteWord, useLang } from '@/api/hooks';
import { Button, Card, Chip, IconButton, ProgressBar, QueryView, Screen, Section, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '@/features/exercises/parts/AudioButton';
import { formatDate } from '@/i18n/format';
import { formatIpa } from '@/lib/text';

/** Word detail. Grammar fields render only when the server provides them for this language. */
export default function VocabularyDetail() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { instruction } = useActiveCourse();
  const favorite = useFavoriteWord();
  const q = useQuery({ queryKey: ['vocabulary', 'detail', id, instruction], enabled: !!id && !!instruction, queryFn: ({ signal }) => api.vocabulary.get(id!, instruction!, signal) });
  const v = q.data;

  return (
    <Screen
      back
      title={v?.text ?? t('vocab.title')}
      right={v ? <IconButton icon="heart" filled={v.favorite} color={v.favorite ? colors.accent : undefined} label={v.favorite ? t('vocab.unfavorite') : t('vocab.favorite')} selected={v.favorite} onPress={() => favorite.mutate({ vocabularyId: v.id, on: !v.favorite }, { onSuccess: () => q.refetch() })} /> : null}>
      <QueryView query={q}>
        {(w) => {
          const locale = LANGUAGES[w.language].locale;
          const forms = Object.entries(w.forms ?? {});
          return (
            <>
              <Card tone="primary">
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text variant="display" lang={locale}>{w.text}</Text>
                    {formatIpa(w.ipa) ? <Text color="textMuted">{formatIpa(w.ipa)}</Text> : null}
                  </View>
                  <AudioButton text={w.text} lang={w.language} />
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  <Chip size="sm" label={w.level} />
                  <Chip size="sm" label={w.pos} />
                  {w.gender ? <Chip size="sm" tone="info" label={t(`grammar.gender.${w.gender}`)} /> : null}
                  {w.register && w.register !== 'neutral' ? <Chip size="sm" tone="accent" label={t(`register.${w.register}`, { defaultValue: w.register })} /> : null}
                  {w.region ? <Chip size="sm" label={w.region} /> : null}
                </View>
              </Card>
              <Section title={t('vocab.meaning')}>
                <Text variant="heading">{w.translation}</Text>
                {w.translations.length > 1 ? <Text color="textMuted">{t('vocab.alsoAccepted')}: {w.translations.slice(1).join(', ')}</Text> : null}
                {w.definition ? <Text lang={locale} style={{ fontStyle: 'italic' }}>{w.definition}</Text> : null}
              </Section>
              {w.plural || w.lemma || forms.length ? (
                <Section title={t('vocab.grammar')}>
                  <Card padded={false}>
                    {w.lemma && w.lemma !== w.text ? <FieldRow label={t('vocab.lemma')} value={w.lemma} locale={locale} /> : null}
                    {w.plural ? <FieldRow label={t('vocab.plural')} value={w.plural} locale={locale} /> : null}
                    {forms.map(([k, val]) => <FieldRow key={k} label={t(`forms.${k}`, { defaultValue: k })} value={val} locale={locale} />)}
                  </Card>
                </Section>
              ) : null}
              {w.example ? (
                <Section title={t('vocab.example')}>
                  <Card tone="sunken">
                    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                      <Text lang={locale} style={{ flex: 1, fontStyle: 'italic' }}>{w.example}</Text>
                      <AudioButton text={w.example} lang={w.language} />
                    </View>
                    {w.exampleTranslation ? <Text variant="caption" color="textMuted">{w.exampleTranslation}</Text> : null}
                  </Card>
                </Section>
              ) : null}
              {w.synonyms.length || w.antonyms.length ? (
                <Section title={t('vocab.related')}>
                  {w.synonyms.length ? <Text><Text variant="bodyStrong">{t('vocab.synonyms')}: </Text><Text lang={locale}>{w.synonyms.join(', ')}</Text></Text> : null}
                  {w.antonyms.length ? <Text><Text variant="bodyStrong">{t('vocab.antonyms')}: </Text><Text lang={locale}>{w.antonyms.join(', ')}</Text></Text> : null}
                </Section>
              ) : null}
              {w.notes ? <Card tone="warning"><Text variant="bodyStrong">{t('vocab.notes')}</Text><Text>{w.notes}</Text></Card> : null}
              {w.progress ? (
                <Section title={t('vocab.progress')}>
                  <ProgressBar value={w.progress.mastery} label={t('vocab.mastery')} />
                  <Text variant="caption" color="textMuted">{t(`srsState.${w.progress.state}`)} · {t('vocab.correctIncorrect', { correct: w.progress.correct, incorrect: w.progress.incorrect })}</Text>
                  {w.progress.nextReviewAt ? <Text variant="caption" color="textMuted">{t('vocab.nextReview', { date: formatDate(w.progress.nextReviewAt, lang) })}</Text> : null}
                </Section>
              ) : null}
              {w.lessonId ? <Button variant="secondary" icon="learn" label={t('vocab.openLesson')} onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: w.lessonId! } })} /> : null}
            </>
          );
        }}
      </QueryView>
    </Screen>
  );
}

function FieldRow({ label, value, locale }: { label: string; value: string; locale: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', padding: 12, gap: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <Text color="textMuted" style={{ width: 130 }}>{label}</Text>
      <Text lang={locale} variant="bodyStrong" style={{ flex: 1 }}>{value}</Text>
    </View>
  );
}
