const { C, Z, O } = require('../h');
module.exports = {
  id: 'bs-g-voljeti-svidjeti', cat: 'verbs',
  t: 'Voljeti and sviđati se (to love, to like) // voljeti und sviđati se (lieben, gefallen) // voljeti ve sviđati se (sevmek, hoşa gitmek)',
  e: [
    'Bosnian has two common ways to say you like something.\n\n**1. voljeti + accusative** – to love, to like in general, habits and people:\n*Volim kahvu. Volim čitati. Volim te.* (I love you.)\n\n**2. sviđati se** – literally “to be pleasing”. The **thing liked is the subject**; the **person is in the dative**:\n\n| | the thing (subject) | verb |\n|---|---|---|\n| Sviđa mi se | ovaj grad. | singular |\n| Sviđaju mi se | ove ulice. | plural |\n\nDative clitics: *mi* (me), *ti* (you), *mu* (him), *joj* (her), *nam* (us), *vam* (you pl.), *im* (them). The clitics stand in second position, dative before *se*: *Da li ti se sviđa?* / *Sviđa li ti se?*\n\nUse *sviđati se* for a specific thing or a first impression (*Sviđa mi se tvoja jakna*), *voljeti* for general preferences (*Volim jakne*).\n\n**Negation**: *Ne volim … / Ne sviđa mi se …*',
    'Es gibt zwei übliche Wege, „mögen“ auszudrücken.\n\n**1. voljeti + Akkusativ** – lieben, generell mögen, Gewohnheiten und Personen:\n*Volim kahvu. Volim čitati. Volim te.*\n\n**2. sviđati se** – „gefallen“, genau wie im Deutschen: das **Gefallende ist Subjekt**, die **Person im Dativ**:\n\n| | Subjekt | Verb |\n|---|---|---|\n| Sviđa mi se | ovaj grad. | Singular |\n| Sviđaju mi se | ove ulice. | Plural |\n\nDativ-Klitika: *mi, ti, mu, joj, nam, vam, im*, an zweiter Stelle, Dativ vor *se*: *Sviđa li ti se?*\n\n*sviđati se* für Konkretes oder den ersten Eindruck (*Sviđa mi se tvoja jakna* – mir gefällt deine Jacke), *voljeti* für allgemeine Vorlieben.',
    'Bir şeyi sevdiğinizi söylemenin iki yaygın yolu vardır.\n\n**1. voljeti + belirtme hâli** – sevmek, genel tercihler ve insanlar:\n*Volim kahvu.* (Kahveyi severim.) *Volim te.* (Seni seviyorum.)\n\n**2. sviđati se** – Türkçedeki **“hoşuma gidiyor”** yapısının aynısı: **beğenilen şey öznedir**, **kişi yönelme hâlindedir** (*bana* = *mi*):\n\n| | özne | fiil |\n|---|---|---|\n| Sviđa mi se | ovaj grad. | tekil |\n| Sviđaju mi se | ove ulice. | çoğul |\n\nYönelme klitikleri: *mi* (bana), *ti* (sana), *mu* (ona – erkek), *joj* (ona – kadın), *nam* (bize), *vam* (size), *im* (onlara). İkinci sırada dururlar, *se*’den önce: *Sviđa li ti se?* (Hoşuna gidiyor mu?)\n\n*sviđati se* belirli bir şey için, *voljeti* genel tercihler için.',
  ],
  rules: [
    ['Voljeti + accusative // voljeti + Akkusativ // voljeti + belirtme', 'Volim ribu. Volim čitati. // Volim ribu. // Volim ribu.', [['Volimo bosansku kahvu.', 'We love Bosnian coffee. // Wir lieben bosnischen Kaffee. // Boşnak kahvesini severiz.']]],
    ['Sviđati se: thing = subject // sviđati se: Sache = Subjekt // sviđati se: şey = özne', 'Sviđa mi se (sg.) / Sviđaju mi se (pl.). // Sviđa / Sviđaju. // Sviđa / Sviđaju.', [['Sviđaju mi se tvoje cipele.', 'I like your shoes. // Mir gefallen deine Schuhe. // Ayakkabıların hoşuma gidiyor.']]],
  ],
  mist: [
    ['Ja sviđam kahvu.', 'Sviđa mi se kahva. / Volim kahvu.', 'With sviđati se the thing is the subject. // Bei sviđati se ist die Sache Subjekt. // sviđati se ile şey öznedir.'],
    ['Sviđa mi se ove cipele.', 'Sviđaju mi se ove cipele.', 'Plural subject → plural verb. // Plural-Subjekt → Verb im Plural. // Çoğul özne → çoğul fiil.'],
  ],
  x: [
    Z('fill_blank', 'Sviđa ___ se Mostar? (ti) — Da, jako ___ se sviđa. (ja)', ['li ti :: li ti,ti li,li mi', 'mi :: mi,me,ja'], 'Do you like Mostar? — Yes, I like it a lot. // Gefällt dir Mostar? — Ja, sehr. // Mostar hoşuna gidiyor mu? — Evet, çok hoşuma gidiyor.'),
    O('word_ordering', 'Order: “I don’t like this colour.” // Ordne: „Diese Farbe gefällt mir nicht.“ // Sıralayın: “Bu renk hoşuma gitmiyor.”', 'Ne sviđa mi se ova boja.', { alts: [['Ova', 'boja', 'mi', 'se', 'ne', 'sviđa.']] }),
    C('correct_sentence_selection', '“I love reading.” // „Ich lese gern.“ // “Okumayı severim.”', ['Volim čitati.', 'Sviđam čitati.', 'Volim čitam.'], 0),
  ],
  rel: ['bs-g-accusative', 'bs-g-dative', 'bs-g-pronoun-clitics'],
};
