import type { SyncOperation, SyncOperationType, SyncRequest, SyncResponse } from '@gentle/shared';

import { ApiError, NetworkError } from '@/api/errors';
import type { KeyValueStore } from './kv';

const PREFIX = 'outbox:';
const REJECTED = 'outbox-rejected:';
const BATCH = 50;

export interface OutboxDeps {
  store: KeyValueStore;
  send: (req: SyncRequest) => Promise<SyncResponse>;
  deviceId: () => Promise<string>;
  newId: () => string;
  now?: () => Date;
  /** called with each applied/duplicate result (e.g. to invalidate queries) */
  onApplied?: (op: SyncOperation, result: SyncResponse['results'][number]) => void;
}

export type FlushResult =
  | { status: 'idle' }
  | { status: 'flushed'; applied: number; rejected: number }
  | { status: 'retry'; error: 'network' | 'server'; attempt: number; delayMs: number };

/** Exponential backoff with cap: 2s, 4s, 8s … 5 min. */
export const backoffDelay = (attempt: number) => Math.min(2000 * 2 ** Math.max(0, attempt - 1), 5 * 60 * 1000);

const keyFor = (op: SyncOperation) => `${PREFIX}${String(Date.parse(op.occurredAt) || 0).padStart(14, '0')}:${op.id}`;

/**
 * Durable queue of offline mutations, flushed through POST /sync. Every operation carries a client UUID,
 * so a replay after a lost response is answered with `duplicate` by the server and simply dropped here.
 */
export class Outbox {
  private flushing: Promise<FlushResult> | null = null;
  private failures = 0;
  private listeners = new Set<(count: number) => void>();

  constructor(private readonly deps: OutboxDeps) {}

  subscribe(fn: (count: number) => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private async emit() {
    const n = await this.count();
    this.listeners.forEach((l) => l(n));
  }

  async enqueue(type: SyncOperationType, payload: unknown, id?: string): Promise<SyncOperation> {
    const op: SyncOperation = { id: id ?? this.deps.newId(), type, occurredAt: (this.deps.now?.() ?? new Date()).toISOString(), payload };
    // idempotent enqueue: an op with the same id replaces the previous one
    const existing = (await this.pending()).find((o) => o.id === op.id);
    if (existing) await this.deps.store.delete(keyFor(existing));
    await this.deps.store.set(keyFor(op), op);
    await this.emit();
    return op;
  }

  async pending(): Promise<SyncOperation[]> {
    return (await this.deps.store.entries<SyncOperation>(PREFIX)).map(([, v]) => v);
  }

  async count() {
    return (await this.deps.store.entries(PREFIX)).length;
  }

  async rejected(): Promise<(SyncOperation & { error?: string })[]> {
    return (await this.deps.store.entries<SyncOperation & { error?: string }>(REJECTED)).map(([, v]) => v);
  }

  /** Forget changes the server refused (shown to the user on the downloads screen). */
  async clearRejected() {
    for (const [k] of await this.deps.store.entries(REJECTED)) await this.deps.store.delete(k);
  }

  get consecutiveFailures() {
    return this.failures;
  }

  /** Send everything queued. Single-flight; safe to call often. */
  flush(): Promise<FlushResult> {
    if (!this.flushing) {
      this.flushing = this.doFlush().finally(() => {
        this.flushing = null;
      });
    }
    return this.flushing;
  }

  private async doFlush(): Promise<FlushResult> {
    let ops = await this.pending();
    if (!ops.length) return { status: 'idle' };
    let applied = 0;
    let rejected = 0;
    const deviceId = await this.deps.deviceId();
    while (ops.length) {
      const batch = ops.slice(0, BATCH);
      let res: SyncResponse;
      try {
        res = await this.deps.send({ deviceId, operations: batch });
      } catch (e) {
        const retryable = e instanceof NetworkError || (e instanceof ApiError && (e.status >= 500 || e.status === 429));
        if (!retryable) throw e;
        this.failures += 1;
        return { status: 'retry', error: e instanceof NetworkError ? 'network' : 'server', attempt: this.failures, delayMs: backoffDelay(this.failures) };
      }
      this.failures = 0;
      const byId = new Map(res.results.map((r) => [r.id, r]));
      for (const op of batch) {
        const r = byId.get(op.id);
        if (!r) continue; // not processed by the server — stays queued for the next flush
        await this.deps.store.delete(keyFor(op));
        if (r.status === 'rejected') {
          rejected++;
          await this.deps.store.set(`${REJECTED}${op.id}`, { ...op, error: r.error });
        } else {
          applied++;
          this.deps.onApplied?.(op, r);
        }
      }
      const unprocessed = batch.filter((op) => !byId.has(op.id));
      ops = ops.slice(BATCH);
      if (unprocessed.length === batch.length) break; // avoid a hot loop if the server ignores the batch
    }
    await this.emit();
    return { status: 'flushed', applied, rejected };
  }
}
