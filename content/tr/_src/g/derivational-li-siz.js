const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-derivational-li-siz', level: 'A2', cat: 'word-formation',
  t: '-lI and -sIz: with and without – şekerli, şekersiz // -lI und -sIz: mit und ohne – şekerli, şekersiz // -lI i -sIz: sa i bez – şekerli, şekersiz', tr: '-lI ve -sIz ekleri',
  e: {
    en: `## -lI = with, -sIz = without

Both follow four-way harmony: **-lı/-li/-lu/-lü** and **-sız/-siz/-suz/-süz**. They make **adjectives** from nouns.

| noun | -lI (with) | -sIz (without) |
|---|---|---|
| şeker (sugar) | şeker**li** – sweetened | şeker**siz** – unsweetened |
| kol (sleeve) | kol**lu** – with sleeves | kol**suz** – sleeveless |
| süt (milk) | süt**lü** – with milk | süt**süz** – black |
| iş (work) | – | iş**siz** – unemployed |
| para (money) | para**lı** – paid | para**sız** – free / broke |
| ev (house; marriage) | ev**li** – married | – |

### -lI also means
- **origin**: *İstanbul**lu***, *Bosna**lı***, *nere**li**?* (A1)
- **having a feature**: *çizgi**li*** (striped), *desen**li*** (patterned), *kare**li*** (checked), *uzun saç**lı*** (long-haired), *güneş**li*** (sunny)

### -sIz
*tuz**suz*** (without salt), *acı**sız*** (not spicy), *şeker**siz*** – and also abstract: *sabır**sız*** (impatient), *ev**siz*** (homeless).

### Watch out
- After -sIz, a following vowel does **not** change z: *işsizim* (I'm unemployed).
- *-sIz* is not the same as *değil*: *şekersiz çay* (tea without sugar) vs *çay şekerli değil* (the tea isn't sweet).`,
    de: `## -lI = mit, -sIz = ohne

Beide folgen der vierfachen Harmonie: **-lı/-li/-lu/-lü** und **-sız/-siz/-suz/-süz**. Sie machen aus Nomen **Adjektive**.

| Nomen | -lI (mit) | -sIz (ohne) |
|---|---|---|
| şeker (Zucker) | şekerli – gesüßt | şekersiz – ungesüßt |
| kol (Ärmel) | kollu – mit Ärmeln | kolsuz – ärmellos |
| süt (Milch) | sütlü – mit Milch | sütsüz – ohne Milch |
| iş (Arbeit) | – | işsiz – arbeitslos |
| para (Geld) | paralı – kostenpflichtig | parasız – kostenlos / pleite |

Vergleiche deutsch *-los* (ärmellos, arbeitslos) und *-ig/-isch* (zuckrig).

### -lI bedeutet auch
- **Herkunft**: *İstanbullu, Bosnalı* (A1)
- **Merkmal**: *çizgili* (gestreift), *desenli* (gemustert), *kareli* (kariert), *uzun saçlı* (langhaarig), *güneşli* (sonnig)`,
    bs: `## -lI = sa, -sIz = bez

Oba slijede četverostruku harmoniju: **-lı/-li/-lu/-lü** i **-sız/-siz/-suz/-süz**. Od imenica prave **pridjeve**.

| imenica | -lI (sa) | -sIz (bez) |
|---|---|---|
| şeker (šećer) | şekerli – zaslađen | şekersiz – nezaslađen |
| kol (rukav) | kollu – s rukavima | kolsuz – bez rukava |
| süt (mlijeko) | sütlü – s mlijekom | sütsüz – bez mlijeka |
| iş (posao) | – | işsiz – nezaposlen |
| para (novac) | paralı – plaćen | parasız – besplatan / bez para |

Uporedi bosanske turcizme: *paralija* (od *paralı*) i nastavak **-lija** u *Sarajlija* – dolazi od turskog *-lI*!

### -lI znači i
- **porijeklo**: *İstanbullu, Bosnalı* (A1)
- **osobina**: *çizgili* (prugast), *desenli* (šaren, s uzorkom), *kareli* (kariran), *uzun saçlı* (dugokos), *güneşli* (sunčan)`,
  },
  rules: [
    ['-lI = with / having // -lI = mit // -lI = sa', 'Four-way harmony. // Vierfache Harmonie. // Četverostruka harmonija.', [
      ['Sütlü kahve içerim.', 'I drink coffee with milk. // Ich trinke Kaffee mit Milch. // Pijem kafu s mlijekom.'],
      ['Çizgili bir gömlek aldım.', 'I bought a striped shirt. // Ich habe ein gestreiftes Hemd gekauft. // Kupio sam prugastu košulju.'],
    ]],
    ['-sIz = without // -sIz = ohne // -sIz = bez', 'Four-way harmony. // Vierfache Harmonie. // Četverostruka harmonija.', [
      ['Kolsuz elbise yazın çok rahat.', 'A sleeveless dress is very comfortable in summer. // Ein ärmelloses Kleid ist im Sommer sehr bequem. // Haljina bez rukava je ljeti jako udobna.'],
      ['Kardeşim şu an işsiz.', 'My brother is unemployed at the moment. // Mein Bruder ist zurzeit arbeitslos. // Brat je trenutno nezaposlen.'],
    ]],
  ],
  mist: [
    ['kolsız', 'kolsuz', 'Harmony: o → -suz. // Harmonie: o → -suz. // Harmonija: o → -suz.'],
    ['şeker yok çay', 'şekersiz çay', 'Use -sIz for "without". // „ohne“ = -sIz. // „bez“ = -sIz.'],
    ['sütli', 'sütlü', 'Harmony: ü → -lü. // Harmonie: ü → -lü. // Harmonija: ü → -lü.'],
  ],
  x: [
    Z('affix_exercise', 'kol___ (with) · kol___ (without) · süt___ (with) · tuz___ (without)', ['lu :: lu,lı,lü', 'suz :: suz,sız,süz', 'lü :: lü,li,lu', 'suz :: suz,sız,siz']),
    M('word_matching', [['şekerli', 'şekersiz'], ['sütlü', 'sütsüz'], ['kollu', 'kolsuz'], ['acılı', 'acısız']], { i: 'Match the opposites. // Ordne die Gegensätze zu. // Spoji suprotnosti.' }),
    I('translate_sentence', 'Translate: tea without sugar // Übersetze: Tee ohne Zucker // Prevedi: čaj bez šećera', 'şekersiz çay|şekersiz bir çay'),
  ],
  rel: 'vowel-harmony-four-way derivational-lik derivational-ci adjectives',
};
