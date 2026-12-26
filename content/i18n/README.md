# Optional-language translations of existing courses (es, fr)

The en/de/tr/bs courses were written before Spanish and French existed, so their localized maps
(`{"en": …, "de": …, "tr": …, "bs": …}`) have no `es`/`fr`. These are added afterwards from a
**translation memory** that lives next to each course and is applied after every generator run.
The Spanish course (`content/es`, maps `{"en", "de", "tr", "bs"}`) is handled the same way for `fr`
(`I18N_COURSES` includes `es`; its source language is English, `sourceLang('es') = 'en'`). A course is never
translated into its own language: `isPair(course, lang)` is false for `es`/`es`, so extract, merge and apply skip
that pair. In `apply-translations.ts`, `es` is read as the course only when it is the first argument and is
followed by a language that is not a course (`es fr`); otherwise it is the language (`de es`, `es de`, `es` alone).

```text
content/<course>/i18n/<lang>/<part>.json     part = a1 a2 b1 b2 c1 grammar curriculum other
  "<key>": { "src": <source text>, "<lang>": <translation>, "byT"?: { "<target text>": <translation> } }
```

- `src` is the map's English text exactly as in the content (German for the English course), string or array.
- `key` = first 12 hex chars of `sha1(JSON.stringify(src))`; keys are sorted, files are 2-space JSON, UTF-8.
- The translation has the same type as `src`. Arrays are lists of accepted alternatives: Spanish may list more or
  fewer alternatives than English (e.g. `Mr Weber` / `Mr. Weber` both become `señor Weber`).
- `byT` (rare) overrides the translation for one item, keyed by the item's target-language text `t`, when a short
  English gloss is ambiguous (en `light` for both *leicht* and *Licht*).
- Identical source texts share one entry; an entry is used in every map with that source (all levels, grammar,
  curriculum, readings, dialogues).
- The memory is the source of truth for `es`/`fr` in these courses — never edit `es`/`fr` in the lesson JSON or
  in the generator sources (`_src`), generators rewrite whole files without them.
- `content/<course>/i18n/` is not content: `load.ts`, `validate.ts` and `build.ts` only read `curriculum`,
  `lessons`, `grammar`, `reading` and `dialogues`.

## Workflow

```bash
cd scripts
# 1. (re)generate content as documented in content/<course>/PROGRESS.md, e.g. node ../content/de/_src/b2/build.js c07
npx tsx content/apply-translations.ts            # 2. write es/fr back into all courses (idempotent)
npx tsx content/validate.ts                      # 3. INFO lines show "optional "es" translations: X of Y"
npx tsx content/build.ts                         # 4. dist packages
```

Translating (adding to the memory):

```bash
npx tsx content/extract-translations.ts de es            # counts per part + batches in scratch/i18n/de/es/ (gitignored)
npx tsx content/extract-translations.ts de es --report   # counts only
# translate scratch/i18n/de/es/<part>-NNN.txt (key, src, target-language context) into {"<key>": <translation>}
npx tsx content/merge-translations.ts de es ../scratch/i18n/de/es/out/a1-001.json   # validates + adds to memory
npx tsx content/apply-translations.ts de es
```

`extract-translations.ts` also reuses longer sentences (≥ 25 characters) already translated for another course with
the same source language. `merge-translations.ts` rejects wrong types, changed `___` blanks or `{{placeholders}}`,
Cyrillic and crude words (`CRUDE_WORDS` in `i18n.ts`, es and fr; a word that also occurs in the source is allowed), and warns about changed `//`, `|`, `**` or line-break counts. `apply-translations.ts` reports maps
whose source changed after translation as **stale** (`scratch/i18n/<course>/<lang>/stale.txt`) and never touches
them; re-extract and translate them again.

## Translation rules (es)

European Spanish (Spain), *tú* in instructions as in `content/es` and `apps/mobile/src/i18n/locales/es.json`,
*vosotros* for German *ihr*, *usted* for *Sie*. Translate from the source text, cross-check the other languages,
never translate the target-language material (German words, sentences and quotes stay German). Keep `a|b`, ` // `,
markdown, `{{placeholders}}`, `___`, line breaks, emoji and array semantics. "(fictional)" → "(ficticio/ficticia)" (es), "(fictif/fictive)" (fr).

## Status

| Course | es | fr |
|---|---|---|
| de | done 2026-12-25: 22,454 unique strings, 23,310 of 23,310 maps (details in `content/de/PROGRESS.md` → "es translations") | done 2026-12-26: 22,454 unique strings, 23,310 of 23,310 maps (details in `content/de/PROGRESS.md` → "fr translations") |
| en | done 2026-12-25: 33,274 unique strings, 35,500 of 35,500 maps (details in `content/en/PROGRESS.md` → "es translations") | done 2026-12-26: 33,274 unique strings, 35,500 of 35,500 maps (details in `content/en/PROGRESS.md` → "fr translations") |
| tr | done 2026-12-25: 37,444 unique strings, 40,021 of 40,021 maps (details in `content/tr/PROGRESS.md` → "es translations") | done 2026-12-26: 37,444 unique strings, 40,021 of 40,021 maps (details in `content/tr/PROGRESS.md` → "fr translations") |
| bs | done 2026-12-25: 29,798 unique strings, 34,005 of 34,005 maps (details in `content/bs/PROGRESS.md` → "es translations") | done 2026-12-26: 29,798 unique strings, 34,005 of 34,005 maps (details in `content/bs/PROGRESS.md` → "fr translations") |
| es | — (course language) | done 2026-12-26: 33,144 unique strings, 38,171 of 38,171 maps (details in `content/es/PROGRESS.md` → "fr translations") |

`es` becomes required (`REQUIRED_TRANSLATION_LANGS`) only when all four courses are done.
