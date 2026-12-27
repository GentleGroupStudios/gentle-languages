// Gentlingo design tokens: single source for tokens.json, tokens.ts and the brand guide.
// UI palette keys match apps/mobile/src/design/tokens.ts (Palette) so the redesign can swap them in directly.

export const brand = {
  rust: '#C8552E', // Tomo's fur. Fills and illustrations; use `accent` for text.
  teal: '#1F5660', // deep teal: satchel, app icon, primary
  mustard: '#E8B04B', // neckerchief: highlights, accent fills (never text on light)
  stampRed: '#D24B3E',
  tan: '#E9A46C',
  sage: '#7E9A6A',
  plum: '#7E4E68',
  chocolate: '#4E2B25',
  paper: '#FFF8EC',
  ink: '#3A211D', // cocoa ink: outlines and body text. Never pure black.
};

const light = {
  background: '#FBF3E6',
  surface: '#FFFBF4',
  surfaceAlt: '#F6EBDA',
  surfaceSunken: '#EFE1CC',
  border: '#E8D7C0',
  borderStrong: '#957760',
  text: '#3A211D',
  textMuted: '#664639',
  textSubtle: '#7A5A4C',
  textInverse: '#FFF8EC',
  primary: '#1F5660',
  primaryPressed: '#163F47',
  primarySoft: '#DCEBE8',
  onPrimary: '#FFF8EC',
  accent: '#AE4326',
  accentSoft: '#F9E0D2',
  onAccent: '#FFF8EC',
  highlight: '#E8B04B',
  highlightSoft: '#FBE8BE',
  onHighlight: '#3A211D',
  success: '#3C6B33',
  successSoft: '#E2EED6',
  warning: '#875700',
  warningSoft: '#FBEBC8',
  danger: '#A3372D',
  dangerSoft: '#F9DED8',
  info: '#2E5B87',
  infoSoft: '#DFE8F2',
  focus: '#1F5660',
  overlay: 'rgba(58, 33, 29, 0.45)',
  shadow: '#4E2B25',
  illustrationPlate: '#F6E7D2',
  chart: ['#1F5660', '#C8552E', '#E8B04B', '#7E9A6A', '#7E4E68', '#2E5B87', '#D24B3E'],
};

const dark = {
  // "lamp-lit study": warm cocoa night, never blue-black
  background: '#1C1412',
  surface: '#271D1A',
  surfaceAlt: '#312520',
  surfaceSunken: '#140E0C',
  border: '#433229',
  borderStrong: '#8A7062',
  text: '#F7EBDD',
  textMuted: '#D9C5B3',
  textSubtle: '#B8A291',
  textInverse: '#1C1412',
  primary: '#86C8C9',
  primaryPressed: '#A6D9D9',
  primarySoft: '#203739',
  onPrimary: '#0E2629',
  accent: '#F2A27F',
  accentSoft: '#45281E',
  onAccent: '#2A120A',
  highlight: '#EDC06A',
  highlightSoft: '#3D2F16',
  onHighlight: '#2A1C08',
  success: '#9DCB8D',
  successSoft: '#22311D',
  warning: '#EDC46E',
  warningSoft: '#3A2E14',
  danger: '#F3A197',
  dangerSoft: '#45221F',
  info: '#9DC0E8',
  infoSoft: '#1E2B3B',
  focus: '#86C8C9',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: '#000000',
  illustrationPlate: '#F3E2CB',
  chart: ['#86C8C9', '#F2A27F', '#EDC06A', '#A9C095', '#C99AB5', '#9DC0E8', '#F3A197'],
};

export const palette = { light, dark };

/** @expo-google-fonts export names. Every face listed covers ğ ş ı İ č ć ž đ ß ñ é œ (checked in build). */
export const fonts = {
  display: { family: 'YoungSerif_400Regular', pkg: '@expo-google-fonts/young-serif', css: "'Young Serif', Georgia, serif", file: 'YoungSerif-Regular.ttf' },
  body: { family: 'Figtree_400Regular', pkg: '@expo-google-fonts/figtree', css: 'Figtree, system-ui, sans-serif', file: 'Figtree-Regular.ttf' },
  bodyMedium: { family: 'Figtree_500Medium', pkg: '@expo-google-fonts/figtree', css: 'Figtree, system-ui, sans-serif', weight: 500 },
  bodySemi: { family: 'Figtree_600SemiBold', pkg: '@expo-google-fonts/figtree', css: 'Figtree, system-ui, sans-serif', weight: 600, file: 'Figtree-SemiBold.ttf' },
  bodyBold: { family: 'Figtree_800ExtraBold', pkg: '@expo-google-fonts/figtree', css: 'Figtree, system-ui, sans-serif', weight: 800, file: 'Figtree-ExtraBold.ttf' },
  hand: { family: 'Caveat_600SemiBold', pkg: '@expo-google-fonts/caveat', css: 'Caveat, cursive', weight: 600, file: 'Caveat-SemiBold.ttf' },
};

