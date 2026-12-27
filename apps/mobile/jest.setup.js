/* global jest */
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('@react-native-community/netinfo', () => require('@react-native-community/netinfo/jest/netinfo-mock.js'));
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));
jest.mock('expo-secure-store', () => {
  const mem = new Map();
  return {
    AFTER_FIRST_UNLOCK: 0,
    getItemAsync: jest.fn(async (k) => (mem.has(k) ? mem.get(k) : null)),
    setItemAsync: jest.fn(async (k, v) => void mem.set(k, v)),
    deleteItemAsync: jest.fn(async (k) => void mem.delete(k)),
  };
});
jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(async () => {}), isSpeakingAsync: jest.fn(async () => false), getAvailableVoicesAsync: jest.fn(async () => []) }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(async () => {}), notificationAsync: jest.fn(async () => {}), selectionAsync: jest.fn(async () => {}),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium' }, NotificationFeedbackType: { Success: 'success', Warning: 'warning', Error: 'error' },
}));
// The app's offline storage is replaced by an in-memory store in tests.
jest.mock('@/features/offline/storage', () => ({ storage: require('@/features/offline/kv').createMemoryStore() }));

// expo-audio needs the native module; tests only need inert players/recorders.
jest.mock('expo-audio', () => {
  const player = () => ({
    play: jest.fn(), pause: jest.fn(), remove: jest.fn(), seekTo: jest.fn(async () => {}), replace: jest.fn(),
    setPlaybackRate: jest.fn(), addListener: jest.fn(() => ({ remove: jest.fn() })), playing: false, currentTime: 0, duration: 0,
  });
  const recorder = () => ({
    prepareToRecordAsync: jest.fn(async () => {}), record: jest.fn(), stop: jest.fn(async () => {}), uri: null, isRecording: false,
  });
  return {
    createAudioPlayer: jest.fn(player),
    useAudioPlayer: jest.fn(player),
    useAudioPlayerStatus: jest.fn(() => ({ playing: false, currentTime: 0, duration: 0, isLoaded: false, didJustFinish: false })),
    useAudioRecorder: jest.fn(recorder),
    useAudioRecorderState: jest.fn(() => ({ isRecording: false, durationMillis: 0, canRecord: false })),
    setAudioModeAsync: jest.fn(async () => {}),
    requestRecordingPermissionsAsync: jest.fn(async () => ({ granted: false, canAskAgain: true, status: 'undetermined' })),
    getRecordingPermissionsAsync: jest.fn(async () => ({ granted: false, canAskAgain: true, status: 'undetermined' })),
    RecordingPresets: { HIGH_QUALITY: {} },
    AudioModule: {},
  };
});

// expo-notifications: inert, permission not granted.
jest.mock('expo-notifications', () => {
  const perm = { granted: false, canAskAgain: true, status: 'undetermined' };
  return {
    AndroidImportance: { DEFAULT: 3, HIGH: 4 },
    SchedulableTriggerInputTypes: { DAILY: 'daily', DATE: 'date' },
    setNotificationHandler: jest.fn(),
    addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
    getLastNotificationResponse: jest.fn(() => null),
    getPermissionsAsync: jest.fn(async () => perm),
    requestPermissionsAsync: jest.fn(async () => perm),
    scheduleNotificationAsync: jest.fn(async () => 'id'),
    cancelScheduledNotificationAsync: jest.fn(async () => {}),
    setNotificationChannelAsync: jest.fn(async () => null),
    getExpoPushTokenAsync: jest.fn(async () => ({ data: 'ExponentPushToken[test]' })),
  };
});

// Brand fonts (Young Serif, Figtree, Caveat) are bundled assets; in tests they count as loaded so the root gate renders.
jest.mock('expo-font', () => ({
  ...jest.requireActual('expo-font'),
  useFonts: () => [true, null],
  isLoaded: () => true,
  loadAsync: jest.fn(async () => {}),
}));
