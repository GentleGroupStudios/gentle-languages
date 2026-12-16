// node content/tr/_src/gen.js [--only c05]  -> writes content/tr/** from the compact sources in this folder.
// B1 curriculum files are hand-maintained and NOT regenerated here.
const fs = require('fs');
const path = require('path');
const { L, slug } = require('./h');
const ROOT = path.join(__dirname, '..');
const HERE = __dirname;
const CYR = /[Ѐ-ӿ]/;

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
  vocabulary: ['Learn and use the key words: {t}', 'Den wichtigsten Wortschatz lernen und anwenden: {t}', 'Naučiti i koristiti ključne riječi: {t}'],
  grammar: ['Understand and practise the structure: {t}', 'Die Struktur verstehen und üben: {t}', 'Razumjeti i uvježbati strukturu: {t}'],
  dialogue: ['Follow and take part in a conversation: {t}', 'Ein Gespräch verstehen und daran teilnehmen: {t}', 'Pratiti razgovor i učestvovati u njemu: {t}'],
  reading: ['Read and understand a text: {t}', 'Einen Text lesen und verstehen: {t}', 'Pročitati i razumjeti tekst: {t}'],
  listening: ['Listen and understand the main points: {t}', 'Zuhören und das Wichtigste verstehen: {t}', 'Slušati i razumjeti glavne informacije: {t}'],
  writing: ['Write a text for this situation: {t}', 'Einen Text für diese Situation schreiben: {t}', 'Napisati tekst za ovu situaciju: {t}'],
  speaking: ['Speak fluently and appropriately: {t}', 'Flüssig und angemessen sprechen: {t}', 'Govoriti tečno i primjereno: {t}'],
  culture: ['Explore culture and language use in Türkiye: {t}', 'Kultur und Sprachgebrauch in der Türkei entdecken: {t}', 'Upoznati kulturu i upotrebu jezika u Turskoj: {t}'],
  review: ['Review and consolidate the chapter: {t}', 'Das Kapitel wiederholen und festigen: {t}', 'Ponoviti i utvrditi poglavlje: {t}'],
};
const KMAP = { v: 'vocabulary', g: 'grammar', d: 'dialogue', r: 'reading', l: 'listening', w: 'writing', s: 'speaking', c: 'culture' };
const MIN = { A1: 10, A2: 12, B1: 15, B2: 15, C1: 18 };
const G = (x) => (x ? x.split(/\s+/).filter(Boolean).map((g) => (g.startsWith('tr-g-') ? g : 'tr-g-' + g)) : []);

// chapter: { t:'en // de // bs', tr, d, topic, o:[...], g:'ids', u:['en // de // bs|tr', ...], l:[ 'k|en // de // bs|tr|grammar ids', ..., 'x' ] }
function chapterOut(level, idx, c) {
  const lv = level.toLowerCase();
  const cid = `tr-${lv}-c${pad(idx + 1)}`;
  const per = c.l.length / 2;
  const cg = G(c.g);
  const lessons = c.l.map((l, i) => {
    let kind, title, tr, g;
    if (l === 'x') {
      kind = 'review'; const ct = L(c.t);
      title = `Review: ${ct.en} // Wiederholung: ${ct.de} // Ponavljanje: ${ct.bs}`; tr = 'Tekrar: ' + c.tr; g = cg;
    } else {
      const p = l.split('|'); kind = KMAP[p[0]] || p[0]; title = p[1]; tr = p[2]; g = G(p[3]);
      if (!p[3] && kind === 'grammar') g = cg;
    }
    const tt = L(title, tr);
    const k = KIND_OBJ[kind];
    return {
      id: `${cid}-l${pad(i + 1)}`, order: i + 1, kind, title: tt, targetTitle: tr,
      objectives: [{ en: k[0].replace('{t}', tt.en), de: k[1].replace('{t}', tt.de), bs: k[2].replace('{t}', tt.bs) }],
      grammarTopics: g, estimatedMinutes: MIN[level] + (kind === 'review' ? 5 : kind === 'grammar' ? 3 : 0),
    };
  });
  return {
    id: cid, order: idx + 1, title: L(c.t, c.tr), description: L(c.d), topic: c.topic,
    objectives: (c.o || [c.d]).map((x) => L(x)), grammarTopics: cg,
    units: c.u.map((u, ui) => {
      const [ut, utr] = u.split('|');
      return { id: `${cid}-u${ui + 1}`, order: ui + 1, title: L(ut, utr), lessons: lessons.slice(ui * per, (ui + 1) * per) };
    }),
  };
}

function genCurriculum() {
  const levels = require('./levels');
  for (const [level, meta] of Object.entries(levels)) {
    write(`curriculum/${level}.json`, { level, title: L(meta.t, meta.tr), description: L(meta.d), objectives: meta.o.map((x) => L(x)) });
    const file = path.join(HERE, `outline-${level.toLowerCase()}.js`);
    if (!fs.existsSync(file)) continue;
    const chapters = require(file);
    chapters.forEach((c, i) => {
      if (c.l.length % 2) throw new Error(`${level} c${i + 1}: odd lesson count`);
      write(`curriculum/${level}/c${pad(i + 1)}.json`, chapterOut(level, i, c));
    });
  }
}

// ------------------------------------------------------------- lessons
const vocabSeen = new Map();
let lessonCount = 0;
function genLessons() {
  const files = fs.readdirSync(HERE).filter((f) => /^c\d\d\.js$/.test(f)).sort();
  for (const f of files) {
    const cn = f.slice(1, 3);
    const mod = require(path.join(HERE, f));
    for (const [num, x] of Object.entries(mod)) {
      const id = `tr-a1-c${cn}-l${pad(num)}`;
      for (const it of x.v || []) {
        if (vocabSeen.has(it.id)) throw new Error(`dup vocab ${it.id} in ${id} (first ${vocabSeen.get(it.id)})`);
        vocabSeen.set(it.id, id);
      }
      const review = (x.r ? x.r.trim().split(/\s+/) : []).map((r) => (r.startsWith('tr-') ? r : 'tr-v-' + r));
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
      if (out.exercises.length < 2) throw new Error(`${id}: fewer than 2 exercises`);
      for (const st of out.sentences) if (st.focus && !st.t.includes(st.focus)) throw new Error(`focus "${st.focus}" not in "${st.t}" (${id})`);
      write(`lessons/a1/${id}.json`, out);
      lessonCount++;
    }
  }
}

// ------------------------------------------------------------- grammar
function genGrammar() {
  const dir = path.join(HERE, 'g');
  if (!fs.existsSync(dir)) return 0;
  let k = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const g = require(path.join(dir, f));
    const out = {
      id: g.id, targetLanguage: 'tr', level: g.level || 'A1', category: g.cat, title: L(g.t, g.tr), status: 'draft',
      explanation: { en: g.e.en, de: g.e.de, bs: g.e.bs },
      rules: (g.rules || []).map(([title, body, exs]) => ({ title: title.includes(' // ') ? L(title) : { en: title, de: title, bs: title }, body: L(body), examples: (exs || []).map(([t, tr]) => ({ t, translations: L(tr) })) })),
      commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
      exercises: g.x || [],
      related: (g.rel || '').split(/\s+/).filter(Boolean).map((r) => 'tr-g-' + r),
    };
    write(`grammar/${g.id}.json`, out);
    k++;
  }
  return k;
}

genCurriculum();
genLessons();
const gcount = genGrammar();
console.log(`ok: lessons ${lessonCount}, vocab ${vocabSeen.size}, grammar files ${gcount}`);
