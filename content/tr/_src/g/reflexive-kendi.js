const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-reflexive-kendi', level: 'A2', cat: 'pronouns',
  t: 'kendi: myself, yourself, own // kendi: selbst, sich, eigen // kendi: sam, sebe, vlastiti', tr: 'Dönüşlülük zamiri: kendi',
  e: {
    en: `## kendi = self / own

### 1. Reflexive pronoun: kendi + possessive
| | | with cases |
|---|---|---|
| ben | **kendim** | kendimi, kendime, kendimden |
| sen | **kendin** | kendini, kendine |
| o | **kendisi** | kendini, kendine |
| biz | **kendimiz** | kendimizi |
| siz | **kendiniz** | kendinizi |
| onlar | **kendileri** | kendilerini |

- *Aynada **kendime** baktım.* – I looked at myself in the mirror.
- *Kendini nasıl hissediyorsun?* – How do you feel?
- ***Kendine** iyi bak!* – Take care of yourself!

### 2. Emphasis: (I) myself
*Bu pastayı **kendim** yaptım.* – I made this cake myself.

### 3. "own": kendi + noun with possessive
*kendi ev**im*** (my own house), *kendi araba**n*** (your own car), *kendi oda**sı*** (her own room).

### 4. kendi kendine = by oneself, alone
*Çocuk kendi kendine giyindi.* – The child got dressed by himself.

### Note
Turkish often uses a reflexive **verb** instead: *yıkanmak* (to wash oneself), *giyinmek* (to dress oneself) – so you don't need *kendi* there.`,
    de: `## kendi = selbst / sich / eigen

### 1. Reflexivpronomen: kendi + Possessiv
*kendim, kendin, kendisi, kendimiz, kendiniz, kendileri* – mit Fällen: *kendimi, kendine, kendimden* …

- *Aynada **kendime** baktım.* – Ich habe mich im Spiegel angesehen.
- *Kendini nasıl hissediyorsun?* – Wie fühlst du dich?
- ***Kendine** iyi bak!* – Pass auf dich auf!

### 2. Betonung: selbst
*Bu pastayı **kendim** yaptım.* – Ich habe den Kuchen selbst gemacht.

### 3. „eigen“: kendi + Nomen mit Possessiv
*kendi evim* (mein eigenes Haus), *kendi odası* (ihr eigenes Zimmer).

### 4. kendi kendine = von selbst, allein
*Çocuk kendi kendine giyindi.*

Viele deutsche Reflexivverben sind im Türkischen eigene Verben: *sich waschen* = *yıkanmak*, *sich anziehen* = *giyinmek*.`,
    bs: `## kendi = sam / sebe / vlastiti

### 1. Povratna zamjenica: kendi + posvojni nastavak
*kendim, kendin, kendisi, kendimiz, kendiniz, kendileri* – s padežima: *kendimi* (sebe), *kendime* (sebi), *kendimden* (od sebe) …

- *Aynada **kendime** baktım.* – Pogledao sam se u ogledalo.
- *Kendini nasıl hissediyorsun?* – Kako se osjećaš?
- ***Kendine** iyi bak!* – Čuvaj se!

Bosanski ima jedno *sebe/se* za sva lica; turski mijenja oblik po licu: *kendimi* (sebe – ja), *kendini* (sebe – ti).

### 2. Naglašavanje: sam
*Bu pastayı **kendim** yaptım.* – Sam sam napravio ovu tortu.

### 3. „vlastiti, svoj“: kendi + imenica s posvojnim nastavkom
*kendi evim* (moja vlastita kuća), *kendi odası* (njena vlastita soba).

### 4. kendi kendine = sam od sebe, sam
*Çocuk kendi kendine giyindi.* – Dijete se samo obuklo.

Mnogi bosanski povratni glagoli su u turskom posebni glagoli: *umiti se* = *yıkanmak*, *obući se* = *giyinmek*.`,
  },
  rules: [
    ['Reflexive with cases // Reflexiv mit Fällen // Povratno s padežima', 'kendimi (acc.), kendime (dat.), kendimden (abl.). // kendimi, kendime, kendimden. // kendimi, kendime, kendimden.', [
      ['Kendine yeni bir mont aldı.', 'She bought herself a new coat. // Sie hat sich einen neuen Mantel gekauft. // Kupila je sebi novu jaknu.'],
      ['Bugün kendimi çok iyi hissediyorum.', 'I feel very good today. // Heute fühle ich mich sehr gut. // Danas se osjećam jako dobro.'],
    ]],
    ['kendi + noun = own // kendi + Nomen = eigen // kendi + imenica = vlastiti', 'The noun keeps its possessive. // Das Nomen behält die Possessivendung. // Imenica zadržava posvojni nastavak.', [
      ['Kendi elbiselerimi kendim dikerim.', 'I sew my own dresses myself. // Ich nähe meine Kleider selbst. // Svoje haljine sama šijem.'],
    ]],
  ],
  mist: [
    ['Kendini iyi bak!', 'Kendine iyi bak!', 'bakmak takes the dative. // bakmak verlangt den Dativ. // bakmak traži dativ.'],
    ['Ben kendini gördüm.', 'Ben kendimi gördüm.', 'Match the person: ben → kendim. // Person anpassen. // Uskladi lice.'],
    ['kendi ev', 'kendi evim', 'Add the possessive. // Possessiv hinzufügen. // Dodaj posvojni nastavak.'],
  ],
  x: [
    Z('affix_exercise', 'Ben kendi___ aynada gördüm. · Sen kendi___ iyi bak! · Biz kendi___ yaptık.', ['mi :: mi,ni,ne', 'ne :: ne,ni,me', 'miz :: miz,niz,leri']),
    C('appropriate_response', 'Your friend leaves for a long trip. You say: // Deine Freundin reist lange weg. Du sagst: // Prijateljica odlazi na dugo putovanje. Kažeš:', ['Kendine iyi bak!', 'Kendimi iyi bak!', 'Kendi iyi!'], 0),
    I('translate_sentence', 'Translate: I made it myself. // Übersetze: Ich habe es selbst gemacht. // Prevedi: Sam sam to napravio.', 'Kendim yaptım.|Onu kendim yaptım.|Ben kendim yaptım.'),
  ],
  rel: 'personal-pronouns possessive-suffixes accusative-case dative-case',
};
