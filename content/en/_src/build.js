// Build the English (en) course from compact sources (plain Node: only fs, path and local requires).
//   node build.js meta | grammar [id ...] | cNN ... | all          -> A2 (sources: _src/cNN.js, a2meta.js)
//   node build.js b1 meta | b1 cNN ... | b1 all                     -> B1 (sources: _src/b1/cNN.js, b1/meta.js)
//   node build.js b2 outline | b2 cNN ... | b2 all                  -> B2 (outline: _src/b2/outline-*.js -> curriculum/B2/c08-c35.json;
//                                                                    c01-c07 outlines are kept as they are; lesson sources: _src/b2/cNN.js)
//   node build.js c1 outline | c1 cNN ... | c1 all                  -> C1 (outline: _src/c1/outline-*.js + c1/meta.js -> curriculum/C1.json + C1/c01-c40.json;
//                                                                    lesson sources: _src/c1/cNN.js -> lessons/c1/en-c1-cNN-lMM.json)
//   node build.js grammar [id ...]                                  -> grammar/en-g-*.json from g/*.js (all levels)
// Guards: every written file is checked for Cyrillic characters (Bosnian must be Latin script) and status "draft";
// a vocabulary id defined twice inside one chapter source, or a reading/dialogue id used twice, stops the build.
// Ids already defined at a lower level (or earlier chapter) are moved to reviewVocabulary and logged.
'use strict';
const fs = require('fs');
const path = require('path');
const { LE, L } = require('./h');

const ROOT = path.join(__dirname, '..');
const LESSONS = path.join(ROOT, 'lessons');
const CYR = /[\u0400-\u04FF\u0500-\u052F\u2DE0-\u2DFF\uA640-\uA69F]/;
const KINDS = ['vocabulary', 'grammar', 'dialogue', 'reading', 'listening', 'writing', 'speaking', 'culture', 'review', 'checkpoint'];
const REGISTRY = JSON.parse(fs.readFileSync(path.join(ROOT, '_plan', 'grammar-registry.json'), 'utf8'));
const REG = new Map(REGISTRY.map((g) => [g.id, g]));
const pad = (x) => String(x).padStart(2, '0');
// exercise type -> archetype, read from the shared catalog (plain text parse, no TS import)
const TYPES = (() => {
  const f = path.join(ROOT, '..', '..', 'packages', 'shared-types', 'src', 'exercise-types.ts');
  const m = new Map();
  if (fs.existsSync(f)) for (const x of fs.readFileSync(f, 'utf8').matchAll(/^\s+(\w+): \{ archetype: '(\w+)'/gm)) m.set(x[1], x[2]);
  return m;
})();

const LEVELS = {
  A2: { src: __dirname, meta: './a2meta', perChapter: 8, grammarLevels: ['A1', 'A2'], prior: ['a1'], minFor: (k) => (k === 'grammar' || k === 'review' ? 15 : 12) },
  B2: { src: path.join(__dirname, 'b2'), meta: null, perChapter: 10, grammarLevels: ['A1', 'A2', 'B1', 'B2'], prior: ['a1', 'a2', 'b1'], minFor: (k) => (['grammar', 'review', 'reading', 'writing'].includes(k) ? 20 : 15) },
  C1: { src: path.join(__dirname, 'c1'), meta: './c1/meta', perChapter: 10, grammarLevels: ['A1', 'A2', 'B1', 'B2', 'C1'], prior: ['a1', 'a2', 'b1', 'b2'], minFor: (k) => (['review', 'reading', 'writing', 'checkpoint'].includes(k) ? 25 : (k === 'grammar' ? 20 : 18)) },
  B1: { src: path.join(__dirname, 'b1'), meta: './b1/meta', perChapter: 10, grammarLevels: ['A1', 'A2', 'B1'], prior: ['a1', 'a2'], minFor: (k) => (['grammar', 'review', 'reading', 'writing'].includes(k) ? 20 : 15) },
};

function writeJson(file, data) {
  const txt = JSON.stringify(data, null, 2) + '\n';
  const m = txt.match(CYR);
  if (m) throw new Error(`Cyrillic character "${m[0]}" in ${file}`);
  if (/"status":\s*"(?!draft")[^"]*"/.test(txt)) throw new Error('Only draft status allowed: ' + file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, txt);
}

function checkGrammarId(id, where, levels) {
  const g = REG.get(id);
  if (!g) throw new Error(`${where}: grammar id ${id} not in registry`);
  if (!levels.includes(g.level)) throw new Error(`${where}: grammar id ${id} is ${g.level}, not ${levels.join('/')}`);
}

function buildMeta(LV) {
  const cfg = LEVELS[LV];
  const m = require(cfg.meta);
  writeJson(path.join(ROOT, 'curriculum', `${LV}.json`), {
    level: LV, title: LE(m.title), description: LE(m.desc), objectives: m.obj.map(LE),
  });
  console.log(`curriculum/${LV}.json`);
}

function buildGrammar(only) {
  const dir = path.join(__dirname, 'g');
  const seen = new Set();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    for (const g of [].concat(require(path.join(dir, f)))) {
      if (seen.has(g.id)) throw new Error(`${f}: duplicate grammar id ${g.id}`);
      seen.add(g.id);
      if (only && !only.includes(g.id)) continue;
      const reg = REG.get(g.id);
      if (!reg) throw new Error(`${f}: ${g.id} not in grammar registry`);
      const out = {
        id: g.id,
        targetLanguage: 'en',
        level: reg.level,
        category: reg.category,
        title: LE(g.title),
        status: 'draft',
        explanation: g.exp,
        rules: (g.rules || []).map(([title, body, ex]) => ({
          title: L(title), body: L(body), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })),
        })),
        commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
        exercises: g.x || [],
        related: g.rel || [],
      };
      for (const k of ['de', 'tr', 'bs']) if (!out.explanation[k]) throw new Error(g.id + ' explanation missing ' + k);
      writeJson(path.join(ROOT, 'grammar', g.id + '.json'), out);
      console.log('grammar', g.id, 'rules', out.rules.length, 'mistakes', out.commonMistakes.length, 'ex', out.exercises.length);
    }
  }
}

