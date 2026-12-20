const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-sich-lassen-reflexive', cat: 'passive',
  title: 'sich lassen + infinitive and middle constructions: Das lässt sich erklären. Das Buch liest sich leicht. // sich lassen + mastar ve orta çatı yapıları // sich lassen + infinitiv i medijalne konstrukcije',
  exp: {
    en: `German has several **passive-like constructions without werden**. They are very common in academic and journalistic texts because they sound objective and avoid naming an agent.

**1. sich lassen + infinitive = can be done**
- *Diese Täuschung **lässt sich** leicht **erklären**.* = *kann leicht erklärt werden.*
- *Das **lässt sich** nicht **beweisen**.* = *kann nicht bewiesen werden.*
- *Darüber **lässt sich** streiten.* (impersonal: one can argue about that)
Tense is carried by *lassen*: *Das **ließ sich** nicht vermeiden. Das **hat sich** nicht **vermeiden lassen**.* (double infinitive in the Perfekt!)

**2. Middle construction (Medialkonstruktion): sich + verb + adverb**
The grammatical subject is really the "object"; an adverb (*leicht, gut, schwer, von selbst*) is usually required:
- *Der Text **liest sich** gut.* (is easy/pleasant to read)
- *Der Wagen **fährt sich** angenehm.*
- *Die Tür **öffnet sich** (von selbst).*
- *Das Problem **hat sich erledigt**.*
These describe a property of the subject, not a specific action.

**3. Other alternatives to werden-passive (overview)**
- *sein + zu + infinitive*: *Das **ist** leicht **zu erklären**.* (can/must be)
- *-bar / -lich adjectives*: *Das ist **erklärbar**.*
- *bekommen/erhalten + Partizip II*: *Sie **bekam** den Preis **überreicht**.*
- *man*: *Man kann das erklären.*

**Typical error**: *Das lässt sich nicht zu beweisen* – no *zu* after *lassen*.`,
    tr: `Almancada **werden olmadan edilgene benzeyen** birkaç yapı vardır. Nesnel duydukları ve eylemi yapanı adlandırmadıkları için akademik ve gazetecilik metinlerinde çok yaygındırlar.

**1. sich lassen + mastar = yapılabilir**
- *Diese Täuschung lässt sich leicht erklären.* – Bu yanılsama kolayca açıklanabilir.
- *Das lässt sich nicht beweisen.* – Bu kanıtlanamaz.
- *Darüber lässt sich streiten.* – Bu tartışılır.
Zamanı *lassen* taşır: *Das ließ sich nicht vermeiden. Das hat sich nicht vermeiden lassen.* (Perfekt'te çift mastar!)

**2. Orta çatı: sich + fiil + zarf**
Dilbilgisel özne aslında "nesne"dir; genellikle bir zarf gerekir:
- *Der Text liest sich gut.* – Metin rahat okunuyor.
- *Die Tür öffnet sich.* – Kapı açılıyor.
Türkçedeki *okunmak, açılmak* gibi edilgen/dönüşlü fiillere benzer.

**3. werden-edilgenine diğer seçenekler**: *sein + zu* (*Das ist leicht zu erklären*), *-bar* sıfatları (*erklärbar*), *bekommen + Ortaç II*, *man*.

**Tipik hata**: *Das lässt sich nicht zu beweisen* – *lassen*'den sonra *zu* yok.`,
    bs: `Njemački ima nekoliko **konstrukcija nalik pasivu bez werden**. Vrlo su česte u akademskim i novinarskim tekstovima jer zvuče objektivno i ne imenuju vršioca.

**1. sich lassen + infinitiv = može se uraditi**
- *Diese Täuschung lässt sich leicht erklären.* – Ova obmana se lako može objasniti.
- *Das lässt sich nicht beweisen.* – To se ne može dokazati.
- *Darüber lässt sich streiten.* – O tome se može raspravljati.
Vrijeme nosi *lassen*: *Das ließ sich nicht vermeiden. Das hat sich nicht vermeiden lassen.* (dvostruki infinitiv u perfektu!)

**2. Medijalna konstrukcija: sich + glagol + prilog**
Gramatički subjekat je zapravo "objekat"; obično je potreban prilog:
- *Der Text liest sich gut.* – Tekst se lako čita.
- *Die Tür öffnet sich.* – Vrata se otvaraju.
Slično bosanskim povratnim glagolima s pasivnim značenjem (*čita se, otvara se*).

**3. Druge alternative pasivu**: *sein + zu* (*Das ist leicht zu erklären*), pridjevi na *-bar* (*erklärbar*), *bekommen + particip II*, *man*.

**Tipična greška**: *Das lässt sich nicht zu beweisen* – iza *lassen* nema *zu*.`,
  },
  rules: [
    ['sich lassen + infinitive (no zu) // zu olmadan // bez zu',
     'Means "can be done"; lassen carries tense and person. // "yapılabilir" anlamı; zamanı lassen taşır. // Znači "može se uraditi"; lassen nosi vrijeme.',
     [['Die Ergebnisse lassen sich nicht ohne Weiteres übertragen.', 'The results cannot simply be transferred. // Sonuçlar kolayca aktarılamaz. // Rezultati se ne mogu jednostavno prenijeti.']]],
    ['Middle construction needs an adverb // Orta çatı zarf ister // Medijalna konstrukcija traži prilog',
     'Describes a property: Das Buch liest sich leicht. // Bir özelliği anlatır. // Opisuje osobinu.',
     [['Dieser Stoff wäscht sich gut.', 'This fabric washes well. // Bu kumaş iyi yıkanıyor. // Ova tkanina se dobro pere.']]],
  ],
  mist: [
    ['Das lässt sich nicht zu beweisen.', 'Das lässt sich nicht beweisen.', 'No zu after lassen. // lassen sonrası zu yok. // Iza lassen nema zu.'],
    ['Das hat sich nicht vermeiden gelassen.', 'Das hat sich nicht vermeiden lassen.', 'Double infinitive in the Perfekt. // Perfekt\'te çift mastar. // Dvostruki infinitiv u perfektu.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „sich lassen“: Das Problem kann leicht gelöst werden.', ['Das Problem lässt sich leicht lösen.']),
    I('sentence_transformation', 'Mit „sich lassen“ im Präteritum: Der Fehler konnte nicht gefunden werden.', ['Der Fehler ließ sich nicht finden.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Der Roman liest sich wie ein Krimi.', 'Der Roman wird sich gelesen wie ein Krimi.', 'Der Roman lässt sich zu lesen wie ein Krimi.'], 0),
    K('word_categorization', [['„kann … werden“', ['Das lässt sich erklären.', 'Das ist zu erklären.', 'Das ist erklärbar.']], ['Eigenschaft (Medialkonstruktion)', ['Das Buch liest sich leicht.', 'Der Wagen fährt sich gut.']]]),
  ],
  rel: ['de-g-passive-alternatives', 'de-g-passive-advanced', 'de-g-modal-passive-sein-zu'],
},
];
