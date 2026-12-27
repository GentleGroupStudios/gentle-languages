// Copies the brand assets the landing page needs from packages/brand (read-only) into apps/landing,
// subsets the fonts to WOFF2 and draws a few extra pieces (picture postcards, stamps) with the brand's
// own generators. Run it when packages/brand changes:  npm run assets
// The outputs are committed, so the Vercel build does not depend on packages/brand.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import subsetFont from 'subset-font';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.resolve(here, '..');
const repo = path.resolve(app, '..', '..');
const brand = path.join(repo, 'packages', 'brand');
const pub = path.join(app, 'public');

const mk = (d) => fs.mkdirSync(d, { recursive: true });
const cp = (from, to) => { mk(path.dirname(to)); fs.copyFileSync(from, to); };

// ---------- fonts (subset: Latin, Latin-1, Latin Extended-A, punctuation, arrows) ----------
const ranges = [[0x20, 0x7e], [0xa0, 0x17f], [0x2010, 0x2027], [0x2030, 0x203a], [0x2190, 0x2193], [0x20ac, 0x20ac], [0x2122, 0x2122]];
let text = '';
for (const [a, b] of ranges) for (let c = a; c <= b; c++) text += String.fromCodePoint(c);
const fonts = [
  ['YoungSerif-Regular.ttf', 'young-serif.woff2'],
  ['Figtree-Regular.ttf', 'figtree-400.woff2'],
  ['Figtree-SemiBold.ttf', 'figtree-600.woff2'],
  ['Figtree-ExtraBold.ttf', 'figtree-800.woff2'],
  ['Caveat-SemiBold.ttf', 'caveat-600.woff2'],
];
mk(path.join(pub, 'fonts'));
for (const [src, out] of fonts) {
  const buf = await subsetFont(fs.readFileSync(path.join(brand, 'fonts', src)), text, { targetFormat: 'woff2' });
  fs.writeFileSync(path.join(pub, 'fonts', out), buf);
  console.log(`font ${out} ${(buf.length / 1024).toFixed(1)} KB`);
}
for (const f of ['OFL-caveat.txt', 'OFL-figtree.txt', 'OFL-youngserif.txt']) cp(path.join(brand, 'fonts', f), path.join(pub, 'fonts', f));

// ---------- illustrations ----------
const art = [
  'tomo-hero', 'tomo-wave', 'tomo-celebrate', 'tomo-proud-stamp', 'tomo-read-letter', 'tomo-think', 'tomo-sleep-mailbag',
  'tomo-streak-lantern', 'tomo-search-map', 'tomo-offline', 'tomo-head', 'tomo-head-badge', 'tomo-peek', 'onboarding-language',
  'badge-a1', 'badge-a2', 'badge-b1', 'badge-b2', 'badge-c1',
  'spot-postcard', 'spot-stamp', 'spot-passport', 'spot-mailbag', 'spot-envelope', 'spot-teacup', 'spot-lantern', 'spot-map', 'spot-letter', 'spot-stamp-row',
];
for (const a of art) cp(path.join(brand, 'illustrations', 'svg', `${a}.svg`), path.join(pub, 'art', `${a}.svg`));
for (const a of ['tomo-idle-animated', 'tomo-walk-animated']) cp(path.join(brand, 'animation', `${a}.svg`), path.join(pub, 'art', `${a}.svg`));
// language stamp flags (packages/brand/flags/svg, written by build-flags.mjs)
for (const f of ['en', 'de', 'tr', 'bs', 'es', 'fr']) cp(path.join(brand, 'flags', 'svg', `${f}.svg`), path.join(pub, 'art', 'flags', `${f}.svg`));

// ---------- textures ----------
for (const t of ['paper-grain', 'paper-fibers', 'airmail-border', 'postmark-waves', 'postal-dots', 'stamp-edge']) cp(path.join(brand, 'textures', `${t}.svg`), path.join(pub, 'tex', `${t}.svg`));

// ---------- icons (raw SVG, inlined at build time) and logo ----------
for (const dir of ['svg', 'svg-line']) {
  for (const f of fs.readdirSync(path.join(brand, 'icons', dir))) cp(path.join(brand, 'icons', dir, f), path.join(app, 'src', 'brand', 'icons', dir, f));
}
for (const f of ['wordmark.svg', 'lockup.svg', 'lockup-light.svg']) cp(path.join(brand, 'logo', f), path.join(app, 'src', 'brand', 'logo', f));

// ---------- app icon, favicon ----------
const sb = path.join(repo, 'store-assets', 'marketing', 'brand');
cp(path.join(sb, 'favicon.svg'), path.join(pub, 'favicon.svg'));
cp(path.join(sb, 'png', 'favicon-192.png'), path.join(pub, 'icon-192.png'));
cp(path.join(sb, 'png', 'icon-180.png'), path.join(pub, 'apple-touch-icon.png'));
cp(path.join(sb, 'png', 'play-icon-512.png'), path.join(pub, 'icon-512.png'));
cp(path.join(sb, 'feature-graphic.svg'), path.join(pub, 'art', 'feature-graphic.svg'));

// ---------- drawn with the brand generators: picture postcards, postcard back, stamps, lantern ----------
const lib = await import(pathToFileURL(path.join(brand, 'src', 'lib.mjs')).href);
const props = await import(pathToFileURL(path.join(brand, 'src', 'props.mjs')).href);
const svg = (vb, inner, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"><title>${title}</title>${inner}</svg>`;
const scenes = { bridge: 'Stone arch bridge', timber: 'Half-timbered house', tower: 'Round tower with tulips', orange: 'Orange tree in the sun', booth: 'Red phone box', lattice: 'Lattice tower' };
for (const [s, title] of Object.entries(scenes)) {
  lib.resetIds(`pc-${s}`);
  fs.writeFileSync(path.join(pub, 'art', `postcard-${s}.svg`), svg('-90 -64 180 128', props.picturePostcard(0, 0, 0, s, 1), title));
}
lib.resetIds('pcb');
fs.writeFileSync(path.join(pub, 'art', 'postcard-back.svg'), svg('-94 -58 188 116', props.postcard(0, 0, 0, 1), 'Postcard'));
const stampColors = { red: lib.k.red, teal: lib.k.teal, sage: lib.k.sage, mustard: lib.k.mustardDk, plum: lib.k.plum };
for (const [n, color] of Object.entries(stampColors)) {
  lib.resetIds(`st-${n}`);
  fs.writeFileSync(path.join(pub, 'art', `stamp-${n}.svg`), svg('-62 -72 124 144', props.stamp(0, 0, 0, 1, { color }), 'Stamp'));
}
lib.resetIds('pm');
fs.writeFileSync(path.join(pub, 'art', 'postmark.svg'), svg('-40 -40 132 80', props.postmark(0, 0, 0, 1), 'Postmark'));
lib.resetIds('env');
fs.writeFileSync(path.join(pub, 'art', 'envelope.svg'), svg('-88 -60 176 120', props.envelope(0, 0, 0, 1, { seal: lib.k.mustard }), 'Envelope'));
lib.resetIds('lan');
fs.writeFileSync(path.join(pub, 'art', 'lantern.svg'), svg('-150 -140 300 300', props.lantern(0, 0, 1), 'Lantern'));
// ---------- legal drafts (docs/legal is the source of truth) ----------
for (const f of fs.readdirSync(path.join(repo, 'docs', 'legal'))) if (f.endsWith('.md')) cp(path.join(repo, 'docs', 'legal', f), path.join(app, 'src', 'legal', f));
console.log('assets synced');
