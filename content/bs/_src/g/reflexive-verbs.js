const { C, Z, O } = require('../h');
module.exports = {
  id: 'bs-g-reflexive-verbs', cat: 'verbs',
  t: 'Reflexive verbs with se // Reflexive Verben mit se // se ile dönüşlü fiiller',
  e: [
    '**Reflexive verbs** are used with **se**, which is the **same for all persons**:\n\n| | buditi se (to wake up) |\n|---|---|\n| ja | budim se |\n| ti | budiš se |\n| on/ona | budi se |\n| mi | budimo se |\n| vi | budite se |\n| oni | bude se |\n\n**Se is a clitic** – it stands in second position, never first:\n- *Budim se u šest.* (verb first, se second)\n- *Ujutro se budim u šest.*\n- *Ja se budim u šest.*\n- *Kad se budiš?*\n\nWith negation: *Ne budim se rano.* / *Ja se ne budim rano.*\n\nIn a clitic cluster *se* comes after dative pronouns: *Sviđa **mi se***, but before *je*: *Ona **se je** obukla* (usually shortened to *Ona se obukla*).\n\n**Typical reflexive verbs**: buditi se, umivati se, tuširati se, oblačiti se, češljati se, odmarati se, vraćati se, zvati se, sviđati se, osjećati se (to feel), sjećati se (to remember), bojati se (to be afraid).\n\nSome verbs are reflexive in Bosnian but not in English (*vraćati se* – to return), others are reflexive in German but not in Bosnian (*učiti* – lernen, but *sich freuen* = *radovati se*).',
    '**Reflexive Verben** stehen mit **se**, das für **alle Personen gleich** ist (anders als im Deutschen: mich, dich, sich …):\n\n| | buditi se (aufwachen) |\n|---|---|\n| ja | budim se |\n| ti | budiš se |\n| on/ona | budi se |\n| mi | budimo se |\n| vi | budite se |\n| oni | bude se |\n\n**se ist ein Klitikon** – an zweiter Stelle, nie am Anfang:\n- *Budim se u šest.*\n- *Ujutro se budim u šest.*\n- *Ja se budim u šest.*\n\nVerneinung: *Ne budim se rano.*\n\nTypische Verben: buditi se, umivati se, tuširati se, oblačiti se, češljati se, odmarati se, vraćati se, zvati se, sviđati se, osjećati se, sjećati se, bojati se.\n\nNicht jedes deutsche Reflexivverb ist im Bosnischen reflexiv und umgekehrt: *duschen* = *tuširati se*, aber *sich beeilen* = *žuriti*.',
    '**Dönüşlü fiiller** tüm şahıslarda **aynı** olan **se** ile kullanılır (Türkçedeki *-n-*, *-l-* dönüşlülük eki gibi: *giyinmek*, *yıkanmak*):\n\n| | buditi se (uyanmak) |\n|---|---|\n| ja | budim se |\n| ti | budiš se |\n| on/ona | budi se |\n| mi | budimo se |\n| vi | budite se |\n| oni | bude se |\n\n**se bir klitiktir** – ikinci sırada durur, asla başta değil:\n- *Budim se u šest.*\n- *Ujutro se budim u šest.*\n- *Ja se budim u šest.*\n\nOlumsuz: *Ne budim se rano.*\n\nTipik fiiller: buditi se, umivati se, tuširati se, oblačiti se (giyinmek), češljati se (taranmak), odmarati se (dinlenmek), vraćati se (dönmek), zvati se, sviđati se, osjećati se, sjećati se, bojati se (korkmak).',
  ],
  rules: [
    ['Same se for all // Gleiches se für alle // Herkes için aynı se', 'ja se, ti se, mi se … // ja se, ti se, mi se … // ja se, ti se, mi se …', [['Mi se odmaramo, a oni se tuširaju.', 'We are resting and they are showering. // Wir ruhen uns aus und sie duschen. // Biz dinleniyoruz, onlar duş alıyor.']]],
    ['Se in second position // se an zweiter Stelle // se ikinci sırada', 'Never first in the sentence. // Nie am Satzanfang. // Cümlenin başında asla.', [['Kad se vraćaš?', 'When are you coming back? // Wann kommst du zurück? // Ne zaman dönüyorsun?']]],
  ],
  mist: [
    ['Se budim u šest.', 'Budim se u šest.', 'se cannot start the sentence. // se nicht am Anfang. // se başta olamaz.'],
    ['Ja me budim.', 'Ja se budim.', 'Bosnian uses se for every person. // se für alle Personen. // Her şahıs için se.'],
  ],
  x: [
    O('word_ordering', 'Order: “When do you get up?” // Ordne: „Wann wachst du auf?“ // Sıralayın: “Ne zaman uyanıyorsun?”', 'Kad se budiš?'),
    Z('fill_blank', 'Oni ___ vraćaju kući u šest.', ['se :: se,si,su'], 'They come back home at six. // Sie kommen um sechs nach Hause. // Altıda eve dönüyorlar.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Danas se odmaram.', 'Danas odmaram se se.', 'Se danas odmaram.'], 0),
  ],
  rel: ['bs-g-clitic-word-order', 'bs-g-present-tense', 'bs-g-voljeti-svidjeti'],
};
