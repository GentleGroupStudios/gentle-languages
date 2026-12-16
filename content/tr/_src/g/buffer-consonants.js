const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-buffer-consonants', cat: 'phonology',
  t: 'Buffer consonants y, n, s // Bindekonsonanten y, n, s // Spojni suglasnici y, n, s', tr: 'Kaynaştırma harfleri',
  e: {
    en: `## Keeping vowels apart

Turkish avoids two vowels meeting at a suffix boundary. When a word ends in a vowel and the suffix starts with a vowel, a **buffer consonant** is inserted. Grammar books show it in brackets: -(y)Im, -(n)In, -(s)I.

| buffer | used in | example |
|---|---|---|
| **y** | "to be" endings -(y)Im, -(y)Iz; accusative -(y)I; dative -(y)A; -(y)lA "with" | hasta**y**ım, Ayşe'**y**im, araba**y**a, su**y**u |
| **n** | genitive -(n)In; case endings after 3rd-person possessive | Ali'**n**in, araba**n**ın, evi**n**de |
| **s** | 3rd-person possessive -(s)I | araba**s**ı, anne**s**i |

After a consonant, no buffer: *aç-ım, ev-i, Selim'in, kitab-ı*.

### Names
With proper names the apostrophe comes **before** the buffer: *Emre'yim, Ayşe'nin, Lena'ya*.

In A1 you need mainly **y**; n and s follow with the genitive and the possessive.`,
    de: `## Vokale auseinanderhalten

Im Türkischen treffen an der Grenze zur Endung ungern zwei Vokale aufeinander. Endet das Wort auf Vokal und beginnt die Endung mit Vokal, wird ein **Bindekonsonant** eingeschoben. In der Grammatik steht er in Klammern: -(y)Im, -(n)In, -(s)I.

| Bindelaut | wo | Beispiel |
|---|---|---|
| **y** | „sein“-Endungen -(y)Im, -(y)Iz; Akkusativ -(y)I; Dativ -(y)A; -(y)lA „mit“ | hasta**y**ım, Ayşe'**y**im, araba**y**a |
| **n** | Genitiv -(n)In; Fallendungen nach Possessiv 3. Person | Ali'**n**in, araba**n**ın, evi**n**de |
| **s** | Possessiv 3. Person -(s)I | araba**s**ı, anne**s**i |

Nach Konsonant kein Bindelaut: *aç-ım, Selim'in*.

Bei Namen steht der Apostroph **vor** dem Bindelaut: *Emre'yim, Ayşe'nin*.`,
    bs: `## Da se vokali ne sudare

Turski izbjegava susret dva vokala na granici s nastavkom. Kad riječ završava vokalom, a nastavak počinje vokalom, ubacuje se **spojni suglasnik**. U gramatikama se piše u zagradi: -(y)Im, -(n)In, -(s)I.

| spojni glas | gdje | primjer |
|---|---|---|
| **y** | nastavci za „biti“ -(y)Im, -(y)Iz; akuzativ -(y)I; dativ -(y)A; -(y)lA „sa“ | hasta**y**ım, Ayşe'**y**im, araba**y**a |
| **n** | genitiv -(n)In; padeži iza posvojnog nastavka 3. lica | Ali'**n**in, araba**n**ın, evi**n**de |
| **s** | posvojni nastavak 3. lica -(s)I | araba**s**ı, anne**s**i |

Iza suglasnika nema spojnog glasa: *aç-ım, Selim'in*.

Kod imena apostrof dolazi **ispred** spojnog glasa: *Emre'yim, Ayşe'nin*. (Uporedi bosansko umetanje glasa u *radio – radija*.)`,
  },
  rules: [
    ['y with "to be" and many case endings // y bei „sein“ und vielen Fallendungen // y uz „biti“ i mnoge padeške nastavke', 'Vowel + -(y)Im / -(y)Iz / -(y)I / -(y)A. // Vokal + -(y)Im / -(y)Iz / -(y)I / -(y)A. // Vokal + -(y)Im / -(y)Iz / -(y)I / -(y)A.', [
      ['öğrenci-y-im, mutlu-y-uz', 'I am a student, we are happy // ich bin Student, wir sind glücklich // student sam, sretni smo'],
    ]],
    ['n with the genitive // n beim Genitiv // n uz genitiv', 'Vowel + -(n)In: araba-n-ın (of the car). // Vokal + -(n)In: araba-n-ın. // Vokal + -(n)In: araba-n-ın.', [
      ['Ayşe\'nin kedisi', 'Ayşe\'s cat // Ayşes Katze // Ayşina mačka'],
    ]],
    ['s with the 3rd-person possessive // s beim Possessiv der 3. Person // s uz posvojni nastavak 3. lica', 'Vowel + -(s)I: anne-s-i (his/her mother). // Vokal + -(s)I: anne-s-i. // Vokal + -(s)I: anne-s-i.', [
      ['Emre\'nin arabası', 'Emre\'s car // Emres Auto // Emreov auto'],
    ]],
  ],
  mist: [
    ['Ben hastaım.', 'Ben hastayım.', 'a + ı would clash → insert y. // a + ı stoßen zusammen → y einfügen. // a + ı se sudaraju → ubaci y.'],
    ['Ben Emreyim.', 'Ben Emre\'yim.', 'Names need the apostrophe before the suffix. // Namen brauchen den Apostroph vor der Endung. // Imena trebaju apostrof ispred nastavka.'],
    ['Biz açyız.', 'Biz açız.', 'No buffer after a consonant. // Nach Konsonant kein Bindelaut. // Iza suglasnika nema spojnog glasa.'],
  ],
  x: [
    K('word_categorization', [['with y // mit y // sa y', ['hastayım', 'öğrenciyiz', 'mutluyum']], ['without y // ohne y // bez y', ['açım', 'yorgunuz', 'doktorum']]]),
    Z('affix_exercise', 'Ben Lena___. Biz hasta___.', ['\'yım :: \'yım,\'ım,yım', 'yız :: ız,yız,yiz']),
    I('write_word', 'Write "I am Ayşe" with the correct suffix. // Schreib „ich bin Ayşe“ mit der richtigen Endung. // Napiši „ja sam Ayşe“ s pravim nastavkom.', 'Ayşe\'yim|Ben Ayşe\'yim.|Ayşe\'yim.'),
  ],
  rel: 'copula-personal-suffixes possessive-suffixes genitive-case accusative-case dative-case apostrophe-proper-nouns',
};
