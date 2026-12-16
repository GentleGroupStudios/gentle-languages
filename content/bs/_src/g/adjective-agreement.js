const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-adjective-agreement', cat: 'adjectives',
  t: 'Adjective agreement // Angleichung der Adjektive // Sıfat uyumu',
  e: [
    'Adjectives agree with their noun in **gender, number and case**. At A1 you mainly need the nominative:\n\n| | masculine | feminine | neuter |\n|---|---|---|---|\n| singular | nov (novi) | nov**a** | nov**o** |\n| plural | nov**i** | nov**e** | nov**a** |\n\nAfter a soft consonant (š, ž, č, ć, j, lj, nj, đ, dž) the neuter ends in **-e**: *loše, svježe, vruće*.\n\n**Agreement is everywhere** – before the noun and after *biti*: *nova kuća* / *kuća je nova*.\n\n**Mobile a**: many masculine adjectives have an *a* that disappears in other forms: *dobar → dobra, kratak → kratka, nizak → niska, pametan → pametna*. Some end in -o in the masculine: *veseo → vesela*.\n\n**Short and long form**: masculine adjectives have a short form (*nov, mlad*) and a long form (*novi, mladi*). The long form is used for “the …” / known things and always in names: *Novi Pazar, Stari most*. At A1 just recognise both.\n\nIn the accusative (Chapter 9), feminine adjectives end in -u like the noun: *Ima dugu kosu.*',
    'Adjektive richten sich in **Genus, Numerus und Kasus** nach dem Nomen. In A1 vor allem Nominativ:\n\n| | maskulin | feminin | neutral |\n|---|---|---|---|\n| Singular | nov (novi) | nov**a** | nov**o** |\n| Plural | nov**i** | nov**e** | nov**a** |\n\nNach weichem Konsonanten (š, ž, č, ć, j, lj, nj, đ, dž) neutral **-e**: *loše, vruće*.\n\n**Achtung, Deutschsprachige:** Auch nach *biti* wird angeglichen: *kuća je nova, selo je novo* – im Deutschen bleibt das prädikative Adjektiv unverändert („das Haus ist neu“).\n\n**Flüchtiges a**: *dobar → dobra, kratak → kratka, nizak → niska*; *veseo → vesela*.\n\n**Kurz- und Langform** (maskulin): *nov / novi*. Die Langform steht bei Bekanntem und in Namen: *Novi Pazar, Stari most*.\n\nIm Akkusativ (Kapitel 9) enden feminine Adjektive auf -u: *Ima dugu kosu.*',
    'Türkçede sıfatlar değişmez (*yeni ev, yeni evler*). Boşnakçada ise sıfat isme **cinsiyet, sayı ve hâl** bakımından uyar. A1’de özellikle yalın hâl:\n\n| | eril | dişil | nötr |\n|---|---|---|---|\n| tekil | nov (novi) | nov**a** | nov**o** |\n| çoğul | nov**i** | nov**e** | nov**a** |\n\nYumuşak ünsüzden (š, ž, č, ć, j, lj, nj, đ, dž) sonra nötr **-e**: *loše, vruće*.\n\nUyum her yerdedir: isimden önce de *biti*’den sonra da: *nova kuća* / *kuća je nova*.\n\n**Düşen a**: *dobar → dobra, kratak → kratka, nizak → niska*; *veseo → vesela*.\n\n**Kısa ve uzun biçim** (eril): *nov / novi*. Uzun biçim bilinen şeyler ve adlarda kullanılır: *Novi Pazar, Stari most*.\n\nBelirtme hâlinde (9. bölüm) dişil sıfatlar -u ile biter: *Ima dugu kosu.*',
  ],
  rules: [
    ['Singular endings // Endungen im Singular // Tekil ekler', 'm -Ø, f -a, n -o/-e. // m -Ø, f -a, n -o/-e. // eril -Ø, dişil -a, nötr -o/-e.', [['Grad je star, ulica je stara, selo je staro.', 'The town is old, the street is old, the village is old. // Die Stadt ist alt, die Straße ist alt, das Dorf ist alt. // Şehir eski, sokak eski, köy eski.']]],
    ['Plural endings // Endungen im Plural // Çoğul ekler', 'm -i, f -e, n -a. // m -i, f -e, n -a. // eril -i, dişil -e, nötr -a.', [['Gradovi su stari, ulice su stare, sela su stara.', 'The towns, streets and villages are old. // Die Städte, Straßen und Dörfer sind alt. // Şehirler, sokaklar ve köyler eski.']]],
  ],
  mist: [
    ['Kuća je nov.', 'Kuća je nova.', 'Agreement also after je. // Angleichung auch nach je. // je’den sonra da uyum.'],
    ['dobara kuća', 'dobra kuća', 'The mobile a of dobar disappears. // Das flüchtige a fällt weg. // dobar’daki a düşer.'],
    ['Moji prijatelji su vrijedan.', 'Moji prijatelji su vrijedni.', 'Plural masculine: -i. // Plural maskulin: -i. // Eril çoğul: -i.'],
  ],
  x: [
    Z('fill_blank', 'Ova knjiga je ___. Ovo pismo je ___.', ['dobra :: dobar,dobra,dobro', 'dobro :: dobar,dobra,dobro'], 'This book is good. This letter is good. // Dieses Buch ist gut. Dieser Brief ist gut. // Bu kitap iyi. Bu mektup iyi.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Moje sestre su vesele.', 'Moje sestre su veseo.', 'Moje sestre su veseli.'], 0),
    I('sentence_transformation', 'Make it feminine: “On je pametan.” → “Ona …” // Mach es feminin: „On je pametan.“ → „Ona …“ // Dişil yapın: “On je pametan.” → “Ona …”', 'Ona je pametna.|Ona je pametna'),
  ],
  rel: ['bs-g-noun-gender', 'bs-g-possessives', 'bs-g-accusative'],
};
