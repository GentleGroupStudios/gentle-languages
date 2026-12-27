// Renders the Open Graph images (1200×630, one per locale) from brand assets with local Chrome/Edge.
// Output: public/og/og-<locale>.png (committed). Run after changing the hero copy:  npm run og
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.resolve(here, '..');
const pub = path.join(app, 'public');
fs.mkdirSync(path.join(pub, 'og'), { recursive: true });

// load the TypeScript dictionaries
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gentlingo-og-'));
const bundle = path.join(tmp, 'locales.mjs');
await build({ entryPoints: [path.join(app, 'src/i18n/locales.ts')], bundle: true, format: 'esm', platform: 'node', outfile: bundle, logLevel: 'error' });
const { locales, t } = await import(pathToFileURL(bundle).href);

const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome']
  .filter(Boolean).find((p) => fs.existsSync(p));
const u = (p) => pathToFileURL(path.join(pub, p)).href;
const wordmark = fs.readFileSync(path.join(app, 'src/brand/logo/wordmark.svg'), 'utf8');

const html = (d) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Young Serif';src:url('${u('fonts/young-serif.woff2')}')}
@font-face{font-family:Figtree;src:url('${u('fonts/figtree-600.woff2')}');font-weight:600}
@font-face{font-family:Figtree;src:url('${u('fonts/figtree-800.woff2')}');font-weight:800}
@font-face{font-family:Caveat;src:url('${u('fonts/caveat-600.woff2')}');font-weight:600}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#FBF3E6;color:#3A211D;font-family:Figtree;position:relative;font-synthesis:none}
body::before{content:'';position:absolute;inset:0;background:url('${u('tex/paper-grain.svg')}') 0 0/256px;opacity:.5;mix-blend-mode:multiply;z-index:5;pointer-events:none}
.air{position:absolute;left:0;right:0;top:0;height:14px;background:url('${u('tex/airmail-border.svg')}') 0 0/56px 14px repeat-x}
.air.b{top:auto;bottom:0}
.txt{position:absolute;left:72px;top:92px;width:600px}
.wm{height:60px;width:auto;display:block;margin-bottom:46px}
h1{font-family:'Young Serif';font-weight:400;font-size:66px;line-height:1.02;letter-spacing:-.02em}
.eb{margin-top:34px;display:inline-flex;gap:12px;align-items:center;background:#FBE8BE;border-radius:99px;padding:10px 20px 10px 12px;font-weight:600;font-size:22px}
.eb i{width:26px;height:26px;border-radius:50%;border:3px solid #AE4326;box-shadow:inset 0 0 0 4px #FBE8BE,inset 0 0 0 7px #AE4326}
.stage{position:absolute;right:20px;top:40px;width:540px;height:560px}
.disc{position:absolute;left:70px;top:70px;width:440px;height:440px;border-radius:50%;background:#F6E7D2}
.tomo{position:absolute;left:60px;top:76px;width:460px}
.pc{position:absolute;width:170px;filter:drop-shadow(3px 4px 0 rgba(78,43,37,.25))}
.p1{left:0;top:70px;rotate:-12deg}.p2{right:0;top:40px;rotate:9deg;width:150px}.p3{left:-10px;top:360px;rotate:7deg;width:150px}
.badge{position:absolute;left:96px;top:24px;width:96px;rotate:-10deg}
.hand{position:absolute;left:72px;bottom:56px;font-family:Caveat;font-weight:600;font-size:34px;color:#AE4326}
</style></head><body>
<div class="air"></div><div class="air b"></div>
<div class="txt">${wordmark.replace('<svg', '<svg class="wm"')}<h1>${d.hero.title}</h1><p class="eb"><i></i>${d.hero.eyebrow}</p></div>
<p class="hand">${d.hero.note}</p>
<div class="stage"><div class="disc"></div>
<img class="pc p1" src="${u('art/postcard-bridge.svg')}"><img class="pc p2" src="${u('art/postcard-lattice.svg')}"><img class="pc p3" src="${u('art/postcard-tower.svg')}">
<img class="tomo" src="${u('art/tomo-hero.svg')}"><img class="badge" src="${u('art/badge-a1.svg')}"></div>
</body></html>`;

const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const l of locales) {
  const file = path.join(tmp, `og-${l}.html`);
  fs.writeFileSync(file, html(t(l)));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(pub, 'og', `og-${l}.png`) });
  console.log('og', l);
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
