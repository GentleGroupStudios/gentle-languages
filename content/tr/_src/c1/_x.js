// C1 helpers (not a chapter module: gen.js only reads cNN.js).
// fin(ch): fills missing review lists. Lesson n (2–9) reviews lesson n-1's vocabulary (max 6),
// lesson 10 reviews all vocabulary of lessons 1–9. Explicit `r` values are kept; `rr` adds extra review ids.
const slugs = (l) => ((l && l.v) || []).map((v) => v.id.replace(/^tr-v-/, ''));
function rev(ch) { const ids = []; for (let i = 1; i <= 9; i++) ids.push(...slugs(ch[i])); return ids.join(' '); }
function fin(ch) {
  for (let i = 2; i <= 9; i++) if (ch[i] && ch[i].r === undefined) ch[i].r = slugs(ch[i - 1]).slice(0, 6).join(' ');
  if (ch[10] && ch[10].r === undefined) ch[10].r = rev(ch);
  for (const l of Object.values(ch)) if (l.rr) { l.r = [l.r || '', l.rr].join(' ').trim(); delete l.rr; }
  return ch;
}
module.exports = { rev, fin };
