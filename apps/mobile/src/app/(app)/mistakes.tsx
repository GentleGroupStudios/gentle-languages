import type { MistakeDto } from '@gentle/shared';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse, useLang } from '@/api/hooks';
import { Button, Card, Chip, EmptyState, ErrorState, Screen, SkeletonList, Text, toast } from '@/components/ui';
import { formatRelative } from '@/i18n/format';
import { useIsOnline } from '@/features/offline';

/** Mistakes review: everything answered wrong, with the correct answer; practise them or mark as resolved. */
export default function Mistakes() {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const { courseId } = useActiveCourse();
  const q = useInfiniteQuery({
    queryKey: ['mistakes', courseId],
    enabled: !!courseId,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) => api.practice.mistakes(courseId!, pageParam, signal),
    getNextPageParam: (last) => (last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined),
  });
  const resolve = useMutation({
    mutationFn: (id: string) => api.practice.resolveMistake(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['mistakes'] });
      void qc.invalidateQueries({ queryKey: ['practice'] });
      toast(t('mistakes.resolved'), 'success');
    },
  });
  const items = (q.data?.pages.flatMap((p) => p.items) ?? []).filter((m) => !m.resolved);

  const renderItem = ({ item }: { item: MistakeDto }) => (
    <Card style={{ marginBottom: 10 }}>
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          <Chip size="sm" label={t(`skills.${item.skill}`)} />
          {item.count > 1 ? <Chip size="sm" tone="accent" label={t('mistakes.times', { count: item.count })} /> : null}
          <Text variant="caption" color="textSubtle">{formatRelative(item.occurredAt, lang)}</Text>
        </View>
        <Text variant="bodyStrong">{item.prompt}</Text>
        <Text color="danger" style={{ textDecorationLine: 'line-through' }}>{item.yourAnswer || '—'}</Text>
        {item.correctAnswer ? <Text color="success" variant="bodyStrong">{item.correctAnswer}</Text> : null}
        <Button size="sm" variant="ghost" label={t('mistakes.markResolved')} onPress={() => resolve.mutate(item.id)} disabled={!online} style={{ alignSelf: 'flex-start' }} />
      </View>
    </Card>
  );

  return (
    <Screen back title={t('mistakes.title')} scroll={false} footer={items.length ? <Button label={t('mistakes.practiceAll')} size="lg" onPress={() => router.push({ pathname: '/practice/session', params: { skill: 'mistakes' } })} /> : undefined}>
      {q.isPending ? <SkeletonList /> : q.error && !q.data ? <ErrorState error={q.error} onRetry={() => q.refetch()} /> : (
        <FlatList
          data={items}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 24 }}
          onEndReached={() => q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage()}
          onEndReachedThreshold={0.4}
          ListHeaderComponent={<Text color="textMuted" style={{ marginBottom: 12 }}>{t('mistakes.intro')}</Text>}
          ListEmptyComponent={<EmptyState icon="check" title={t('mistakes.emptyTitle')} message={t('mistakes.emptyBody')} />}
          ListFooterComponent={q.isFetchingNextPage ? <SkeletonList rows={1} /> : undefined}
        />
      )}
    </Screen>
  );
}
