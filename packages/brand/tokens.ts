// Gentlingo design tokens. Generated from packages/brand/src/tokens.mjs — edit there and run `npm run build`.
// Palette keys match apps/mobile/src/design/tokens.ts (Palette) plus: highlight, highlightSoft, onHighlight, illustrationPlate.
// Every text pair is WCAG AA checked in the build (see README).
//
// Fonts (Expo):  npx expo install @expo-google-fonts/young-serif @expo-google-fonts/figtree @expo-google-fonts/caveat expo-font
//   import { YoungSerif_400Regular } from '@expo-google-fonts/young-serif';
//   import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_800ExtraBold } from '@expo-google-fonts/figtree';
//   import { Caveat_600SemiBold } from '@expo-google-fonts/caveat';

export const brand = {
  "rust": "#C8552E",
  "teal": "#1F5660",
  "mustard": "#E8B04B",
  "stampRed": "#D24B3E",
  "tan": "#E9A46C",
  "sage": "#7E9A6A",
  "plum": "#7E4E68",
  "chocolate": "#4E2B25",
  "paper": "#FFF8EC",
  "ink": "#3A211D"
} as const;

export interface BrandPalette {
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
  illustrationPlate: string;
  chart: readonly string[];
}
export const palette: { light: BrandPalette; dark: BrandPalette } = {
  "light": {
    "background": "#FBF3E6",
    "surface": "#FFFBF4",
    "surfaceAlt": "#F6EBDA",
    "surfaceSunken": "#EFE1CC",
    "border": "#E8D7C0",
    "borderStrong": "#957760",
    "text": "#3A211D",
    "textMuted": "#664639",
    "textSubtle": "#7A5A4C",
    "textInverse": "#FFF8EC",
    "primary": "#1F5660",
    "primaryPressed": "#163F47",
    "primarySoft": "#DCEBE8",
    "onPrimary": "#FFF8EC",
    "accent": "#AE4326",
    "accentSoft": "#F9E0D2",
    "onAccent": "#FFF8EC",
    "highlight": "#E8B04B",
    "highlightSoft": "#FBE8BE",
    "onHighlight": "#3A211D",
    "success": "#3C6B33",
    "successSoft": "#E2EED6",
    "warning": "#875700",
    "warningSoft": "#FBEBC8",
    "danger": "#A3372D",
    "dangerSoft": "#F9DED8",
    "info": "#2E5B87",
    "infoSoft": "#DFE8F2",
    "focus": "#1F5660",
    "overlay": "rgba(58, 33, 29, 0.45)",
    "shadow": "#4E2B25",
    "illustrationPlate": "#F6E7D2",
    "chart": [
      "#1F5660",
      "#C8552E",
      "#E8B04B",
      "#7E9A6A",
      "#7E4E68",
      "#2E5B87",
      "#D24B3E"
    ]
  },
  "dark": {
    "background": "#1C1412",
    "surface": "#271D1A",
    "surfaceAlt": "#312520",
    "surfaceSunken": "#140E0C",
    "border": "#433229",
    "borderStrong": "#8A7062",
    "text": "#F7EBDD",
    "textMuted": "#D9C5B3",
    "textSubtle": "#B8A291",
    "textInverse": "#1C1412",
    "primary": "#86C8C9",
    "primaryPressed": "#A6D9D9",
    "primarySoft": "#203739",
    "onPrimary": "#0E2629",
    "accent": "#F2A27F",
    "accentSoft": "#45281E",
    "onAccent": "#2A120A",
    "highlight": "#EDC06A",
    "highlightSoft": "#3D2F16",
    "onHighlight": "#2A1C08",
    "success": "#9DCB8D",
    "successSoft": "#22311D",
    "warning": "#EDC46E",
    "warningSoft": "#3A2E14",
    "danger": "#F3A197",
    "dangerSoft": "#45221F",
    "info": "#9DC0E8",
    "infoSoft": "#1E2B3B",
    "focus": "#86C8C9",
    "overlay": "rgba(0, 0, 0, 0.6)",
    "shadow": "#000000",
    "illustrationPlate": "#F3E2CB",
    "chart": [
      "#86C8C9",
      "#F2A27F",
      "#EDC06A",
      "#A9C095",
      "#C99AB5",
      "#9DC0E8",
      "#F3A197"
    ]
  }
};

export const fonts = {
  "display": {
    "family": "YoungSerif_400Regular",
    "pkg": "@expo-google-fonts/young-serif",
    "css": "'Young Serif', Georgia, serif",
    "file": "YoungSerif-Regular.ttf"
  },
  "body": {
    "family": "Figtree_400Regular",
    "pkg": "@expo-google-fonts/figtree",
    "css": "Figtree, system-ui, sans-serif",
    "file": "Figtree-Regular.ttf"
  },
  "bodyMedium": {
    "family": "Figtree_500Medium",
    "pkg": "@expo-google-fonts/figtree",
    "css": "Figtree, system-ui, sans-serif",
    "weight": 500
  },
  "bodySemi": {
    "family": "Figtree_600SemiBold",
    "pkg": "@expo-google-fonts/figtree",
    "css": "Figtree, system-ui, sans-serif",
    "weight": 600,
    "file": "Figtree-SemiBold.ttf"
  },
  "bodyBold": {
    "family": "Figtree_800ExtraBold",
    "pkg": "@expo-google-fonts/figtree",
    "css": "Figtree, system-ui, sans-serif",
    "weight": 800,
    "file": "Figtree-ExtraBold.ttf"
  },
  "hand": {
    "family": "Caveat_600SemiBold",
    "pkg": "@expo-google-fonts/caveat",
    "css": "Caveat, cursive",
    "weight": 600,
    "file": "Caveat-SemiBold.ttf"
  }
} as const;
export type FontKey = keyof typeof fonts;

