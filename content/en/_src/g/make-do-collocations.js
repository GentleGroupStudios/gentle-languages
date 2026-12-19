// Grammar topic: en-g-make-do-collocations (B1).
'use strict';
const { C, Z, I, K, M } = require('../h');

module.exports = {
  id: 'en-g-make-do-collocations',
  title: 'make or do? // make oder do? // make mı do mu? // make ili do?',
  exp: {
    de: "### Grundidee\n| **make** | **do** |\n|---|---|\n| etwas **herstellen**, erschaffen, ein Ergebnis | eine **Tätigkeit**, Arbeit, Aufgabe |\n| *make a cake, make a plan* | *do the dishes, do homework* |\n\nDas ist nur eine Faustregel – viele Verbindungen muss man **auswendig lernen**.\n\n### Typisch mit make\n- **make a mistake** (einen Fehler machen), **make a decision**, **make an effort**, **make progress**\n- **make money**, **make friends**, **make a phone call**, **make an excuse**\n- **make a difference** (etwas bewirken), **make sense** (Sinn ergeben), **make noise**, **make the bed**\n\n### Typisch mit do\n- **do homework**, **do research**, **do a course**, **do an exam** (BrE; AmE: *take an exam*)\n- **do the dishes / the laundry / the shopping / housework**\n- **do your best**, **do business**, **do someone a favor**, **do damage**, **do exercise**\n- **do** + something/anything/nothing/everything: *I didn't do anything.*\n\n⚠️ Deutsch *machen* = oft **do** oder **make**, manchmal ganz anders: *Fotos machen* = **take** photos, *eine Pause machen* = **take** a break, *Spaß machen* = **be** fun.",
    tr: "### Temel fikir\n| **make** | **do** |\n|---|---|\n| bir şey **üretmek**, yaratmak, bir sonuç | bir **etkinlik**, iş, görev |\n| *make a cake, make a plan* | *do the dishes, do homework* |\n\nBu sadece bir pratik kural – birçok kalıbı **ezberlemek** gerekir.\n\n### make ile yaygın kalıplar\n- **make a mistake** (hata yapmak), **make a decision** (karar vermek), **make an effort** (çaba göstermek), **make progress** (ilerleme kaydetmek)\n- **make money** (para kazanmak), **make friends** (arkadaş edinmek), **make a phone call**, **make an excuse** (bahane uydurmak)\n- **make a difference** (fark yaratmak), **make sense** (mantıklı olmak), **make noise**, **make the bed**\n\n### do ile yaygın kalıplar\n- **do homework**, **do research** (araştırma yapmak), **do a course**, **do an exam** (BrE; AmE: *take an exam*)\n- **do the dishes / the laundry / the shopping / housework**\n- **do your best** (elinden geleni yapmak), **do business**, **do someone a favor** (birine iyilik yapmak), **do damage**, **do exercise**\n- **do** + something/anything/nothing/everything: *I didn't do anything.*\n\n⚠️ Türkçedeki *yapmak* bazen **make**, bazen **do**, bazen bambaşka: *fotoğraf çekmek* = **take** photos, *mola vermek* = **take** a break.",
    bs: "### Osnovna ideja\n| **make** | **do** |\n|---|---|\n| nešto **napraviti**, stvoriti, rezultat | **aktivnost**, posao, zadatak |\n| *make a cake, make a plan* | *do the dishes, do homework* |\n\nOvo je samo okvirno pravilo – mnoge spojeve treba **naučiti napamet**.\n\n### Tipično s make\n- **make a mistake** (pogriješiti), **make a decision** (donijeti odluku), **make an effort** (potruditi se), **make progress** (napredovati)\n- **make money** (zaraditi novac), **make friends** (steći prijatelje), **make a phone call**, **make an excuse** (izmisliti izgovor)\n- **make a difference** (napraviti razliku), **make sense** (imati smisla), **make noise**, **make the bed**\n\n### Tipično s do\n- **do homework**, **do research** (istraživati), **do a course**, **do an exam** (BrE; AmE: *take an exam*)\n- **do the dishes / the laundry / the shopping / housework**\n- **do your best** (dati sve od sebe), **do business**, **do someone a favor** (učiniti nekome uslugu), **do damage**, **do exercise**\n- **do** + something/anything/nothing/everything: *I didn't do anything.*\n\n⚠️ Bosanski *praviti/raditi* je nekad **make**, nekad **do**, a nekad nešto sasvim drugo: *slikati se* = **take** photos, *napraviti pauzu* = **take** a break.",
  },
  rules: [
    ['make = herstellen, Ergebnis // make = üretmek, sonuç // make = napraviti, rezultat', 'make a decision, make a mistake, make money, make sense // make a decision, make a mistake, make money, make sense // make a decision, make a mistake, make money, make sense',
      [["It doesn't make sense to drive – the bus is faster.", 'Es ergibt keinen Sinn, mit dem Auto zu fahren – der Bus ist schneller. // Arabayla gitmek mantıklı değil – otobüs daha hızlı. // Nema smisla voziti – autobus je brži.']]],
    ['do = Tätigkeit, Arbeit // do = etkinlik, iş // do = aktivnost, posao', 'do homework, do research, do your best, do the dishes // do homework, do research, do your best, do the dishes // do homework, do research, do your best, do the dishes',
      [["Don't worry about the result. Just do your best.", 'Mach dir keine Sorgen um das Ergebnis. Gib einfach dein Bestes. // Sonucu dert etme. Sadece elinden geleni yap. // Ne brini za rezultat. Samo daj sve od sebe.']]],
    ['Weder make noch do // Ne make ne do // Ni make ni do', 'take a photo, take a break, have a party, be fun // take a photo, take a break, have a party, be fun // take a photo, take a break, have a party, be fun',
      [["Let's take a break.", 'Machen wir eine Pause. // Hadi mola verelim. // Hajde da napravimo pauzu.']]],
  ],
  mist: [
    ['I did a mistake in the test.', 'I made a mistake in the test.', 'make a mistake. // make a mistake. // make a mistake.'],
    ['I have to make my homework.', 'I have to do my homework.', 'do homework. // do homework. // do homework.'],
    ['Can you make me a favor?', 'Can you do me a favor?', 'do someone a favor. // do someone a favor. // do someone a favor.'],
    ["Let's make a photo.", "Let's take a photo.", 'take a photo. // take a photo. // take a photo.'],
  ],
  x: [
    K('word_categorization', [['make', ['a mistake', 'a decision', 'money', 'an effort', 'sense']], ['do', ['homework', 'the dishes', 'research', 'your best', 'a favor']]]),
    Z('fill_blank', "I'm sorry, I ___ a terrible mistake.", [['made', ['made', 'did', 'took', 'had']]], 'Es tut mir leid, ich habe einen schrecklichen Fehler gemacht. // Üzgünüm, korkunç bir hata yaptım. // Žao mi je, napravio sam strašnu grešku.'),
    Z('fill_blank', 'Who is going to ___ the dishes tonight?', [['do', ['do', 'make', 'take', 'have']]], 'Wer spült heute Abend? // Bu akşam bulaşıkları kim yıkayacak? // Ko će večeras prati suđe?'),
    C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['She does a lot of research for her articles.', 'She makes a lot of research for her articles.', 'She takes a lot of research for her articles.', 'She has a lot of research for her articles.'], 0),
    I('grammar_correction', 'Korrigiere: Your explanation doesn\'t do sense. // Düzeltin: Your explanation doesn\'t do sense. // Ispravite: Your explanation doesn\'t do sense.', ["Your explanation doesn't make sense.", 'Your explanation does not make sense.']),
  ],
  rel: ['en-g-verb-patterns-basic', 'en-g-phrasal-verbs-basic'],
};
