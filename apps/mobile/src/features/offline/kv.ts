/**
 * Minimal persistent key–value store used for offline data (chapter packages, outbox, caches).
 * Implementations: SQLite (native, storage.ts), IndexedDB (web, storage.web.ts), memory (tests).
 */
export interface KeyValueStore {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<void>;
  deletePrefix(prefix: string): Promise<void>;
  entries<T>(prefix: string): Promise<[string, T][]>;
  /** approximate bytes used by values under prefix */
  sizeOf(prefix: string): Promise<number>;
  clear(): Promise<void>;
}

export const byteLength = (s: string) => {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    n += c < 0x80 ? 1 : c < 0x800 ? 2 : c >= 0xd800 && c <= 0xdbff ? (i++, 4) : 3;
  }
  return n;
};

export function createMemoryStore(): KeyValueStore {
  const m = new Map<string, string>();
  return {
    async get<T>(k: string) { const v = m.get(k); return v === undefined ? null : (JSON.parse(v) as T); },
    async set(k, v) { m.set(k, JSON.stringify(v)); },
    async delete(k) { m.delete(k); },
    async deletePrefix(p) { for (const k of [...m.keys()]) if (k.startsWith(p)) m.delete(k); },
    async entries<T>(p: string) {
      return [...m.entries()].filter(([k]) => k.startsWith(p)).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, JSON.parse(v) as T] as [string, T]);
    },
    async sizeOf(p) { let n = 0; for (const [k, v] of m) if (k.startsWith(p)) n += byteLength(v); return n; },
    async clear() { m.clear(); },
  };
}
