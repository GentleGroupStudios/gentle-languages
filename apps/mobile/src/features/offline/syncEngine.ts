import NetInfo from '@react-native-community/netinfo';
import type { LessonResultDto, SyncOperation } from '@gentle/shared';
import { AppState } from 'react-native';
import { create } from 'zustand';

import { api } from '@/api';
import { queryClient } from '@/api/queryClient';
import { uuid } from '@/lib/uuid';
import { Outbox } from './outbox';
import { storage } from './storage';

export async function getDeviceId(): Promise<string> {
  const existing = await storage.get<string>('device:id');
  if (existing) return existing;
  const id = uuid();
  await storage.set('device:id', id);
  return id;
}

const useOutboxStore = create<{ count: number; lastSyncAt: string | null; lastError: string | null }>()(() => ({ count: 0, lastSyncAt: null, lastError: null }));
export const useOutboxCount = () => useOutboxStore((s) => s.count);
export const useSyncStatus = () => useOutboxStore();

function invalidateFor(op: SyncOperation) {
  switch (op.type) {
    case 'lesson_attempt':
      queryClient.invalidateQueries({ queryKey: ['course'] });
      queryClient.invalidateQueries({ queryKey: ['gamification'] });
      queryClient.invalidateQueries({ queryKey: ['home'] });
      break;
    case 'review_answers':
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      break;
    case 'favorite':
      queryClient.invalidateQueries({ queryKey: ['vocabulary'] });
      break;
    case 'bookmark':
    case 'library_progress':
      queryClient.invalidateQueries({ queryKey: ['library'] });
      queryClient.invalidateQueries({ queryKey: ['course'] });
      break;
    case 'settings':
      queryClient.invalidateQueries({ queryKey: ['me'] });
      break;
  }
}

export const outbox = new Outbox({
  store: storage,
  send: (req) => api.sync(req),
  deviceId: getDeviceId,
  newId: uuid,
  onApplied: (op) => invalidateFor(op),
});

outbox.subscribe((count) => useOutboxStore.setState({ count }));

let retryTimer: ReturnType<typeof setTimeout> | null = null;
let started = false;
let isSignedIn: () => boolean = () => false;

/** Flush now (no-op when offline/signed out); schedules a backoff retry after transient failures. */
export async function syncNow(): Promise<void> {
  if (!isSignedIn()) return;
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  try {
    const r = await outbox.flush();
    if (r.status === 'retry') {
      useOutboxStore.setState({ lastError: r.error });
      retryTimer = setTimeout(() => void syncNow(), r.delayMs);
    } else if (r.status === 'flushed') {
      useOutboxStore.setState({ lastSyncAt: new Date().toISOString(), lastError: null });
    }
  } catch (e) {
    useOutboxStore.setState({ lastError: e instanceof Error ? e.message : 'sync_failed' });
  }
}

/** Start listening for connectivity / foreground events. Idempotent. */
export function startSyncEngine(signedIn: () => boolean) {
  isSignedIn = signedIn;
  void outbox.count().then((count) => useOutboxStore.setState({ count }));
  if (started) return;
  started = true;
  let wasOnline = true;
  NetInfo.addEventListener((s) => {
    const online = s.isConnected !== false && s.isInternetReachable !== false;
    if (online && !wasOnline) void syncNow();
    wasOnline = online;
  });
  AppState.addEventListener('change', (st) => {
    if (st === 'active') void syncNow();
  });
  void syncNow();
}

/** Payload stored for queued lesson / assessment attempts (see contract notes in README). */
export interface QueuedAttemptPayload {
  lessonId: string | null;
  assessmentId?: string | null;
  request: import('@gentle/shared').LessonAttemptRequest;
}

export type SyncedLessonResult = LessonResultDto;
