// Tomo, the red panda letter carrier: a small posable rig in a 600×600 unit space.
// Layer order: back props, back arms, tail, legs, torso, satchel, neckerchief, head, front arms, front props.
import { k, SW, P, S, E, C, ellD, shaded, O, limb, g, nid } from './lib.mjs';

const f = (v) => (Math.round(v * 10) / 10).toString();

// ---------------- face ----------------
function eyes(type, cy = 216, look = [0, 0]) {
  const xs = [252, 348], rx = 15, ry = 19;
  const [lx, ly] = look;
  const open = (x, sx = 1, sy = 1, extra = 0) => {
    const X = x + lx, Y = cy + ly;
    return E(X, Y, rx * sx, ry * sy, k.ink) +
      C(X - rx * 0.3 * sx, Y - ry * 0.4 * sy, rx * 0.4 * sx + extra, '#fff') +
      C(X + rx * 0.36 * sx, Y + ry * 0.33 * sy, rx * 0.17 * sx, '#fff', 'opacity=".85"');
  };
  switch (type) {
    case 'happy': // upward arcs (smiling eyes)
      return xs.map((x) => S(`M${x - 15} ${cy + 5} Q${x} ${cy - 15} ${x + 15} ${cy + 5}`, k.ink, 7)).join('');
    case 'closed': // gentle downward arcs (asleep / content)
      return xs.map((x) => S(`M${x - 15} ${cy + 1} Q${x} ${cy + 13} ${x + 15} ${cy + 1}`, k.ink, 6.5)).join('');
    case 'wink':
      return S(`M${xs[0] - 15} ${cy + 5} Q${xs[0]} ${cy - 15} ${xs[0] + 15} ${cy + 5}`, k.ink, 7) + open(xs[1]);
    case 'wide':
      return xs.map((x) => open(x, 1.12, 1.12, 1)).join('');
    case 'sleepy': // half lids
      return xs.map((x) => {
        const c = nid('lid');
        return `<clipPath id="${c}"><rect x="${x - 30}" y="${cy - 1 + ly}" width="60" height="40"/></clipPath><g clip-path="url(#${c})">${open(x)}</g>` +
          S(`M${x - 16} ${cy - 1 + ly} Q${x} ${cy - 5 + ly} ${x + 16} ${cy - 1 + ly}`, k.ink, 6);
      }).join('');
    case 'squeeze': // >< oops
      return S(`M${xs[0] - 13} ${cy - 10} L${xs[0] + 9} ${cy} L${xs[0] - 13} ${cy + 10}`, k.ink, 7) +
        S(`M${xs[1] + 13} ${cy - 10} L${xs[1] - 9} ${cy} L${xs[1] + 13} ${cy + 10}`, k.ink, 7);
    default:
      return xs.map((x) => open(x)).join('');
  }
}
function mouth(type) {
  const cx = 300, cy = 288;
  switch (type) {
    case 'open':
      return shaded(`M${cx - 15} ${cy - 3} Q${cx} ${cy - 1} ${cx + 15} ${cy - 3} Q${cx + 13} ${cy + 19} ${cx} ${cy + 19} Q${cx - 13} ${cy + 19} ${cx - 15} ${cy - 3} Z`, k.mouth, [E(cx, cy + 19, 10, 7.5, k.tongue)], k.ink, 5);
    case 'grin':
      return shaded(`M${cx - 21} ${cy - 4} Q${cx} ${cy} ${cx + 21} ${cy - 4} Q${cx + 18} ${cy + 22} ${cx} ${cy + 22} Q${cx - 18} ${cy + 22} ${cx - 21} ${cy - 4} Z`, k.mouth, [E(cx, cy + 22, 13, 9, k.tongue)], k.ink, 5);
    case 'o':
      return E(cx, cy + 5, 7, 8.5, k.mouth, `stroke="${k.ink}" stroke-width="4.5"`);
    case 'flat':
      return S(`M${cx - 9} ${cy + 4} Q${cx} ${cy + 7} ${cx + 9} ${cy + 4}`, k.ink, 5.5);
    case 'sleep':
      return S(`M${cx - 7} ${cy + 3} Q${cx} ${cy + 8} ${cx + 7} ${cy + 3}`, k.ink, 5);
    case 'wobble':
      return S(`M${cx - 15} ${cy + 6} Q${cx - 10} ${cy} ${cx - 5} ${cy + 5} Q${cx} ${cy + 10} ${cx + 5} ${cy + 5} Q${cx + 10} ${cy} ${cx + 15} ${cy + 6}`, k.ink, 5);
    case 'cat': // little "w"
      return S(`M${cx - 15} ${cy + 1} Q${cx - 8} ${cy + 11} ${cx} ${cy + 2} Q${cx + 8} ${cy + 11} ${cx + 15} ${cy + 1}`, k.ink, 5.5);
    case 'sip':
      return E(cx, cy + 5, 5, 4, k.mouth, `stroke="${k.ink}" stroke-width="4"`);
    default:
      return S(`M${cx - 14} ${cy - 1} Q${cx} ${cy + 12} ${cx + 14} ${cy - 1}`, k.ink, 6);
  }
}
function brows(type) {
  // the cream eyebrow patches of a red panda; they move with the mood
  const at = { neutral: [[252, 176, 0], [348, 176, 0]], up: [[252, 166, 0], [348, 166, 0]], worried: [[254, 172, 14], [346, 172, -14]], proud: [[252, 172, -8], [348, 172, 8]], focus: [[254, 180, -10], [346, 180, 10]] }[type] || [[252, 176, 0], [348, 176, 0]];
  return at.map(([x, y, r]) => E(x, y, 19, 11, k.cream, `transform="rotate(${r} ${x} ${y})"`)).join('');
}
function ear(side) {
  const m = side < 0 ? '' : 'translate(600 0) scale(-1 1)';
  const outer = 'M170 182 C150 126 166 82 206 76 C238 76 258 104 262 130 Z';
  const inner = 'M186 168 C176 130 186 102 208 98 C228 98 240 116 242 134 Z';
  return `<g transform="${m}">` + shaded(outer, k.cream, [], k.ink, SW) + P(inner, k.choc) + '</g>';
}
export const headShape = 'M300 112 C382 112 434 150 440 204 C454 214 462 234 448 248 C456 266 442 286 424 286 C400 322 352 338 300 338 C248 338 200 322 176 286 C158 286 144 266 152 248 C138 234 146 214 160 204 C166 150 218 112 300 112 Z';

