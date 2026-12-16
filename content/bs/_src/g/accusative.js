const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-accusative', cat: 'cases',
  t: 'The accusative: Pijem kahvu // Der Akkusativ: Pijem kahvu // Belirtme hâli: Pijem kahvu',
  e: [
    'The **accusative** is the case of the **direct object** (what you eat, drink, see, have, love …) and of **direction** after *u* and *na* (where to?).\n\n| | nominative | accusative |\n|---|---|---|\n| feminine -a | kahva, sestra | kahv**u**, sestr**u** |\n| masculine inanimate | hljeb, čaj | hljeb, čaj (= nominative) |\n| masculine animate | brat, pas | brat**a**, ps**a** |\n| neuter | mlijeko, jaje | mlijeko, jaje (= nominative) |\n\n**Animate** means people and animals: *Vidim prijatelja. Imam psa.* But *Imam auto. Jedem sir.*\n\n**Adjectives** follow the noun: *Pijem crnu kahvu. Imam dobrog prijatelja* (masc. animate -og). *Jedem domaći sir.*\n\n**Plural** accusative: masculine -e (*Volim kolače*), feminine -e (*Imam dvije sestre*), neuter -a (*Jedem jaja*).\n\n**Direction** (Chapter 15): *Idem u školu* (to school) vs *Ja sam u školi* (at school – locative).',
    'Der **Akkusativ** ist der Fall des **direkten Objekts** (was man isst, trinkt, sieht, hat …) und der **Richtung** nach *u* und *na* (wohin?).\n\n| | Nominativ | Akkusativ |\n|---|---|---|\n| feminin -a | kahva, sestra | kahv**u**, sestr**u** |\n| maskulin unbelebt | hljeb, čaj | hljeb, čaj (= Nominativ) |\n| maskulin belebt | brat, pas | brat**a**, ps**a** |\n| neutral | mlijeko, jaje | mlijeko, jaje (= Nominativ) |\n\nWie im Deutschen ändert sich vor allem das Maskulinum – aber nur bei **Personen und Tieren**: *Vidim prijatelja* (ich sehe den Freund), aber *Imam auto*. Feminine Nomen auf -a ändern sich immer: *kahvu*.\n\n**Adjektive**: *crnu kahvu, dobrog prijatelja, domaći sir*.\n\n**Plural**: m -e (*Volim kolače*), f -e, n -a.\n\n**Richtung** (Kapitel 15): *Idem u školu* (in die Schule) – *Ja sam u školi* (in der Schule).',
    '**Belirtme hâli** (akuzativ) **nesneyi** gösterir (ne yiyorsunuz, ne içiyorsunuz, kimi görüyorsunuz …) ve *u*, *na*’dan sonra **yönü** (nereye?) belirtir. Türkçedeki *-i* hâline benzer, ama Boşnakçada belirsiz nesneler de bu hâli alır: *Kahve içiyorum* = *Pijem kahvu*.\n\n| | yalın | belirtme |\n|---|---|---|\n| dişil -a | kahva, sestra | kahv**u**, sestr**u** |\n| eril cansız | hljeb, čaj | hljeb, čaj (= yalın) |\n| eril canlı | brat, pas | brat**a**, ps**a** |\n| nötr | mlijeko, jaje | mlijeko, jaje (= yalın) |\n\n**Canlı** = insan ve hayvan: *Vidim prijatelja. Imam psa.* Ama *Imam auto. Jedem sir.*\n\n**Sıfatlar**: *crnu kahvu, dobrog prijatelja, domaći sir*.\n\n**Çoğul**: eril -e (*Volim kolače*), dişil -e, nötr -a.\n\n**Yön** (15. bölüm): *Idem u školu* (okula gidiyorum) – *Ja sam u školi* (okuldayım).',
  ],
  rules: [
    ['Feminine -u // Feminin -u // Dişil -u', 'kahva → kahvu, voda → vodu. // kahva → kahvu. // kahva → kahvu.', [['Pijem vodu.', 'I drink water. // Ich trinke Wasser. // Su içiyorum.']]],
    ['Masculine animate -a // Maskulin belebt -a // Eril canlı -a', 'brat → brata, prijatelj → prijatelja. // brat → brata. // brat → brata.', [['Imam brata i sestru.', 'I have a brother and a sister. // Ich habe einen Bruder und eine Schwester. // Bir erkek ve bir kız kardeşim var.']]],
  ],
  mist: [
    ['Pijem kahva.', 'Pijem kahvu.', 'Direct object: feminine -a → -u. // Direktes Objekt: -a → -u. // Nesne: -a → -u.'],
    ['Imam brat.', 'Imam brata.', 'Brat is animate: -a. // brat ist belebt: -a. // brat canlıdır: -a.'],
    ['Imam auta.', 'Imam auto.', 'Inanimate masculine nouns do not change. // Unbelebte Maskulina bleiben gleich. // Cansız eril isimler değişmez.'],
  ],
  x: [
    C('case_selection', 'Volim ___. (Sarajevo) // Volim ___. (Sarajevo) // Volim ___. (Sarajevo)', ['Sarajevo', 'Sarajeva', 'Sarajevu'], 0),
    Z('affix_exercise', 'Čitam knjig___. Vidim prijatelj___. Jedem sir___.', ['u', 'a', 'Ø|-'], 'I’m reading a book. I see a friend. I’m eating cheese. // Ich lese ein Buch. Ich sehe einen Freund. Ich esse Käse. // Kitap okuyorum. Bir arkadaşı görüyorum. Peynir yiyorum.', { i: 'Add the ending; write Ø if there is none. // Ergänze die Endung; schreib Ø, wenn keine. // Eki ekleyin; ek yoksa Ø yazın.' }),
    I('translate_sentence', 'Translate: “I have a dog.” // Übersetze: „Ich habe einen Hund.“ // Çevirin: “Bir köpeğim var.”', 'Imam psa.|Ja imam psa.|Imam psa'),
  ],
  rel: ['bs-g-direction-location', 'bs-g-voljeti-svidjeti', 'bs-g-genitive'],
};
