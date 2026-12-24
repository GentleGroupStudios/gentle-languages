/**
 * Answer evaluation — dependency-free, shared by the app (offline/instant feedback) and mirrored in C#
 * (GentleLanguages.Application/Learning/AnswerEvaluator.cs) for authoritative server scoring.
 * Both implementations are tested against content/tests/answer-normalization.json.
 */
import type { EvaluationResult, ExerciseDto, ExerciseResponse, LanguageCode } from './api';

export interface MatchOptions {
  acceptMissingDiacritics?: boolean; // default true → verdict "almost"
  allowTypos?: boolean; // default true → verdict "almost"
  lenient?: boolean; // speech transcripts: diacritics/typos count as correct
}

const PUNCT = /[.,!?;:¡¿"«»„“”‚‘()[\]{}…–—\-‐/\\*_~]+/g;

/** Pairs where a single diacritic changes meaning — never accept one for the other. */
export const MINIMAL_PAIRS: Record<string, [string, string][]> = {
  de: [['schon', 'schön'], ['zahlen', 'zählen'], ['drucken', 'drücken'], ['wurde', 'würde'], ['konnte', 'könnte'], ['musste', 'müsste'], ['mochte', 'möchte'], ['fur', 'für'], ['hatte', 'hätte'], ['backer', 'bäcker'], ['bruder', 'brüder'], ['mutter', 'mütter'], ['vater', 'väter'], ['apfel', 'äpfel']],
  tr: [['kiz', 'kız'], ['acı', 'açı'], ['sık', 'şık'], ['kil', 'kıl'], ['sis', 'şiş'], ['ol', 'öl'], ['kor', 'kör'], ['us', 'üs'], ['cam', 'çam'], ['sut', 'süt'], ['koy', 'köy'], ['yuz', 'yüz'], ['bas', 'baş'], ['es', 'eş']],
  bs: [['sto', 'što'], ['kuca', 'kuća'], ['zena', 'žena'], ['sesir', 'šešir'], ['cas', 'čas'], ['sat', 'šat'], ['kosa', 'koša'], ['zito', 'žito'], ['casa', 'čaša'], ['lice', 'liče']],
  es: [['ano', 'año'], ['anos', 'años'], ['papa', 'papá'], ['mama', 'mamá'], ['si', 'sí'], ['tu', 'tú'], ['el', 'él'], ['mi', 'mí'], ['te', 'té'], ['se', 'sé'], ['mas', 'más'], ['esta', 'está'], ['hablo', 'habló'], ['pena', 'peña'], ['cana', 'caña'], ['sueno', 'sueño']],
  fr: [['a', 'à'], ['ou', 'où'], ['la', 'là'], ['du', 'dû'], ['sur', 'sûr'], ['mur', 'mûr'], ['des', 'dès'], ['cru', 'crû'], ['fut', 'fût'], ['jeune', 'jeûne'], ['tache', 'tâche'], ['foret', 'forêt'], ['mais', 'maïs'], ['notre', 'nôtre'], ['votre', 'vôtre'], ['prés', 'près'], ['pêche', 'péché'], ['pécher', 'pêcher'], ['cote', 'côte'], ['cote', 'côté'], ['côte', 'côté'], ['roder', 'rôder'], ['pale', 'pâle'], ['sale', 'salé'], ['marche', 'marché'], ['parle', 'parlé'], ['aime', 'aimé'], ['mange', 'mangé'], ['travaille', 'travaillé'], ['retraite', 'retraité']],
  en: [],
};

export function caseFold(s: string, lang: LanguageCode): string {
  return lang === 'tr' ? s.toLocaleLowerCase('tr-TR') : s.toLocaleLowerCase('en-US');
}

/** NFC, unify quotes/apostrophes, trim, collapse whitespace. Keeps case & punctuation. */
export function cleanText(s: string): string {
  return s.normalize('NFC').replace(/[’ʼ`´]/g, "'").replace(/\s+/g, ' ').trim();
}

/**
 * Full normalization used for comparison: clean + strip punctuation (keeps word-internal apostrophes) + case fold.
 * French: typographic spaces before ; : ! ? and inside « » (incl. U+00A0/U+202F) are whitespace and vanish with the
 * punctuation; ’ and ' are the same apostrophe; "l' homme" equals "l'homme"; œ/æ equal oe/ae.
 */
export function normalizeAnswer(s: string, lang: LanguageCode): string {
  let t = cleanText(s);
  if (lang === 'fr') t = t.replace(/(\p{L})'\s+(?=\p{L})/gu, "$1'"); // elision typed with a space: "j' ai" → "j'ai"
  t = t.replace(PUNCT, ' ');
  t = t.replace(/(^|\s)'+|'+(?=\s|$)/g, '$1'); // leading/trailing apostrophes only
  t = caseFold(t, lang);
  if (lang === 'fr') t = t.replace(/œ/g, 'oe').replace(/æ/g, 'ae'); // ligatures typed without the special key
  return t.replace(/\s+/g, ' ').trim();
}

export function stripDiacritics(s: string): string {
  return s
    .replace(/ß/g, 'ss').replace(/ı/g, 'i').replace(/đ/g, 'dj').replace(/Đ/g, 'Dj')
    .normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');
}

/** Optimal string alignment distance (Damerau-Levenshtein restricted). */
export function editDistance(a: string, b: string): number {
  const A = [...a]; const B = [...b];
  const d: number[][] = Array.from({ length: A.length + 1 }, (_, i) => [i, ...Array(B.length).fill(0)]);
  for (let j = 1; j <= B.length; j++) d[0][j] = j;
  for (let i = 1; i <= A.length; i++) {
    for (let j = 1; j <= B.length; j++) {
      const cost = A[i - 1] === B[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && A[i - 1] === B[j - 2] && A[i - 2] === B[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[A.length][B.length];
}

/** First index where the strings differ (from the start). */
function firstDiff(a: string, b: string): number {
  const A = [...a]; const B = [...b];
  let i = 0;
  while (i < A.length && i < B.length && A[i] === B[i]) i++;
  return i;
}

/**
 * A typo is tolerated only when: both words have ≥ 5 letters, distance is exactly 1,
 * and the difference is not inside the last two letters of the expected word
 * (endings carry grammar: einen/einem, kommst/kommt, evde/evden, kuću/kuća).
 */
function isTolerableTypo(input: string, expected: string): boolean {
  const len = [...expected].length;
  if (len < 5 || [...input].length < 4) return false;
  if (editDistance(input, expected) !== 1) return false;
  return firstDiff(input, expected) < len - 2;
}

function isMinimalPair(a: string, b: string, lang: LanguageCode): boolean {
  const pairs = MINIMAL_PAIRS[lang] ?? [];
  return pairs.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

type Feedback = EvaluationResult['feedback'];
interface TextMatch { verdict: 'correct' | 'almost' | 'incorrect'; feedback: Feedback; matched: string | null; score: number }

function compareOne(input: string, expected: string, lang: LanguageCode, opts: MatchOptions): TextMatch {
  const rawIn = cleanText(input); const rawEx = cleanText(expected);
  const nIn = normalizeAnswer(input, lang); const nEx = normalizeAnswer(expected, lang);
  if (!nIn) return { verdict: 'incorrect', feedback: null, matched: expected, score: 0 };
  if (nIn === nEx) {
    let feedback: Feedback = null;
    const pIn = rawIn.replace(PUNCT, '').replace(/\s+/g, ' ').trim(); const pEx = rawEx.replace(PUNCT, '').replace(/\s+/g, ' ').trim();
    if (pIn !== pEx && caseFold(pIn, lang) === caseFold(pEx, lang)) feedback = 'case';
    return { verdict: 'correct', feedback, matched: expected, score: 1 };
  }
  const tIn = nIn.split(' '); const tEx = nEx.split(' ');
  if (tIn.length !== tEx.length) return { verdict: 'incorrect', feedback: null, matched: expected, score: 0 };

  let diacritic = 0; let typos = 0;
  for (let i = 0; i < tEx.length; i++) {
    const a = tIn[i]; const b = tEx[i];
    if (a === b) continue;
    if (isMinimalPair(a, b, lang)) return { verdict: 'incorrect', feedback: null, matched: expected, score: 0 };
    if (stripDiacritics(a) === stripDiacritics(b)) {
      if (opts.lenient || opts.acceptMissingDiacritics !== false) { diacritic++; continue; }
      return { verdict: 'incorrect', feedback: 'missing_diacritic', matched: expected, score: 0 };
    }
    if ((opts.allowTypos !== false || opts.lenient) && isTolerableTypo(stripDiacritics(a), stripDiacritics(b))) { typos++; continue; }
    return { verdict: 'incorrect', feedback: null, matched: expected, score: 0 };
  }
  const maxTypos = tEx.length > 6 ? 2 : 1;
  if (typos > maxTypos) return { verdict: 'incorrect', feedback: null, matched: expected, score: 0 };
  if (opts.lenient) return { verdict: 'correct', feedback: null, matched: expected, score: 1 };
  return { verdict: 'almost', feedback: typos ? 'typo' : 'missing_diacritic', matched: expected, score: 0.9 };
}

/** Compare free text against a list of accepted answers. */
export function matchText(input: string, answers: string[], lang: LanguageCode, opts: MatchOptions = {}): TextMatch {
  let best: TextMatch = { verdict: 'incorrect', feedback: null, matched: answers[0] ?? null, score: 0 };
  for (const a of answers) {
    const r = compareOne(input, a, lang, opts);
    if (r.verdict === 'correct') return r;
    if (r.verdict === 'almost' && best.verdict !== 'almost') best = r;
  }
  return best;
}

function result(verdict: EvaluationResult['verdict'], score: number, correctAnswer: string | null, feedback: Feedback = null, details?: EvaluationResult['details']): EvaluationResult {
  return { verdict, score, correctAnswer, feedback, ...(details ? { details } : {}) };
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);

/** Evaluate a learner response against an exercise. */
export function evaluate(ex: ExerciseDto, response: ExerciseResponse, opts: MatchOptions = {}): EvaluationResult {
  if (response.kind === 'skipped') return result('ungraded', 0, null);
  const target = ex.targetLanguage;
  switch (ex.archetype) {
    case 'choice': {
      if (response.kind !== 'choice') break;
      const d = ex.data;
      const ok = sameSet(response.selected, d.correct);
      return result(ok ? 'correct' : 'incorrect', ok ? 1 : 0, d.correct.map((i) => d.options[i]?.text).join(', '));
    }
    case 'cloze': {
      if (response.kind !== 'cloze') break;
      const details = ex.data.blanks.map((b, i) => {
        const v = response.values[i] ?? '';
        const m = b.options ? { verdict: b.answers.some((a) => normalizeAnswer(a, target) === normalizeAnswer(v, target)) ? 'correct' : 'incorrect' } : matchText(v, b.answers, target, opts);
        return { index: i, correct: m.verdict !== 'incorrect', almost: m.verdict === 'almost' };
      });
      const okCount = details.filter((x) => x.correct).length;
      const full = ex.data.blanks.reduce((s, b, i) => s.replace('___', b.answers[0] ?? `[${i}]`), ex.data.text);
      const score = okCount / details.length;
      const verdict = okCount === details.length ? (details.some((x) => x.almost) ? 'almost' : 'correct') : 'incorrect';
      return result(verdict, verdict === 'almost' ? 0.9 : score, full, okCount > 0 && okCount < details.length ? 'partial' : null, details.map(({ index, correct }) => ({ index, correct })));
    }
    case 'input': {
      if (response.kind !== 'input') break;
      const m = matchText(response.value, ex.data.answers, ex.data.answerLang, opts);
      return result(m.verdict, m.score, ex.data.answers[0] ?? null, m.feedback);
    }
    case 'order': {
      if (response.kind !== 'order') break;
      const joined = normalizeAnswer(response.sequence.join(' '), target);
      const valid = [ex.data.items, ...ex.data.alternatives].map((seq) => normalizeAnswer(seq.join(' '), target));
      const ok = valid.includes(joined);
      return result(ok ? 'correct' : 'incorrect', ok ? 1 : 0, ex.data.items.join(ex.data.unit === 'word' ? ' ' : '\n'), ok ? null : 'word_order');
    }
    case 'match': {
      if (response.kind !== 'match') break;
      const n = ex.data.pairs.length;
      const correct = response.pairs.filter(([l, r]) => l === r).length;
      return result(correct === n ? 'correct' : 'incorrect', correct / n, null, correct > 0 && correct < n ? 'partial' : null);
    }
    case 'categorize': {
      if (response.kind !== 'categorize') break;
      let total = 0; let ok = 0;
      ex.data.categories.forEach((c, ci) => c.items.forEach((item) => { total++; if (response.assignments[item] === ci) ok++; }));
      return result(ok === total ? 'correct' : 'incorrect', total ? ok / total : 0, null, ok > 0 && ok < total ? 'partial' : null);
    }
    case 'open': {
      if (response.kind !== 'open') break;
      const words = response.text.trim().split(/\s+/).filter(Boolean).length;
      const min = ex.data.minWords ?? 1;
      if (words < Math.max(1, Math.floor(min * 0.5))) return result('incorrect', 0, ex.data.modelAnswer);
      const checks = ex.data.checklist.length;
      const self = response.selfAssessment?.length ?? 0;
      return result('ungraded', checks ? self / checks : 1, ex.data.modelAnswer);
    }
    case 'speak': {
      if (response.kind !== 'speak') break;
      const expected = [...ex.data.expected, ...(ex.data.text ? [ex.data.text] : [])];
      if (response.transcript && expected.length) {
        const m = matchText(response.transcript, expected, target, { lenient: true });
        if (m.verdict === 'correct') return result('correct', response.assessmentScore != null ? Math.max(0.6, response.assessmentScore / 100) : 1, expected[0]);
        return result(response.selfRating && response.selfRating >= 3 ? 'almost' : 'incorrect', 0.5, expected[0]);
      }
      if (response.selfRating) return result(response.selfRating >= 3 ? 'correct' : response.selfRating === 2 ? 'almost' : 'incorrect', (response.selfRating - 1) / 3, expected[0] ?? ex.data.modelAnswer);
      return result('ungraded', 0, expected[0] ?? null);
    }
    case 'roleplay': {
      if (response.kind !== 'roleplay') break;
      const learnerTurns = ex.data.turns.filter((t) => t.learner && t.options);
      const ok = learnerTurns.filter((t, i) => response.choices[i] === t.correct).length;
      const n = learnerTurns.length || 1;
      return result(ok === learnerTurns.length ? 'correct' : 'incorrect', ok / n, null, ok > 0 && ok < n ? 'partial' : null);
    }
    case 'flashcard': {
      if (response.kind !== 'flashcard') break;
      const r = response.rating;
      return result(r >= 3 ? 'correct' : r === 2 ? 'almost' : 'incorrect', (r - 1) / 3, ex.data.back);
    }
    default:
      break;
  }
  return result('incorrect', 0, null);
}

/** Whether a verdict counts as "passed" for progression (almost = accepted with a note). */
export const isAccepted = (v: EvaluationResult['verdict']) => v === 'correct' || v === 'almost';
