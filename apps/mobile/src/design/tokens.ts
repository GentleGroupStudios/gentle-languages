import { Platform } from 'react-native';

import {
  motion as brandMotion,
  palette as brandPalette,
  radius as brandRadius,
  shadows as brandShadows,
  spacing as brandSpacing,
  typeScale as brandTypeScale,
} from '@gentlingo/brand/tokens';

/**
 * Gentlingo design tokens, taken from the brand system (packages/brand/tokens.ts).
 * Identity: "letters from somewhere" — warm paper, cocoa ink, deep teal, rust and mustard; the dark theme is a
 * lamp-lit study (warm cocoa night, never blue-black). Feedback is soft: no punitive red flashes.
 * All text/background pairs meet WCAG AA (see packages/brand/contrast.json); `highContrast` pushes towards AAA.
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
  /** mustard: fills only (stamps, active accents). Text on it is always `onHighlight` */
  highlight: string;
  highlightSoft: string;
  onHighlight: string;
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
  /** warm cream disc/card behind character art in dark mode (Tomo's chocolate body vanishes on dark surfaces) */
  illustrationPlate: string;
  /** chart series */
  chart: [string, string, string, string, string, string, string];
}

const toPalette = (p: typeof brandPalette.light): Palette => ({ ...p, chart: [...p.chart] as Palette['chart'] });
const light = toPalette(brandPalette.light);
const dark = toPalette(brandPalette.dark);

function contrastBoost(p: Palette, isDark: boolean): Palette {
  return isDark
    ? { ...p, text: '#FFFFFF', textMuted: '#EADBCB', textSubtle: '#D2BFAE', border: '#7A6355', borderStrong: '#B39A8A', background: '#0F0B0A', surface: '#1B1412', primary: '#A6D9D9' }
    : { ...p, text: '#1F110E', textMuted: '#3E2A22', textSubtle: '#52382D', border: '#957760', borderStrong: '#5E4434', primary: '#143C44', accent: '#8A3219', background: '#FFFBF4', surface: '#FFFFFF' };
}

export function getPalette(scheme: 'light' | 'dark', highContrast: boolean): Palette {
  const base = scheme === 'dark' ? dark : light;
  return highContrast ? contrastBoost(base, scheme === 'dark') : base;
}

export const spacing = brandSpacing;
export const radius = brandRadius;

/**
 * Font families. Custom faces carry their weight in the family name (Figtree_600SemiBold …): never combine them with
 * `fontWeight`, Android would fake bold or fall back to the system font. Young Serif has exactly one weight.
 * `serif`/`sans` are kept as aliases for older call sites.
 */
export const fonts = {
  display: 'YoungSerif_400Regular',
  body: 'Figtree_400Regular',
  bodyMedium: 'Figtree_500Medium',
  bodySemi: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_800ExtraBold',
  hand: 'Caveat_600SemiBold',
  serif: 'YoungSerif_400Regular',
  sans: 'Figtree_400Regular',
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, Menlo, Consolas, monospace' }) as string,
};
export type FontRole = 'display' | 'body' | 'bodyMedium' | 'bodySemi' | 'bodyBold' | 'hand';

/** Figtree face for a requested weight (call sites still say weight="700"; the Text component maps it). */
export function figtreeFor(weight: string | number | undefined): string {
  const w = weight === 'bold' ? 700 : weight === 'normal' || weight === undefined ? 400 : Number(weight);
  if (w >= 700) return fonts.bodyBold;
  if (w >= 600) return fonts.bodySemi;
  if (w >= 500) return fonts.bodyMedium;
  return fonts.body;
}

/** Type scale (pt). Multiplied by the user's in-app font scale; OS dynamic type applies on top via allowFontScaling. */
export const typeScale = {
  ...brandTypeScale,
  /** numbers, counters, stats: Figtree (Young Serif's 1 reads like I) */
  stat: { size: 28, line: 32, font: 'bodyBold', tracking: -0.3 },
  /** small level codes and counters in badges */
  code: { size: 13, line: 16, font: 'bodyBold', tracking: 0.6 },
} as const satisfies Record<string, { size: number; line: number; font: FontRole; tracking: number; uppercase?: boolean }>;
export type TypeVariant = keyof typeof typeScale;

/** True for variants set in Young Serif (no numbers/level codes there: its "1" reads like "I"). */
export const isDisplayVariant = (v: TypeVariant) => typeScale[v].font === 'display';

type Shadow = { color: string; opacity: number; radius: number; offsetY: number; elevation: number; css: string };
const shadowStyle = (s: Shadow, scheme: 'light' | 'dark' = 'light') =>
  Platform.select({
    web: { boxShadow: scheme === 'dark' ? s.css.replace(/rgba\((78|58),(43|33),(37|29),/g, 'rgba(0,0,0,') : s.css },
    default: { shadowColor: s.color, shadowOffset: { width: 0, height: s.offsetY }, shadowOpacity: s.opacity, shadowRadius: s.radius, elevation: s.elevation },
  }) as object;

/** Warm, chocolate-tinted shadows. `paper` is a crisp 3 pt offset without blur: a card that looks printed. */
export const elevation = {
  none: {},
  low: shadowStyle(brandShadows.low),
  mid: shadowStyle(brandShadows.mid),
  high: shadowStyle(brandShadows.high),
  paper: shadowStyle(brandShadows.paper),
};

export const minTouch = 44;
export const maxContentWidth = 760;
export const wideBreakpoint = 900;

export const motion = {
  fast: brandMotion.duration.fast,
  base: brandMotion.duration.base,
  slow: brandMotion.duration.slow,
  gentle: brandMotion.duration.gentle,
  idle: brandMotion.duration.idle,
  spring: brandMotion.spring,
} as const;
