import { shaded, P, S, E, ellD, capsule } from './lib.mjs';
import { eyes, mouth } from './face.mjs';
export const pal = {
  ink: '#3B2230', glaze: '#8C3F63', glazeDk: '#6A2C4A', glazeLt: '#B05B82', plate: '#FFF4E4', plateDk: '#F3DCC0', body: '#FCEBD5', bodyDk: '#EFCFAE', bodyLt: '#FFFAF1',
  saffron: '#F2B544', saffronDk: '#D8922C', coral: '#EE7B5B', teal: '#3E7C7A', blush: '#F59A8C', steam: '#C99AB2',
};
const k = pal, sw = 7;
const belly = 'M300 214 C410 214 474 286 474 372 C474 456 404 506 300 506 C196 506 126 456 126 372 C126 286 190 214 300 214 Z';
function spout(lift = 0) {
  const d = `M150 352 C118 344 96 316 84 ${270 - lift} C80 ${256 - lift} 90 ${248 - lift} 102 ${254 - lift} C116 ${262 - lift} 120 ${284 - lift} 134 300 C146 312 160 316 170 318 Z`;
  return shaded(d, k.glaze, [P('M60 300 Q110 330 160 340 L170 380 L60 380Z', k.glazeDk)], k.ink, sw) +
    E(92, 252 - lift, 12, 6, k.glazeDk, `transform="rotate(-30 92 ${252 - lift})" stroke="${k.ink}" stroke-width="5"`);
}
function handle() {
  const d = 'M452 296 C520 284 552 330 544 382 C538 426 504 448 466 446 L462 418 C494 418 514 400 516 376 C520 342 498 318 458 326 Z';
  return shaded(d, k.glaze, [P('M500 300 L560 300 L560 460 L500 460Z', k.glazeDk)], k.ink, sw);
}
function lid(tilt = 0) {
  const base = 'M196 226 Q300 196 404 226 Q410 242 396 248 Q300 226 204 248 Q190 242 196 226 Z';
  const dome = 'M214 230 C220 172 262 146 300 146 C338 146 380 172 386 230 Q300 208 214 230 Z';
  const knob = ellD(300, 132, 24, 20);
  return `<g transform="rotate(${tilt} 300 230)">` + shaded(dome, k.glaze, [P('M330 140 C380 170 392 220 392 240 L420 240 L420 130Z', k.glazeDk), E(262, 178, 22, 11, k.glazeLt, 'opacity=".8" transform="rotate(-30 262 178)"')], k.ink, sw) +
    S('M234 206 Q300 190 366 206', k.saffron, 7, 'stroke-dasharray="1 15"') +
    shaded(base, k.glazeDk, [], k.ink, sw) + shaded(knob, k.saffron, [E(292, 124, 8, 5, '#FFE0A0')], k.ink, sw) + '</g>';
}
function tulip(x, y, sc = 1, c = k.saffron) {
  return `<g transform="translate(${x} ${y}) scale(${sc})">` + S('M0 0 L0 26', k.teal, 5) + P('M0 20 Q-16 14 -18 2 Q-6 4 0 16 Z', k.teal) + P('M0 22 Q16 16 18 4 Q6 6 0 18 Z', k.teal) +
    P('M-13 -22 Q-16 -2 0 4 Q16 -2 13 -22 L7 -12 L0 -26 L-7 -12 Z', c) + '</g>';
}
export function head({ eyes: ey = 'open', mouth: mo = 'smile', lidTilt = 0, steam = true } = {}) {
  const band = 'M100 400 Q300 452 500 400 L500 560 L100 560 Z';
  const bandEdge = S('M100 400 Q300 452 500 400', k.saffron, 7) + S('M100 418 Q300 470 500 418', k.ink, 0);
  const dots = [...Array(13)].map((_, i) => { const x = 150 + i * 25; const y = 400 + 52 * (1 - Math.pow((x - 300) / 200, 2)) * 0.98 + 22; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="4.5" fill="${k.plate}"/>`; }).join('');
  const pattern = P(band, k.glaze) + bandEdge + dots + tulip(196, 470, .95) + tulip(404, 470, .95) + tulip(300, 488, .9, k.coral);
  const shade = P('M392 228 C470 280 492 380 462 476 L520 476 L520 220Z', '#5A2A3C', 'opacity=".16"');
  const hl = E(192, 300, 26, 50, k.bodyLt, 'opacity=".9" transform="rotate(28 192 300)"');
  return shaded(belly, k.body, [pattern, shade, hl], k.ink, sw) +
    E(234, 372, 17, 10, k.blush, 'opacity=".75"') + E(366, 372, 17, 10, k.blush, 'opacity=".75"') +
    eyes(k.ink, ey, 258, 342, 338, 15, 19) + mouth(k.ink, mo, 300, 374, 15) +
    lid(lidTilt) + (steam ? S('M300 102 C278 84 318 70 298 46 C288 34 300 22 310 18', k.steam, 9, 'opacity=".95"') + S('M332 96 C320 84 340 76 330 62', k.steam, 7, 'opacity=".75"') : '');
}
function nub(x1, y1, x2, y2) { return shaded(capsule(x1, y1, x2, y2, 38), k.glaze, [E(x2, y2, 14, 14, k.glazeLt, 'opacity=".5"')], k.ink, sw); }
/** full body in a 600x600 box. pose: stand | wave | cheer | think | read */
export function body({ pose = 'stand', ...face } = {}) {
  const ground = E(300, 548, 180, 14, '#2A1420', 'opacity=".16"');
  const foot = 'M196 486 Q300 520 404 486 L410 520 Q410 534 394 534 L206 534 Q190 534 190 520 Z';
  const feet = shaded(ellD(236, 528, 34, 18), k.glazeDk, [], k.ink, sw) + shaded(ellD(364, 528, 34, 18), k.glazeDk, [], k.ink, sw);
  let arms = '';
  if (pose === 'wave') arms = nub(452, 400, 500, 300);
  if (pose === 'cheer') arms = nub(150, 410, 96, 330).replace(/.*/, '') + nub(452, 400, 510, 310);
  if (pose === 'think') arms = nub(452, 400, 470, 300);
  if (pose === 'read') arms = '';
  const book = pose === 'read' ? `<g transform="translate(300 448)">` +
    P('M-96 -40 Q-48 -58 0 -40 L0 40 Q-48 22 -96 40 Z', k.plate, `stroke="${k.ink}" stroke-width="6" stroke-linejoin="round"`) +
    P('M96 -40 Q48 -58 0 -40 L0 40 Q48 22 96 40 Z', k.plate, `stroke="${k.ink}" stroke-width="6" stroke-linejoin="round"`) +
    S('M-78 -22 Q-48 -32 -16 -24 M-78 -6 Q-48 -16 -16 -8 M16 -24 Q48 -32 78 -22 M16 -8 Q48 -16 78 -6', k.plateDk, 4) +
    P('M-100 40 Q-48 24 0 42 Q48 24 100 40 L100 50 Q48 34 0 52 Q-48 34 -100 50 Z', k.teal, `stroke="${k.ink}" stroke-width="5" stroke-linejoin="round"`) + '</g>' + nub(170, 450, 214, 470) + nub(430, 450, 386, 470) : '';
  return ground + feet + handle() + spout(pose === 'cheer' ? 40 : 0) + head({ ...face, lidTilt: pose === 'cheer' ? -10 : 0 }) + arms + book;
}
export function icon({ s = 2.05, cx = 492, cy = 650 } = {}) {
  const tx = cx - 300 * s, ty = cy - 330 * s;
  return `<defs><radialGradient id="dbg" cx=".4" cy=".3" r=".95"><stop offset="0" stop-color="#F8CB6A"/><stop offset=".6" stop-color="#F2B544"/><stop offset="1" stop-color="#E39A34"/></radialGradient></defs>` +
    `<rect width="1024" height="1024" fill="url(#dbg)"/><circle cx="512" cy="520" r="370" fill="#FFF4E4" opacity=".28"/>` +
    `<g transform="translate(${tx} ${ty}) scale(${s})">${body({})}</g>`;
}
