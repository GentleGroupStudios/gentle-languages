import {
  getRecordingPermissionsAsync, RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync,
  useAudioRecorder, useAudioRecorderState,
} from 'expo-audio';
import { useCallback, useEffect, useState } from 'react';

export type MicPermission = 'unknown' | 'granted' | 'denied' | 'undetermined';

/** Microphone recording for speaking exercises; permission is only requested after an explanation. */
export function useSpeechRecorder() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const state = useAudioRecorderState(recorder, 200);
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

  return { permission, request, start, stop, reset, uri, error, isRecording: state.isRecording, durationMs: state.durationMillis };
}
