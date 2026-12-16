import * as SQLite from 'expo-sqlite';

import { byteLength, type KeyValueStore } from './kv';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function db() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const d = await SQLite.openDatabaseAsync('gentle-offline.db');
      await d.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL, size INTEGER NOT NULL, updated_at INTEGER NOT NULL);
      `);
      return d;
    })();
  }
  return dbPromise;
}

const like = (prefix: string) => `${prefix.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

/** Native offline store backed by expo-sqlite. */
export const storage: KeyValueStore = {
  async get<T>(key: string) {
    const row = await (await db()).getFirstAsync<{ value: string }>('SELECT value FROM kv WHERE key = ?', key);
    return row ? (JSON.parse(row.value) as T) : null;
  },
  async set(key, value) {
    const json = JSON.stringify(value);
    await (await db()).runAsync(
      'INSERT INTO kv (key, value, size, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, size = excluded.size, updated_at = excluded.updated_at',
      key, json, byteLength(json), Date.now(),
    );
  },
  async delete(key) {
    await (await db()).runAsync('DELETE FROM kv WHERE key = ?', key);
  },
  async deletePrefix(prefix) {
    await (await db()).runAsync("DELETE FROM kv WHERE key LIKE ? ESCAPE '\\'", like(prefix));
  },
  async entries<T>(prefix: string) {
    const rows = await (await db()).getAllAsync<{ key: string; value: string }>(
      "SELECT key, value FROM kv WHERE key LIKE ? ESCAPE '\\' ORDER BY key", like(prefix));
    return rows.map((r) => [r.key, JSON.parse(r.value) as T] as [string, T]);
  },
  async sizeOf(prefix) {
    const row = await (await db()).getFirstAsync<{ total: number | null }>(
      "SELECT SUM(size) AS total FROM kv WHERE key LIKE ? ESCAPE '\\'", like(prefix));
    return row?.total ?? 0;
  },
  async clear() {
    await (await db()).runAsync('DELETE FROM kv');
  },
};
