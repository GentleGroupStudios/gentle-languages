// The Tomo illustration library: every scene is defined here. Coordinates are in the scene's viewBox.
import { k, P, S, E, C, O, g, rrD, ellD, shaded, limb, T, blobD, perfRectD, scallopD, roundPolyD, polyD, nid, textD, font, FONTS } from './lib.mjs';
import { tomo, head, arm, paw, ARMS, miniCard, satchel, strap } from './tomo.mjs';
import * as pr from './props.mjs';

const place = (inner, x, y, s = 1, r = 0) => g(inner, `translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}${r ? ` rotate(${r} 300 330)` : ''}`);
const shadow = (cx, cy, rx, ry = 13, op = 0.14) => E(cx, cy, rx, ry, k.shadow, `opacity="${op}"`);
/** paw with visible pads (open palm) */
const palm = (x, y, r = 24, rot = 0) => g(shaded(ellD(x, y, r, r * 0.95), k.choc, [], k.ink, 7) + E(x, y + 4, r * 0.42, r * 0.36, k.tan) +
  C(x - r * 0.5, y - r * 0.38, 4.8, k.tan) + C(x - r * 0.12, y - r * 0.6, 4.8, k.tan) + C(x + r * 0.3, y - r * 0.55, 4.8, k.tan), `rotate(${rot} ${x} ${y})`);
const motion = (d) => S(d, k.ink, 5, 'opacity=".45"');

// ======================= characters (640 × 640) =======================
const CH = { w: 640, h: 640, base: 240, kind: 'character' };
export const scenes = [];
const add = (name, meta, draw, desc) => scenes.push({ name, ...meta, draw, desc });

add('tomo-hero', CH, () => place(tomo({}), 20, 40), 'Tomo standing with his satchel. Default mascot, splash/marketing.');

add('tomo-wave', CH, () => place(tomo({
  eyes: 'happy', mouth: 'open', brows: 'up', tilt: -3,
  arms: [{ d: 'downL' }, { custom: arm(372, 358, 430, 344, 452, 272, { paw: 0.01 }) + palm(456, 262, 25, 14) }],
  over: motion('M488 220 Q506 240 502 268') + motion('M506 200 Q532 232 526 272'),
}), 20, 40), 'Waving hello. Greetings, sign-in, onboarding.');

add('tomo-celebrate', CH, () => shadow(326, 600, 170, 12, 0.12) + place(tomo({
  eyes: 'happy', mouth: 'grin', brows: 'up', ground: false,
  arms: [{ custom: arm(230, 356, 186, 300, 160, 250, { paw: 0.01 }) + palm(156, 238, 24, -18) }, { custom: arm(370, 356, 414, 300, 440, 250, { paw: 0.01 }) + palm(444, 238, 24, 18) }],
}), 20, 18) + pr.paperConfetti([
  ['card', 100, 130, -24, k.red, 1.6], ['card', 530, 100, 18, k.mustard, 1.6], ['tri', 64, 260, 20, k.teal, 1.5], ['tri', 590, 236, -30, k.red, 1.5],
  ['curl', 190, 66, -20, k.teal, 1.4], ['curl', 450, 44, 16, k.rust, 1.4], ['stamp', 586, 350, 14, k.sage, 1.5], ['stamp', 52, 390, -12, k.mustard, 1.5],
  ['dot', 150, 196, 0, k.mustard, 1.2], ['dot', 500, 190, 0, k.teal, 1.2], ['card', 596, 470, -8, k.teal, 1.3], ['tri', 50, 520, 40, k.mustard, 1.3],
]), 'Arms up with paper confetti. Lesson complete.');

add('tomo-proud-stamp', CH, () => place(tomo({
  eyes: 'happy', mouth: 'cat', brows: 'proud', tilt: -4,
  arms: [{ d: 'hipL' }, { custom: pr.stamp(470, 214, 10, 1.05, { color: k.red }) + arm(372, 360, 430, 330, 452, 296) }],
}), 10, 40), 'Proudly holding up a new stamp. Achievements, unit complete.');

