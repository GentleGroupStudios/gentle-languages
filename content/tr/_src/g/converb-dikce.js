const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-dikce', level: 'B2', cat: 'converbs',
  t: 'The converb -DIkçA: "the more … the more", "whenever", gradual change (gittikçe, giderek) // Das Konverb -DIkçA // Glagolski prilog -DIkçA', tr: '-DIkçA zarf-fiili',
  e: {
    en: `## -DIkçA

Forms: **-dıkça, -dikçe, -dukça, -dükçe** and after voiceless consonants **-tıkça, -tikçe, -tukça, -tükçe** (*çalış-tıkça, git-tikçe*). It takes **no person ending**; the subject (if different) stays in the nominative.

### Three meanings
1. **"The more … the more"** – proportional change: *Okudukça öğreniyorsun.* (The more you read, the more you learn.) Often with **daha**: *Büyüdükçe daha sakin oluyor.*
2. **"Whenever / every time"**: *İstanbul'a geldikçe bizi ziyaret ediyor.* *Fırsat buldukça yürüyorum.*
3. **"As (gradually)"**: *Hava karardıkça sokaklar boşaldı.* *Zaman geçtikçe alıştım.*

### Negative
*-mAdIkçA* = "unless / as long as … not": *Sen söylemedikçe kimse bilmeyecek.* (As long as you don't tell, nobody will know.) *Çalışmadıkça başaramazsın.* (Unless you work, you won't succeed.)

### Lexicalised forms
- **gittikçe** (increasingly) – *Hava gittikçe soğuyor.*
- **oldukça** (quite, fairly) – *Oldukça zor bir sınavdı.* (no "whenever" meaning!)
- **giderek, git gide** (increasingly), **her geçen gün** (with each passing day), **yavaş yavaş** (little by little).

### Compare
- *-DIkçA*: repeated / proportional – *Geldikçe getiriyor.* (He brings something every time he comes.)
- *-(y)IncA*: once, "when / as soon as" – *Gelince söyle.*
- *-DIğI sürece*: "as long as" (condition) – *Çalıştığın sürece başarırsın.*`,
    de: `## -DIkçA

Formen: -dıkça, -dikçe, -dukça, -dükçe; nach stimmlosen Konsonanten -tıkça usw. **Keine Personalendung.**

1. **„je mehr … desto“**: *Okudukça öğreniyorsun.* · mit *daha*: *Büyüdükçe daha sakin oluyor.*
2. **„immer wenn“**: *İstanbul'a geldikçe bizi ziyaret ediyor.*
3. **„während allmählich“**: *Hava karardıkça sokaklar boşaldı.*
- Verneint **-mAdIkçA** = „solange nicht / außer wenn“: *Çalışmadıkça başaramazsın.*
- Feste Formen: **gittikçe, giderek, git gide** (zunehmend), **oldukça** (ziemlich!), *her geçen gün, yavaş yavaş*.
- Vergleich: *-(y)IncA* = einmal „als/sobald“; *-DIğI sürece* = „solange“.`,
    bs: `## -DIkçA

Oblici: -dıkça, -dikçe, -dukça, -dükçe; iza bezvučnih suglasnika -tıkça itd. **Bez ličnog nastavka.**

1. **„što više … to više“**: *Okudukça öğreniyorsun.* · s *daha*: *Büyüdükçe daha sakin oluyor.*
2. **„kad god“**: *İstanbul'a geldikçe bizi ziyaret ediyor.*
3. **„kako postepeno“**: *Hava karardıkça sokaklar boşaldı.*
- Odrično **-mAdIkçA** = „dok ne / osim ako“: *Çalışmadıkça başaramazsın.*
- Ustaljeno: **gittikçe, giderek, git gide** (sve više), **oldukça** (prilično!), *her geçen gün, yavaş yavaş*.
- Poređenje: *-(y)IncA* = jednom „kad/čim“; *-DIğI sürece* = „dokle god“.`,
  },
  rules: [
    ['"The more … the more" // „je mehr … desto“ // „što više … to više“', 'V-DIkçA (daha) …', [
      ['İnsan gezdikçe dünyayı daha iyi anlıyor.', 'The more you travel, the better you understand the world. // Je mehr man reist, desto besser versteht man die Welt. // Što više putuješ, bolje razumiješ svijet.'],
    ]],
    ['"Whenever" // „immer wenn“ // „kad god“', 'fırsat buldukça · geldikçe', [
      ['Canım sıkıldıkça denize bakıyorum.', 'Whenever I feel down, I look at the sea. // Immer wenn ich traurig bin, schaue ich aufs Meer. // Kad god mi je teško, gledam u more.'],
    ]],
    ['Negative: -mAdIkçA = unless // verneint: solange nicht // odrično: osim ako', 'söylemedikçe · çalışmadıkça', [
      ['Sen izin vermedikçe kimse odana girmeyecek.', 'As long as you don\'t allow it, nobody will enter your room. // Solange du es nicht erlaubst, betritt keiner dein Zimmer. // Dok ti ne dozvoliš, niko neće ući u tvoju sobu.'],
    ]],
    ['Gradual change: gittikçe, giderek // allmählich // postepeno', 'gittikçe soğuyor · giderek artmaktadır', [
      ['Şehir giderek kalabalıklaşıyor.', 'The city is getting more and more crowded. // Die Stadt wird immer voller. // Grad postaje sve gušći.'],
    ]],
  ],
  mist: [
    ['Çalıştığımkça başarılı oluyorum.', 'Çalıştıkça başarılı oluyorum.', 'No person ending on -DIkçA. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['Okuldan geldikçe annemi aradım. (meant: once, when I came home)', 'Okuldan gelince annemi aradım.', 'For one single moment use -(y)IncA. // Für einen einzelnen Moment -(y)IncA. // Za jedan trenutak -(y)IncA.'],
    ['Oldukça geliyor. (meant: whenever he can)', 'Fırsat buldukça geliyor.', 'oldukça means "quite". // oldukça = ziemlich. // oldukça = prilično.'],
  ],
  x: [
    Z('affix_exercise', 'Yaz yaklaş___ hava ısınıyor. · Sen gülme___ ben de gülmem.', ['tıkça :: tıkça,dıkça,ınca', 'dikçe :: dikçe,yince,den']),
    C('correct_sentence_selection', 'Which sentence means "Unless you practise, you won\'t improve"? // Welcher Satz bedeutet „Wenn du nicht übst, wirst du nicht besser“? // Koja rečenica znači „Ako ne vježbaš, nećeš napredovati“?', ['Pratik yapmadıkça gelişemezsin.', 'Pratik yaptıkça gelişemezsin.', 'Pratik yapınca gelişemezsin.'], 0),
    I('sentence_transformation', 'Join with -DIkçA: Yağmur yağıyor. Nehir yükseliyor. → // Mit -DIkçA. // Sa -DIkçA.', 'Yağmur yağdıkça nehir yükseliyor.'),
    M('word_matching', [['gittikçe', 'increasingly // zunehmend // sve više'], ['oldukça', 'quite // ziemlich // prilično'], ['fırsat buldukça', 'whenever possible // sooft möglich // kad god je moguće'], ['-mAdIkçA', 'unless // solange nicht // osim ako']]),
  ],
  rel: 'converb-ince temporal-clauses comparative-superlative converb-ene-kadar',
};
