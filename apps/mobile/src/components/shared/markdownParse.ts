/** Pure Markdown parsing used by components/shared/Markdown.tsx (kept React-free so it can be tested and reused). */
export type Block =
  | { k: 'h'; level: number; text: string }
  | { k: 'p'; text: string }
  | { k: 'ul' | 'ol'; items: string[] }
  | { k: 'quote'; text: string }
  | { k: 'hr' }
  | { k: 'table'; rows: string[][] }
  | { k: 'code'; text: string };

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push({ k: 'code', text: buf.join('\n') });
      continue;
    }
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) { out.push({ k: 'h', level: h[1].length, text: h[2] }); i++; continue; }
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { out.push({ k: 'hr' }); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        const cells = lines[i].trim().slice(1, -1).split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      out.push({ k: 'table', rows });
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*+]\s+/, ''));
      out.push({ k: 'ul', items });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''));
      out.push({ k: 'ol', items });
      continue;
    }
    if (line.startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push({ k: 'quote', text: buf.join(' ') });
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+[.)]\s|\s*\|)/.test(lines[i])) buf.push(lines[i++].trim());
    out.push({ k: 'p', text: buf.join(' ') });
  }
  return out;
}

export type InlineNode =
  | string
  | { t: 'b' | 'i' | 's'; children: InlineNode[] }
  | { t: 'code'; text: string }
  | { t: 'link'; label: string; url: string };

type Delim = { d: true; ch: string; count: number; orig: number; canOpen: boolean; canClose: boolean; intraword: boolean };
type Item = InlineNode | Delim;

const isSpace = (c: string | undefined) => c === undefined || /\s/u.test(c);
const isPunct = (c: string | undefined) => c !== undefined && /[\p{P}\p{S}]/u.test(c);
const isApostrophe = (c: string | undefined) => c === "'" || c === '’';
const isWord = (c: string | undefined) => c !== undefined && /[\p{L}\p{N}]/u.test(c);
const isDelim = (x: Item | undefined): x is Delim => typeof x === 'object' && x !== null && 'd' in x;

/**
 * Inline Markdown following the CommonMark emphasis rules (delimiter runs, left/right flanking, rule of three):
 * **bold**, *italic*, ~~strike~~, nesting such as ***Wo** wohnst du?*, ***A** / **B***, ***x* = y**, `code`,
 * [links](url) and backslash escapes. Unmatched delimiters stay literal, so linguistic marks like "*in den Fetttopf"
 * (incorrect form) and the German gender star (Lehrer*innen: never emphasis inside a word) are shown as written.
 */
export function parseInline(s: string): InlineNode[] {
  const items: Item[] = [];
  let buf = '';
  const flush = () => { if (buf) { items.push(buf); buf = ''; } };
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\' && i + 1 < s.length && /[\\`*_~[\]()#|>-]/.test(s[i + 1])) { buf += s[i + 1]; i += 2; continue; }
    if (c === '`') {
      const j = s.indexOf('`', i + 1);
      if (j > i + 1) { flush(); items.push({ t: 'code', text: s.slice(i + 1, j) }); i = j + 1; continue; }
    }
    if (c === '[') {
      const m = /^\[([^\]]+)\]\(([^)\s]+)\)/.exec(s.slice(i));
      if (m) { flush(); items.push({ t: 'link', label: m[1], url: m[2] }); i += m[0].length; continue; }
    }
    if (c === '*' || c === '_' || c === '~') {
      let run = 0;
      while (s[i + run] === c) run++;
      const prev = s[i - 1];
      const next = s[i + run];
      // An apostrophe inside the run's word is part of a contraction or elision (I**'ve lived**, **n’**habite), so it
      // counts as a letter on the inner side; outside (*Do you work?*'tür) it stays punctuation.
      const left = !isSpace(next) && (!isPunct(next) || isApostrophe(next) || isSpace(prev) || isPunct(prev));
      const right = !isSpace(prev) && (!isPunct(prev) || isApostrophe(prev) || isSpace(next) || isPunct(next));
      let canOpen = left;
      let canClose = right;
      if (c === '_') { canOpen = left && (!right || isPunct(prev)); canClose = right && (!left || isPunct(next)); }
      if (c === '*' && run === 1 && isWord(prev) && isWord(next)) { canOpen = false; canClose = false; } // Lehrer*innen (rot**e** stays bold)
      if (c === '~' && run !== 2) { canOpen = false; canClose = false; }
      // Emphasised punctuation mark right after a word: "where it is**?***" (bold "?" inside the italic sentence)
      if (c !== '~' && !canOpen && isWord(prev) && isPunct(next) && s[i + run + 1] === c) canOpen = true;
      flush();
      items.push({ d: true, ch: c, count: run, orig: run, canOpen, canClose, intraword: isWord(prev) && isWord(next) });
      i += run;
      continue;
    }
    buf += c;
    i++;
  }
  flush();

  // CommonMark "process emphasis" (without the openers_bottom optimisation; texts are short)
  let ci = 0;
  while (ci < items.length) {
    const closer = items[ci];
    if (!isDelim(closer) || !closer.canClose || closer.count === 0) { ci++; continue; }
    let oi = ci - 1;
    for (; oi >= 0; oi--) {
      const o = items[oi];
      if (!isDelim(o) || o.ch !== closer.ch || !o.canOpen || o.count === 0) continue;
      if (closer.ch === '~' && o.count !== closer.count) continue;
      // A run inside a word (tanışıyor**muşuz gibi**) never closes a smaller run such as the outer *…* of a sentence.
      if (closer.intraword && closer.canOpen && o.count < closer.count) continue;
      const ruleOfThree = (o.canClose || closer.canOpen) && (o.orig + closer.orig) % 3 === 0 && !(o.orig % 3 === 0 && closer.orig % 3 === 0);
      if (!ruleOfThree) break;
    }
    if (oi < 0) { ci++; continue; }
    const opener = items[oi] as Delim;
    const use = closer.ch === '~' ? 2 : opener.count >= 2 && closer.count >= 2 ? 2 : 1;
    opener.count -= use;
    closer.count -= use;
    const node: InlineNode = { t: closer.ch === '~' ? 's' : use === 2 ? 'b' : 'i', children: finish(items.slice(oi + 1, ci)) };
    items.splice(oi + 1, ci - oi - 1, node);
    ci = oi + 2;
    if (opener.count === 0) { items.splice(oi, 1); ci--; }
    if (closer.count === 0) items.splice(ci, 1);
  }
  return finish(items);
}

/** Leftover delimiters become literal text; adjacent strings are merged. */
function finish(items: Item[]): InlineNode[] {
  const out: InlineNode[] = [];
  for (const x of items) {
    const v: InlineNode = isDelim(x) ? x.ch.repeat(x.count) : x;
    if (v === '') continue;
    const last = out[out.length - 1];
    if (typeof v === 'string' && typeof last === 'string') out[out.length - 1] = last + v;
    else out.push(v);
  }
  return out;
}

/** The text a reader sees for parsed inline nodes (formatting removed). */
export function inlinePlainText(nodes: InlineNode[]): string {
  return nodes.map((n) => (typeof n === 'string' ? n : n.t === 'code' ? n.text : n.t === 'link' ? n.label : inlinePlainText(n.children))).join('');
}
