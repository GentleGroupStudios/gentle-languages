const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-vowel-harmony-two-way', cat: 'phonology',
  t: 'Two-way vowel harmony (e/a) // Zweifache Vokalharmonie (e/a) // Dvostruka vokalna harmonija (e/a)', tr: 'Büyük ünlü uyumu (iki yönlü)',
  e: {
    en: `## Suffixes change their vowel

Turkish builds words by adding suffixes: *ev* (house) → *evler* (houses) → *evlerde* (in the houses). Many suffixes have **two forms**, one with **e** and one with **a**. Which one you use depends on the **last vowel of the word**.

| Last vowel | Group | Suffix vowel | Examples |
|---|---|---|---|
| e, i, ö, ü | front vowels | **e** | ev**ler**, kedi**ler**, göl**ler**, gün**ler** |
| a, ı, o, u | back vowels | **a** | araba**lar**, kız**lar**, yol**lar**, kuş**lar** |

Grammar books write such suffixes with a capital **A**: **-lAr** (plural), **-DA** (in/at), **-DAn** (from), **-(y)A** (to). A means "e or a – decide by harmony".

### How to decide
1. Find the **last** vowel of the word (ignore all others): ağ**a**ç → a, çiç**e**k → e.
2. Front → e, back → a.
3. Consonants don't matter.

### Why?
It's easier to pronounce: the tongue stays in the front or the back of the mouth. Say *evlar* and *evler* – the second flows.

### Exceptions
Some loanwords break the rule because of their origin: *saat → saatler* (hour), *harf → harfler* (letter), *otel → oteller* is regular (last vowel e). These are marked in the vocabulary.`,
    de: `## Endungen ändern ihren Vokal

Türkisch bildet Wörter durch Anhängen von Endungen: *ev* (Haus) → *evler* (Häuser) → *evlerde* (in den Häusern). Viele Endungen haben **zwei Formen**, mit **e** und mit **a**. Welche du nimmst, entscheidet der **letzte Vokal des Wortes**.

| letzter Vokal | Gruppe | Vokal der Endung | Beispiele |
|---|---|---|---|
| e, i, ö, ü | vordere (helle) Vokale | **e** | ev**ler**, kedi**ler**, göl**ler**, gün**ler** |
| a, ı, o, u | hintere (dunkle) Vokale | **a** | araba**lar**, kız**lar**, yol**lar**, kuş**lar** |

In der Grammatik schreibt man solche Endungen mit großem **A**: **-lAr** (Plural), **-DA** (in), **-DAn** (aus/von), **-(y)A** (nach/zu).

### So entscheidest du
1. Finde den **letzten** Vokal: ağ**a**ç → a, çiç**e**k → e.
2. vorn → e, hinten → a.
3. Konsonanten spielen keine Rolle.

### Eine Eselsbrücke
Die Paare **e–a**, **i–ı**, **ö–o**, **ü–u** unterscheiden sich nur durch die Zungenlage: vorne (wie in *Bett, Sieb, König, über*) oder hinten (*Bach, …, Sonne, Mut*).

### Ausnahmen
Einige Lehnwörter: *saat → saatler* (Stunde), *harf → harfler* (Buchstabe). Sie sind im Wortschatz markiert.`,
    bs: `## Nastavci mijenjaju vokal

Turski gradi riječi dodavanjem nastavaka: *ev* (kuća) → *evler* (kuće) → *evlerde* (u kućama). Mnogi nastavci imaju **dva oblika**, s **e** i s **a**. Koji ćete upotrijebiti, odlučuje **posljednji vokal riječi**. Bosanski nema ništa slično, pa ovo treba uvježbati.

| posljednji vokal | grupa | vokal nastavka | primjeri |
|---|---|---|---|
| e, i, ö, ü | prednji vokali | **e** | ev**ler**, kedi**ler**, göl**ler**, gün**ler** |
| a, ı, o, u | zadnji vokali | **a** | araba**lar**, kız**lar**, yol**lar**, kuş**lar** |

U gramatikama se takvi nastavci pišu s velikim **A**: **-lAr** (množina), **-DA** (u, na), **-DAn** (iz, od), **-(y)A** (u, na – smjer).

### Kako odlučiti
1. Nađite **posljednji** vokal: ağ**a**ç → a, çiç**e**k → e.
2. Prednji → e, zadnji → a.
3. Suglasnici nisu važni.

### Zašto?
Lakše se izgovara: jezik ostaje naprijed ili nazad u ustima. Izgovorite *evlar* i *evler* – drugo teče prirodno.

### Izuzeci
Neke posuđenice: *saat → saatler* (sat), *harf → harfler* (slovo). Označene su u vokabularu.`,
  },
  rules: [
    ['Front vowel → e // Vorderer Vokal → e // Prednji vokal → e', 'If the last vowel is e, i, ö or ü, the suffix takes e. // Ist der letzte Vokal e, i, ö oder ü, bekommt die Endung e. // Ako je posljednji vokal e, i, ö ili ü, nastavak dobija e.', [
      ['deniz → denizler', 'sea → seas // Meer → Meere // more → mora'],
      ['üzüm → üzümler', 'grape → grapes // Traube → Trauben // grožđe → grožđa'],
    ]],
    ['Back vowel → a // Hinterer Vokal → a // Zadnji vokal → a', 'If the last vowel is a, ı, o or u, the suffix takes a. // Ist der letzte Vokal a, ı, o oder u, bekommt die Endung a. // Ako je posljednji vokal a, ı, o ili u, nastavak dobija a.', [
      ['kuş → kuşlar', 'bird → birds // Vogel → Vögel // ptica → ptice'],
      ['telefon → telefonlar', 'phone → phones // Telefon → Telefone // telefon → telefoni'],
    ]],
    ['Only the last vowel counts // Nur der letzte Vokal zählt // Računa se samo posljednji vokal', 'Words can mix vowels (loanwords, compounds); look only at the final one. // Wörter können gemischte Vokale haben; entscheidend ist nur der letzte. // Riječi mogu imati miješane vokale; važan je samo posljednji.', [
      ['pasaport → pasaportlar', 'passport → passports // Pass → Pässe // pasoš → pasoši'],
      ['kalem → kalemler', 'pen → pens // Stift → Stifte // olovka → olovke'],
    ]],
  ],
  mist: [
    ['kuşler', 'kuşlar', 'The last vowel u is a back vowel → -lar. Don\'t choose by "feeling". // Der letzte Vokal u ist hinten → -lar. // Posljednji vokal u je zadnji → -lar.'],
    ['ağaçler', 'ağaçlar', 'ağaç ends in a (back) even though it has two a\'s – the last one decides. // Der letzte Vokal von ağaç ist a → -lar. // Posljednji vokal u ağaç je a → -lar.'],
    ['müzelar', 'müzeler', 'The last vowel is e, not ü. // Der letzte Vokal ist e, nicht ü. // Posljednji vokal je e, a ne ü.'],
  ],
  x: [
    K('word_categorization', [['-ler', ['göl', 'deniz', 'şeker', 'gün']], ['-lar', ['dağ', 'kız', 'yol', 'kuş']]], { i: 'Sort by plural ending. // Nach Pluralendung ordnen. // Razvrstaj po nastavku za množinu.' }),
    Z('affix_exercise', 'yol___ · ev___ · kız___ · çiçek___', ['lar :: ler,lar', 'ler :: ler,lar', 'lar :: ler,lar', 'ler :: ler,lar']),
    I('write_word', 'Write the plural of "telefon". // Schreib den Plural von „telefon“. // Napiši množinu od „telefon“.', 'telefonlar'),
  ],
  rel: 'vowel-harmony-four-way plural-suffix locative-case alphabet-pronunciation',
};
