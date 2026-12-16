const { C, K } = require('../h');
module.exports = {
  id: 'bs-g-noun-gender', cat: 'nouns',
  t: 'Noun gender // Das Genus der Nomen // İsimlerde cinsiyet',
  e: [
    'Every Bosnian noun has a **grammatical gender**: masculine (m), feminine (f) or neuter (n). Gender matters because adjectives, demonstratives, possessives and past-tense verbs agree with it: *ovaj nov**i** auto*, *ova nov**a** kuća*, *ovo nov**o** selo*.\n\nThe ending usually tells you the gender:\n\n| Gender | Typical ending (nom. sg.) | Examples | Exceptions to watch |\n|---|---|---|---|\n| masculine | consonant | grad, sto, prozor, telefon | male persons in -a: kolega, sudija; loanwords in -o: auto, radio |\n| feminine | -a | knjiga, kuća, torba | some nouns in a consonant: noć, riječ, stvar, ljubav, so, all nouns in -ost (radost) |\n| neuter | -o / -e | pismo, selo, more, ime, dijete | — |\n\nThere are **no articles** in Bosnian (no *a/the*). *Knjiga* = a book or the book; context decides.\n\nSome nouns are **plural only**: *vrata* (door, n. pl.), *naočale* (glasses, f. pl.), *novine* (newspaper, f. pl.).\n\nTest: replace the noun with *on / ona / ono*.',
    'Jedes bosnische Nomen hat ein **Genus**: maskulin, feminin oder neutral — wie im Deutschen. Aber: Es gibt **keine Artikel**, das Genus zeigt sich an der Endung und an den Wörtern, die sich anpassen (*ovaj nov**i** auto, ova nov**a** kuća, ovo nov**o** selo*).\n\n| Genus | Typische Endung | Beispiele | Ausnahmen |\n|---|---|---|---|\n| maskulin | Konsonant | grad, sto, prozor | männliche Personen auf -a: kolega; auto, radio |\n| feminin | -a | knjiga, kuća, torba | einige auf Konsonant: noć, riječ, stvar, ljubav, alle auf -ost |\n| neutral | -o / -e | pismo, selo, more, ime | — |\n\n**Achtung, das Genus stimmt oft nicht mit dem Deutschen überein**: *prozor* (m) – das Fenster; *kuća* (f) – das Haus; *sto* (m) – der Tisch ✓; *knjiga* (f) – das Buch; *auto* (m) – das Auto. Verlass dich auf die Endung, nicht auf das deutsche Wort!\n\nNur-Plural-Wörter: *vrata* (Tür), *naočale* (Brille — wie im Deutschen „die Brille“ aber Plural), *novine* (Zeitung).',
    'Her Boşnakça ismin bir **dilbilgisel cinsiyeti** vardır: eril, dişil ya da nötr. Türkçede cinsiyet olmadığı için bu, Türkçe konuşanlar için en yeni konulardan biridir. Cinsiyet önemlidir çünkü sıfatlar, işaret sözcükleri, iyelik sözcükleri ve geçmiş zaman fiilleri ona uyar: *ovaj nov**i** auto, ova nov**a** kuća, ovo nov**o** selo*.\n\nNeyse ki çoğu zaman ismin sonu cinsiyeti gösterir:\n\n| Cinsiyet | Tipik son | Örnekler | İstisnalar |\n|---|---|---|---|\n| eril | ünsüz | grad, sto, prozor | -a ile biten erkek kişiler: kolega; auto, radio |\n| dişil | -a | knjiga, kuća, torba | ünsüzle bitenler: noć, riječ, stvar, ljubav, -ost ile bitenler |\n| nötr | -o / -e | pismo, selo, more, ime | — |\n\nBoşnakçada **tanımlık yoktur** (Türkçede de “the” yoktur, bu kolay!). *Knjiga* = kitap / bir kitap.\n\n**Yöntem:** her yeni ismi *ovaj/ova/ovo* ile birlikte öğrenin: *ovaj jastuk, ova čarapa, ovo pismo*. Türkçeden gelen kelimelerin de cinsiyeti vardır: *kašika* dişil, *jastuk* eril.',
  ],
  rules: [
    ['Consonant = masculine // Konsonant = maskulin // Ünsüz = eril', 'grad, telefon, ključ, prozor. // grad, telefon, ključ, prozor. // grad, telefon, ključ, prozor.', [['Ovaj ključ je mali.', 'This key is small. // Dieser Schlüssel ist klein. // Bu anahtar küçük.']]],
    ['-a = feminine // -a = feminin // -a = dişil', 'knjiga, torba, kuća — but kolega, sudija (male people) are masculine. // knjiga, torba — aber kolega (Mann) ist maskulin. // knjiga, torba — ama kolega (erkek) erildir.', [['Ova torba je nova.', 'This bag is new. // Diese Tasche ist neu. // Bu çanta yeni.']]],
    ['-o/-e = neuter // -o/-e = neutral // -o/-e = nötr', 'pismo, selo, more, ime. // pismo, selo, more, ime. // pismo, selo, more, ime.', [['Ovo selo je lijepo.', 'This village is beautiful. // Dieses Dorf ist schön. // Bu köy güzel.']]],
  ],
  mist: [
    ['Ova prozor', 'Ovaj prozor', 'German speakers: das Fenster, but prozor is masculine. // prozor ist maskulin. // prozor erildir.'],
    ['Ovaj noć', 'Ova noć', 'Noć is feminine despite the consonant. // noć ist feminin. // noć ünsüzle bitse de dişildir.'],
    ['Ova auto', 'Ovaj auto', 'Auto is masculine despite -o. // auto ist maskulin. // auto -o ile bitse de erildir.'],
  ],
  x: [
    K('word_categorization', [['m', ['sto', 'ključ', 'auto']], ['f', ['torba', 'noć', 'kašika']], ['n', ['pismo', 'more', 'ime']]]),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Ova riječ je duga.', 'Ovaj riječ je dug.', 'Ovo riječ je dugo.'], 0),
  ],
  rel: ['bs-g-demonstratives', 'bs-g-adjective-agreement', 'bs-g-plural-nouns'],
};
