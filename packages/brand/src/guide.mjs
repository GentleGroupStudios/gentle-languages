// Self-contained brand guide (fonts embedded as base64, every asset inline SVG).
import fs from 'node:fs';
import path from 'node:path';
import { pkg, repo, k, svgDoc, resetIds, FONTS, g } from './lib.mjs';
import { scenes } from './art.mjs';
import { icons, ICON_NAMES, ICON_GROUPS, iconSvg } from './icons.mjs';
import * as T from './tokens.mjs';
import { tomo } from './tomo.mjs';

const b64 = (f) => fs.readFileSync(path.join(pkg, 'fonts', f)).toString('base64');
const fontCss = [['Young Serif', FONTS.display, 400], ['Figtree', FONTS.body, 400], ['Figtree', FONTS.semi, 600], ['Figtree', FONTS.bold, 800], ['Caveat', FONTS.hand, 600]]
  .map(([fam, file, wt]) => `@font-face{font-family:"${fam}";src:url(data:font/ttf;base64,${b64(file)}) format("truetype");font-weight:${wt};font-display:block}`).join('');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function buildGuide({ sceneSvg }) {
  const L = T.palette.light, D = T.palette.dark;
  const by = Object.fromEntries(scenes.map((s) => [s.name, s]));
  const art = (name, cls = '') => `<figure class="art ${cls}">${sceneSvg(by[name])}<figcaption><b>${name}</b><span>${esc(by[name].desc)}</span></figcaption></figure>`;
  const fig = (list, cls) => list.map((n) => art(n, cls)).join('');
  const chars = scenes.filter((s) => s.kind === 'character' || s.kind === 'avatar').map((s) => s.name);
  const ob = scenes.filter((s) => s.kind === 'onboarding').map((s) => s.name);
  const badges = scenes.filter((s) => s.kind === 'badge').map((s) => s.name);
  const spots = scenes.filter((s) => s.kind === 'spot').map((s) => s.name);
  const walk = [1, 2, 3, 4].map((i) => fs.readFileSync(path.join(pkg, 'animation', `tomo-walk-${i}.svg`), 'utf8')).map((s, i) => `<div class="frame">${s}<small>frame ${i + 1}</small></div>`).join('');
  const walkAnim = fs.readFileSync(path.join(pkg, 'animation', 'tomo-walk-animated.svg'), 'utf8');
  const idle = fs.readFileSync(path.join(pkg, 'animation', 'tomo-idle-animated.svg'), 'utf8');
  const brandDir = path.join(repo, 'store-assets', 'marketing', 'brand');
  const iconPng = 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, 'png', 'icon-1024.png')).toString('base64');
  const feature = 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, 'png', 'feature-graphic-1024x500.png')).toString('base64');
  const fg = 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, 'png', 'adaptive-foreground.png')).toString('base64');
  const mono = 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, 'png', 'adaptive-monochrome.png')).toString('base64');
  const splash = 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, 'png', 'splash-icon.png')).toString('base64');
  const lockup = fs.readFileSync(path.join(pkg, 'logo', 'lockup.svg'), 'utf8');
  const tex = (n) => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(pkg, 'textures', `${n}.svg`)).toString('base64');

  const swatches = (p, keys) => keys.map((key) => {
    const v = p[key];
    return `<div class="sw"><i style="background:${v}"></i><b>${key}</b><code>${v}</code></div>`;
  }).join('');
  const ui = ['background', 'surface', 'surfaceAlt', 'surfaceSunken', 'border', 'borderStrong', 'text', 'textMuted', 'textSubtle', 'primary', 'primarySoft', 'accent', 'accentSoft', 'highlight', 'highlightSoft', 'success', 'warning', 'danger', 'info', 'illustrationPlate'];
  const contrastRows = (scheme) => T.contrastReport().filter((r) => r.scheme === scheme && ['background', 'surface'].includes(r.bg) && ['text', 'textMuted', 'textSubtle', 'primary', 'accent', 'danger'].includes(r.fg))
    .map((r) => { const p = T.palette[scheme]; return `<div class="cr" style="background:${p[r.bg]};color:${p[r.fg]}"><span>${r.fg} on ${r.bg}</span><b>${r.ratio.toFixed(2)} : 1</b></div>`; }).join('');

  const iconCell = (n) => `<div class="ic">${iconSvg(n, { size: 40, accent: k.mustard })}<div class="row">${iconSvg(n, { size: 24, accent: null })}${iconSvg(n, { size: 20, accent: null })}${iconSvg(n, { size: 16, accent: null })}</div><small>${n}</small></div>`;
  const iconGroups = Object.entries(ICON_GROUPS).map(([gname, list]) => `<h4>${gname}</h4><div class="icons">${list.map(iconCell).join('')}</div>`).join('');
  const tabbar = (p, accent) => `<div class="tabbar" style="background:${p.surface};border-color:${p.border}">${['learn', 'practice', 'explore', 'tutor', 'profile'].map((n, i) =>
    `<div style="color:${i === 0 ? p.primary : p.textSubtle}">${iconSvg(n, { size: 26, color: i === 0 ? p.primary : p.textSubtle, accent: i === 0 ? accent : null })}<span>${['Learn', 'Practice', 'Explore', 'Tutor', 'Me'][i]}</span></div>`).join('')}</div>`;

  // do / don't examples drawn from the real rig
  resetIds('dd1'); const good = svgDoc(300, 300, tomo({}), { vb: '0 40 600 560' });
  resetIds('dd2'); const blackLine = good.replaceAll(k.ink, '#000000').replaceAll(k.choc, '#222222');
  resetIds('dd3'); const recolor = svgDoc(300, 300, tomo({}).replaceAll(k.rust, '#8E4FD0').replaceAll(k.teal, '#E040A0'), { vb: '0 40 600 560' });
  const heroSvg = sceneSvg(by['tomo-hero']);
  const fire = `<svg viewBox="0 0 24 24" width="64" height="64" fill="none"><path d="M12 21c3.6 0 6-2.4 6-5.8 0-3.6-2.6-5.6-3.8-8.7-.3-.7-1.2-.8-1.6-.2-.6 1-1 2.1-1.1 3.4-1-1-1.6-2-1.9-2.9-.2-.6-1-.8-1.4-.2C6.9 8.6 6 10.8 6 15.2 6 18.6 8.4 21 12 21z" fill="#FF5A1F"/></svg><svg viewBox="0 0 24 24" width="64" height="64"><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z" fill="#8B5CF6"/></svg>`;

  const ts = T.typeScale;
  const typeRows = Object.entries(ts).map(([name, t]) => {
    const f = T.fonts[t.font];
    return `<div class="tr"><code>${name}<br><small>${t.size}/${t.line} · ${f.family}</small></code><div style="font-family:${f.css};font-weight:${f.weight || 400};font-size:${t.size}px;line-height:${t.line}px;letter-spacing:${t.tracking}px;${t.uppercase ? 'text-transform:uppercase;' : ''}">${name === 'target' ? 'Ağaç, čaša, Grüß dich, ¡Hola!' : name === 'hand' ? 'Liebe Grüße aus Mostar, Tomo' : name === 'overline' ? 'Today’s postcard' : name === 'display' || name === 'title' ? 'Post for you, Lena' : 'A little every day, at your own pace.'}</div></div>`;
  }).join('');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gentlingo brand guide</title>