function vocabIn(file) {
  try {
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    return (d.vocabulary || []).map((v) => v.id);
  } catch (e) {
    console.log('  (could not read ' + path.basename(file) + ': ' + e.message + ')');
    return [];
  }
}

/** ids defined at lower levels and in chapters of this level before chNum; plus a map of ids defined in later chapters */
function knownIds(LV, chNum) {
  const cfg = LEVELS[LV];
  const known = new Set();
  const later = new Map();
  for (const lv of cfg.prior) {
    const d = path.join(LESSONS, lv);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) vocabIn(path.join(d, f)).forEach((i) => known.add(i));
  }
  const lc = LV.toLowerCase();
  const dir = path.join(LESSONS, lc);
  const re = new RegExp(`^en-${lc}-c(\\d\\d)-l\\d\\d\\.json$`);
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir).sort()) {
      const m = f.match(re);
      if (!m) continue;
      const c = Number(m[1]);
      if (c < chNum) vocabIn(path.join(dir, f)).forEach((i) => known.add(i));
      else if (c > chNum) vocabIn(path.join(dir, f)).forEach((i) => later.set(i, f));
    }
  }
  return { known, later };
}

const textIds = new Map(); // reading/dialogue ids seen in this run

/** B2: write curriculum/B2/cNN.json from the compact outline modules (_src/b2/outline-*.js). c01-c07 are never rewritten. */
function buildOutlineB2(LV = 'B2') {
  const cfg = LEVELS[LV];
  const dir = cfg.src;
  const lc = LV.toLowerCase();
  for (const f of fs.readdirSync(dir).filter((x) => /^outline-.*\.js$/.test(x)).sort()) {
    for (const ch of require(path.join(dir, f))) {
      if (LV === 'B2' && ch.n <= 7) throw new Error('outline must not rewrite c01-c07');
      const tag = pad(ch.n); const cid = `en-${lc}-c${tag}`;
      (ch.grammar || []).forEach((g) => checkGrammarId(g, cid, cfg.grammarLevels));
      let num = 0;
      const units = ch.units.map(([title, ls], ui) => ({
        id: `${cid}-u${ui + 1}`, order: ui + 1, title: LE(title),
        lessons: ls.map(([kind, title2, tt, obj, gt, min]) => {
          num += 1;
          if (!KINDS.includes(kind)) throw new Error(`${cid}: bad kind ${kind}`);
          (gt || []).forEach((g) => checkGrammarId(g, `${cid}-l${pad(num)}`, cfg.grammarLevels));
          const o = { id: `${cid}-l${pad(num)}`, order: num, kind, title: LE(title2) };
          if (tt) o.targetTitle = tt;
          o.objectives = [].concat(obj).map(LE);
          o.grammarTopics = gt || [];
          o.estimatedMinutes = min || cfg.minFor(kind);
          return o;
        }),
      }));
      if (num !== 10) throw new Error(`${cid}: ${num} lessons`);
      writeJson(path.join(ROOT, 'curriculum', LV, `c${tag}.json`), {
        id: cid, order: ch.n, title: LE(ch.title), description: LE(ch.desc), topic: ch.topic,
        objectives: ch.obj.map(LE), grammarTopics: ch.grammar || [], units,
      });
      console.log(`curriculum/${LV}/c` + tag + '.json');
    }
  }
}