add('tomo-read-letter', CH, () => place(tomo({
  eyes: 'open', look: [0, 7], mouth: 'smile', brows: 'neutral', tilt: 3, satchel: { cards: true },
  arms: [{ d: [228, 364, 206, 420, 226, 452] }, { d: [372, 364, 394, 420, 374, 446] }],
  front: pr.letter(300, 408, -3, 1.12) + paw(226, 456, 22, -20) + paw(374, 450, 22, 20),
}), 20, 40), 'Reading a letter. Lesson intro, story/reading screens.');

add('tomo-think', CH, () => place(tomo({
  eyes: 'open', look: [6, -7], mouth: 'flat', brows: 'focus', tilt: -5,
  arms: [{ d: [230, 362, 236, 414, 274, 330] }, { d: 'downR' }],
}), 0, 50) + C(470, 214, 7, k.paper, `stroke="${k.ink}" stroke-width="4"`) + C(492, 180, 10, k.paper, `stroke="${k.ink}" stroke-width="4"`) +
  pr.letterTile(520, 112, -10, 'ğ', k.teal) + pr.letterTile(596, 160, 12, 'ñ', k.mustard, k.ink) + pr.letterTile(470, 52, 8, 'ß', k.rust) + pr.letterTile(588, 66, -6, 'é', k.paper, k.ink, 0.86),
'Thinking it over, letters floating. Hints, "let me think", quiz intro.');

add('tomo-sleep-mailbag', CH, () => {
  // Tomo asleep inside the mailbag: head and paws resting on the rim, tail draped over the side
  const tailD = limb(470, 372, 560, 300, 584, 470, 66, 50);
  const tailHang = shaded(tailD, k.rust, [S('M500 330 L520 380', k.tan, 22), S('M548 318 L548 376', k.tan, 22), S('M572 372 L540 400', k.tan, 22), S('M600 440 L560 444', k.tan, 22), E(600, 520, 60, 40, k.rustDk, 'opacity=".5"')], k.ink, 7);
  return shadow(320, 612, 230, 14) +
    pr.envelope(196, 352, -18, 0.62, { seal: k.mustard }) + pr.postcard(452, 340, 14, 0.62, { stamp: k.sage }) +
    g(head({ eyes: 'closed', mouth: 'sleep', brows: 'neutral', tilt: -10, blush: 0.85 }), 'translate(50 52) scale(.9)') +
    pr.mailbag(320, 456, 0.85, { letters: false }) + tailHang +
    paw(232, 352, 24, -14) + paw(404, 346, 24, 10) +
    pr.zee(470, 196, 50, -8) + pr.zee(520, 142, 38, 8) + pr.zee(556, 98, 28, -4);
}, 'Asleep in the mailbag. Empty review queue, rest day.');

add('tomo-search-map', CH, () => place(tomo({
  eyes: 'wide', look: [-6, 4], mouth: 'o', brows: 'up', tilt: -4, satchel: false,
  arms: [{ d: [228, 362, 190, 380, 168, 352] }, { d: [372, 362, 410, 380, 432, 352] }],
  front: pr.foldedMap(300, 450, 0, 1.12) + paw(152, 352, 24, -10) + paw(448, 352, 24, 10),
}), 20, 20), 'Peeking over a big map. Empty search, nothing found.');

add('tomo-oops', CH, () => {
  const spilled = pr.postcard(92, 556, -22, 0.55, { stamp: k.mustard }) + pr.postcard(574, 452, -10, 0.5, { stamp: k.sage }) +
    pr.envelope(104, 452, 16, 0.5, { seal: k.mustard });
  const bag = g(satchelTipped(), 'translate(520 560) rotate(-18) scale(.9)');
  return shadow(320, 600, 230, 14) + spilled + place(tomo({
    legs: 'sit', eyes: 'squeeze', mouth: 'wobble', brows: 'worried', tilt: 6, satchel: false, ground: false, tailRot: 8,
    arms: [{ d: [230, 364, 196, 420, 210, 470] }, { d: [370, 362, 446, 300, 404, 214], front: false }],
  }), 10, 40) + bag + pr.postcard(330, 112, 24, 0.46, { stamp: k.red }) + motion('M290 70 Q320 52 350 62') + motion('M236 92 Q248 70 270 60');
}, 'Tripped, postcards everywhere. Error state.');
function satchelTipped() {
  return pr.postcard(-6, -60, -16, 0.42) +
    shaded('M-60 -20 Q-60 -32 -48 -32 L48 -32 Q60 -32 60 -20 L62 48 Q62 62 48 62 L-44 62 Q-60 62 -60 48 Z', k.teal, [P('M24 -40 L80 -40 L80 70 L24 70Z', k.tealDk)], k.ink, 7) +
    shaded('M-64 -26 Q-66 -58 -52 -64 L50 -80 Q64 -80 64 -66 L62 -30 Z', k.tealLt, [], k.ink, 7) + C(0, -40, 10, k.mustard, `stroke="${k.ink}" stroke-width="5"`);
}

