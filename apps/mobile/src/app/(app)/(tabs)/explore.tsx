import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { Illustration, type IllustrationName } from '@/components/brand';
import { Card, Chip, EmptyState, ErrorState, ListGroup, ListRow, Screen, Section, SkeletonList, Text, TextField } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { AudioButton } from '@/features/exercises/parts/AudioButton';

/** Explore tab: dictionary search plus the libraries (reading, listening, grammar, vocabulary). */
export default function ExploreTab() {
  const { t } = useTranslation();
  const { courseId, target, instruction } = useActiveCourse();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    const h = setTimeout(() => setDebounced(query.trim()), 350);
    return () => clearTimeout(h);
  }, [query]);

  const from = reverse ? instruction : target;
  const to = reverse ? target : instruction;
  const dict = useQuery({
    queryKey: ['dictionary', from, to, debounced],
    enabled: !!from && !!to && debounced.length >= 2,
    queryFn: ({ signal }) => api.dictionary(from!, to!, debounced, signal),
    staleTime: 10 * 60_000,
  });

  if (!courseId || !target || !instruction) {
    return <Screen header={false} tabRoot><EmptyState icon="explore" title={t('home.noCourseTitle')} actionLabel={t('home.chooseCourse')} onAction={() => router.push('/courses')} /></Screen>;
  }

  const tiles: { art: IllustrationName; title: string; sub: string; go: () => void }[] = [
    { art: 'spot-letter', title: t('library.reading'), sub: t('explore.readingSub'), go: () => router.push('/reading') },
    { art: 'spot-teacup', title: t('library.listening'), sub: t('explore.listeningSub'), go: () => router.push('/listening') },
    { art: 'spot-map', title: t('grammar.title'), sub: t('explore.grammarSub'), go: () => router.push('/grammar') },
    { art: 'spot-postcard', title: t('vocab.title'), sub: t('explore.vocabSub'), go: () => router.push('/vocabulary') },
  ];

  return (
    <Screen header={false} tabRoot>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 14 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="title" accessibilityRole="header">{t('tabs.explore')}</Text>
          <Text color="textMuted">{t('explore.subtitle')}</Text>
        </View>
        <Illustration name="spot-map" width={64} />
      </View>

      <Section title={t('explore.dictionary')}>
        <TextField
          label={t('explore.searchLabel', { lang: LANGUAGES[from!].nativeName })}
          hideLabel
          icon="search"
          value={query}
          onChangeText={setQuery}
          placeholder={t('explore.searchPlaceholder', { lang: LANGUAGES[from!].nativeName })}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          {...({ lang: LANGUAGES[from!].locale } as object)}
        />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Chip role="radio" selected={!reverse} label={`${LANGUAGES[target].nativeName} → ${LANGUAGES[instruction].nativeName}`} onPress={() => setReverse(false)} />
          <Chip role="radio" selected={reverse} label={`${LANGUAGES[instruction].nativeName} → ${LANGUAGES[target].nativeName}`} onPress={() => setReverse(true)} />
        </View>
        {debounced.length < 2 ? null : dict.isPending ? <SkeletonList rows={2} /> : dict.error ? <ErrorState error={dict.error} onRetry={() => dict.refetch()} compact /> : !dict.data?.length ? (
          <EmptyState compact icon="search" title={t('explore.noResults', { q: debounced })} />
        ) : (
          dict.data.slice(0, 20).map((e) => (
            <Card key={e.vocabularyId + e.text} onPress={() => router.push({ pathname: '/vocabulary/[id]', params: { id: e.vocabularyId } })} accessibilityLabel={`${e.text}: ${e.meanings.map((m) => m.translation).join(', ')}`}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Text variant="target" style={{ fontSize: 21, lineHeight: 28 }} lang={LANGUAGES[e.language].locale}>{e.text}</Text>
                    <Chip size="sm" label={e.level} />
                    {e.pos ? <Text variant="caption" color="textSubtle">{t(`pos.${e.pos}`, { defaultValue: e.pos })}</Text> : null}
                  </View>
                  {e.meanings.slice(0, 3).map((m, i) => (
                    <Text key={i} color="textMuted">{i + 1}. {m.translation}{m.alternatives.length ? ` · ${m.alternatives.join(', ')}` : ''}</Text>
                  ))}
                </View>
                <AudioButton text={e.text} lang={e.language} />
              </View>
            </Card>
          ))
        )}
      </Section>

      <Section title={t('explore.libraries')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {tiles.map((x) => (
            <Card key={x.title} onPress={x.go} style={{ flexGrow: 1, flexBasis: 150 }} accessibilityLabel={x.title}>
              <View style={{ gap: 6 }}>
                <Illustration name={x.art} width={60} style={{ marginLeft: -6, marginTop: -4 }} />
                <Text variant="bodyStrong">{x.title}</Text>
                <Text variant="caption" color="textMuted">{x.sub}</Text>
              </View>
            </Card>
          ))}
        </View>
      </Section>

      <ListGroup>
        <ListRow icon="download" title={t('downloads.title')} subtitle={t('explore.downloadsSub')} onPress={() => router.push('/downloads')} />
        <ListRow icon="globe" title={t('courses.title')} subtitle={t('explore.coursesSub')} onPress={() => router.push('/courses')} />
      </ListGroup>
    </Screen>
  );
}
