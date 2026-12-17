// Compact authoring helpers for the English (en) A2 course. Plain Node, no dependencies.
// Localized strings are written as "Deutsch // Türkçe // Bosanski" (instruction languages de, tr, bs).
// Curriculum strings (titles, objectives, descriptions) add English first: "English // Deutsch // Türkçe // Bosanski".
// Inside translation LISTS (vocabulary/sentence translations) alternatives are separated by "|".
'use strict';

/** L10n de/tr/bs from "de // tr // bs" (an object is passed through). */
function L(s) {
  if (s && typeof s === 'object') return s;
  const p = String(s).split(' // ');
  if (p.length !== 3) throw new Error('L10n needs "de // tr // bs": ' + s);
  return { de: p[0].trim(), tr: p[1].trim(), bs: p[2].trim() };
}
/** L10n en/de/tr/bs from "en // de // tr // bs" (curriculum). */
function LE(s) {
  if (s && typeof s === 'object') return s;
  const p = String(s).split(' // ');
  if (p.length !== 4) throw new Error('L10n needs "en // de // tr // bs": ' + s);
  return { en: p[0].trim(), de: p[1].trim(), tr: p[2].trim(), bs: p[3].trim() };
}
/** L10nList from "de1|de2 // tr1|tr2 // bs1|bs2". */
function LL(s) {
  const o = L(s);
  const r = {};
  for (const k of Object.keys(o)) r[k] = (Array.isArray(o[k]) ? o[k] : o[k].split('|')).map((x) => x.trim()).filter(Boolean);
  return r;
}
/** Text: English plain string unless it contains " // " (then localized: 3 parts = de/tr/bs, 4 parts = en/de/tr/bs). */
function T(s) {
  if (typeof s !== 'string' || !s.includes(' // ')) return s;
  return s.split(' // ').length === 4 ? LE(s) : L(s);
}

