const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-attribute-transformation', cat: 'nominal',
  title: 'Attribute transformation: relative clause ↔ participial attribute ↔ prepositional attribute // Niteleyici dönüşümü: ilgi cümlesi ↔ ortaçlı niteleyici ↔ edatlı niteleyici // Transformacija atributa: odnosna rečenica ↔ participski atribut ↔ prijedložni atribut',
  exp: {
    en: `Dense written German (news, reports, academic texts) packs information **in front of** or **after** the noun instead of using relative clauses. At C1 you should be able to move freely between the three options.

**1. Relative clause → participial attribute (before the noun)**
- Active, simultaneous → Participle I: *der Minister, **der** heute **spricht*** → *der heute **sprechende** Minister*
- Completed (sein-verbs) → Participle II: *der Minister, **der** gestern **zurückgetreten ist*** → *der gestern **zurückgetretene** Minister*
- Passive → Participle II: *das Gesetz, **das** im Mai **beschlossen wurde*** → *das im Mai **beschlossene** Gesetz*
- Modal passive (sein + zu) → *zu* + Participle I: *die Fragen, **die** noch **zu klären sind*** → *die noch **zu klärenden** Fragen*

**2. Relative clause → prepositional attribute (after the noun)**
*der Streit, **der** um die Reform **geführt wird*** → *der Streit **um die Reform***
*die Angst, **dass** man **absteigt*** → *die Angst **vor dem Abstieg***
Many nouns keep the preposition of their verb/adjective: *sich fürchten vor → die Furcht vor; streiten um → der Streit um; abhängig von → die Abhängigkeit von*.

**3. Genitive attribute**
*die Regierung, **die** Frankreich **hat*** → *die Regierung **Frankreichs***

**4. Choosing**
- Attributes are compact but harder to read: more than one extended attribute per sentence overloads it.
- Relative clauses are clearer in speech and when the information is long or important.
- News style prefers attributes in headlines and leads; features and speech prefer clauses.`,
    tr: `Yoğun yazılı Almanca (haber, rapor, akademik metin) bilgiyi ilgi cümlesi yerine adın **önüne** ya da **arkasına** sıkıştırır. C1'de üç seçenek arasında rahatça geçiş yapabilmelisiniz.

**1. İlgi cümlesi → ortaçlı niteleyici (adın önünde)**
- Etken, eşzamanlı → Ortaç I: *der heute sprechende Minister* – bugün konuşan bakan
- Tamamlanmış → Ortaç II: *der gestern zurückgetretene Minister* – dün istifa eden bakan
- Edilgen → Ortaç II: *das im Mai beschlossene Gesetz* – mayısta kabul edilen yasa
- sein + zu → *zu* + Ortaç I: *die noch zu klärenden Fragen* – henüz açıklığa kavuşturulması gereken sorular

Türkçede niteleyiciler zaten adın önüne gelir (*dün istifa eden bakan*); Almanca ortaçlı niteleyici bu yapıya çok benzer.

**2. İlgi cümlesi → edatlı niteleyici (adın arkasında)**
*der Streit um die Reform* – reform üzerine tartışma; *die Angst vor dem Abstieg* – düşüş korkusu. İsimler çoğu zaman fiilin edatını korur: *sich fürchten vor → die Furcht vor*.

**3. Genitif niteleyici**: *die Regierung Frankreichs*.

**4. Seçim**: Niteleyiciler kısa ama okunması zordur; cümle başına birden fazla genişletilmiş niteleyici kullanmayın. Konuşmada ilgi cümleleri daha anlaşılırdır.`,
    bs: `Gusti pisani njemački (vijesti, izvještaji, akademski tekstovi) pakuje informacije **ispred** ili **iza** imenice umjesto u odnosne rečenice. Na nivou C1 trebate slobodno prelaziti između tri mogućnosti.

**1. Odnosna rečenica → participski atribut (ispred imenice)**
- Aktivno, istovremeno → Particip I: *der heute sprechende Minister* – ministar koji danas govori
- Završeno → Particip II: *der gestern zurückgetretene Minister* – ministar koji je jučer podnio ostavku
- Pasiv → Particip II: *das im Mai beschlossene Gesetz* – zakon usvojen u maju
- sein + zu → *zu* + Particip I: *die noch zu klärenden Fragen* – pitanja koja tek treba razjasniti

**2. Odnosna rečenica → prijedložni atribut (iza imenice)**
*der Streit um die Reform* – spor oko reforme; *die Angst vor dem Abstieg* – strah od pada. Imenice često zadržavaju prijedlog glagola: *sich fürchten vor → die Furcht vor*.

**3. Genitivni atribut**: *die Regierung Frankreichs* – vlada Francuske.

**4. Izbor**: Atributi su sažeti, ali teže čitljivi; ne stavljajte više od jednog proširenog atributa u rečenicu. U govoru su odnosne rečenice jasnije.`,
  },
  rules: [
    ['Which participle? // Hangi ortaç? // Koji particip?',
     'active & simultaneous → P I; completed or passive → P II; necessity/possibility → zu + P I. // etken-eşzamanlı → O I; tamamlanmış/edilgen → O II; gereklilik → zu + O I. // aktivno-istovremeno → P I; završeno/pasiv → P II; nužnost → zu + P I.',
     [['die steigenden Preise / die gestiegenen Preise / die zu erwartenden Preise', 'rising prices / risen prices / prices to be expected // yükselen / yükselmiş / beklenen fiyatlar // rastuće / porasle / očekivane cijene']]],
    ['Prepositional attributes follow the noun // Edatlı niteleyiciler adın arkasında // Prijedložni atributi stoje iza imenice',
     'The noun often keeps the preposition of the related verb or adjective. // Ad genellikle fiilin edatını korur. // Imenica obično zadržava prijedlog glagola.',
     [['die Forderung nach höheren Löhnen', 'the demand for higher wages // daha yüksek ücret talebi // zahtjev za većim platama']]],
  ],
  mist: [
    ['der gestern zurückgetretende Minister', 'der gestern zurückgetretene Minister', 'Completed action needs Participle II. // Tamamlanmış eylem Ortaç II ister. // Završena radnja traži particip II.'],
    ['die Angst für den Abstieg', 'die Angst vor dem Abstieg', 'Angst vor + dative. // Angst vor + datif. // Angst vor + dativ.'],
  ],
  x: [
    I('sentence_transformation', 'Attribut: die Brücke, die 1965 gebaut wurde', ['die 1965 gebaute Brücke']),
    I('sentence_transformation', 'Attribut: die Kosten, die noch zu berechnen sind', ['die noch zu berechnenden Kosten']),
    C('correct_sentence_selection', 'Welche Form ist korrekt?', ['die seit Jahren steigenden Mieten', 'die seit Jahren gestiegende Mieten', 'die seit Jahren steigende Mieten'], 0),
    Z('fill_blank', 'die Forderung ___ mehr Transparenz', [['nach', ['nach', 'für', 'auf']]]),
  ],
  rel: ['de-g-extended-participial-attributes', 'de-g-participles-as-adjectives', 'de-g-nominal-style'],
},
];
