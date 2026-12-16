import { Directory, File, Paths } from 'expo-file-system';

import { storage } from './storage';

/** Native audio cache for downloaded chapters: remote URL → local file URI. */
const dir = () => new Directory(Paths.document, 'audio');

function fileNameFor(url: string) {
  let h = 0;
  for (let i = 0; i < url.length; i++) h = (Math.imul(31, h) + url.charCodeAt(i)) | 0;
  const ext = /\.(mp3|m4a|wav|ogg|aac)(\?|$)/i.exec(url)?.[1] ?? 'mp3';
  return `${(h >>> 0).toString(16)}-${url.length}.${ext}`;
}

export async function cacheAudio(url: string): Promise<{ uri: string; bytes: number } | null> {
  try {
    const d = dir();
    if (!d.exists) d.create({ idempotent: true, intermediates: true });
    const target = new File(d, fileNameFor(url));
    if (!target.exists) await File.downloadFileAsync(url, target);
    await storage.set(`audio:${url}`, target.uri);
    return { uri: target.uri, bytes: target.size ?? 0 };
  } catch {
    return null;
  }
}

export async function localAudioUri(url: string): Promise<string | null> {
  const uri = await storage.get<string>(`audio:${url}`);
  if (!uri) return null;
  try {
    return new File(uri).exists ? uri : null;
  } catch {
    return null;
  }
}

export async function removeAudio(urls: string[]) {
  for (const url of urls) {
    const uri = await storage.get<string>(`audio:${url}`);
    if (uri) {
      try {
        const f = new File(uri);
        if (f.exists) f.delete();
      } catch {
        // already gone
      }
      await storage.delete(`audio:${url}`);
    }
  }
}

export const supportsAudioDownload = true;
