# @gentlingo/brand

The Gentlingo brand system: **Tomo, the red panda letter carrier**, his illustration library, a custom icon set, design tokens, app icon sources and the brand guide.

Open `guide.html` in a browser (self-contained), or look at `guide.png`.

> Every word is a letter from somewhere.
> Lessons are **postcards**, finished units are **stamps** in your **passport**, the review queue is Tomo's **mailbag**.

## What is in here

| Path | Contents |
|---|---|
| `illustrations/svg/*.svg` | 33 illustrations. All text is converted to outlines, so no fonts are needed. |
| `illustrations/png/*.png` | The same illustrations at `@1x`, `@2x` and `@3x` (Metro picks the right one). |
| `illustrations/index.ts` | `illustrations['tomo-hero']` is the `require()` map, plus `illustrationSize` (pt) and `walkFrames`. |
| `animation/` | Walk cycle for loading (4 frames as SVG and PNG at 160 pt), `tomo-walk-animated.svg` and `tomo-idle-animated.svg` (CSS, for the web/landing page), and `tomo-parts.svg` with `tomo-parts.json` (named layers with pivots for Reanimated). |
| `icons/` | 82 icons: `svg/` (with accent) and `svg-line/` (single colour), and React Native components (`BrandIcon`, `Icon<Name>`, `iconData`, `legacyIconMap`). |
| `tokens.json`, `tokens.ts` | Palette (light and cozy dark), fonts, type scale, spacing, radii, shadows and motion. |
| `contrast.json` | WCAG contrast results for 86 colour pairs. All of them pass AA. |
| `textures/` | Optional patterns: paper grain, paper fibres, airmail border, postal dots, postmark waves and stamp edge (SVG and PNG tiles @2x). |
| `logo/` | `wordmark.svg`, `lockup.svg` (Tomo disc + wordmark) and the `-light` variants for dark backgrounds, all outlined. |
| `fonts/` | The TTFs used to outline text, with their OFL licences. The app loads fonts from `@expo-google-fonts` instead. |
| `manifest.json` | Machine-readable list of illustrations with their size and intended use. |
| `src/` | The generators. Every image is drawn in code. |

App icons are written to `store-assets/marketing/brand/*.svg`. `scripts/render-brand.mjs` renders them to `store-assets/marketing/brand/png/` and `apps/mobile/assets/images/`.

## Rebuild

```bash
cd packages/brand
npm install          # once: opentype.js (outlines text at build time)
npm run build        # everything: art, icons, tokens, app icons (+ scripts/render-brand.mjs), guide
node src/build.mjs icons | tokens | appicon | guide   # one part only
```

You need Chrome or Edge installed (or set `CHROME_PATH`). The renderer talks to headless Chrome over the DevTools protocol and needs no npm packages. A full build takes about 25 s.

## Illustration library

All character art is 640×640 at 240 pt base size unless noted. Spots and badges are 240×240 at 96 pt. Onboarding scenes are 800×640 at 320 pt.

| Name | Use |
|---|---|
| `tomo-hero` | default mascot, splash, marketing |
| `tomo-wave` | greetings, sign-in, welcome back |
| `tomo-celebrate` | lesson complete (paper confetti, no sparkles) |
| `tomo-proud-stamp` | achievement, unit complete, new stamp |
| `tomo-read-letter` | lesson intro, reading and story screens |
| `tomo-think` | hints, quiz intro (floating ğ ñ ß é tiles) |
| `tomo-sleep-mailbag` | empty review queue, rest day |
| `tomo-search-map` | empty search, nothing found |
| `tomo-oops` | error state (tripped, postcards spilled) |
| `tomo-offline` | offline (umbrella and tea). Viewbox 640×810. |
| `tomo-streak-lantern` | streak and consistency, gently ("your light is on") |
| `tomo-head` | head only, 96 pt: notifications, small places |
| `tomo-head-badge` | head on a teal disc: tutor chat avatar, profile placeholder |
| `tomo-peek` | head and paws peeking over a card edge (640×360). Place it flush on top of a card. |
| `onboarding-welcome` / `-language` / `-goal` / `-ready` | the 4 onboarding steps |
| `badge-a1` … `badge-c1` | level stamps: A1 teal postmark, A2 mustard rosette, B1 rust perforated stamp, B2 sage octagon, C1 red wax seal |
| `spot-postcard`, `spot-stamp`, `spot-passport`, `spot-mailbag`, `spot-envelope`, `spot-teacup`, `spot-lantern`, `spot-map`, `spot-letter`, `spot-stamp-row` | small spots for cards, lists and empty states |

Style rules:
- Outlines are cocoa `#3A211D` (never black), one weight (7 units per 600).
- Fills are flat, with one clipped shadow and one highlight per shape, and rosy cheeks.
- Tomo always wears the mustard neckerchief. The teal satchel appears when the pose allows it.

