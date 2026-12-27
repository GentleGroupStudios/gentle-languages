// App icon, Android adaptive layers, splash, favicon and the Play feature graphic. All SVG, no fonts.
import { k, P, S, E, C, O, g, rrD, ellD, shaded, svgDoc, nid, blobD } from './lib.mjs';
import { tomo, head, paw, strap, tail } from './tomo.mjs';
import * as pr from './props.mjs';

const tealBg = (w, h, id = 'tbg') => `<defs><radialGradient id="${id}" cx=".38" cy=".28" r="1"><stop offset="0" stop-color="#2F717A"/><stop offset=".55" stop-color="#1F5660"/><stop offset="1" stop-color="#153E46"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;

/** Tomo holding a postcard up to you: the icon pose (600-unit space, no ground) */
export const iconPose = ({ withTail = true } = {}) => tomo({
  satchel: false, ground: false, legs: 'none', tail: withTail ? 'up' : 'none', eyes: 'open', mouth: 'smile',
  arms: [],
  front: strap(224, 326, 300, 382, 404, 474).replace(/^/, '') + pr.postcard(300, 400, -5, 0.98) + paw(214, 432, 25, -10) + paw(386, 420, 25, 10),
});

export function iconSvg() {
  const s = 2.3, cx = 512, cy = 486, tx = cx - 300 * s, ty = cy - 225 * s;
  return svgDoc(1024, 1024, tealBg(1024, 1024) + C(512, 500, 372, '#FFE2B8', 'opacity=".11"') + C(512, 500, 300, '#FFE2B8', 'opacity=".06"') +
    g(iconPose(), `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s})`), { title: 'Gentlingo' });
}
/** Android adaptive foreground: content inside the 66/108 safe circle (r ≈ 312 px of 1024) */
export function adaptiveForegroundSvg() {
  const s = 1.42, tx = 512 - 300 * s, ty = 512 - 290 * s;
  return svgDoc(1024, 1024, g(iconPose({ withTail: false }), `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s})`));
}
export function adaptiveBackgroundSvg() {
  return svgDoc(1024, 1024, tealBg(1024, 1024, 'abg') + C(512, 512, 330, '#FFE2B8', 'opacity=".1"'));
}
/** monochrome (themed icons): one opaque colour; features are cut out with a mask */
export function adaptiveMonochromeSvg() {
  const s = 1.42, tx = 512 - 300 * s, ty = 512 - 290 * s;
  const m = nid('mono');
  const sil = `<g fill="#fff">` +
    '<path d="M170 182 C150 126 166 82 206 76 C238 76 258 104 262 130 Z"/><path transform="translate(600 0) scale(-1 1)" d="M170 182 C150 126 166 82 206 76 C238 76 258 104 262 130 Z"/>' +
    '<path d="M300 112 C382 112 434 150 440 204 C454 214 462 234 448 248 C456 266 442 286 424 286 C400 322 352 338 300 338 C248 338 200 322 176 286 C158 286 144 266 152 248 C138 234 146 214 160 204 C166 150 218 112 300 112 Z"/>' +
    '<path d="M300 316 C362 316 396 362 400 424 C404 488 372 528 300 528 C228 528 196 488 200 424 C204 362 238 316 300 316 Z"/></g>';
  const holes = `<g fill="#000" stroke="#000">` +
    E(252, 216, 15, 19, '#000') + E(348, 216, 15, 19, '#000') + '<path d="M282 252 Q300 244 318 252 Q318 268 300 274 Q282 268 282 252 Z"/>' +
    S('M286 287 Q300 300 314 287', '#000', 7) +
    '<path d="M186 168 C176 130 186 102 208 98 C228 98 240 116 242 134 Z"/><path transform="translate(600 0) scale(-1 1)" d="M186 168 C176 130 186 102 208 98 C228 98 240 116 242 134 Z"/>' +
    S('M160 300 Q300 360 440 300', '#000', 8) +
    `<g transform="translate(300 400) rotate(-5)"><path d="${rrD(-96, -60, 192, 120, 10)}" stroke-width="16" fill="none"/><rect x="38" y="-40" width="36" height="42" rx="3"/><path d="M-70 -24 Q-50 -32 -24 -26 M-70 -6 Q-46 -14 -14 -8" stroke-width="8" fill="none" stroke-linecap="round"/></g></g>`;
  const card = `<g transform="translate(300 400) rotate(-5)"><path d="${rrD(-88, -52, 176, 104, 8)}" fill="#fff"/></g>`;
  return svgDoc(1024, 1024, `<defs><mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">${sil}${holes}${card}<g transform="translate(300 400) rotate(-5)"><rect x="40" y="-38" width="32" height="38" rx="3" fill="#000"/><path d="M-70 -24 Q-50 -32 -24 -26 M-70 -6 Q-46 -14 -14 -8 M-70 12 Q-50 6 -32 10" stroke="#000" stroke-width="7" fill="none" stroke-linecap="round"/></g></mask></defs>` +
    g(`<rect width="600" height="600" fill="#000" mask="url(#${m})"/>`, `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s})`));
}
/** splash: Tomo's head on a teal disc; reads on the light (#FBF8F3) and dark (#111615) splash backgrounds */
export function splashSvg() {
  return svgDoc(1024, 1024, C(512, 540, 400, '#1F5660') + C(512, 540, 400, 'none', `stroke="${k.ink}" stroke-width="18"`) + C(512, 540, 340, '#2D7079', 'opacity=".5"') +
    g(head({ eyes: 'open', mouth: 'smile' }), 'translate(-46 70) scale(1.86)'));
}
export function faviconSvg() {
  return svgDoc(1024, 1024, `<defs><radialGradient id="fbg" cx=".38" cy=".28" r="1"><stop offset="0" stop-color="#2F717A"/><stop offset="1" stop-color="#174750"/></radialGradient></defs><rect width="1024" height="1024" rx="220" fill="url(#fbg)"/>` +
    g(head({ eyes: 'open', mouth: 'smile' }), 'translate(-118 -10) scale(2.1)'));
}
/** Google Play feature graphic 1024×500, no text */
export function featureGraphicSvg() {
  const stripes = (y) => { let s = ''; for (let x = -40; x < 1064; x += 56) s += `<path d="M${x} ${y} l28 0 l-16 18 l-28 0 z" fill="${(x / 56) % 2 ? k.red : '#2F717A'}"/>`; return s; };
  return svgDoc(1024, 500, tealBg(1024, 500, 'fg') +
    C(512, 300, 330, '#FFE2B8', 'opacity=".09"') + C(512, 300, 230, '#FFE2B8', 'opacity=".07"') +
    // drifting postcards from six places
    pr.picturePostcard(130, 120, -12, 'bridge', 0.95) + pr.picturePostcard(94, 330, 8, 'tower', 0.95) + pr.picturePostcard(268, 420, -5, 'booth', 0.85) +
    pr.picturePostcard(894, 118, 10, 'timber', 0.95) + pr.picturePostcard(934, 330, -8, 'orange', 0.95) + pr.picturePostcard(764, 424, 6, 'lattice', 0.85) +
    pr.envelope(290, 230, -16, 0.66, { seal: k.mustard }) + pr.stamp(392, 96, -10, 0.5, { color: k.mustard }) +
    S('M330 120 Q420 60 470 110', k.paper, 5, 'stroke-dasharray="2 14" opacity=".6"') + S('M560 100 Q630 50 700 96', k.paper, 5, 'stroke-dasharray="2 14" opacity=".6"') +
    g(tomo({
      eyes: 'happy', mouth: 'open', brows: 'up', tilt: -3, ground: false,
      arms: [{ d: 'downL' }, { d: [372, 358, 430, 340, 452, 268] }],
      over: pr.postcard(470, 222, 14, 0.5),
    }), 'translate(286 56) scale(.78)') +
    E(512, 497, 220, 14, '#0E2C32', 'opacity=".35"'));
}

/** preview of the icon at real sizes on light and dark home screens */
export function iconPreviewHtml(iconPngUri) {
  const sizes = [180, 120, 60, 40, 29];
  const row = (bg, fg) => `<div style="background:${bg};padding:28px 32px;border-radius:24px;display:flex;align-items:flex-end;gap:28px">` +
    sizes.map((s) => `<div style="text-align:center;color:${fg};font:12px Figtree,sans-serif"><img src="${iconPngUri}" style="width:${s}px;height:${s}px;border-radius:${s * 0.2237}px;display:block;margin-bottom:8px;box-shadow:0 2px 6px rgba(0,0,0,.18)"/>${s}px</div>`).join('') + '</div>';
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#FBF3E6;display:flex;flex-direction:column;gap:20px">${row('linear-gradient(#EFE4D4,#E2D3BE)', '#3A211D')}${row('linear-gradient(#26201E,#151110)', '#EEE')}</body></html>`;
}
