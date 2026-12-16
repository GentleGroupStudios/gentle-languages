const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-infinitive-mek', cat: 'verbs',
  t: 'The infinitive -mAk and the verb stem // Der Infinitiv -mAk und der Verbstamm // Infinitiv -mAk i glagolska osnova', tr: 'Mastar eki -mAk',
  e: {
    en: `## Dictionary form = stem + -mek / -mak

| last vowel of stem | infinitive | stem |
|---|---|---|
| e i ö ü | gel**mek**, iç**mek**, gör**mek** | gel-, iç-, gör- |
| a ı o u | yap**mak**, al**mak**, oku**mak** | yap-, al-, oku- |

Every tense and mood is built on the **stem**: gel-iyor-um, gel-me, gel-in, gel-di.

### Using the infinitive like a noun
*Türkçe öğrenmek zevkli.* (Learning Turkish is fun.) *Yüzmek sağlıklı.* (Swimming is healthy.)

### Wanting: -mAk istemek
*Türkçe öğren**mek istiyorum**.* (I want to learn Turkish.) *Gelmek istiyor musun?* (Do you want to come?) Only istemek is conjugated.

### Compound verbs with etmek / yapmak
Many verbs are noun + etmek or yapmak: *yardım etmek* (to help), *dans etmek* (to dance), *alışveriş yapmak* (to shop). etmek becomes ed- before a vowel: *ediyorum*.

### Watch out
*yemek* = to eat and food; *gitmek → gidiyorum*, *etmek → ediyorum* (t → d).`,
    de: `## Grundform = Stamm + -mek / -mak

| letzter Vokal | Infinitiv | Stamm |
|---|---|---|
| e i ö ü | gel**mek**, iç**mek**, gör**mek** | gel-, iç-, gör- |
| a ı o u | yap**mak**, al**mak**, oku**mak** | yap-, al-, oku- |

Alle Zeiten werden vom **Stamm** gebildet: gel-iyor-um, gel-me, gel-di.

### Infinitiv als Nomen
*Türkçe öğrenmek zevkli.* (Türkisch lernen macht Spaß.)

### Wollen: -mAk istemek
*Türkçe öğrenmek istiyorum.* (Ich möchte Türkisch lernen.) Nur istemek wird konjugiert – wie im Deutschen „ich möchte … lernen“.

### Verben mit etmek / yapmak
*yardım etmek, dans etmek, alışveriş yapmak.* etmek → ed- vor Vokal: *ediyorum*.

### Achtung
*yemek* = essen und Essen; *gitmek → gidiyorum*, *etmek → ediyorum*.`,
    bs: `## Infinitiv = osnova + -mek / -mak

| zadnji vokal osnove | infinitiv | osnova |
|---|---|---|
| e i ö ü | gel**mek**, iç**mek**, gör**mek** | gel-, iç-, gör- |
| a ı o u | yap**mak**, al**mak**, oku**mak** | yap-, al-, oku- |

Sva vremena grade se od **osnove**: gel-iyor-um, gel-me, gel-di.

### Infinitiv kao imenica
*Türkçe öğrenmek zevkli.* (Učiti turski je zabavno.)

### Željeti: -mAk istemek
*Türkçe öğrenmek istiyorum.* (Želim učiti turski.) Mijenja se samo istemek – kao u bosanskom „želim učiti“.

### Glagoli s etmek / yapmak
*yardım etmek, dans etmek, alışveriş yapmak.* etmek → ed- ispred vokala: *ediyorum*.

### Pažnja
*yemek* = jesti i hrana; *gitmek → gidiyorum*, *etmek → ediyorum*.`,
  },
  rules: [
    ['Stem // Stamm // Osnova', 'Remove -mek/-mak. // -mek/-mak weglassen. // Ukloni -mek/-mak.', [
      ['okumak → oku-, gitmek → git-', 'to read → read-, to go → go- // lesen → les-, gehen → geh- // čitati → osnova oku-, ići → osnova git-'],
    ]],
    ['-mAk istiyorum', 'Infinitive + conjugated istemek. // Infinitiv + konjugiertes istemek. // Infinitiv + promjenjivo istemek.', [
      ['Yüzmek istiyoruz.', 'We want to swim. // Wir möchten schwimmen. // Želimo plivati.'],
    ]],
  ],
  mist: [
    ['öğrenmak', 'öğrenmek', 'Last vowel e → -mek. // Letzter Vokal e → -mek. // Zadnji vokal e → -mek.'],
    ['Gitmek istiyorum gidiyorum.', 'Gitmek istiyorum.', 'Only istemek is conjugated. // Nur istemek wird konjugiert. // Mijenja se samo istemek.'],
    ['Ben gelmek.', 'Ben geliyorum.', 'The infinitive is not a finite verb. // Der Infinitiv ist keine Personalform. // Infinitiv nije lični glagolski oblik.'],
  ],
  x: [
    Z('affix_exercise', 'yüz___ · oyna___ · bil___ · otur___', ['mek :: mek,mak', 'mak :: mek,mak', 'mek :: mek,mak', 'mak :: mek,mak']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Uyumak istiyorum.', 'Uyuyorum istiyorum.', 'Uyumak istemek.'], 0),
    I('translate_sentence', 'Translate: Do you want to come? // Übersetze: Willst du kommen? // Prevedi: Hoćeš li doći?', 'Gelmek istiyor musun?'),
  ],
  rel: 'present-continuous verb-negation-me purpose-mek-icin vowel-harmony-two-way',
};
