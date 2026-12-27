import { shaded, P, S, E, ellD, capsule } from './lib.mjs';
import { eyes, mouth } from './face.mjs';
export const pal = {
  ink: '#3A211D', rust: '#C8552E', rustDk: '#9C3E22', rustLt: '#E27A48', cream: '#FFF1DF', creamDk: '#F1D6B8',
  choc: '#4E2B25', chocLt: '#6E4035', tan: '#E9A46C', teal: '#1F5660', tealDk: '#163F47', tealLt: '#2D7079',
  mustard: '#E8B04B', red: '#D24B3E', blush: '#F48E78', paper: '#FFF8EC',
};
const k = pal, sw = 7;
function tail() {
  const d = 'M366 486 C470 510 556 470 562 380 C566 318 538 270 494 262 C474 262 466 282 482 296 C510 322 508 372 474 400 C446 424 404 432 370 428 Z';
  const rings = [[505, 270, 560, 300], [520, 330, 575, 335], [508, 395, 555, 425], [455, 425, 480, 490]].map(([a, b, c, dd]) => S(`M${a} ${b} L${c} ${dd}`, k.tan, 24)).join('');
  return shaded(d, k.rust, [rings, P('M380 470 C470 490 560 460 570 380 L600 380 L600 520 L380 520 Z', k.rustDk, 'opacity=".55"')], k.ink, sw);
}
function ear(side) {
  const m = side < 0 ? '' : 'translate(600 0) scale(-1 1)';
  const outer = 'M170 182 C150 126 166 82 206 76 C238 76 258 104 262 130 Z';
  const inner = 'M186 168 C176 130 186 102 208 98 C228 98 240 116 242 134 Z';
  return `<g transform="${m}">` + shaded(outer, k.cream, [], k.ink, sw) + shaded(inner, k.choc, [], null, 0) + '</g>';
}
function headShape() {
  return 'M300 112 C382 112 434 150 440 204 C454 214 462 234 448 248 C456 266 442 286 424 286 C400 322 352 338 300 338 C248 338 200 322 176 286 C158 286 144 266 152 248 C138 234 146 214 160 204 C166 150 218 112 300 112 Z';
}
export function head({ eyes: ey = 'open', mouth: mo = 'smile', tilt = 0 } = {}) {
  const hd = headShape();
  const mask = P('M150 224 C172 256 212 262 240 252 C264 244 336 244 360 252 C388 262 428 256 450 224 L470 360 L130 360 Z', k.cream);
  const tears = S('M244 238 C240 258 248 276 262 286', k.rustDk, 12) + S('M356 238 C360 258 352 276 338 286', k.rustDk, 12);
  const brows = E(252, 176, 19, 11, k.cream) + E(348, 176, 19, 11, k.cream);
  const topHl = E(300, 140, 70, 18, k.rustLt, 'opacity=".6"');
  const chinShade = P('M160 300 Q300 360 440 300 L440 360 L160 360Z', k.creamDk);
  return `<g transform="rotate(${tilt} 300 330)">` + ear(-1) + ear(1) +
    shaded(hd, k.rust, [topHl, mask, chinShade, tears, brows], k.ink, sw) +
    E(214, 270, 18, 10, k.blush, 'opacity=".7"') + E(386, 270, 18, 10, k.blush, 'opacity=".7"') +
    eyes(k.ink, ey, 252, 348, 216, 15, 19) +
    P('M282 252 Q300 244 318 252 Q318 268 300 274 Q282 268 282 252 Z', k.choc, `stroke="${k.ink}" stroke-width="4" stroke-linejoin="round"`) +
    `<ellipse cx="294" cy="253" rx="6" ry="3" fill="#fff" opacity=".5"/>` +
    mouth(k.ink, mo, 300, 288, 14) + '</g>';
}
function satchel(cards = true) {
  const strap = S('M222 328 Q300 380 392 452', k.tealDk, 16) + S('M222 328 Q300 380 392 452', k.ink, 22, 'opacity="0"');
  const body = 'M326 432 Q326 420 338 420 L432 420 Q444 420 444 432 L446 500 Q446 514 432 514 L340 514 Q324 514 324 500 Z';
  const flap = 'M322 426 Q322 412 336 412 L434 412 Q448 412 448 426 L446 462 Q386 482 324 462 Z';
  const card = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-26" y="-20" width="52" height="40" rx="4" fill="${k.paper}" stroke="${k.ink}" stroke-width="5"/><rect x="6" y="-14" width="14" height="16" rx="2" fill="${c}"/><path d="M-18 -6 L0 -6 M-18 4 L-2 4" stroke="${k.creamDk}" stroke-width="4" stroke-linecap="round"/></g>`;
  return `<path d="M224 326 Q300 382 392 452" fill="none" stroke="${k.ink}" stroke-width="22" stroke-linecap="round"/><path d="M224 326 Q300 382 392 452" fill="none" stroke="${k.teal}" stroke-width="12" stroke-linecap="round"/>` +
    (cards ? card(364, 406, -12, k.red) + card(410, 402, 10, k.mustard) : '') +
    shaded(body, k.teal, [P('M410 410 L460 410 L460 520 L410 520Z', k.tealDk)], k.ink, sw) +
    shaded(flap, k.tealLt, [], k.ink, sw) +
    `<circle cx="386" cy="462" r="12" fill="${k.mustard}" stroke="${k.ink}" stroke-width="5"/>`;
}
function neckerchief() {
  const d = 'M226 316 Q300 346 374 316 L356 352 Q300 404 244 352 Z';
  return shaded(d, k.mustard, [P('M300 330 L380 330 L380 420 L300 420Z', '#C98E2E', 'opacity=".55"'), `<circle cx="276" cy="350" r="5" fill="${k.paper}"/><circle cx="320" cy="352" r="5" fill="${k.paper}"/><circle cx="298" cy="374" r="5" fill="${k.paper}"/>`], k.ink, sw);
}
export function postcard(x, y, r = 0, s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` +
    shaded('M-80 -52 L80 -52 Q88 -52 88 -44 L88 44 Q88 52 80 52 L-80 52 Q-88 52 -88 44 L-88 -44 Q-88 -52 -80 -52 Z', k.paper, [P('M30 -60 L100 -60 L100 60 L30 60 Z', k.creamDk, 'opacity=".45"')], k.ink, 6) +
    `<rect x="40" y="-38" width="32" height="38" rx="3" fill="${k.red}" stroke="${k.ink}" stroke-width="4"/><circle cx="62" cy="-27" r="5" fill="${k.mustard}"/><path d="M43 -4 L52 -16 L58 -9 L63 -14 L69 -4 Z" fill="${k.paper}"/>` +
    `<circle cx="34" cy="-4" r="20" fill="none" stroke="${k.teal}" stroke-width="3.5" stroke-dasharray="5 4"/>` +
    S('M8 14 L8 40', k.creamDk, 3) + S('M-70 -24 Q-50 -32 -24 -26 M-70 -6 Q-46 -14 -14 -8 M-70 12 Q-50 6 -32 10', k.teal, 5, 'opacity=".75"') + S('M22 24 L72 24 M22 38 L60 38', k.creamDk, 4) + '</g>';
}
function armD(x1, y1, x2, y2) { return capsule(x1, y1, x2, y2, 42); }
function arm(x1, y1, x2, y2) { return shaded(armD(x1, y1, x2, y2), k.choc, [E(x2, y2, 16, 16, k.chocLt, 'opacity=".5"')], k.ink, sw); }
/** full body in a 600x600 box. pose: stand | wave | cheer | think | read */
export function body({ pose = 'stand', ...face } = {}) {
  const torso = 'M300 316 C362 316 396 362 400 424 C404 488 372 528 300 528 C228 528 196 488 200 424 C204 362 238 316 300 316 Z';
  const ground = E(320, 556, 200, 14, '#2A1612', 'opacity=".16"');
  const feet = shaded(ellD(256, 536, 38, 22), k.choc, [], k.ink, sw) + shaded(ellD(344, 536, 38, 22), k.choc, [], k.ink, sw);
  const belly = P('M230 360 C260 340 340 340 370 360 L420 560 L180 560Z', k.chocLt, 'opacity="0"');
  let armsBack = '', armsFront = '';
  if (pose === 'stand') armsFront = arm(226, 360, 214, 452) + arm(374, 360, 392, 444);
  if (pose === 'wave') armsFront = arm(226, 362, 214, 452) + arm(380, 356, 452, 270);
  if (pose === 'cheer') armsFront = arm(228, 356, 162, 262) + arm(372, 356, 438, 262);
  if (pose === 'think') armsFront = arm(374, 360, 392, 444) + arm(228, 362, 262, 318);
  if (pose === 'read') armsFront = arm(228, 364, 262, 420) + arm(372, 364, 338, 420);
  if (pose === 'icon') armsFront = postcard(300, 398, -5, 0.95) + shaded(ellD(218, 430, 24, 20), k.choc, [], k.ink, sw) + shaded(ellD(384, 420, 24, 20), k.choc, [], k.ink, sw);
  const book = pose === 'read' ? `<g transform="translate(300 420)">` +
    P('M-92 -40 Q-46 -58 0 -40 L0 40 Q-46 22 -92 40 Z', k.paper, `stroke="${k.ink}" stroke-width="6" stroke-linejoin="round"`) +
    P('M92 -40 Q46 -58 0 -40 L0 40 Q46 22 92 40 Z', k.paper, `stroke="${k.ink}" stroke-width="6" stroke-linejoin="round"`) +
    S('M-74 -22 Q-46 -32 -16 -24 M-74 -6 Q-46 -16 -16 -8 M-74 10 Q-50 2 -30 6 M16 -24 Q46 -32 74 -22 M16 -8 Q46 -16 74 -6', k.creamDk, 4) +
    P('M-96 40 Q-46 24 0 42 Q46 24 96 40 L96 50 Q46 34 0 52 Q-46 34 -96 50 Z', k.teal, `stroke="${k.ink}" stroke-width="5" stroke-linejoin="round"`) + '</g>' : '';
  return ground + tail() + feet + shaded(torso, k.choc, [P('M330 316 C380 330 410 380 410 430 L410 540 L360 540 C390 480 380 380 330 316Z', '#3A1E19', 'opacity=".5"'), E(300, 300, 90, 36, k.rust)], k.ink, sw) +
    neckerchief() + (pose === 'read' || pose === 'icon' ? '' : satchel(pose !== 'wave')) + (pose === 'icon' ? '<path d="M224 326 Q300 382 400 470" fill="none" stroke="#3A211D" stroke-width="22" stroke-linecap="round"/><path d="M224 326 Q300 382 400 470" fill="none" stroke="#1F5660" stroke-width="12" stroke-linecap="round"/>' : '') + head(face) + armsFront + book +
    (pose === 'wave' ? `<g transform="translate(476 236) rotate(14)"><rect x="-34" y="-25" width="68" height="50" rx="5" fill="${k.paper}" stroke="${k.ink}" stroke-width="6"/><rect x="8" y="-17" width="18" height="20" rx="2" fill="${k.red}"/><path d="M-24 -6 L0 -6 M-24 6 L-4 6" stroke="${k.creamDk}" stroke-width="4" stroke-linecap="round"/></g>` + arm(380, 356, 452, 270).replace(/.*/, '') : '');
}
export function icon({ s = 2.2, cx = 512, cy = 470 } = {}) {
  const tx = cx - 300 * s, ty = cy - 225 * s;
  return `<defs><radialGradient id="tbg" cx=".4" cy=".3" r=".95"><stop offset="0" stop-color="#2F6F78"/><stop offset=".6" stop-color="#1F5660"/><stop offset="1" stop-color="#163F47"/></radialGradient></defs>` +
    `<rect width="1024" height="1024" fill="url(#tbg)"/><circle cx="512" cy="500" r="360" fill="#FFE2B8" opacity=".12"/>` +
    `<g transform="translate(${tx} ${ty}) scale(${s})">${body({ pose: 'icon' })}</g>`;
}
