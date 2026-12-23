// node gen.js  -> writes content/bs/** from the compact sources in this folder
const fs = require('fs');
const path = require('path');
const { L, slug } = require('./h');
const ROOT = path.join(__dirname, '..');
const HERE = __dirname;
const CYR = /[\u0400-\u04FF]/;

// Guard: every generated item must stay a draft (AI-authored, awaiting native review).
function checkDraft(node, rel, p = '') {
  if (Array.isArray(node)) { node.forEach((x, i) => checkDraft(x, rel, p + '[' + i + ']')); return; }
  if (!node || typeof node !== 'object') return;
  for (const [k, val] of Object.entries(node)) {
    if (k === 'status' && val !== 'draft') throw new Error(`status "${val}" (only "draft" allowed) at ${rel} ${p}`);
    checkDraft(val, rel, p + '.' + k);
  }
}
function write(rel, obj) {
  checkDraft(obj, rel);
  if ((rel.startsWith('lessons/') || rel.startsWith('grammar/')) && obj.status !== 'draft') throw new Error(`missing draft status in ${rel}`);
  const json = JSON.stringify(obj, null, 2) + '\n';
  const m = json.match(CYR);
  if (m) throw new Error(`Cyrillic char ${m[0]} in ${rel}: …${json.slice(Math.max(0, m.index - 40), m.index + 10)}`);
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, json, 'utf8');
}
const pad = (n) => String(n).padStart(2, '0');

// ------------------------------------------------------------- curriculum
const KIND_OBJ = {
  vocabulary: ['Learn and use the key vocabulary: {t}', 'Den wichtigsten Wortschatz lernen und anwenden: {t}', 'Temel kelimeleri öğrenin ve kullanın: {t}'],
  grammar: ['Understand and practise the structure: {t}', 'Die Struktur verstehen und üben: {t}', 'Yapıyı anlayın ve alıştırma yapın: {t}'],
  dialogue: ['Follow and take part in a conversation: {t}', 'Ein Gespräch verstehen und daran teilnehmen: {t}', 'Bir konuşmayı anlayın ve konuşmaya katılın: {t}'],
  reading: ['Read and understand a text: {t}', 'Einen Text lesen und verstehen: {t}', 'Bir metni okuyun ve anlayın: {t}'],
  listening: ['Listen and understand the main points: {t}', 'Zuhören und das Wichtigste verstehen: {t}', 'Dinleyin ve ana noktaları anlayın: {t}'],
  writing: ['Write a text for this situation: {t}', 'Einen Text für diese Situation schreiben: {t}', 'Bu durum için bir metin yazın: {t}'],
  speaking: ['Speak fluently and appropriately: {t}', 'Flüssig und angemessen sprechen: {t}', 'Akıcı ve duruma uygun konuşun: {t}'],
  culture: ['Explore culture and usage in Bosnia and Herzegovina: {t}', 'Kultur und Sprachgebrauch in Bosnien und Herzegowina entdecken: {t}', 'Bosna-Hersek’te kültürü ve dil kullanımını keşfedin: {t}'],
  review: ['Review and consolidate the chapter: {t}', 'Das Kapitel wiederholen und festigen: {t}', 'Bölümü tekrar edin ve pekiştirin: {t}'],
};
const KMAP = { v: 'vocabulary', g: 'grammar', d: 'dialogue', r: 'reading', l: 'listening', w: 'writing', s: 'speaking', c: 'culture' };
const MIN = { A1: 10, A2: 12, B1: 14, B2: 15, C1: 16 };

function chapterOut(level, idx, c) {
  const lv = level.toLowerCase();
  const cid = `bs-${lv}-c${pad(idx + 1)}`;
  const per = c.l.length / 2;
  const lessons = c.l.map((l, i) => {
    let kind, title, bs, obj, g = [], mins;
    if (Array.isArray(l)) { [kind, title, bs, obj, g = [], mins] = l; }
    else if (l === 'x') { kind = 'review'; const ct = L(c.t); title = 'Review: ' + ct.en + ' // Wiederholung: ' + ct.de + ' // Tekrar: ' + ct.tr; bs = 'Ponavljanje: ' + c.bs; }
    else { const p = l.split('|'); kind = KMAP[p[0]] || p[0]; title = p[1]; bs = p[2]; }
    const tt = L(title, bs);
    const objective = obj ? L(obj) : (() => { const k = KIND_OBJ[kind]; return { en: k[0].replace('{t}', tt.en), de: k[1].replace('{t}', tt.de), tr: k[2].replace('{t}', tt.tr) }; })();
    return {
      id: `${cid}-l${pad(i + 1)}`, order: i + 1, kind, title: tt, targetTitle: bs, objectives: [objective],
      grammarTopics: g.length ? g : (Array.isArray(l) ? [] : (kind === 'grammar' || kind === 'review' ? (c.g || []) : [])), estimatedMinutes: mins || (MIN[level] + (kind === 'review' ? 2 : 0)),
    };
  });
  return {
    id: cid, order: idx + 1, title: L(c.t, c.bs), description: L(c.d), topic: c.topic,
    objectives: (c.o || [c.d]).map((x) => L(x)), grammarTopics: c.g || [],
    units: c.u.map((u, ui) => ({ id: `${cid}-u${ui + 1}`, order: ui + 1, title: L(u), lessons: lessons.slice(ui * per, (ui + 1) * per) })),
  };
}

