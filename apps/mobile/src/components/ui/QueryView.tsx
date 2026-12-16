import type { ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';

import { SkeletonList } from './Skeleton';
import { ErrorState } from './States';

interface QueryViewProps<T> {
  query: Pick<UseQueryResult<T>, 'data' | 'error' | 'isPending' | 'refetch'>;
  children: (data: T) => ReactNode;
  loading?: ReactNode;
  /** rendered when `isEmpty(data)` */
  empty?: ReactNode;
  isEmpty?: (data: T) => boolean;
  compact?: boolean;
}

/** Renders loading / error (with retry, offline-aware) / empty / data states for a TanStack query. */
export function QueryView<T>({ query, children, loading, empty, isEmpty, compact }: QueryViewProps<T>) {
  if (query.isPending) return <>{loading ?? <SkeletonList />}</>;
  if (query.error && query.data === undefined) return <ErrorState error={query.error} onRetry={() => query.refetch()} compact={compact} />;
  const data = query.data as T;
  if (empty && isEmpty?.(data)) return <>{empty}</>;
  return <>{children(data)}</>;
}
