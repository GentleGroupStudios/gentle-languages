/** Young Serif's "1" reads like a capital I, so level codes (A1…C2) inside display headings are set in Figtree. */
export const levelCodes = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\b([ABC][12])\b/g, '<span class="lv">$1</span>');
