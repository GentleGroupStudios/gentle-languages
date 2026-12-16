/** Word count that works for Latin-script languages incl. apostrophes and hyphens. */
export const countWords = (s: string) => s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
