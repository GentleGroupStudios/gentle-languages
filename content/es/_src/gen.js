// node gen.js  -> writes content/es/** (curriculum, lessons, grammar) from the compact sources in this folder.
// Plain Node: fs/path only. Guards: Cyrillic, status other than "draft", duplicate ids/sentences, crude words.
'use strict';
const fs = require('fs');
const path = require('path');
const { L, slug } = require('./h');
const ROOT = path.join(__dirname, '..');
const HERE = __dirname;
const CYR = /[\u0400-\u04FF\u0500-\u052F]/;
// Owner rule: no vulgar or crude words in any language (Spanish, English, German, Turkish, Bosnian).
const CRUDE = ['joder', 'jodido', 'coño', 'mierda', 'hostia', 'hostias', 'gilipollas', 'cabrón', 'cabron', 'puta', 'puto', 'carajo', 'pendejo',
  'chingar', 'verga', 'cojones', 'polla', 'capullo', 'zorra', 'fuck', 'fucking', 'shit', 'bitch', 'bastard', 'asshole', 'crap',
  'scheiße', 'scheisse', 'arschloch', 'fotze', 'verdammt', 'siktir', 'amk', 'orospu', 'piç', 'kurac', 'pička', 'picka', 'jebem', 'jebote',
  'govno', 'sranje', 'kreten', 'zajebancija', 'zajebavati', 'papke', 'otegnuti'];
const mkRe = (list) => new RegExp('(?<![\\p{L}])(' + list.join('|') + ')(?![\\p{L}])', 'iu');
const CRUDE_RE = mkRe(CRUDE);
// 'puta' / 'puto' are ordinary Bosnian word forms (genitive/dative of put = road), so they are only banned outside bs strings.
const CRUDE_BS_RE = mkRe(CRUDE.filter((w) => w !== 'puta' && w !== 'puto'));
function checkCrude(node, rel, lang) {
  if (typeof node === 'string') { const m = node.match(lang === 'bs' ? CRUDE_BS_RE : CRUDE_RE); if (m) throw new Error('crude word "' + m[1] + '" in ' + rel + ': ' + node); return; }
  if (Array.isArray(node)) { node.forEach((x) => checkCrude(x, rel, lang)); return; }
  if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) checkCrude(v, rel, ['en', 'de', 'tr', 'bs'].includes(k) ? k : lang);
}

function checkDraft(node, rel, p = '') {
  if (Array.isArray(node)) { node.forEach((x, i) => checkDraft(x, rel, p + '[' + i + ']')); return; }
  if (!node || typeof node !== 'object') return;
  for (const [k, val] of Object.entries(node)) {
    if (k === 'status' && val !== 'draft') throw new Error(`status "${val}" (only "draft" allowed) at ${rel} ${p}`);
    checkDraft(val, rel, p + '.' + k);
  }
}
const written = new Set();
function write(rel, obj) {
  if (written.has(rel)) throw new Error('file written twice (duplicate id?): ' + rel);
  written.add(rel);
  checkDraft(obj, rel);
  if ((rel.startsWith('lessons/') || rel.startsWith('grammar/')) && obj.status !== 'draft') throw new Error(`missing draft status in ${rel}`);
  const json = JSON.stringify(obj, null, 2) + '\n';
  let m = json.match(CYR);
  if (m) throw new Error(`Cyrillic char ${m[0]} in ${rel}: …${json.slice(Math.max(0, m.index - 40), m.index + 10)}`);
  checkCrude(obj, rel, 'es');
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, json, 'utf8');
}
const pad = (n) => String(n).padStart(2, '0');

