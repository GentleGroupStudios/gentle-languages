import { Platform } from 'react-native';

/**
 * Gentle Languages design tokens.
 * Identity: calm "ink & paper" — deep lagoon teal, warm clay accent, paper-toned surfaces,
 * editorial serif headings over a humanist sans body. Feedback colours are soft (no punitive red flashes).
 * All text/background pairs below meet WCAG AA (≥ 4.5:1 for body text); `highContrast` variants push to AAA.
 */
export interface Palette {
  background: string;
  surface: string;
  surfaceAlt: string;
  surfaceSunken: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  textInverse: string;
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  onPrimary: string;
  accent: string;
  accentSoft: string;
  onAccent: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  focus: string;
  overlay: string;
  shadow: string;
  /** chart series */
  chart: [string, string, string, string, string, string, string];
}

const light: Palette = {
  background: '#FBF8F3',
  surface: '#FFFFFF',
  surfaceAlt: '#F3EEE6',
  surfaceSunken: '#ECE6DC',
  border: '#E2DBD0',
  borderStrong: '#B9B0A3',
  text: '#1C2422',
  textMuted: '#4F5A57',
  textSubtle: '#6B7572',
  textInverse: '#FBF8F3',
  primary: '#1E5A55',
  primaryPressed: '#164541',
  primarySoft: '#DCEBE8',
  onPrimary: '#FFFFFF',
  accent: '#B5532F',
  accentSoft: '#F6E2D8',
  onAccent: '#FFFFFF',
  success: '#2F6B3A',
  successSoft: '#DDEFDD',
  warning: '#8A5A00',
  warningSoft: '#FBEBC8',
  danger: '#A2353B',
  dangerSoft: '#F8DEDF',
  info: '#2D5B8C',
  infoSoft: '#DEE8F4',
  focus: '#2D5B8C',
  overlay: 'rgba(20, 28, 26, 0.45)',
  shadow: '#2A2118',
  chart: ['#1E5A55', '#B5532F', '#2D5B8C', '#8A5A00', '#6B4E9B', '#2F6B3A', '#9A3D62'],
};

const dark: Palette = {
  background: '#111615',
  surface: '#1A201F',
  surfaceAlt: '#222A28',
  surfaceSunken: '#0C100F',
  border: '#2E3836',
  borderStrong: '#4C5956',
  text: '#ECEFEC',
  textMuted: '#B5BFBC',
  textSubtle: '#94A09C',
  textInverse: '#111615',
  primary: '#7FC8BD',
  primaryPressed: '#9AD6CD',
  primarySoft: '#1F3734',
  onPrimary: '#0B1F1C',
  accent: '#EFA184',
  accentSoft: '#3C2620',
  onAccent: '#2A120A',
  success: '#8BCB91',
  successSoft: '#1E3221',
  warning: '#E8C26A',
  warningSoft: '#3A2F14',
  danger: '#F09A9E',
  dangerSoft: '#3D2022',
  info: '#93BBE6',
  infoSoft: '#1D2A3A',
  focus: '#93BBE6',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: '#000000',
  chart: ['#7FC8BD', '#EFA184', '#93BBE6', '#E8C26A', '#B9A3E3', '#8BCB91', '#E59BBE'],
};

function contrastBoost(p: Palette, isDark: boolean): Palette {
  return isDark
    ? { ...p, text: '#FFFFFF', textMuted: '#D3DAD7', textSubtle: '#BAC4C0', border: '#5A6865', borderStrong: '#8A9894', background: '#000000', surface: '#0E1312' }
    : { ...p, text: '#000000', textMuted: '#2B3331', textSubtle: '#3F4946', border: '#8F877B', borderStrong: '#5E574D', primary: '#123C38', background: '#FFFFFF' };
}

export function getPalette(scheme: 'light' | 'dark', highContrast: boolean): Palette {
  const base = scheme === 'dark' ? dark : light;
  return highContrast ? contrastBoost(base, scheme === 'dark') : base;
}

export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radius = { sm: 8, md: 12, lg: 18, xl: 26, pill: 999 } as const;

export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, "Iowan Old Style", "Times New Roman", serif' }) as string,
  sans: Platform.select({ ios: 'System', android: 'sans-serif', default: '"Inter", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif' }) as string,
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, Menlo, Consolas, monospace' }) as string,
};

/** Type scale (pt). Multiplied by the user's in-app font scale; OS dynamic type applies on top via allowFontScaling. */
export const typeScale = {
  display: { size: 34, line: 40, weight: '700', family: 'serif' },
  title: { size: 26, line: 32, weight: '700', family: 'serif' },
  heading: { size: 20, line: 26, weight: '700', family: 'serif' },
  subheading: { size: 17, line: 23, weight: '600', family: 'sans' },
  body: { size: 16, line: 23, weight: '400', family: 'sans' },
  bodyStrong: { size: 16, line: 23, weight: '600', family: 'sans' },
  callout: { size: 15, line: 21, weight: '400', family: 'sans' },
  caption: { size: 13, line: 18, weight: '500', family: 'sans' },
  overline: { size: 12, line: 16, weight: '700', family: 'sans' },
  target: { size: 22, line: 30, weight: '500', family: 'serif' },
} as const;
export type TypeVariant = keyof typeof typeScale;

export const elevation = {
  none: {},
  low: Platform.select({
    web: { boxShadow: '0 1px 2px rgba(42,33,24,0.06), 0 2px 8px rgba(42,33,24,0.05)' },
    default: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 1 },
  }) as object,
  mid: Platform.select({
    web: { boxShadow: '0 4px 18px rgba(42,33,24,0.10)' },
    default: { shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 14, elevation: 4 },
  }) as object,
  high: Platform.select({
    web: { boxShadow: '0 12px 40px rgba(20,16,10,0.22)' },
    default: { shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.18, shadowRadius: 24, elevation: 10 },
  }) as object,
};

export const minTouch = 44;
export const maxContentWidth = 760;
export const wideBreakpoint = 900;

export const motion = { fast: 140, base: 220, slow: 380 } as const;
