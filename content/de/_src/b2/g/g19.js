const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-word-formation-adjectives', cat: 'word-formation',
  title: 'Word formation: adjectives with -los, -reich, -voll, un-, -isch, -lich // Sözcük türetme: -los, -reich, -voll, un-, -isch, -lich sıfatları // Tvorba riječi: pridjevi na -los, -reich, -voll, un-, -isch, -lich',
  exp: {
    en: `Many B2 adjectives are formed from nouns or verbs. Knowing the suffixes helps you understand new words and write more precisely.

**1. Absence or abundance**
| suffix / prefix | meaning | examples |
|---|---|---|
| **-los** | without | *erfolglos, arbeitslos, hoffnungslos, kostenlos* |
| **-frei** | free of (often positive) | *barrierefrei, gebührenfrei, alkoholfrei* |
| **-arm** | with little | *kalorienarm, verkehrsarm* |
| **-reich** | with a lot | *erfolgreich, kinderreich, abwechslungsreich* |
| **-voll** | full of | *liebevoll, sinnvoll, anspruchsvoll* |
| **un-** | negation | *unklar, unfair, ungeduldig* |

**2. Suffixes with different meanings**
- **-isch** often has a **negative** nuance with people/age: *kindisch* (childish) ↔ **-lich** neutral/positive: *kindlich* (childlike). Similarly *weibisch* (pejorative) ↔ *weiblich*.
- **-isch** also forms adjectives from countries and foreign words: *europäisch, politisch, praktisch*.
- **-lich** from nouns/verbs: *beruflich, schriftlich, verständlich*.
- **-ig** often: having the quality: *lustig, schmutzig, zweisprachig*; **-ig** vs **-lich** for time: *dreistündig* (lasting 3 hours) ↔ *dreistündlich* (every 3 hours); *heutig* ↔ *täglich*.
- **-haft** "like, having the character of": *fehlerhaft, vorbildhaft, schmerzhaft*.
- **-bar** "can be done" (see passive alternatives): *machbar, erreichbar*.
- **-mäßig** (colloquial, "regarding / according to"): *gesetzmäßig, planmäßig*.`,
    tr: `Birçok B2 sıfatı isim veya fiillerden türetilir. Ekleri bilmek yeni sözcükleri anlamanıza ve daha kesin yazmanıza yardımcı olur.

**1. Yokluk ya da bolluk**
- **-los** = -sız: *erfolglos* (başarısız), *arbeitslos* (işsiz), *kostenlos* (ücretsiz)
- **-frei** = -den arınmış (çoğu zaman olumlu): *barrierefrei* (engelsiz), *gebührenfrei* (harçsız)
- **-arm** = az: *kalorienarm* (düşük kalorili)
- **-reich** = çok, -li: *erfolgreich* (başarılı), *abwechslungsreich* (çeşitli)
- **-voll** = dolu: *liebevoll* (sevgi dolu), *sinnvoll* (anlamlı), *anspruchsvoll* (zorlu)
- **un-** = olumsuzluk: *unklar* (belirsiz), *unfair*

**2. Farklı anlamlar taşıyan ekler**
- **-isch** insanlar için çoğu zaman **olumsuz** nüans taşır: *kindisch* (çocukça, olgunlaşmamış) ↔ **-lich** nötr/olumlu: *kindlich* (çocuksu, çocuğa özgü).
- **-isch** ülke ve yabancı sözcüklerden de sıfat türetir: *europäisch, politisch*.
- **-lich**: *beruflich, schriftlich, verständlich*.
- **-ig** / **-lich** zaman için: *dreistündig* (üç saat süren) ↔ *dreistündlich* (üç saatte bir).
- **-haft** "gibi, niteliğinde": *fehlerhaft* (hatalı), *vorbildhaft* (örnek niteliğinde).
- **-bar** "yapılabilir": *machbar, erreichbar*.`,
    bs: `Mnogi pridjevi na nivou B2 tvore se od imenica ili glagola. Poznavanje sufiksa pomaže da razumijete nove riječi i pišete preciznije.

**1. Odsustvo ili obilje**
- **-los** = bez: *erfolglos* (neuspješan), *arbeitslos* (nezaposlen), *kostenlos* (besplatan)
- **-frei** = slobodan od (često pozitivno): *barrierefrei* (bez barijera), *gebührenfrei* (bez naknade)
- **-arm** = s malo: *kalorienarm* (niskokaloričan)
- **-reich** = s mnogo: *erfolgreich* (uspješan), *abwechslungsreich* (raznolik)
- **-voll** = pun: *liebevoll* (pun ljubavi), *sinnvoll* (smislen), *anspruchsvoll* (zahtjevan)
- **un-** = negacija: *unklar* (nejasan), *unfair*

**2. Sufiksi s različitim značenjima**
- **-isch** kod ljudi često ima **negativnu** nijansu: *kindisch* (djetinjast) ↔ **-lich** neutralno/pozitivno: *kindlich* (dječiji, nalik djetetu).
- **-isch** tvori i pridjeve od zemalja i stranih riječi: *europäisch, politisch*.
- **-lich**: *beruflich, schriftlich, verständlich*.
- **-ig** / **-lich** kod vremena: *dreistündig* (koji traje tri sata) ↔ *dreistündlich* (svaka tri sata).
- **-haft** "poput, s osobinom": *fehlerhaft* (pogrešan, s greškama), *vorbildhaft* (uzoran).
- **-bar** "može se": *machbar, erreichbar*.`,
  },
  rules: [
    [t3('-los / -frei / -arm ↔ -reich / -voll'), 'without ↔ with a lot // -sız ↔ -li // bez ↔ s mnogo',
     [['Der Versuch war erfolglos, aber die Diskussion war sehr aufschlussreich.', "The attempt was unsuccessful, but the discussion was very enlightening. // Deneme başarısızdı ama tartışma çok aydınlatıcıydı. // Pokušaj je bio neuspješan, ali diskusija je bila vrlo poučna."]]],
    [t3('-isch ↔ -lich'), 'kindisch (negative) ↔ kindlich (neutral) // kindisch (olumsuz) ↔ kindlich (nötr) // kindisch (negativno) ↔ kindlich (neutralno)',
     [['Sein Verhalten in der Sitzung war ziemlich kindisch.', "His behaviour in the meeting was rather childish. // Toplantıdaki davranışı oldukça çocukçaydı. // Njegovo ponašanje na sjednici bilo je prilično djetinjasto."]]],
    [t3('-ig ↔ -lich (Zeit)'), 'dreistündig (duration) ↔ dreistündlich (repetition) // süre ↔ tekrar // trajanje ↔ ponavljanje',
     [['Nach der zweistündigen Prüfung sollen die Kinder zweistündlich etwas trinken.', "After the two-hour exam the children should drink something every two hours. // İki saatlik sınavdan sonra çocuklar iki saatte bir bir şey içmeli. // Nakon dvosatnog ispita djeca trebaju piti nešto svaka dva sata."]]],
  ],
  mist: [
    ['Das Projekt war sehr erfolglosreich.', 'Das Projekt war sehr erfolgreich.', 'Choose one suffix. // Tek bir ek seçin. // Izaberite jedan sufiks.'],
    ['Sie hat ein kindisches Lachen, das alle mögen.', 'Sie hat ein kindliches Lachen, das alle mögen.', 'Positive → kindlich. // Olumlu → kindlich. // Pozitivno → kindlich.'],
  ],
  x: [
    M('word_matching', [['ohne Arbeit', 'arbeitslos'], ['mit viel Abwechslung', 'abwechslungsreich'], ['ohne Gebühren', 'gebührenfrei'], ['voller Sinn', 'sinnvoll']]),
    Z('affix_exercise', 'Die Diskussion war hoffnungs___, aber der Vortrag war sehr lehr___.', [['los', ['los', 'reich', 'voll']], ['reich', ['los', 'reich', 'bar']]]),
    C('correct_sentence_selection', 'Welcher Satz ist positiv gemeint?', ['Sie hat sich eine kindliche Neugier bewahrt.', 'Sein kindisches Verhalten nervt alle.', 'Hör auf, so kindisch zu sein!'], 0),
    I('write_word', 'Bilden Sie das Gegenteil mit „un-“: klar', ['unklar']),
  ],
  rel: ['de-g-passive-alternatives', 'de-g-noun-suffixes', 'de-g-verb-prefixes'],
},
];