function genCurriculum() {
  const levels = require('./levels');
  for (const [level, meta] of Object.entries(levels)) {
    write(`curriculum/${level}.json`, { level, title: L(meta.t, meta.bs), description: L(meta.d), objectives: meta.o.map((x) => L(x)) });
    const file = path.join(HERE, `outline-${level.toLowerCase()}.js`);
    if (!fs.existsSync(file)) continue;
    const chapters = require(file);
    chapters.forEach((c, i) => write(`curriculum/${level}/c${pad(i + 1)}.json`, chapterOut(level, i, c)));
  }
}

// ------------------------------------------------------------- lessons
const vocabSeen = new Map();
function genLevel(lv, dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => /^c\d\d\.js$/.test(f)).sort();
  for (const f of files) {
    const cn = f.slice(1, 3);
    const mod = require(path.join(dir, f));
    const chapterVocab = [];
    for (const [num, x] of Object.entries(mod)) {
      const id = `bs-${lv}-c${cn}-l${pad(num)}`;
      for (const it of x.v || []) {
        if (vocabSeen.has(it.id)) throw new Error(`dup vocab ${it.id} in ${id} (first ${vocabSeen.get(it.id)})`);
        vocabSeen.set(it.id, id);
        vocabItems.set(it.id, it);
        chapterVocab.push(it.id);
      }
      // r: '*' = all vocabulary introduced earlier in this chapter (review lessons)
      let review = x.r === '*' ? [...chapterVocab] : (x.r ? x.r.trim().split(/\s+/) : []).map((r) => (r.startsWith('bs-') ? r : 'bs-v-' + slug(r.replace(/-/g, ' '))));
      if (x.r2) review = review.concat(x.r2.trim().split(/\s+/).map((r) => (r.startsWith('bs-') ? r : 'bs-v-' + slug(r.replace(/-/g, ' ')))));
      for (const r of review) if (!vocabSeen.has(r)) unknownReview.push(`${r} (${id})`);
      const out = { id, status: 'draft', version: 1 };
      if (x.i) out.intro = L(x.i);
      out.vocabulary = x.v || [];
      out.reviewVocabulary = [...new Set(review)];
      out.sentences = x.s || [];
      if (x.d) out.dialogue = x.d;
      if (x.rd) out.reading = x.rd;
      if (x.g) out.grammarNote = x.g;
      if (x.c) out.culturalNote = L(x.c);
      out.exercises = [...(x.xm ? [autoMatch(chapterVocab, x.xm, id)] : []), ...(x.x || []), ...(x.xa ? autoEx(out.sentences, x.xa, id) : [])];
      for (const st of out.sentences) if (st.focus && !st.t.includes(st.focus)) throw new Error(`focus ${st.focus} not in ${st.t} (${id})`);
      write(`lessons/${lv}/${id}.json`, out);
      lessonCount[lv] = (lessonCount[lv] || 0) + 1;
    }
  }
}
// xm: n -> word_matching built from n vocabulary items of the chapter (evenly spread)
function autoMatch(ids, nPairs, lid) {
  const pool = ids.map((i) => vocabItems.get(i)).filter((v) => v.pos !== 'phrase' && v.t.length < 25);
  if (pool.length < 2) throw new Error('autoMatch: too few items in ' + lid);
  const step = pool.length / Math.min(nPairs, pool.length);
  const pick = []; for (let k = 0; k < Math.min(nPairs, pool.length); k++) pick.push(pool[Math.floor(k * step)]);
  return {
    type: 'word_matching', archetype: 'match',
    instruction: { en: 'Match the words from this chapter.', de: 'Ordne die Wörter aus diesem Kapitel zu.', tr: 'Bu bölümdeki kelimeleri eşleştirin.' },
    pairs: pick.map((v) => ({ left: v.t, right: { en: v.translations.en[0], de: v.translations.de[0], tr: v.translations.tr[0] } })),
  };
}
// xa: 'o0 t1 d2 r3 a0' -> exercises built from the lesson's sentences (B1+):
// o = word_ordering, t = translate_sentence, d = dictation, r = repeat_sentence, a = read_aloud
function autoEx(sents, spec, lid) {
  return spec.trim().split(/\s+/).map((tok) => {
    const k = tok[0]; const st = sents[Number(tok.slice(1))];
    if (!st) throw new Error('xa: no sentence ' + tok + ' in ' + lid);
    const tr0 = { en: st.translations.en[0], de: st.translations.de[0], tr: st.translations.tr[0] };
    const all = [st.t, ...(st.alt || [])];
    if (k === 'o') {
      const o = { type: 'word_ordering', archetype: 'order', question: { en: 'Put in order: “' + tr0.en + '”', de: 'Ordne: „' + tr0.de + '“', tr: 'Sıralayın: “' + tr0.tr + '”' }, items: st.t.split(' '), unit: 'word' };
      const key = (w) => [...w].sort().join('\u0001');
      const alts = (st.alt || []).filter((a) => key(a.split(' ')) === key(o.items));
      if (alts.length) o.alternatives = alts.map((a) => a.split(' '));
      return o;
    }
    if (k === 't') return { type: 'translate_sentence', archetype: 'input', question: { en: 'Translate: “' + tr0.en + '”', de: 'Übersetze: „' + tr0.de + '“', tr: 'Çevirin: “' + tr0.tr + '”' }, answers: all };
    if (k === 'd') return { type: 'dictation', archetype: 'input', instruction: { en: 'Listen and write what you hear.', de: 'Hör zu und schreib, was du hörst.', tr: 'Dinleyin ve duyduğunuzu yazın.' }, question: { en: 'Write the sentence you hear.', de: 'Schreib den Satz, den du hörst.', tr: 'Duyduğunuz cümleyi yazın.' }, answers: all, audioText: st.t };
    if (k === 'r') return { type: 'repeat_sentence', archetype: 'speak', instruction: { en: 'Listen and repeat.', de: 'Hör zu und sprich nach.', tr: 'Dinleyin ve tekrar edin.' }, text: st.t };
    if (k === 'a') return { type: 'read_aloud', archetype: 'speak', instruction: { en: 'Read aloud.', de: 'Lies laut vor.', tr: 'Sesli okuyun.' }, text: st.t };
    throw new Error('xa: unknown kind ' + tok + ' in ' + lid);
  });
}
const vocabItems = new Map();
const unknownReview = [];
const lessonCount = {};
function genLessons() {
  genLevel('a1', HERE);
  genLevel('a2', path.join(HERE, 'a2'));
  genLevel('b1', path.join(HERE, 'b1'));
  genLevel('b2', path.join(HERE, 'b2'));
  genLevel('c1', path.join(HERE, 'c1'));
}