// ------------------------------------------------------------- curriculum
const KIND_OBJ = {
  vocabulary: ['Learn and use the key vocabulary: {t}', 'Den wichtigsten Wortschatz lernen und anwenden: {t}', 'Temel kelimeleri öğrenin ve kullanın: {t}', 'Naučite i koristite ključne riječi: {t}'],
  grammar: ['Understand and practise the structure: {t}', 'Die Struktur verstehen und üben: {t}', 'Yapıyı anlayın ve alıştırma yapın: {t}', 'Razumite i uvježbajte strukturu: {t}'],
  dialogue: ['Follow and take part in a conversation: {t}', 'Ein Gespräch verstehen und daran teilnehmen: {t}', 'Bir konuşmayı anlayın ve konuşmaya katılın: {t}', 'Pratite razgovor i učestvujte u njemu: {t}'],
  reading: ['Read and understand a text: {t}', 'Einen Text lesen und verstehen: {t}', 'Bir metni okuyun ve anlayın: {t}', 'Pročitajte i razumite tekst: {t}'],
  listening: ['Listen and understand the main points: {t}', 'Zuhören und das Wichtigste verstehen: {t}', 'Dinleyin ve ana noktaları anlayın: {t}', 'Slušajte i razumite glavne tačke: {t}'],
  writing: ['Write a text for this situation: {t}', 'Einen Text für diese Situation schreiben: {t}', 'Bu durum için bir metin yazın: {t}', 'Napišite tekst za ovu situaciju: {t}'],
  speaking: ['Speak fluently and appropriately: {t}', 'Flüssig und angemessen sprechen: {t}', 'Akıcı ve duruma uygun konuşun: {t}', 'Govorite tečno i primjereno: {t}'],
  culture: ['Explore culture and language use in Spain and Latin America: {t}', 'Kultur und Sprachgebrauch in Spanien und Lateinamerika entdecken: {t}', 'İspanya ve Latin Amerika’da kültürü ve dil kullanımını keşfedin: {t}', 'Upoznajte kulturu i upotrebu jezika u Španiji i Latinskoj Americi: {t}'],
  review: ['Review and consolidate the chapter: {t}', 'Das Kapitel wiederholen und festigen: {t}', 'Bölümü tekrar edin ve pekiştirin: {t}', 'Ponovite i utvrdite poglavlje: {t}'],
};
const KMAP = { v: 'vocabulary', g: 'grammar', d: 'dialogue', r: 'reading', l: 'listening', w: 'writing', s: 'speaking', c: 'culture' };
const MIN = { A1: 10, A2: 12, B1: 14, B2: 15, C1: 16 };
// Lessons per chapter (2 units each, the last lesson is the review): A1/A2 8 (4 + 4), B1/B2 10 (5 + 5), as in the other languages.
const PER_CHAPTER = { A1: 8, A2: 8, B1: 10, B2: 10, C1: 10 };
const lessonKinds = new Map();

function chapterOut(level, idx, c) {
  const lv = level.toLowerCase();
  const cid = `es-${lv}-c${pad(idx + 1)}`;
  const need = PER_CHAPTER[level];
  if (!need) throw new Error('no lesson count defined for level ' + level);
  if (c.l.length !== need) throw new Error(cid + ' needs ' + need + ' lessons');
  if (c.l[need - 1] !== 'x') throw new Error(cid + ': the last lesson must be the review (x)');
  const per = c.l.length / 2;
  const ct = L(c.t);
  const lessons = c.l.map((l, i) => {
    let kind, title, es, g = [];
    if (l === 'x') {
      kind = 'review'; es = 'Repaso: ' + c.es;
      title = { en: 'Review: ' + ct.en, de: 'Wiederholung: ' + ct.de, tr: 'Tekrar: ' + ct.tr, bs: 'Ponavljanje: ' + ct.bs };
      g = c.g || [];
    } else {
      const p = l.split('|');
      kind = KMAP[p[0]] || p[0]; title = L(p[1]); es = p[2];
      if (p[3]) g = p[3].split(' ').filter(Boolean).map((y) => 'es-g-' + y);
    }
    const k = KIND_OBJ[kind];
    const objective = { en: k[0].replace('{t}', title.en), de: k[1].replace('{t}', title.de), tr: k[2].replace('{t}', title.tr), bs: k[3].replace('{t}', title.bs) };
    const id = `${cid}-l${pad(i + 1)}`;
    lessonKinds.set(id, kind);
    return {
      id, order: i + 1, kind, title, targetTitle: es, objectives: [objective],
      grammarTopics: g, estimatedMinutes: MIN[level] + (kind === 'review' ? 2 : 0),
    };
  });
  return {
    id: cid, order: idx + 1, title: ct, description: L(c.d), topic: c.topic,
    objectives: (c.o || [c.d]).map((x) => L(x)), grammarTopics: c.g || [],
    units: c.u.map((u, ui) => ({ id: `${cid}-u${ui + 1}`, order: ui + 1, title: L(u), lessons: lessons.slice(ui * per, (ui + 1) * per) })),
  };
}