add('tomo-offline', { ...CH, vb: '0 -170 640 810', h: 810 }, () => {
  const drops = pr.rain([[40, 40], [92, 130], [28, 230], [80, 320], [24, 420], [600, 60], [566, 150], [616, 240], [570, 330], [612, 420], [64, 520], [600, 520]]);
  const umb = pr.umbrella(330, 20, -14, 0.9, 470);
  return drops + E(320, 612, 250, 18, k.tealSoft, 'opacity=".35"') +
    place(tomo({
      legs: 'sit', eyes: 'closed', mouth: 'cat', brows: 'neutral', tilt: -4, satchel: false, ground: false,
      back: g(umb, 'translate(-10 -30)'),
      arms: [{ d: [228, 364, 220, 430, 262, 448] }, { d: [372, 364, 414, 396, 426, 410] }],
      front: pr.teacup(300, 462, 0.7, { saucer: false }) + paw(260, 454, 21, -20),
    }), 10, 30) +
    S('M500 600 Q520 590 540 600', k.tealSoft, 5) + S('M110 606 Q130 596 150 606', k.tealSoft, 5);
}, 'Sheltering under an umbrella with tea. Offline / no connection.');

add('tomo-streak-lantern', CH, () => place(tomo({
  eyes: 'happy', mouth: 'smile', brows: 'neutral', tilt: -3, satchel: false,
  arms: [{ custom: pr.lantern(132, 404, 0.85) + arm(228, 360, 160, 330, 140, 288) }, { d: 'downR' }],
}), 30, 40), 'Holding up a warm lantern. Streak / consistency: "your light is on".');

add('tomo-head', { w: 400, h: 400, base: 96, kind: 'avatar' }, () =>
  g(head({ eyes: 'open', mouth: 'smile' }), 'translate(-100 -14)'), 'Head only. Tutor avatar, notifications, small badges.');

add('tomo-head-badge', { w: 400, h: 400, base: 96, kind: 'avatar' }, () =>
  C(200, 214, 176, k.teal) + C(200, 214, 176, 'none', `stroke="${k.ink}" stroke-width="7"`) + C(200, 214, 150, k.tealLt, 'opacity=".55"') +
  g(head({ eyes: 'open', mouth: 'smile' }), 'translate(-16 40) scale(.72)'), 'Head on a teal disc. Tutor chat avatar, profile placeholder.');

add('tomo-peek', { w: 640, h: 360, base: 200, kind: 'character' }, () =>
  g(head({ eyes: 'open', look: [0, 4], mouth: 'cat', brows: 'up', tilt: 0 }), 'translate(20 34)') + paw(222, 352, 26, -8) + paw(418, 352, 26, 8),
'Peeking over the edge of a card. Empty lists, tips, banners (crop at the bottom edge).');

// ======================= loading / walk cycle =======================
export const walkFrames = [
  { legs: 'walk1', bob: -6, tailRot: -6, swing: 4, arms: [{ d: [228, 360, 206, 404, 224, 452] }, { d: [372, 360, 396, 400, 384, 446] }] },
  { legs: 'walk2', bob: 0, tailRot: 0, swing: 0, arms: [{ d: 'downL' }, { d: 'downR' }] },
  { legs: 'walk3', bob: -6, tailRot: 6, swing: -4, arms: [{ d: [228, 360, 204, 400, 216, 446] }, { d: [372, 360, 394, 404, 376, 452] }] },
  { legs: 'walk2', bob: 0, tailRot: 0, swing: 0, arms: [{ d: 'downL' }, { d: 'downR' }] },
];
export const walkFrame = (fr) => place(tomo({ eyes: 'open', mouth: 'smile', legs: fr.legs, bob: fr.bob, tailRot: fr.tailRot, satchel: { swing: fr.swing }, arms: fr.arms, tilt: fr.swing * -0.5 }), 20, 40);

