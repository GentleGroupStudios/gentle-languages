/** Word count that works for Latin-script languages incl. apostrophes and hyphens. */
export const countWords = (s: string) => s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/**
 * Pronunciation for display, always with exactly one pair of delimiters: content stores IPA as "/pliːz/", older or
 * hand-entered values may lack the slashes or carry them twice. Phonetic [brackets] are kept as they are.
 */
export function formatIpa(ipa: string | null | undefined): string | null {
  const v = (ipa ?? '').trim();
  if (!v) return null;
  if (/^\[.*\]$/.test(v)) return v;
  const core = v.replace(/^\/+|\/+$/g, '').trim();
  return core ? `/${core}/` : null;
}
