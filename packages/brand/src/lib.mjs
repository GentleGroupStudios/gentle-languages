// Drawing helpers shared by every Gentlingo illustration. All art is hand-built vector code.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

export const here = path.dirname(fileURLToPath(import.meta.url));
export const pkg = path.resolve(here, '..');
export const repo = path.resolve(pkg, '..', '..');

/** Brand art palette (illustration colours; UI colours live in tokens.mjs). */
export const k = {
  ink: '#3A211D', // cocoa outline, never black
  rust: '#C8552E', rustDk: '#9C3E22', rustLt: '#E27A48',
  cream: '#FFF1DF', creamDk: '#F1D6B8',
  choc: '#4E2B25', chocLt: '#6E4035', chocDk: '#3A1E19',
  tan: '#E9A46C', tanLt: '#F4C79A',
  teal: '#1F5660', tealDk: '#163F47', tealLt: '#2D7079', tealSoft: '#8FBDBE',
  mustard: '#E8B04B', mustardDk: '#C98E2E', mustardLt: '#F5CF7E',
  red: '#D24B3E', redDk: '#A8352B',
  sage: '#7E9A6A', sageDk: '#5F7A4E', sageLt: '#A9C095',
  plum: '#7E4E68', plumDk: '#5F3850', plumLt: '#A57490',
  blush: '#F48E78', paper: '#FFF8EC', paperDk: '#F3E2C8', mouth: '#6E2626', tongue: '#E8796A',
  sky: '#CFE3E0', shadow: '#2A1612',
};
export const SW = 7; // master outline weight in the 600-unit character space

// ---------- ids ----------
let uid = 0;
export const id = (p = 'c') => `${p}${(uid++).toString(36)}`;
export const resetIds = (prefix) => { uid = 0; idPrefix = prefix; };
let idPrefix = 'g';
export const nid = (p = 'c') => `${idPrefix}-${p}${(uid++).toString(36)}`;

// ---------- primitives ----------
const f = (v) => (Math.round(v * 10) / 10).toString();
export const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
export const S = (d, stroke, sw, o = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
export const E = (cx, cy, rx, ry, fill, o = '') => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${o}/>`;
export const C = (cx, cy, r, fill, o = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" ${o}/>`;
export const ellD = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)} Z`;
export const rrD = (x, y, w, h, r) => `M${f(x + r)} ${f(y)} L${f(x + w - r)} ${f(y)} Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + r)} L${f(x + w)} ${f(y + h - r)} Q${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)} L${f(x + r)} ${f(y + h)} Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - r)} L${f(x)} ${f(y + r)} Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)} Z`;
export const g = (inner, t = '', o = '') => `<g${t ? ` transform="${t}"` : ''} ${o}>${inner}</g>`;

/** A filled shape whose shading layers are clipped to it, with the ink outline on top. */
export function shaded(d, base, layers = [], ink = k.ink, sw = SW, extra = '') {
  const c = nid('k');
  return `<clipPath id="${c}"><path d="${d}"/></clipPath><path d="${d}" fill="${base}"/>` +
    (layers.length ? `<g clip-path="url(#${c})">${layers.join('')}</g>` : '') +
    (ink ? `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>` : '');
}
/** plain filled + outlined shape (no clipping) */
export const O = (d, fill, sw = SW, ink = k.ink, o = '') => `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;

