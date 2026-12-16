import type { CefrLevel, VocabularySummaryDto } from '@gentle/shared';
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse, useFavoriteWord } from '@/api/hooks';
import { Chip, EmptyState, ErrorState, Icon, IconButton, ProgressBar, Screen, SkeletonList, Text, TextField } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { CEFR_LEVELS, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';

const ROW_HEIGHT = 72;

/** Virtualized vocabulary list with search, level / topic / favourites filters. */
export default function VocabularyList() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { target, instruction } = useActiveCourse();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [level, setLevel] = useState<CefrLevel | undefined>();
  const [topic, setTopic] = useState<string | undefined>();
  const [favorites, setFavorites] = useState(false);
  const favorite = useFavoriteWord();
  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);

  const topics = useQuery({ queryKey: ['vocabulary', 'topics', target], enabled: !!target, queryFn: ({ signal }) => api.vocabulary.topics(target!, signal), staleTime: 3600_000 });
  const q = useInfiniteQuery({
    queryKey: ['vocabulary', 'list', target, instruction, level, topic, favorites, debounced],
    enabled: !!target && !!instruction,
    initialPageParam: 1,
    placeholderData: keepPreviousData,
    queryFn: ({ pageParam, signal }) => api.vocabulary.list({ lang: target!, instruction: instruction!, level, topic, favorites: favorites || undefined, q: debounced || undefined, page: pageParam, pageSize: 50 }, signal),
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  });
  const items = q.data?.pages.flatMap((p) => p.items) ?? [];
  const total = q.data?.pages[0]?.totalCount ?? 0;
  const locale = target ? LANGUAGES[target].locale : undefined;

  const renderItem = ({ item }: { item: VocabularySummaryDto }) => (
    <Pressable
      onPress={() => router.push({ pathname: '/vocabulary/[id]', params: { id: item.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${item.text}, ${item.translation}, ${item.level}`}
      style={(s) => [{ height: ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: colors.border }, (s as InteractionState).hovered ? { backgroundColor: colors.surfaceAlt } : null, focusRing(s as InteractionState, colors)]}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyStrong" lang={locale} numberOfLines={1}>
          {item.text}
          {item.gender ? <Text variant="caption" color="textMuted">  {t(`grammar.genderShort.${item.gender}`)}</Text> : null}
        </Text>
        <Text variant="caption" color="textMuted" numberOfLines={1}>{item.translation} · {item.pos}</Text>
        {item.mastery !== null ? <ProgressBar value={item.mastery} label={t('vocab.mastery')} height={4} style={{ width: 120 }} /> : null}
      </View>
      <Chip size="sm" label={item.level} />
      <IconButton icon="heart" filled={item.favorite} color={item.favorite ? colors.accent : colors.textSubtle} label={item.favorite ? t('vocab.unfavorite') : t('vocab.favorite')} selected={item.favorite} onPress={() => favorite.mutate({ vocabularyId: item.id, on: !item.favorite })} size={20} />
    </Pressable>
  );

  return (
    <Screen back title={t('vocab.title')} subtitle={q.data ? t('vocab.count', { count: total }) : undefined} scroll={false}>
      <View style={{ gap: 10, paddingBottom: 8 }}>
        <TextField label={t('vocab.search')} hideLabel placeholder={t('vocab.searchPlaceholder')} icon="search" value={query} onChangeText={setQuery} autoCapitalize="none" autoCorrect={false} returnKeyType="search" {...({ lang: locale } as object)} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          <Chip label={t('vocab.favorites')} icon="heart" selected={favorites} onPress={() => setFavorites((f) => !f)} />
          {CEFR_LEVELS.map((l) => <Chip key={l} label={l} selected={level === l} onPress={() => setLevel(level === l ? undefined : l)} />)}
        </ScrollView>
        {topics.data?.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {topics.data.map((tp) => <Chip key={tp} size="sm" label={tp} selected={topic === tp} onPress={() => setTopic(topic === tp ? undefined : tp)} />)}
          </ScrollView>
        ) : null}
      </View>
      {q.isPending ? <SkeletonList rows={6} card={false} /> : q.error && !q.data ? <ErrorState error={q.error} onRetry={() => q.refetch()} /> : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          getItemLayout={(_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index })}
          initialNumToRender={15}
          windowSize={7}
          removeClippedSubviews
          keyboardShouldPersistTaps="handled"
          onEndReached={() => q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage()}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<EmptyState icon="search" title={t('vocab.emptyTitle')} message={debounced || level || topic || favorites ? t('vocab.emptyFiltered') : t('vocab.emptyBody')} />}
          ListFooterComponent={q.isFetchingNextPage ? <View style={{ padding: 16, alignItems: 'center' }}><Icon name="dot" color={colors.textSubtle} /></View> : undefined}
        />
      )}
    </Screen>
  );
}