function buildChapter(LV, cc) {
  if (LV === 'B2' || LV === 'C1') return buildChapterB2(cc, LV);
  const cfg = LEVELS[LV];
  const lc = LV.toLowerCase();
  const chNum = Number(String(cc).replace(/\D/g, ''));
  const tag = pad(chNum);
  const file = path.join(cfg.src, `c${tag}.js`);
  delete require.cache[require.resolve(file)];
  const src = require(file);
  const cid = `en-${lc}-c${tag}`;
  (src.grammar || []).forEach((g) => checkGrammarId(g, cid, cfg.grammarLevels));

  // ---- curriculum outline
  const units = src.units.map(([title, nums], ui) => ({
    id: `${cid}-u${ui + 1}`,
    order: ui + 1,
    title: LE(title),
    lessons: nums.map((num) => {
      const les = src.lessons[num];
      if (!les) throw new Error(`${cid}: lesson ${num} missing`);
      if (!KINDS.includes(les.kind)) throw new Error(`${cid}-l${pad(num)}: bad kind ${les.kind}`);
      const gt = les.gt || [];
      gt.forEach((g) => checkGrammarId(g, `${cid}-l${pad(num)}`, cfg.grammarLevels));
      const o = { id: `${cid}-l${pad(num)}`, order: num, kind: les.kind, title: LE(les.title) };
      if (les.tt) o.targetTitle = les.tt;
      o.objectives = (les.obj || []).map(LE);
      if (!o.objectives.length) throw new Error(`${o.id}: objectives missing`);
      o.grammarTopics = gt;
      o.estimatedMinutes = les.min || cfg.minFor(les.kind);
      return o;
    }),
  }));
  const allNums = units.flatMap((u) => u.lessons.map((l) => l.order));
  if (allNums.length !== cfg.perChapter) throw new Error(`${cid}: expected ${cfg.perChapter} lessons, got ${allNums.length}`);
  writeJson(path.join(ROOT, 'curriculum', LV, `c${tag}.json`), {
    id: cid,
    order: chNum,
    title: LE(src.title),
    description: LE(src.desc),
    topic: src.topic,
    objectives: src.obj.map(LE),
    grammarTopics: src.grammar || [],
    units,
  });

  // ---- lessons
  const { known, later } = knownIds(LV, chNum);
  const inChapter = new Map();
  let nv = 0; let ns = 0; let nx = 0;
  const types = {};
  for (const num of allNums) {
    const les = src.lessons[num];
    const id = `${cid}-l${pad(num)}`;
    const vocab = []; const review = [];
    for (const v of les.v || []) {
      if (inChapter.has(v.id)) throw new Error(`${id}: duplicate vocabulary id ${v.id} (also in ${inChapter.get(v.id)})`);
      inChapter.set(v.id, id);
      if (known.has(v.id)) { review.push(v.id); console.log(`  ${id}: ${v.id} already defined -> review`); continue; }
      if (later.has(v.id)) console.log(`  ${id}: WARNING ${v.id} is also defined in later chapter file ${later.get(v.id)}`);
      if (!v.topic) v.topic = src.topic;
      vocab.push(v); known.add(v.id);
    }
    const rv = typeof les.r === 'string' ? les.r.split(/\s+/).filter(Boolean) : (les.r || []);
    for (const r of rv) {
      const rid = r.startsWith('en-v-') ? r : 'en-v-' + r;
      if (!known.has(rid)) { console.log(`  ${id}: review ${rid} unknown -> dropped`); continue; }
      if (vocab.some((v) => v.id === rid)) continue;
      if (!review.includes(rid)) review.push(rid);
    }
    const out = { id, status: 'draft', version: 1 };
    if (les.i) out.intro = L(les.i);
    out.vocabulary = vocab;
    out.reviewVocabulary = review;
    out.sentences = les.s || [];
    if (les.d) out.dialogue = les.d;
    if (les.rd) out.reading = les.rd;
    for (const tid of [les.rd && les.rd.id].filter(Boolean)) {
      if (textIds.has(tid) && textIds.get(tid) !== id) throw new Error(`${id}: duplicate text id ${tid} (also in ${textIds.get(tid)})`);
      textIds.set(tid, id);
    }
    if (les.g) {
      const [topicId, summary, ex] = les.g;
      checkGrammarId(topicId, id, cfg.grammarLevels);
      out.grammarNote = { topicId, summary: L(summary), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })) };
    }
    if (les.c) out.culturalNote = L(les.c);
    out.exercises = les.x || [];
    for (const sx of out.sentences) if (sx.focus && !sx.t.includes(sx.focus)) throw new Error(`${id}: focus "${sx.focus}" not in "${sx.t}"`);
    for (const e of out.exercises) {
      types[e.type] = (types[e.type] || 0) + 1;
      if (TYPES.size && TYPES.get(e.type) !== e.archetype) throw new Error(`${id}: exercise type ${e.type} needs archetype ${TYPES.get(e.type)}, got ${e.archetype}`);
      if (e.archetype === 'cloze') {
        const nb = (e.text.match(/___/g) || []).length;
        if (nb !== e.blanks.length) throw new Error(`${id}: cloze "${e.text.slice(0, 40)}" has ${nb} blanks but ${e.blanks.length} answers`);
      }
      if (e.archetype === 'choice' && [].concat(e.correct).some((c) => c >= e.options.length)) throw new Error(`${id}: correct out of range in ${e.type}`);
    }
    if (les.kind === 'review' && review.length < 10) console.log(`  ${id}: WARNING review lesson has only ${review.length} reviewVocabulary ids`);
    writeJson(path.join(LESSONS, lc, id + '.json'), out);
    nv += vocab.length; ns += out.sentences.length; nx += out.exercises.length;
  }
  console.log(`c${tag}: vocab ${nv}, sentences ${ns}, exercises ${nx}, types ${Object.keys(types).length}`);
  return { nv, types };
}

