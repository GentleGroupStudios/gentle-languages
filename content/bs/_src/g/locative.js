const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-locative', cat: 'cases',
  t: 'The locative: u školi, na poslu // Der Lokativ: u školi, na poslu // Bulunma hâli: u školi, na poslu',
  e: [
    'The **locative** is used after prepositions that answer **gdje?** (where?) – mostly **u** (in) and **na** (on, at), later also **o** (about) and **po** (around).\n\n| gender | nominative | locative |\n|---|---|---|\n| masculine | grad, posao | u grad**u**, na posl**u** |\n| neuter | selo, Sarajevo | u sel**u**, u Sarajev**u** |\n| feminine -a | škola, kuća | u škol**i**, u kuć**i** |\n\n**Sound change** before -i: k → c, g → z, h → s: *banka → u banci, fabrika → u fabrici, Rijeka → na Rijeci*.\n\n**u or na?** *u* = inside a building, town or country (*u bolnici, u Sarajevu, u Njemačkoj*). *na* = surfaces, open spaces and some fixed expressions: *na stolu, na poslu, na fakultetu, na pijaci, na stanici, na moru*. Learn *na* places as chunks.\n\nIn Chapter 15 you will meet the contrast with the accusative: *u školi* (where? – locative) vs *u školu* (where to? – accusative).',
    'Der **Lokativ** steht nach Präpositionen auf die Frage **gdje?** (wo?) – vor allem **u** (in) und **na** (auf, an), später auch **o** (über) und **po** (umher).\n\n| Genus | Nominativ | Lokativ |\n|---|---|---|\n| maskulin | grad, posao | u grad**u**, na posl**u** |\n| neutral | selo, Sarajevo | u sel**u**, u Sarajev**u** |\n| feminin -a | škola, kuća | u škol**i**, u kuć**i** |\n\n**Lautwandel** vor -i: k → c, g → z, h → s: *banka → u banci, fabrika → u fabrici*.\n\n**u oder na?** *u* = drinnen, in Gebäuden, Städten, Ländern. *na* = Flächen, offene Orte und feste Wendungen: *na stolu, na poslu, na fakultetu, na pijaci, na stanici*. Wie im Deutschen („an der Uni“, „bei der Arbeit“) muss man das teils auswendig lernen.\n\nIn Kapitel 15 folgt der Kontrast: *u školi* (wo? – Lokativ, wie deutsch Dativ) und *u školu* (wohin? – Akkusativ) – ähnlich wie „in der Schule“ / „in die Schule“.',
    '**Bulunma hâli** (lokativ), **gdje?** (nerede?) sorusunu yanıtlayan edatlardan sonra kullanılır: özellikle **u** (içinde) ve **na** (üstünde, -de). Türkçedeki *-de/-da* ekine karşılık gelir, ama Boşnakçada edat **ve** ek birlikte kullanılır.\n\n| cinsiyet | yalın | bulunma |\n|---|---|---|\n| eril | grad, posao | u grad**u**, na posl**u** |\n| nötr | selo, Sarajevo | u sel**u**, u Sarajev**u** |\n| dişil -a | škola, kuća | u škol**i**, u kuć**i** |\n\n**Ses değişimi** -i’den önce: k → c, g → z, h → s: *banka → u banci, fabrika → u fabrici*.\n\n**u mu na mı?** *u* = bina, şehir, ülke içinde (*u bolnici, u Sarajevu*). *na* = yüzeyler, açık yerler ve kalıplaşmış ifadeler: *na stolu, na poslu, na fakultetu, na pijaci, na stanici*. Bunları kalıp olarak öğrenin.\n\n15. bölümde *u školi* (nerede? – okulda) ile *u školu* (nereye? – okula) farkını göreceksiniz.',
  ],
  rules: [
    ['Masculine and neuter: -u // Maskulin und neutral: -u // Eril ve nötr: -u', 'grad → u gradu, selo → u selu. // grad → u gradu, selo → u selu. // grad → u gradu, selo → u selu.', [['Živim u malom gradu.', 'I live in a small town. // Ich wohne in einer kleinen Stadt. // Küçük bir şehirde yaşıyorum.']]],
    ['Feminine -a: -i // Feminin -a: -i // Dişil -a: -i', 'škola → u školi; k/g/h → c/z/s. // škola → u školi; k/g/h → c/z/s. // škola → u školi; k/g/h → c/z/s.', [['Radim u banci.', 'I work in a bank. // Ich arbeite in einer Bank. // Bankada çalışıyorum.']]],
  ],
  mist: [
    ['Radim u banki.', 'Radim u banci.', 'k changes to c before -i. // k wird vor -i zu c. // -i’den önce k, c olur.'],
    ['Živim u Sarajevo.', 'Živim u Sarajevu.', 'After u (where?) the noun takes the locative. // Nach u (wo?) steht der Lokativ. // u’dan (nerede?) sonra bulunma hâli gelir.'],
    ['Ja sam u posao.', 'Ja sam na poslu.', '“At work” is na poslu. // „Bei der Arbeit“ = na poslu. // “İşte” = na poslu.'],
  ],
  x: [
    C('case_selection', 'Ona živi u ___. (Tuzla) // Ona živi u ___. (Tuzla) // Ona živi u ___. (Tuzla)', ['Tuzli', 'Tuzla', 'Tuzlu'], 0),
    Z('affix_exercise', 'u restoran___, u kuć___, u sel___', ['u', 'i', 'u'], 'in the restaurant, in the house, in the village // im Restaurant, im Haus, im Dorf // restoranda, evde, köyde'),
    I('translate_sentence', 'Translate: “Tarik is at work.” // Übersetze: „Tarik ist bei der Arbeit.“ // Çevirin: “Tarik işte.”', 'Tarik je na poslu.|Tarik je na poslu'),
  ],
  rel: ['bs-g-prepositions-place', 'bs-g-direction-location', 'bs-g-noun-gender'],
};
