import {
  getRecordingPermissionsAsync, RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync,
  useAudioRecorder, useAudioRecorderState,
} from 'expo-audio';
import { useCallback, useEffect, useState } from 'react';

export type MicPermission = 'unknown' | 'granted' | 'denied' | 'undetermined';

/** metering is reported in dBFS (about -160 = silence … 0 = loudest); speech sits roughly between -50 and -10 */
const FLOOR_DB = -55;
const CEIL_DB = -12;

/** Map a metering value (dBFS) to 0…1 for the live mic level; anything at or below the noise floor is 0. */
export function meteringToLevel(db: number | undefined | null): number {
  if (db === undefined || db === null || !Number.isFinite(db)) return 0;
  const v = (db - FLOOR_DB) / (CEIL_DB - FLOOR_DB);
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

const PRESET = { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true };

/** Microphone recording for speaking exercises; permission is only requested after an explanation. */
export function useSpeechRecorder() {
  const recorder = useAudioRecorder(PRESET);
  // ~12 updates per second: enough for a smooth live level, cheap on the bridge
  const state = useAudioRecorderState(recorder, 80);
  const [permission, setPermission] = useState<MicPermission>('unknown');
  const [uri, setUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    getRecordingPermissionsAsync()
      .then((p) => alive && setPermission(p.granted ? 'granted' : p.canAskAgain === false ? 'denied' : 'undetermined'))
      .catch(() => alive && setPermission('undetermined'));
    return () => {
      alive = false;
    };
  }, []);

  const request = useCallback(async () => {
    try {
      const p = await requestRecordingPermissionsAsync();
      const v: MicPermission = p.granted ? 'granted' : p.canAskAgain === false ? 'denied' : 'undetermined';
      setPermission(v);
      return v === 'granted';
    } catch {
      setPermission('denied');
      return false;
    }
  }, []);

  const start = useCallback(async () => {
    setError(null);
    setUri(null);
    try {
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'record_failed');
    }
  }, [recorder]);

  const stop = useCallback(async () => {
    try {
      await recorder.stop();
    } catch {
      // ignore
    }
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
    const u = recorder.uri ?? null;
    setUri(u);
    return u;
  }, [recorder]);

  const reset = useCallback(() => setUri(null), []);

  return { permission, request, start, stop, reset, uri, error, isRecording: state.isRecording, durationMs: state.durationMillis,
    /** live input level 0…1 while recording (0 when idle) */
    level: state.isRecording ? meteringToLevel(state.metering) : 0 };
}