/** B2 chapter: outline is read from curriculum/B2/cNN.json (never rewritten here); the source only holds lesson content. */
function buildChapterB2(cc, LV = 'B2') {
  const cfg = LEVELS[LV]; const lc = LV.toLowerCase();
  const chNum = Number(String(cc).replace(/\D/g, ''));
  const tag = pad(chNum);
  const file = path.join(cfg.src, `c${tag}.js`);
  delete require.cache[require.resolve(file)];
  const src = require(file);
  const cid = `en-${lc}-c${tag}`;
  const outline = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum', LV, `c${tag}.json`), 'utf8'));
  const plan = outline.units.flatMap((u) => u.lessons);
  if (plan.length !== cfg.perChapter) throw new Error(`${cid}: outline has ${plan.length} lessons`);
  for (const k of Object.keys(src.lessons)) if (!plan.some((p) => p.order === Number(k))) throw new Error(`${cid}: lesson ${k} not in outline`);
  const { known, later } = knownIds(LV, chNum);
  const inChapter = new Map();
  let nv = 0; let ns = 0; let nx = 0;
  const types = {};
  for (const p of plan) {
    const les = src.lessons[p.order];
    const id = p.id;
    if (!les) throw new Error(`${id}: lesson content missing`);
    const vocab = []; const review = [];
    for (const v of les.v || []) {
      if (inChapter.has(v.id)) throw new Error(`${id}: duplicate vocabulary id ${v.id} (also in ${inChapter.get(v.id)})`);
      inChapter.set(v.id, id);
      if (known.has(v.id)) { review.push(v.id); console.log(`  ${id}: ${v.id} already defined -> review`); continue; }
      if (later.has(v.id)) console.log(`  ${id}: WARNING ${v.id} is also defined in later chapter file ${later.get(v.id)}`);
      if (!v.topic) v.topic = outline.topic;
      vocab.push(v); known.add(v.id);
    }
    const rv = typeof les.r === 'string' ? les.r.split(/\s+/).filter(Boolean) : (les.r || []);
    for (const r of rv) {
      const rid = r.startsWith('en-v-') ? r : 'en-v-' + r;
      if (!known.has(rid)) { console.log(`  ${id}: review ${rid} unknown -> dropped`); continue; }
      if (vocab.some((v) => v.id === rid)) continue;
      if (!review.includes(rid)) review.push(rid);
    }
    const out = { id, status: 'draft', version: 1 };
    if (les.i) out.intro = L(les.i);
    out.vocabulary = vocab;
    out.reviewVocabulary = review;
    out.sentences = les.s || [];
    if (les.d) out.dialogue = les.d;
    if (les.rd) {
      out.reading = les.rd;
      if (les.rd.translation) throw new Error(`${id}: B2 readings carry glossary + questions, no full translation`);
      if (!les.rd.glossary || les.rd.glossary.length < 4) console.log(`  ${id}: WARNING reading glossary < 4`);
      if (les.rd.questions.length < 4) console.log(`  ${id}: WARNING reading has < 4 questions`);
      if (les.rd.questions.some((q) => typeof q.question !== 'string')) throw new Error(`${id}: B2 reading questions must be English`);
      const tid = les.rd.id;
      if (tid) {
        if (textIds.has(tid) && textIds.get(tid) !== id) throw new Error(`${id}: duplicate text id ${tid}`);
        textIds.set(tid, id);
      }
    }
    if (les.g) {
      const [topicId, summary, ex] = les.g;
      checkGrammarId(topicId, id, cfg.grammarLevels);
      out.grammarNote = { topicId, summary: L(summary), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })) };
    }
    if (p.kind === 'grammar' && !les.g) throw new Error(`${id}: grammar lesson without grammarNote`);
    if (les.c) out.culturalNote = L(les.c);
    out.exercises = les.x || [];
    if (out.exercises.length < 3) console.log(`  ${id}: WARNING only ${out.exercises.length} exercises`);
    for (const sx of out.sentences) if (sx.focus && !sx.t.includes(sx.focus)) throw new Error(`${id}: focus "${sx.focus}" not in "${sx.t}"`);
    for (const e of out.exercises) {
      types[e.type] = (types[e.type] || 0) + 1;
      if (TYPES.size && TYPES.get(e.type) !== e.archetype) throw new Error(`${id}: exercise type ${e.type} needs archetype ${TYPES.get(e.type)}, got ${e.archetype}`);
      if (e.archetype === 'cloze') {
        const nb = (e.text.match(/___/g) || []).length;
        if (nb !== e.blanks.length) throw new Error(`${id}: cloze "${e.text.slice(0, 40)}" has ${nb} blanks but ${e.blanks.length} answers`);
        for (const b of e.blanks) if (b.options && !b.answers.some((a) => b.options.includes(a))) throw new Error(`${id}: cloze answer not among options in "${e.text.slice(0, 40)}"`);
      }
      if (e.archetype === 'choice') {
        if ([].concat(e.correct).some((c) => c >= e.options.length)) throw new Error(`${id}: correct out of range in ${e.type}`);
        const os = e.options.map((o) => JSON.stringify(o));
        if (new Set(os).size !== os.length) throw new Error(`${id}: duplicate options in ${e.type}`);
      }
    }
    if (p.kind === 'review' && review.length < 10) console.log(`  ${id}: WARNING review lesson has only ${review.length} reviewVocabulary ids`);
    writeJson(path.join(LESSONS, lc, id + '.json'), out);
    nv += vocab.length; ns += out.sentences.length; nx += out.exercises.length;
  }
  console.log(`c${tag}: vocab ${nv}, sentences ${ns}, exercises ${nx}, types ${Object.keys(types).length}`);
  return { nv, types, nx };
}

