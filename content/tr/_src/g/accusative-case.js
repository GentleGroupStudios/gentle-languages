const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-accusative-case', cat: 'cases',
  t: 'The accusative -(y)I: the definite object // Der Akkusativ -(y)I: das bestimmte Objekt // Akuzativ -(y)I: određeni objekat', tr: 'Belirtme hâli -(y)I',
  e: {
    en: `## -ı / -i / -u / -ü (after a vowel -yı / -yi / -yu / -yü)

| | after a consonant | after a vowel |
|---|---|---|
| a ı | kız**ı**, çay**ı** | araba**yı** |
| e i | ev**i**, ekmeğ**i** | anne**yi** |
| o u | okul**u** | su**yu** (irregular) |
| ö ü | göz**ü**, süt**ü** | ütü**yü** |

### When? Only for a DEFINITE direct object
Turkish has no word "the". The accusative does its job:

| indefinite / general | definite |
|---|---|
| *Kitap okuyorum.* I'm reading (a book / books). | *Kitab**ı** okuyorum.* I'm reading the book. |
| *Bir elma yiyorum.* I'm eating an apple. | *Elma**yı** yiyorum.* I'm eating the apple. |

An object is definite when it is known: names (*Ali'yi*), pronouns (*beni*), with *bu/şu/o* (*bu filmi*), with a possessive (*kitabımı*).

### Pronouns
beni, seni, onu, bizi, sizi, onları.

### After a 3rd-person possessive: n
*Ali'nin arabası**nı** görüyorum.* (I see Ali's car.)

### Which verbs?
Only verbs with a direct object (görmek, sevmek, almak, istemek, yemek …). Some verbs take other cases: *bakmak* + dative (*bana bak*), *korkmak* + ablative.`,
    de: `## -ı / -i / -u / -ü (nach Vokal -yı / -yi / -yu / -yü)

| | nach Konsonant | nach Vokal |
|---|---|---|
| a ı | kız**ı**, çay**ı** | araba**yı** |
| e i | ev**i**, ekmeğ**i** | anne**yi** |
| o u | okul**u** | su**yu** |
| ö ü | göz**ü**, süt**ü** | ütü**yü** |

### Wann? Nur beim BESTIMMTEN direkten Objekt
Das Türkische hat keinen Artikel. Der Akkusativ übernimmt die Rolle von „der/die/das“:
*Kitap okuyorum* (ich lese ein Buch / Bücher) – *Kitabı okuyorum* (ich lese das Buch).
Das deutsche „den“ (Akkusativ) ist also nicht dasselbe: *Ich trinke einen Tee* = *Bir çay içiyorum* (ohne Endung)!

Bestimmt sind: Namen (*Ali'yi*), Pronomen (*beni*), mit *bu/şu/o*, mit Possessiv (*kitabımı*).

### Pronomen
beni, seni, onu, bizi, sizi, onları.

### Nach Possessiv 3. Person: n
*Ali'nin arabasını görüyorum.*

### Rektion
*bakmak* + Dativ (*bana bak*), *korkmak* + Ablativ.`,
    bs: `## -ı / -i / -u / -ü (iza vokala -yı / -yi / -yu / -yü)

| | iza suglasnika | iza vokala |
|---|---|---|
| a ı | kız**ı**, çay**ı** | araba**yı** |
| e i | ev**i**, ekmeğ**i** | anne**yi** |
| o u | okul**u** | su**yu** |
| ö ü | göz**ü**, süt**ü** | ütü**yü** |

### Kada? Samo uz ODREĐENI direktni objekat
To je najveća razlika u odnosu na bosanski akuzativ: u bosanskom je svaki objekat u akuzativu (*čitam knjigu*), a u turskom samo određeni.
*Kitap okuyorum* (čitam knjigu / knjige – neku, općenito) – *Kitabı okuyorum* (čitam tu knjigu).

Određeni su: imena (*Ali'yi*), zamjenice (*beni*), uz *bu/şu/o*, uz posvojni nastavak (*kitabımı*).

### Zamjenice
beni, seni, onu, bizi, sizi, onları.

### Iza posvojnog 3. lica: n
*Ali'nin arabasını görüyorum.* (Vidim Alijev auto.)

### Rekcija
*bakmak* + dativ (*bana bak* = pogledaj me), *korkmak* + ablativ.`,
  },
  rules: [
    ['Definite vs. indefinite // Bestimmt vs. unbestimmt // Određeno i neodređeno', 'Definite object + -(y)I, indefinite without ending. // Bestimmt + -(y)I, unbestimmt ohne Endung. // Određeni + -(y)I, neodređeni bez nastavka.', [
      ['Çay içiyorum. – Çayı içiyorum.', 'I drink tea. – I drink the tea. // Ich trinke Tee. – Ich trinke den Tee. // Pijem čaj. – Pijem (taj) čaj.'],
    ]],
    ['Always with names and pronouns // Immer bei Namen und Pronomen // Uvijek uz imena i zamjenice', 'Ali\'yi, Ayşe\'yi, beni, onu. // Ali\'yi, beni, onu. // Ali\'yi, beni, onu.', [
      ['Seni seviyorum.', 'I love you. // Ich liebe dich. // Volim te.'],
    ]],
  ],
  mist: [
    ['Bir kitabı okuyorum.', 'Bir kitap okuyorum.', '"bir" = indefinite → no ending (at A1). // „bir“ = unbestimmt → keine Endung. // „bir“ = neodređeno → bez nastavka.'],
    ['Ali seviyorum.', 'Ali\'yi seviyorum.', 'Names as objects always take -(y)I. // Namen als Objekt immer mit -(y)I. // Imena kao objekat uvijek s -(y)I.'],
    ['Bu filmi izliyorum? / Bu film izliyorum.', 'Bu filmi izliyorum.', 'With bu/şu/o the object is definite. // Mit bu/şu/o bestimmt. // Uz bu/şu/o objekat je određen.'],
    ['suyı', 'suyu', 'Irregular: su → suyu. // Unregelmäßig. // Nepravilno.'],
  ],
  x: [
    Z('affix_exercise', 'Bu kitab___ okuyorum. Ayşe\'___ tanıyorum. Sen___ seviyorum.', ['ı :: ı,i,yı', 'yi :: yi,i,yı', 'i :: i,ı,yi']),
    C('case_selection', 'Akşam ___ izliyoruz. (a film, any) // einen Film // neki film', ['film', 'filmi', 'filmde'], 0),
    I('translate_sentence', 'Translate: Do you know Elif? // Übersetze: Kennst du Elif? // Prevedi: Poznaješ li Elif?', 'Elif\'i tanıyor musun?|Elifi tanıyor musun?'),
  ],
  rel: 'consonant-softening word-order-sov buffer-consonants possessive-suffixes',
};