**Dark mode:** the chocolate body disappears on the dark background. Place character art on the `illustrationPlate` colour (`#F3E2CB`) as a disc or card, like a pool of lamplight. Spots and badges work directly on dark surfaces.

**Loading:** cycle `walkFrames` at about 180 ms per frame. Alternatively, animate `tomo-parts.svg` layers around their pivots: tail ±6°, upper-body bob 6 pt, satchel ±4°, blink every 4.8 s. When Reduce Motion is on, show the static `tomo-hero` (or frame 2).

## Icons

The set is drawn on a 24 px grid with a ~2 px cocoa line, round caps and soft hand-made curves. The optional accent fill is nudged +0.7/+0.7, which gives an off-register, two-colour letterpress look. Use the accent only for active and highlighted states (for example the selected tab with `accent={colors.highlight}`). Everywhere else, leave the accent `null`.

```tsx
import { BrandIcon, IconLearn, legacyIconMap } from '@gentle/brand/icons';
<BrandIcon name="practice" size={24} color={theme.colors.textSubtle} />
<IconLearn size={26} color={theme.colors.primary} accent={theme.colors.highlight} />
```

Props: `name`, `size` (24), `color` (`#3A211D`), `accent` (`null`), `strokeWidth` (2), and `accessibilityLabel`. Icons are hidden from screen readers unless you give an `accessibilityLabel`.

Groups:

