// Grammar topic: en-g-passive-present-past (B1).
'use strict';
const { C, Z, I, K, M } = require('../h');

module.exports = {
  id: 'en-g-passive-present-past',
  title: 'The passive: present and past simple // Das Passiv: Präsens und Präteritum // Edilgen çatı: geniş zaman ve geçmiş zaman // Pasiv: prezent i prošlo vrijeme',
  exp: {
    de: "### Form: be + Partizip Perfekt (3. Form)\n| | Aktiv | Passiv |\n|---|---|---|\n| Präsens | They **make** cars here. | Cars **are made** here. |\n| Präteritum | Someone **built** the bridge in 1566. | The bridge **was built** in 1566. |\n\n- Präsens: **am/is/are** + 3. Form → *The news **is read** by millions.*\n- Vergangenheit: **was/were** + 3. Form → *Two people **were injured**.*\n- Verneinung/Frage: *The tickets **weren't sold**.* · ***Was** anyone **hurt**?*\n\n### Wann benutzt man das Passiv?\n- Wenn die **Handlung** oder das **Ergebnis** wichtiger ist als die Person: *The thief **was arrested**.*\n- Wenn man nicht weiß oder nicht sagen will, **wer** es war: *My bike **was stolen**.*\n- Typisch in **Nachrichten**, **Berichten** und **Prozessen**: *The olives **are picked** by hand.*\n\n### by + Person\nNur wenn die Information wichtig ist: *The novel **was written by** a 19-year-old.*\n\n⚠️ Deutsch: *Das Auto **wird** repariert* → Englisch **is** repaired (nicht ~~will be~~ – *will be* ist Zukunft!).",
    tr: "### Yapı: be + fiilin 3. hâli\n| | Etken | Edilgen |\n|---|---|---|\n| Geniş zaman | They **make** cars here. | Cars **are made** here. (Burada araba üretilir.) |\n| Geçmiş | Someone **built** the bridge in 1566. | The bridge **was built** in 1566. (Köprü 1566'da yapıldı.) |\n\n- Şimdiki/geniş: **am/is/are** + 3. hâl → *The news **is read** by millions.*\n- Geçmiş: **was/were** + 3. hâl → *Two people **were injured**.*\n- Olumsuz/soru: *The tickets **weren't sold**.* · ***Was** anyone **hurt**?*\n\n### Edilgen ne zaman kullanılır?\n- **Eylem** veya **sonuç** kişiden daha önemliyse: *The thief **was arrested**.*\n- **Kimin** yaptığını bilmiyorsak ya da söylemek istemiyorsak: *My bike **was stolen**.*\n- **Haberlerde**, **raporlarda** ve **süreç** anlatımında: *The olives **are picked** by hand.*\n\n### by + kişi\nSadece bilgi önemliyse: *The novel **was written by** a 19-year-old.*\n\n💡 Türkçedeki *-ıl/-ın* eki (yapıldı, üretilir) İngilizcede *be + 3. hâl* ile ifade edilir.",
    bs: "### Oblik: be + particip (3. oblik)\n| | Aktiv | Pasiv |\n|---|---|---|\n| Prezent | They **make** cars here. | Cars **are made** here. (Ovdje se proizvode auta.) |\n| Prošlo | Someone **built** the bridge in 1566. | The bridge **was built** in 1566. (Most je izgrađen 1566.) |\n\n- Prezent: **am/is/are** + 3. oblik → *The news **is read** by millions.*\n- Prošlo: **was/were** + 3. oblik → *Two people **were injured**.*\n- Negacija/pitanje: *The tickets **weren't sold**.* · ***Was** anyone **hurt**?*\n\n### Kada se koristi pasiv?\n- Kad je **radnja** ili **rezultat** važniji od osobe: *The thief **was arrested**.*\n- Kad ne znamo ili ne želimo reći **ko** je to uradio: *My bike **was stolen**.*\n- Tipično u **vijestima**, **izvještajima** i opisu **procesa**: *The olives **are picked** by hand.*\n\n### by + osoba\nSamo ako je informacija važna: *The novel **was written by** a 19-year-old.*\n\n💡 Bosanski često koristi *se* (proizvodi se) ili *biti + particip* (izgrađen je) – engleski uvijek *be + 3. oblik*.",
  },
  rules: [
    ['Präsens-Passiv // Geniş zaman edilgen // Pasiv prezenta', 'am/is/are + 3. Form // am/is/are + 3. hâl // am/is/are + 3. oblik',
      [['Coffee is grown in many countries.', 'Kaffee wird in vielen Ländern angebaut. // Kahve birçok ülkede yetiştirilir. // Kafa se uzgaja u mnogim zemljama.']]],
    ['Vergangenheits-Passiv // Geçmiş zaman edilgen // Pasiv prošlog vremena', 'was/were + 3. Form // was/were + 3. hâl // was/were + 3. oblik',
      [['The old bridge was destroyed in 1993 and rebuilt later.', 'Die alte Brücke wurde 1993 zerstört und später wieder aufgebaut. // Eski köprü 1993\'te yıkıldı ve daha sonra yeniden yapıldı. // Stari most je srušen 1993. i kasnije obnovljen.']]],
    ['by + Handelnder // by + eylemi yapan // by + vršilac', 'Nur wenn wichtig oder interessant. // Sadece önemliyse ya da ilginçse. // Samo ako je važno ili zanimljivo.',
      [['The photo was taken by a teenager.', 'Das Foto wurde von einem Teenager gemacht. // Fotoğraf bir genç tarafından çekildi. // Fotografiju je snimio tinejdžer.']]],
  ],
  mist: [
    ['The bridge was build in 1566.', 'The bridge was built in 1566.', '3. Form (Partizip) verwenden. // Fiilin 3. hâli kullanılmalı. // Koristiti 3. oblik (particip).'],
    ['The car will be repaired now.', 'The car is being repaired now. / The car is repaired every year.', 'will be = Zukunft, nicht deutsches „wird“ im Präsens. // will be = gelecek zaman. // will be = budućnost.'],
    ['Two people injured in the accident.', 'Two people were injured in the accident.', 'Hilfsverb be nicht vergessen (außer in Schlagzeilen). // Yardımcı fiil be unutulmamalı (manşetler hariç). // Ne zaboraviti pomoćni glagol be (osim u naslovima).'],
    ['The cake was made from my grandmother.', 'The cake was made by my grandmother.', 'Handelnder mit by. // Eylemi yapan by ile. // Vršilac radnje s by.'],
  ],
  x: [
    Z('fill_blank', 'These phones ___ in South Korea.', [['are made', ['are made', 'made', 'are make', 'is made']]], 'Diese Handys werden in Südkorea hergestellt. // Bu telefonlar Güney Kore\'de üretiliyor. // Ovi telefoni se proizvode u Južnoj Koreji.'),
    Z('fill_blank', 'The thieves ___ by the police the next day.', [['were caught', ['were caught', 'was caught', 'caught', 'are catch']]], 'Die Diebe wurden am nächsten Tag von der Polizei gefasst. // Hırsızlar ertesi gün polis tarafından yakalandı. // Lopove je policija uhvatila sljedeći dan.'),
    I('sentence_transformation', 'Passiv: Someone stole my bike last night. → My bike … // Edilgen: Someone stole my bike last night. → My bike … // Pasiv: Someone stole my bike last night. → My bike …', ['My bike was stolen last night.']),
    C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['English is spoken all over the world.', 'English speaks all over the world.', 'English is speak all over the world.', 'English was spoke all over the world.'], 0),
    K('word_categorization', [['Aktiv // etken // aktiv', ['The police arrested two men.', 'Millions of people read the news online.']], ['Passiv // edilgen // pasiv', ['Two men were arrested.', 'The news is read online by millions.']]]),
  ],
  rel: ['en-g-past-simple-irregular', 'en-g-present-simple'],
};
