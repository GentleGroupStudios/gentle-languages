// B2 helpers (not a chapter module: gen.js only reads cNN.js).
// rev(ch): space-separated vocab slugs of lessons 1..9 for the chapter review lesson.
function rev(ch) {
  const ids = [];
  for (let i = 1; i <= 9; i++) for (const v of (ch[i] && ch[i].v) || []) ids.push(v.id.replace(/^tr-v-/, ''));
  return ids.join(' ');
}
module.exports = { rev };
