#!/usr/bin/env node
// Renders the brand SVGs (store-assets/marketing/brand) to the PNG sizes used by Expo and the stores,
// using a locally installed Chromium browser in headless mode (Edge or Chrome). No extra dependencies.
//   node scripts/render-brand.mjs            -> writes store-assets/marketing/brand/png/* and apps/mobile/assets/images/*
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = path.join(root, 'store-assets', 'marketing', 'brand');
const out = path.join(brand, 'png');
const app = path.join(root, 'apps', 'mobile', 'assets', 'images');
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => fs.existsSync(p));
if (!browser) { console.error('No Chromium browser found; set CHROME_PATH.'); process.exit(1); }

const jobs = [
  // [svg, width, height, output files]
  ['icon.svg', 1024, 1024, ['png/icon-1024.png', 'APP:icon.png']],
  ['icon.svg', 512, 512, ['png/play-icon-512.png']],
  ['icon.svg', 48, 48, ['APP:favicon.png']],
  ['adaptive-foreground.svg', 1024, 1024, ['png/adaptive-foreground.png', 'APP:android-icon-foreground.png']],
  ['adaptive-background.svg', 1024, 1024, ['APP:android-icon-background.png']],
  ['adaptive-monochrome.svg', 1024, 1024, ['APP:android-icon-monochrome.png']],
  ['splash-icon.svg', 1024, 1024, ['png/splash-icon.png', 'APP:splash-icon.png']],
  ['feature-graphic.svg', 1024, 500, ['png/feature-graphic-1024x500.png']],
];
fs.mkdirSync(out, { recursive: true });
const tmp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'brand-')));

for (const [svg, w, h, targets] of jobs) {
  const html = path.join(tmp, `${path.basename(svg, '.svg')}-${w}.html`);
  const markup = fs.readFileSync(path.join(brand, svg), 'utf8').replace(/<svg /, `<svg style="display:block;width:${w}px;height:${h}px" `);
  fs.writeFileSync(html, `<!doctype html><html><body style="margin:0;background:transparent">${markup}</body></html>`);
  const shot = path.join(tmp, `${path.basename(svg, '.svg')}-${w}.png`);
  execFileSync(browser, ['--headless=new', `--user-data-dir=${path.join(tmp, 'profile').replace(/\\/g, '/')}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', `--window-size=${w},${h}`, `--screenshot=${shot.replace(/\\/g, "/")}`, `file:///${html.replace(/\\/g, '/')}`], { stdio: 'ignore' });
  for (const t of targets) {
    const dest = t.startsWith('APP:') ? path.join(app, t.slice(4)) : path.join(brand, t);
    fs.copyFileSync(shot, dest);
    console.log(`✓ ${path.relative(root, dest)} (${w}×${h})`);
  }
}
// Android adaptive icon background is a solid color (configured in app.config.ts); keep a matching PNG for tools that need one.
fs.rmSync(tmp, { recursive: true, force: true });