function slug(w) {
  return String(w).toLowerCase().replace(/[’'"“”.,!?…()]/g, '').replace(/[\s/]+/g, '-')
    .replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

function applyOpts(o, x = {}) {
  if (x.ipa) o.ipa = x.ipa;
  if (x.f) o.forms = { ...(o.forms || {}), ...x.f };
  if (x.lemma) o.lemma = x.lemma;
  if (x.syn) o.synonyms = x.syn;
  if (x.ant) o.antonyms = x.ant;
  if (x.ex) o.example = { t: x.ex[0], translations: L(x.ex[1]) };
  o.register = x.reg || 'neutral';
  if (x.region) o.region = x.region;
  if (x.n) o.notes = L(x.n);
  if (x.topic) o.topic = x.topic;
  return o;
}
/** noun: n('suitcase', 'Koffer // bavul // kofer', {pl, ipa, ex:[t,'de // tr // bs'], n, id}) */
function n(t, tr, x = {}) {
  const o = { id: 'en-v-' + (x.id || slug(t)), t, pos: 'noun' };
  if (x.pl) o.plural = x.pl;
  o.translations = LL(tr);
  return applyOpts(o, x);
}
/** verb: vb('miss', 'misses|missed|missed|missing', 'verpassen // kaçırmak // propustiti', opts) */
function vb(t, forms, tr, x = {}) {
  const o = { id: 'en-v-' + (x.id || slug(t)), t, pos: 'verb' };
  if (forms) {
    const [s3, past, pp, ing] = forms.split('|');
    const f = {};
    if (s3) f['3sg'] = s3; if (past) f.past = past; if (pp) f.pp = pp; if (ing) f.ing = ing;
    o.forms = f;
  }
  o.translations = LL(tr);
  return applyOpts(o, x);
}
/** other word: w('abroad', 'adverb', 'im Ausland // yurt dışında // u inostranstvu', opts) */
function w(t, pos, tr, x = {}) {
  return applyOpts({ id: 'en-v-' + (x.id || slug(t)), t, pos, translations: LL(tr) }, x);
}
/** sentence: s('I missed the bus.', 'Ich habe den Bus verpasst. // Otobüsü kaçırdım. // Propustio sam autobus.', 'missed', {alt:[..]}) */
function s(t, tr, focus, x = {}) {
  const o = { t };
  if (x.alt) o.alt = x.alt;
  o.translations = LL(tr);
  if (focus) o.focus = focus;
  if (x.reg) o.register = x.reg;
  if (x.noOrder) o.noOrder = true;
  return o;
}
/** dialogue: dl('title de//tr//bs', 'context de//tr//bs' | null, [['Anna','Hi!','Hallo! // Merhaba! // Zdravo!'], ...]) */
function dl(title, ctx, lines) {
  const o = { title: L(title) };
  if (ctx) o.context = L(ctx);
  o.lines = lines.map(([speaker, t, tr]) => ({ speaker, t, translations: L(tr) }));
  return o;
}
/** reading: rd('Title', 'story', text, [['word','de // tr // bs'], ...], [questions], {translation:'de // tr // bs', id}) */
function rd(title, genre, text, gloss, qs, x = {}) {
  const o = {};
  if (x.id) o.id = x.id;
  o.title = T(title); o.genre = genre; o.text = text.trim().replace(/\n[ \t]+/g, '\n');
  if (x.translation) o.translation = L(x.translation);
  if (gloss && gloss.length) o.glossary = gloss.map(([t, tr]) => ({ t, translations: L(tr) }));
  o.questions = qs || [];
  return o;
}
/** reading question: q('mc_comprehension', 'Frage // Soru // Pitanje', ['a // a // a', ...], 0, 'expl de//tr//bs'?) */
function q(type, question, options, correct, expl) {
  const o = { type, question: T(question), options: options.map(T), correct };
  if (expl) o.explanation = L(expl);
  return o;
}
const TRUE = { de: 'richtig', tr: 'doğru', bs: 'tačno' };
const FALSE = { de: 'falsch', tr: 'yanlış', bs: 'netačno' };
/** true/false reading question; statement may be English plain text or "de // tr // bs". */
const TF = (stmt, isTrue, expl) => {
  const o = { type: 'true_false', question: T(stmt), options: [TRUE, FALSE], correct: isTrue ? 0 : 1 };
  if (expl) o.explanation = L(expl);
  return o;
};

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
/** choice: C('tense_selection', 'question (English or de//tr//bs)', ['opt', ...], 0, {expl, passage, audio}) */
function C(type, question, options, correct, x = {}) {
  const o = base(type, 'choice', x);
  if (question) o.question = T(question);
  if (x.passage) o.passage = T(x.passage);
  o.options = options.map(T);
  o.correct = correct;
  return o;
}
/** cloze: Z('fill_blank', 'I ___ to work.', ["went", ['went', ['went','goed']], "didn't/did not"], 'tr de//tr//bs'?, opts)
 *  a blank is 'ans' | 'ans1/ans2' | [answers('a/b'), options[]] */
function Z(type, text, blanks, tr, x = {}) {
  const o = base(type, 'cloze', x);
  o.text = text;
  if (tr) o.translation = L(tr);
  o.blanks = blanks.map((b) => Array.isArray(b)
    ? { answers: String(b[0]).split('/'), options: b[1] }
    : { answers: String(b).split('/') });
  return o;
}
/** input: I('sentence_transformation', 'question', ['answer', ...]) ; answers "de // tr // bs" => instruction-language answers */
function I(type, question, answers, x = {}) {
  const o = base(type, 'input', x);
  o.question = T(question);
  if (typeof answers === 'string' && answers.includes(' // ')) { o.answers = LL(answers); o.answerLang = 'instruction'; }
  else { o.answers = Array.isArray(answers) ? answers : [answers]; o.answerLang = 'target'; }
  return o;
}
/** order: O('word_ordering', 'question', 'Where || did || you || go', {alts, distractors, unit}) — tiles split by ' || ' if present, else spaces */
function O(type, question, items, x = {}) {
  const o = base(type, 'order', x);
  if (question) o.question = T(question);
  o.items = Array.isArray(items) ? items : (items.includes(' || ') ? items.split(' || ') : items.split(' '));
  o.unit = x.unit || (type === 'sentence_ordering' ? 'sentence' : 'word');
  if (x.distractors) o.distractors = x.distractors;
  if (x.alts) o.alternatives = x.alts.map((a) => (Array.isArray(a) ? a : (a.includes(' || ') ? a.split(' || ') : a.split(' '))));
  return o;
}
/** match: M('word_matching', [['left','right'], ...]) ; sides containing ' // ' become localized */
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
/** open: W('informal_email', 'task de//tr//bs', 60, 100, ['grammar','task'], 'model answer', ['check de//tr//bs', ...], {source}) */
function W(type, task, min, max, rubric, model, checklist, x = {}) {
  const o = base(type, 'open', x);
  o.task = L(task);
  if (min) o.minWords = min;
  if (max) o.maxWords = max;
  o.rubric = rubric || ['grammar', 'vocabulary', 'task'];
  if (model) o.modelAnswer = model;
  if (x.source) o.sourceText = x.source;
  if (checklist && checklist.length) o.checklist = checklist.map(L);
  return o;
}
/** speak: P('answer_spoken_question', {q:'Where did you go?', text, model, expected:[..]}, opts) */
function P(type, y, x = {}) {
  const o = base(type, 'speak', x);
  if (y.text) o.text = y.text;
  if (y.q) o.question = T(y.q);
  if (y.model) o.modelAnswer = y.model;
  if (y.expected) o.expected = y.expected;
  return o;
}
/** roleplay: R('guided_conversation', 'setup de//tr//bs', [['Clerk','Hi!','de//tr//bs'?], LT(['a','b'],0), ...]) */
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
    const r = { speaker: tu.speaker || 'You', t: tu.t || tu.options[tu.correct], learner: true };
    if (tu.options) { r.options = tu.options; r.correct = tu.correct; }
    return r;
  });
  return o;
}
/** learner turn: LT(['option a','option b'], 0) or LT(null, null, 'You', 'free text model') */
const LT = (options, correct, speaker, t) => {
  const r = { learner: true, speaker: speaker || 'You' };
  if (options) { r.options = options; r.correct = correct; }
  if (t) r.t = t;
  return r;
};

module.exports = { L, LE, LL, T, slug, n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT };
