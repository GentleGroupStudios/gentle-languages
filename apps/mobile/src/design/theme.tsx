import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, useColorScheme, type TextStyle } from 'react-native';

import { useSettings } from '@/stores/preferences';
import { elevation, fonts, getPalette, getTones, radius, spacing, typeScale, type Palette, type StationeryTones, type TypeVariant } from './tokens';

export interface Theme {
  scheme: 'light' | 'dark';
  colors: Palette;
  /** border/edge colours for tinted stationery (cards, postcards, buttons) */
  tones: StationeryTones;
  spacing: typeof spacing;
  radius: typeof radius;
  elevation: typeof elevation;
  /** in-app font scale (0.85–1.6); OS dynamic type is applied on top by React Native */
  fontScale: number;
  reducedMotion: boolean;
  highContrast: boolean;
  type: (variant: TypeVariant) => TextStyle;
}

const ThemeContext = createContext<Theme | null>(null);

function useSystemReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => alive && setReduced(v)).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  return reduced;
}

export function buildTheme(scheme: 'light' | 'dark', fontScale: number, reducedMotion: boolean, highContrast: boolean): Theme {
  const colors = getPalette(scheme, highContrast);
  const cache = new Map<TypeVariant, TextStyle>();
  return {
    scheme, colors, tones: getTones(scheme), spacing, radius, elevation, fontScale, reducedMotion, highContrast,
    type: (variant) => {
      let s = cache.get(variant);
      if (!s) {
        const t = typeScale[variant];
        // weight lives in the font family (Figtree_600SemiBold …); never set fontWeight on a custom face
        s = {
          fontSize: Math.round(t.size * fontScale),
          lineHeight: Math.round(t.line * fontScale),
          fontFamily: fonts[t.font],
          color: colors.text,
          ...(t.tracking ? { letterSpacing: t.tracking } : {}),
          ...('uppercase' in t && t.uppercase ? { textTransform: 'uppercase' as const } : {}),
        };
        cache.set(variant, s);
      }
      return s;
    },
  };
}

const fallbackTheme = buildTheme('light', 1, false, false);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const settings = useSettings();
  const system = useColorScheme();
  const sysReduced = useSystemReducedMotion();
  const scheme: 'light' | 'dark' = settings.theme === 'system' ? (system === 'dark' ? 'dark' : 'light') : settings.theme;
  const fontScale = Math.min(1.6, Math.max(0.85, settings.fontScale || 1));
  const reduced = sysReduced || settings.reducedMotion;
  const theme = useMemo(() => buildTheme(scheme, fontScale, reduced, settings.highContrast), [scheme, fontScale, reduced, settings.highContrast]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  // outside the provider (e.g. root error boundary) fall back to the light theme
  return useContext(ThemeContext) ?? fallbackTheme;
}