| Group | Icons |
|---|---|
| tabs | learn (postcard), practice (satchel), explore (folded map), profile (passport), tutor (Tomo's face) |
| audio | play, pause, stop, slow (snail), volume, replay, mic, headphones |
| navigation | back, next, chevrons ×4, close, menu, external, logout |
| actions | check, plus, minus, search, filter, settings, download, downloaded, bookmark, share, send, edit, trash, refresh, eye, eyeOff, copy |
| status | info, warning, help, offline, bell, shield, key, lockOpen |
| learning | grammar, cards, chat, pencil, translate, listening, target, lightbulb, history, chart, textSize |
| progress | star, trophy (rosette), stamp, lantern, calendar, clock, heart, gem, leaf |
| world | globe, postcard, mail, mailbag, tea, user, userPlus, sun, moon, cloud, grid, list, layers, dot |

`legacyIconMap` maps every name used by the current `apps/mobile/src/components/ui/Icon.tsx` to a brand icon, for example `flame → lantern`, `alert → warning`, `book → grammar`, `lock → lockOpen` and `sparkles → star`. The `google` and `apple` marks stay as they are. On purpose, there is no closed padlock and no flame.

Small-size check: every icon was rendered at 24, 20 and 16 px (see the guide). They all read at 20 px. At 16 px the detailed ones (stamp, translate, tutor, slow) are still recognisable but busier, so keep those at 20 px or larger.

## Tokens

`tokens.ts` exports `brand`, `palette.light`, `palette.dark`, `fonts`, `typeScale`, `spacing`, `radius`, `shadows`, `motion` and `illustration`. The palette keys are the same as in `apps/mobile/src/design/tokens.ts` (`Palette`), plus four new keys: `highlight`, `highlightSoft`, `onHighlight` and `illustrationPlate`.

Light (paper and cocoa):

| Token | Light | Dark |
|---|---|---|
| background | `#FBF3E6` | `#1C1412` |
| surface | `#FFFBF4` | `#271D1A` |
| text | `#3A211D` | `#F7EBDD` |
| textMuted | `#664639` | `#D9C5B3` |
| textSubtle | `#7A5A4C` | `#B8A291` |
| primary | `#1F5660` | `#86C8C9` |
| accent | `#AE4326` | `#F2A27F` |
| highlight | `#E8B04B` | `#EDC06A` |

The dark mode is called "lamp-lit study": warm cocoa night tones, never blue-black.

Rules:
- Mustard and rust (`#C8552E`) are fill colours. Use `accent` for coloured text.
- Text on mustard is always ink.
- All 86 checked pairs pass WCAG AA: 4.5:1 for text and 3:1 for borders and focus. The lowest ratio is `accent` on `accentSoft` in light mode, at 4.58:1.

### Fonts

Install them with `npx expo install @expo-google-fonts/young-serif @expo-google-fonts/figtree @expo-google-fonts/caveat`.

| Role | Font | Export names |
|---|---|---|
| display / headings / target sentences | **Young Serif** | `YoungSerif_400Regular` |
| body / UI | **Figtree** | `Figtree_400Regular`, `Figtree_500Medium`, `Figtree_600SemiBold`, `Figtree_800ExtraBold` |
| handwriting accent (postcard notes only, 20 pt and up) | **Caveat** | `Caveat_600SemiBold` |

Glyph check: all three fonts contain every character of ğ Ğ ş Ş ı İ ç Ç č Č ć Ć ž Ž đ Đ š Š ß ñ Ñ é É œ Œ ä ö ü à â ê è î ô û ù ¿ ¡ « ». The build verifies this and writes the result to `tokens.json → glyphCheck`.

Important for the redesign:
- **Young Serif has one weight.** On a custom font face, never set `fontWeight`, because Android then fakes bold or falls back to the system font. Select the weight by font family instead, which is what `typeScale[*].font` already does.
- **Young Serif's "1" looks like a small capital I.** "A1" can read as "AI". Set level codes, numbers, counters and stats in Figtree. The badges already do this.

### Type scale (pt)

| Variant | Size / line height | Font | Notes |
|---|---|---|---|
| display | 34/40 | Young Serif | |
| title | 27/33 | Young Serif | |
| heading | 21/27 | Young Serif | |
| subheading | 17/23 | Figtree 600 | |
| body | 16/24 | Figtree 400 | |
| bodyStrong | 16/24 | Figtree 600 | |
| callout | 15/21 | Figtree 400 | |
| caption | 13/18 | Figtree 500 | |
| overline | 12/16 | Figtree 800 | uppercase, +1.2 tracking |
| target | 24/32 | Young Serif | the foreign-language sentence |
| button | 16/20 | Figtree 800 | |
| hand | 24/28 | Caveat | |

### Space, radii, shadows

- **Spacing:** 2 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64.
- **Radii:** xs 4, sm 8, md 12, lg 18, xl 26, card 20, sheet 28, pill.
- **Shadows** are warm and tinted with chocolate (`#4E2B25`): `low`, `mid` and `high`. `paper` is a crisp 3 pt offset with no blur, which makes a card look printed; use it for postcards.

### Motion

| Name | Value |
|---|---|
| durations | instant 90, fast 160, base 240, slow 400, gentle 640, idle loop 2400 ms |
| easing | `settle` (.3,.7,.4,1) is the default, `enter` (.2,.8,.2,1), `exit` (.4,0,1,1), `breathe` (.45,0,.55,1) |
| springs | `soft` (damping 18, stiffness 160), `pop` (12 / 220) for stamps landing |

Behaviour rules:
- A wrong answer gets a 2° wobble, never a red flash or buzz.
- Stamps land with the `pop` spring (scale 1.15 → 1).
- When Reduce Motion is on, use crossfades only.

## App icon and store assets

| File | Contents |
|---|---|
| `store-assets/marketing/brand/icon.svg` | 1024, opaque teal, Tomo holding a postcard. `render-brand` strips the alpha channel, so the iOS and Play icons are RGB PNGs. |
| `adaptive-foreground.svg` / `-background.svg` / `-monochrome.svg` | Android adaptive layers. The foreground stays inside the 66/108 safe circle. The monochrome layer is one colour with the eyes, nose, mouth and postcard cut out. |
| `splash-icon.svg` | Tomo's head on a teal disc. It reads on both splash backgrounds (`#FBF8F3` and `#111615`). |
| `favicon.svg` | Head on a rounded teal square, rendered at 48 and 192 px. |
| `feature-graphic.svg` | Play feature graphic, 1024×500, with no text (locale-neutral). Tomo is centred, with postcards from six places around him. |
| `png/icon-29/40/60/120/180.png`, `png/icon-preview.png` | Real-size checks on light and dark home screens. The face and postcard still read at 29 px. |

## Notes for the redesign agent

1. **Use the package from the app** the same way `@gentle/shared` is used:
   - add `packages/brand` to `metro.config.js` `watchFolders`, with an `extraNodeModules` alias such as `@gentle/brand`;
   - add a `tsconfig` path;
   - add a jest `moduleNameMapper` entry.

   Alternatively, copy the PNGs you need into the app. The TS and TSX files only import `react` and `react-native-svg`.
2. **Two app config values are now off-brand.** I was not allowed to edit `app.config.ts`, so please change them:
   - `android.adaptiveIcon.backgroundColor` is `#1E5A55`; the brand value is `#1F5660`;
   - `web.themeColor` is `#1E5A55`.

   For the splash backgrounds, consider `#FBF3E6` (light) and `#1C1412` (dark).
3. **Swap `apps/mobile/src/design/tokens.ts` to `palette` from `tokens.ts`.** The keys are compatible. Load the five font faces with `useFonts` before hiding the splash screen.
4. **Use `BrandIcon` + `legacyIconMap`.** This lets you replace `components/ui/Icon.tsx` without touching every call site.
5. **Levels are never locked.** Show the badge stamps as collectible, and use `lockOpen` only if you need a "free" indicator.
