// @ts-check
import { defineConfig } from 'astro/config';

// Canonical origin for canonical/hreflang/sitemap/OG URLs.
// Set SITE_URL (e.g. https://gentlingo.app) once the domain is known. On Vercel the production
// domain is picked up automatically from VERCEL_PROJECT_PRODUCTION_URL.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://gentlingo.example');

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
