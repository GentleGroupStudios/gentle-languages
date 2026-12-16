// node gen.js  -> writes content/bs/** from the compact sources in this folder
const fs = require('fs');
const path = require('path');
const { L, slug } = require('./h');
const ROOT = path.join(__dirname, '..');
const HERE = __dirname;
const CYR = /[\u0400-\u04FF]/;

function write(rel, obj) {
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
function genLessons() {
  const files = fs.readdirSync(HERE).filter((f) => /^c\d\d\.js$/.test(f)).sort();
  for (const f of files) {
    const cn = f.slice(1, 3);
    const mod = require(path.join(HERE, f));
    for (const [num, x] of Object.entries(mod)) {
      const id = `bs-a1-c${cn}-l${pad(num)}`;
      for (const it of x.v || []) {
        if (vocabSeen.has(it.id)) throw new Error(`dup vocab ${it.id} in ${id} (first ${vocabSeen.get(it.id)})`);
        vocabSeen.set(it.id, id);
      }
      const review = (x.r ? x.r.trim().split(/\s+/) : []).map((r) => (r.startsWith('bs-') ? r : 'bs-v-' + slug(r.replace(/-/g, ' '))));
      for (const r of review) if (!vocabSeen.has(r)) throw new Error(`review ${r} unknown in ${id}`);
      const out = { id, status: 'draft', version: 1 };
      if (x.i) out.intro = L(x.i);
      out.vocabulary = x.v || [];
      out.reviewVocabulary = review;
      out.sentences = x.s || [];
      if (x.d) out.dialogue = x.d;
      if (x.rd) out.reading = x.rd;
      if (x.g) out.grammarNote = x.g;
      if (x.c) out.culturalNote = L(x.c);
      out.exercises = x.x || [];
      for (const st of out.sentences) if (st.focus && !st.t.includes(st.focus)) throw new Error(`focus ${st.focus} not in ${st.t} (${id})`);
      write(`lessons/a1/${id}.json`, out);
    }
  }
}

// ------------------------------------------------------------- grammar
function genGrammar() {
  const dir = path.join(HERE, 'g');
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const g = require(path.join(dir, f));
    const out = {
      id: g.id, targetLanguage: 'bs', level: g.level || 'A1', category: g.cat, title: L(g.t), status: 'draft',
      explanation: L(g.e),
      rules: (g.rules || []).map(([title, body, exs]) => ({ title: L(title), body: L(body), examples: (exs || []).map(([t, tr]) => ({ t, translations: L(tr) })) })),
      commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
      exercises: g.x || [],
      related: g.rel || [],
    };
    write(`grammar/${g.id}.json`, out);
  }
}

genCurriculum();
genLessons();
genGrammar();
console.log('ok, vocab:', vocabSeen.size);
