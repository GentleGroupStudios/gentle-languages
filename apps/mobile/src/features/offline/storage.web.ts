import { byteLength, createMemoryStore, type KeyValueStore } from './kv';

/** Web offline store backed by IndexedDB (falls back to memory when IndexedDB is unavailable, e.g. private mode). */
const DB_NAME = 'gentle-offline';
const STORE = 'kv';

let dbPromise: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T> {
  return open().then(
    (d) =>
      new Promise<T>((resolve, reject) => {
        const t = d.transaction(STORE, mode);
        const req = fn(t.objectStore(STORE));
        t.oncomplete = () => resolve(req ? req.result : (undefined as T));
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      }),
  );
}

const range = (prefix: string) => IDBKeyRange.bound(prefix, `${prefix}￿`);

function createIdbStore(): KeyValueStore {
  return {
    async get<T>(key: string) {
      const v = await tx<string | undefined>('readonly', (s) => s.get(key) as IDBRequest<string | undefined>);
      return v === undefined ? null : (JSON.parse(v) as T);
    },
    async set(key, value) {
      await tx('readwrite', (s) => s.put(JSON.stringify(value), key));
    },
    async delete(key) {
      await tx('readwrite', (s) => s.delete(key));
    },
    async deletePrefix(prefix) {
      await tx('readwrite', (s) => s.delete(range(prefix)));
    },
    async entries<T>(prefix: string) {
      const [keys, values] = await Promise.all([
        tx<IDBValidKey[]>('readonly', (s) => s.getAllKeys(range(prefix))),
        tx<string[]>('readonly', (s) => s.getAll(range(prefix)) as IDBRequest<string[]>),
      ]);
      return keys.map((k, i) => [String(k), JSON.parse(values[i]) as T] as [string, T]);
    },
    async sizeOf(prefix) {
      const values = await tx<string[]>('readonly', (s) => s.getAll(range(prefix)) as IDBRequest<string[]>);
      return values.reduce((n, v) => n + byteLength(v), 0);
    },
    async clear() {
      await tx('readwrite', (s) => s.clear());
    },
  };
}

export const storage: KeyValueStore =
  typeof indexedDB !== 'undefined' ? createIdbStore() : createMemoryStore();
