const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-participles-as-adjectives', cat: 'adjectives',
  title: 'Participles as adjectives: steigende Preise, die gesunkene Nachfrage // Sıfat olarak ortaçlar: steigende Preise, die gesunkene Nachfrage // Participi kao pridjevi: steigende Preise, die gesunkene Nachfrage',
  exp: {
    en: `Both participles can be used **before a noun like an adjective** – with normal adjective endings. This is very common in news and business texts.

**Partizip I** = infinitive + **-d**: *steigen → steigen**d***. It describes something **happening at the same time / ongoing**, with **active** meaning:
- *die **steigenden** Preise* = die Preise, die steigen (prices that are rising)
- *ein **wachsender** Markt* = a market that is growing
- *mit **zunehmender** Geschwindigkeit*

**Partizip II** (*gestiegen, verkauft*) describes something **completed** or **passive**:
- with transitive verbs → **passive**: *die **verkauften** Produkte* = die Produkte, die verkauft wurden (the products that were sold)
- with verbs of change using *sein* → **completed**: *die **gesunkene** Nachfrage* = die Nachfrage, die gesunken ist (demand that has fallen)

| relative clause | participle attribute |
|---|---|
| die Kosten, die steigen | die **steigenden** Kosten |
| die Kosten, die gestiegen sind | die **gestiegenen** Kosten |
| der Vertrag, der unterschrieben wurde | der **unterschriebene** Vertrag |
| ein Kind, das schläft | ein **schlafendes** Kind |

**Endings** are exactly those of adjectives: *der steigend**e** Umsatz, ein steigend**er** Umsatz, mit steigend**em** Umsatz*.

Some participles have become ordinary adjectives: *spannend, dringend, überzeugend, bekannt, verheiratet, geschlossen*. Participles can also be used as nouns: *die Reisenden, die Angestellten*.`,
    tr: `Her iki ortaç da **bir ismin önünde sıfat gibi** kullanılabilir – normal sıfat ekleriyle. Haber ve iş metinlerinde çok yaygındır. Türkçedeki *-en/-an* ve *-miş/-dık* sıfat-fiillerine benzer.

**Partizip I** = mastar + **-d**: *steigen → steigen**d***. **Süren / eşzamanlı** bir şeyi, **etken** anlamla anlatır:
- *die **steigenden** Preise* — **artan** fiyatlar
- *ein **wachsender** Markt* — **büyüyen** bir pazar

**Partizip II** (*gestiegen, verkauft*) **tamamlanmış** ya da **edilgen** bir şeyi anlatır:
- geçişli fiillerde → **edilgen**: *die **verkauften** Produkte* — **satılan / satılmış** ürünler
- *sein* ile Perfekt yapan değişim fiillerinde → **tamamlanmış**: *die **gesunkene** Nachfrage* — **düşmüş** talep

| ilgi cümlesi | ortaç sıfatı |
|---|---|
| die Kosten, die steigen | die **steigenden** Kosten (artan maliyetler) |
| die Kosten, die gestiegen sind | die **gestiegenen** Kosten (artmış maliyetler) |
| der Vertrag, der unterschrieben wurde | der **unterschriebene** Vertrag (imzalanmış sözleşme) |

**Ekler** sıfat ekleriyle aynıdır: *der steigend**e** Umsatz, ein steigend**er** Umsatz, mit steigend**em** Umsatz*.

Bazı ortaçlar sıradan sıfat olmuştur: *spannend* (heyecanlı), *dringend* (acil), *bekannt* (tanınmış). İsim olarak da kullanılırlar: *die Reisenden* (yolcular), *die Angestellten* (çalışanlar).`,
    bs: `Oba participa mogu stajati **ispred imenice kao pridjev** – s normalnim pridjevskim nastavcima. To je vrlo često u vijestima i poslovnim tekstovima. Slično bosanskim glagolskim pridjevima (*rastući*, *prodan*).

**Partizip I** = infinitiv + **-d**: *steigen → steigen**d***. Opisuje nešto što **traje / se dešava istovremeno**, s **aktivnim** značenjem:
- *die **steigenden** Preise* — **rastuće** cijene
- *ein **wachsender** Markt* — tržište **u rastu**

**Partizip II** (*gestiegen, verkauft*) opisuje nešto **završeno** ili **pasivno**:
- kod prelaznih glagola → **pasiv**: *die **verkauften** Produkte* — **prodani** proizvodi
- kod glagola promjene sa *sein* → **završeno**: *die **gesunkene** Nachfrage* — potražnja **koja je opala**

| odnosna rečenica | participski atribut |
|---|---|
| die Kosten, die steigen | die **steigenden** Kosten (rastući troškovi) |
| die Kosten, die gestiegen sind | die **gestiegenen** Kosten (povećani troškovi) |
| der Vertrag, der unterschrieben wurde | der **unterschriebene** Vertrag (potpisani ugovor) |

**Nastavci** su isti kao kod pridjeva: *der steigend**e** Umsatz, ein steigend**er** Umsatz, mit steigend**em** Umsatz*.

Neki participi postali su obični pridjevi: *spannend* (napet, uzbudljiv), *dringend* (hitan), *bekannt* (poznat). Mogu biti i imenice: *die Reisenden* (putnici), *die Angestellten* (zaposleni).`,
  },
  rules: [
    ['Partizip I: ongoing, active // Partizip I: süren, etken // Partizip I: trajno, aktivno',
     'infinitive + d + adjective ending. // mastar + d + sıfat eki. // infinitiv + d + pridjevski nastavak.',
     [['Wegen der steigenden Mieten ziehen viele Familien an den Stadtrand.', "Because of rising rents many families move to the outskirts. // Artan kiralar yüzünden birçok aile şehrin kenarına taşınıyor. // Zbog rastućih kirija mnoge porodice sele na periferiju."]]],
    ['Partizip II: completed or passive // Partizip II: tamamlanmış ya da edilgen // Partizip II: završeno ili pasivno',
     'participle + adjective ending. // ortaç + sıfat eki. // particip + pridjevski nastavak.',
     [['Die gestiegenen Energiekosten belasten den Mittelstand.', "The increased energy costs are a burden for medium-sized companies. // Artmış enerji maliyetleri orta ölçekli işletmeleri zorluyor. // Povećani troškovi energije opterećuju srednja preduzeća."],
      ['Bitte senden Sie den unterschriebenen Vertrag bis Freitag zurück.', "Please return the signed contract by Friday. // Lütfen imzalanmış sözleşmeyi cumaya kadar geri gönderin. // Molimo vratite potpisani ugovor do petka."]]],
  ],
  mist: [
    ['die steigende Kosten', 'die steigenden Kosten', 'Plural after die: -en. // die\'den sonra çoğul: -en. // Množina iza die: -en.'],
    ['die gesinkene Nachfrage', 'die gesunkene Nachfrage', 'Irregular participle: gesunken. // Düzensiz ortaç: gesunken. // Nepravilan particip: gesunken.'],
    ['die verkaufenden Produkte (= products that were sold)', 'die verkauften Produkte', 'Passive meaning → Partizip II. // Edilgen anlam → Partizip II. // Pasivno značenje → Partizip II.'],
  ],
  x: [
    Z('affix_exercise', 'Ergänzen Sie die Endungen: mit steigend___ Umsatz; die gesunken___ Preise; ein wachsend___ Markt', ['em', 'en', 'er']),
    I('sentence_transformation', 'Partizipialattribut: die Produkte, die im letzten Jahr verkauft wurden', ['die im letzten Jahr verkauften Produkte']),
    C('correct_sentence_selection', 'Was bedeutet „die sinkende Arbeitslosigkeit“?', ['Die Arbeitslosigkeit sinkt gerade.', 'Die Arbeitslosigkeit ist schon gesunken.', 'Die Arbeitslosigkeit soll sinken.'], 0),
    K('word_categorization', [['Partizip I (aktiv, gleichzeitig)', ['die wachsende Nachfrage', 'ein laufendes Projekt', 'die fehlenden Fachkräfte']], ['Partizip II (passiv / abgeschlossen)', ['die bestellte Ware', 'der gestiegene Umsatz', 'ein geschlossener Vertrag']]]),
  ],
  rel: ['de-g-adjective-declension-full', 'de-g-relative-clauses', 'de-g-extended-participial-attributes'],
},
];