/** Tomo's head. eyes: open|happy|closed|wink|wide|sleepy|squeeze; mouth: smile|open|grin|o|flat|sleep|wobble|cat|sip */
export function head({ eyes: ey = 'open', mouth: mo = 'smile', brows: br = 'neutral', look = [0, 0], tilt = 0, blush = 0.7, ears = true } = {}) {
  const mask = P('M150 224 C172 256 212 262 240 252 C264 244 336 244 360 252 C388 262 428 256 450 224 L470 360 L130 360 Z', k.cream);
  const tears = S('M244 238 C240 258 248 276 262 286', k.rustDk, 12) + S('M356 238 C360 258 352 276 338 286', k.rustDk, 12);
  const topHl = E(300, 140, 70, 18, k.rustLt, 'opacity=".6"');
  const chinShade = P('M160 300 Q300 360 440 300 L440 360 L160 360Z', k.creamDk);
  return `<g transform="rotate(${tilt} 300 330)">` + (ears ? ear(-1) + ear(1) : '') +
    shaded(headShape, k.rust, [topHl, mask, chinShade, tears, brows(br)], k.ink, SW) +
    E(212, 270, 19, 10.5, k.blush, `opacity="${blush}"`) + E(388, 270, 19, 10.5, k.blush, `opacity="${blush}"`) +
    eyes(ey, 216, look) +
    P('M282 252 Q300 244 318 252 Q318 268 300 274 Q282 268 282 252 Z', k.choc, `stroke="${k.ink}" stroke-width="4" stroke-linejoin="round"`) +
    E(294, 253, 6, 3, '#fff', 'opacity=".5"') +
    mouth(mo) + '</g>';
}

