import type { CefrLevel, ChapterPackageDto, ContentManifestDto, LessonDto } from '@gentle/shared';
import { create } from 'zustand';

import type { Endpoints } from '@/api/endpoints';
import { cacheAudio, removeAudio } from './audioCache';
import type { KeyValueStore } from './kv';

export interface DownloadRecord {
  courseId: string;
  chapterId: string;
  level: CefrLevel;
  title: string | null;
  version: string;
  lessonIds: string[];
  audio: string[];
  audioCached: number;
  audioBytes: number;
  sizeBytes: number;
  downloadedAt: string;
}

const recKey = (courseId: string, chapterId: string) => `dl:${courseId}:${chapterId}`;
const lessonKey = (courseId: string, lessonId: string) => `lsn:${courseId}:${lessonId}`;

/**
 * Chapter downloads: GET /content/chapters/{id} → every lesson stored individually for O(1) offline lookup,
 * plus (native) the referenced audio files. Versions are compared with GET /content/manifest.
 */
export function createDownloads(store: KeyValueStore, endpoints: () => Endpoints) {
  return {
    async list(courseId?: string): Promise<DownloadRecord[]> {
      const rows = await store.entries<DownloadRecord>(courseId ? `dl:${courseId}:` : 'dl:');
      return rows.map(([, v]) => v).sort((a, b) => a.chapterId.localeCompare(b.chapterId));
    },
    async get(courseId: string, chapterId: string) {
      return store.get<DownloadRecord>(recKey(courseId, chapterId));
    },
    async lesson(courseId: string, lessonId: string): Promise<LessonDto | null> {
      return store.get<LessonDto>(lessonKey(courseId, lessonId));
    },
    async savePackage(pkg: ChapterPackageDto, meta: { level: CefrLevel; title: string | null }, onProgress?: (p: number) => void): Promise<DownloadRecord> {
      let size = 0;
      for (const l of pkg.lessons) {
        await store.set(lessonKey(pkg.courseId, l.id), l);
        size += JSON.stringify(l).length;
      }
      let cached = 0;
      let audioBytes = 0;
      for (let i = 0; i < pkg.audio.length; i++) {
        const r = await cacheAudio(pkg.audio[i]);
        if (r) {
          cached++;
          audioBytes += r.bytes;
        }
        onProgress?.(0.5 + (0.5 * (i + 1)) / pkg.audio.length);
      }
      const rec: DownloadRecord = {
        courseId: pkg.courseId, chapterId: pkg.chapterId, level: meta.level, title: meta.title, version: pkg.version,
        lessonIds: pkg.lessons.map((l) => l.id), audio: pkg.audio, audioCached: cached, audioBytes, sizeBytes: size + audioBytes,
        downloadedAt: new Date().toISOString(),
      };
      await store.set(recKey(pkg.courseId, pkg.chapterId), rec);
      return rec;
    },
    async download(courseId: string, chapterId: string, meta: { level: CefrLevel; title: string | null }, onProgress?: (p: number) => void) {
      onProgress?.(0.05);
      const pkg = await endpoints().content.chapter(chapterId, courseId);
      onProgress?.(0.5);
      return this.savePackage(pkg, meta, onProgress);
    },
    async remove(courseId: string, chapterId: string) {
      const rec = await store.get<DownloadRecord>(recKey(courseId, chapterId));
      if (!rec) return;
      for (const id of rec.lessonIds) await store.delete(lessonKey(courseId, id));
      await removeAudio(rec.audio);
      await store.delete(recKey(courseId, chapterId));
    },
    async removeAll() {
      for (const rec of await this.list()) await this.remove(rec.courseId, rec.chapterId);
    },
    async usage(): Promise<number> {
      const recs = await this.list();
      return recs.reduce((n, r) => n + r.sizeBytes, 0);
    },
    /** chapters whose downloaded version differs from the server manifest */
    outdated(records: DownloadRecord[], manifest: ContentManifestDto): DownloadRecord[] {
      const versions = new Map(manifest.chapters.map((c) => [c.chapterId, c.version]));
      return records.filter((r) => versions.has(r.chapterId) && versions.get(r.chapterId) !== r.version);
    },
  };
}

export type Downloads = ReturnType<typeof createDownloads>;

/** UI state of in-flight downloads (progress per chapter). */
export const useDownloadProgress = create<{ progress: Record<string, number>; set: (id: string, p: number | null) => void }>()((set) => ({
  progress: {},
  set: (id, p) =>
    set((s) => {
      const next = { ...s.progress };
      if (p === null) delete next[id];
      else next[id] = p;
      return { progress: next };
    }),
}));
