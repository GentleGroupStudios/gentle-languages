// Rewrites the C1 section of content/en/PROGRESS.md (between <!-- C1-STATUS-START --> and <!-- C1-STATUS-END -->)
// from curriculum/C1/*.json and lessons/c1/*.json.  Usage: node c1/progress.js   (plain Node: fs, path only)
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const cur = path.join(ROOT, 'curriculum', 'C1');
const les = path.join(ROOT, 'lessons', 'c1');
const short = (id) => id.replace(/^en-g-/, '');
const rows = [];
let lessons = 0; let vocab = 0; let ex = 0; let sentences = 0; let chaptersDone = 0;
const types = new Set();
for (const f of fs.readdirSync(cur).filter((x) => /^c\d\d\.json$/.test(x)).sort()) {
  const ch = JSON.parse(fs.readFileSync(path.join(cur, f), 'utf8'));
  const ls = ch.units.flatMap((u) => u.lessons);
  let n = 0; let v = 0; let x = 0; const t = new Set();
  for (const l of ls) {
    const p = path.join(les, l.id + '.json');
    if (!fs.existsSync(p)) continue;
    const d = JSON.parse(fs.readFileSync(p, 'utf8'));
    n += 1; v += d.vocabulary.length; x += d.exercises.length; sentences += d.sentences.length;
    d.exercises.forEach((e) => { t.add(e.type); types.add(e.type); });
  }
  lessons += n; vocab += v; ex += x;
  if (n === ls.length) chaptersDone += 1;
  const g = ch.grammarTopics.length > 6 ? 'all C1 topics' : ch.grammarTopics.map(short).join(', ');
  const status = n === 0 ? 'outline only' : (n === ls.length ? `done (${n} lessons, ${v} new words, ${x} exercises, ${t.size} types)` : `in progress (${n}/${ls.length})`);
  rows.push(`| ${f.slice(0, 3)} | ${ch.title.en} | ${g} | ${status} |`);
}
const block = `<!-- C1-STATUS-START -->
# English (en) C1 authoring progress

All content status: \`draft\`. Plan: \`_plan/C1-PLAN.md\`. Outlines c01–c40: \`_src/c1/outline-a…d.js\` + \`_src/c1/meta.js\` → \`node build.js c1 outline\`
(writes \`curriculum/C1.json\` and \`curriculum/C1/c01–c40.json\`). Lesson sources: \`_src/c1/cNN.js\` → \`cd content/en/_src && node build.js c1 cNN\`.
Grammar: \`_src/g/c1-1…4.js\` → \`node build.js grammar <id> …\` (always pass ids). This table: \`node c1/progress.js\`.
C1 readings have a glossary and English comprehension questions, no full translation.

**Status:** ${chaptersDone} of 40 chapters built (${lessons} of 400 lessons); 20 of 20 C1 grammar topics authored (16 registry topics + 4 new: hedging-boosting, phrasal-verb-nuance, relative-clauses-advanced, advanced-passive-structures).
Totals so far: ${vocab} new vocabulary items, ${sentences} example sentences, ${ex} exercises, ${types.size} distinct exercise types.

| Chapter | Title | Grammar | Status |
|---|---|---|---|
${rows.join('\n')}
<!-- C1-STATUS-END -->`;
const pf = path.join(ROOT, 'PROGRESS.md');
let txt = fs.readFileSync(pf, 'utf8');
if (txt.includes('<!-- C1-STATUS-START -->')) txt = txt.replace(/<!-- C1-STATUS-START -->[\s\S]*<!-- C1-STATUS-END -->/, block);
else txt = txt.trimEnd() + '\n\n' + block + '\n';
fs.writeFileSync(pf, txt);
console.log(`PROGRESS.md: ${chaptersDone} chapters, ${lessons} lessons, ${vocab} vocab, ${ex} exercises, ${types.size} types`);
console.log([...types].sort().join(', '));