/** capsule path from (x1,y1) to (x2,y2), width w */
export function capsule(x1, y1, x2, y2, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), r = w / 2, nx = -Math.sin(a) * r, ny = Math.cos(a) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
}
/** tapered limb from (x1,y1) (width w1) bending through control (cx,cy) to (x2,y2) (width w2) with a round end */
export function limb(x1, y1, cx, cy, x2, y2, w1, w2) {
  const n = 14, pts = [], L = [], R = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    pts.push([u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2]);
  }
  for (let i = 0; i <= n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), w = (w1 + (w2 - w1) * (i / n)) / 2;
    L.push([pts[i][0] - Math.sin(ang) * w, pts[i][1] + Math.cos(ang) * w]);
    R.push([pts[i][0] + Math.sin(ang) * w, pts[i][1] - Math.cos(ang) * w]);
  }
  const r2 = w2 / 2, r1 = w1 / 2;
  return 'M' + L.map((p) => p.map(f).join(' ')).join(' L') +
    ` A${f(r2)} ${f(r2)} 0 0 0 ${R[n].map(f).join(' ')} L` + R.slice().reverse().map((p) => p.map(f).join(' ')).join(' L') +
    ` A${f(r1)} ${f(r1)} 0 0 0 ${L[0].map(f).join(' ')} Z`;
}
export function polyD(cx, cy, r, n, rot = -90) {
  const pts = [...Array(n)].map((_, i) => { const a = (rot + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  return 'M' + pts.map((p) => p.map(f).join(' ')).join(' L') + ' Z';
}
/** rounded polygon via quadratic corners */
export function roundPolyD(cx, cy, r, n, rad = 0.18, rot = -90) {
  const pts = [...Array(n)].map((_, i) => { const a = (rot + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  let d = '';
  pts.forEach((p, i) => {
    const prev = pts[(i - 1 + n) % n], next = pts[(i + 1) % n];
    const a = [p[0] + (prev[0] - p[0]) * rad, p[1] + (prev[1] - p[1]) * rad];
    const b = [p[0] + (next[0] - p[0]) * rad, p[1] + (next[1] - p[1]) * rad];
    d += (i === 0 ? 'M' : 'L') + a.map(f).join(' ') + ' Q' + p.map(f).join(' ') + ' ' + b.map(f).join(' ') + ' ';
  });
  return d + 'Z';
}
/** scalloped circle (stamp / rosette) */
export function scallopD(cx, cy, r, n, depth) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, am = (a0 + a1) / 2;
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    const c = [cx + (r + depth) * Math.cos(am), cy + (r + depth) * Math.sin(am)];
    d += (i === 0 ? `M${p0.map(f).join(' ')} ` : '') + `Q${c.map(f).join(' ')} ${p1.map(f).join(' ')} `;
  }
  return d + 'Z';
}
/** perforated stamp rectangle: semicircle bites along all edges */
export function perfRectD(x, y, w, h, r, step) {
  const nx = Math.max(2, Math.round(w / step)), ny = Math.max(2, Math.round(h / step));
  const sx = w / nx, sy = h / ny;
  let d = `M${f(x)} ${f(y)} `;
  for (let i = 0; i < nx; i++) d += `L${f(x + sx * i + sx / 2 - r)} ${f(y)} A${r} ${r} 0 0 0 ${f(x + sx * i + sx / 2 + r)} ${f(y)} `;
  d += `L${f(x + w)} ${f(y)} `;
  for (let i = 0; i < ny; i++) d += `L${f(x + w)} ${f(y + sy * i + sy / 2 - r)} A${r} ${r} 0 0 0 ${f(x + w)} ${f(y + sy * i + sy / 2 + r)} `;
  d += `L${f(x + w)} ${f(y + h)} `;
  for (let i = nx - 1; i >= 0; i--) d += `L${f(x + sx * i + sx / 2 + r)} ${f(y + h)} A${r} ${r} 0 0 0 ${f(x + sx * i + sx / 2 - r)} ${f(y + h)} `;
  d += `L${f(x)} ${f(y + h)} `;
  for (let i = ny - 1; i >= 0; i--) d += `L${f(x)} ${f(y + sy * i + sy / 2 + r)} A${r} ${r} 0 0 0 ${f(x)} ${f(y + sy * i + sy / 2 - r)} `;
  return d + 'Z';
}
/** wobbly blob around a circle, deterministic */
export function blobD(cx, cy, r, wob = 0.06, n = 9, seed = 1) {
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); };
  const pts = [...Array(n)].map((_, i) => { const a = (i / n) * Math.PI * 2; const rr = r * (1 + (rnd(i) - 0.5) * 2 * wob); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${p1.map(f).join(' ')} `;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1.map(f).join(' ')} ${c2.map(f).join(' ')} ${p2.map(f).join(' ')} `;
  }
  return d + 'Z';
}

// ---------- text to outlines (no font dependency in the output) ----------
const fontCache = new Map();
export function font(name) {
  if (!fontCache.has(name)) fontCache.set(name, opentype.parse(fs.readFileSync(path.join(pkg, 'fonts', name)).buffer.slice(0)));
  return fontCache.get(name);
}
export const FONTS = { display: 'YoungSerif-Regular.ttf', body: 'Figtree-Regular.ttf', semi: 'Figtree-SemiBold.ttf', bold: 'Figtree-ExtraBold.ttf', hand: 'Caveat-SemiBold.ttf' };
/** text as an SVG path string. anchor: start | middle | end; y is the baseline unless vcenter */
export function textD(str, { family = 'display', size = 40, x = 0, y = 0, anchor = 'middle', vcenter = false, tracking = 0 } = {}) {
  const fo = font(FONTS[family] || family);
  let w = fo.getAdvanceWidth(str, size, { kerning: true }) + tracking * (str.length - 1);
  let sx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  let by = y;
  if (vcenter) {
    const bb = fo.getPath(str, 0, 0, size).getBoundingBox();
    by = y - (bb.y1 + bb.y2) / 2;
  }
  if (!tracking) return fo.getPath(str, sx, by, size, { kerning: true }).toPathData(1);
  let d = '';
  for (const ch of str) { d += fo.getPath(ch, sx, by, size).toPathData(1); sx += fo.getAdvanceWidth(ch, size) + tracking; }
  return d;
}
export const T = (str, fill, opts, o = '') => `<path d="${textD(str, opts)}" fill="${fill}" ${o}/>`;

export const svgDoc = (w, h, inner, { vb = `0 0 ${w} ${h}`, title = '' } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${title ? `<title>${title}</title>` : ''}${inner}</svg>`;
