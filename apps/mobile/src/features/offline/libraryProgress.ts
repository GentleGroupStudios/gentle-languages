import type { LibraryProgressRequest } from '@gentle/shared';

import { api } from '@/api';
import { isNetworkError } from '@/api/errors';
import { uuid } from '@/lib/uuid';
import { outbox } from './syncEngine';

/** Save reading/listening progress or bookmark; queued for /sync when offline. */
export async function saveLibraryProgress(id: string, body: Omit<LibraryProgressRequest, 'idempotencyKey'>) {
  const req: LibraryProgressRequest = { ...body, idempotencyKey: uuid() };
  try {
    await api.library.progress(id, req);
  } catch (e) {
    if (!isNetworkError(e)) throw e;
    await outbox.enqueue('library_progress', { itemId: id, ...req }, req.idempotencyKey);
  }
}
