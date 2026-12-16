const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-possessive-suffixes', cat: 'nouns',
  t: 'Possessive endings: my, your, his … // Possessivendungen: mein, dein, sein … // Posvojni nastavci: moj, tvoj, njegov …', tr: 'İyelik ekleri',
  e: {
    en: `## "My", "your", "his" are endings

| | after a vowel | after a consonant |
|---|---|---|
| (benim) my | anne**m** | ev**im**, okul**um** |
| (senin) your | anne**n** | ev**in**, okul**un** |
| (onun) his/her/its | anne**si** | ev**i**, okul**u** |
| (bizim) our | anne**miz** | ev**imiz**, okul**umuz** |
| (sizin) your (pl./formal) | anne**niz** | ev**iniz**, okul**unuz** |
| (onların) their | anne**leri** | ev**leri**, okul**ları** |

The vowel follows four-way harmony (ı i u ü). After a vowel, the 3rd person takes a buffer **s**: anne**si**, araba**sı**.

### The pronoun is optional
*(Benim) annem öğretmen.* Use benim/senin only for emphasis or contrast.

### To have = possessive + var / yok
*Arabam var.* (I have a car.) *Kardeşim yok.* (I have no siblings.) *Çocuğunuz var mı?* (Do you have children?)

### Consonant softening
Words ending in -k often soften to -ğ before a vowel: çocuk → çocu**ğ**um, kitap → kita**b**ım (chapter 11). Some words drop a vowel: oğul → oğ**l**um, ağız → ağ**z**ım.

### Plural + possessive
Plural comes first: kardeş-**ler**-**im** (my siblings), çocuk-**lar**-**ımız** (our children).`,
    de: `## „Mein“, „dein“, „sein“ sind Endungen

| | nach Vokal | nach Konsonant |
|---|---|---|
| (benim) mein | anne**m** | ev**im**, okul**um** |
| (senin) dein | anne**n** | ev**in**, okul**un** |
| (onun) sein/ihr | anne**si** | ev**i**, okul**u** |
| (bizim) unser | anne**miz** | ev**imiz**, okul**umuz** |
| (sizin) euer/Ihr | anne**niz** | ev**iniz**, okul**unuz** |
| (onların) ihr (Pl.) | anne**leri** | ev**leri**, okul**ları** |

Der Vokal folgt der vierfachen Harmonie (ı i u ü). Nach Vokal bekommt die 3. Person ein Bindungs-**s**: anne**si**. Das Türkische unterscheidet nicht zwischen „sein“ und „ihr“: annesi = seine oder ihre Mutter.

### Pronomen optional
*(Benim) annem öğretmen.* benim/senin nur zur Betonung.

### „Haben“ = Possessiv + var / yok
*Arabam var.* (Ich habe ein Auto.) *Kardeşim yok.* (Ich habe keine Geschwister.)

### Konsonantenerweichung
çocuk → çocu**ğ**um, kitap → kita**b**ım (Kapitel 11). Manche Wörter verlieren einen Vokal: oğul → oğ**l**um.

### Plural + Possessiv
Zuerst Plural: kardeş-**ler**-**im** (meine Geschwister).`,
    bs: `## „Moj“, „tvoj“, „njegov“ su nastavci

| | iza vokala | iza suglasnika |
|---|---|---|
| (benim) moj | anne**m** | ev**im**, okul**um** |
| (senin) tvoj | anne**n** | ev**in**, okul**un** |
| (onun) njegov/njen | anne**si** | ev**i**, okul**u** |
| (bizim) naš | anne**miz** | ev**imiz**, okul**umuz** |
| (sizin) vaš | anne**niz** | ev**iniz**, okul**unuz** |
| (onların) njihov | anne**leri** | ev**leri**, okul**ları** |

Vokal prati četverostruku harmoniju (ı i u ü). Iza vokala 3. lice dobija umetnuto **s**: anne**si**. Turski ne razlikuje „njegov“ i „njen“: annesi = njegova ili njena majka. Nema ni roda: nastavak se ne mijenja kao bosanski moj/moja/moje.

### Zamjenica neobavezna
*(Benim) annem öğretmen.* benim/senin samo za naglasak.

### „Imati“ = posvojni nastavak + var / yok
*Arabam var.* (Imam auto.) *Kardeşim yok.* (Nemam braće ni sestara.)

### Omekšavanje suglasnika
çocuk → çocu**ğ**um, kitap → kita**b**ım (11. poglavlje). Neke riječi gube vokal: oğul → oğ**l**um.

### Množina + posvojni nastavak
Prvo množina: kardeş-**ler**-**im** (moja braća i sestre).`,
  },
  rules: [
    ['Six endings // Sechs Endungen // Šest nastavaka', 'After a vowel: -m -n -sI -mIz -nIz -lArI; after a consonant: -Im -In -I -ImIz -InIz -lArI. // Nach Vokal / nach Konsonant. // Iza vokala / iza suglasnika.', [
      ['annem, evim, okulum', 'my mother, my house, my school // meine Mutter, mein Haus, meine Schule // moja majka, moja kuća, moja škola'],
      ['arabası, evi', 'his/her car, his/her house // sein/ihr Auto, sein/ihr Haus // njegov/njen auto, njegova/njena kuća'],
    ]],
    ['To have // Haben // Imati', 'Possessive + var/yok. // Possessiv + var/yok. // Posvojni nastavak + var/yok.', [
      ['Zamanım yok.', 'I have no time. // Ich habe keine Zeit. // Nemam vremena.'],
    ]],
  ],
  mist: [
    ['Ben araba var.', 'Arabam var.', 'No verb "to have": put the ending on the thing. // Kein Verb „haben“: Endung an die Sache. // Nema glagola „imati“: nastavak ide na stvar.'],
    ['annesı', 'annesi', 'anne has e → -si. // anne hat e → -si. // anne ima e → -si.'],
    ['çocukum', 'çocuğum', 'k between vowels softens to ğ. // k zwischen Vokalen wird ğ. // k između vokala postaje ğ.'],
    ['kardeşimler', 'kardeşlerim', 'Plural before possessive. // Plural vor Possessiv. // Množina ispred posvojnog nastavka.'],
  ],
  x: [
    Z('affix_exercise', 'okul___ (my) · araba___ (his) · ev___ (your, sen)', ['um :: um,ım,im', 'sı :: sı,ı,si', 'in :: in,ın,n']),
    I('translate_sentence', 'Translate: I don\'t have a car. // Übersetze: Ich habe kein Auto. // Prevedi: Nemam auto.', 'Arabam yok.|Benim arabam yok.'),
    M('word_matching', [['annemiz', 'our mother // unsere Mutter // naša majka'], ['annen', 'your mother // deine Mutter // tvoja majka'], ['anneleri', 'their mother // ihre Mutter // njihova majka'], ['annesi', 'his/her mother // seine/ihre Mutter // njegova/njena majka']]),
  ],
  rel: 'vowel-harmony-four-way buffer-consonants var-yok plural-suffix genitive-case consonant-softening',
};
