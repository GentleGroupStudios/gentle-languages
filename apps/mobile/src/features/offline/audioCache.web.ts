/** Web: audio is cached by the browser HTTP cache; no explicit file downloads. */
export async function cacheAudio(_url: string): Promise<{ uri: string; bytes: number } | null> {
  return null;
}
export async function localAudioUri(_url: string): Promise<string | null> {
  return null;
}
export async function removeAudio(_urls: string[]) {}
export const supportsAudioDownload = false;
