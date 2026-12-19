// Grammar topic: en-g-articles-generalizations (B1).
'use strict';
const { C, Z, I, K } = require('../h');

module.exports = {
  id: 'en-g-articles-generalizations',
  title: 'Articles in generalizations // Artikel bei allgemeinen Aussagen // Genellemelerde tanımlıklar // Članovi u uopćenim izjavama',
  exp: {
    de: "### Allgemein = kein Artikel\nWenn wir **allgemein** über Dinge sprechen, steht im Englischen **kein Artikel** vor:\n- **Plural-Nomen**: ***Dogs** are loyal.* (Hunde sind treu.) · *I don't like **vegetables**.*\n- **unzählbaren Nomen**: ***Sugar** is bad for your teeth.* · ***Sleep** is important.*\n- **abstrakten Nomen**: ***Life** is short.* · ***Health** is more important than **money**.*\n\n⚠️ Im Deutschen sagt man oft *Das Leben ist kurz*, *Der Zucker …* – im Englischen ~~The life is short~~ ist **falsch**.\n\n### Bestimmt = the\nWenn wir über **bestimmte** Dinge sprechen (bekannt, schon erwähnt, eingegrenzt), steht **the**:\n- *I like **music**.* (allgemein) ↔ *I like **the music** in this café.* (bestimmte Musik)\n- ***Vegetables** are healthy.* ↔ ***The vegetables** from our garden are delicious.*\n- ***Life** in a big city is stressful.* – hier kein *the*, obwohl ein Zusatz folgt, weil es immer noch allgemein ist.\n\n### Ein Vertreter: a/an\n*A doctor needs to listen.* = jeder Arzt, ein typischer Arzt.",
    tr: "### Genel = tanımlık yok\nŞeylerden **genel olarak** bahsederken İngilizcede şunların önüne **tanımlık konmaz**:\n- **Çoğul isimler**: ***Dogs** are loyal.* (Köpekler sadıktır.) · *I don't like **vegetables**.*\n- **Sayılamayan isimler**: ***Sugar** is bad for your teeth.* · ***Sleep** is important.*\n- **Soyut isimler**: ***Life** is short.* · ***Health** is more important than **money**.*\n\n⚠️ Türkçede tanımlık olmadığı için *the* bazen gereksiz yere eklenir: ~~The life is short~~ **yanlıştır**.\n\n### Belirli = the\n**Belirli** şeylerden bahsederken (bilinen, daha önce söylenmiş, sınırlanmış) **the** kullanılır:\n- *I like **music**.* (genel) ↔ *I like **the music** in this café.* (bu kafedeki müzik)\n- ***Vegetables** are healthy.* ↔ ***The vegetables** from our garden are delicious.*\n- ***Life** in a big city is stressful.* – ek bilgi olsa da hâlâ genel olduğu için *the* yok.\n\n### Bir örnek: a/an\n*A doctor needs to listen.* = her doktor, tipik bir doktor.",
    bs: "### Uopćeno = bez člana\nKad govorimo **uopćeno** o stvarima, u engleskom **nema člana** ispred:\n- **imenica u množini**: ***Dogs** are loyal.* (Psi su vjerni.) · *I don't like **vegetables**.*\n- **nebrojivih imenica**: ***Sugar** is bad for your teeth.* · ***Sleep** is important.*\n- **apstraktnih imenica**: ***Life** is short.* · ***Health** is more important than **money**.*\n\n⚠️ Bosanski nema članove, pa se *the* ponekad doda bez potrebe: ~~The life is short~~ je **pogrešno**.\n\n### Određeno = the\nKad govorimo o **određenim** stvarima (poznatim, već spomenutim, ograničenim), koristi se **the**:\n- *I like **music**.* (općenito) ↔ *I like **the music** in this café.* (muzika u ovom kafiću)\n- ***Vegetables** are healthy.* ↔ ***The vegetables** from our garden are delicious.*\n- ***Life** in a big city is stressful.* – ovdje nema *the* iako slijedi dodatak, jer je i dalje uopćeno.\n\n### Jedan predstavnik: a/an\n*A doctor needs to listen.* = svaki doktor, tipičan doktor.",
  },
  rules: [
    ['Allgemein: Plural ohne Artikel // Genel: tanımlıksız çoğul // Uopćeno: množina bez člana', 'Children need a lot of sleep. // Children need a lot of sleep. // Children need a lot of sleep.',
      [['Vegetables are good for you.', 'Gemüse ist gut für dich. // Sebzeler sana iyi gelir. // Povrće je dobro za tebe.']]],
    ['Allgemein: unzählbar ohne Artikel // Genel: tanımlıksız sayılamayan // Uopćeno: nebrojivo bez člana', 'Water, coffee, sleep, stress, life, nature … // Water, coffee, sleep, stress, life, nature … // Water, coffee, sleep, stress, life, nature …',
      [['Stress can make you sick.', 'Stress kann krank machen. // Stres insanı hasta edebilir. // Stres može razboljeti.']]],
    ['Bestimmt: the // Belirli: the // Određeno: the', 'the + Nomen, wenn klar ist, welches gemeint ist. // Hangisi olduğu belliyse the + isim. // the + imenica kad je jasno na šta se misli.',
      [['The coffee at work is terrible.', 'Der Kaffee bei der Arbeit ist furchtbar. // İşteki kahve berbat. // Kafa na poslu je užasna.']]],
  ],
  mist: [
    ['The life is too short to worry.', 'Life is too short to worry.', 'Allgemein → kein Artikel. // Genel → tanımlık yok. // Uopćeno → bez člana.'],
    ['The sugar is bad for your teeth.', 'Sugar is bad for your teeth.', 'Zucker allgemein → kein the. // Genel olarak şeker → the yok. // Šećer uopćeno → bez the.'],
    ['I love the dogs.', 'I love dogs.', 'Alle Hunde allgemein → kein the. // Genel olarak köpekler → the yok. // Psi općenito → bez the.'],
  ],
  x: [
    Z('fill_blank', '___ is more important than money.', [['Health', ['Health', 'The health', 'A health', 'The Health']]], 'Gesundheit ist wichtiger als Geld. // Sağlık paradan daha önemlidir. // Zdravlje je važnije od novca.'),
    Z('fill_blank', 'Fruit is healthy, but ___ fruit in this shop is too expensive.', [['the', ['the', 'a', 'an', 'some of']]], 'Obst ist gesund, aber das Obst in diesem Laden ist zu teuer. // Meyve sağlıklıdır ama bu dükkandaki meyveler çok pahalı. // Voće je zdravo, ali voće u ovoj prodavnici je preskupo.'),
    C('correct_sentence_selection', 'Welcher Satz ist eine richtige allgemeine Aussage? // Hangi cümle doğru bir genellemedir? // Koja rečenica je tačna uopćena izjava?', ['Cats sleep a lot.', 'The cats sleep a lot.', 'A cats sleep a lot.', 'The cat sleep a lot.'], 0),
    I('grammar_correction', 'Korrigiere: The stress is bad for the health. // Düzeltin: The stress is bad for the health. // Ispravite: The stress is bad for the health.', ['Stress is bad for health.', 'Stress is bad for your health.', 'Stress is bad for you.']),
    K('word_categorization', [['allgemein // genel // uopćeno', ['Coffee keeps me awake.', 'Doctors work long hours.', 'Life is beautiful.']], ['bestimmt // belirli // određeno', ['The coffee you made is great.', 'The doctors at this clinic are nice.', 'The life of my grandmother was hard.']]]),
  ],
  rel: ['en-g-definite-article-the', 'en-g-articles-a-an', 'en-g-countable-uncountable'],
};
