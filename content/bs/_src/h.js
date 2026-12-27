// Compact authoring helpers for the Bosnian (bs) course. Emits JSON matching scripts/content/schema.ts.
// Conventions: "en // de // tr" -> L10n; "a|b" -> alternatives.
const SEP = ' // ';
function isL(s) { return typeof s === 'string' && s.includes(SEP); }
function L(s, bs) {
  if (Array.isArray(s)) { if (s.length !== 3) throw new Error('L10n array needs 3'); const o = { en: s[0], de: s[1], tr: s[2] }; if (bs) o.bs = bs; return o; }
  if (s && typeof s === 'object') return s;
  const p = s.split(SEP);
  if (p.length !== 3) throw new Error('L10n needs 3 parts: ' + s);
  const o = { en: p[0].trim(), de: p[1].trim(), tr: p[2].trim() };
  if (bs) o.bs = bs;
  return o;
}
function T(s) { return isL(s) ? L(s) : s; }

const CONTR = [
  ['I am', "I'm"], ['you are', "you're"], ['he is', "he's"], ['she is', "she's"], ['it is', "it's"],
  ['we are', "we're"], ['they are', "they're"], ['that is', "that's"], ['what is', "what's"],
  ['where is', "where's"], ['who is', "who's"], ['there is', "there's"], ['is not', "isn't"],
  ['are not', "aren't"], ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"],
  ['cannot', "can't"], ['will not', "won't"], ['I will', "I'll"], ['you will', "you'll"],
  ['we will', "we'll"], ['they will', "they'll"], ['he will', "he'll"], ['she will', "she'll"],
  ['was not', "wasn't"], ['were not', "weren't"], ['have not', "haven't"], ['has not', "hasn't"],
  ['let us', "let's"], ['how is', "how's"],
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
  if (p.length !== 3) throw new Error('translation list needs 3 parts: ' + s);
  let [en, de, tr] = p.map((x) => x.split('|').map((y) => y.trim()).filter(Boolean));
  if (sentence) en = uniq([...en, ...en.map(contract)]);
  if (noun) de = uniq(de.flatMap((d) => { const m = d.match(/^(der|die|das) (.+)$/); return m ? [d, deNoArticle(d)] : [d]; }));
  const ap = (l) => uniq([...l, ...l.map((x) => x.replace(/’/g, "'"))]);
  return { en: ap(en), de: ap(de), tr: ap(tr) };
}

const MAP = { 'č': 'c', 'ć': 'c', 'đ': 'dj', 'š': 's', 'ž': 'z', 'Č': 'c', 'Ć': 'c', 'Đ': 'dj', 'Š': 's', 'Ž': 'z' };
function slug(t) {
  return t.toLowerCase().replace(/dž/g, 'dz').replace(/[čćđšž]/g, (c) => MAP[c])
    .replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-');
}

// vocabulary: v(t, pos, "en|alt // de // tr", {g, pl, f, reg, region, ex:[t,"en // de // tr"], n, id, topic})
function v(t, pos, tr, o = {}) {
  const item = { id: 'bs-v-' + (o.id || slug(t)), t, pos };
  if (o.g) item.gender = o.g;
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
// noun shortcut: n(t, g, plural, tr, o)
function n(t, g, pl, tr, o = {}) { return v(t, 'noun', tr, { ...o, g, pl }); }
// verb shortcut: vb(inf, "1sg,3pl[,perfM]", tr, o)
function vb(t, forms, tr, o = {}) {
  const [p1, p3, pf] = forms.split(',').map((x) => x.trim());
  const f = { '1sg': p1, '3pl': p3 };
  if (pf) f['perfekat-m'] = pf;
  return v(t, 'verb', tr, { ...o, f: { ...f, ...(o.f || {}) } });
}
// sentence: s(t, "en|alt // de // tr", focus, {alt:[], reg, no})
function s(t, tr, focus, o = {}) {
  const it = { t };
  if (o.alt) it.alt = o.alt;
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
function ex(o, base) {
  const out = { ...base };
  if (o.i) out.instruction = L(o.i);
  if (o.h) out.hint = L(o.h);
  if (o.x) out.explanation = L(o.x);
  if (o.d) out.difficulty = o.d;
  if (o.s) out.skill = o.s;
  if (o.a) out.audioText = o.a;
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
// input: answers "a|b" (target) or "en // de // tr" (instruction)
function I(type, q, answers, o = {}) {
  const b = { archetype: 'input', type, question: T(q) };
  if (isL(answers)) { b.answers = tl(answers); b.answerLang = 'instruction'; }
  else b.answers = answers.split('|').map((x) => x.trim());
  return ex(o, b);
}
// order: items string (space separated) or array; alts: array of strings/arrays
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
  if (model) b.modelAnswer = model;
  if (o.src) b.sourceText = o.src;
  if (checklist) b.checklist = checklist.map((x) => L(x));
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
// roleplay turns: [speaker, t, tr] or [speaker, t, {o:[...], c}] (learner) or [speaker, t, true] (learner, free)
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
function exm(t, tr) { return { t, translations: L(tr) }; }

module.exports = { L, T, tl, v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, exm, slug, SEP };
