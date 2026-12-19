const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-relative-clauses-advanced', cat: 'clauses',
  title: 'Advanced relative clauses: wer … der, was, wo(r)- + preposition // İleri ilgi cümleleri: wer … der, was, wo(r)- + edat // Napredne odnosne rečenice: wer … der, was, wo(r)- + prijedlog',
  exp: {
    en: `**1. Generalizing relative clauses with *wer* / *was*** – "whoever", "whatever" (no noun before them):
*Wer viel arbeitet, (der) braucht Erholung.* — Whoever works a lot needs rest.
*Was du heute kannst besorgen, (das) verschiebe nicht auf morgen.*

The main clause often repeats the idea with a **demonstrative** (*der, dem, den, das*) in the case the main verb needs:
| relative | main clause | example |
|---|---|---|
| wer (Nom.) | **der** (Nom.) | *Wer zu spät kommt, **den** bestraft das Leben.* (Akk.) |
| wem (Dat.) | **der** | *Wem das nicht gefällt, **der** kann gehen.* |
| wen (Akk.) | **der** | *Wen das Thema interessiert, **der** sollte mitkommen.* |
If both pronouns have the same case (*wer … der*), *der* can be left out.

**2. *was* after indefinite words and superlatives:** *alles, nichts, etwas, vieles, manches, das Einzige, das Beste …*
*Das ist **alles, was** ich weiß. Das Beste, **was** du tun kannst, …*
*was* also refers to a **whole clause**: *Sie hat die Prüfung bestanden, **was** mich sehr freut.*

**3. *wo(r)* + preposition** instead of preposition + *was*:
*Das ist etwas, **worüber** man selten spricht.* (sprechen über)
*Es gibt vieles, **wofür** ich dankbar bin.* (dankbar für)
*Er hat keine Arbeit gefunden, **worunter** er sehr leidet.* (leiden unter)

For **persons** you always use preposition + *der/die/das*: *die Kollegin, **mit der** ich arbeite*.

**4. *wo / wohin / woher*** for places: *die Stadt, **wo** ich wohne* (= in der).`,
    tr: `**1. wer / was ile genelleyici ilgi cümleleri** – "kim … ise", "ne … ise" (önlerinde isim yoktur):
*Wer viel arbeitet, (der) braucht Erholung.* — Çok çalışan, dinlenmeye ihtiyaç duyar.

Ana cümle fikri çoğu zaman ana fiilin istediği hâlde bir **işaret zamiri** (*der, dem, den, das*) ile tekrarlar:
| ilgi | ana cümle | örnek |
|---|---|---|
| wer (yalın) | **der** / **den** / **dem** | *Wer zu spät kommt, **den** bestraft das Leben.* — Geç kalanı hayat cezalandırır. |
| wem (yönelme) | **der** | *Wem das nicht gefällt, **der** kann gehen.* — Bu kimin hoşuna gitmiyorsa gidebilir. |
İki zamir aynı hâldeyse (*wer … der*) *der* atılabilir.

**2. Belirsiz sözcüklerden ve üstünlük derecesinden sonra was:** *alles, nichts, etwas, vieles, das Beste …*
*Das ist **alles, was** ich weiß.* — Bildiğim her şey bu.
*was* bütün bir cümleye de gönderme yapar: *Sie hat die Prüfung bestanden, **was** mich sehr freut.* — Sınavı geçti, bu da beni çok sevindiriyor.

**3. edat + was yerine wo(r) + edat:**
*Das ist etwas, **worüber** man selten spricht.* — Bu, nadiren konuşulan bir şey. (sprechen über)
*Es gibt vieles, **wofür** ich dankbar bin.* (dankbar für)

**Kişiler** için her zaman edat + *der/die/das*: *die Kollegin, **mit der** ich arbeite*.

**4. Yerler için wo / wohin / woher:** *die Stadt, **wo** ich wohne* (= in der).`,
    bs: `**1. Uopštavajuće odnosne rečenice s wer / was** – "ko god", "šta god" (ispred njih nema imenice):
*Wer viel arbeitet, (der) braucht Erholung.* — Ko mnogo radi, treba odmor.

Glavna rečenica često ponavlja ideju **pokaznom zamjenicom** (*der, dem, den, das*) u padežu koji traži glavni glagol:
| odnosna | glavna | primjer |
|---|---|---|
| wer (nom.) | **der** / **den** / **dem** | *Wer zu spät kommt, **den** bestraft das Leben.* — Ko kasni, njega život kažnjava. |
| wem (dat.) | **der** | *Wem das nicht gefällt, **der** kann gehen.* — Kome se to ne sviđa, može ići. |
Ako su obje zamjenice u istom padežu (*wer … der*), *der* se može izostaviti. Bosanski ima istu strukturu: *Ko rano rani, dvije sreće grabi.*

**2. was iza neodređenih riječi i superlativa:** *alles, nichts, etwas, vieles, das Beste …*
*Das ist **alles, was** ich weiß.* — To je sve što znam.
*was* se odnosi i na **cijelu rečenicu**: *Sie hat die Prüfung bestanden, **was** mich sehr freut.* — Položila je ispit, što me jako raduje.

**3. wo(r) + prijedlog** umjesto prijedlog + was:
*Das ist etwas, **worüber** man selten spricht.* — To je nešto o čemu se rijetko govori. (sprechen über)
*Es gibt vieles, **wofür** ich dankbar bin.* (dankbar für)

Za **osobe** uvijek prijedlog + *der/die/das*: *die Kollegin, **mit der** ich arbeite*.

**4. wo / wohin / woher** za mjesta: *die Stadt, **wo** ich wohne* (= in der).`,
  },
  rules: [
    ['wer … (der/den/dem) // wer … (der/den/dem) // wer … (der/den/dem)',
     'Demonstrative in the case required by the main clause. // İşaret zamiri ana cümlenin istediği hâlde. // Pokazna zamjenica u padežu koji traži glavna rečenica.',
     [['Wer Hilfe braucht, dem helfen wir gern.', "Whoever needs help, we'll gladly help them. // Kim yardıma ihtiyaç duyuyorsa ona memnuniyetle yardım ederiz. // Kome treba pomoć, rado ćemo mu pomoći."]]],
    ['alles/nichts/etwas/das Beste + was // alles/nichts/etwas/das Beste + was // alles/nichts/etwas/das Beste + was',
     'Also for a whole preceding clause. // Önceki bütün bir cümle için de. // I za cijelu prethodnu rečenicu.',
     [['Es gibt nichts, was man nicht lernen kann.', "There's nothing you can't learn. // Öğrenilemeyecek hiçbir şey yoktur. // Nema ničega što se ne može naučiti."]]],
    ['wo(r) + preposition for things/ideas // Şeyler/fikirler için wo(r) + edat // wo(r) + prijedlog za stvari/ideje',
     'After was-words and whole clauses; for people: preposition + der/die. // was-sözcüklerinden ve bütün cümlelerden sonra; kişiler için edat + der/die. // Iza was-riječi i cijelih rečenica; za osobe: prijedlog + der/die.',
     [['Gleichberechtigung ist etwas, wofür viele lange gekämpft haben.', "Equality is something many people fought for for a long time. // Eşitlik birçok kişinin uzun süre uğruna mücadele ettiği bir şey. // Ravnopravnost je nešto za šta su se mnogi dugo borili."]]],
  ],
  mist: [
    ['Das ist alles, das ich weiß.', 'Das ist alles, was ich weiß.', 'After alles: was. // alles\'ten sonra: was. // Iza alles: was.'],
    ['Das ist etwas, über was man nicht spricht.', 'Das ist etwas, worüber man nicht spricht.', 'Written standard: wo(r) + preposition. // Yazılı standart: wo(r) + edat. // Pisani standard: wo(r) + prijedlog.'],
    ['Die Kollegin, worüber ich gesprochen habe …', 'Die Kollegin, über die ich gesprochen habe …', 'For people: preposition + der/die. // Kişiler için: edat + der/die. // Za osobe: prijedlog + der/die.'],
  ],
  x: [
    Z('fill_blank', '___ sich engagiert, der verändert die Gesellschaft.', [['Wer', ['Wer', 'Der', 'Was']]]),
    Z('multiple_blanks', 'Das ist das Beste, ___ mir passieren konnte. Es gibt vieles, ___ ich mich freue.', [['was', ['was', 'das', 'wo']], ['worauf', ['worauf', 'auf was', 'auf das']]]),
    I('sentence_transformation', 'Verbinden Sie mit „was“: Er hat sich entschuldigt. Das hat mich überrascht.', ['Er hat sich entschuldigt, was mich überrascht hat.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wem das nicht passt, der soll es sagen.', 'Wer das nicht passt, der soll es sagen.', 'Wem das nicht passt, dem soll es sagen.'], 0),
  ],
  rel: ['de-g-relative-clauses', 'de-g-relative-clauses-was-wo', 'de-g-prepositional-adverbs', 'de-g-relative-clauses-genitive'],
},
];
