import { shaded, P, S, E, ellD, capsule, hexD, id } from './lib.mjs';
export const pal = {
  ink: '#4A2C2A', skin: '#A7B98E', skinDk: '#82976C', skinLt: '#C9D6B0',
  shell: '#B86A3C', shellDk: '#8E4C2A', rim: '#9A5531',
  patches: ['#E7A845', '#D9714A', '#E8A397', '#7E4E68', '#F1C77A', '#C65B3E', '#B7794F'],
  stitch: '#FFF3E0', scarf: '#C9463A', scarfDk: '#9E3229', scarfStripe: '#F4D9A6',
  bag: '#7E4E68', bagDk: '#5E384E', blush: '#F2777E', cream: '#FBF1E3',
};
const k = pal, sw = 7;

function eyes(type, cx1, cx2, cy) {
  if (type === 'happy') return [cx1, cx2].map((x) => S(`M${x - 14} ${cy + 4} Q${x} ${cy - 14} ${x + 14} ${cy + 4}`, k.ink, 7)).join('');
  if (type === 'closed') return [cx1, cx2].map((x) => S(`M${x - 14} ${cy} Q${x} ${cy + 12} ${x + 14} ${cy}`, k.ink, 6)).join('');
  const dx = type === 'up' ? 5 : 0, dy = type === 'up' ? -6 : 0;
  return [cx1, cx2].map((x) => E(x, cy, 14, 18, k.ink) + E(x + dx, cy + dy, 13.5, 17.5, k.ink) +
    `<circle cx="${x - 4 + dx}" cy="${cy - 7 + dy}" r="5.5" fill="#fff"/><circle cx="${x + 5 + dx}" cy="${cy + 6 + dy}" r="2.4" fill="#fff" opacity=".8"/>`).join('');
}
function mouth(type, cx, cy) {
  if (type === 'open') return shaded(`M${cx - 15} ${cy - 3} Q${cx} ${cy - 1} ${cx + 15} ${cy - 3} Q${cx + 13} ${cy + 18} ${cx} ${cy + 18} Q${cx - 13} ${cy + 18} ${cx - 15} ${cy - 3} Z`, '#7A2E2A', [E(cx, cy + 18, 10, 7, '#E8796A')], k.ink, 5);
  if (type === 'o') return E(cx, cy + 4, 6, 7, '#7A2E2A', `stroke="${k.ink}" stroke-width="4"`);
  if (type === 'sleep') return S(`M${cx - 7} ${cy + 2} Q${cx} ${cy + 7} ${cx + 7} ${cy + 2}`, k.ink, 5);
  return S(`M${cx - 15} ${cy - 1} Q${cx} ${cy + 13} ${cx + 15} ${cy - 1}`, k.ink, 6);
}
function leg(cx, top, bottom, w, fill, dk) {
  const d = `M${cx - w / 2} ${top} L${cx - w / 2 - 4} ${bottom - 16} Q${cx - w / 2 - 4} ${bottom} ${cx - w / 2 + 14} ${bottom} L${cx + w / 2 - 14} ${bottom} Q${cx + w / 2 + 4} ${bottom} ${cx + w / 2 + 4} ${bottom - 16} L${cx + w / 2} ${top} Z`;
  return shaded(d, fill, [P(`M${cx + w / 2 - 14} ${top} L${cx + w} ${top} L${cx + w} ${bottom + 4} L${cx + w / 2 - 12} ${bottom + 4} Z`, dk)], k.ink, sw) +
    [-1, 0, 1].map((i) => S(`M${cx + i * w * 0.26 - 5} ${bottom - 3} Q${cx + i * w * 0.26} ${bottom - 11} ${cx + i * w * 0.26 + 5} ${bottom - 3}`, k.cream, 4)).join('');
}
function arm(x1, y1, x2, y2) { // raised front leg as a soft capsule with a 3-toe hand
  const d = capsule(x1, y1, x2, y2, 40);
  return shaded(d, k.skin, [P(capsule(x1 + 8, y1 + 6, x2 + 8, y2 + 6, 22), k.skinDk, 'opacity=".0"')], k.ink, sw);
}
function shell() {
  const dome = 'M100 392 C100 236 196 150 312 150 C428 150 520 236 520 392 Z';
  const r = 54, cx = 312, cy = 276, dx = r * 1.732 + 8, dy = r * 1.5 + 5;
  const centers = [[cx, cy], [cx - dx, cy], [cx + dx, cy], [cx - dx / 2, cy - dy], [cx + dx / 2, cy - dy], [cx - dx / 2, cy + dy], [cx + dx / 2, cy + dy]];
  const patches = centers.map(([x, y], i) => P(hexD(x, y, r), k.patches[i], `stroke="${k.shell}" stroke-width="10" stroke-linejoin="round"`) +
    S(hexD(x, y, r - 13), k.stitch, 3.5, 'stroke-dasharray="7 8" opacity=".85"') + `<text x="${x}" y="${y + 13}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="38" fill="${k.stitch}" opacity=".9">${['A','ß','ğ','ñ','č','é','ü'][i]}</text>`).join('');
  const shade = P('M430 120 C540 210 560 330 540 420 L640 420 L640 100 Z', '#3A1E14', 'opacity=".28"');
  const hl = P('M150 300 C150 230 200 180 262 166 C215 200 185 245 178 305 Z', '#FFF6E6', 'opacity=".35"');
  const rim = 'M88 364 Q312 392 532 364 Q550 384 534 406 Q312 436 86 406 Q70 384 88 364 Z';
  return shaded(dome, k.shell, [patches, shade, hl], k.ink, sw) +
    shaded(rim, k.rim, [P('M60 404 Q312 426 560 404 L560 450 L60 450 Z', k.shellDk), P('M440 350 L540 350 L540 420 L440 420Z', '#3A1E14', 'opacity=".2"')], k.ink, sw) +
    S('M100 386 Q312 412 520 386', k.stitch, 3.5, 'stroke-dasharray="8 9" opacity=".75"');
}
function bag() {
  const g = 'translate(424 222) rotate(22) scale(.74)';
  const body = 'M-52 -30 Q-52 -42 -40 -42 L40 -42 Q52 -42 52 -30 L54 26 Q54 40 40 40 L-40 40 Q-54 40 -54 26 Z';
  const flap = 'M-54 -34 Q-54 -46 -42 -46 L42 -46 Q54 -46 54 -34 L52 2 Q30 16 0 16 Q-30 16 -52 2 Z';
  const roll = 'M-46 -76 L46 -76 Q62 -76 62 -61 Q62 -46 46 -46 L-46 -46 Q-62 -46 -62 -61 Q-62 -76 -46 -76 Z';
  return S('M352 168 Q392 230 372 376', k.ink, 8) + S('M488 262 Q458 310 470 372', k.ink, 8) +
    `<g transform="${g}">` +
    shaded(roll, k.patches[4], [P('M-70 -62 L70 -62 L70 -40 L-70 -40Z', '#D9A24F')], k.ink, sw) +
    S('M-30 -76 L-30 -46 M30 -76 L30 -46', k.scarf, 6) +
    shaded(body, k.bag, [P('M20 -50 L60 -50 L60 50 L20 50Z', k.bagDk)], k.ink, sw) +
    shaded(flap, '#93607C', [], k.ink, sw) +
    `<rect x="-11" y="2" width="22" height="18" rx="5" fill="${k.patches[0]}" stroke="${k.ink}" stroke-width="5"/></g>`;
}
function scarf(flutter = false) {
  const band = 'M84 318 Q150 352 220 322 L226 356 Q152 392 82 350 Z';
  const tail = flutter ? 'M196 344 Q250 330 290 296 L304 322 Q262 362 206 372 Z' : 'M182 346 Q214 384 218 436 L186 442 Q182 392 160 356 Z';
  const fr = flutter ? S('M292 298 L306 290 M298 309 L312 303 M302 320 L316 316', k.scarf, 5) : S('M190 442 L188 456 M201 441 L201 455 M212 438 L214 452', k.scarf, 5);
  const stripes = (d) => S(d, k.scarfStripe, 7);
  return shaded(tail, k.scarf, [stripes(flutter ? 'M250 326 L262 352' : 'M170 380 L204 376'), stripes(flutter ? 'M276 306 L288 332' : 'M178 408 L212 404')], k.ink, sw) + fr +
    shaded(band, k.scarf, [stripes('M118 322 L112 360'), stripes('M186 322 L192 362'), P('M84 344 Q150 380 226 346 L226 400 L84 400Z', k.scarfDk)], k.ink, sw);
}
export function head({ eyes: ey = 'open', mouth: mo = 'smile', tilt = 0, lids = false } = {}) {
  const hd = ellD(150, 262, 92, 84);
  const shade = P('M40 280 Q150 380 260 270 L260 380 L40 380Z', k.skinDk, 'opacity=".9"');
  const hl = E(118, 214, 40, 22, k.skinLt, 'opacity=".6" transform="rotate(-18 118 214)"');
  const spots = E(196, 210, 9, 6, k.skinDk, 'opacity=".7"') + E(214, 228, 5, 4, k.skinDk, 'opacity=".7"');
  return `<g transform="rotate(${tilt} 150 300)">` + shaded(hd, k.skin, [shade, hl, spots], k.ink, sw) +
    E(98, 292, 15, 9, k.blush, 'opacity=".6"') + E(204, 292, 15, 9, k.blush, 'opacity=".6"') +
    eyes(ey, 118, 184, 256) + `<circle cx="144" cy="279" r="2.6" fill="${k.ink}"/><circle cx="158" cy="279" r="2.6" fill="${k.ink}"/>` +
    mouth(mo, 151, 292) + '</g>';
}
/** full body, 600x520 box. pose: stand | wave | cheer | think | sleep */
export function body({ pose = 'stand', ...face } = {}) {
  const neck = P('M112 300 L116 372 L214 372 L198 300 Z', k.skin, `stroke="${k.ink}" stroke-width="${sw}"`);
  const farLegs = leg(470, 380, 456, 58, k.skinDk, k.skinDk) + leg(262, 380, 452, 54, k.skinDk, k.skinDk);
  const nearLegs = leg(410, 384, 466, 66, k.skin, k.skinDk) + (pose === 'wave' || pose === 'cheer' ? '' : leg(168, 384, 468, 66, k.skin, k.skinDk));
  let arms = '';
  if (pose === 'wave') arms = arm(120, 360, 48, 262) + leg(168, 384, 468, 66, k.skin, k.skinDk).replace(/.*/, '');
  if (pose === 'cheer') arms = arm(112, 356, 40, 250) + arm(214, 356, 278, 246);
  const front = (pose === 'wave') ? leg(200, 386, 468, 62, k.skin, k.skinDk) : '';
  const ground = E(310, 466, 240, 16, '#3A1E14', 'opacity=".14"');
  return ground + farLegs + shell() + bag() + nearLegs + front + neck + scarf(pose === 'cheer') + arms + head(face);
}
export function icon({ s = 2.55, cx = 478, cy = 520 } = {}) {
  const tx = cx - 150 * s, ty = cy - 262 * s;
  return `<defs><radialGradient id="mbg" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#F6C08A"/><stop offset=".55" stop-color="#EC9A63"/><stop offset="1" stop-color="#D9714A"/></radialGradient></defs>` +
    `<rect width="1024" height="1024" fill="url(#mbg)"/>` +
    `<circle cx="512" cy="470" r="330" fill="#FBE3C4" opacity=".35"/>` +
    `<g transform="translate(${tx} ${ty}) scale(${s})">${body({})}</g>`;
}
