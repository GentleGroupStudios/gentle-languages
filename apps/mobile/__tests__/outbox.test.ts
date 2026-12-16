import type { SyncRequest, SyncResponse } from '@gentle/shared';

import { ApiError, NetworkError } from '@/api/errors';
import { createMemoryStore } from '@/features/offline/kv';
import { backoffDelay, Outbox } from '@/features/offline/outbox';

let n = 0;
const make = (send: (req: SyncRequest) => Promise<SyncResponse>, onApplied = jest.fn()) =>
  new Outbox({ store: createMemoryStore(), send, deviceId: async () => 'device-1', newId: () => `op-${++n}`, onApplied });

const ok = (req: SyncRequest, status: 'applied' | 'duplicate' | 'rejected' = 'applied'): SyncResponse => ({
  serverTime: new Date().toISOString(),
  results: req.operations.map((o) => ({ id: o.id, status, error: status === 'rejected' ? 'validation_failed' : undefined, result: null })),
});

describe('Outbox', () => {
  it('enqueues idempotently by id and flushes in order', async () => {
    const sent: SyncRequest[] = [];
    const box = make(async (req) => {
      sent.push(req);
      return ok(req);
    });
    await box.enqueue('favorite', { vocabularyId: 'v1', favorite: true }, 'fixed-id');
    await box.enqueue('favorite', { vocabularyId: 'v1', favorite: false }, 'fixed-id');
    await box.enqueue('settings', { dailyGoalMinutes: 10 });
    expect(await box.count()).toBe(2);

    const res = await box.flush();
    expect(res).toEqual({ status: 'flushed', applied: 2, rejected: 0 });
    expect(sent).toHaveLength(1);
    expect(sent[0].deviceId).toBe('device-1');
    expect(sent[0].operations.find((o) => o.id === 'fixed-id')?.payload).toEqual({ vocabularyId: 'v1', favorite: false });
    expect(await box.count()).toBe(0);
  });

  it('keeps operations queued and backs off on network or server errors', async () => {
    let fail: Error | null = new NetworkError('offline');
    const box = make(async (req) => {
      if (fail) throw fail;
      return ok(req);
    });
    await box.enqueue('review_answers', { answers: [] });

    const r1 = await box.flush();
    expect(r1).toMatchObject({ status: 'retry', error: 'network', attempt: 1, delayMs: backoffDelay(1) });
    fail = new ApiError({ title: 'Unavailable', status: 503, code: 'internal_error' });
    const r2 = await box.flush();
    expect(r2).toMatchObject({ status: 'retry', error: 'server', attempt: 2, delayMs: backoffDelay(2) });
    expect(await box.count()).toBe(1);

    fail = null;
    expect(await box.flush()).toEqual({ status: 'flushed', applied: 1, rejected: 0 });
    expect(box.consecutiveFailures).toBe(0);
  });

  it('drops duplicates (already applied server-side) and parks rejected operations', async () => {
    const onApplied = jest.fn();
    let mode: 'duplicate' | 'rejected' = 'duplicate';
    const box = make(async (req) => ok(req, mode), onApplied);
    await box.enqueue('lesson_attempt', { lessonId: 'l1', request: {} }, 'attempt-1');
    expect(await box.flush()).toEqual({ status: 'flushed', applied: 1, rejected: 0 });
    expect(onApplied).toHaveBeenCalledTimes(1);

    mode = 'rejected';
    await box.enqueue('bookmark', { lessonId: 'l1', courseId: 'de-en', bookmarked: true });
    expect(await box.flush()).toEqual({ status: 'flushed', applied: 0, rejected: 1 });
    expect(await box.count()).toBe(0);
    expect(await box.rejected()).toEqual([expect.objectContaining({ type: 'bookmark', error: 'validation_failed' })]);
    await box.clearRejected();
    expect(await box.rejected()).toEqual([]);
  });

  it('is single-flight: concurrent flushes share one request', async () => {
    const send = jest.fn(async (req: SyncRequest) => {
      await new Promise((r) => setTimeout(r, 5));
      return ok(req);
    });
    const box = make(send);
    await box.enqueue('settings', { theme: 'dark' });
    await Promise.all([box.flush(), box.flush(), box.flush()]);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('caps the backoff at five minutes', () => {
    expect(backoffDelay(1)).toBe(2000);
    expect(backoffDelay(3)).toBe(8000);
    expect(backoffDelay(30)).toBe(5 * 60 * 1000);
  });
});
