const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'bs-g-plural-nouns', cat: 'nouns',
  t: 'Plural of nouns // Plural der Nomen // İsimlerin çoğulu',
  e: [
    'Nominative plural endings:\n\n| gender | singular | plural |\n|---|---|---|\n| masculine | student, prijatelj | student**i**, prijatelj**i** |\n| masculine, 1 syllable | grad, sin, broj | grad**ovi**, sin**ovi**, broj**evi** |\n| feminine -a | sestra, kuća | sestr**e**, kuć**e** |\n| neuter -o/-e | selo, pismo, more | sel**a**, pism**a**, mor**a** |\n\n**-ovi / -evi**: most one-syllable masculine nouns add *-ovi*; after a soft consonant (j, č, ć, š, ž, lj, nj, dž, đ, c) it is *-evi*: *broj → brojevi, muž → muževi, ključ → ključevi*.\n\n**Sound changes before -i**: k → c, g → z, h → s: *učenik → učenici, unuk → unuci, rođak → rođaci*.\n\n**Irregular** – learn by heart: *brat → braća, dijete → djeca, čovjek → ljudi, oko → oči, uho → uši*. *Braća* and *djeca* take a plural verb but feminine singular adjective forms: *moja braća su …, ova djeca su …*.\n\n**After 2, 3, 4** nouns take a special form (*dva grada, dvije kuće*) and after 5+ the genitive plural (*pet gradova*) – see Chapter 10.',
    'Nominativ-Plural-Endungen:\n\n| Genus | Singular | Plural |\n|---|---|---|\n| maskulin | student, prijatelj | student**i**, prijatelj**i** |\n| maskulin, einsilbig | grad, sin, broj | grad**ovi**, sin**ovi**, broj**evi** |\n| feminin -a | sestra, kuća | sestr**e**, kuć**e** |\n| neutral -o/-e | selo, pismo, more | sel**a**, pism**a**, mor**a** |\n\n**-ovi / -evi**: die meisten einsilbigen Maskulina; nach weichen Konsonanten (j, č, ć, š, ž, lj, nj, dž, đ, c) *-evi*: *brojevi, muževi, ključevi*.\n\n**Lautwandel vor -i**: k → c, g → z, h → s: *učenik → učenici, rođak → rođaci*.\n\n**Unregelmäßig**: *brat → braća, dijete → djeca, čovjek → ljudi, oko → oči, uho → uši*. *braća/djeca*: Verb im Plural, Adjektiv feminin Singular: *moja braća su …*\n\n**Nach 2, 3, 4** steht eine besondere Form (*dva grada*), nach 5+ Genitiv Plural (*pet gradova*) – Kapitel 10.',
    'Türkçede çoğul tek bir ekle yapılır (*-ler/-lar*); Boşnakçada ek ismin cinsiyetine bağlıdır.\n\n| cinsiyet | tekil | çoğul |\n|---|---|---|\n| eril | student, prijatelj | student**i**, prijatelj**i** |\n| eril, tek heceli | grad, sin, broj | grad**ovi**, sin**ovi**, broj**evi** |\n| dişil -a | sestra, kuća | sestr**e**, kuć**e** |\n| nötr -o/-e | selo, pismo, more | sel**a**, pism**a**, mor**a** |\n\n**-ovi / -evi**: tek heceli eril isimlerin çoğu; yumuşak ünsüzden (j, č, ć, š, ž, lj, nj, dž, đ, c) sonra *-evi*: *brojevi, muževi, ključevi*.\n\n**-i’den önce ses değişimi**: k → c, g → z, h → s: *učenik → učenici, rođak → rođaci*.\n\n**Düzensiz**: *brat → braća, dijete → djeca, čovjek → ljudi, oko → oči, uho → uši*.\n\n**Önemli:** Türkçede sayıdan sonra isim tekil kalır (*iki kitap*); Boşnakçada 2, 3, 4’ten sonra özel bir biçim (*dva grada*), 5 ve sonrasında çoğul tamlayan (*pet gradova*) gelir – 10. bölüm.',
  ],
  rules: [
    ['Regular endings // Regelmäßige Endungen // Düzenli ekler', 'm -i, f -e, n -a. // m -i, f -e, n -a. // eril -i, dişil -e, nötr -a.', [['Ovo su moji prijatelji, moje sestre i naša sela.', 'These are my friends, my sisters and our villages. // Das sind meine Freunde, meine Schwestern und unsere Dörfer. // Bunlar arkadaşlarım, kız kardeşlerim ve köylerimiz.']]],
    ['Irregular plurals // Unregelmäßige Plurale // Düzensiz çoğullar', 'braća, djeca, ljudi. // braća, djeca, ljudi. // braća, djeca, ljudi.', [['Djeca su u školi, a ljudi na poslu.', 'The children are at school and the people at work. // Die Kinder sind in der Schule und die Leute bei der Arbeit. // Çocuklar okulda, insanlar işte.']]],
  ],
  mist: [
    ['grady', 'gradovi', 'One-syllable masculine nouns add -ovi. // Einsilbige Maskulina: -ovi. // Tek heceli eril isimler -ovi alır.'],
    ['učeniki', 'učenici', 'k → c before -i. // k → c vor -i. // -i’den önce k → c.'],
    ['brati', 'braća', 'Brat has an irregular plural. // brat hat einen unregelmäßigen Plural. // brat’ın çoğulu düzensizdir.'],
  ],
  x: [
    K('word_categorization', [['-ovi', ['gradovi', 'sinovi', 'satovi']], ['-evi', ['brojevi', 'muževi', 'ključevi']]]),
    Z('affix_exercise', 'Ovo su moje knjig___ i moji papir___.', ['e', 'i'], 'These are my books and my papers. // Das sind meine Bücher und meine Papiere. // Bunlar kitaplarım ve kâğıtlarım.'),
    I('write_word', 'Plural of “čovjek”: // Plural von „čovjek“: // “čovjek”in çoğulu:', 'ljudi'),
  ],
  rel: ['bs-g-noun-gender', 'bs-g-numbers-genitive', 'bs-g-adjective-agreement'],
};
