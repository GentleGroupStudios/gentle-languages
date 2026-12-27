// Compact authoring helpers for the Turkish (tr) course. Emits JSON matching scripts/content/schema.ts.
// Conventions: "en // de // bs" -> L10n (instruction languages); "a|b" -> accepted alternatives.
const SEP = ' // ';
function isL(s) { return typeof s === 'string' && s.includes(SEP); }
function L(s, tr) {
  if (s && typeof s === 'object' && !Array.isArray(s)) return s;
  if (!s.includes(SEP) && /^[\d\s.,:+\-–=@\/()]+$/.test(s)) return { en: s, de: s, bs: s };
  const p = s.split(SEP);
  if (p.length !== 3) throw new Error('L10n needs 3 parts (en // de // bs): ' + s);
  const o = { en: p[0].trim(), de: p[1].trim(), bs: p[2].trim() };
  if (tr) o.tr = tr;
  return o;
}
function T(s) { return isL(s) ? L(s) : s; }

const CONTR = [
  ['I am', "I'm"], ['you are', "you're"], ['he is', "he's"], ['she is', "she's"], ['it is', "it's"],
  ['we are', "we're"], ['they are', "they're"], ['that is', "that's"], ['what is', "what's"],
  ['where is', "where's"], ['who is', "who's"], ['there is', "there's"], ['is not', "isn't"],
  ['are not', "aren't"], ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"],
  ['cannot', "can't"], ['I would', "I'd"], ['let us', "let's"], ['how is', "how's"], ['here is', "here's"],
];
function contract(s) {
  let out = s;
  for (const [full, short] of CONTR) {
    const re = new RegExp('\\b(' + full.replace(' ', '\\s') + ')(?=\\s+[A-Za-z])', 'gi');
    out = out.replace(re, (m) => (m[0] === m[0].toUpperCase() ? short[0].toUpperCase() + short.slice(1) : short));
  }
  return out;
}
const uniq = (a) => [...new Set(a)];
const apos = (l) => uniq([...l, ...l.map((x) => x.replace(/’/g, "'"))]);
// German noun glosses are also accepted without article; weak adjective endings become strong
// ("der spanische Ausweis" → "spanischer Ausweis", "das hohe Alter" → "hohes Alter", "der Deutsche" → "Deutscher").
const DE_NOMADJ = new Set("Deutsche Erwachsene Bekannte Verwandte Angestellte Beamte Kranke Jugendliche Arbeitslose Reisende Vorsitzende Abgeordnete Fremde Alte Tote Verletzte Gefangene Selbstständige Selbständige Auszubildende Studierende Behinderte Obdachlose Geflüchtete Heilige Gesandte Verlobte Geliebte Vorgesetzte Beschuldigte Angeklagte Verdächtige Betroffene Freiwillige Überlebende Verstorbene Lehrende Arme Reiche Blinde Liebste Delegierte Bedienstete Sachverständige Geschädigte Interessierte Anwesende Lernende Mitreisende Einheimische Gleichaltrige Alleinerziehende Berufstätige Minderjährige Volljährige Gläubige Prominente Hinterbliebene Pflegebedürftige Wahlberechtigte Asylsuchende Schutzsuchende Werktätige Hausangestellte Zugezogene Neue Ungläubige Illegale Promovierte Abwesende Schwerverletzte Bundesangestellte Ehrenamtliche Kriminelle Intellektuelle Grüne Liberale Konservative Radikale Linke Rechte Weise Fromme Gelehrte Gewählte Beauftragte Bevollmächtigte Erziehungsberechtigte Unterhaltsberechtigte Versicherte Arbeitssuchende Leidtragende Notleidende Hilfsbedürftige Kriegsversehrte Vertriebene Heranwachsende Halbwüchsige Ältere Jüngere Kleine Große Erste Letzte".split(' '));
function deStrongSeg(seg) {
  const m = seg.match(/^(der|die|das) (.+)$/);
  if (!m) return seg;
  const art = m[1]; const ws = m[2].split(' '); const out = []; let i = 0;
  for (; i < ws.length; i++) {
    const w = ws[i];
    if (/^\p{Lu}/u.test(w) || /^[(„"]/.test(w)) break;
    if (['die', 'der', 'das', 'eine', 'ohne', 'gegen', 'zwischen'].includes(w)) out.push(w);
    else if (art === 'der' && /e$/.test(w)) out.push(w + 'r');
    else if (art === 'das' && /e$/.test(w)) out.push(w + 's');
    else if (art === 'die' && /en$/.test(w)) out.push(w.slice(0, -1));
    else out.push(w);
  }
  if (i < ws.length) {
    const h = ws[i]; const core = h.replace(/[,;.:)]+$/, ''); const tail = h.slice(core.length);
    if (art === 'der' && DE_NOMADJ.has(core)) out.push(core + 'r' + tail);
    else if (art === 'das' && DE_NOMADJ.has(core)) out.push(core + 's' + tail);
    else if (art === 'die' && /en$/.test(core) && DE_NOMADJ.has(core.slice(0, -1)) && i === ws.length - 1) out.push(core.slice(0, -1) + tail);
    else out.push(h);
    out.push(...ws.slice(i + 1));
  }
  return out.join(' ');
}
const deNoArticle = (d) => d.split('; ').map(deStrongSeg).join('; ');
function tl(s, { noun = false, sentence = false } = {}) {
  const p = s.split(SEP);
  if (p.length !== 3) throw new Error('translation list needs 3 parts (en // de // bs): ' + s);
  let [en, de, bs] = p.map((x) => x.split('|').map((y) => y.trim()).filter(Boolean));
  if (sentence) en = uniq([...en, ...en.map(contract)]);
  if (noun) de = uniq(de.flatMap((d) => { const m = d.match(/^(der|die|das) (.+)$/); return m ? [d, deNoArticle(d)] : [d]; }));
  return { en: apos(en), de: apos(de), bs: apos(bs) };
}

const MAP = { ç: 'c', ğ: 'g', ı: 'i', i: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
function slug(t) {
  return t.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => MAP[c]).replace(/'/g, '')
    .replace(/[^a-z0-9 -]/g, ' ').trim().replace(/\s+/g, '-');
}
const up1 = (w) => w.charAt(0).toLocaleUpperCase('tr') + w.slice(1);
const PRON = ['Ben', 'Sen', 'Biz', 'Siz', 'Onlar'];
function dropPron(t) {
  const m = t.match(/^(\S+)\s+(.*)$/);
  if (!m || !PRON.includes(m[1])) return null;
  return up1(m[2]);
}

// vocabulary: v(t, pos, "en|alt // de // bs", {f, reg, region, ex:[t,"en // de // bs"], n, id, topic, pl})
function v(t, pos, tr, o = {}) {
  const item = { id: 'tr-v-' + (o.id || slug(t)), t, pos };
  if (o.pl) item.plural = o.pl;
  if (o.f) item.forms = o.f;
  item.translations = tl(tr, { noun: pos === 'noun' });
  if (o.ex) item.example = { t: o.ex[0], translations: L(o.ex[1]) };
  if (o.reg) item.register = o.reg;
  if (o.region) item.region = o.region;
  if (o.n) item.notes = L(o.n);
  if (o.topic) item.topic = o.topic;
  return item;
}
const n = (t, tr, o = {}) => v(t, 'noun', tr, o);
// verb: forms "prs1sg" e.g. vb('gelmek', 'geliyorum', 'to come // kommen // doći|dolaziti')
function vb(t, prs, tr, o = {}) { return v(t, 'verb', tr, { ...o, f: { ...(prs ? { 'present-1sg': prs } : {}), ...(o.f || {}) } }); }
const adj = (t, tr, o = {}) => v(t, 'adjective', tr, o);
const ph = (t, tr, o = {}) => v(t, 'phrase', tr, o);

// sentence: s(t, "en|alt // de // bs", focus, {alt:[], reg, no, pd:false})
function s(t, tr, focus, o = {}) {
  const it = { t };
  let alt = o.alt ? [...o.alt] : [];
  if (o.pd !== false) { const d = dropPron(t); if (d) alt.push(d); }
  alt = uniq(alt).filter((a) => a !== t);
  if (alt.length) it.alt = alt;
  it.translations = tl(tr, { sentence: true });
  if (focus) it.focus = focus;
  if (o.reg) it.register = o.reg;
  if (o.no) it.noOrder = true;
  return it;
}
function dl(title, context, lines) {
  const d = { title: L(title) };
  if (context) d.context = L(context);
  d.lines = lines.map(([speaker, t, tr]) => ({ speaker, t, translations: L(tr) }));
  return d;
}
function ex(o, b) {
  if (o.i) b.instruction = L(o.i);
  if (o.h) b.hint = L(o.h);
  if (o.x) b.explanation = L(o.x);
  if (o.d) b.difficulty = o.d;
  if (o.s) b.skill = o.s;
  if (o.a) b.audioText = o.a;
  return b;
}
// choice
function C(type, q, opts, correct, o = {}) {
  const b = { archetype: 'choice', type };
  if (q) b.question = T(q);
  if (o.p) b.passage = T(o.p);
  b.options = opts.map(T); b.correct = correct;
  return ex(o, b);
}
// cloze: blanks "ans|alt" or "ans|alt :: opt1,opt2"
function Z(type, text, blanks, tr, o = {}) {
  const b = { archetype: 'cloze', type, text };
  if (tr) b.translation = L(tr);
  b.blanks = blanks.map((bl) => {
    const [a, op] = bl.split(' :: ');
    const r = { answers: a.split('|').map((x) => x.trim()) };
    if (op) r.options = op.split(',').map((x) => x.trim());
    return r;
  });
  return ex(o, b);
}
// input: answers "a|b" (target) or "en // de // bs" (instruction)
function I(type, q, answers, o = {}) {
  const b = { archetype: 'input', type, question: T(q) };
  if (isL(answers)) { b.answers = tl(answers, { sentence: true }); b.answerLang = 'instruction'; }
  else b.answers = answers.split('|').map((x) => x.trim());
  return ex(o, b);
}
// order: items "w1 w2 w3" (word) or "s1 || s2" (sentence_ordering)
function O(type, q, items, o = {}) {
  const sp = (x) => (Array.isArray(x) ? x : (type === 'sentence_ordering' ? x.split(' || ') : x.split(' ')));
  const b = { archetype: 'order', type };
  if (q) b.question = T(q);
  b.items = sp(items);
  if (o.dis) b.distractors = o.dis;
  b.unit = type === 'sentence_ordering' ? 'sentence' : 'word';
  if (o.alts) b.alternatives = o.alts.map(sp);
  return ex(o, b);
}
const M = (type, pairs, o = {}) => ex(o, { archetype: 'match', type, pairs: pairs.map(([l, r]) => ({ left: T(l), right: T(r) })) });
const K = (type, cats, o = {}) => ex(o, { archetype: 'categorize', type, categories: cats.map(([l, items]) => ({ label: T(l), items: items.map(T) })) });
function W(type, task, min, max, model, checklist, o = {}) {
  const b = { archetype: 'open', type, task: L(task) };
  if (min) b.minWords = min; if (max) b.maxWords = max;
  b.rubric = o.rubric || ['grammar', 'vocabulary', 'task'];
  if (model) b.modelAnswer = model;
  if (o.src) b.sourceText = o.src;
  if (checklist) b.checklist = checklist.map((x) => L(x.includes(' // ') ? x : [x, x, x].join(' // '))); // language-neutral items (pure Turkish forms) are copied to all three
  return ex(o, b);
}
// speak: P(type, {t, q, m, e:[...]})
function P(type, sp, o = {}) {
  const b = { archetype: 'speak', type };
  if (sp.t) b.text = sp.t;
  if (sp.q) b.question = T(sp.q);
  if (sp.m) b.modelAnswer = sp.m;
  if (sp.e) b.expected = sp.e;
  return ex(o, b);
}
// roleplay turns: [speaker, t, "tr"] or [speaker, t, {o:[...], c}] (learner) or [speaker, t, true] (learner free)
function R(type, setup, turns, o = {}) {
  return ex(o, {
    archetype: 'roleplay', type, setup: L(setup),
    turns: turns.map(([speaker, t, x]) => {
      if (x === true) return { speaker, t, learner: true };
      if (x && typeof x === 'object') return { speaker, t, learner: true, options: x.o, correct: x.c };
      const r = { speaker, t }; if (x) r.translations = L(x); return r;
    }),
  });
}
function q(type, question, options, correct, expl) {
  const r = { type, question: T(question), options: options.map(T), correct };
  if (expl) r.explanation = L(expl);
  return r;
}
function rd(title, genre, text, translation, questions, glossary) {
  const r = { title: T(title), genre, text };
  if (translation) r.translation = L(translation);
  if (glossary) r.glossary = glossary.map(([t, tr]) => ({ t, translations: L(tr) }));
  r.questions = questions || [];
  return r;
}
function gn(topicId, summary, examples) {
  return { topicId, summary: L(summary), examples: (examples || []).map(([t, tr]) => ({ t, translations: L(tr) })) };
}

const TF = ['true // richtig // tačno', 'false // falsch // netačno'];
module.exports = { TF, L, T, tl, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, slug, SEP };