function buildAll(LV) {
  if (LEVELS[LV].meta) buildMeta(LV);
  let total = 0;
  const types = {};
  for (const f of fs.readdirSync(LEVELS[LV].src).filter((x) => /^c\d\d\.js$/.test(x)).sort()) {
    const r = buildChapter(LV, f);
    total += r.nv;
    for (const [k, v] of Object.entries(r.types)) types[k] = (types[k] || 0) + v;
  }
  console.log(`${LV} new vocabulary total:`, total);
  console.log(`${LV} exercise types (${Object.keys(types).length}):`, Object.keys(types).sort().join(', '));
}

let args = process.argv.slice(2);
let LV = 'A2';
if (args[0] && /^(a2|b1|b2|c1)$/i.test(args[0])) { LV = args[0].toUpperCase(); args = args.slice(1); }
if (args[0] === 'outline' && (LV === 'B2' || LV === 'C1')) { buildOutlineB2(LV); if (LV === 'C1') buildMeta(LV); }
else if (args[0] === 'meta') buildMeta(LV);
else if (args[0] === 'grammar') buildGrammar(args.slice(1).length ? args.slice(1) : null);
else if (args[0] === 'all') {
  if (LV === 'A2') buildGrammar(null);
  buildAll(LV);
} else for (const a of args) buildChapter(LV, a);
