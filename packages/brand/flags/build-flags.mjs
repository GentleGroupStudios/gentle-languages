// Writes the stamp flags as standalone SVG files (svg/<code>.svg) from flagData.ts, the same geometry the
// React Native <Flag> uses. Run from the repo root:  node --experimental-strip-types packages/brand/flags/build-flags.mjs
// (Node 22.6+; the flag is not needed from Node 23.6).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const { FLAG_CODES, flagArt, flagCountry, flagLanguageNames, perforations, STAMP } = await import('./flagData.ts');

const shape = (s, clip) => {
  if (s.type === 'rect') return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" fill="${s.fill}"/>`;
  if (s.type === 'circle') return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${s.fill}"/>`;
  if (s.type === 'polygon') return `<polygon points="${s.points}" fill="${s.fill}"/>`;
  return `<path d="${s.d}" fill="${s.fill ?? 'none'}"${s.stroke ? ` stroke="${s.stroke}" stroke-width="${s.strokeWidth}"` : ''}${s.clip ? ` clip-path="url(#${clip(s.clip)})"` : ''}/>`;
};

fs.mkdirSync(path.join(here, 'svg'), { recursive: true });
for (const code of FLAG_CODES) {
  const art = flagArt[code];
  const id = (k) => `${code}-${k}`;
  const w = STAMP.window;
  const holes = perforations.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${STAMP.perforationRadius}" fill="#000"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${STAMP.viewBox}" width="98" height="74" role="img" aria-label="${flagLanguageNames[code]}">`
    + `<title>${flagLanguageNames[code]} (${flagCountry[code]})</title><defs>`
    + `<mask id="${id('perf')}" maskUnits="userSpaceOnUse" x="-1" y="-1" width="51" height="39"><rect width="${STAMP.width}" height="${STAMP.height}" fill="#fff"/>${holes}</mask>`
    + `<clipPath id="${id('win')}"><rect x="${w.x}" y="${w.y}" width="${w.w}" height="${w.h}" rx="${w.r}"/></clipPath>`
    + Object.entries(art.clips ?? {}).map(([k, d]) => `<clipPath id="${id(k)}"><path d="${d}"/></clipPath>`).join('')
    + `</defs>`
    + `<g transform="translate(0.7 1)"><rect width="${STAMP.width}" height="${STAMP.height}" fill="${STAMP.shadow}" mask="url(#${id('perf')})"/></g>`
    + `<rect width="${STAMP.width}" height="${STAMP.height}" fill="${STAMP.paper}" mask="url(#${id('perf')})"/>`
    + `<g clip-path="url(#${id('win')})"><g transform="${STAMP.artTransform}"><g${art.transform ? ` transform="${art.transform}"` : ''}>${art.shapes.map((s) => shape(s, id)).join('')}</g></g></g>`
    + `<rect x="${w.x}" y="${w.y}" width="${w.w}" height="${w.h}" rx="${w.r}" fill="none" stroke="${STAMP.outline}" stroke-width="${STAMP.outlineWidth}"/>`
    + `</svg>\n`;
  fs.writeFileSync(path.join(here, 'svg', `${code}.svg`), svg);
  console.log('flag', code);
}
