const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-stylistic-registers', cat: 'style',
  title: 'Stylistic registers: versterben – sterben – den Löffel abgeben // Üslup düzeyleri: versterben – sterben – den Löffel abgeben // Stilski registri: versterben – sterben – den Löffel abgeben',
  exp: {
    en: `German dictionaries mark words by **register** (*Stilebene*). C1 speakers recognise the level of a word and can move a text up or down.

| Level | Example: "to die" | Example: "to eat" | Typical use |
|---|---|---|---|
| **gehoben** (elevated) | *entschlafen, versterben* | *speisen* | ceremonies, literature, obituaries |
| **neutral** | *sterben* | *essen* | standard spoken and written German |
| **umgangssprachlich** (colloquial) | *draufgehen* | *futtern* | among friends |
| **salopp** (slangy) | *den Löffel abgeben* | *mampfen* | very informal |

Register is not only vocabulary. **Grammar** shifts too:
- **elevated / written**: genitive (*wegen des Wetters*), Konjunktiv I, Präteritum, nominal style, *dessen/deren*, full forms (*Ich habe keine Zeit*);
- **colloquial / spoken**: dative after *wegen*, Perfekt instead of Präteritum, contractions (*hab, ’s, haste*), *tun*-periphrasis (*Ich tu grad kochen* – dialectal), *würde* instead of Konjunktiv II, modal particles, demonstrative *der/die* for persons (*Die kommt nicht*).

**Register shift exercise**: *Ich hab keinen Bock auf die Sitzung.* (colloquial) → *Ich habe keine Lust auf die Besprechung.* (neutral) → *Ich verspüre wenig Neigung, an der Sitzung teilzunehmen.* (elevated, slightly ironic).

**Watch out**: An elevated word in an everyday context sounds ironic or pompous (*Ich begebe mich nun zur Nachtruhe* = I'm off to bed – humorous). Mixing levels deliberately is a stylistic device in satire and advertising; mixing them by accident sounds odd.`,
    tr: `Almanca sözlükler sözcükleri **dil düzeyine** (*Stilebene*) göre işaretler. C1 düzeyindeki konuşucu bir sözcüğün düzeyini tanır ve bir metni yukarı ya da aşağı taşıyabilir.

| Düzey | "ölmek" | "yemek" | Kullanım |
|---|---|---|---|
| **gehoben** (üst) | *entschlafen, versterben* | *speisen* | törenler, edebiyat, vefat ilanları |
| **nötr** | *sterben* | *essen* | standart dil |
| **umgangssprachlich** (gündelik) | *draufgehen* | *futtern* | arkadaşlar arasında |
| **salopp** (argo) | *den Löffel abgeben* | *mampfen* | çok gayriresmî |

Türkçede de benzer bir ölçek vardır: *vefat etmek – ölmek – nalları dikmek*.

Düzey yalnızca sözcükle ilgili değildir; **dilbilgisi** de değişir:
- **üst / yazılı**: genitif (*wegen des Wetters*), Konjunktiv I, Präteritum, ad üslubu, tam biçimler;
- **gündelik / konuşma**: *wegen*'den sonra datif, Präteritum yerine Perfekt, kısaltmalar (*hab, ’s, haste*), Konjunktiv II yerine *würde*, kiplik edatları, kişiler için *der/die* (*Die kommt nicht*).

**Düzey değiştirme**: *Ich hab keinen Bock auf die Sitzung.* (gündelik) → *Ich habe keine Lust auf die Besprechung.* (nötr) → *Ich verspüre wenig Neigung, an der Sitzung teilzunehmen.* (üst, hafif ironik).

**Dikkat**: Gündelik bir bağlamda üst düzey bir sözcük ironik ya da şatafatlı durur. Düzeyleri bilerek karıştırmak hiciv ve reklamda bir üslup aracıdır; kazara karıştırmak tuhaf görünür.`,
    bs: `Njemački rječnici označavaju riječi prema **registru** (*Stilebene*). Govornik na nivou C1 prepoznaje nivo riječi i može tekst pomjeriti gore ili dolje.

| Nivo | "umrijeti" | "jesti" | Upotreba |
|---|---|---|---|
| **gehoben** (uzvišeno) | *entschlafen, versterben* | *speisen* | svečanosti, književnost, čitulje |
| **neutralno** | *sterben* | *essen* | standardni jezik |
| **umgangssprachlich** (razgovorno) | *draufgehen* | *futtern* | među prijateljima |
| **salopp** (žargonski) | *den Löffel abgeben* | *mampfen* | vrlo neformalno |

I bosanski ima sličnu skalu: *preminuti – umrijeti – otići na onaj svijet*.

Registar nije samo leksika; mijenja se i **gramatika**:
- **uzvišeno / pisano**: genitiv (*wegen des Wetters*), Konjunktiv I, Präteritum, nominalni stil, puni oblici;
- **razgovorno / govorno**: dativ iza *wegen*, Perfekt umjesto Präterituma, skraćenice (*hab, ’s, haste*), *würde* umjesto Konjunktiva II, modalne čestice, *der/die* za osobe (*Die kommt nicht*).

**Pomjeranje registra**: *Ich hab keinen Bock auf die Sitzung.* (razgovorno) → *Ich habe keine Lust auf die Besprechung.* (neutralno) → *Ich verspüre wenig Neigung, an der Sitzung teilzunehmen.* (uzvišeno, blago ironično).

**Pažnja**: uzvišena riječ u svakodnevnom kontekstu zvuči ironično ili pompezno. Namjerno miješanje nivoa stilsko je sredstvo u satiri i reklami; slučajno miješanje zvuči čudno.`,
  },
  rules: [
    ['Four levels // Dört düzey // Četiri nivoa',
     'gehoben – neutral – umgangssprachlich – salopp. Choose the level that fits situation and text type. // Duruma ve metin türüne uygun düzeyi seçin. // Izaberite nivo koji odgovara situaciji i vrsti teksta.',
     [['Unser langjähriger Kollege ist am Montag verstorben.', 'Our long-standing colleague passed away on Monday. // Uzun yıllardır birlikte çalıştığımız meslektaşımız pazartesi vefat etti. // Naš dugogodišnji kolega preminuo je u ponedjeljak.']]],
    ['Grammar marks register too // Dilbilgisi de düzeyi gösterir // I gramatika označava registar',
     'Written/elevated: genitive, Präteritum, full forms. Spoken: Perfekt, contractions, dative after wegen. // Yazılı: genitif, Präteritum; konuşma: Perfekt, kısaltmalar. // Pisano: genitiv, Präteritum; govorno: Perfekt, skraćenice.',
     [['Wegen des Streiks fiel der Unterricht aus. – Wegen dem Streik ist heut kein Unterricht.', 'Because of the strike, classes were cancelled. – No class today ’cause of the strike. // Grev nedeniyle ders yapılmadı. – Grevden dolayı bugün ders yok. // Zbog štrajka nastava je otkazana. – Zbog štrajka danas nema nastave.']]],
  ],
  mist: [
    ['(E-Mail an den Chef) Hey, hab heut keinen Bock auf das Meeting.', 'Sehr geehrter Herr Kunz, leider kann ich heute nicht an der Besprechung teilnehmen.', 'Register too low for the situation. // Durum için düzey fazla düşük. // Registar prenizak za situaciju.'],
    ['(unter Freunden) Ich begebe mich nun zur Nachtruhe.', 'Ich geh jetzt schlafen.', 'Elevated style among friends sounds ironic. // Arkadaşlar arasında üst düzey ironik durur. // Uzvišeni stil među prijateljima zvuči ironično.'],
  ],
  x: [
    K('word_categorization', [['gehoben', ['versterben', 'speisen', 'sich begeben']], ['neutral', ['sterben', 'essen', 'gehen']], ['umgangssprachlich / salopp', ['den Löffel abgeben', 'futtern', 'abhauen']]]),
    I('sentence_transformation', 'Neutral/formell: Ich hab keinen Bock, schon wieder Überstunden zu machen.', ['Ich habe keine Lust, schon wieder Überstunden zu machen.', 'Ich möchte nicht schon wieder Überstunden machen.']),
    C('correct_sentence_selection', 'Welcher Satz passt in eine Traueranzeige?', ['In tiefer Trauer nehmen wir Abschied von unserer Mutter, die am 3. Mai sanft entschlafen ist.', 'Unsere Mutter ist am 3. Mai abgekratzt.', 'Mama hat am 3. Mai den Löffel abgegeben.'], 0),
    M('word_matching', [['speisen', 'essen (gehoben)'], ['futtern', 'essen (umgangssprachlich)'], ['sich entfernen', 'weggehen (gehoben)'], ['abhauen', 'weggehen (salopp)']]),
  ],
  rel: ['de-g-spoken-vs-written', 'de-g-rhetorical-structures', 'de-g-nominal-style'],
},
];
