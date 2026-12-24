// node gen.js  -> writes content/fr/** (curriculum, lessons, grammar) from the compact sources in this folder.
// Plain Node: fs/path only (no network, no child processes, no environment variables).
// Guards: Cyrillic, status other than "draft", duplicate ids/sentences, crude words, 5-part L10n strings (in h.js),
// focus substring, unknown review ids, allowed reading question types and genres (in h.js),
// exercise type known and used with the archetype that packages/shared-types/src/exercise-types.ts requires,
// no placeholder translations ("…" / "..." alone) in any language.
'use strict';
const fs = require('fs');
const path = require('path');
const { L, slug, LANGS } = require('./h');
const ROOT = path.join(__dirname, '..');
const HERE = __dirname;
// type -> archetype map, read as text from the shared types (same rule as scripts/content/validate.ts)
const ARCH = {};
for (const m of fs.readFileSync(path.join(ROOT, '..', '..', 'packages', 'shared-types', 'src', 'exercise-types.ts'), 'utf8').matchAll(/^\s*([a-z_]+): \{ archetype: '([a-z]+)'/gm)) ARCH[m[1]] = m[2];
function checkArch(exs, where) {
  exs.forEach((e, i) => {
    if (!ARCH[e.type]) throw new Error(`unknown exercise type ${e.type} (${where} exercises[${i}])`);
    if (ARCH[e.type] !== e.archetype) throw new Error(`type ${e.type} requires archetype ${ARCH[e.type]}, got ${e.archetype} (${where} exercises[${i}])`);
  });
}
const CYR = /[\u0400-\u04FF\u0500-\u052F]/;
// Owner rule: no vulgar or crude words in any language (French, English, German, Turkish, Bosnian, Spanish).
const CRUDE = ['merde', 'putain', 'connard', 'connasse', 'salope', 'salaud', 'enculé', 'encule', 'bordel', 'chiant', 'chiante', 'emmerder', 'foutu',
  'foutre', 'couilles', 'niquer', 'nique', 'pute', 'bougre', 'crétin', 'débile', 'ta gueule', 'gueule',
  'joder', 'jodido', 'coño', 'mierda', 'hostia', 'hostias', 'gilipollas', 'cabrón', 'cabron', 'puta', 'puto', 'carajo', 'pendejo',
  'chingar', 'verga', 'cojones', 'polla', 'capullo', 'zorra', 'fuck', 'fucking', 'shit', 'bitch', 'bastard', 'asshole', 'crap',
  'scheiße', 'scheisse', 'arschloch', 'fotze', 'verdammt', 'siktir', 'amk', 'orospu', 'piç', 'kurac', 'pička', 'picka', 'jebem', 'jebote',
  'govno', 'sranje', 'kreten', 'zajebancija', 'zajebavati'];
// Words that are crude in French but ordinary in another language: only banned in French strings.
const CRUDE_FR_ONLY = ['con', 'conne', 'cons', 'bite', 'chier', 'cul'];
const mkRe = (list) => new RegExp('(?<![\\p{L}])(' + list.join('|') + ')(?![\\p{L}])', 'iu');
const CRUDE_FR_RE = mkRe([...CRUDE, ...CRUDE_FR_ONLY]);
const CRUDE_RE = mkRe(CRUDE);
// 'puta' / 'puto' are ordinary Bosnian word forms (genitive/dative of put = road), so they are only banned outside bs strings.
const CRUDE_BS_RE = mkRe(CRUDE.filter((w) => w !== 'puta' && w !== 'puto'));
// Harmless words that contain a listed form after a hyphen (false positives), removed before the check.
const CRUDE_ALLOW = /pique-niqu/giu;
function checkCrude(node, rel, lang) {
  if (typeof node === 'string') {
    node = node.replace(CRUDE_ALLOW, '');
    const re = lang === 'bs' ? CRUDE_BS_RE : lang === 'fr' ? CRUDE_FR_RE : CRUDE_RE;
    const m = node.match(re); if (m) throw new Error('crude word "' + m[1] + '" in ' + rel + ': ' + node); return;
  }
  if (Array.isArray(node)) { node.forEach((x) => checkCrude(x, rel, lang)); return; }
  if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) checkCrude(v, rel, LANGS.includes(k) ? k : lang);
}
// Every localized map must carry all five languages (en, de, tr, bs, es).
function checkL10n(node, rel, p = '') {
  if (Array.isArray(node)) { node.forEach((x, i) => checkL10n(x, rel, p + '[' + i + ']')); return; }
  if (!node || typeof node !== 'object') return;
  const keys = Object.keys(node);
  if (keys.length && keys.every((k) => [...LANGS, 'fr'].includes(k))) {
    const miss = LANGS.filter((l) => !(l in node));
    if (miss.length) throw new Error(`L10n map without ${miss.join(',')} at ${rel} ${p}`);
    // placeholder guard: a translation must not be only "…" / "..." (or empty)
    for (const [k, val] of Object.entries(node)) for (const x of [].concat(val)) if (typeof x === 'string' && /^[\s.…]*$/.test(x)) throw new Error(`placeholder translation "${x}" (${k}) at ${rel} ${p}`);
    return;
  }
  for (const [k, v] of Object.entries(node)) if (k !== 'forms') checkL10n(v, rel, p + '.' + k);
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
  checkL10n(obj, rel);
  const json = JSON.stringify(obj, null, 2) + '\n';
  const m = json.match(CYR);
  if (m) throw new Error(`Cyrillic char ${m[0]} in ${rel}: …${json.slice(Math.max(0, m.index - 40), m.index + 10)}`);
  checkCrude(obj, rel, 'fr');
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, json, 'utf8');
}
const pad = (n) => String(n).padStart(2, '0');

