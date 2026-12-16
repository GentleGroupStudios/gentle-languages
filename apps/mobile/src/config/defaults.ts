import type { LanguageCode, UserSettingsDto } from '@gentle/shared';

export function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

/** Local defaults used before the server settings are known (signed out / first launch / offline). */
export function defaultSettings(interfaceLanguage: LanguageCode = 'en'): UserSettingsDto {
  return {
    interfaceLanguage,
    theme: 'system',
    dailyGoalMinutes: 10,
    learningGoal: null,
    soundEffects: true,
    autoplayAudio: true,
    speakingEnabled: true,
    listeningEnabled: true,
    playbackRate: 1,
    fontScale: 1,
    reducedMotion: false,
    highContrast: false,
    acceptMissingDiacritics: true,
    showTransliteration: false,
    leaderboardOptIn: false,
    notificationsEnabled: false,
    reminderTime: '19:00',
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
    notifyStreak: true,
    notifyReviews: true,
    notifyWeeklySummary: true,
    notifyAchievements: true,
    notifyNewContent: false,
    timeZone: deviceTimeZone(),
    preferredActivities: [],
  };
}
