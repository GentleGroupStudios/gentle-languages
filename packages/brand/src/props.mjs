// Props from Tomo's world: postcards, letters, stamps, mailbag, map, umbrella, tea, lantern, post box.
import { k, P, S, E, C, O, shaded, ellD, rrD, g, nid, scallopD, perfRectD, roundPolyD, blobD, textD, T } from './lib.mjs';

const W = 6; // prop outline weight (character space)

// ---------- postcards ----------
/** postcard, back side (address lines + stamp + postmark). centred at 0,0, 176×104 */
export function postcardBack({ stamp = k.red, sw = W } = {}) {
  return shaded(rrD(-88, -52, 176, 104, 8), k.paper, [P('M30 -60 L100 -60 L100 60 L30 60 Z', k.creamDk, 'opacity=".45"')], k.ink, sw) +
    `<rect x="40" y="-38" width="32" height="38" rx="3" fill="${stamp}" stroke="${k.ink}" stroke-width="4"/>` + C(62, -27, 5, k.mustard) + P('M43 -4 L52 -16 L58 -9 L63 -14 L69 -4 Z', k.paper) +
    C(34, -4, 20, 'none', `stroke="${k.teal}" stroke-width="3.5" stroke-dasharray="5 4"`) +
    S('M8 14 L8 40', k.creamDk, 3) + S('M-70 -24 Q-50 -32 -24 -26 M-70 -6 Q-46 -14 -14 -8 M-70 12 Q-50 6 -32 10', k.teal, 5, 'opacity=".75"') + S('M22 24 L72 24 M22 38 L60 38', k.creamDk, 4);
}
export const postcard = (x, y, r = 0, s = 1, o = {}) => g(postcardBack(o), `translate(${x} ${y}) rotate(${r}) scale(${s})`);