// ------------------------------------------------------------- curriculum
const KIND_OBJ = {
  vocabulary: ['Learn and use the key vocabulary: {t}', 'Den wichtigsten Wortschatz lernen und anwenden: {t}', 'Temel kelimeleri öğrenin ve kullanın: {t}', 'Naučite i koristite ključne riječi: {t}', 'Aprender y usar el vocabulario clave: {t}'],
  grammar: ['Understand and practise the structure: {t}', 'Die Struktur verstehen und üben: {t}', 'Yapıyı anlayın ve alıştırma yapın: {t}', 'Razumite i uvježbajte strukturu: {t}', 'Entender y practicar la estructura: {t}'],
  dialogue: ['Follow and take part in a conversation: {t}', 'Ein Gespräch verstehen und daran teilnehmen: {t}', 'Bir konuşmayı anlayın ve konuşmaya katılın: {t}', 'Pratite razgovor i učestvujte u njemu: {t}', 'Seguir una conversación y participar en ella: {t}'],
  reading: ['Read and understand a text: {t}', 'Einen Text lesen und verstehen: {t}', 'Bir metni okuyun ve anlayın: {t}', 'Pročitajte i razumite tekst: {t}', 'Leer y entender un texto: {t}'],
  listening: ['Listen and understand the main points: {t}', 'Zuhören und das Wichtigste verstehen: {t}', 'Dinleyin ve ana noktaları anlayın: {t}', 'Slušajte i razumite glavne tačke: {t}', 'Escuchar y entender lo esencial: {t}'],
  writing: ['Write a text for this situation: {t}', 'Einen Text für diese Situation schreiben: {t}', 'Bu durum için bir metin yazın: {t}', 'Napišite tekst za ovu situaciju: {t}', 'Escribir un texto para esta situación: {t}'],
  speaking: ['Speak fluently and appropriately: {t}', 'Flüssig und angemessen sprechen: {t}', 'Akıcı ve duruma uygun konuşun: {t}', 'Govorite tečno i primjereno: {t}', 'Hablar con fluidez y de forma adecuada: {t}'],
  culture: ['Explore culture and language use in France and the French-speaking world: {t}', 'Kultur und Sprachgebrauch in Frankreich und in der frankophonen Welt entdecken: {t}', 'Fransa’da ve Fransızca konuşulan dünyada kültürü ve dil kullanımını keşfedin: {t}', 'Upoznajte kulturu i upotrebu jezika u Francuskoj i frankofonom svijetu: {t}', 'Descubrir la cultura y el uso de la lengua en Francia y en el mundo francófono: {t}'],
  review: ['Review and consolidate the chapter: {t}', 'Das Kapitel wiederholen und festigen: {t}', 'Bölümü tekrar edin ve pekiştirin: {t}', 'Ponovite i utvrdite poglavlje: {t}', 'Repasar y consolidar el capítulo: {t}'],
};
const KMAP = { v: 'vocabulary', g: 'grammar', d: 'dialogue', r: 'reading', l: 'listening', w: 'writing', s: 'speaking', c: 'culture' };
const MIN = { A1: 10, A2: 12, B1: 14, B2: 15, C1: 16 };
// Lessons per chapter (2 units each, the last lesson is the review), as in the other languages.
const PER_CHAPTER = { A1: 8, A2: 8, B1: 10, B2: 10, C1: 10 };
const lessonKinds = new Map();
const REVIEW_T = { en: 'Review: ', de: 'Wiederholung: ', tr: 'Tekrar: ', bs: 'Ponavljanje: ', es: 'Repaso: ' };