// ======================= onboarding (800 × 640) =======================
const OB = { w: 800, h: 640, base: 320, kind: 'onboarding' };
const bunting = () => {
  const pts = [[60, 70], [740, 70]];
  let s = S('M40 60 Q400 170 760 60', k.choc, 4);
  [[110, 82, -12, k.red], [210, 108, -8, k.mustard], [310, 122, -3, k.teal], [490, 122, 3, k.sage], [590, 108, 8, k.red], [690, 82, 12, k.mustard]].forEach(([x, y, r, c]) => {
    s += g(O(rrD(-26, 0, 52, 40, 4), k.paper, 4.5) + `<rect x="6" y="6" width="14" height="16" rx="2" fill="${c}"/>` + S('M-18 14 L-2 14 M-18 26 L-6 26', k.creamDk, 3.5) + C(0, 0, 4, k.choc), `translate(${x} ${y}) rotate(${r})`);
  });
  return s;
};
add('onboarding-welcome', OB, () => pr.backdrop(400, 360, 270, k.tanLt, 0.5, 3) + bunting() + place(tomo({
  eyes: 'happy', mouth: 'open', brows: 'up', tilt: -3,
  arms: [{ d: 'downL' }, { custom: arm(372, 358, 430, 344, 452, 272, { paw: 0.01 }) + palm(456, 262, 25, 14) }],
  over: motion('M488 220 Q506 240 502 268') + motion('M506 200 Q532 232 526 272'),
}), 120, 96, 0.86) + pr.postbox(132, 440, 0.6), 'Welcome: Tomo waves under a garland of postcards.');

add('onboarding-language', OB, () => pr.backdrop(400, 360, 270, k.tanLt, 0.5, 5) +
  pr.picturePostcard(118, 150, -10, 'bridge', 0.82) + pr.picturePostcard(682, 150, 9, 'timber', 0.82) +
  pr.picturePostcard(92, 330, 6, 'tower', 0.82) + pr.picturePostcard(708, 330, -7, 'orange', 0.82) +
  pr.picturePostcard(140, 508, -5, 'booth', 0.82) + pr.picturePostcard(660, 508, 6, 'lattice', 0.82) +
  place(tomo({
    eyes: 'wide', mouth: 'smile', brows: 'up', satchel: false,
    arms: [{ d: [228, 364, 214, 420, 240, 432] }, { d: [372, 364, 386, 420, 360, 426] }],
    front: pr.postcard(300, 410, -5, 0.95) + paw(222, 432, 24, 0) + paw(384, 422, 24, 0),
  }), 130, 50, 0.9), 'Choose a language: postcards from six places.');

add('onboarding-goal', OB, () => {
  const table = O('M166 522 L166 540 Q400 590 634 540 L634 522 Z', k.rustDk, 7) +
    O('M380 534 L372 640 L428 640 L420 534 Z', k.rustDk, 7) + O(ellD(400, 518, 240, 34), k.tan, 7) + E(360, 512, 160, 18, k.tanLt, 'opacity=".6"');
  const watch = g(O(ellD(0, 0, 34, 34), k.mustard, 6) + O(ellD(0, 0, 25, 25), k.paper, 4) + S('M0 0 L0 -16 M0 0 L10 6', k.ink, 4) + O(rrD(-8, -46, 16, 12, 4), k.mustard, 5), 'translate(560 490) rotate(10)');
  return pr.backdrop(400, 330, 270, k.tanLt, 0.5, 7) +
    // window with a little curtain: cosy room cue
    O(rrD(560, 80, 170, 210, 85), '#CFE3E0', 7) + C(690, 140, 16, k.paper, 'opacity=".9"') + S('M645 84 L645 290 M564 190 L726 190', k.ink, 6) + O(rrD(548, 286, 194, 18, 6), k.tan, 6) +
    place(tomo({
      eyes: 'closed', mouth: 'sip', brows: 'neutral', tilt: -3, satchel: false, legs: 'none', ground: false, tail: 'up', tailRot: -14,
      arms: [{ d: [228, 364, 226, 420, 262, 408] }, { d: [372, 364, 374, 420, 338, 408] }],
      front: pr.teacup(300, 380, 0.82, { saucer: false }) + paw(258, 410, 22, -20) + paw(342, 410, 22, 20),
    }), 100, 40, 1) + table + watch + pr.postcard(268, 488, -8, 0.5) + pr.postcard(282, 478, 4, 0.5, { stamp: k.teal });
}, 'Set a daily goal: a cup of tea and a few calm minutes.');

