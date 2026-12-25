/**
 * Write optional-language translations (es, fr) from the translation memory into the content JSON.
 *
 *   npx tsx content/apply-translations.ts [de|en|tr|bs ...] [es|fr ...] [--dry-run]
 *
 * Defaults: all four courses, every language that has a memory folder (content/<course>/i18n/<lang>/).
 * For every localized map in lessons, grammar, curriculum, reading and dialogues the source text (English, or
 * German for the English course) is looked up in the memory; the translation is inserted right after the
 * existing languages (es after bs, fr after es), so key order stays stable. Idempotent: files are only
 * written when something changed. Run it after every generator run (generate → apply → validate → build).
 *
 * Maps that already carry the language but whose source text is not in the memory are left untouched:
 *  - "stale" when their translation belongs to a different source text in the memory (the source changed
 *    after translation: re-translate it; listed in scratch/i18n/<course>/<lang>/stale.txt),
 *  - "manual" otherwise (written by hand, not managed by the memory).
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  I18N_COURSES, I18N_LANGS, Src, contentFiles, isCourse, isI18nLang, keyOf, loadMemory, memoryDir, parseArgs,
  readJson, scratchDir, setLang, sourceLang, walkMaps, writeJson,
} from './i18n';

function main() {
  const { flags, pos } = parseArgs(process.argv.slice(2));
  const bad = pos.filter((p) => !isCourse(p) && !isI18nLang(p));
  if (bad.length) { console.error(`unknown argument(s): ${bad.join(' ')}\nusage: apply-translations.ts [de|en|tr|bs ...] [es|fr ...] [--dry-run]`); process.exit(2); }
  const courses = pos.filter(isCourse);
  const langs = pos.filter(isI18nLang);
  const dry = flags.has('dry-run');
  let failed = false;

  for (const course of courses.length ? courses : I18N_COURSES) {
    for (const lang of langs.length ? langs : I18N_LANGS.filter((l) => fs.existsSync(memoryDir(course, l)))) {
      const srcLang = sourceLang(course);
      let mem;
      try { mem = loadMemory(course, lang); } catch (e) { console.error(`ERROR ${(e as Error).message}`); failed = true; continue; }
      // translation value -> source texts it was made for (stale detection)
      const byValue = new Map<string, Src[]>();
      for (const { entry } of mem.values()) {
        for (const v of [entry[lang], ...Object.values(entry.byT ?? {})]) {
          const k = JSON.stringify(v);
          byValue.set(k, [...(byValue.get(k) ?? []), entry.src]);
        }
      }
      const c = { maps: 0, added: 0, updated: 0, unchanged: 0, missing: 0, stale: 0, manual: 0, files: 0 };
      const stale: string[] = [];
      const used = new Set<string>();
      for (const { file, rel } of contentFiles(course)) {
        const data = readJson(file);
        let changed = false;
        walkMaps(data, ({ map, ctx, path: p }) => {
          const src = map[srcLang] as Src | undefined;
          if (src === undefined) return;
          c.maps++;
          const key = keyOf(src);
          const hit = mem!.get(key);
          if (hit) {
            used.add(key);
            const value = (ctx !== undefined && hit.entry.byT?.[ctx]) || hit.entry[lang];
            if (JSON.stringify(map[lang]) === JSON.stringify(value)) { c.unchanged++; return; }
            if (lang in map) c.updated++; else c.added++;
            setLang(map, lang, value);
            changed = true;
            return;
          }
          if (!(lang in map)) { c.missing++; return; }
          const owners = byValue.get(JSON.stringify(map[lang]));
          if (owners) {
            c.stale++;
            stale.push(`${rel} ${p}\n  now:  ${JSON.stringify(src)}\n  was:  ${JSON.stringify(owners[0])}\n  ${lang}: ${JSON.stringify(map[lang])}`);
          } else c.manual++;
        });
        if (changed) { c.files++; if (!dry) writeJson(file, data); }
      }
      const unused = [...mem.keys()].filter((k) => !used.has(k)).length;
      console.log(`${course}/${lang}: ${c.maps} maps — ${c.added} added, ${c.updated} updated, ${c.unchanged} unchanged, `
        + `${c.missing} missing, ${c.stale} stale, ${c.manual} manual; ${c.files} file(s) ${dry ? 'would change' : 'written'}; `
        + `memory ${mem.size} entries (${unused} unused)`);
      const staleFile = path.join(scratchDir(course, lang), 'stale.txt');
      if (stale.length) {
        fs.mkdirSync(path.dirname(staleFile), { recursive: true });
        fs.writeFileSync(staleFile, stale.join('\n') + '\n');
        console.log(`  stale maps listed in ${path.relative(process.cwd(), staleFile)}`);
      } else if (fs.existsSync(staleFile)) fs.unlinkSync(staleFile);
    }
  }
  if (failed) process.exit(1);
}

main();
