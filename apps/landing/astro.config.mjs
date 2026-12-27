// @ts-check
import { defineConfig } from 'astro/config';

// Canonical origin for canonical/hreflang/sitemap/OG URLs.
// Production domain: gentlingo.gentlegroup.de. SITE_URL overrides it (e.g. for a staging build).
const site = process.env.SITE_URL || 'https://gentlingo.gentlegroup.de';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