add('onboarding-ready', OB, () => {
  const road = P('M0 600 Q400 520 800 590 L800 640 L0 640 Z', k.tanLt, 'opacity=".55"') + S('M90 600 Q400 540 720 590', k.paper, 8, 'stroke-dasharray="26 26"');
  return pr.backdrop(400, 340, 270, k.tanLt, 0.5, 9) + road +
    pr.postbox(160, 400, 0.85) +
    place(tomo({
      eyes: 'happy', mouth: 'open', brows: 'up', legs: 'walk1', bob: -6, tailRot: -8, satchel: { swing: 4 }, tilt: -4,
      arms: [{ d: [228, 360, 206, 404, 224, 452] }, { custom: arm(372, 358, 430, 340, 448, 270) + miniCard(468, 236, 14, k.red, 1.3) }],
    }), 260, 40, 0.92);
}, 'Ready to go: Tomo heads out with a full satchel.');

// ======================= level badges (240 × 240) =======================
const BD = { w: 240, h: 240, base: 96, kind: 'badge' };
const lvl = (t, color = k.paper, size = 64, y = 120, x = 120) => {
  const L = t[0], D = t.slice(1), ds = size * 0.9;
  const wl = font(FONTS.display).getAdvanceWidth(L, size), wd = font(FONTS.bold).getAdvanceWidth(D, ds), gap = size * 0.02;
  const x0 = x - (wl + gap + wd) / 2;
  const cap = font(FONTS.display).getPath('H', 0, 0, size).getBoundingBox();
  const base = y - (cap.y1 + cap.y2) / 2;
  return P(textD(L, { family: 'display', size, x: x0, y: base, anchor: 'start' }) + textD(D, { family: 'bold', size: ds, x: x0 + wl + gap, y: base, anchor: 'start' }), color);
};
add('badge-a1', BD, () => // round postmark, teal
  C(120, 124, 96, k.shadow, 'opacity=".12"') + O(ellD(120, 118, 96, 96), k.teal, 6) + C(120, 118, 80, 'none', `stroke="${k.paper}" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"`) +
  C(120, 118, 66, k.tealLt) + S('M60 186 Q90 172 120 186 Q150 200 180 186', k.tealDk, 0) + lvl('A1', k.paper, 70, 118) +
  S('M88 168 L152 168', k.mustard, 5), 'A1: round teal postmark.');
add('badge-a2', BD, () => // scalloped rosette stamp, mustard
  P(scallopD(120, 124, 88, 16, 14), k.shadow, 'opacity=".12"') + O(scallopD(120, 118, 88, 16, 14), k.mustard, 6) + C(120, 118, 70, k.mustardLt) +
  C(120, 118, 70, 'none', `stroke="${k.ink}" stroke-width="3.5"`) + lvl('A2', k.ink, 70, 118), 'A2: scalloped mustard rosette.');
add('badge-b1', BD, () => // perforated rectangular stamp, rust
  P(perfRectD(42, 32, 156, 186, 8, 26), k.shadow, 'opacity=".12"') + O(perfRectD(38, 24, 164, 186, 8, 26), k.paper, 6) + O(rrD(56, 42, 128, 150, 8), k.rust, 4) +
  P('M56 160 L96 120 L120 142 L150 108 L184 146 L184 192 L56 192Z', k.rustDk, 'opacity=".6"') + C(156, 70, 12, k.mustardLt) + lvl('B1', k.paper, 64, 116), 'B1: perforated rust stamp.');
