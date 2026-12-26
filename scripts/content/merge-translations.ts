/**
 * Merge translator output into the translation memory (content/<course>/i18n/<lang>/<part>.json).
 *
 *   npx tsx content/merge-translations.ts <course> <lang> <file.json> [more.json ...] [--force]
 *
 * Each input file maps memory keys (from extract-translations.ts batches) to a translation:
 *   { "<key>": "Spanish text" | ["alt 1", "alt 2"] | { "value": ..., "byT": { "<target text>": ... } } }
 * The source text and part are looked up in the current content (keys whose source no longer occurs are
 * rejected). Existing entries are only replaced with --force. Entries with errors (wrong type, ___ blanks or
 * {{placeholders}} changed, Cyrillic) are rejected; format warnings are printed.
 */
import {
  Entry, PARTS, Part, Src, checkTranslation, contentFiles, isCourse, isI18nLang, isPair, keyOf, loadMemory, parseArgs,
  readJson, saveMemory, sourceLang, walkMaps,
} from './i18n';

function main() {
  const { flags, pos } = parseArgs(process.argv.slice(2));
  const [course, lang, ...inputs] = pos;
  if (!isCourse(course) || !isI18nLang(lang) || !isPair(course, lang) || !inputs.length) {
    console.error('usage: merge-translations.ts <de|en|tr|bs|es> <es|fr> (lang != course) <file.json> [...] [--force]');
    process.exit(2);
  }
  const force = flags.has('force');
  const srcLang = sourceLang(course);
  const known = new Map<string, { src: Src; part: Part }>();
  for (const { file, part } of contentFiles(course)) {
    walkMaps(readJson(file), ({ map }) => {
      const src = map[srcLang] as Src | undefined;
      if (src === undefined) return;
      const key = keyOf(src);
      const k = known.get(key);
      if (!k) known.set(key, { src, part });
      else if (PARTS.indexOf(part) < PARTS.indexOf(k.part)) k.part = part;
    });
  }
  const mem = loadMemory(course, lang);
  let added = 0; let replaced = 0; let skipped = 0; let rejected = 0; let warned = 0;
  for (const input of inputs) {
    const data = readJson(input) as Record<string, unknown>;
    for (const [key, raw] of Object.entries(data)) {
      const k = known.get(key);
      if (!k) { console.log(`REJECT ${key}: unknown key (source text not in content/${course})`); rejected++; continue; }
      const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
      const value = isObj ? (raw as { value: unknown }).value : raw;
      const byT = isObj ? (raw as { byT?: Record<string, Src> }).byT : undefined;
      const msgs = [checkTranslation(k.src, value, lang), ...Object.values(byT ?? {}).map((v) => checkTranslation(k.src, v, lang))];
      const errors = msgs.flatMap((m) => m.errors);
      const warnings = msgs.flatMap((m) => m.warnings);
      if (errors.length) { console.log(`REJECT ${key}: ${errors.join('; ')} — ${JSON.stringify(k.src).slice(0, 80)}`); rejected++; continue; }
      if (warnings.length) { console.log(`WARN   ${key}: ${warnings.join('; ')} — ${JSON.stringify(k.src).slice(0, 80)}`); warned++; }
      if (mem.has(key) && !force) { skipped++; continue; }
      if (mem.has(key)) replaced++; else added++;
      const entry: Entry = { src: k.src, [lang]: value };
      if (byT && Object.keys(byT).length) entry.byT = byT;
      mem.set(key, { part: mem.get(key)?.part ?? k.part, entry });
    }
  }
  saveMemory(course, lang, mem);
  console.log(`merged: ${added} added, ${replaced} replaced, ${skipped} already present (use --force to replace), ${rejected} rejected, ${warned} with warnings; memory now ${mem.size} entries`);
  if (rejected) process.exitCode = 1;
}

main();
