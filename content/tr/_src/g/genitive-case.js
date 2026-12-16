const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-genitive-case', cat: 'cases',
  t: 'The genitive -(n)In: whose? // Der Genitiv -(n)In: wessen? // Genitiv -(n)In: čiji?', tr: 'İlgi hâli -(n)In',
  e: {
    en: `## The genitive marks the owner

| after a consonant | after a vowel |
|---|---|
| Ahmet**'in**, öğretmen**in** | Ali**'nin**, anne**nin** |
| Can**'ın**, kız**ın** | araba**nın** |
| okul**un**, Ufuk**'un** | Ordu**'nun** |
| göz**ün**, Türk**'ün** | ütü**nün** |

Four-way harmony (ı i u ü). After a vowel a buffer **n** is added.

### Pronouns
benim, senin, onun, bizim, sizin, onların (note: **benim/bizim** with -im, not *benin).

### Possessive construction
owner + genitive **and** thing + possessive (3rd person -(s)I):
*Ali'nin araba**sı*** (Ali's car), *annemin ad**ı*** (my mother's name), *okulun bahçe**si*** (the school's garden).
Both parts are marked – in English only the owner ('s), in German only the owner (des Lehrers), in Bosnian only the owner (nastavnikova knjiga / knjiga nastavnika).

### Whose?
*Bu kimin?* – *Benim. / Ali'nin.* The genitive can stand alone as "mine, Ali's".

### Exception
su → **suyun** (of the water).`,
    de: `## Der Genitiv markiert den Besitzer

| nach Konsonant | nach Vokal |
|---|---|
| Ahmet**'in**, öğretmen**in** | Ali**'nin**, anne**nin** |
| Can**'ın**, kız**ın** | araba**nın** |
| okul**un** | Ordu**'nun** |
| göz**ün** | ütü**nün** |

Vierfache Harmonie. Nach Vokal Bindungs-**n**.

### Pronomen
benim, senin, onun, bizim, sizin, onların.

### Besitzkonstruktion
Besitzer + Genitiv **und** Sache + Possessiv (3. Person -(s)I):
*Ali'nin araba**sı*** (Alis Auto), *annemin ad**ı*** (der Name meiner Mutter).
Beide Teile werden markiert – anders als im Deutschen.

### Wessen?
*Bu kimin?* – *Benim. / Ali'nin.* (Mir. / Ali.)

### Ausnahme
su → **suyun**.`,
    bs: `## Genitiv označava vlasnika

| iza suglasnika | iza vokala |
|---|---|
| Ahmet**'in**, öğretmen**in** | Ali**'nin**, anne**nin** |
| Can**'ın**, kız**ın** | araba**nın** |
| okul**un** | Ordu**'nun** |
| göz**ün** | ütü**nün** |

Četverostruka harmonija. Iza vokala umeće se **n**.

### Zamjenice
benim, senin, onun, bizim, sizin, onların.

### Posvojna konstrukcija
vlasnik + genitiv **i** stvar + posvojni nastavak (3. lice -(s)I):
*Ali'nin araba**sı*** (Alijev auto), *annemin ad**ı*** (ime moje majke).
Označena su oba dijela – u bosanskom samo vlasnik (Alijev, knjiga nastavnika). Vlasnik uvijek stoji ispred stvari.

### Čiji?
*Bu kimin?* – *Benim. / Ali'nin.* (Moje. / Alijevo.)

### Izuzetak
su → **suyun**.`,
  },
  rules: [
    ['-In or -nIn // -In oder -nIn // -In ili -nIn', 'After consonant -In, after vowel -nIn. // Nach Konsonant -In, nach Vokal -nIn. // Iza suglasnika -In, iza vokala -nIn.', [
      ['kızın, annenin', 'the girl\'s, the mother\'s // des Mädchens, der Mutter // djevojčin, majčin'],
    ]],
    ['Double marking // Doppelte Markierung // Dvostruko označavanje', 'Owner-(n)In + thing-(s)I. // Besitzer-(n)In + Sache-(s)I. // Vlasnik-(n)In + stvar-(s)I.', [
      ['Öğretmenin kitabı masada.', 'The teacher\'s book is on the table. // Das Buch des Lehrers liegt auf dem Tisch. // Nastavnikova knjiga je na stolu.'],
    ]],
  ],
  mist: [
    ['Ali\'nin araba', 'Ali\'nin arabası', 'The thing needs the possessive ending too. // Die Sache braucht auch die Possessivendung. // I stvar treba posvojni nastavak.'],
    ['araba Ali\'nin (= Ali\'s car)', 'Ali\'nin arabası', 'Owner first. (Araba Ali\'nin = The car is Ali\'s.) // Besitzer zuerst. // Vlasnik ide prvi.'],
    ['benin', 'benim', 'Irregular pronoun forms: benim, bizim. // Unregelmäßig: benim, bizim. // Nepravilno: benim, bizim.'],
  ],
  x: [
    Z('affix_exercise', 'kız___ · anne___ · okul___ · göz___', ['ın :: ın,nın,in', 'nin :: nin,in,nın', 'un :: un,ın,nun', 'ün :: ün,un,nün']),
    C('case_selection', 'Bu ___ kalemi. (öğretmen) // Das ist der Stift des Lehrers. // Ovo je nastavnikova olovka.', ['öğretmenin', 'öğretmeni', 'öğretmende'], 0),
    I('translate_sentence', 'Translate: My friend\'s house is big. // Übersetze: Das Haus meines Freundes ist groß. // Prevedi: Kuća mog prijatelja je velika.', 'Arkadaşımın evi büyük.'),
  ],
  rel: 'possessive-suffixes noun-compounds apostrophe-proper-nouns vowel-harmony-four-way',
};
