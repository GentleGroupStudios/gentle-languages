import { api } from '@/api';
import { createDownloads } from './downloads';
import { createLocalSrs } from './srs';
import { storage } from './storage';

export const downloads = createDownloads(storage, () => api);
export const localSrs = createLocalSrs(storage);
export { storage } from './storage';
export { outbox, syncNow, startSyncEngine, useOutboxCount, useSyncStatus, getDeviceId } from './syncEngine';
export { useIsOnline, isOnlineNow } from './connectivity';
export { useDownloadProgress, type DownloadRecord } from './downloads';
