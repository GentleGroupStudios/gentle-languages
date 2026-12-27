// Compact authoring helpers for the French (fr) course. Emits JSON matching scripts/content/schema.ts.
// Plain Node, no dependencies (modelled on content/es/_src/h.js). Conventions:
//   "en // de // tr // bs // es" -> L10n (all five instruction languages are written for content/fr:
//   en, de, tr, bs are required by the validator; es is added so the course works for Spanish speakers)
//   "a|b" inside one language -> accepted alternatives (first = primary)
// French typography: " ?", " !", " :", " ;" and "« … »" are written with a normal space in the sources;
// fx() turns that space into a no-break space (U+00A0), so word tiles keep the sign attached to the word.
'use strict';
const SEP = ' // ';
const LANGS = ['en', 'de', 'tr', 'bs', 'es'];
function isL(s) { return typeof s === 'string' && s.includes(SEP); }
function L(s) {
  if (Array.isArray(s)) { if (s.length !== 5) throw new Error('L10n array needs 5: ' + JSON.stringify(s)); return { en: s[0], de: s[1], tr: s[2], bs: s[3], es: s[4] }; }
  if (s && typeof s === 'object') { for (const l of LANGS) if (!s[l]) throw new Error('L10n object misses ' + l + ': ' + JSON.stringify(s)); return s; }
  const p = String(s).split(SEP);
  if (p.length !== 5) throw new Error('L10n needs 5 parts (en // de // tr // bs // es), got ' + p.length + ': ' + s);
  const o = {}; LANGS.forEach((l, i) => { o[l] = p[i].trim(); if (!o[l]) throw new Error('empty ' + l + ' in: ' + s); });
  return o;
}
function T(s) { return isL(s) ? L(s) : fx(s); }
// French typography: no-break space before ? ! : ; and inside « »
function fx(s) {
  if (typeof s !== 'string') return s;
  return s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}

const CONTR = [
  ['I am', "I'm"], ['you are', "you're"], ['he is', "he's"], ['she is', "she's"], ['it is', "it's"],
  ['we are', "we're"], ['they are', "they're"], ['that is', "that's"], ['what is', "what's"],
  ['where is', "where's"], ['who is', "who's"], ['there is', "there's"], ['is not', "isn't"],
  ['are not', "aren't"], ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"],
  ['cannot', "can't"], ['will not', "won't"], ['I will', "I'll"], ['I have', "I've"], ['we have', "we've"],
  ['have not', "haven't"], ['has not', "hasn't"], ['let us', "let's"], ['I would', "I'd"],
];
function contract(s) {
  let out = s;
  for (const [full, short] of CONTR) {
    const re = new RegExp('\\b(' + full.replace(' ', '\\s') + ')(?=\\s+[A-Za-z])', 'gi');
    out = out.replace(re, (m) => (m[0] === m[0].toUpperCase() ? short[0].toUpperCase() + short.slice(1) : short));
  }
  return out;
}
function uniq(a) { return [...new Set(a)]; }
const ap = (l) => uniq([...l, ...l.map((x) => x.replace(/’/g, "'"))]);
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
  if (p.length !== 5) throw new Error('translation list needs 5 parts (en // de // tr // bs // es): ' + s);
  let [en, de, tr, bs, es] = p.map((x) => x.split('|').map((y) => y.trim()).filter(Boolean));
  for (const [k, a] of Object.entries({ en, de, tr, bs, es })) if (!a.length) throw new Error('empty ' + k + ' in: ' + s);
  if (sentence) en = uniq([...en, ...en.map(contract)]);
  if (noun) {
    de = uniq(de.flatMap((d) => { const m = d.match(/^(der|die|das) (.+)$/); return m ? [d, deNoArticle(d)] : [d]; }));
    es = uniq(es.flatMap((d) => { const m = d.match(/^(el|la|los|las) (.+)$/); return m ? [d, m[2]] : [d]; }));
  }
  return { en: ap(en), de: ap(de), tr: ap(tr), bs: ap(bs), es: ap(es) };
}