/** Type scale in pt. `font` is a key of `fonts`. Young Serif has one weight: never set fontWeight on it (Android fakes bold). */
export const typeScale = {
  display: { size: 34, line: 40, font: 'display', tracking: -0.3 },
  title: { size: 27, line: 33, font: 'display', tracking: -0.2 },
  heading: { size: 21, line: 27, font: 'display', tracking: 0 },
  subheading: { size: 17, line: 23, font: 'bodySemi', tracking: 0 },
  body: { size: 16, line: 24, font: 'body', tracking: 0 },
  bodyStrong: { size: 16, line: 24, font: 'bodySemi', tracking: 0 },
  callout: { size: 15, line: 21, font: 'body', tracking: 0 },
  caption: { size: 13, line: 18, font: 'bodyMedium', tracking: 0.1 },
  overline: { size: 12, line: 16, font: 'bodyBold', tracking: 1.2, uppercase: true },
  target: { size: 24, line: 32, font: 'display', tracking: 0 },
  button: { size: 16, line: 20, font: 'bodyBold', tracking: 0.2 },
  hand: { size: 24, line: 28, font: 'hand', tracking: 0 },
};

export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48, huge: 64 };
export const radius = { xs: 4, sm: 8, md: 12, lg: 18, xl: 26, card: 20, sheet: 28, pill: 999 };

/** Warm, soft shadows tinted with chocolate. `paper` is a crisp offset "printed card" lift used on postcards. */
export const shadows = {
  low: { color: '#4E2B25', opacity: 0.08, radius: 6, offsetY: 2, elevation: 1, css: '0 1px 2px rgba(78,43,37,.06), 0 2px 8px rgba(78,43,37,.06)' },
  mid: { color: '#4E2B25', opacity: 0.12, radius: 16, offsetY: 6, elevation: 4, css: '0 6px 18px rgba(78,43,37,.12)' },
  high: { color: '#4E2B25', opacity: 0.18, radius: 28, offsetY: 14, elevation: 10, css: '0 14px 40px rgba(58,33,29,.20)' },
  paper: { color: '#4E2B25', opacity: 0.14, radius: 0, offsetY: 3, elevation: 2, css: '0 3px 0 rgba(78,43,37,.14)' },
};

export const motion = {
  duration: { instant: 90, fast: 160, base: 240, slow: 400, gentle: 640, idle: 2400 },
  easing: {
    settle: [0.3, 0.7, 0.4, 1], // default for UI movement
    enter: [0.2, 0.8, 0.2, 1],
    exit: [0.4, 0, 1, 1],
    breathe: [0.45, 0, 0.55, 1], // idle loops (Tomo breathing, tail sway)
  },
  spring: {
    soft: { damping: 18, stiffness: 160, mass: 1 }, // cards, sheets
    pop: { damping: 12, stiffness: 220, mass: 0.9 }, // stamp landing, celebration
  },
  rules: [
    'Movement is small and kind: 4–12 pt travel, max 1.04 scale on press-release, no shaking.',
    'A wrong answer gets a 2° wobble and a soft colour change, never a red flash or buzz.',
    'Stamps land with the pop spring (scale 1.15 → 1) plus a 90 ms ink fade-in.',
    'Idle loops (tail sway ±6°, breathing 1.5% scale) last 2.4 s and pause when offscreen.',
    'When Reduce Motion is on: crossfade only (fast, 160 ms), no idle loops, no confetti.',
  ],
};

// ---------- contrast ----------
function lum(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); }

/** pairs that must pass: [fg, bg, minimum] */
export const contrastPairs = (p) => [
  ...['text', 'textMuted', 'textSubtle', 'primary', 'accent', 'success', 'warning', 'danger', 'info'].flatMap((fg) =>
    ['background', 'surface', 'surfaceAlt'].map((bg) => [fg, bg, 4.5])),
  ['onPrimary', 'primary', 4.5], ['onAccent', 'accent', 4.5], ['onHighlight', 'highlight', 4.5], ['textInverse', 'text', 4.5],
  ['text', 'primarySoft', 4.5], ['text', 'accentSoft', 4.5], ['text', 'highlightSoft', 4.5],
  ['success', 'successSoft', 4.5], ['warning', 'warningSoft', 4.5], ['danger', 'dangerSoft', 4.5], ['info', 'infoSoft', 4.5],
  ['primary', 'primarySoft', 4.5], ['accent', 'accentSoft', 4.5],
  ['borderStrong', 'surface', 3], ['borderStrong', 'background', 3], ['focus', 'background', 3],
];
export function contrastReport() {
  const rows = [];
  for (const scheme of ['light', 'dark']) {
    const p = palette[scheme];
    for (const [fg, bg, min] of contrastPairs(p)) {
      const r = contrast(p[fg], p[bg]);
      rows.push({ scheme, fg, bg, ratio: Math.round(r * 100) / 100, min, pass: r >= min });
    }
  }
  return rows;
}
