# Gentlingo landing page

Static marketing site for Gentlingo, built with [Astro](https://astro.build) 5. It needs no client framework. The only JavaScript is the small inline theme toggle.

- **Locales:** English at `/`, plus `/de/`, `/tr/`, `/bs/`, `/es/` and `/fr/`, with hreflang links and a language switcher.
- **Pages per locale:** home, `/privacy/`, `/terms/`, `/support/` and `/delete-account/`.
- **Also generated:** `sitemap.xml` (with hreflang alternates), `robots.txt`, a 404 page and JSON-LD (Organization, MobileApplication, FAQPage). The JSON-LD contains no ratings, prices or download counts.
- **Light and dark mode:** follows the system setting. The header toggle stores the choice in `localStorage`; the site sets no cookies and has no analytics or tracking.
- **Motion:** respects `prefers-reduced-motion`. The scroll-driven animations (CSS `animation-timeline`) and cross-document View Transitions only run in browsers that support them. Other browsers show the static page.

## Develop and build

You need Node 18.20+, 20.3+ or 22+.

```bash
cd apps/landing
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in apps/landing/dist
npm run preview    # serve dist on http://localhost:4321
```

### Optional scripts

Their output is committed, so neither `npm run build` nor Vercel needs them.

| Command | What it does |
|---|---|
| `npm run assets` | Copies brand assets from `packages/brand` (read-only) and `store-assets/marketing/brand`. It subsets the fonts to WOFF2, draws the picture postcards and stamps with the brand generators, and copies the legal drafts from `docs/legal` to `src/legal`. Run it after the brand or the legal drafts change. |
| `npm run og` | Renders the six Open Graph images (`public/og/og-<locale>.png`, 1200×630) with the local Chrome or Edge. |
| `npm run shots` | Takes full-page screenshots of the running preview and saves them to `preview/`. Start `npm run preview` first. |

`og` and `shots` use `playwright-core` with the Chrome or Edge you already have installed, so no browser is downloaded. If neither is found, set `CHROME_PATH`.

## Deploy on Vercel

1. Create a Vercel project from this repository.
2. Set **Root Directory** to `apps/landing`. Everything else comes from `vercel.json`: framework Astro, `npm run build`, output `dist`, trailing slashes and cache/security headers.
3. The production domain is `https://gentlingo.gentlegroup.de` (set in `astro.config.mjs`; used for canonical URLs, hreflang, the sitemap and OG URLs). Set `SITE_URL` only to override it, e.g. for a staging build. In Vercel, add `gentlingo.gentlegroup.de` under Project → Domains and create the DNS record Vercel shows (usually a CNAME `gentlingo` → `cname.vercel-dns.com`) at the DNS host of gentlegroup.de.

## Where to change things

| What | Where |
|---|---|
| **Store links** | `src/data/stores.ts`. An empty value shows "Coming soon" and no link. Paste the public App Store, Google Play or web-app URL and rebuild. |
| **Real screenshots** | `src/data/screenshots.ts` points every locale to `public/screenshots/<locale>/{home,lesson,review}.webp` (600×1300 WebP, made from the raw iPhone store captures in `store-assets/ios/<lang>/screenshots/raw/`: `02-home`, `04-lesson`, `06-review`). Regenerate them when the app UI changes. An empty slot falls back to the drawn HTML/CSS sketch in `src/components/Phone.astro`, which carries a "sketch, not a screenshot" note. |
| **Copy (all languages)** | `src/i18n/en.ts` sets the shape. `de.ts`, `tr.ts`, `bs.ts`, `es.ts` and `fr.ts` must match it, and TypeScript checks this. Claims follow `store-assets/generate-listings.cjs`. Only use numbers that can be traced to the repo. |
| **Legal texts** | Edit `docs/legal/*.md` (the source of truth), then run `npm run assets`. `[bracketed]` placeholders are highlighted on the page. The support and delete-account texts are in the locale files (`support`, `deletion`). |
| **Waitlist** | `src/components/sections/Cta.astro`. The form is switched off on purpose (`inert` and `disabled`, no action) because there is no backend. To turn it on, connect a privacy-friendly endpoint, remove `inert` and `disabled`, and update the privacy policy. |
| **Sections** | `src/components/sections/*.astro`, put together in `src/components/HomePage.astro`. |
| **Design tokens** | `src/styles/global.css` (values from `packages/brand/tokens.json`). |

## Brand rules followed here

- **Young Serif:** used for display text only, never faked bold (`font-synthesis: none`). Its "1" looks like an "I", so level codes in headings are wrapped in Figtree (`src/i18n/format.ts`).
- **Caveat:** used only for handwritten accents.
- **Character art in dark mode:** placed on the light illustration plate.
- **Levels:** never shown as locked. The level list uses the open-lock icon.
- **Fonts:** self-hosted from `public/fonts/`, with licences in `public/fonts/OFL-*.txt`. No font CDN.

## Layout

```text
apps/landing/
  astro.config.mjs  vercel.json  package.json
  public/            fonts/ art/ tex/ og/ favicon + app icons, site.webmanifest
  scripts/           sync-assets.mjs  render-og.mjs  screenshots.mjs
  src/
    brand/           icons/ (svg, svg-line) and logo/ copied from packages/brand
    components/      Header, Footer, Phone, StoreButtons, Icon, Wordmark, DocShell, *Page, sections/
    data/            stores.ts  screenshots.ts
    i18n/            locales.ts  en|de|tr|bs|es|fr.ts  format.ts
    layouts/Base.astro
    legal/           copies of docs/legal/*.md
    pages/           index, privacy, terms, support, delete-account, [lang]/…, sitemap.xml.ts, robots.txt.ts, 404
    styles/global.css
  preview/           screenshots and Lighthouse reports (for review; not deployed)
```

## Open items

- Store URLs: fill in once the listings are live.
- Legal review: the privacy, terms, support and delete-account pages are drafts with a visible banner. They still have placeholders for the company name, address, emails, retention periods, minimum age and governing law.
- Waitlist backend: none yet, so the form is disabled.
- Native-speaker check of the de, tr, bs, es and fr copy before launch.
- Set `SITE_URL` when the domain is decided.
