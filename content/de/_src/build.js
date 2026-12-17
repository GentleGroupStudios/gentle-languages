// Build German B1 content from compact sources.
//   node build.js grammar            -> grammar/de-g-*.json from g/*.js
//   node build.js c01 c02 ...        -> lessons/b1/de-b1-cNN-lMM.json from cNN.js
'use strict';
const fs = require('fs');
const path = require('path');
const { L } = require('./h');

const ROOT = path.join(__dirname, '..');
const LESSONS = path.join(ROOT, 'lessons');
const CYR = /[Ѐ-ӿ]/;

function writeJson(file, data) {
  const txt = JSON.stringify(data, null, 2) + '\n';
  if (CYR.test(txt)) throw new Error('Cyrillic characters in ' + file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, txt);
}

function buildGrammar(only) {
  const dir = path.join(__dirname, 'g');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
   for (const g of [].concat(require(path.join(dir, f)))) {
    if (only && !only.includes(g.id)) continue;
    const out = {
      id: g.id,
      targetLanguage: 'de',
      level: g.level || 'B1',
      category: g.cat,
      title: L(g.title),
      status: 'draft',
      explanation: g.exp,
      rules: (g.rules || []).map(([title, body, ex]) => ({
        title: L(title), body: L(body), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })),
      })),
      commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
      exercises: g.x || [],
      related: g.rel || [],
    };
    for (const k of ['en', 'tr', 'bs']) if (!out.explanation[k]) throw new Error(g.id + ' explanation missing ' + k);
    writeJson(path.join(ROOT, 'grammar', g.id + '.json'), out);
    console.log('grammar', g.id, 'rules', out.rules.length, 'ex', out.exercises.length);
   }
  }
}

function knownIdsBefore(chNum) {
  const ids = new Set();
  const add = (file) => { const d = JSON.parse(fs.readFileSync(file, 'utf8')); for (const v of d.vocabulary || []) ids.add(v.id); };
  for (const lv of ['a1', 'a2']) for (const f of fs.readdirSync(path.join(LESSONS, lv))) add(path.join(LESSONS, lv, f));
  const b1 = path.join(LESSONS, 'b1');
  if (fs.existsSync(b1)) for (const f of fs.readdirSync(b1)) {
    const m = f.match(/^de-b1-c(\d\d)-l\d\d\.json$/);
    if (m && Number(m[1]) < chNum) add(path.join(b1, f));
  }
  return ids;
}

function buildChapter(cc) {
  const chNum = Number(cc.replace(/\D/g, ''));
  const tag = String(chNum).padStart(2, '0');
  const src = require(path.join(__dirname, `c${tag}.js`));
  const bp = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum', 'B1', `c${tag}.json`), 'utf8'));
  const outline = new Map();
  for (const u of bp.units) for (const l of u.lessons) outline.set(l.order, l);
  const known = knownIdsBefore(chNum);
  let nv = 0; let ns = 0; let nx = 0;
  for (const [num, ol] of outline) {
    const les = src[num];
    if (!les) { console.warn('  MISSING lesson', ol.id); continue; }
    const id = ol.id;
    const vocab = []; const review = [];
    for (const v of les.v || []) {
      if (known.has(v.id)) { review.push(v.id); console.log(`  ${id}: ${v.id} already defined -> review`); continue; }
      vocab.push(v); known.add(v.id);
    }
    const rv = typeof les.r === 'string' ? les.r.split(/\s+/).filter(Boolean) : (les.r || []);
    for (const r of rv) {
      const rid = r.startsWith('de-v-') ? r : 'de-v-' + r;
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
      out.grammarNote = { topicId, summary: L(summary), examples: (ex || []).map(([t, tr]) => ({ t, translations: L(tr) })) };
    }
    if (les.c) out.culturalNote = L(les.c);
    out.exercises = les.x || [];
    for (const sx of out.sentences) if (sx.focus && !sx.t.includes(sx.focus)) throw new Error(`${id}: focus "${sx.focus}" not in "${sx.t}"`);
    writeJson(path.join(LESSONS, 'b1', id + '.json'), out);
    nv += vocab.length; ns += out.sentences.length; nx += out.exercises.length;
  }
  console.log(`c${tag}: vocab ${nv}, sentences ${ns}, exercises ${nx}`);
}

const args = process.argv.slice(2);
if (args[0] === 'grammar') buildGrammar(args.slice(1).length ? args.slice(1) : null);
else for (const a of args) buildChapter(a);
