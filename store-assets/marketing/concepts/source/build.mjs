import fs from 'node:fs';
import path from 'node:path';
import { renderSvg, renderHtml, svgDoc, dataUri, root, S, P, E } from './lib.mjs';
import * as M from './mila.mjs';
import * as T from './tomo.mjs';
import * as D from './demi.mjs';
const OUT = path.join(root, 'store-assets', 'marketing', 'concepts');
const only = process.argv[2];

// floating letters (thinking) and paper streamers (celebrating) shared by all concepts
const glyphs = (font, ink, cols, items) => items.map(([x, y, g, r, c], i) => `<g transform="translate(${x} ${y}) rotate(${r})">` +
  `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${cols[c % cols.length]}" stroke="${ink}" stroke-width="5"/>` +
  `<text x="0" y="11" text-anchor="middle" font-family="${font}" font-weight="700" font-size="32" fill="#FFF8EE">${g}</text></g>`).join('');
const dots = (ink, items) => items.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ink}" stroke-width="4"/>`).join('');
const streamers = (cols, items) => items.map(([x, y, r, c], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C10 -12 22 -2 30 -14 C38 -26 50 -16 58 -28" fill="none" stroke="${cols[c % cols.length]}" stroke-width="9" stroke-linecap="round"/></g>`).join('');
const zz = (font, ink, x, y) => `<text x="${x}" y="${y}" font-family="${font}" font-weight="700" font-size="70" fill="${ink}" opacity=".85">z</text><text x="${x + 38}" y="${y - 40}" font-family="${font}" font-weight="700" font-size="50" fill="${ink}" opacity=".65">z</text><text x="${x + 66}" y="${y - 72}" font-family="${font}" font-weight="700" font-size="34" fill="${ink}" opacity=".5">z</text>`;

const concepts = [
  {
    slug: 'mila-tortoise', mod: M, name: 'Mila', species: 'the patchwork tortoise', letter: 'A',
    tagline: 'Slow is a speed too.',
    display: 'Fraunces', body: 'Nunito', displayWeight: 600,
    bg: '#FBF1E3', paper: '#FFF8EE', ink: '#4A2C2A', accent: '#D9714A', accent2: '#7E4E68', soft: '#F6DCC0',
    swatches: [['Terracotta', '#D9714A'], ['Honey', '#E7A845'], ['Sage', '#A7B98E'], ['Plum', '#7E4E68'], ['Scarf red', '#C9463A'], ['Rose', '#E8A397'], ['Oat', '#FBF1E3'], ['Cocoa ink', '#4A2C2A']],
    box: [600, 520], heroVB: '40 60 540 540',
    poses: [
      ['cheer', 'Lesson complete', () => M.body({ pose: 'cheer', eyes: 'happy', mouth: 'open' }) + streamers(['#E7A845', '#D9714A', '#7E4E68'], [[40, 170, -20, 0], [250, 150, 10, 1], [300, 70, -30, 2], [20, 60, 30, 1]])],
      ['think', 'Thinking it over', () => M.body({ pose: 'stand', eyes: 'up', mouth: 'flat', tilt: -6 }) + dots(M.pal.ink, [[240, 150, 6], [262, 122, 9]]) + glyphs('Fraunces', M.pal.ink, ['#7E4E68', '#D9714A', '#E7A845'], [[300, 70, 'ğ', -8, 0], [370, 40, 'ß', 6, 1], [440, 76, 'ñ', -4, 2]])],
      ['wave', 'Hello / onboarding', () => M.body({ pose: 'wave', eyes: 'open', mouth: 'open' })],
      ['sleep', 'Rest day, no pressure', () => M.body({ pose: 'stand', eyes: 'closed', mouth: 'sleep', tilt: 8 }) + zz('Fraunces', M.pal.ink, 250, 170)],
    ],
    pitch: 'Mila is a small tortoise who carries her home on her back: a hand-quilted shell where every patch is stitched with a letter from another language (A, ß, ğ, ñ, č, é). She never rushes and never scolds. She just keeps going, a little every day, and she always arrives. Her knitted scarf and small travel satchel say she is on a journey, not in a race.',
    story: 'Gentlingo is about steady, low-pressure progress. A tortoise turns slowness into something to be proud of, and that is the opposite of streak anxiety. The quilt shell makes a strong visual hook: each language you learn adds a patch.',
    risks: 'A tortoise can read as slow or boring to younger users, so it needs warm, lively animation. Plenty of "cute turtle" stock art exists, so the patchwork shell and scarf must stay part of the brand. The shell letters only show at large sizes; at 29 px the icon reads as a green face with a red scarf.',
    ui: { greet: 'Good evening, Lena', course: 'Turkish · B1', lesson: 'Pazarda — At the market', sub: 'Lesson 4 of 12 · about 6 min', cta: 'Continue gently', streak: '4 calm days in a row' },
  },
  {
    slug: 'tomo-red-panda', mod: T, name: 'Tomo', species: 'the red panda letter carrier', letter: 'B',
    tagline: 'Every word is a letter from somewhere.',
    display: 'Young Serif', body: 'Figtree', displayWeight: 400,
    bg: '#FFF1DF', paper: '#FFF8EC', card: '#1F5660', ink: '#3A211D', accent: '#C8552E', accent2: '#1F5660', soft: '#F6D9BC',
    swatches: [['Ember rust', '#C8552E'], ['Deep teal', '#1F5660'], ['Mustard', '#E8B04B'], ['Stamp red', '#D24B3E'], ['Toasted tan', '#E9A46C'], ['Chocolate', '#4E2B25'], ['Letter paper', '#FFF8EC'], ['Ink', '#3A211D']],
    box: [600, 600], heroVB: '20 40 580 560',
    poses: [
      ['cheer', 'Lesson complete', () => T.body({ pose: 'cheer', eyes: 'happy', mouth: 'open' }) + streamers(['#E8B04B', '#D24B3E', '#2D7079'], [[70, 120, -20, 0], [450, 150, 20, 1], [480, 70, -10, 2], [60, 40, 25, 1]])],
      ['think', 'Thinking it over', () => T.body({ pose: 'think', eyes: 'up', mouth: 'flat' }) + dots(T.pal.ink, [[430, 150, 6], [452, 124, 9]]) + glyphs('Young Serif', T.pal.ink, ['#1F5660', '#C8552E', '#E8B04B'], [[470, 76, 'č', 8, 0], [540, 120, 'é', -6, 1], [530, 40, 'ş', 4, 2]])],
      ['wave', 'Hello / onboarding', () => T.body({ pose: 'wave', eyes: 'happy', mouth: 'open' })],
      ['read', 'Reading together', () => T.body({ pose: 'read', eyes: 'down', mouth: 'smile' })],
    ],
    pitch: 'Tomo is a red panda who works as a letter carrier between cities. His teal satchel is always full of postcards written in other languages, and he loves delivering them almost as much as reading them. He is curious, cheerful and a little clumsy, and he is happy to read the same sentence with you as often as you need.',
    story: 'Learning a language is like getting letters from a place you want to visit. The postcard and stamp motif gives Gentlingo built-in visual language: lessons as postcards, finished units as stamps in a passport, the review queue as the mailbag. The diaspora angle is strong too: letters home.',
    risks: 'Red pandas are popular (Firefox-style foxes, the film "Turning Red", Kung Fu Panda\'s Shifu), so the teal satchel and mustard neckerchief have to carry the identity. Rust on teal is a well-known complementary pairing; keep the palette exact so it does not look generic. The muzzle face is the most detailed of the three to animate.',
    ui: { greet: 'Hi Lena, post for you', course: 'German · A2', lesson: 'Im Café — At the café', sub: 'Postcard 3 of 10 · about 5 min', cta: 'Open postcard', streak: '12 stamps collected' },
  },
  {
    slug: 'demi-teapot', mod: D, name: 'Demi', species: 'the little teapot', letter: 'C',
    tagline: 'Pour a cup. Learn a little.',
    display: 'Fredoka', body: 'Lexend', displayWeight: 600,
    bg: '#FFF4E4', paper: '#FFFAF1', ink: '#3B2230', accent: '#8C3F63', accent2: '#F2B544', soft: '#F9DDB0',
    swatches: [['Saffron', '#F2B544'], ['Plum glaze', '#8C3F63'], ['Deep plum', '#6A2C4A'], ['Coral tulip', '#EE7B5B'], ['Tile teal', '#3E7C7A'], ['Porcelain', '#FCEBD5'], ['Milk foam', '#FFFAF1'], ['Aubergine ink', '#3B2230']],
    box: [600, 600], heroVB: '30 0 560 580',
    poses: [
      ['cheer', 'Lesson complete', () => D.body({ pose: 'cheer', eyes: 'happy', mouth: 'open', steam: false }) + streamers(['#EE7B5B', '#8C3F63', '#3E7C7A'], [[90, 150, -20, 0], [430, 120, 20, 1], [200, 40, -10, 2], [380, 40, 25, 0]])],
      ['think', 'Thinking it over', () => D.body({ pose: 'think', eyes: 'up', mouth: 'flat', steam: false }) + dots(D.pal.ink, [[340, 104, 6], [366, 84, 9]]) + glyphs('Fredoka', D.pal.ink, ['#8C3F63', '#3E7C7A', '#EE7B5B'], [[410, 70, 'ü', 8, 0], [482, 102, 'ñ', -6, 1], [480, 34, 'ć', 4, 2]])],
      ['wave', 'Hello / onboarding', () => D.body({ pose: 'wave', eyes: 'happy', mouth: 'open' })],
      ['read', 'Reading together', () => D.body({ pose: 'read', eyes: 'down', mouth: 'smile' })],
    ],
    pitch: 'Demi is a small, round porcelain teapot with a plum lid like a beret and a folk-painted belly of tulips. Demi always has something warm brewing and believes every language is best learned slowly, with someone kind across the table. When you finish a lesson the lid hops with joy; when you are thinking, the steam turns into letters.',
    story: 'Tea and coffee are the shared ritual of every Gentlingo culture: Turkish çay, Bosnian kahva, the German Kaffeeklatsch, the British cuppa, French and Spanish café culture. A teapot says "sit down, relax, five minutes" better than any animal. The tulip band is a motif shared by Anatolian, Balkan, Dutch and German folk art.',
    risks: 'Disney\'s Mrs. Potts is a famous teapot character; Demi avoids her through the plum and saffron palette, the beret lid, the tulip band, the feet and the young, playful personality, and should never be drawn white with blue and gold. An object character is less "cuddly" than an animal, so it relies on face and steam animation. The steam must never be drawn as sparkles.',
    ui: { greet: 'Tea\'s ready, Lena', course: 'Bosnian · A1', lesson: 'Kafa i čaj — Coffee and tea', sub: 'Cup 2 of 8 · about 5 min', cta: 'Pour the next cup', streak: '7 cups this week' },
  },
];

const ICON_SIZES = [180, 120, 60, 40, 29];
function svgOf(c, inner, vb) { return svgDoc(600, 600, inner, vb); }
function poseSvg(c, inner) { const [w, h] = c.box; return svgDoc(600, 600, `<g transform="translate(${(600 - w) / 2} ${(600 - h) / 2 + (h < 600 ? 20 : 0)})">${inner}</g>`); }

for (const c of concepts) {
  if (only && !c.slug.startsWith(only)) continue;
  const dir = path.join(OUT, c.slug); const svgDir = path.join(dir, 'svg'); const pngDir = path.join(dir, 'png');
  fs.mkdirSync(svgDir, { recursive: true }); fs.mkdirSync(pngDir, { recursive: true });
  const w = (f, s) => fs.writeFileSync(path.join(svgDir, f), s);
  // 1. icon
  const icon = svgDoc(1024, 1024, c.mod.icon());
  w('icon.svg', icon); renderSvg(icon, 1024, 1024, path.join(pngDir, 'icon-1024.png'));
  for (const s of ICON_SIZES) renderSvg(icon, s, s, path.join(pngDir, `icon-${s}.png`));
  // 2. hero
  const hero = svgDoc(1200, 1200, c.mod.body({}), c.heroVB);
  w('hero.svg', hero); renderSvg(hero, 1200, 1200, path.join(pngDir, 'hero.png'));
  // 3. poses
  for (const [key, , fn] of c.poses) { const s = poseSvg(c, fn()); w(`pose-${key}.svg`, s); renderSvg(s, 800, 800, path.join(pngDir, `pose-${key}.png`)); }
  // 4. moodboard (palette, type, UI fragment)
  const moodHtml = moodboard(c, pngDir);
  renderHtml(moodHtml, 2400, 1100, path.join(dir, 'moodboard.png'), { bg: c.bg });
  // 5. icon preview on light + dark home screens
  renderHtml(iconPreview(c, pngDir), 2400, 760, path.join(dir, 'icon-preview.png'), { bg: c.bg });
  // overview board
  renderHtml(board(c, dir, pngDir), 2400, 4420, path.join(dir, 'board.png'), { bg: c.bg });
  console.log('built', c.slug);
}
if (!only) {
  const cards = concepts.map((c) => `<div class="cc"><img class="ic" src="${dataUri(path.join(OUT, c.slug, 'png', 'icon-1024.png'))}"/>
    <div class="row">${[120, 60, 40].map((s) => `<img style="width:${s}px;height:${s}px;border-radius:${s * 0.2237}px" src="${dataUri(path.join(OUT, c.slug, 'png', `icon-${s === 40 ? 40 : s}.png`))}"/>`).join('')}</div>
    <div class="nm" style="font-family:'${c.display}';color:${c.ink}">${c.letter} · ${c.name}</div><div class="sp" style="font-family:'${c.body}'">${c.species}</div></div>`).join('');
  renderHtml(`<div class="wrap"><div class="h">Gentlingo — mascot and app icon concepts</div><div class="grid">${cards}</div></div>`, 2400, 1250, path.join(OUT, 'comparison.png'), {
    bg: '#F7EFE4', css: `.wrap{padding:70px 80px;font-family:Nunito}.h{font-family:Fraunces;font-size:64px;color:#3A2622;margin-bottom:50px;font-weight:600}.grid{display:flex;gap:60px}.cc{flex:1;background:#FFFaF3;border-radius:40px;padding:40px;box-shadow:0 10px 40px rgba(80,40,20,.08);text-align:center}.ic{width:600px;height:600px;border-radius:134px;box-shadow:0 18px 40px rgba(60,30,20,.18)}.row{display:flex;gap:36px;justify-content:center;align-items:flex-end;margin:40px 0 24px}.row img{box-shadow:0 4px 10px rgba(60,30,20,.18)}.nm{font-size:52px}.sp{font-size:30px;color:#7a625a;margin-top:6px}` });
  console.log('built comparison');
}

function moodboard(c, pngDir) {
  const sw = c.swatches.map(([n, h]) => `<div class="sw"><div class="chip" style="background:${h}"></div><div class="sn">${n}</div><div class="sh">${h}</div></div>`).join('');
  const waveImg = dataUri(path.join(pngDir, 'pose-wave.png'));
  const u = c.ui;
  return `<style>
  .mb{display:flex;gap:60px;padding:60px 80px;font-family:'${c.body}';color:${c.ink}}
  .col{flex:1}.t{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:44px;margin:0 0 26px}
  .pal{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}.chip{height:130px;border-radius:28px;box-shadow:inset 0 0 0 3px rgba(0,0,0,.06)}
  .sn{font-weight:600;font-size:24px;margin-top:10px}.sh{font-size:22px;opacity:.7;font-family:monospace}
  .type{margin-top:48px;background:${c.paper};border-radius:32px;padding:36px 40px}
  .d1{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:84px;line-height:1}.d2{font-size:26px;opacity:.75;margin:10px 0 24px}
  .b1{font-size:30px;line-height:1.45}.lab{font-size:20px;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin-top:22px}
  .phone{width:620px;margin:0 auto;background:${c.bg};border-radius:56px;padding:40px 34px;box-shadow:0 30px 80px rgba(60,30,20,.18), inset 0 0 0 10px ${c.paper}}
  .g{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:44px}.cs{font-size:24px;opacity:.7;margin:4px 0 24px}
  .card{position:relative;background:${c.card || c.accent};color:#FFF8EE;border-radius:40px;padding:34px 34px 34px;overflow:hidden;min-height:330px}
  .card .k{font-size:22px;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.card .l{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:42px;line-height:1.1;margin:12px 0 10px;max-width:330px}
  .card .s{font-size:22px;opacity:.9}.bar{height:16px;border-radius:9px;background:rgba(255,255,255,.28);margin:24px 0;max-width:300px}.bar i{display:block;height:100%;width:34%;border-radius:9px;background:#FFF8EE}
  .btn{display:inline-block;background:#FFF8EE;color:${c.ink};font-weight:700;font-size:26px;padding:18px 30px;border-radius:999px}
  .card img{position:absolute;right:-50px;bottom:-56px;width:340px}
  .mini{display:flex;gap:20px;margin-top:24px}.m{flex:1;background:${c.paper};border-radius:30px;padding:24px 26px;font-size:22px}.m b{display:block;font-family:'${c.display}';font-weight:${c.displayWeight};font-size:32px;color:${c.accent2 === '#F2B544' ? c.accent : c.accent2}}
  </style><div class="mb"><div class="col"><div class="t">Palette</div><div class="pal">${sw}</div>
  <div class="type"><div class="d1">${c.name} · Ağaç · Čaša</div><div class="d2">${c.display} — display, headlines, the mascot's voice</div>
  <div class="b1">Merhaba! Dobar dan! Grüß dich! ¡Hola! Bonjour! Hello! — a little every day, at your own pace. Ş ğ ı İ č ć š ž đ ß ä ö ü ñ é ç œ</div><div class="lab">${c.body} — body, UI, lessons · both free on Google Fonts, available via @expo-google-fonts</div></div></div>
  <div class="col" style="flex:.9"><div class="t" style="text-align:center">App screen sample</div><div class="phone"><div class="g">${u.greet}</div><div class="cs">${u.course}</div>
  <div class="card"><div class="k">Today's lesson</div><div class="l">${u.lesson}</div><div class="s">${u.sub}</div><div class="bar"><i></i></div><div class="btn">${u.cta}</div><img src="${waveImg}"/></div>
  <div class="mini"><div class="m"><b>${u.streak.split(' ')[0]}</b>${u.streak.split(' ').slice(1).join(' ')}</div><div class="m"><b>38</b>words you know</div></div></div></div></div>`;
}
function iconPreview(c, pngDir) {
  const row = (dark) => `<div class="hs ${dark ? 'dk' : 'lt'}"><div class="lbl">${dark ? 'Dark home screen' : 'Light home screen'}</div><div class="icons">${ICON_SIZES.map((s) =>
    `<div class="it"><img style="width:${s}px;height:${s}px;border-radius:${(s * 0.2237).toFixed(1)}px" src="${dataUri(path.join(pngDir, `icon-${s}.png`))}"/><span>${s}px</span></div>`).join('')}</div></div>`;
  return `<style>.wr{display:flex;gap:50px;padding:50px 80px;font-family:'${c.body}'}.hs{flex:1;border-radius:44px;padding:40px 50px;height:560px;box-sizing:border-box}
  .lt{background:linear-gradient(160deg,#F3E9DC,#E3D6C8)}.dk{background:linear-gradient(160deg,#2A2530,#15131A);color:#eee}
  .lbl{font-size:26px;opacity:.7;margin-bottom:40px}.icons{display:flex;gap:46px;align-items:flex-end;height:340px}.it{display:flex;flex-direction:column;align-items:center;gap:16px;font-size:20px;opacity:.95}
  .it img{box-shadow:0 6px 16px rgba(0,0,0,.25)}</style><div class="wr">${row(false)}${row(true)}</div>`;
}
function board(c, dir, pngDir) {
  const img = (f) => dataUri(path.join(pngDir, f));
  const poses = c.poses.map(([key, cap]) => `<div class="pc"><img src="${img(`pose-${key}.png`)}"/><div class="cap">${cap}</div></div>`).join('');
  return `<style>.b{padding:80px 90px 0;font-family:'${c.body}';color:${c.ink}}
  .top{display:flex;justify-content:space-between;align-items:flex-end}.kick{font-size:26px;letter-spacing:.16em;text-transform:uppercase;opacity:.6}
  .nm{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:150px;line-height:1;margin-top:14px}.nm span{font-size:60px;opacity:.65}
  .tg{font-family:'${c.display}';font-size:44px;color:${c.accent};margin-top:16px}
  .hero{display:flex;gap:60px;margin-top:60px}.hl{flex:1.25;background:${c.soft};border-radius:60px;display:flex;align-items:center;justify-content:center;height:1100px}.hl img{width:1060px}
  .hr{flex:1;display:flex;flex-direction:column;gap:40px}.icon{width:100%;aspect-ratio:1;border-radius:22.37%;box-shadow:0 30px 70px rgba(60,30,20,.22)}
  .txt{font-size:29px;line-height:1.5}.txt b{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:34px;display:block;margin-bottom:8px}
  .h2{font-family:'${c.display}';font-weight:${c.displayWeight};font-size:48px;margin:80px 0 30px}
  .poses{display:flex;gap:36px}.pc{flex:1;background:${c.paper};border-radius:44px;padding:20px 20px 30px;text-align:center}.pc img{width:100%}.cap{font-size:28px;font-weight:600;opacity:.8}
  .full{width:2400px;display:block}</style>
  <div class="b"><div class="top"><div><div class="kick">Gentlingo · mascot concept ${c.letter}</div><div class="nm">${c.name} <span>${c.species}</span></div><div class="tg">${c.tagline}</div></div></div>
  <div class="hero"><div class="hl"><img src="${img('hero.png')}"/></div><div class="hr"><img class="icon" src="${img('icon-1024.png')}"/>
  <div class="txt"><b>Who ${c.name === 'Demi' ? 'Demi' : c.name} is</b>${c.pitch}</div></div></div>
  <div class="h2">Expressions for onboarding, empty states and achievements</div><div class="poses">${poses}</div>
  <div class="h2">Mood board</div></div><img class="full" src="${dataUri(path.join(dir, 'moodboard.png'))}"/>
  <div class="b" style="padding-top:0"><div class="h2" style="margin-top:20px">App icon at real sizes</div></div><img class="full" src="${dataUri(path.join(dir, 'icon-preview.png'))}"/>`;
}
