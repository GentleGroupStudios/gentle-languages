const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-genitive', cat: 'cases',
  t: 'The genitive: kilo jabuka, bez šećera // Der Genitiv: kilo jabuka, bez šećera // Tamlayan hâli: kilo jabuka, bez šećera',
  e: [
    'The **genitive** is the most frequent case after the nominative. At A1 you need it for:\n\n1. **Quantities**: *kilo sira, čaša vode, puno ljudi, malo vremena*\n2. **After prepositions**: *bez* (without), *iz* (from), *od* (from, of), *do* (until, next to), *kod* (at someone’s), *pored* (next to), *poslije* (after)\n3. **Possession / “of”**: *grad mojih roditelja, kuća moje sestre*\n4. **Negative existence**: *Nema hljeba.* (There’s no bread.) *Nemam vremena.*\n5. **After numbers 2–4 and 5+** (see numbers-genitive)\n\n| | nominative | genitive sg. | genitive pl. |\n|---|---|---|---|\n| masculine | sir, grad | sir**a**, grad**a** | sir**eva**, grad**ova** |\n| neuter | mlijeko, selo | mlijek**a**, sel**a** | —, sel**a** |\n| feminine | voda, jabuka | vod**e**, jabuk**e** | —, jabuk**a** |\n\nThe genitive plural almost always ends in **-a**; many masculine nouns insert *-ov-/-ev-* (*gradova, brojeva*), and some insert an *a* (*maraka, studenata, sestara*).',
    'Der **Genitiv** ist nach dem Nominativ der häufigste Fall. In A1 brauchst du ihn für:\n\n1. **Mengen**: *kilo sira, čaša vode, puno ljudi* – im Deutschen ohne Endung („ein Kilo Käse“)\n2. **Nach Präpositionen**: *bez* (ohne), *iz* (aus), *od* (von), *do* (bis), *kod* (bei), *pored* (neben), *poslije* (nach)\n3. **Besitz / „von“**: *kuća moje sestre* (das Haus meiner Schwester)\n4. **Verneinte Existenz**: *Nema hljeba.* (Es gibt kein Brot.)\n5. **Nach Zahlen 2–4 und 5+**\n\n| | Nominativ | Gen. Sg. | Gen. Pl. |\n|---|---|---|---|\n| maskulin | sir, grad | sir**a**, grad**a** | sir**eva**, grad**ova** |\n| neutral | mlijeko, selo | mlijek**a**, sel**a** | —, sel**a** |\n| feminin | voda, jabuka | vod**e**, jabuk**e** | —, jabuk**a** |\n\nGenitiv Plural fast immer auf **-a**; viele Maskulina mit *-ov-/-ev-* (*gradova*), manche mit eingeschobenem *a* (*maraka, studenata, sestara*).',
    '**Tamlayan hâli** (genitiv) yalın hâlden sonra en sık kullanılan hâldir. A1’de şunlar için gerekir:\n\n1. **Miktarlar**: *kilo sira, čaša vode, puno ljudi* – Türkçede isim yalın kalır (“bir kilo peynir”), Boşnakçada değişir!\n2. **Edatlardan sonra**: *bez* (-sız), *iz* (-den), *od* (-den), *do* (-e kadar), *kod* (-in yanında / evinde), *pored* (yanında), *poslije* (sonra)\n3. **Sahiplik**: *kuća moje sestre* (kız kardeşimin evi)\n4. **Olumsuz varlık**: *Nema hljeba.* (Ekmek yok.)\n5. **2–4 ve 5+ sayılarından sonra**\n\n| | yalın | tekil tamlayan | çoğul tamlayan |\n|---|---|---|---|\n| eril | sir, grad | sir**a**, grad**a** | sir**eva**, grad**ova** |\n| nötr | mlijeko, selo | mlijek**a**, sel**a** | —, sel**a** |\n| dişil | voda, jabuka | vod**e**, jabuk**e** | —, jabuk**a** |\n\nÇoğul tamlayan neredeyse her zaman **-a** ile biter; birçok eril isim *-ov-/-ev-* alır (*gradova*), bazılarına *a* eklenir (*maraka, studenata, sestara*).',
  ],
  rules: [
    ['Quantities // Mengen // Miktarlar', 'kilo / čaša / puno / malo + genitive. // + Genitiv. // + tamlayan.', [['Čaša vode i komad hljeba, molim.', 'A glass of water and a piece of bread, please. // Ein Glas Wasser und ein Stück Brot, bitte. // Bir bardak su ve bir dilim ekmek, lütfen.']]],
    ['Prepositions // Präpositionen // Edatlar', 'bez, iz, od, do, kod, pored + genitive. // + Genitiv. // + tamlayan.', [['Ja sam iz Njemačke. Kahva bez šećera.', 'I’m from Germany. Coffee without sugar. // Ich bin aus Deutschland. Kaffee ohne Zucker. // Almanya’danım. Şekersiz kahve.']]],
  ],
  mist: [
    ['kilo jabuke', 'kilo jabuka', 'A kilo of apples (plural) → genitive plural. // Plural → Genitiv Plural. // Çoğul → çoğul tamlayan.'],
    ['bez šećer', 'bez šećera', 'bez takes the genitive. // bez + Genitiv. // bez + tamlayan.'],
    ['Nema hljeb.', 'Nema hljeba.', 'nema (there is no) + genitive. // nema + Genitiv. // nema + tamlayan.'],
  ],
  x: [
    C('case_selection', 'Ja sam iz ___. (Turska) // Ja sam iz ___. (Turska) // Ja sam iz ___. (Turska)', ['Turske', 'Turska', 'Tursku'], 0),
    Z('affix_exercise', 'puno ljud___, čaša sok___, bez mlijek___', ['i', 'a', 'a'], 'a lot of people, a glass of juice, without milk // viele Leute, ein Glas Saft, ohne Milch // çok insan, bir bardak meyve suyu, sütsüz'),
    I('translate_sentence', 'Translate: “There is no bread.” // Übersetze: „Es gibt kein Brot.“ // Çevirin: “Ekmek yok.”', 'Nema hljeba.|Nema hljeba|Nema kruha.'),
  ],
  rel: ['bs-g-numbers-genitive', 'bs-g-ima-nema', 'bs-g-accusative'],
};
