// Compact authoring helpers for German B1 content (plain Node, no deps).
// Translation strings: "English // Türkçe // Bosanski"; alternatives inside one language with "|".
'use strict';

function L(s) {
  if (s && typeof s === 'object') return s;
  const p = String(s).split(' // ');
  if (p.length !== 3) throw new Error('L10n needs "en // tr // bs": ' + s);
  return { en: p[0].trim(), tr: p[1].trim(), bs: p[2].trim() };
}
function LL(s) {
  const o = L(s);
  const r = {};
  for (const k of Object.keys(o)) r[k] = o[k].split('|').map((x) => x.trim()).filter(Boolean);
  return r;
}
/** Text: German plain string unless it contains " // " (then localized). */
function T(s) { return typeof s === 'string' && s.includes(' // ') ? L(s) : s; }

function slug(w) {
  return w.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[„“"'’.,!?…()]/g, '').replace(/[\s/]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

function applyOpts(o, x = {}) {
  if (x.ex) o.example = { t: x.ex[0], translations: L(x.ex[1]) };
  if (x.n) o.notes = L(x.n);
  if (x.def) o.definition = x.def;
  if (x.syn) o.synonyms = x.syn;
  if (x.ant) o.antonyms = x.ant;
  if (x.reg) o.register = x.reg;
  if (x.region) o.region = x.region;
  if (x.f) o.forms = { ...(o.forms || {}), ...x.f };
  return o;
}
/** noun: n('Kindheit','f','(kein Plural)','childhood // çocukluk // djetinjstvo', {id, ex, n}) */
function n(t, g, pl, tr, x = {}) {
  return applyOpts({ id: 'de-v-' + (x.id || slug(t)), t, pos: 'noun', gender: g, plural: pl, translations: LL(tr) }, x);
}
/** verb: vb('auswandern','wandert aus|wanderte aus|ist ausgewandert', tr, opts) */
function vb(t, forms, tr, x = {}) {
  const [s3, prt, perf] = forms.split('|');
  const f = { '3sg': s3 };
  if (prt) f.praeteritum = prt;
  if (perf) f.perfect = perf;
  return applyOpts({ id: 'de-v-' + (x.id || slug(t)), t, pos: 'verb', forms: f, translations: LL(tr) }, x);
}
/** other word: w('damals','adverb', tr, opts) */
function w(t, pos, tr, x = {}) {
  return applyOpts({ id: 'de-v-' + (x.id || slug(t)), t, pos, translations: LL(tr) }, x);
}
/** sentence: s('Sie wanderte 1990 aus.', tr, 'wanderte', {alt, reg, noOrder}) */
function s(t, tr, focus, x = {}) {
  const o = { t, translations: LL(tr) };
  if (focus) o.focus = focus;
  if (x.alt) o.alt = x.alt;
  if (x.reg) o.register = x.reg;
  if (x.noOrder) o.noOrder = true;
  return o;
}
/** dialogue: dl('title tr3', 'context tr3', [['Lena','Hallo!','Hi! // Merhaba! // Zdravo!'], ...]) */
function dl(title, ctx, lines) {
  const o = { title: L(title) };
  if (ctx) o.context = L(ctx);
  o.lines = lines.map(([speaker, t, tr]) => ({ speaker, t, translations: L(tr) }));
  return o;
}
/** reading: rd('Titel', 'article', text, [glossary ['Wort','tr3']], [questions]) ; x.translation optional tr3 */
function rd(title, genre, text, gloss, qs, x = {}) {
  const o = { title: T(title), genre, text: text.trim() };
  if (x.translation) o.translation = L(x.translation);
  if (gloss && gloss.length) o.glossary = gloss.map(([t, tr]) => ({ t, translations: L(tr) }));
  o.questions = qs || [];
  return o;
}
/** reading question: q('true_false', 'Frage', ['richtig','falsch'], 0) */
function q(type, question, options, correct, expl) {
  const o = { type, question: T(question), options: options.map(T), correct };
  if (expl) o.explanation = L(expl);
  return o;
}
const TF = (stmt, isTrue, expl) => q('true_false', stmt, ['richtig', 'falsch'], isTrue ? 0 : 1, expl);

// ---------------------------------------------------------------- exercises
function base(type, archetype, x = {}) {
  const o = { archetype, type };
  if (x.ins) o.instruction = L(x.ins);
  if (x.hint) o.hint = L(x.hint);
  if (x.expl) o.explanation = L(x.expl);
  if (x.audio) o.audioText = x.audio;
  if (x.diff) o.difficulty = x.diff;
  if (x.skill) o.skill = x.skill;
  return o;
}
/** choice */
function C(type, question, options, correct, x = {}) {
  const o = base(type, 'choice', x);
  if (question) o.question = T(question);
  if (x.passage) o.passage = T(x.passage);
  o.options = options.map(T);
  o.correct = correct;
  return o;
}
/** cloze: Z('fill_blank', 'Er ___ nach Köln.', ['zog', ['zog','ziehte','zug']], 'tr3'?) ; a blank is 'ans' | 'a1/a2' | [ans, options] */
function Z(type, text, blanks, tr, x = {}) {
  const o = base(type, 'cloze', x);
  o.text = text;
  if (tr) o.translation = L(tr);
  o.blanks = blanks.map((b) => Array.isArray(b)
    ? { answers: String(b[0]).split('/'), options: b[1] }
    : { answers: String(b).split('/') });
  return o;
}
/** input: I('sentence_transformation', 'question (de or tr3)', ['answer', ...]) */
function I(type, question, answers, x = {}) {
  const o = base(type, 'input', x);
  o.question = T(question);
  if (typeof answers === 'string' && answers.includes(' // ')) { o.answers = LL(answers); o.answerLang = 'instruction'; }
  else o.answers = Array.isArray(answers) ? answers : [answers];
  return o;
}
/** order: O('word_ordering', 'question', 'Ich || habe || ...', {alts, distractors, unit}) — word tiles split by spaces unless ' || ' used */
function O(type, question, items, x = {}) {
  const o = base(type, 'order', x);
  if (question) o.question = T(question);
  o.items = items.includes(' || ') ? items.split(' || ') : items.split(' ');
  if (x.unit) o.unit = x.unit; else if (type === 'sentence_ordering') o.unit = 'sentence';
  if (x.distractors) o.distractors = x.distractors;
  if (x.alts) o.alternatives = x.alts.map((a) => (a.includes(' || ') ? a.split(' || ') : a.split(' ')));
  return o;
}
/** match: M('word_matching', [['left','right'], ...]) ; sides with ' // ' become localized */
function M(type, pairs, x = {}) {
  const o = base(type, 'match', x);
  o.pairs = pairs.map(([l, r]) => ({ left: T(l), right: T(r) }));
  return o;
}
/** categorize: K('word_categorization', [['label', ['a','b']], ...]) */
function K(type, cats, x = {}) {
  const o = base(type, 'categorize', x);
  o.categories = cats.map(([label, items]) => ({ label: T(label), items: items.map(T) }));
  return o;
}
/** open: W('formal_email', 'task tr3', 80, 120, ['grammar','formality','task'], 'model', ['check tr3', ...], {source}) */
function W(type, task, min, max, rubric, model, checklist, x = {}) {
  const o = base(type, 'open', x);
  o.task = L(task);
  if (min) o.minWords = min;
  if (max) o.maxWords = max;
  if (rubric) o.rubric = rubric;
  if (model) o.modelAnswer = model;
  if (x.source) o.sourceText = x.source;
  if (checklist && checklist.length) o.checklist = checklist.map(L);
  return o;
}
/** speak: P('answer_spoken_question', {q:'Frage', text, model, expected}) */
function P(type, y, x = {}) {
  const o = base(type, 'speak', x);
  if (y.text) o.text = y.text;
  if (y.q) o.question = T(y.q);
  if (y.model) o.modelAnswer = y.model;
  if (y.expected) o.expected = y.expected;
  return o;
}
/** roleplay: R('guided_conversation', 'setup tr3', [['Speaker','text','tr3'?], {learner:true, speaker, options:[..], correct, t}]) */
function R(type, setup, turns, x = {}) {
  const o = base(type, 'roleplay', x);
  if (x.scenario) o.scenarioId = x.scenario;
  o.setup = L(setup);
  o.turns = turns.map((tu) => {
    if (Array.isArray(tu)) {
      const r = { speaker: tu[0], t: tu[1] };
      if (tu[2]) r.translations = L(tu[2]);
      return r;
    }
    const r = { speaker: tu.speaker || 'Sie', t: tu.t || tu.options[tu.correct], learner: true };
    if (tu.options) { r.options = tu.options; r.correct = tu.correct; }
    return r;
  });
  return o;
}
/** learner turn shortcut */
const LT = (options, correct, speaker) => ({ learner: true, options, correct, speaker: speaker || 'Sie' });

module.exports = { L, LL, T, slug, n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT };
