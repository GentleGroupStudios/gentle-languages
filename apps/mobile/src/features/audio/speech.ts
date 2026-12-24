import type { AudioRef, LanguageCode } from '@gentle/shared';
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { create } from 'zustand';

import { api, apiClient } from '@/api';
import { isApiError } from '@/api/errors';
import { LANGUAGES } from '@/config/languages';
import { env } from '@/config/env';
import { isOnlineNow } from '@/features/offline/connectivity';
import { localAudioUri } from '@/features/offline/audioCache';
import { usePreferences } from '@/stores/preferences';
import { useSession } from '@/stores/session';

/**
 * Audio output strategy (in order):
 *  1. explicit audio URL from content (downloaded copy first),
 *  2. server neural TTS (`POST /tts`) when online and the server offers cloud TTS for the language,
 *  3. on-device TTS (expo-speech) with the best matching installed voice for the language.
 */
interface PlaybackState { playingKey: string | null; setPlaying: (k: string | null) => void }
export const usePlayback = create<PlaybackState>()((set) => ({ playingKey: null, setPlaying: (playingKey) => set({ playingKey }) }));

let player: AudioPlayer | null = null;
let cloudTtsDisabled = false;
let cloudTtsLanguages: Set<LanguageCode> | null = null;
const ttsCache = new Map<string, string>();
let voices: Speech.Voice[] | null = null;

export function setCloudTtsLanguages(langs: LanguageCode[]) {
  cloudTtsLanguages = new Set(langs);
}

function absolute(url: string) {
  return /^https?:|^file:|^blob:|^data:/.test(url) ? url : `${env.apiUrl}${url.startsWith('/') ? '' : '/'}${url}`;
}

async function voiceFor(lang: LanguageCode): Promise<{ language: string; voice?: string }> {
  const meta = LANGUAGES[lang];
  try {
    voices ??= await Speech.getAvailableVoicesAsync();
  } catch {
    voices = [];
  }
  const candidates = [meta.locale, ...meta.ttsFallbacks].map((c) => c.toLowerCase());
  for (const c of candidates) {
    const v = voices.find((x) => x.language?.toLowerCase().replace('_', '-') === c) ?? voices.find((x) => x.language?.toLowerCase().startsWith(c));
    if (v) return { language: v.language, voice: v.identifier };
  }
  return { language: meta.locale };
}

/** Whether the device has a voice for the language (Bosnian may fall back to Croatian/Serbian voices, Spanish (es-ES) to Latin American voices, French (fr-FR) to Canadian/Belgian/Swiss voices). */
export async function hasDeviceVoice(lang: LanguageCode) {
  const v = await voiceFor(lang);
  return !!v.voice;
}

async function playUrl(url: string, rate: number, key: string) {
  await setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  if (!player) {
    player = createAudioPlayer(null, { updateInterval: 250 });
    player.addListener('playbackStatusUpdate', (s) => {
      if (s.didJustFinish) usePlayback.getState().setPlaying(null);
    });
  }
  player.replace({ uri: url });
  try {
    player.setPlaybackRate(rate, 'medium');
  } catch {
    player.playbackRate = rate;
  }
  usePlayback.getState().setPlaying(key);
  player.play();
}

function speakDevice(text: string, lang: LanguageCode, rate: number, key: string) {
  return voiceFor(lang).then(
    (v) =>
      new Promise<void>((resolve) => {
        usePlayback.getState().setPlaying(key);
        Speech.speak(text, {
          language: v.language,
          voice: v.voice,
          rate,
          onDone: () => {
            usePlayback.getState().setPlaying(null);
            resolve();
          },
          onStopped: () => {
            usePlayback.getState().setPlaying(null);
            resolve();
          },
          onError: () => {
            usePlayback.getState().setPlaying(null);
            resolve();
          },
        });
      }),
  );
}

async function cloudTtsUrl(text: string, lang: LanguageCode, rate: number): Promise<string | null> {
  if (cloudTtsDisabled || useSession.getState().status !== 'signedIn') return null;
  if (cloudTtsLanguages && !cloudTtsLanguages.has(lang)) return null;
  const key = `${lang}:${rate}:${text}`;
  const hit = ttsCache.get(key);
  if (hit) return hit;
  if (!(await isOnlineNow())) return null;
  try {
    const res = await api.speech.tts({ text, lang, rate });
    const url = absolute(res.url);
    ttsCache.set(key, url);
    return url;
  } catch (e) {
    if (isApiError(e, 'tts_unavailable') || isApiError(e, 'provider_not_configured')) cloudTtsDisabled = true;
    return null;
  }
}

export async function stopAudio() {
  try {
    player?.pause();
  } catch {
    // ignore
  }
  await Speech.stop().catch(() => {});
  usePlayback.getState().setPlaying(null);
}

/** Play target-language audio. `slow` halves the user's playback rate. */
export async function playAudio(ref: Pick<AudioRef, 'text' | 'lang'> & { url?: string | null }, opts: { slow?: boolean; key?: string; rate?: number } = {}) {
  const base = opts.rate ?? (usePreferences.getState().settings.playbackRate || 1);
  const rate = Math.max(0.5, Math.min(1.5, opts.slow ? base * 0.65 : base));
  const key = opts.key ?? `${ref.lang}:${ref.text}`;
  await stopAudio();
  if (ref.url) {
    const local = await localAudioUri(ref.url);
    try {
      await playUrl(local ?? absolute(ref.url), rate, key);
      return;
    } catch {
      // fall through to TTS
    }
  }
  const cloud = await cloudTtsUrl(ref.text, ref.lang, rate);
  if (cloud) {
    try {
      await playUrl(cloud, 1, key);
      return;
    } catch {
      // fall through
    }
  }
  await speakDevice(ref.text, ref.lang, rate, key);
}

export const authHeader = () => {
  const t = apiClient.getAccessToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
};
