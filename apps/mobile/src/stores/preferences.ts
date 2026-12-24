import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LanguageCode, UserSettingsDto } from '@gentle/shared';
import { getLocales } from 'expo-localization';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { defaultSettings } from '@/config/defaults';
import { isLanguageCode } from '@/config/languages';

export function detectInterfaceLanguage(): LanguageCode {
  try {
    for (const l of getLocales()) {
      const code = l.languageCode?.toLowerCase();
      if (code === 'hr' || code === 'sr') return 'bs';
      if (code === 'ca' || code === 'gl' || code === 'eu') return 'es'; // Catalan/Galician/Basque devices in Spain
      if (code === 'br' || code === 'oc' || code === 'co') return 'fr'; // Breton/Occitan/Corsican devices in France
      if (isLanguageCode(code)) return code;
    }
  } catch {
    // ignore
  }
  return 'en';
}

interface PreferencesState {
  /** local mirror of server UserSettingsDto (authoritative copy lives on the server once signed in) */
  settings: UserSettingsDto;
  /** settings changed while offline, not yet confirmed by the server */
  dirtySettings: Partial<UserSettingsDto>;
  readerFontSize: number;
  readerShowTranslation: boolean;
  hydrated: boolean;
  setSettings: (s: UserSettingsDto) => void;
  patchSettings: (p: Partial<UserSettingsDto>, dirty?: boolean) => void;
  clearDirty: () => void;
  setReader: (p: Partial<Pick<PreferencesState, 'readerFontSize' | 'readerShowTranslation'>>) => void;
  reset: () => void;
}

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      settings: defaultSettings(detectInterfaceLanguage()),
      dirtySettings: {},
      readerFontSize: 18,
      readerShowTranslation: false,
      hydrated: false,
      setSettings: (s) => set((st) => ({ settings: { ...s, ...st.dirtySettings } })),
      patchSettings: (p, dirty = false) =>
        set((st) => ({ settings: { ...st.settings, ...p }, dirtySettings: dirty ? { ...st.dirtySettings, ...p } : st.dirtySettings })),
      clearDirty: () => set({ dirtySettings: {} }),
      setReader: (p) => set(p),
      reset: () =>
        set((st) => ({
          // keep device-level presentation choices after sign-out
          settings: { ...defaultSettings(st.settings.interfaceLanguage), theme: st.settings.theme, fontScale: st.settings.fontScale, reducedMotion: st.settings.reducedMotion, highContrast: st.settings.highContrast },
          dirtySettings: {},
        })),
    }),
    {
      name: 'gl.preferences',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ settings, dirtySettings, readerFontSize, readerShowTranslation }) => ({ settings, dirtySettings, readerFontSize, readerShowTranslation }),
      onRehydrateStorage: () => () => usePreferences.setState({ hydrated: true }),
    },
  ),
);

export const useSettings = () => usePreferences((s) => s.settings);