<style>${fontCss}
:root{--paper:${L.background};--ink:${L.text};--muted:${L.textMuted};--teal:${L.primary};--rust:${k.rust};--mustard:${k.mustard};--surface:${L.surface};--alt:${L.surfaceAlt};--border:${L.border}}
*{box-sizing:border-box}body{margin:0;background:var(--paper) url(${tex('paper-fibers')});color:var(--ink);font:16px/1.55 Figtree,system-ui,sans-serif}
.wrap{max-width:1360px;margin:0 auto;padding:56px 40px 80px}
h1,h2,h3{font-family:"Young Serif",Georgia,serif;font-weight:400;margin:0}
h1{font-size:76px;line-height:1;letter-spacing:-1px}h2{font-size:40px;margin:72px 0 8px}h3{font-size:24px;margin:28px 0 10px}h4{font:800 12px Figtree;letter-spacing:1.4px;text-transform:uppercase;color:var(--muted);margin:22px 0 10px}
.lede{font-size:20px;max-width:760px;color:var(--muted)}.over{font:800 13px Figtree;letter-spacing:2px;text-transform:uppercase;color:${L.accent}}
.hand{font-family:Caveat,cursive;font-weight:600;font-size:30px;color:${L.accent}}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center;margin-top:28px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:24px;box-shadow:${T.shadows.mid.css}}
.airmail{height:14px;background:url(${tex('airmail-border')}) repeat-x;background-size:56px 14px;border-radius:24px 24px 0 0}
.grid{display:grid;gap:18px}.g4{grid-template-columns:repeat(4,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g5{grid-template-columns:repeat(5,1fr)}.g2{grid-template-columns:repeat(2,1fr)}
figure.art{margin:0;background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:14px;box-shadow:${T.shadows.paper.css}}
figure.art svg{width:100%;height:auto;display:block}figcaption{font-size:13px;color:var(--muted);margin-top:6px}figcaption b{display:block;color:var(--ink);font-size:14px}
.sw{display:grid;grid-template-columns:44px 1fr;column-gap:10px;align-items:center;font-size:13px}.sw i{grid-row:span 2;width:44px;height:44px;border-radius:12px;border:1px solid rgba(58,33,29,.15)}.sw code{color:var(--muted);font-size:12px}
.pal{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;padding:22px;border-radius:24px}
.cr{display:flex;justify-content:space-between;padding:10px 14px;border-radius:12px;font-size:15px}.cr b{font-weight:800}
.tr{display:grid;grid-template-columns:230px 1fr;gap:20px;align-items:baseline;padding:12px 0;border-bottom:1px dashed var(--border)}.tr code{font-size:13px}.tr small{color:var(--muted)}
.icons{display:grid;grid-template-columns:repeat(10,1fr);gap:10px}.ic{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:10px 6px 8px;text-align:center}.ic .row{display:flex;gap:6px;justify-content:center;align-items:center;margin-top:6px}.ic small{display:block;font-size:11px;color:var(--muted);margin-top:4px}
.tabbar{display:flex;justify-content:space-around;border:1px solid;border-radius:22px;padding:10px 6px 8px;width:420px}.tabbar div{display:flex;flex-direction:column;align-items:center;font:600 11px Figtree;gap:2px}
.frame{background:var(--surface);border-radius:16px;padding:8px;text-align:center}.frame svg{width:100%;height:auto}
.do,.dont{border-radius:20px;padding:16px;text-align:center;font-size:14px}.do{background:#E2EED6}.dont{background:#F9DED8}.do svg,.dont svg{width:100%;max-width:220px;height:auto}.do b,.dont b{display:block;font:800 12px Figtree;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:6px}
.darkdemo{background:${D.background};border-radius:24px;padding:24px;display:grid;grid-template-columns:1fr 1fr;gap:20px;color:${D.text}}.plate{background:${D.illustrationPlate};border-radius:50%;aspect-ratio:1}
.chip{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--alt);font-size:12px;margin:2px}
table{border-collapse:collapse;width:100%;font-size:14px}td,th{padding:8px 10px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
.lock svg,.card>div>svg{width:100%;height:auto;display:block}.sw code{color:inherit;opacity:.7}.glyphs svg{width:64px!important;height:64px}.darkdemo{max-width:880px}.do,.dont{align-self:start}
.sizes{display:flex;gap:22px;align-items:flex-end}.sizes img{display:block;margin-bottom:6px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
</style></head><body><div class="wrap">

<div class="over">Gentlingo · Brand system v1</div>
<div class="hero"><div><h1>Every word is a letter from somewhere.</h1>
<p class="lede">Meet <b>Tomo</b>, a red panda letter carrier. He brings you postcards written in other languages, a few at a time. Lessons are postcards, finished units are stamps in your passport, the review queue is his mailbag. Warm, calm, a little clumsy, never in a hurry.</p>
<p class="hand">“Read it with me again? I have time.”</p>
<div class="lock" style="width:420px">${lockup}</div></div>
<div class="card" style="overflow:hidden"><div class="airmail"></div><div style="padding:10px 40px 24px">${idle}</div></div></div>

<h2>Illustration style</h2>
<p class="lede">Note: Young Serif draws “1” like a small capital I. Set level codes and numbers in Figtree (the badges already do).</p><p class="lede">Warm cocoa outline (<code>${k.ink}</code>, never black) with one line weight, flat fills, one clipped shadow and one highlight per shape, rosy cheeks. Simple silhouettes, no gradients except the lantern glow. Every text in an illustration is converted to outlines.</p>
<h3>Tomo library</h3><div class="grid g4">${fig(chars)}</div>
<h3>Onboarding</h3><div class="grid g2">${fig(ob)}</div>
<h3>Loading: walk cycle</h3><div class="grid g5">${walk}<div class="frame">${walkAnim}<small>animated SVG (web)</small></div></div>
<p>For the app, cycle the four PNG frames at 180 ms each, or animate the layered rig (<code>animation/tomo-parts.svg</code> + pivots in <code>tomo-parts.json</code>) with Reanimated: tail ±6° around its base, upper body bob 6 pt, satchel ±4°.</p>
<h3>Level stamps <span style="font-family:Figtree;font-weight:800">A1–C1</span></h3><div class="grid g5">${fig(badges)}</div>
<h3>Spot illustrations</h3><div class="grid g5">${fig(spots)}</div>

<h2>Icons</h2>
<p class="lede">${ICON_NAMES.length} icons on a 24 px grid, 2 px cocoa line with round ends and softly hand-made curves. The optional accent fill prints slightly off-register, like a two-colour letterpress postcard. Use the accent only for active and highlighted states.</p>
<div style="display:flex;gap:24px;margin:16px 0">${tabbar(L, k.mustard)}${tabbar(D, D.highlight)}</div>
${iconGroups}

<h2>Colour</h2>
<h3>Brand</h3><div class="pal" style="background:var(--surface)">${swatches(T.brand, Object.keys(T.brand))}</div>
<h3>Light UI</h3><div class="pal" style="background:${L.background};border:1px solid ${L.border}">${swatches(L, ui)}</div>
<h3>Dark UI: “lamp-lit study”</h3><div class="pal" style="background:${D.background};color:${D.text}">${swatches(D, ui)}</div>
<h3>Contrast (WCAG AA, all ${T.contrastReport().length} pairs pass)</h3><div class="grid g2"><div class="grid" style="gap:6px">${contrastRows('light')}</div><div class="grid" style="gap:6px">${contrastRows('dark')}</div></div>
<p>Mustard and rust are fill colours. For text use <code>accent</code> (${L.accent} light / ${D.accent} dark). Text on mustard is always ink.</p>
<h3>Dark mode illustrations</h3>
<div class="darkdemo"><div><div class="plate" style="padding:6%">${heroSvg}</div><p><b>Do:</b> place Tomo on the <code>illustrationPlate</code> disc or card, like a pool of lamplight.</p></div><div><div style="aspect-ratio:1;padding:6%">${heroSvg}</div><p><b>Avoid:</b> Tomo straight on the dark background: the chocolate body disappears.</p></div></div>

<h2>Typography</h2>
<div class="grid g3"><div class="card" style="padding:24px"><div style="font:400 64px 'Young Serif'">Aa Ğğ</div><b>Young Serif</b> · display<br><small>@expo-google-fonts/young-serif · one weight (400). Never apply fontWeight.</small></div>
<div class="card" style="padding:24px"><div style="font:600 64px Figtree">Aa Čč</div><b>Figtree</b> · body &amp; UI<br><small>@expo-google-fonts/figtree · 400 / 500 / 600 / 800</small></div>
<div class="card" style="padding:24px"><div style="font:600 64px Caveat">Aa Đđ</div><b>Caveat</b> · handwriting accent<br><small>@expo-google-fonts/caveat · 600 · postcard notes only, 20 pt and up</small></div></div>
<p style="font:400 30px 'Young Serif';margin:24px 0 4px">ğ ş ı İ ç · č ć ž đ š · ß ä ö ü · ñ ¿ ¡ · é è œ à</p>
<p style="font:400 22px Figtree;margin:0">Merhaba! Dobar dan! Grüß dich! ¡Hola! Bonjour! Hello! — ğ ş ı İ č ć ž đ ß ñ é œ</p>
<h3>Scale</h3>${typeRows}

<h2>Space, shape, depth, motion</h2>
<div class="grid g4">
<div class="card" style="padding:20px"><h4>spacing (pt)</h4>${Object.entries(T.spacing).map(([n, v]) => `<div style="display:flex;align-items:center;gap:10px;font-size:13px"><span style="display:inline-block;width:${v}px;height:12px;background:var(--teal);border-radius:3px"></span>${n} ${v}</div>`).join('')}</div>
<div class="card" style="padding:20px"><h4>radius</h4>${Object.entries(T.radius).filter(([n]) => n !== 'pill').map(([n, v]) => `<div style="display:inline-flex;flex-direction:column;align-items:center;margin:4px;font-size:11px"><span style="width:44px;height:44px;border:2px solid var(--ink);border-radius:${v}px;background:var(--alt)"></span>${n} ${v}</div>`).join('')}</div>
<div class="card" style="padding:20px"><h4>shadows</h4>${Object.entries(T.shadows).map(([n, s]) => `<div style="background:var(--surface);border-radius:14px;padding:10px;margin:12px 0;box-shadow:${s.css};font-size:13px">${n}</div>`).join('')}</div>
<div class="card" style="padding:20px"><h4>motion</h4><div style="font-size:13px">${Object.entries(T.motion.duration).map(([n, v]) => `<span class="chip">${n} ${v}ms</span>`).join('')}<br>${Object.entries(T.motion.easing).map(([n, v]) => `<span class="chip">${n} (${v.join(', ')})</span>`).join('')}<ul style="padding-left:18px">${T.motion.rules.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
</div>
<h3>Textures (optional, use at low contrast)</h3>
<div class="grid g5">${['paper-grain', 'paper-fibers', 'airmail-border', 'postal-dots', 'postmark-waves'].map((n) => `<div><div style="height:120px;border-radius:16px;border:1px solid var(--border);background:${L.surface} url(${tex(n)}) repeat;background-size:${n === 'airmail-border' ? '56px 14px' : 'auto'};background-repeat:${n === 'airmail-border' ? 'repeat-x' : 'repeat'};background-position:center"></div><small>${n}</small></div>`).join('')}</div>

<h2>App icon &amp; store</h2>
<div class="grid" style="grid-template-columns:1fr 2fr;align-items:center"><img src="${iconPng}" style="width:100%;border-radius:22%;box-shadow:${T.shadows.high.css}"/>
<div><div class="sizes">${[180, 120, 60, 40, 29].map((s) => `<div style="font-size:12px;text-align:center"><img src="${iconPng}" style="width:${s}px;height:${s}px;border-radius:${s * 0.2237}px"/>${s}</div>`).join('')}</div>
<div class="grid g3" style="margin-top:24px"><div><img src="${fg}" style="width:100%;background:#1F5660;border-radius:50%"/><small>Android adaptive foreground (masked)</small></div><div><img src="${mono}" style="width:100%;background:#DDE6E4;border-radius:50%"/><small>Monochrome / themed icon</small></div><div><img src="${splash}" style="width:100%"/><small>Splash icon (light &amp; dark)</small></div></div></div></div>
<h3>Play feature graphic (1024×500, no text)</h3><img src="${feature}" style="width:100%;border-radius:20px"/>

<h2>Do &amp; don’t</h2>
<div class="grid g4">
<div class="do"><b>Do</b>${good}<p>Cocoa outline, exact palette, satchel and neckerchief always on.</p></div>
<div class="dont"><b>Don’t</b>${blackLine}<p>No black outlines or flat grey shading.</p></div>
<div class="dont"><b>Don’t</b>${recolor}<p>Never recolour Tomo or stretch him.</p></div>
<div class="dont"><b>Don’t</b><div class="glyphs" style="padding:60px 0;display:flex;gap:20px;justify-content:center">${fire}</div><p>No flames, sparkles or generic AI glyphs. Consistency is a lantern or a stamp row.</p></div>
</div>
<table style="margin-top:28px"><tr><th>Do</th><th>Don’t</th></tr>
<tr><td>Speak like Tomo: warm, short, encouraging (“Post for you!”, “Five minutes is plenty”).</td><td>Guilt or pressure (“You lost your streak!”, red countdowns).</td></tr>
<tr><td>Use the postcard/stamp metaphors consistently: lesson = postcard, unit = stamp, review = mailbag.</td><td>Mix in trophies, fire, leagues or robot imagery.</td></tr>
<tr><td>Give illustrations room: at least 16 pt clear space; one illustration per screen.</td><td>Crop Tomo’s face, overlap him with UI text, or put two moods on one screen.</td></tr>
<tr><td>All levels and languages are open: badges are stamps you collect, never locks.</td><td>Padlocks or greyed-out levels.</td></tr></table>
<p style="margin-top:48px;color:var(--muted);font-size:13px">Generated by packages/brand/src/build.mjs. Fonts: Young Serif, Figtree, Caveat (SIL Open Font License).</p>
</div></body></html>`;
}