const MAP = { 'à': 'a', 'â': 'a', 'ä': 'a', 'ç': 'c', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'î': 'i', 'ï': 'i', 'ô': 'o', 'ö': 'o', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ÿ': 'y', 'œ': 'oe', 'æ': 'ae' };
function slug(t) {
  return t.toLowerCase().replace(/[àâäçéèêëîïôöùûüÿœæ]/g, (c) => MAP[c])
    .replace(/['’\s]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

// vocabulary: v(t, pos, "en|alt // de // tr // bs // es", {g, pl, f, reg, region, ex:[t,"en // de // tr // bs // es"], n, id, topic})
function v(t, pos, tr, o = {}) {
  const item = { id: 'fr-v-' + (o.id || slug(t)), t, pos };
  if (o.g) item.gender = o.g;
  if (o.pl) item.plural = o.pl;
  if (o.f !== undefined && (typeof o.f !== 'object' || o.f === null || Array.isArray(o.f))) throw new Error('v(' + t + '): forms (f) must be an object');
  if (o.f && Object.keys(o.f).length) item.forms = o.f;
  item.translations = tl(tr, { noun: pos === 'noun' });
  if (o.ex) item.example = { t: fx(o.ex[0]), translations: L(o.ex[1]) };
  if (o.reg) item.register = o.reg;
  if (o.region) item.region = o.region;
  if (o.n) item.notes = L(o.n);
  if (o.topic) item.topic = o.topic;
  return item;
}
// noun: n('livre', 'm', 'livres', tr, o) -> plural stored with article ("les livres"); pl 's' = t + s, '-' = no plural
function n(t, g, pl, tr, o = {}) {
  if (g !== 'm' && g !== 'f') throw new Error('French noun gender must be m or f: ' + t);
  let plural;
  if (pl === '-') plural = undefined;
  else if (pl === 's' || pl === 'x') plural = 'les ' + t + pl;
  else plural = pl.startsWith('les ') ? pl : 'les ' + pl;
  return v(t, 'noun', tr, { ...o, g, pl: plural });
}
// verb: vb('parler', 'je parle,il parle[,il a parlé]', tr, o) -> forms 1sg, 3sg (+ perfect)
function vb(t, forms, tr, o = {}) {
  if (typeof forms !== 'string') throw new Error('vb(' + t + '): forms must be a string like "je parle,il parle,il a parlé"');
  if (o.f !== undefined && (typeof o.f !== 'object' || o.f === null || Array.isArray(o.f))) throw new Error('vb(' + t + '): option f must be an object');
  const [p1, p3, pf] = forms.split(',').map((x) => x.trim());
  const f = { '1sg': p1, '3sg': p3 };
  if (pf) f.perfect = pf;
  return v(t, 'verb', tr, { ...o, f: { ...f, ...(o.f || {}) } });
}
// adjective with feminine form: aj('grand', 'grande', tr, o); fem '' = same form
function aj(t, fem, tr, o = {}) {
  const f = fem ? { f: fem } : {};
  return v(t, 'adjective', tr, { ...o, f: { ...f, ...(o.f || {}) } });
}
// sentence: s(t, "en|alt // de // tr // bs // es", focus, {alt:[], reg, no})
function s(t, tr, focus, o = {}) {
  const it = { t: fx(t) };
  if (o.alt) it.alt = o.alt.map(fx);
  it.translations = tl(tr, { sentence: true });
  if (focus) it.focus = fx(focus);
  if (o.reg) it.register = o.reg;
  if (o.no) it.noOrder = true;
  return it;
}
const FICT = { en: '(Fictional characters.)', de: '(Fiktive Personen.)', tr: '(Kurgusal kişiler.)', bs: '(Izmišljeni likovi.)', es: '(Personajes ficticios.)' };
function dl(title, context, lines) {
  const d = { title: L(title) };
  const c = context ? L(context) : null;
  d.context = {};
  for (const l of LANGS) d.context[l] = (c ? c[l] + ' ' : '') + FICT[l];
  d.lines = lines.map(([speaker, t, tr]) => ({ speaker, t: fx(t), translations: L(tr) }));
  return d;
}
function ex(o, base) {
  const out = { ...base };
  if (o.i) out.instruction = L(o.i);
  if (o.h) out.hint = L(o.h);
  if (o.x) out.explanation = L(o.x);
  if (o.d) out.difficulty = o.d;
  if (o.s) out.skill = o.s;
  if (o.a) out.audioText = fx(o.a);
  if (o.img) out.image = o.img;
  return out;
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
  const b = { archetype: 'cloze', type, text: fx(text) };
  if (tr) b.translation = L(tr);
  b.blanks = blanks.map((bl) => {
    const [a, op] = bl.split(' :: ');
    const r = { answers: a.split('|').map((x) => x.trim()) };
    if (op) r.options = op.split(',').map((x) => x.trim());
    return r;
  });
  return ex(o, b);
}
// input: answers "a|b" (target) or "en // de // tr // bs // es" (instruction language)
function I(type, q, answers, o = {}) {
  const b = { archetype: 'input', type, question: T(q) };
  if (isL(answers)) { b.answers = tl(answers); b.answerLang = 'instruction'; }
  else b.answers = answers.split('|').map((x) => fx(x.trim()));
  return ex(o, b);
}
// order: items string (space separated; sentence_ordering: ' || ') or array; alts: array
function O(type, q, items, o = {}) {
  const sp = (x) => (Array.isArray(x) ? x : (type === 'sentence_ordering' ? x.split(' || ').map(fx) : fx(x).split(' ')));
  const b = { archetype: 'order', type };
  if (q) b.question = T(q);
  b.items = sp(items);
  if (o.dis) b.distractors = o.dis;
  b.unit = type === 'sentence_ordering' ? 'sentence' : 'word';
  if (o.alts) b.alternatives = o.alts.map(sp);
  return ex(o, b);
}
function M(type, pairs, o = {}) {
  return ex(o, { archetype: 'match', type, pairs: pairs.map(([l, r]) => ({ left: T(l), right: T(r) })) });
}
function K(type, cats, o = {}) {
  return ex(o, { archetype: 'categorize', type, categories: cats.map(([l, items]) => ({ label: T(l), items: items.map(T) })) });
}
function W(type, task, min, max, model, checklist, o = {}) {
  const b = { archetype: 'open', type, task: L(task) };
  if (min) b.minWords = min; if (max) b.maxWords = max;
  b.rubric = o.rubric || ['grammar', 'vocabulary', 'task'];
  if (model) b.modelAnswer = fx(model);
  if (o.src) b.sourceText = fx(o.src);
  if (checklist) b.checklist = checklist.map((x) => L(x));
  return ex(o, b);
}
// speak: P(type, {t, q, m, e:[...]})
function P(type, sp, o = {}) {
  const b = { archetype: 'speak', type };
  if (sp.t) b.text = fx(sp.t);
  if (sp.q) b.question = T(sp.q);
  if (sp.m) b.modelAnswer = fx(sp.m);
  if (sp.e) b.expected = sp.e.map(fx);
  return ex(o, b);
}
// roleplay turns: [speaker, t, tr] | [speaker, t, {o:[...], c}] (learner choice) | [speaker, t, true] (learner, free)
function R(type, setup, turns, o = {}) {
  return ex(o, {
    archetype: 'roleplay', type, setup: L(setup),
    turns: turns.map(([speaker, t, x]) => {
      if (typeof t !== 'string' || !t) throw new Error('roleplay turn text must be a non-empty string (speaker ' + speaker + ')');
      if (x === true) return { speaker, t: fx(t), learner: true };
      if (x && typeof x === 'object') return { speaker, t: fx(t), learner: true, options: x.o.map(fx), correct: x.c };
      const r = { speaker, t: fx(t) }; if (x) r.translations = L(x); return r;
    }),
  });
}
// reading question
const QTYPES = ['true_false', 'mc_comprehension', 'main_idea', 'specific_information', 'contextual_vocabulary'];
function q(type, question, options, correct, expl) {
  if (!QTYPES.includes(type)) throw new Error('reading question type not allowed by the schema: ' + type);
  const r = { type, question: T(question), options: options.map(T), correct };
  if (expl) r.explanation = L(expl);
  return r;
}
const GENRES = ['story', 'conversation', 'article', 'message', 'email', 'news', 'culture', 'professional', 'academic', 'essay'];
function rd(title, genre, text, translation, questions, glossary) {
  if (!GENRES.includes(genre)) throw new Error('reading genre not allowed by the schema: ' + genre);
  const r = { title: T(title), genre, text: fx(text) };
  if (translation) r.translation = L(translation);
  if (glossary) r.glossary = glossary.map(([t, tr]) => ({ t: fx(t), translations: L(tr) }));
  r.questions = questions || [];
  return r;
}
function gn(topicId, summary, examples) {
  return { topicId, summary: L(summary), examples: (examples || []).map(([t, tr]) => ({ t: fx(t), translations: L(tr) })) };
}
const TF = ['true // richtig // doğru // tačno // verdadero', 'false // falsch // yanlış // netačno // falso'];

module.exports = { L, T, tl, v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, slug, fx, SEP, TF, LANGS };
