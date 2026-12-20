// Build German C1 content from compact sources (same pattern as ../b2/build.js).
//   node build.js grammar [ids...]   -> grammar/de-g-*.json from g/*.js (level C1)
//   node build.js c01 c02 ...        -> lessons/c1/de-c1-cNN-lMM.json from cNN.js
//   node build.js all                -> grammar + every cNN.js present
//   node build.js stats              -> counts over lessons/c1
'use strict';
const fs = require('fs');
const path = require('path');
const { L } = require('../h');

const ROOT = path.join(__dirname, '..', '..');
const LESSONS = path.join(ROOT, 'lessons');
const OUT = path.join(LESSONS, 'c1');
const CYR = /[\u0400-\u04FF]/;

function writeJson(file, data) {
  const txt = JSON.stringify(data, null, 2) + '\n';
  if (CYR.test(txt)) throw new Error('Cyrillic characters in ' + file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, txt);
}

function buildGrammar(only) {
  const dir = path.join(__dirname, 'g');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    for (const g of [].concat(require(path.join(dir, f)))) {
      if (only && !only.includes(g.id)) continue;
      const out = {
        id: g.id,
        targetLanguage: 'de',
        level: g.level || 'C1',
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
      const gf = path.join(ROOT, 'grammar', g.id + '.json');
      if (fs.existsSync(gf) && JSON.parse(fs.readFileSync(gf, 'utf8')).level !== 'C1') throw new Error('refusing to overwrite non-C1 grammar ' + g.id);
      writeJson(gf, out);
      console.log('grammar', g.id, 'rules', out.rules.length, 'ex', out.exercises.length);
    }
  }
}

function lessonFiles(lv) {
  const d = path.join(LESSONS, lv);
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.json')).map((f) => path.join(d, f)) : [];
}

/** vocab ids + sentence texts defined before chapter chNum of C1 (A1-B2 always known) */
function knownBefore(chNum) {
  const ids = new Set();
  const sents = new Map();
  const add = (file) => {
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const v of d.vocabulary || []) ids.add(v.id);
    for (const s of d.sentences || []) sents.set(s.t.toLowerCase(), path.basename(file));
  };
  for (const lv of ['a1', 'a2', 'b1', 'b2']) for (const f of lessonFiles(lv)) add(f);
  for (const f of lessonFiles('c1')) {
    const m = path.basename(f).match(/^de-c1-c(\d\d)-l\d\d\.json$/);
    if (m && Number(m[1]) < chNum) add(f);
  }
  return { ids, sents };
}

function buildChapter(cc) {
  const chNum = Number(cc.replace(/\D/g, ''));
  const tag = String(chNum).padStart(2, '0');
  const src = require(path.join(__dirname, `c${tag}.js`));
  const bp = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum', 'C1', `c${tag}.json`), 'utf8'));
  const outline = new Map();
  for (const u of bp.units) for (const l of u.lessons) outline.set(l.order, l);
  const { ids: known, sents } = knownBefore(chNum);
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
    for (const sx of out.sentences) {
      if (sx.focus && !sx.t.includes(sx.focus)) throw new Error(`${id}: focus "${sx.focus}" not in "${sx.t}"`);
      const k = sx.t.toLowerCase();
      if (sents.has(k)) console.log(`  DUP SENTENCE ${id}: "${sx.t}" (also in ${sents.get(k)})`);
      sents.set(k, id);
    }
    out.exercises.forEach((e, i) => {
      if (e.archetype === 'cloze') {
        const nb = (e.text.match(/___/g) || []).length;
        if (nb !== e.blanks.length) throw new Error(`${id} ex${i}: ${nb} blanks vs ${e.blanks.length}`);
        e.blanks.forEach((b) => { if (b.options && !b.answers.some((a) => b.options.includes(a))) throw new Error(`${id} ex${i}: answer not in options`); });
      }
      if (e.archetype === 'choice') {
        const c = [].concat(e.correct);
        if (c.some((x) => x >= e.options.length)) throw new Error(`${id} ex${i}: correct out of range`);
        if (new Set(e.options.map((o) => JSON.stringify(o))).size !== e.options.length) throw new Error(`${id} ex${i}: duplicate options`);
      }
    });
    writeJson(path.join(OUT, id + '.json'), out);
    nv += vocab.length; ns += out.sentences.length; nx += out.exercises.length;
  }
  console.log(`c${tag}: vocab ${nv}, sentences ${ns}, exercises ${nx}`);
}

function stats() {
  let n = 0; let v = 0; let s = 0; let x = 0; let d = 0; let r = 0; let rq = 0;
  const types = new Map();
  for (const f of lessonFiles('c1')) {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    n++; v += j.vocabulary.length; s += j.sentences.length; x += j.exercises.length;
    if (j.dialogue) d++;
    if (j.reading) { r++; rq += j.reading.questions.length; }
    for (const e of j.exercises) types.set(e.type, (types.get(e.type) || 0) + 1);
  }
  const g = fs.readdirSync(path.join(ROOT, 'grammar')).filter((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'grammar', f), 'utf8')).level === 'C1');
  console.log({ lessons: n, vocab: v, sentences: s, exercises: x, dialogues: d, readings: r, readingQuestions: rq, exerciseTypes: types.size, grammarC1: g.length });
  console.log([...types].sort((a, b) => b[1] - a[1]).map(([k, c]) => `${k}:${c}`).join(' '));
}

const args = process.argv.slice(2);
if (args[0] === 'grammar') buildGrammar(args.slice(1).length ? args.slice(1) : null);
else if (args[0] === 'stats') stats();
else if (args[0] === 'all') {
  buildGrammar(null);
  for (const f of fs.readdirSync(__dirname).filter((x) => /^c\d\d\.js$/.test(x)).sort()) buildChapter(f.slice(0, 3));
} else for (const a of args) buildChapter(a);