/** picture postcards: tiny landmark scenes, each inside a 150×100 card with a paper border */
const scenes = {
  bridge: () => // stone arch bridge over a river (Bosnian)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#BFDCD6') + P('M-75 18 Q0 8 75 18 L75 50 L-75 50Z', k.teal) +
    P('M-75 10 L-30 10 Q0 -40 30 10 L75 10 L75 22 L-75 22 Z', k.tan, `stroke="${k.ink}" stroke-width="4" stroke-linejoin="round"`) +
    P('M-30 10 Q0 -26 30 10Z', '#BFDCD6') + S('M-30 10 Q0 -26 30 10', k.ink, 4) +
    P('M-70 10 L-70 -14 L-50 -14 L-50 10Z', k.paperDk, `stroke="${k.ink}" stroke-width="4"`) + P('M50 10 L50 -18 L68 -18 L68 10Z', k.paperDk, `stroke="${k.ink}" stroke-width="4"`) +
    P('M-74 -14 L-60 -26 L-46 -14Z', k.rust, `stroke="${k.ink}" stroke-width="4" stroke-linejoin="round"`) + P('M46 -18 L59 -30 L72 -18Z', k.rust, `stroke="${k.ink}" stroke-width="4" stroke-linejoin="round"`) +
    S('M-50 34 Q-40 30 -30 34 M10 40 Q20 36 30 40', k.tealSoft, 3),
  timber: () => // half-timbered house (German)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#F6D9A8') + C(46, -26, 12, k.paper, 'opacity=".9"') + P('M-75 36 L75 36 L75 50 L-75 50Z', k.sage) +
    O('M-34 36 L-34 -6 L34 -6 L34 36 Z', k.paper, 4) + O('M-42 -4 L0 -40 L42 -4 Z', k.red, 4) +
    S('M-34 -6 L34 36 M34 -6 L-34 36 M0 -6 L0 36 M-34 14 L34 14', k.choc, 3.5) + O('M-8 18 L8 18 L8 36 L-8 36Z', k.teal, 3.5),
  tower: () => // round tower with a cone roof and tulips (Turkish)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#F3C9B4') + P('M-75 30 Q0 22 75 30 L75 50 L-75 50Z', k.sage) +
    O('M-18 34 L-18 -10 L18 -10 L18 34Z', k.paper, 4) + O('M-24 -8 L0 -46 L24 -8Z', k.teal, 4) + S('M0 -46 L0 -54', k.ink, 3.5) +
    O('M-22 -12 L22 -12 L22 -4 L-22 -4Z', k.tan, 3.5) + S('M-8 6 L-8 14 M8 6 L8 14', k.ink, 3.5) +
    [[-50, 32], [-38, 36], [44, 32], [56, 36]].map(([x, y]) => S(`M${x} ${y + 12} L${x} ${y}`, k.sageDk, 3) + O(`M${x - 6} ${y} Q${x - 7} ${y - 12} ${x - 3} ${y - 12} L${x} ${y - 8} L${x + 3} ${y - 12} Q${x + 7} ${y - 12} ${x + 6} ${y} Q${x} ${y + 4} ${x - 6} ${y}Z`, k.red, 2.5)).join(''),
  orange: () => // orange tree in the sun (Spanish)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#F7D98A') + C(42, -24, 14, k.paper) + P('M-75 34 L75 34 L75 50 L-75 50Z', k.tan) +
    O('M-6 36 L-4 2 L4 2 L6 36Z', k.choc, 4) + O(blobD(0, -12, 30, 0.1, 9, 3), k.sage, 4) +
    [[-14, -18], [10, -22], [-2, -2], [16, -4], [-18, 2]].map(([x, y]) => C(x, y, 5, k.rust)).join(''),
  booth: () => // red phone box (English)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#CFE3E0') + P('M-75 36 L75 36 L75 50 L-75 50Z', k.sage) +
    S('M-60 -26 Q-50 -34 -40 -26 Q-30 -34 -20 -26', k.paper, 6) +
    O('M-16 38 L-16 -26 Q0 -40 16 -26 L16 38 Z', k.red, 4) + O('M-10 -16 L10 -16 L10 14 L-10 14Z', '#FCE7B0', 3) + S('M0 -16 L0 14 M-10 -1 L10 -1', k.red, 2.5),
  lattice: () => // a lattice tower (French)
    P('M-75 -50 L75 -50 L75 50 L-75 50Z', '#D9D3EA') + P('M-75 38 L75 38 L75 50 L-75 50Z', k.sage) +
    O('M-26 40 Q-8 6 -4 -44 L4 -44 Q8 6 26 40 L14 40 Q0 18 -14 40 Z', k.choc, 3.5) + S('M-14 10 L14 10 M-8 -14 L8 -14', k.ink, 3.5) +
    C(-44, -26, 9, k.paper, 'opacity=".85"') + C(-34, -28, 11, k.paper, 'opacity=".85"'),
};
export const SCENES = Object.keys(scenes);
export function picturePostcard(x, y, r, scene, s = 1) {
  const c = nid('pc');
  return g(O(rrD(-84, -58, 168, 116, 7), k.paper, W) +
    `<clipPath id="${c}"><path d="${rrD(-74, -48, 148, 96, 4)}"/></clipPath><g clip-path="url(#${c})">${scenes[scene]()}</g>` +
    `<path d="${rrD(-74, -48, 148, 96, 4)}" fill="none" stroke="${k.ink}" stroke-width="3.5"/>`, `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}

// ---------- letters & envelopes ----------
export function letter(x, y, r = 0, s = 1) {
  const d = 'M-80 -62 L66 -62 L80 -48 L80 62 L-80 62 Z';
  return g(shaded(d, k.paper, [P('M-80 20 L80 20 L80 70 L-80 70Z', k.paperDk, 'opacity=".55"')], k.ink, W) + O('M66 -62 L66 -48 L80 -48 Z', k.creamDk, 4) +
    S('M-60 -38 Q-30 -46 0 -38 Q20 -34 40 -40', k.teal, 5) + S('M-60 -18 Q-20 -26 20 -18 Q40 -14 58 -20 M-60 2 Q-30 -6 0 2 Q26 6 50 0 M-60 22 Q-30 14 -6 22', k.choc, 4, 'opacity=".55"') +
    S('M18 40 Q26 30 34 40 Q42 50 50 38', k.red, 4) + `<path d="M58 30 C58 24 66 24 66 30 C66 24 74 24 74 30 C74 38 66 42 66 44 C66 42 58 38 58 30Z" fill="${k.red}"/>`, `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}
export function envelope(x, y, r = 0, s = 1, { seal = k.red, open = false } = {}) {
  const body = rrD(-80, -52, 160, 104, 8);
  return g((open ? O('M-80 -46 L0 -104 L80 -46 Z', k.paperDk, W) : '') +
    shaded(body, k.paper, [P('M-80 52 L0 -6 L80 52Z', k.paperDk), P('M-90 20 L90 20 L90 60 L-90 60Z', k.creamDk, 'opacity=".25"')], k.ink, W) +
    S('M-80 52 L-10 2 M80 52 L10 2', k.ink, 4) +
    (open ? '' : O('M-80 -48 L0 10 L80 -48', 'none', W)) +
    (open ? '' : O(blobD(0, 8, 15, 0.12, 8, 7), seal, 4.5) + S('M-6 4 Q0 12 6 4', '#F7B7A8', 3.5)), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}

// ---------- stamps ----------
/** perforated postage stamp with a small mountain-and-sun motif */
export function stamp(x, y, r = 0, s = 1, { color = k.red, motif = 'mountain', w = 112, h = 132 } = {}) {
  const x0 = -w / 2, y0 = -h / 2;
  const inner = rrD(x0 + 14, y0 + 14, w - 28, h - 28, 4);
  const c = nid('st');
  const motifs = {
    mountain: `<clipPath id="${c}"><path d="${inner}"/></clipPath><g clip-path="url(#${c})">` + P(inner, color) + C(w * 0.18, y0 + h * 0.34, 12, k.mustardLt) +
      P(`M${x0} ${h * 0.3} L${-w * 0.18} ${-h * 0.06} L${-w * 0.02} ${h * 0.12} L${w * 0.14} ${-h * 0.12} L${w / 2} ${h * 0.3} L${w / 2} ${h / 2} L${x0} ${h / 2}Z`, k.paper) +
      P(`M${x0} ${h * 0.3} L${-w * 0.18} ${-h * 0.06} L${-w * 0.08} ${h * 0.06} L${-w * 0.2} ${h * 0.3}Z`, k.paperDk) + `</g>`,
    heart: P(inner, color) + `<path transform="translate(0 4) scale(1.6)" d="M-12 -4 C-12 -12 0 -12 0 -4 C0 -12 12 -12 12 -4 C12 6 0 12 0 14 C0 12 -12 6 -12 -4Z" fill="${k.paper}"/>`,
    tomo: P(inner, color),
  };
  return g(O(perfRectD(x0, y0, w, h, 6, 18), k.paper, W * 0.8) + motifs[motif] + `<path d="${inner}" fill="none" stroke="${k.ink}" stroke-width="3.5"/>`,
    `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}
/** round postmark with wavy cancel lines */
export function postmark(x, y, r = 0, s = 1, color = k.teal) {
  return g(C(0, 0, 34, 'none', `stroke="${color}" stroke-width="5"`) + C(0, 0, 24, 'none', `stroke="${color}" stroke-width="2.5"`) +
    S('M40 -14 Q52 -22 64 -14 Q76 -6 88 -14 M40 0 Q52 -8 64 0 Q76 8 88 0 M40 14 Q52 6 64 14 Q76 22 88 14', color, 4.5) + S('M-12 0 L12 0 M0 -12 L0 12', color, 4), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}

// ---------- mailbag ----------
export function mailbag(x, y, s = 1, { letters = true } = {}) {
  const sack = 'M-200 -120 Q-214 40 -186 130 Q-170 176 -110 180 L110 180 Q170 176 186 130 Q214 40 200 -120 Q100 -100 0 -104 Q-100 -100 -200 -120 Z';
  const rim = 'M-212 -134 Q-100 -114 0 -118 Q100 -114 212 -134 Q218 -112 208 -98 Q100 -80 0 -84 Q-100 -80 -208 -98 Q-218 -112 -212 -134 Z';
  return g(
    (letters ? envelope(-80, -140, -14, 0.7, { seal: k.mustard }) + postcard(70, -146, 12, 0.72, { stamp: k.sage }) : '') +
    shaded(sack, k.teal, [P('M80 -140 Q170 -40 160 190 L240 190 L240 -140Z', k.tealDk), E(-120, -20, 40, 110, k.tealLt, 'opacity=".6"'), S('M-180 120 Q0 150 180 120', k.tealDk, 4, 'opacity=".7"')], k.ink, W) +
    // canvas label patch with a postmark
    shaded(rrD(-70, -10, 140, 96, 10), k.paper, [P('M30 -20 L80 -20 L80 100 L30 100Z', k.paperDk, 'opacity=".6"')], k.ink, W * 0.8) +
    postmark(-18, 38, -8, 0.8, k.red) +
    shaded(rim, k.mustard, [P('M60 -140 L230 -140 L230 -80 L60 -80Z', k.mustardDk, 'opacity=".6"')], k.ink, W) +
    S('M-150 -96 L-150 -140 M150 -96 L150 -140', k.ink, 0),
    `translate(${x} ${y}) scale(${s})`);
}

// ---------- map ----------
export function foldedMap(x, y, r = 0, s = 1) {
  // three panels, zig-zag folded, with a dashed route and a little pin
  const p1 = 'M-150 -86 L-50 -100 L-50 90 L-150 104 Z', p2 = 'M-50 -100 L50 -86 L50 104 L-50 90 Z', p3 = 'M50 -86 L150 -100 L150 90 L50 104 Z';
  const land = (d, c) => P(d, c);
  return g(
    shaded(p1, '#DCEBE3', [land('M-150 20 Q-110 0 -96 30 Q-80 60 -50 40 L-50 110 L-150 110Z', k.sageLt)], k.ink, W) +
    shaded(p2, '#CDE3DC', [land('M-50 -40 Q-20 -60 10 -40 Q30 -24 50 -36 L50 -100 L-50 -100Z', k.sageLt), P('M-50 -100 L50 -86 L50 104 L-50 90Z', '#000', 'opacity=".05"')], k.ink, W) +
    shaded(p3, '#DCEBE3', [land('M50 30 Q90 10 110 40 Q130 70 150 50 L150 110 L50 110Z', k.sageLt)], k.ink, W) +
    S('M-120 70 Q-90 20 -40 30 Q10 40 0 -20 Q-6 -60 50 -50 Q100 -40 110 -60', k.red, 5, 'stroke-dasharray="2 12"') +
    S('M95 -78 L125 -48 M125 -78 L95 -48', k.red, 6) +
    S('M-130 -60 Q-110 -70 -90 -60 M-128 -44 Q-110 -52 -96 -44', k.teal, 3.5, 'opacity=".7"') + C(-120, 70, 7, k.teal, `stroke="${k.ink}" stroke-width="3.5"`),
    `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}

// ---------- tea ----------
export function teacup(x, y, s = 1, { steam = true, saucer = true } = {}) {
  const cup = 'M-48 -30 L48 -30 Q48 30 0 34 Q-48 30 -48 -30 Z';
  return g((saucer ? O(ellD(0, 36, 70, 14), k.paper, W) + E(0, 34, 40, 6, k.creamDk) : '') +
    O('M44 -14 Q74 -16 70 6 Q66 22 40 16', 'none', W) +
    shaded(cup, k.paper, [P('M-60 -6 L60 -6 L60 6 L-60 6Z', k.teal), P('M16 -40 Q52 -30 40 40 L70 40 L70 -40Z', k.creamDk, 'opacity=".6"')], k.ink, W) +
    O(ellD(0, -30, 48, 10), '#B5643C', W) + E(-10, -32, 18, 3.5, '#D88A5A') +
    (steam ? S('M-14 -54 Q-24 -70 -12 -84 Q0 -98 -10 -114', k.tealSoft, 6, 'opacity=".9"') + S('M14 -56 Q4 -70 16 -82 Q26 -94 18 -106', k.tealSoft, 6, 'opacity=".7"') : ''),
    `translate(${x} ${y}) scale(${s})`);
}

// ---------- umbrella ----------
export function umbrella(x, y, r = 0, s = 1, pole = 280) {
  const canopy = 'M-250 40 Q-240 -110 0 -130 Q240 -110 250 40 Q214 20 166 40 Q124 14 84 38 Q42 12 0 36 Q-42 12 -84 38 Q-124 14 -166 40 Q-214 20 -250 40 Z';
  return g(S(`M0 -130 L0 ${pole} Q0 ${pole + 36} -30 ${pole + 36} Q-56 ${pole + 36} -56 ${pole + 10}`, k.ink, 18) + S(`M0 -130 L0 ${pole} Q0 ${pole + 36} -30 ${pole + 36} Q-56 ${pole + 36} -56 ${pole + 10}`, k.choc, 9) +
    shaded(canopy, k.mustard, [P('M-84 40 Q-70 -110 0 -130 Q-150 -100 -166 40Z', k.mustardLt), P('M84 40 Q70 -110 0 -130 Q150 -100 166 40Z', k.mustardDk, 'opacity=".7"'), P('M166 40 Q190 -60 0 -130 Q240 -110 260 40Z', k.mustardDk)], k.ink, W * 1.1) +
    S('M0 -130 L0 36 M-84 38 Q-70 -60 0 -130 M84 38 Q70 -60 0 -130', k.ink, 4, 'opacity=".55"') +
    O('M-8 -130 L-6 -152 L6 -152 L8 -130Z', k.choc, 5), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}
export const rain = (pts, len = 26) => pts.map(([x, y]) => S(`M${x} ${y} l-7 ${len}`, k.tealSoft, 6)).join('');

// ---------- lantern ----------
export function lantern(x, y, s = 1, { glow = true } = {}) {
  const gid = nid('glow');
  return g((glow ? `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="#FFD98A" stop-opacity=".75"/><stop offset=".55" stop-color="#FFC46B" stop-opacity=".28"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient></defs><circle cx="0" cy="10" r="150" fill="url(#${gid})"/>` : '') +
    O('M-24 -82 Q0 -120 24 -82', 'none', 6) +
    O(rrD(-46, -84, 92, 20, 8), k.mustard, W) +
    shaded('M-40 -64 L40 -64 L48 60 L-48 60 Z', '#FFE7A8', [E(0, 0, 30, 46, '#FFF6D6'), P('M20 -70 L60 -70 L60 70 L24 70Z', '#F7C66A', 'opacity=".7"')], k.ink, W) +
    S('M-14 -64 L-16 60 M14 -64 L16 60', k.mustardDk, 5) + O('M-10 6 Q0 -22 10 6 Q12 20 0 22 Q-12 20 -10 6Z', k.rustLt, 4) +
    O(rrD(-56, 56, 112, 22, 8), k.mustard, W), `translate(${x} ${y}) scale(${s})`);
}

// ---------- post box ----------
export function postbox(x, y, s = 1) {
  const body = 'M-70 -120 Q-70 -190 0 -190 Q70 -190 70 -120 L70 170 L-70 170 Z';
  return g(E(0, 178, 110, 12, k.shadow, 'opacity=".14"') +
    shaded(body, k.red, [P('M30 -200 Q80 -150 78 180 L90 180 L90 -200Z', k.redDk, 'opacity=".9"'), E(-36, -120, 12, 40, '#E46A5C', 'opacity=".8"')], k.ink, W) +
    O(rrD(-78, -130, 156, 24, 8), k.redDk, W) + O(rrD(-44, -84, 88, 14, 7), k.ink, 0) + O(rrD(-46, -86, 92, 18, 8), k.chocDk, 4) +
    O(rrD(-36, -40, 72, 54, 6), k.paper, 4) + S('M-24 -24 L24 -24 M-24 -8 L12 -8', k.creamDk, 4) +
    O(rrD(-82, 150, 164, 26, 8), k.redDk, W) +
    O('M70 -60 L120 -60 L120 -30 L70 -30 Z', k.mustard, 5) + S('M70 -60 L70 20', k.ink, 6),
    `translate(${x} ${y}) scale(${s})`);
}

// ---------- confetti made of paper (no sparkles) ----------
export function paperConfetti(items) {
  return items.map(([type, x, y, r, c, sc = 1]) => {
    if (type === 'card') return g(O(rrD(-14, -10, 28, 20, 3), k.paper, 4) + `<rect x="2" y="-6" width="8" height="9" rx="1.5" fill="${c}"/>`, `translate(${x} ${y}) rotate(${r}) scale(${sc})`);
    if (type === 'tri') return g(O('M-10 8 L0 -10 L10 8 Z', c, 4), `translate(${x} ${y}) rotate(${r}) scale(${sc})`);
    if (type === 'curl') return g(S('M-16 0 Q-8 -12 0 0 Q8 12 16 0', c, 6), `translate(${x} ${y}) rotate(${r}) scale(${sc})`);
    if (type === 'dot') return C(x, y, 7 * sc, c, `stroke="${k.ink}" stroke-width="3.5"`);
    if (type === 'stamp') return g(O(perfRectD(-12, -14, 24, 28, 2.6, 8), c, 3.5), `translate(${x} ${y}) rotate(${r}) scale(${sc})`);
    return '';
  }).join('');
}

/** a paper tile carrying one letter (converted to outlines) */
export function letterTile(x, y, r, ch, fill, ink = k.paper, s = 1) {
  return g(O(rrD(-30, -30, 60, 60, 12), fill, 5.5) + T(ch, ink, { family: 'display', size: 44, x: 0, y: 2, vcenter: true }), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
}
export const zee = (x, y, size, r = 0, color = k.tealSoft) => g(T('z', color, { family: 'display', size, x: 0, y: 0, vcenter: true }), `translate(${x} ${y}) rotate(${r})`);

/** soft paper backdrop blob for onboarding scenes */
export const backdrop = (cx, cy, r, color = k.tanLt, op = 0.45, seed = 2) => P(blobD(cx, cy, r, 0.05, 10, seed), color, `opacity="${op}"`);
export { scallopD, roundPolyD };
