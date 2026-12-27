import type { CefrLevel, LibraryItemSummaryDto } from '@gentle/shared';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { PageIntro } from '@/components/brand';
import { Card, Chip, EmptyState, ErrorState, Icon, ProgressBar, SkeletonList, Text } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';

/** Paged reading / listening library with level filter. */
export function LibraryList({ kind }: { kind: 'reading' | 'listening' }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { courseId } = useActiveCourse();
  const [level, setLevel] = useState<CefrLevel | undefined>();
  const q = useInfiniteQuery({
    queryKey: ['library', kind, courseId, level],
    enabled: !!courseId,
    initialPageParam: 1,
    placeholderData: keepPreviousData,
    queryFn: ({ pageParam, signal }) => api.library.list({ courseId: courseId!, kind, level, page: pageParam }, signal),
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  });
  const items = q.data?.pages.flatMap((p) => p.items) ?? [];
  const open = (it: LibraryItemSummaryDto) => router.push(kind === 'reading' ? { pathname: '/reading/[id]', params: { id: it.id } } : { pathname: '/listening/[id]', params: { id: it.id } });

  return (
    <View style={{ flex: 1, gap: 10 }}>
      <PageIntro art={kind === 'reading' ? 'spot-letter' : 'spot-teacup'} artWidth={64} lead={t(kind === 'reading' ? 'explore.readingSub' : 'explore.listeningSub')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} style={{ flexGrow: 0 }}>
        {CEFR_LEVELS.map((l) => <Chip key={l} label={l} selected={level === l} onPress={() => setLevel(level === l ? undefined : l)} />)}
      </ScrollView>
      {q.isPending ? <SkeletonList /> : q.error && !q.data ? <ErrorState error={q.error} onRetry={() => q.refetch()} /> : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
          onEndReached={() => q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage()}
          onEndReachedThreshold={0.5}
          renderItem={({ item }) => (
            <Card onPress={() => open(item)} accessibilityLabel={`${item.title}, ${item.level}, ${t('common.minutes', { count: item.estimatedMinutes })}`}>
              <View style={{ gap: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Icon name={kind === 'reading' ? 'book' : 'headphones'} color={colors.primary} />
                  <Text variant="bodyStrong" style={{ flex: 1 }}>{item.title}</Text>
                  {item.bookmarked ? <Icon name="bookmark" filled size={18} color={colors.accent} accessibilityLabel={t('lesson.bookmarked')} /> : null}
                  {item.completed ? <Icon name="check" size={18} color={colors.success} accessibilityLabel={t('library.completed')} /> : null}
                </View>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  <Chip size="sm" label={item.level} />
                  <Chip size="sm" label={t(`library.genre.${item.genre}`, { defaultValue: item.genre })} />
                  <Chip size="sm" icon="clock" label={t('common.minutesShort', { count: item.estimatedMinutes })} />
                </View>
                {item.progressPercent > 0 && !item.completed ? <ProgressBar value={item.progressPercent / 100} label={t('library.progress')} height={5} /> : null}
              </View>
            </Card>
          )}
          ListEmptyComponent={<EmptyState icon={kind === 'reading' ? 'book' : 'headphones'} title={t('library.emptyTitle')} message={t('library.emptyBody')} />}
        />
      )}
    </View>
  );
}
