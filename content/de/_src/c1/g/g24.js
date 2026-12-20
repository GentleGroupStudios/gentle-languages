const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-appositions-attributes', cat: 'nominal',
  title: 'Appositions and stacked attributes // Açıklayıcı ekler ve yığılmış niteleyiciler // Apozicije i nagomilani atributi',
  exp: {
    en: `**1. Appositions (Appositionen)** are noun phrases that explain another noun. They are set off by commas and normally take the **same case** as the noun they refer to:
- Nom.: *Goethe, **der** bekannteste deutsche Dichter, wurde in Frankfurt geboren.*
- Dat.: *Ich sprach mit Anna, **meiner** Kollegin.*
- Acc.: *Wir trafen Herrn Weber, **den** neuen Direktor.*
- Gen.: *das Werk Kafkas, **des** Prager Autors*
In everyday German the case agreement is sometimes ignored (*mit Anna, meine Kollegin*) – in writing, keep it.

**Loose vs. close appositions**
- Close (no commas): *Kaiser Karl, die Stadt Wien, der Monat Mai, Frau Dr. Schmidt*.
- With *als*: the noun after *als* also agrees: *Ihm **als** erfahren**em** DJ …*; *Sie arbeitet **als** Lehrerin.*
- Dates: *am Montag, **dem** 3. Mai* (dative) or *am Montag, **den** 3. Mai* (accusative) – both are accepted.

**2. Stacking attributes**
A noun can have attributes **before** it (adjectives, participles) and **after** it (genitive, prepositional phrase, relative clause):
*der Erfolg | der von Fans gegründeten | Band | aus Wien | , die heute in ganz Europa spielt*
Order after the noun: **genitive → prepositional attribute → relative clause**.
*die Kritik **der Fans** **an der Kommerzialisierung**, **die seit Jahren wächst***

**3. Readability**: Dense noun phrases are typical of essays and reviews but tiring. Rule of thumb: one extended attribute + one post-nominal attribute per noun.`,
    tr: `**1. Açıklayıcı ekler (Appositionen)**, başka bir adı açıklayan ad öbekleridir. Virgülle ayrılır ve normalde açıkladıkları adla **aynı durumu** alırlar:
- *Goethe, der bekannteste deutsche Dichter, …* (yalın)
- *Ich sprach mit Anna, meiner Kollegin.* (datif)
- *Wir trafen Herrn Weber, den neuen Direktor.* (akuzatif)
Gündelik dilde bu uyum bazen gözardı edilir; yazıda koruyun.
- *als* ile: *Ihm als erfahrenem DJ …*
- Tarihler: *am Montag, dem 3. Mai* ya da *den 3. Mai*.

**2. Yığılmış niteleyiciler**
Bir adın **önünde** (sıfat, ortaç) ve **arkasında** (genitif, edatlı öbek, ilgi cümlesi) niteleyiciler olabilir:
*der Erfolg der von Fans gegründeten Band aus Wien, die heute in ganz Europa spielt*
Adın arkasında sıra: **genitif → edatlı niteleyici → ilgi cümlesi**.

**3. Okunabilirlik**: Yoğun ad öbekleri denemelerde tipiktir ama yorucudur. Ad başına bir genişletilmiş niteleyici + bir arka niteleyici yeterli.`,
    bs: `**1. Apozicije** su imeničke skupine koje objašnjavaju drugu imenicu. Odvajaju se zarezima i obično imaju **isti padež** kao imenica na koju se odnose:
- *Goethe, der bekannteste deutsche Dichter, …* (nominativ)
- *Ich sprach mit Anna, meiner Kollegin.* (dativ)
- *Wir trafen Herrn Weber, den neuen Direktor.* (akuzativ)
U svakodnevnom govoru se slaganje ponekad zanemaruje; u pisanju ga poštujte.
- S *als*: *Ihm als erfahrenem DJ …*
- Datumi: *am Montag, dem 3. Mai* ili *den 3. Mai*.

**2. Nagomilani atributi**
Imenica može imati atribute **ispred** (pridjevi, participi) i **iza** sebe (genitiv, prijedložna skupina, odnosna rečenica):
*der Erfolg der von Fans gegründeten Band aus Wien, die heute in ganz Europa spielt*
Redoslijed iza imenice: **genitiv → prijedložni atribut → odnosna rečenica**.

**3. Čitljivost**: Guste imeničke skupine tipične su za eseje, ali zamaraju. Pravilo: jedan prošireni atribut + jedan atribut iza imenice.`,
  },
  rules: [
    ['Apposition = same case // Açıklayıcı ek = aynı durum // Apozicija = isti padež',
     'The explanatory noun phrase copies the case of its reference noun. // Açıklayıcı öbek, gönderme yaptığı adın durumunu alır. // Objašnjavajuća skupina preuzima padež imenice.',
     [['Das Konzert von Kraftwerk, der Band aus Düsseldorf, war ausverkauft.', 'The concert by Kraftwerk, the band from Düsseldorf, was sold out. // Düsseldorflu grup Kraftwerk\'in konseri kapalı gişeydi. // Koncert Kraftwerka, benda iz Düsseldorfa, bio je rasprodan.']]],
    ['After the noun: genitive → preposition → relative clause // Ad sonrası sıra // Redoslijed iza imenice',
     'Keep this order for clarity. // Netlik için bu sırayı koruyun. // Držite se ovog redoslijeda.',
     [['die Begeisterung der Jugendlichen für die Musik, die in Kellern entstand', 'the enthusiasm of young people for the music that originated in basements // gençlerin bodrumlarda doğan müziğe olan coşkusu // oduševljenje mladih za muziku koja je nastala u podrumima']]],
  ],
  mist: [
    ['mit Herrn Weber, der neue Direktor', 'mit Herrn Weber, dem neuen Direktor', 'Dative after mit – the apposition too. // mit\'ten sonra datif – açıklayıcı ek de. // Dativ iza mit – i apozicija.'],
    ['ihm als erfahrener DJ', 'ihm als erfahrenem DJ', 'als-phrase agrees in case. // als öbeği durumda uyar. // als-skupina se slaže u padežu.'],
  ],
  x: [
    Z('multiple_blanks', 'Wir haben mit Lena, ___ Sängerin der Band, gesprochen. Das Album von Kraftwerk, ___ Pionieren der elektronischen Musik, gilt als Klassiker.', [['der', ['der', 'die', 'dem']], ['den', ['den', 'die', 'der']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ich gratulierte Herrn Kaya, dem neuen Vorsitzenden.', 'Ich gratulierte Herrn Kaya, der neue Vorsitzende.', 'Ich gratulierte Herrn Kaya, den neuen Vorsitzenden.'], 0),
    O('word_ordering', 'Ordnen Sie die Nominalgruppe.', 'der || Erfolg || der || jungen || Band || aus || Wien, || die || ohne || Plattenfirma || arbeitet'),
    I('sentence_transformation', 'Machen Sie aus dem Relativsatz eine Apposition: Goethe, der ein Universalgelehrter war, interessierte sich auch für Farben.', ['Goethe, ein Universalgelehrter, interessierte sich auch für Farben.']),
  ],
  rel: ['de-g-extended-participial-attributes', 'de-g-attribute-transformation', 'de-g-relative-clauses-complex'],
},
];
