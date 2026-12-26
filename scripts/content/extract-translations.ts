/**
 * List localized maps that still need a translation into an optional language (es/fr) and write them as
 * translator batches.
 *
 *   npx tsx content/extract-translations.ts <course> <lang> [part] [--batch=300] [--no-reuse] [--report]
 *
 *  - course: de | en | tr | bs | es     lang: es | fr (not the course language: no es/es)     part: a1 a2 b1 b2 c1 grammar curriculum other
 *  - Counts done / missing unique source strings (and maps) per part.
 *  - Unless --no-reuse: longer sentences (>= 25 chars) already translated in another course's memory with the
 *    same source language are copied into this course's memory first.
 *  - Unless --report: rewrites scratch/i18n/<course>/<lang>/<part>-NNN.json (key, src, n = number of maps,
 *    ctx = target-language texts of the items, other = the other languages of the first occurrence) and a compact
 *    <part>-NNN.txt view (key <TAB> src as JSON [<TAB> ctx]). scratch/ is gitignored.
 *
 * Translators write {"<key>": <translation>} files (or {"<key>": {"value": ..., "byT": {...}}}) and merge them
 * with merge-translations.ts; apply-translations.ts then writes the language into the content JSON.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  Entry, I18N_COURSES, PARTS, Part, Src, contentFiles, isCourse, isI18nLang, isPair, keyOf, loadMemory, parseArgs,
  readJson, saveMemory, scratchDir, sourceLang, walkMaps, writeJson,
} from './i18n';

interface Item { key: string; src: Src; part: Part; n: number; ctx: string[]; other: Record<string, unknown>; order: number }

function main() {
  const { flags, pos } = parseArgs(process.argv.slice(2));
  const [course, lang, onlyPart] = pos;
  if (!isCourse(course) || !isI18nLang(lang) || !isPair(course, lang) || (onlyPart && !(PARTS as readonly string[]).includes(onlyPart))) {
    console.error('usage: extract-translations.ts <de|en|tr|bs|es> <es|fr> (lang != course) [part] [--batch=300] [--no-reuse] [--report]');
    process.exit(2);
  }
  const batchSize = Number(flags.get('batch') ?? 300);
  const srcLang = sourceLang(course);
  const mem = loadMemory(course, lang);

  // ---- collect all maps
  const items = new Map<string, Item>();
  const stats: Record<string, { maps: number; mapsWith: number }> = {};
  let order = 0;
  for (const { file, part } of contentFiles(course)) {
    walkMaps(readJson(file), ({ map, ctx }) => {
      const src = map[srcLang] as Src | undefined;
      if (src === undefined) return;
      const st = (stats[part] ??= { maps: 0, mapsWith: 0 });
      st.maps++;
      if (lang in map) st.mapsWith++;
      const key = keyOf(src);
      let it = items.get(key);
      if (!it) {
        const other = Object.fromEntries(Object.entries(map).filter(([k]) => k !== srcLang && k !== lang));
        it = { key, src, part, n: 0, ctx: [], other, order: order++ };
        items.set(key, it);
      }
      it.n++;
      if (PARTS.indexOf(part) < PARTS.indexOf(it.part)) it.part = part;
      if (ctx && !it.ctx.includes(ctx) && it.ctx.length < 6) it.ctx.push(ctx);
    });
  }

  // ---- reuse longer strings from other courses' memories (same source language)
  if (!flags.has('no-reuse')) {
    let reused = 0;
    for (const other of I18N_COURSES) {
      if (other === course || !isPair(other, lang) || sourceLang(other) !== srcLang) continue;
      const om = loadMemory(other, lang);
      for (const [key, { entry }] of om) {
        const it = items.get(key);
        if (!it || mem.has(key) || typeof entry.src !== 'string' || entry.src.length < 25) continue;
        mem.set(key, { part: it.part, entry: { src: entry.src, [lang]: entry[lang] } as Entry });
        reused++;
      }
    }
    if (reused) { saveMemory(course, lang, mem); console.log(`reused ${reused} entries from other courses`); }
  }

  // ---- report
  const rows: string[] = [];
  const missing: Item[] = [];
  let tot = { u: 0, done: 0, miss: 0, maps: 0, with: 0 };
  for (const part of PARTS) {
    const list = [...items.values()].filter((i) => i.part === part);
    if (!list.length) continue;
    const done = list.filter((i) => mem.has(i.key)).length;
    const miss = list.filter((i) => !mem.has(i.key));
    const chars = miss.reduce((s, i) => s + JSON.stringify(i.src).length, 0);
    const st = stats[part] ?? { maps: 0, mapsWith: 0 };
    rows.push(`${part.padEnd(11)} unique ${String(list.length).padStart(6)}  done ${String(done).padStart(6)}  missing ${String(miss.length).padStart(6)} (${chars} chars)   maps ${st.maps}, with ${lang} ${st.mapsWith}`);
    tot = { u: tot.u + list.length, done: tot.done + done, miss: tot.miss + miss.length, maps: tot.maps + st.maps, with: tot.with + st.mapsWith };
    if (!onlyPart || onlyPart === part) missing.push(...miss);
  }
  console.log(`course ${course}, ${lang} (source language ${srcLang})`);
  rows.forEach((r) => console.log(r));
  console.log(`${'total'.padEnd(11)} unique ${String(tot.u).padStart(6)}  done ${String(tot.done).padStart(6)}  missing ${String(tot.miss).padStart(6)}   maps ${tot.maps}, with ${lang} ${tot.with}`);
  const orphan = [...mem.keys()].filter((k) => !items.has(k)).length;
  if (orphan) console.log(`memory entries not used by any map (src changed or removed): ${orphan}`);
  if (flags.has('report')) return;

  // ---- batches
  const dir = scratchDir(course, lang);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) {
    if (/^[a-z0-9]+-\d{3}\.(json|txt)$/.test(f) && (!onlyPart || f.startsWith(`${onlyPart}-`))) fs.unlinkSync(path.join(dir, f));
  }
  const short = (s: Src) => Array.isArray(s) || s.length <= 60;
  let files = 0;
  for (const part of PARTS) {
    const list = missing.filter((i) => i.part === part).sort((a, b) => a.order - b.order);
    for (let b = 0; b * batchSize < list.length; b++) {
      const chunk = list.slice(b * batchSize, (b + 1) * batchSize);
      const name = `${part}-${String(b + 1).padStart(3, '0')}`;
      writeJson(path.join(dir, `${name}.json`), chunk.map(({ key, src, n, ctx, other }) => ({ key, src, n, ctx, other })));
      fs.writeFileSync(path.join(dir, `${name}.txt`), chunk.map((i) =>
        `${i.key}\t${JSON.stringify(i.src)}${short(i.src) && i.ctx.length ? `\t⟨${i.ctx.join(' / ')}⟩` : ''}`).join('\n') + '\n');
      files++;
    }
  }
  console.log(`wrote ${files} batch(es) to ${path.relative(process.cwd(), dir)}`);
}

main();