function genCurriculum() {
  const levels = require('./levels');
  for (const [level, meta] of Object.entries(levels)) {
    write(`curriculum/${level}.json`, { level, title: L(meta.t), description: L(meta.d), objectives: meta.o.map((x) => L(x)) });
    const file = path.join(HERE, `outline-${level.toLowerCase()}.js`);
    if (!fs.existsSync(file)) continue;
    const chapters = require(file);
    chapters.forEach((c, i) => write(`curriculum/${level}/c${pad(i + 1)}.json`, chapterOut(level, i, c)));
  }
}

// ------------------------------------------------------------- lessons
const vocabSeen = new Map();
const vocabItems = new Map();
const sentenceSeen = new Map();
const unknownReview = [];
const lessonCount = {};
const typeCount = {};
const toId = (r) => (r.startsWith('es-') ? r : 'es-v-' + slug(r.replace(/-/g, ' ')));

function genLevel(lv, dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => /^c\d\d\.js$/.test(f)).sort();
  for (const f of files) {
    const cn = f.slice(1, 3);
    const mod = require(path.join(dir, f));
    const chapterVocab = [];
    for (const [num, x] of Object.entries(mod)) {
      const id = `es-${lv}-c${cn}-l${pad(num)}`;
      if (!lessonKinds.has(id)) throw new Error('lesson not in outline: ' + id);
      for (const it of x.v || []) {
        if (vocabSeen.has(it.id)) throw new Error(`dup vocab ${it.id} in ${id} (first ${vocabSeen.get(it.id)})`);
        vocabSeen.set(it.id, id);
        vocabItems.set(it.id, it);
        chapterVocab.push(it.id);
      }
      // r: '*' = all vocabulary introduced earlier in this chapter (review lessons); else space-separated slugs
      let review = x.r === '*' ? chapterVocab.filter((v) => !(x.v || []).some((n) => n.id === v)) : (x.r ? x.r.trim().split(/\s+/) : []).map(toId);
      if (x.r2) review = review.concat(x.r2.trim().split(/\s+/).map(toId));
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
      out.exercises = [
        ...(x.xm ? [autoMatch(x.xmAll ? [...chapterVocab] : out.vocabulary.map((v) => v.id).concat(out.reviewVocabulary), x.xm, id)] : []),
        ...(x.xg ? autoArticle(out.vocabulary.concat(out.reviewVocabulary.map((r) => vocabItems.get(r))), x.xg, id) : []),
        ...(x.x || []),
        ...(x.xa ? autoEx(out.sentences, x.xa, id) : []),
      ];
      for (const st of out.sentences) {
        if (st.focus && !st.t.includes(st.focus)) throw new Error(`focus "${st.focus}" not in "${st.t}" (${id})`);
        const key = st.t.toLocaleLowerCase('es');
        if (sentenceSeen.has(key)) throw new Error(`repeated sentence "${st.t}" in ${id} (first ${sentenceSeen.get(key)})`);
        sentenceSeen.set(key, id);
      }
      if (out.exercises.length < 2) throw new Error('fewer than 2 explicit exercises in ' + id);
      for (const e of out.exercises) typeCount[e.type] = (typeCount[e.type] || 0) + 1;
      if (out.reading) for (const qq of out.reading.questions) typeCount['(reading) ' + qq.type] = (typeCount['(reading) ' + qq.type] || 0) + 1;
      write(`lessons/${lv}/${id}.json`, out);
      lessonCount[lv] = (lessonCount[lv] || 0) + 1;
    }
  }
}
const INS_MATCH = { en: 'Match the Spanish words with their meanings.', de: 'Ordne die spanischen Wörter ihrer Bedeutung zu.', tr: 'İspanyolca kelimeleri anlamlarıyla eşleştirin.', bs: 'Povežite španske riječi s njihovim značenjem.' };
// xm: n -> word_matching from n vocabulary items (lesson + review items, or the whole chapter with xmAll)
function autoMatch(ids, nPairs, lid) {
  const pool = ids.map((i) => vocabItems.get(i)).filter((v) => v && v.pos !== 'phrase' && v.t.length < 25);
  if (pool.length < 3) throw new Error('autoMatch: too few items in ' + lid);
  const k = Math.min(nPairs, pool.length);
  const step = pool.length / k;
  const pick = []; for (let i = 0; i < k; i++) pick.push(pool[Math.floor(i * step)]);
  return {
    type: 'word_matching', archetype: 'match', instruction: INS_MATCH,
    pairs: pick.map((v) => ({ left: v.t, right: { en: v.translations.en[0], de: v.translations.de[0], tr: v.translations.tr[0], bs: v.translations.bs[0] } })),
  };
}
// xg: n -> up to n article_selection exercises (el / la) for the nouns of the lesson
function autoArticle(items, nMax, lid) {
  const nouns = items.filter((v) => v && v.pos === 'noun' && v.gender && v.plural && !/\s/.test(v.t) && !(v.notes && /^Always plural/.test(v.notes.en))).slice(0, nMax);
  if (!nouns.length) throw new Error('xg: no nouns in ' + lid);
  return nouns.map((v) => {
    // nouns starting with stressed a-/ha- take "el" in the singular although they are feminine (el agua)
    const stressedA = v.notes && /el agua|stressed a|betontes a/.test(v.notes.en + v.notes.de);
    const correct = v.gender === 'm' || stressedA ? 0 : 1;
    return {
      archetype: 'choice', type: 'article_selection', question: '___ ' + v.t,
      options: ['el', 'la'], correct,
      instruction: { en: 'Choose the article.', de: 'Wähle den Artikel.', tr: 'Artikeli seçin.', bs: 'Izaberite član.' },
      explanation: { en: `${v.t} (${v.translations.en[0]}) is ${v.gender === 'm' ? 'masculine' : 'feminine'}.`, de: `${v.t} (${v.translations.de[0]}) ist ${v.gender === 'm' ? 'maskulin' : 'feminin'}.`, tr: `${v.t} (${v.translations.tr[0]}) ${v.gender === 'm' ? 'eril' : 'dişil'} bir isimdir.`, bs: `${v.t} (${v.translations.bs[0]}) je ${v.gender === 'm' ? 'muškog' : 'ženskog'} roda.` },
    };
  });
}
// xa: 'o0 t1 d2 r3 a0 l4' -> exercises built from the lesson's sentences:
// o = word_ordering, t = translate_sentence, d = dictation, r = repeat_sentence, a = read_aloud, l = listen_type
function autoEx(sents, spec, lid) {
  return spec.trim().split(/\s+/).map((tok) => {
    const k = tok[0]; const st = sents[Number(tok.slice(1))];
    if (!st) throw new Error('xa: no sentence ' + tok + ' in ' + lid);
    const tr0 = { en: st.translations.en[0], de: st.translations.de[0], tr: st.translations.tr[0], bs: st.translations.bs[0] };
    const all = [st.t, ...(st.alt || [])];
    if (k === 'o') {
      const o = { type: 'word_ordering', archetype: 'order', question: { en: 'Put in order: “' + tr0.en + '”', de: 'Ordne: „' + tr0.de + '“', tr: 'Sıralayın: “' + tr0.tr + '”', bs: 'Poredajte: „' + tr0.bs + '“' }, items: st.t.split(' '), unit: 'word' };
      const key = (w) => [...w].sort().join('\u0001');
      const alts = (st.alt || []).filter((a) => key(a.split(' ')) === key(o.items));
      if (alts.length) o.alternatives = alts.map((a) => a.split(' '));
      return o;
    }
    if (k === 't') return { type: 'translate_sentence', archetype: 'input', question: { en: 'Translate into Spanish: “' + tr0.en + '”', de: 'Übersetze ins Spanische: „' + tr0.de + '“', tr: 'İspanyolcaya çevirin: “' + tr0.tr + '”', bs: 'Prevedite na španski: „' + tr0.bs + '“' }, answers: all };
    if (k === 'd') return { type: 'dictation', archetype: 'input', instruction: { en: 'Listen and write what you hear.', de: 'Hör zu und schreib, was du hörst.', tr: 'Dinleyin ve duyduğunuzu yazın.', bs: 'Slušajte i napišite šta čujete.' }, question: { en: 'Write the sentence you hear.', de: 'Schreib den Satz, den du hörst.', tr: 'Duyduğunuz cümleyi yazın.', bs: 'Napišite rečenicu koju čujete.' }, answers: all, audioText: st.t };
    if (k === 'l') return { type: 'listen_type', archetype: 'input', instruction: { en: 'Listen and type the sentence.', de: 'Hör zu und tippe den Satz.', tr: 'Dinleyin ve cümleyi yazın.', bs: 'Slušajte i otkucajte rečenicu.' }, question: { en: 'What do you hear?', de: 'Was hörst du?', tr: 'Ne duyuyorsunuz?', bs: 'Šta čujete?' }, answers: all, audioText: st.t };
    if (k === 'r') return { type: 'repeat_sentence', archetype: 'speak', instruction: { en: 'Listen and repeat.', de: 'Hör zu und sprich nach.', tr: 'Dinleyin ve tekrar edin.', bs: 'Slušajte i ponovite.' }, text: st.t };
    if (k === 'a') return { type: 'read_aloud', archetype: 'speak', instruction: { en: 'Read aloud.', de: 'Lies laut vor.', tr: 'Sesli okuyun.', bs: 'Pročitajte naglas.' }, text: st.t };
    throw new Error('xa: unknown kind ' + tok + ' in ' + lid);
  });
}