add('badge-b2', BD, () => // octagonal cancel postmark, sage, with wavy lines
  P(roundPolyD(120, 124, 96, 8, 0.16, -112.5), k.shadow, 'opacity=".12"') + O(roundPolyD(120, 118, 96, 8, 0.16, -112.5), k.sage, 6) +
  P(roundPolyD(120, 118, 74, 8, 0.16, -112.5), k.sageDk) + S('M50 72 Q66 64 82 72 M158 72 Q174 64 190 72 M50 166 Q66 158 82 166 M158 166 Q174 158 190 166', k.sageLt, 4) +
  lvl('B2', k.paper, 66, 118), 'B2: octagonal sage cancel mark.');
add('badge-c1', BD, () => // wax seal with ribbon tails, stamp red
  O('M84 170 L64 232 L92 218 L108 238 L120 176 Z', k.plum, 5) + O('M156 170 L176 232 L148 218 L132 238 L120 176 Z', k.plumDk, 5) +
  P(blobD(120, 116, 90, 0.07, 11, 4), k.shadow, 'opacity=".12"') + O(blobD(120, 110, 90, 0.07, 11, 4), k.red, 6) +
  C(120, 110, 66, k.redDk) + C(120, 110, 66, 'none', `stroke="#E57A6C" stroke-width="3" opacity=".9"`) + E(88, 70, 18, 9, '#E9887A', 'transform="rotate(-30 88 70)" opacity=".8"') +
  lvl('C1', k.paper, 66, 110), 'C1: red wax seal with plum ribbons.');

// ======================= spot illustrations (240 × 240) =======================
const SP = { w: 240, h: 240, base: 96, kind: 'spot' };
add('spot-postcard', SP, () => shadow(120, 200, 90, 8, 0.12) + pr.postcard(120, 118, -6, 1.08), 'Postcard (lesson).');
add('spot-stamp', SP, () => shadow(120, 206, 70, 8, 0.12) + pr.stamp(120, 116, 6, 1.25, { color: k.red }) + pr.postmark(150, 160, -14, 0.8, k.teal), 'Stamp (completed unit).');
add('spot-passport', SP, () => {
  const cover = rrD(52, 28, 136, 180, 14);
  return shadow(120, 216, 80, 8, 0.12) + O(rrD(60, 36, 136, 180, 14), k.paperDk, 6) +
    shaded(cover, k.teal, [P('M150 20 L200 20 L200 220 L150 220Z', k.tealDk, 'opacity=".8"')], k.ink, 6) +
    S('M70 28 L70 208', k.tealDk, 5) + C(126, 104, 32, 'none', `stroke="${k.mustard}" stroke-width="5"`) +
    S('M100 104 L152 104 M126 76 Q110 104 126 132 Q142 104 126 76', k.mustard, 4) + S('M98 160 L154 160 M106 176 L146 176', k.mustard, 5) +
    g(O(perfRectD(-16, -18, 32, 36, 3, 10), k.red, 4), 'translate(176 54) rotate(14)');
}, 'Passport (progress / profile).');
add('spot-mailbag', SP, () => shadow(120, 214, 86, 8, 0.12) + pr.mailbag(120, 136, 0.42), 'Mailbag (review queue).');
add('spot-envelope', SP, () => shadow(120, 196, 86, 8, 0.12) + pr.envelope(120, 120, -6, 1.12), 'Envelope (messages, notifications).');
add('spot-teacup', SP, () => pr.teacup(120, 150, 1.25), 'Tea cup (break, daily goal).');
add('spot-lantern', SP, () => pr.lantern(120, 124, 0.95), 'Lantern (streak / consistency).');
add('spot-map', SP, () => shadow(120, 210, 90, 8, 0.12) + pr.foldedMap(120, 118, -4, 0.66), 'Folded map (explore).');
add('spot-letter', SP, () => shadow(120, 204, 80, 8, 0.12) + pr.letter(120, 118, 5, 1.12), 'Handwritten letter (reading, stories).');
add('spot-stamp-row', { w: 480, h: 160, base: 160, kind: 'spot' }, () =>
  [k.teal, k.mustard, k.red, k.sage, k.plum].map((c, i) => pr.stamp(60 + i * 90, 80 + (i % 2 ? 6 : -4), (i % 2 ? 5 : -4), 0.74, { color: c, motif: i === 2 ? 'heart' : 'mountain' })).join(''),
'A growing row of stamps (consistency, collection).');