// ------------------------------------------------------------- grammar
const grammarSeen = new Set();
function genGrammar() {
  for (const dir of [path.join(HERE, 'g'), path.join(HERE, 'a2', 'g'), path.join(HERE, 'b1', 'g'), path.join(HERE, 'b2', 'g'), path.join(HERE, 'c1', 'g')]) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const mod = require(path.join(dir, f));
    for (const g of Array.isArray(mod) ? mod : [mod]) {
    if (grammarSeen.has(g.id)) throw new Error('duplicate grammar topic ' + g.id);
    grammarSeen.add(g.id);
    const out = {
      id: g.id, targetLanguage: 'bs', level: g.level || 'A1', category: g.cat, title: L(g.t), status: 'draft',
      explanation: L(g.e),
      rules: (g.rules || []).map(([title, body, exs]) => ({ title: (typeof title === 'string' && !title.includes(' // ')) ? { en: title, de: title, tr: title } : L(title), body: L(body), examples: (exs || []).map(([t, tr]) => ({ t, translations: L(tr) })) })),
      commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
      exercises: g.x || [],
      related: g.rel || [],
    };
    write(`grammar/${g.id}.json`, out);
    }
  }
  }
}

genCurriculum();
genLessons();
if (unknownReview.length) throw new Error('unknown review vocabulary: ' + unknownReview.join(', '));
genGrammar();
console.log('ok, vocab:', vocabSeen.size, 'lessons:', JSON.stringify(lessonCount), 'grammar:', grammarSeen.size);
