# Gentlingo: mascot and app icon concepts (round 1)

Three original characters for the owner to choose from. This round contains concepts only; the app has not been changed.

- `comparison.png`: the three app icons side by side, at full size and at 120, 60 and 40 px.
- `<concept>/board.png`: the overview board for one concept (2400 px wide).
- `<concept>/moodboard.png`: palette, font pairing and an app-screen sample.
- `<concept>/icon-preview.png`: the icon at 180, 120, 60, 40 and 29 px on light and dark home screens.
- `<concept>/svg/`: hand-built vector source files (`icon.svg` 1024×1024 opaque, `hero.svg`, `pose-*.svg`).
- `<concept>/png/`: rendered PNGs (icon at 1024 and at every preview size, hero, poses).
- `source/`: the generator scripts. Every image is drawn in code. Run them from `scratch/concepts/` with `node build.mjs`; they need `fonts/fonts.css` from `node fetch-fonts.mjs`, and Chrome or Edge for headless rendering.

All three share one illustration language: a warm cocoa ink outline (never black) with one consistent line weight, flat fills, one clipped shadow tone and one highlight per shape, and rosy cheeks. The concepts use no sparkles, glowing orbs, robots or chat bubbles.

Note: some SVGs use web fonts for the small letters (the shell letters, the "thinking" letters and the "z" of the rest-day pose). Before any production use, convert that text to outlines.

---

## A · Mila, the patchwork tortoise (`mila-tortoise/`)

**Tagline:** "Slow is a speed too."

**Personality:** patient, quietly proud and never in a hurry. She is the friend who says "five minutes is plenty today".

**Pitch:** Mila carries her home on her back: a hand-quilted shell where every patch is stitched with a letter from another language (A, ß, ğ, ñ, č, é). She wears a knitted scarf and a small travel satchel. She is on a journey, not in a race.

**Why it fits:** Gentlingo stands for steady, low-pressure progress, and a tortoise turns slowness into a virtue. The quilt shell gives the brand a system: each language or level you finish adds a patch.

| Role | Hex |
|---|---|
| Terracotta (primary, icon background) | `#D9714A` |
| Honey | `#E7A845` |
| Sage (skin) | `#A7B98E` |
| Plum | `#7E4E68` |
| Scarf red | `#C9463A` |
| Rose | `#E8A397` |
| Oat (background) | `#FBF1E3` |
| Cocoa ink | `#4A2C2A` |

**Fonts:** Fraunces (display, a soft "wonky" serif) and Nunito (body). Both are free on Google Fonts, cover Turkish and Bosnian diacritics, and are available as `@expo-google-fonts/fraunces` and `@expo-google-fonts/nunito`.

**Risks:** A tortoise can feel slow or boring to young users, so it needs lively micro-animation. "Cute turtle" stock art is common, so the patchwork shell and the scarf must always appear. The shell letters disappear at small icon sizes; at 29 px the icon reads as "green face, red scarf". The sage skin must stay muted so it never drifts toward Duolingo green.

---

## B · Tomo, the red panda letter carrier (`tomo-red-panda/`)

**Tagline:** "Every word is a letter from somewhere."

**Personality:** curious, cheerful and a little clumsy. He will happily read the same sentence with you ten times.

**Pitch:** Tomo carries letters between cities. His teal satchel is always full of postcards written in other languages, and he wears a mustard neckerchief. The app icon shows him holding up a postcard with a stamp.

**Why it fits:** Learning a language feels like getting letters from a place you want to go. The postcard motif gives the product a ready-made system: lessons are postcards, finished units are stamps in a passport, and the review queue is the mailbag. It also speaks to the diaspora audience through the idea of letters home.

| Role | Hex |
|---|---|
| Ember rust (fur, primary) | `#C8552E` |
| Deep teal (icon background, satchel) | `#1F5660` |
| Mustard | `#E8B04B` |
| Stamp red | `#D24B3E` |
| Toasted tan | `#E9A46C` |
| Chocolate | `#4E2B25` |
| Letter paper | `#FFF8EC` |
| Ink | `#3A211D` |

**Fonts:** Young Serif (display, a warm old-style serif) and Figtree (body). Both are free on Google Fonts, cover the needed diacritics, and are available as `@expo-google-fonts/young-serif` and `@expo-google-fonts/figtree`.

**Risks:** Red pandas are already popular (the film *Turning Red*, Kung Fu Panda's Shifu, and the fox-like Firefox mark), so the satchel, neckerchief and postcard have to carry the identity. Rust on teal is a familiar complementary pair, so the palette must be kept exact. The face has the most detail of the three, which makes animation slightly more work. Even so, Tomo has the strongest icon at small sizes.

---

## C · Demi, the little teapot (`demi-teapot/`)

**Tagline:** "Pour a cup. Learn a little."

**Personality:** warm, welcoming and a bit playful. Demi is always brewing something and treats every lesson like a chat over tea.

**Pitch:** Demi is a round porcelain teapot. The plum lid looks like a beret, the belly is painted with a band of folk tulips, and Demi has two tiny feet. When a lesson is finished the lid hops. When Demi is thinking, the steam turns into letters.

**Why it fits:** Tea and coffee are the shared ritual of every Gentlingo culture: Turkish çay, Bosnian kahva, the German Kaffee und Kuchen, the English cuppa, and the French and Spanish café. A teapot says "sit down, five calm minutes" better than any animal. The tulip motif appears in Anatolian, Balkan, Dutch and German folk art. This is the most unusual of the three concepts; nothing like it exists among language-app mascots.

| Role | Hex |
|---|---|
| Saffron (icon background) | `#F2B544` |
| Plum glaze (primary) | `#8C3F63` |
| Deep plum | `#6A2C4A` |
| Coral tulip | `#EE7B5B` |
| Tile teal | `#3E7C7A` |
| Porcelain (body) | `#FCEBD5` |
| Milk foam (background) | `#FFFAF1` |
| Aubergine ink | `#3B2230` |

**Fonts:** Fredoka (display, rounded) and Lexend (body, designed for reading ease). Both are free on Google Fonts and available as `@expo-google-fonts/fredoka` and `@expo-google-fonts/lexend`.

**Risks:** Disney's Mrs. Potts is a famous teapot. Demi avoids her through the plum and saffron palette, the beret lid, the tulip band, the feet and a young, playful personality; never draw Demi white with blue and gold. An object is less "cuddly" than an animal, so Demi depends on expressive face and steam animation. Some users may read the steam as smoke, so the curls must stay soft and lilac.

---

## Recommendation

**Tomo (B) first, with Mila (A) as a strong runner-up.**

- Tomo has the most legible and most "store-ready" icon: a big face, a clear silhouette and high contrast on the teal background, and it still reads at 40 and 29 px. A face that looks at you gets more taps in the store.
- The letter-carrier story gives the product a whole design system (postcards, stamps, mailbag, passport) that suits the lesson, achievement and review screens. It also speaks directly to the diaspora audience.
- The rust, teal and mustard palette is warm and very different from Duolingo, Babbel and Busuu, and it does not look like an AI product.
- Mila tells the "gentle" brand story best ("slow is a speed too"), but her icon is busier at small sizes. Demi is the most unique and cozy option, but as an object character it is the riskiest to build emotional attachment with, and the Mrs. Potts comparison will come up.

Next steps after the owner picks a concept: refine the turnaround and a rig for animation (Lottie/Rive), build adaptive and monochrome Android icon layers, a splash screen and a feature graphic, and run a trademark search on the character name together with "Gentlingo".
