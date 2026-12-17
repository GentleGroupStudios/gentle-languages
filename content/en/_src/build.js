// Build the English (en) A2 course from compact sources (plain Node, no dependencies).
//   node build.js meta                 -> curriculum/A2.json from a2meta.js
//   node build.js grammar [id ...]     -> grammar/en-g-*.json from g/*.js
//   node build.js c01 c02 ...          -> curriculum/A2/cNN.json + lessons/a2/en-a2-cNN-lMM.json from cNN.js
//   node build.js all                  -> meta + grammar + every cNN.js present, in chapter order
// Every written file is checked for Cyrillic characters (Bosnian must be Latin script) and status "draft".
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

function writeJson(file, data) {
  const txt = JSON.stringify(data, null, 2) + '\n';
  const m = txt.match(CYR);
  if (m) throw new Error(`Cyrillic character "${m[0]}" in ${file}`);
  if (/"status":\s*"(reviewed|approved|published)"/.test(txt)) throw new Error('Only draft status allowed: ' + file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, txt);
}

function checkGrammarId(id, where, levels = ['A1', 'A2']) {
  const g = REG.get(id);
  if (!g) throw new Error(`${where}: grammar id ${id} not in registry`);
  if (!levels.includes(g.level)) throw new Error(`${where}: grammar id ${id} is ${g.level}, not ${levels.join('/')}`);
}

function buildMeta() {
  const m = require('./a2meta');
  writeJson(path.join(ROOT, 'curriculum', 'A2.json'), {
    level: 'A2', title: LE(m.title), description: LE(m.desc), objectives: m.obj.map(LE),
  });
  console.log('curriculum/A2.json');
}

function buildGrammar(only) {
  const dir = path.join(__dirname, 'g');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    for (const g of [].concat(require(path.join(dir, f)))) {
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

/** ids defined in A1 and in A2 chapters before chNum; plus a map of ids defined in later A2 chapters */
function knownIds(chNum) {
  const known = new Set();
  const later = new Map();
  for (const f of fs.readdirSync(path.join(LESSONS, 'a1'))) vocabIn(path.join(LESSONS, 'a1', f)).forEach((i) => known.add(i));
  const a2 = path.join(LESSONS, 'a2');
  if (fs.existsSync(a2)) {
    for (const f of fs.readdirSync(a2).sort()) {
      const m = f.match(/^en-a2-c(\d\d)-l\d\d\.json$/);
      if (!m) continue;
      const c = Number(m[1]);
      if (c < chNum) vocabIn(path.join(a2, f)).forEach((i) => known.add(i));
      else if (c > chNum) vocabIn(path.join(a2, f)).forEach((i) => later.set(i, f));
    }
  }
  return { known, later };
}

function buildChapter(cc) {
  const chNum = Number(String(cc).replace(/\D/g, ''));
  const tag = pad(chNum);
  const file = path.join(__dirname, `c${tag}.js`);
  delete require.cache[require.resolve(file)];
  const src = require(file);
  const cid = `en-a2-c${tag}`;
  (src.grammar || []).forEach((g) => checkGrammarId(g, cid));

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
      gt.forEach((g) => checkGrammarId(g, `${cid}-l${pad(num)}`));
      const o = { id: `${cid}-l${pad(num)}`, order: num, kind: les.kind, title: LE(les.title) };
      if (les.tt) o.targetTitle = les.tt;
      o.objectives = (les.obj || []).map(LE);
      if (!o.objectives.length) throw new Error(`${o.id}: objectives missing`);
      o.grammarTopics = gt;
      o.estimatedMinutes = les.min || (les.kind === 'grammar' || les.kind === 'review' ? 15 : 12);
      return o;
    }),
  }));
  const allNums = units.flatMap((u) => u.lessons.map((l) => l.order));
  if (allNums.length !== 8) throw new Error(`${cid}: expected 8 lessons, got ${allNums.length}`);
  writeJson(path.join(ROOT, 'curriculum', 'A2', `c${tag}.json`), {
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
  const { known, later } = knownIds(chNum);
  let nv = 0; let ns = 0; let nx = 0;
  const types = {};
  for (const num of allNums) {
    const les = src.lessons[num];
    const id = `${cid}-l${pad(num)}`;
    const vocab = []; const review = [];
    for (const v of les.v || []) {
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
    if (les.g) {
      const [topicId, summary, ex] = les.g;
      checkGrammarId(topicId, id);
      out.grammarNote = { topicId, summary: L(summary), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })) };
    }
    if (les.c) out.culturalNote = L(les.c);
    out.exercises = les.x || [];
    for (const sx of out.sentences) if (sx.focus && !sx.t.includes(sx.focus)) throw new Error(`${id}: focus "${sx.focus}" not in "${sx.t}"`);
    for (const e of out.exercises) types[e.type] = (types[e.type] || 0) + 1;
    if (les.kind === 'review' && review.length < 10) console.log(`  ${id}: WARNING review lesson has only ${review.length} reviewVocabulary ids`);
    writeJson(path.join(LESSONS, 'a2', id + '.json'), out);
    nv += vocab.length; ns += out.sentences.length; nx += out.exercises.length;
  }
  console.log(`c${tag}: vocab ${nv}, sentences ${ns}, exercises ${nx}, types ${Object.keys(types).length}`);
  return nv;
}

const args = process.argv.slice(2);
if (args[0] === 'meta') buildMeta();
else if (args[0] === 'grammar') buildGrammar(args.slice(1).length ? args.slice(1) : null);
else if (args[0] === 'all') {
  buildMeta();
  buildGrammar(null);
  let total = 0;
  for (const f of fs.readdirSync(__dirname).filter((x) => /^c\d\d\.js$/.test(x)).sort()) total += buildChapter(f);
  console.log('A2 new vocabulary total:', total);
} else for (const a of args) buildChapter(a);
