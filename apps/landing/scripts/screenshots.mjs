// Full-page screenshots of the built site with the locally installed Chrome or Edge (playwright-core,
// no browser download). Start the site first:  npm run build && npm run preview
// Then:  npm run shots [-- --base http://localhost:4321]
// Output: preview/<name>.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..', 'preview');
fs.mkdirSync(out, { recursive: true });
const argBase = process.argv.indexOf('--base');
const base = argBase > -1 ? process.argv[argBase + 1] : 'http://localhost:4321';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found. Set CHROME_PATH.');

const shots = [
  { name: 'home-390-light', url: '/', w: 390, scheme: 'light' },
  { name: 'home-390-dark', url: '/', w: 390, scheme: 'dark' },
  { name: 'home-768-light', url: '/', w: 768, scheme: 'light' },
  { name: 'home-768-dark', url: '/', w: 768, scheme: 'dark' },
  { name: 'home-1440-light', url: '/', w: 1440, scheme: 'light' },
  { name: 'home-1440-dark', url: '/', w: 1440, scheme: 'dark' },
  { name: 'de-home-1440-light', url: '/de/', w: 1440, scheme: 'light' },
  { name: 'tr-home-390-dark', url: '/tr/', w: 390, scheme: 'dark' },
  { name: 'privacy-1440-light', url: '/privacy/', w: 1440, scheme: 'light' },
  { name: 'bs-delete-account-390-light', url: '/bs/delete-account/', w: 390, scheme: 'light' },
  { name: 'hero-1440-light', url: '/', w: 1440, scheme: 'light', viewportOnly: true },
  { name: 'hero-390-dark', url: '/', w: 390, scheme: 'dark', viewportOnly: true },
].filter((s) => !only || s.name.includes(only));

const browser = await chromium.launch({ executablePath, headless: true });
for (const s of shots) {
  const ctx = await browser.newContext({
    viewport: { width: s.w, height: s.w < 500 ? 844 : s.w < 1000 ? 1024 : 900 },
    deviceScaleFactor: s.w < 500 ? 2 : 1,
    colorScheme: s.scheme,
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(base + s.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (!s.viewportOnly) {
    // walk down the page so lazy images load and scroll-driven animations play to their end state
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  await page.waitForTimeout(1800); // hero delivery animation
  // pin scroll-driven animations to their finished state for a faithful full-page capture
  if (!s.viewportOnly) {
    await page.addStyleTag({ content: '*{animation-timeline:auto!important;animation-play-state:paused!important;animation-delay:0s!important;animation-duration:0s!important;animation-fill-mode:forwards!important}.route{display:none!important}body{position:relative}body::before{position:absolute!important}' });
    await page.waitForTimeout(100);
  }
  const file = path.join(out, `${s.name}.png`);
  await page.screenshot({ path: file, fullPage: !s.viewportOnly });
  console.log('saved', path.relative(process.cwd(), file));
  await ctx.close();
}
await browser.close();
