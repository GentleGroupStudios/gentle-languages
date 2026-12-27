import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, '..', '..');
const browser = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const fontsCss = fs.readFileSync(path.join(here, 'fonts', 'fonts.css'), 'utf8');
const tmp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'concepts-')));
let n = 0;
export function renderHtml(body, w, h, outPng, { bg = 'transparent', css = '' } = {}) {
  const k = n++;
  const html = path.join(tmp, `p${k}.html`);
  fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}html,body{margin:0;background:${bg};width:${w}px;height:${h}px;overflow:hidden}${css}</style></head><body>${body}</body></html>`);
  const shot = path.join(tmp, `p${k}.png`);
  execFileSync(browser, ['--headless=new', `--user-data-dir=${path.join(tmp, 'profile').replace(/\\/g, '/')}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--virtual-time-budget=3000', `--window-size=${w},${h}`, `--screenshot=${shot.replace(/\\/g, '/')}`, `file:///${html.replace(/\\/g, '/')}`], { stdio: 'ignore' });
  fs.mkdirSync(path.dirname(outPng), { recursive: true });
  fs.copyFileSync(shot, outPng);
}
export function renderSvg(svg, w, h, outPng) {
  renderHtml(svg.replace(/<svg /, `<svg style="display:block;width:${w}px;height:${h}px" `), w, h, outPng);
}
export const dataUri = (png) => 'data:image/png;base64,' + fs.readFileSync(png).toString('base64');

// ---------- drawing helpers ----------
let uid = 0;
export const id = (p = 'c') => `${p}${uid++}`;
/** shape with clipped shading layers and an ink outline on top */
export function shaded(d, base, layers = [], ink, sw, extra = '') {
  const c = id('clip');
  return `<clipPath id="${c}"><path d="${d}"/></clipPath><path d="${d}" fill="${base}"/>` +
    (layers.length ? `<g clip-path="url(#${c})">${layers.join('')}</g>` : '') +
    (ink ? `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>` : '');
}
export const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
export const S = (d, stroke, sw, o = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
export const E = (cx, cy, rx, ry, fill, o = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${o}/>`;
export const ellD = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
/** capsule path from (x1,y1) to (x2,y2) with width w */
export function capsule(x1, y1, x2, y2, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), r = w / 2, nx = -Math.sin(a) * r, ny = Math.cos(a) * r;
  const f = (v) => v.toFixed(1);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
}
export function hexD(cx, cy, r, rot = -90) {
  const pts = [...Array(6)].map((_, i) => { const a = (rot + i * 60) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z';
}
export const svgDoc = (w, h, inner, vb = `0 0 ${w} ${h}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${inner}</svg>`;