export const typeScale = {
  "display": {
    "size": 34,
    "line": 40,
    "font": "display",
    "tracking": -0.3
  },
  "title": {
    "size": 27,
    "line": 33,
    "font": "display",
    "tracking": -0.2
  },
  "heading": {
    "size": 21,
    "line": 27,
    "font": "display",
    "tracking": 0
  },
  "subheading": {
    "size": 17,
    "line": 23,
    "font": "bodySemi",
    "tracking": 0
  },
  "body": {
    "size": 16,
    "line": 24,
    "font": "body",
    "tracking": 0
  },
  "bodyStrong": {
    "size": 16,
    "line": 24,
    "font": "bodySemi",
    "tracking": 0
  },
  "callout": {
    "size": 15,
    "line": 21,
    "font": "body",
    "tracking": 0
  },
  "caption": {
    "size": 13,
    "line": 18,
    "font": "bodyMedium",
    "tracking": 0.1
  },
  "overline": {
    "size": 12,
    "line": 16,
    "font": "bodyBold",
    "tracking": 1.2,
    "uppercase": true
  },
  "target": {
    "size": 24,
    "line": 32,
    "font": "display",
    "tracking": 0
  },
  "button": {
    "size": 16,
    "line": 20,
    "font": "bodyBold",
    "tracking": 0.2
  },
  "hand": {
    "size": 24,
    "line": 28,
    "font": "hand",
    "tracking": 0
  }
} as const satisfies Record<string, { size: number; line: number; font: FontKey; tracking: number; uppercase?: boolean }>;
export type TypeVariant = keyof typeof typeScale;

export const spacing = {
  "xxs": 2,
  "xs": 4,
  "sm": 8,
  "md": 12,
  "lg": 16,
  "xl": 24,
  "xxl": 32,
  "xxxl": 48,
  "huge": 64
} as const;
export const radius = {
  "xs": 4,
  "sm": 8,
  "md": 12,
  "lg": 18,
  "xl": 26,
  "card": 20,
  "sheet": 28,
  "pill": 999
} as const;
export const shadows = {
  "low": {
    "color": "#4E2B25",
    "opacity": 0.08,
    "radius": 6,
    "offsetY": 2,
    "elevation": 1,
    "css": "0 1px 2px rgba(78,43,37,.06), 0 2px 8px rgba(78,43,37,.06)"
  },
  "mid": {
    "color": "#4E2B25",
    "opacity": 0.12,
    "radius": 16,
    "offsetY": 6,
    "elevation": 4,
    "css": "0 6px 18px rgba(78,43,37,.12)"
  },
  "high": {
    "color": "#4E2B25",
    "opacity": 0.18,
    "radius": 28,
    "offsetY": 14,
    "elevation": 10,
    "css": "0 14px 40px rgba(58,33,29,.20)"
  },
  "paper": {
    "color": "#4E2B25",
    "opacity": 0.14,
    "radius": 0,
    "offsetY": 3,
    "elevation": 2,
    "css": "0 3px 0 rgba(78,43,37,.14)"
  }
} as const;
export const motion = {
  "duration": {
    "instant": 90,
    "fast": 160,
    "base": 240,
    "slow": 400,
    "gentle": 640,
    "idle": 2400
  },
  "easing": {
    "settle": [
      0.3,
      0.7,
      0.4,
      1
    ],
    "enter": [
      0.2,
      0.8,
      0.2,
      1
    ],
    "exit": [
      0.4,
      0,
      1,
      1
    ],
    "breathe": [
      0.45,
      0,
      0.55,
      1
    ]
  },
  "spring": {
    "soft": {
      "damping": 18,
      "stiffness": 160,
      "mass": 1
    },
    "pop": {
      "damping": 12,
      "stiffness": 220,
      "mass": 0.9
    }
  },
  "rules": [
    "Movement is small and kind: 4–12 pt travel, max 1.04 scale on press-release, no shaking.",
    "A wrong answer gets a 2° wobble and a soft colour change, never a red flash or buzz.",
    "Stamps land with the pop spring (scale 1.15 → 1) plus a 90 ms ink fade-in.",
    "Idle loops (tail sway ±6°, breathing 1.5% scale) last 2.4 s and pause when offscreen.",
    "When Reduce Motion is on: crossfade only (fast, 160 ms), no idle loops, no confetti."
  ]
} as const;

/** illustration colours (for drawing in code, e.g. charts or custom SVG that must match Tomo) */
export const illustration = {
  "ink": "#3A211D",
  "rust": "#C8552E",
  "rustDk": "#9C3E22",
  "rustLt": "#E27A48",
  "cream": "#FFF1DF",
  "creamDk": "#F1D6B8",
  "choc": "#4E2B25",
  "chocLt": "#6E4035",
  "chocDk": "#3A1E19",
  "tan": "#E9A46C",
  "tanLt": "#F4C79A",
  "teal": "#1F5660",
  "tealDk": "#163F47",
  "tealLt": "#2D7079",
  "tealSoft": "#8FBDBE",
  "mustard": "#E8B04B",
  "mustardDk": "#C98E2E",
  "mustardLt": "#F5CF7E",
  "red": "#D24B3E",
  "redDk": "#A8352B",
  "sage": "#7E9A6A",
  "sageDk": "#5F7A4E",
  "sageLt": "#A9C095",
  "plum": "#7E4E68",
  "plumDk": "#5F3850",
  "plumLt": "#A57490",
  "blush": "#F48E78",
  "paper": "#FFF8EC",
  "paperDk": "#F3E2C8",
  "mouth": "#6E2626",
  "tongue": "#E8796A",
  "sky": "#CFE3E0",
  "shadow": "#2A1612"
} as const;
