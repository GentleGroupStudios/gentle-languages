// Tiny headless-Chrome renderer over the DevTools protocol (Node 22 has a global WebSocket).
// No npm dependencies: launches a locally installed Chrome or Edge once and screenshots many pages.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);

export async function launch() {
  const exe = candidates.find((p) => fs.existsSync(p));
  if (!exe) throw new Error('No Chromium browser found; set CHROME_PATH.');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-cdp-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--disable-gpu', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    const t = setTimeout(() => reject(new Error('Chrome did not start')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) { clearTimeout(t); resolve(m[1]); }
    });
  });
  const port = new URL(wsUrl).port;
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let seq = 0;
  const pending = new Map();
  const waiters = [];
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      for (const w of [...waiters]) if (w.method === msg.method) { waiters.splice(waiters.indexOf(w), 1); w.resolve(msg.params); }
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method) => new Promise((resolve) => waiters.push({ method, resolve }));
  await send('Page.enable');
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-html-'));
  let n = 0;

  /** Render an HTML document of w×h CSS px at the given device scale and write a PNG. fullPage measures the height. */
  async function shoot(html, w, h, outPng, { scale = 1, fullPage = false } = {}) {
    const file = path.join(tmp, `p${n++}.html`);
    fs.writeFileSync(file, html);
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h || 100, deviceScaleFactor: scale, mobile: false });
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: 'file:///' + file.replace(/\\/g, '/') });
    await loaded;
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
    let height = h;
    if (fullPage) {
      const r = await send('Runtime.evaluate', { expression: 'Math.ceil(document.documentElement.scrollHeight)', returnByValue: true });
      height = r.result.value;
      await send('Emulation.setDeviceMetricsOverride', { width: w, height, deviceScaleFactor: scale, mobile: false });
    }
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height, scale: 1 }, captureBeyondViewport: true });
    fs.mkdirSync(path.dirname(outPng), { recursive: true });
    fs.writeFileSync(outPng, Buffer.from(shot.data, 'base64'));
  }

  /** Render an SVG string so that it fills w×h CSS px. */
  function svg(markup, w, h, outPng, opts = {}) {
    const m = markup.replace(/<svg /, `<svg style="display:block;width:${w}px;height:${h}px" `);
    return shoot(`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:${opts.bg || 'transparent'}}</style></head><body>${m}</body></html>`, w, h, outPng, opts);
  }

  async function close() {
    try { await Promise.race([send('Browser.close'), new Promise((r) => setTimeout(r, 1500))]); } catch { /* ignore */ }
    ws.close();
    proc.kill();
    await new Promise((r) => setTimeout(r, 300));
    for (const d of [profile, tmp]) { try { fs.rmSync(d, { recursive: true, force: true }); } catch { /* chrome may still hold files */ } }
  }
  return { shoot, svg, close };
}