// ------------------------------------------------------------- grammar
const grammarSeen = new Set();
function genGrammar() {
  const dir = path.join(HERE, 'g');
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const mod = require(path.join(dir, f));
    for (const g of Array.isArray(mod) ? mod : [mod]) {
      if (grammarSeen.has(g.id)) throw new Error('duplicate grammar topic ' + g.id);
      grammarSeen.add(g.id);
      const out = {
        id: g.id, targetLanguage: 'es', level: g.level || 'A1', category: g.cat, title: L(g.t), status: 'draft',
        explanation: L(g.e),
        rules: (g.rules || []).map(([title, body, exs]) => ({ title: L(title), body: L(body), examples: (exs || []).map(([t, tr]) => ({ t, translations: L(tr) })) })),
        commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong, right, explanation: L(e) })),
        exercises: g.x || [],
        related: g.rel || [],
      };
      write(`grammar/${g.id}.json`, out);
    }
  }
}

// clean generated folders (only generated JSON inside content/es) so renamed ids leave no stale files
for (const d of ['curriculum', 'lessons', 'grammar']) {
  const abs = path.join(ROOT, d);
  if (!fs.existsSync(abs)) continue;
  const walk = (p) => { for (const e of fs.readdirSync(p, { withFileTypes: true })) { const f = path.join(p, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.json')) fs.unlinkSync(f); } };
  walk(abs);
}
genCurriculum();
genLevel('a1', HERE);
genLevel('a2', path.join(HERE, 'a2'));
genLevel('b1', path.join(HERE, 'b1'));
genLevel('b2', path.join(HERE, 'b2'));
genLevel('c1', path.join(HERE, 'c1'));
if (unknownReview.length) throw new Error('unknown review vocabulary: ' + unknownReview.join(', '));
genGrammar();
const missing = [...lessonKinds.keys()].filter((id) => !fs.existsSync(path.join(ROOT, 'lessons', id.split('-')[1], id + '.json')));
console.log('ok, vocab:', vocabSeen.size, 'sentences:', sentenceSeen.size, 'lessons:', JSON.stringify(lessonCount), 'grammar:', grammarSeen.size,
  'exercise types:', Object.keys(typeCount).filter((t) => !t.startsWith('(')).length);
if (process.argv.includes('--types')) console.log(JSON.stringify(typeCount, null, 1));
if (missing.length) console.log('lessons not yet written:', missing.length);
