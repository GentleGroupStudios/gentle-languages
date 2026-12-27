// Gentlingo language flags: one geometry source for the React Native <Flag> component and the SVG files in ./svg
// (written by build-flags.mjs). Each flag sits on a small perforated "postage stamp" in cream paper with a cocoa
// outline, matching the icon set. Languages are not countries: the flag stands for the language and always comes
// with its name (endonym) in the UI and in the accessibility label.
//
// Stamp tile: viewBox 0 0 49 37 (48×36 stamp + 1 unit for the soft paper shadow). The flag window is 39×26 (3:2)
// at (4.5, 5); every flag is drawn in a 60×40 box and scaled by 0.65 into the window.

export type FlagCode = 'en' | 'de' | 'tr' | 'bs' | 'es' | 'fr';
export const FLAG_CODES: readonly FlagCode[] = ['en', 'de', 'tr', 'bs', 'es', 'fr'];

/** Endonyms, used as default accessibility label. */
export const flagLanguageNames: Record<FlagCode, string> = {
  en: 'English', de: 'Deutsch', tr: 'Türkçe', bs: 'Bosanski', es: 'Español', fr: 'Français',
};
/** Which country flag stands for the language. */
export const flagCountry: Record<FlagCode, string> = {
  en: 'United Kingdom', de: 'Germany', tr: 'Türkiye', bs: 'Bosnia and Herzegovina', es: 'Spain', fr: 'France',
};

export const STAMP = {
  viewBox: '0 0 49 37',
  width: 48,
  height: 36,
  /** aspect ratio height / width of the whole tile */
  ratio: 37 / 49,
  paper: '#FFFBF4',
  shadow: 'rgba(78,43,37,0.22)',
  outline: '#4E2B25',
  outlineWidth: 2.2,
  window: { x: 4.5, y: 5, w: 39, h: 26, r: 2.4 },
  /** flag art (60×40) → window */
  artTransform: 'translate(4.5 5) scale(0.65)',
  perforationRadius: 1.55,
} as const;

/** Perforation holes (centres on the stamp edge), every 4 units. */
export const perforations: readonly [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let x = 2; x <= 46; x += 4) { out.push([x, 0], [x, 36]); }
  for (let y = 2; y <= 34; y += 4) { out.push([0, y], [48, y]); }
  return out;
})();

export type FlagShape =
  | { type: 'rect'; x: number; y: number; w: number; h: number; fill: string }
  | { type: 'path'; d: string; fill?: string; stroke?: string; strokeWidth?: number; clip?: string }
  | { type: 'circle'; cx: number; cy: number; r: number; fill: string }
  | { type: 'polygon'; points: string; fill: string };

export interface FlagArt {
  /** extra transform inside the 60×40 box (e.g. a crop of a 2:1 flag) */
  transform?: string;
  /** named clip paths (path data, same coordinate system as the shapes) */
  clips?: Record<string, string>;
  shapes: FlagShape[];
}

const r2 = (n: number) => Math.round(n * 1000) / 1000;
/** five-pointed star, one point up (or rotated by `rot` degrees) */
export function starPoints(cx: number, cy: number, r: number, rot = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = ((rot + i * 36) * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : r * 0.381966;
    pts.push(`${r2(cx + rr * Math.cos(rad))},${r2(cy + rr * Math.sin(rad))}`);
  }
  return pts.join(' ');
}

export const flagArt: Record<FlagCode, FlagArt> = {
  // United Kingdom (Union Jack), the 2:1 pattern fitted to 3:2 so the diagonals still run corner to corner.
  // Red saltire counterchanged with the white (clip "t", as in the official construction).
  en: {
    clips: { t: 'M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z' },
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 60, h: 40, fill: '#012169' },
      { type: 'path', d: 'M0,0 L60,40 M60,0 L0,40', stroke: '#FFFFFF', strokeWidth: 8 },
      { type: 'path', d: 'M0,0 L60,40 M60,0 L0,40', stroke: '#C8102E', strokeWidth: 5.2, clip: 't' },
      { type: 'path', d: 'M30,0 v40 M0,20 h60', stroke: '#FFFFFF', strokeWidth: 13.3 },
      { type: 'path', d: 'M30,0 v40 M0,20 h60', stroke: '#C8102E', strokeWidth: 8 },
    ],
  },
  // Germany: black, red, gold
  de: {
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 60, h: 13.34, fill: '#000000' },
      { type: 'rect', x: 0, y: 13.33, w: 60, h: 13.34, fill: '#DD0000' },
      { type: 'rect', x: 0, y: 26.66, w: 60, h: 13.34, fill: '#FFCE00' },
    ],
  },
  // Türkiye, official construction (Turkish Flag Law) with G = 40, flag 3:2: outer crescent circle centre 0.5G from
  // the hoist, diameter 0.5G; inner circle 0.0625G further right, diameter 0.4G; star circumcircle diameter 0.25G,
  // 1/3 G from the inner circle, one point towards the hoist (1200×800 reference coordinates scaled by 0.05).
  tr: {
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 60, h: 40, fill: '#E30A17' },
      { type: 'circle', cx: 21.25, cy: 20, r: 10, fill: '#FFFFFF' },
      { type: 'circle', cx: 23.75, cy: 20, r: 8, fill: '#E30A17' },
      { type: 'polygon', points: starPoints(34.1667, 20, 5, 180), fill: '#FFFFFF' },
    ],
  },
  // Bosnia and Herzegovina (1:2), shown as the central 3:2 crop (x 100–700 of an 800×400 drawing), which keeps
  // the whole yellow triangle and the full diagonal of nine white stars (half stars at top and bottom edge).
  bs: {
    transform: 'scale(0.1) translate(-100 0)',
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 800, h: 400, fill: '#002395' },
      { type: 'polygon', points: '221.5,0 621.5,0 621.5,400', fill: '#FECB00' },
      ...Array.from({ length: 9 }, (_, i): FlagShape => ({ type: 'polygon', points: starPoints(164.5 + i * 50, i * 50, 33), fill: '#FFFFFF' })),
    ],
  },
  // Spain: red, yellow (double height), red; coat of arms omitted at stamp size
  es: {
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 60, h: 40, fill: '#AA151B' },
      { type: 'rect', x: 0, y: 10, w: 60, h: 20, fill: '#F1BF00' },
    ],
  },
  // France: blue, white, red
  fr: {
    shapes: [
      { type: 'rect', x: 0, y: 0, w: 20.01, h: 40, fill: '#0055A4' },
      { type: 'rect', x: 20, y: 0, w: 20.01, h: 40, fill: '#FFFFFF' },
      { type: 'rect', x: 40, y: 0, w: 20, h: 40, fill: '#EF4135' },
    ],
  },
};