// ---------------- body parts ----------------
export function tailD() {
  return 'M366 486 C470 510 556 470 562 380 C566 318 538 270 494 262 C474 262 466 282 482 296 C510 322 508 372 474 400 C446 424 404 432 370 428 Z';
}
export function tail({ rot = 0, flip = false } = {}) {
  const rings = [[505, 270, 560, 300], [520, 330, 575, 335], [508, 395, 555, 425], [455, 425, 480, 490]].map(([a, b, c, d]) => S(`M${a} ${b} L${c} ${d}`, k.tan, 24)).join('');
  const t = (flip ? 'translate(600 0) scale(-1 1) ' : '') + `rotate(${rot} 380 460)`;
  return g(shaded(tailD(), k.rust, [rings, P('M380 470 C470 490 560 460 570 380 L600 380 L600 520 L380 520 Z', k.rustDk, 'opacity=".55"'), E(520, 300, 14, 30, k.rustLt, 'opacity=".5" transform="rotate(-30 520 300)"')], k.ink, SW), t);
}
/** tail curled around the front of a sitting/sleeping Tomo */
export function tailWrap() {
  const d = 'M380 470 C470 470 520 520 480 560 C440 596 300 600 200 580 C170 574 168 548 196 546 C280 552 380 548 420 530 C446 518 430 494 380 492 Z';
  const rings = [[470, 470, 500, 520], [444, 540, 470, 600], [370, 548, 380, 610], [290, 550, 290, 610]].map(([a, b, c, dd]) => S(`M${a} ${b} L${c} ${dd}`, k.tan, 22)).join('');
  return shaded(d, k.rust, [rings, P('M180 570 Q340 600 520 540 L520 620 L180 620Z', k.rustDk, 'opacity=".5"')], k.ink, SW);
}
const torsoD = 'M300 316 C362 316 396 362 400 424 C404 488 372 528 300 528 C228 528 196 488 200 424 C204 362 238 316 300 316 Z';
const torsoSitD = 'M300 322 C364 322 404 372 408 440 C412 504 372 540 300 540 C228 540 188 504 192 440 C196 372 236 322 300 322 Z';
function torso(sit) {
  const d = sit ? torsoSitD : torsoD;
  return shaded(d, k.choc, [P('M330 316 C380 330 410 380 412 430 L412 560 L360 560 C392 480 382 380 330 316Z', k.chocDk, 'opacity=".55"'), E(300, 300, 90, 36, k.rust), E(262, 390, 22, 34, k.chocLt, 'opacity=".45"')], k.ink, SW);
}
function foot(cx, cy, rx = 38, ry = 22, rot = 0, pads = false) {
  return g(shaded(ellD(cx, cy, rx, ry), k.choc, [E(cx - rx * 0.25, cy - ry * 0.45, rx * 0.5, ry * 0.35, k.chocLt, 'opacity=".55"')], k.ink, SW) +
    (pads ? E(cx, cy + 3, rx * 0.36, ry * 0.42, k.tan) + C(cx - rx * 0.42, cy - ry * 0.4, 5, k.tan) + C(cx, cy - ry * 0.62, 5, k.tan) + C(cx + rx * 0.42, cy - ry * 0.4, 5, k.tan) : ''), `rotate(${rot} ${cx} ${cy})`);
}
function legs(mode) {
  if (mode === 'sit') return foot(226, 548, 34, 30, -14, true) + foot(374, 548, 34, 30, 14, true);
  if (mode === 'walk1') return foot(252, 540, 38, 22, -6) + foot(348, 526, 36, 20, 12);
  if (mode === 'walk2') return foot(256, 536) + foot(344, 536);
  if (mode === 'walk3') return foot(252, 526, 36, 20, -12) + foot(348, 540, 38, 22, 6);
  if (mode === 'none') return '';
  return foot(256, 536) + foot(344, 536);
}
export function neckerchief() {
  const d = 'M226 316 Q300 346 374 316 L356 352 Q300 404 244 352 Z';
  return shaded(d, k.mustard, [P('M300 330 L380 330 L380 420 L300 420Z', k.mustardDk, 'opacity=".55"'), C(276, 350, 5, k.paper), C(320, 352, 5, k.paper), C(298, 374, 5, k.paper)], k.ink, SW);
}
export function miniCard(x, y, r, stampC = k.red, s = 1) {
  return g(O('M-26 -20 L26 -20 Q30 -20 30 -16 L30 16 Q30 20 26 20 L-26 20 Q-30 20 -30 16 L-30 -16 Q-30 -20 -26 -20 Z', k.paper, 5) +
    `<rect x="6" y="-14" width="15" height="17" rx="2" fill="${stampC}"/>` + S('M-19 -6 L0 -6 M-19 4 L-4 4', k.creamDk, 4), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}
export function satchel({ cards = true, swing = 0 } = {}) {
  const body = 'M326 432 Q326 420 338 420 L432 420 Q444 420 444 432 L446 500 Q446 514 432 514 L340 514 Q324 514 324 500 Z';
  const flap = 'M322 426 Q322 412 336 412 L434 412 Q448 412 448 426 L446 462 Q386 482 324 462 Z';
  const bag = (cards ? miniCard(364, 404, -12, k.red) + miniCard(410, 400, 10, k.mustard) : '') +
    shaded(body, k.teal, [P('M410 410 L460 410 L460 520 L410 520Z', k.tealDk)], k.ink, SW) +
    shaded(flap, k.tealLt, [P('M330 412 L440 412 L440 424 L330 424Z', '#3A8691', 'opacity=".7"')], k.ink, SW) +
    C(386, 462, 12, k.mustard, `stroke="${k.ink}" stroke-width="5"`);
  return strap(224, 326, 300, 382, 392, 452) + g(bag, swing ? `rotate(${swing} 300 330)` : '');
}
export function strap(x1, y1, cx, cy, x2, y2) {
  const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  return S(d, k.ink, 22) + S(d, k.teal, 12);
}
/** an arm with a paw. from shoulder (x1,y1) via (cx,cy) to paw (x2,y2) */
export function arm(x1, y1, cx, cy, x2, y2, { w = 40, paw = 23 } = {}) {
  const d = limb(x1, y1, cx, cy, x2, y2, w, w - 4);
  return shaded(d, k.choc, [E(x1 - 6, y1 + 10, 14, 26, k.chocLt, 'opacity=".35"')], k.ink, SW) +
    shaded(ellD(x2, y2, paw, paw * 0.92), k.choc, [E(x2 - paw * 0.3, y2 - paw * 0.35, paw * 0.45, paw * 0.32, k.chocLt, 'opacity=".6"')], k.ink, SW);
}
/** a little paw on its own (holding something in front) */
export const paw = (x, y, r = 23, rot = 0) => g(shaded(ellD(x, y, r, r * 0.86), k.choc, [E(x - r * 0.3, y - r * 0.35, r * 0.45, r * 0.3, k.chocLt, 'opacity=".6"')], k.ink, SW), `rotate(${rot} ${x} ${y})`);

export const SHOULDER_L = [232, 360], SHOULDER_R = [368, 360];
/** preset arm paths. Each is [x1,y1,cx,cy,x2,y2] */
export const ARMS = {
  downL: [228, 360, 210, 400, 214, 450], downR: [372, 360, 392, 400, 390, 446],
  waveR: [372, 358, 430, 340, 452, 268], waveL: [228, 358, 170, 340, 148, 268],
  upL: [230, 356, 190, 300, 164, 258], upR: [370, 356, 410, 300, 436, 258],
  chinL: [230, 362, 230, 410, 268, 318], chinR: [370, 362, 370, 410, 332, 318],
  holdL: [228, 364, 220, 420, 262, 424], holdR: [372, 364, 380, 420, 338, 424],
  hipL: [230, 362, 186, 410, 226, 452], hipR: [370, 362, 414, 410, 374, 452],
  headR: [372, 358, 440, 300, 392, 196], // paw behind the head (sheepish)
  liftR: [372, 360, 430, 330, 446, 300], liftL: [228, 360, 170, 330, 154, 300],
};

/**
 * Full Tomo. opts: face opts (eyes, mouth, brows, look, tilt), arms: [{ d:[...] | 'preset', front:true }],
 * legs: stand|sit|walk1|walk2|walk3|none, tail: 'up'|'wrap'|'none' (+tailRot), satchel: bool|{cards,swing},
 * back/front: extra markup, ground: bool, bob: vertical offset of the upper body
 */
export function tomo(o = {}) {
  const sit = o.legs === 'sit';
  const arms = (o.arms || [{ d: 'downL' }, { d: 'downR' }]).map((a) => ({ front: true, ...a, d: typeof a.d === 'string' ? ARMS[a.d] : a.d }));
  const armSvg = (list) => list.map((a) => a.custom || arm(...a.d, a.opts)).join('');
  const bob = o.bob || 0, dy = (sit ? 6 : 0) + bob;
  const upper = (o.backArms ? '' : '') +
    torso(sit) +
    (o.satchel === false ? '' : satchel(typeof o.satchel === 'object' ? o.satchel : {})) +
    neckerchief() +
    head(o) +
    armSvg(arms.filter((a) => a.front)) + (o.front || '');
  return (o.ground === false ? '' : E(306, 560, 196, 13, k.shadow, 'opacity=".14"')) +
    (o.back || '') +
    g(armSvg(arms.filter((a) => !a.front)), dy ? `translate(0 ${dy})` : '') +
    (o.tail === 'none' || o.tail === 'wrap' ? '' : tail({ rot: o.tailRot || 0 })) +
    legs(o.legs || 'stand') +
    g(upper, dy ? `translate(0 ${dy})` : '') +
    (o.tail === 'wrap' ? tailWrap() : '') +
    (o.over || '');
}

/**
 * Tomo split into named layers for code animation (Reanimated / CSS). Each part lists the pivot to rotate around.
 * Draw in this order. Coordinates are in the 600-unit space.
 */
export function parts() {
  return [
    { id: 'shadow', pivot: [306, 560], svg: E(306, 560, 196, 13, k.shadow, 'opacity=".14"') },
    { id: 'tail', pivot: [380, 460], svg: tail() },
    { id: 'leg-left', pivot: [256, 520], svg: foot(256, 536) },
    { id: 'leg-right', pivot: [344, 520], svg: foot(344, 536) },
    { id: 'torso', pivot: [300, 528], svg: torso(false) },
    { id: 'satchel', pivot: [224, 326], svg: satchel({}) },
    { id: 'neckerchief', pivot: [300, 330], svg: neckerchief() },
    { id: 'head', pivot: [300, 330], svg: head({}) },
    { id: 'head-blink', pivot: [300, 330], svg: head({ eyes: 'closed' }), hidden: true },
    { id: 'arm-left', pivot: [228, 360], svg: arm(...ARMS.downL) },
    { id: 'arm-right', pivot: [372, 360], svg: arm(...ARMS.downR) },
  ];
}