function chapterOut(level, idx, c) {
  const lv = level.toLowerCase();
  const cid = `fr-${lv}-c${pad(idx + 1)}`;
  const need = PER_CHAPTER[level];
  if (c.l.length !== need) throw new Error(cid + ' needs ' + need + ' lessons');
  if (c.l[need - 1] !== 'x') throw new Error(cid + ': the last lesson must be the review (x)');
  const per = c.l.length / 2;
  const ct = L(c.t);
  const lessons = c.l.map((l, i) => {
    let kind, title, fr, g = [];
    if (l === 'x') {
      kind = 'review'; fr = 'Révision : ' + c.fr;
      title = {}; for (const k of LANGS) title[k] = REVIEW_T[k] + ct[k];
      g = c.g || [];
    } else {
      const p = l.split('|');
      kind = KMAP[p[0]] || p[0]; title = L(p[1]); fr = p[2];
      if (p[3]) g = p[3].split(' ').filter(Boolean).map((y) => 'fr-g-' + y);
    }
    const k = KIND_OBJ[kind];
    if (!k) throw new Error('unknown lesson kind ' + kind + ' in ' + cid);
    const objective = {}; LANGS.forEach((lg, j) => { objective[lg] = k[j].replace('{t}', title[lg]); });
    const id = `${cid}-l${pad(i + 1)}`;
    lessonKinds.set(id, kind);
    return {
      id, order: i + 1, kind, title, targetTitle: fr.replace(/ ([?!:;])/g, '\u00a0$1'), objectives: [objective],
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
const toId = (r) => (r.startsWith('fr-') ? r : 'fr-v-' + slug(r.replace(/-/g, ' ')));
const pick5 = (tr) => { const o = {}; for (const l of LANGS) o[l] = tr[l][0]; return o; };

function genLevel(lv, dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter((f) => /^c\d\d\.js$/.test(f)).sort();
  for (const f of files) {
    const cn = f.slice(1, 3);
    const mod = require(path.join(dir, f));
    const chapterVocab = [];
    for (const [num, x] of Object.entries(mod)) {
      const id = `fr-${lv}-c${cn}-l${pad(num)}`;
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
        const key = st.t.toLocaleLowerCase('fr');
        if (sentenceSeen.has(key)) throw new Error(`repeated sentence "${st.t}" in ${id} (first ${sentenceSeen.get(key)})`);
        sentenceSeen.set(key, id);
      }
      if (out.exercises.length < 2) throw new Error('fewer than 2 exercises in ' + id);
      checkArch(out.exercises, id);
      for (const e of out.exercises) typeCount[e.type] = (typeCount[e.type] || 0) + 1;
      if (out.reading) for (const qq of out.reading.questions) typeCount['(reading) ' + qq.type] = (typeCount['(reading) ' + qq.type] || 0) + 1;
      write(`lessons/${lv}/${id}.json`, out);
      lessonCount[lv] = (lessonCount[lv] || 0) + 1;
    }
  }
}
const INS_MATCH = { en: 'Match the French words with their meanings.', de: 'Ordne die französischen Wörter ihrer Bedeutung zu.', tr: 'Fransızca kelimeleri anlamlarıyla eşleştirin.', bs: 'Povežite francuske riječi s njihovim značenjem.', es: 'Relaciona las palabras francesas con su significado.' };
// xm: n -> word_matching from n vocabulary items (lesson + review items, or the whole chapter with xmAll)
function autoMatch(ids, nPairs, lid) {
  const pool = ids.map((i) => vocabItems.get(i)).filter((v) => v && v.pos !== 'phrase' && v.t.length < 25);
  if (pool.length < 3) throw new Error('autoMatch: too few items in ' + lid);
  const k = Math.min(nPairs, pool.length);
  const step = pool.length / k;
  const pick = []; for (let i = 0; i < k; i++) pick.push(pool[Math.floor(i * step)]);
  return { type: 'word_matching', archetype: 'match', instruction: INS_MATCH, pairs: pick.map((v) => ({ left: v.t, right: pick5(v.translations) })) };
}
// xg: n -> up to n article_selection exercises for the nouns of the lesson:
// le / la before a consonant; un / une before a vowel or h (where l' hides the gender)
const VOWEL = /^[aeiouyhàâéèêëîïôœ]/i;
function autoArticle(items, nMax, lid) {
  const nouns = items.filter((v) => v && v.pos === 'noun' && v.gender && v.plural && !/\s/.test(v.t)).slice(0, nMax);
  if (!nouns.length) throw new Error('xg: no nouns in ' + lid);
  return nouns.map((v) => {
    const vow = VOWEL.test(v.t);
    const options = vow ? ['un', 'une'] : ['le', 'la'];
    const m = v.gender === 'm';
    return {
      archetype: 'choice', type: 'article_selection', question: '___ ' + v.t,
      options, correct: m ? 0 : 1,
      instruction: vow
        ? { en: 'Choose the indefinite article (l’ hides the gender here).', de: 'Wähle den unbestimmten Artikel (l’ verdeckt hier das Genus).', tr: 'Belirsiz artikeli seçin (burada l’ cinsiyeti göstermez).', bs: 'Izaberite neodređeni član (ovdje l’ ne pokazuje rod).', es: 'Elige el artículo indefinido (aquí l’ no muestra el género).' }
        : { en: 'Choose the article.', de: 'Wähle den Artikel.', tr: 'Artikeli seçin.', bs: 'Izaberite član.', es: 'Elige el artículo.' },
      explanation: {
        en: `${v.t} (${v.translations.en[0]}) is ${m ? 'masculine' : 'feminine'}.`,
        de: `${v.t} (${v.translations.de[0]}) ist ${m ? 'maskulin' : 'feminin'}.`,
        tr: `${v.t} (${v.translations.tr[0]}) ${m ? 'eril' : 'dişil'} bir isimdir.`,
        bs: `${v.t} (${v.translations.bs[0]}) je ${m ? 'muškog' : 'ženskog'} roda.`,
        es: `${v.t} (${v.translations.es[0]}) es ${m ? 'masculino' : 'femenino'}.`,
      },
    };
  });
}
// xa: 'o0 t1 d2 r3 a0 l4' -> exercises built from the lesson's sentences:
// o = word_ordering, t = translate_sentence, d = dictation, r = repeat_sentence, a = read_aloud, l = listen_type
function autoEx(sents, spec, lid) {
  return spec.trim().split(/\s+/).map((tok) => {
    const k = tok[0]; const st = sents[Number(tok.slice(1))];
    if (!st) throw new Error('xa: no sentence ' + tok + ' in ' + lid);
    const t0 = pick5(st.translations);
    const all = [st.t, ...(st.alt || [])];
    if (k === 'o') {
      if (st.noOrder) throw new Error('xa: word_ordering on a noOrder sentence ' + tok + ' in ' + lid);
      const o = { type: 'word_ordering', archetype: 'order', question: { en: 'Put in order: “' + t0.en + '”', de: 'Ordne: „' + t0.de + '“', tr: 'Sıralayın: “' + t0.tr + '”', bs: 'Poredajte: „' + t0.bs + '“', es: 'Ordena: «' + t0.es + '»' }, items: st.t.split(' '), unit: 'word' };
      const key = (w) => [...w].sort().join('\u0001');
      const alts = (st.alt || []).filter((a) => key(a.split(' ')) === key(o.items));
      if (alts.length) o.alternatives = alts.map((a) => a.split(' '));
      return o;
    }
    if (k === 't') return { type: 'translate_sentence', archetype: 'input', question: { en: 'Translate into French: “' + t0.en + '”', de: 'Übersetze ins Französische: „' + t0.de + '“', tr: 'Fransızcaya çevirin: “' + t0.tr + '”', bs: 'Prevedite na francuski: „' + t0.bs + '“', es: 'Traduce al francés: «' + t0.es + '»' }, answers: all };
    if (k === 'd') return { type: 'dictation', archetype: 'input', instruction: { en: 'Listen and write what you hear.', de: 'Hör zu und schreib, was du hörst.', tr: 'Dinleyin ve duyduğunuzu yazın.', bs: 'Slušajte i napišite šta čujete.', es: 'Escucha y escribe lo que oyes.' }, question: { en: 'Write the sentence you hear.', de: 'Schreib den Satz, den du hörst.', tr: 'Duyduğunuz cümleyi yazın.', bs: 'Napišite rečenicu koju čujete.', es: 'Escribe la frase que oyes.' }, answers: all, audioText: st.t };
    if (k === 'l') return { type: 'listen_type', archetype: 'input', instruction: { en: 'Listen and type the sentence.', de: 'Hör zu und tippe den Satz.', tr: 'Dinleyin ve cümleyi yazın.', bs: 'Slušajte i otkucajte rečenicu.', es: 'Escucha y escribe la frase.' }, question: { en: 'What do you hear?', de: 'Was hörst du?', tr: 'Ne duyuyorsunuz?', bs: 'Šta čujete?', es: '¿Qué oyes?' }, answers: all, audioText: st.t };
    if (k === 'r') return { type: 'repeat_sentence', archetype: 'speak', instruction: { en: 'Listen and repeat.', de: 'Hör zu und sprich nach.', tr: 'Dinleyin ve tekrar edin.', bs: 'Slušajte i ponovite.', es: 'Escucha y repite.' }, text: st.t };
    if (k === 'a') return { type: 'read_aloud', archetype: 'speak', instruction: { en: 'Read aloud.', de: 'Lies laut vor.', tr: 'Sesli okuyun.', bs: 'Pročitajte naglas.', es: 'Lee en voz alta.' }, text: st.t };
    throw new Error('xa: unknown kind ' + tok + ' in ' + lid);
  });
}

// ------------------------------------------------------------- grammar
const grammarSeen = new Set();
const grammarRefs = new Set();
function genGrammar() {
  const dir = path.join(HERE, 'g');
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    const mod = require(path.join(dir, f));
    for (const g of Array.isArray(mod) ? mod : [mod]) {
      if (grammarSeen.has(g.id)) throw new Error('duplicate grammar topic ' + g.id);
      grammarSeen.add(g.id);
      const { fx } = require('./h');
      const out = {
        id: g.id, targetLanguage: 'fr', level: g.level || 'A1', category: g.cat, title: L(g.t), status: 'draft',
        explanation: L(g.e),
        rules: (g.rules || []).map(([title, body, exs]) => ({ title: L(title), body: L(body), examples: (exs || []).map(([t, tr]) => ({ t: fx(t), translations: L(tr) })) })),
        commonMistakes: (g.mist || []).map(([wrong, right, e]) => ({ wrong: fx(wrong), right: fx(right), explanation: L(e) })),
        exercises: g.x || [],
        related: g.rel || [],
      };
      checkArch(out.exercises, g.id);
      for (const r of out.related) grammarRefs.add(r + ' (related in ' + g.id + ')');
      write(`grammar/${g.id}.json`, out);
    }
  }
}

// clean generated folders (only generated JSON inside content/fr) so renamed ids leave no stale files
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
// every grammar topic referenced by the outline, lesson notes or related links must exist (once all topics are written)
const refs = new Set();
for (const f of written) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) { if (k === 'grammarTopics') v.forEach((x) => refs.add(x)); else if (k === 'topicId' || (k === 'related' && Array.isArray(v))) [].concat(v).forEach((x) => refs.add(x)); else walk(v); } } };
  walk(j);
}
const missingG = [...refs].filter((r) => !grammarSeen.has(r));
const missing = [...lessonKinds.keys()].filter((id) => !fs.existsSync(path.join(ROOT, 'lessons', id.split('-')[1], id + '.json')));
console.log('ok, vocab:', vocabSeen.size, 'sentences:', sentenceSeen.size, 'lessons:', JSON.stringify(lessonCount), 'grammar:', grammarSeen.size,
  'exercise types:', Object.keys(typeCount).filter((t) => !t.startsWith('(')).length);
if (process.argv.includes('--types')) console.log(JSON.stringify(typeCount, null, 1));
if (missingG.length) console.log('grammar topics referenced but not written:', missingG.join(' '));
if (missing.length) console.log('lessons not yet written:', missing.length);
