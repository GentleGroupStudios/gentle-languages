const { C, O, Z } = require('../h');
module.exports = {
  id: 'bs-g-question-words', cat: 'questions',
  t: 'Question words // Fragewörter // Soru sözcükleri',
  e: [
    '| Bosnian | English |\n|---|---|\n| ko | who |\n| šta (što) | what |\n| gdje | where |\n| odakle | where from |\n| kuda | where to |\n| kako | how |\n| zašto | why |\n| koliko | how much / how many |\n| kad(a) | when |\n| koji, koja, koje | which |\n\nThe question word comes **first**; clitics (*je, si, sam, se, li* …) come **right after it**; the rest follows as in a statement:\n\n- *Gdje **je** Amra?* — Where is Amra?\n- *Kako **se** zoveš?* — What is your name?\n- *Odakle **ste**?* — Where are you from?\n\nThere is no “do-support” in Bosnian: *Gdje živiš?* = Where do you live? (literally “Where live-you?”).\n\n*Ko* and *šta* are the Bosnian standard forms; Croatian uses *tko* and *što*. *Što* is also correct in Bosnian, especially in the meaning “why” (*Što plačeš?*).',
    '| Bosnisch | Deutsch |\n|---|---|\n| ko | wer |\n| šta (što) | was |\n| gdje | wo |\n| odakle | woher |\n| kuda | wohin |\n| kako | wie |\n| zašto | warum |\n| koliko | wie viel / wie viele |\n| kad(a) | wann |\n| koji, koja, koje | welcher, welche, welches |\n\nDas Fragewort steht **am Anfang**, die Klitika (*je, si, sam, se, li* …) **direkt danach**:\n\n- *Gdje **je** Amra?* — Wo ist Amra?\n- *Kako **se** zoveš?* — Wie heißt du?\n\nDas Verb muss also nicht an zweiter Stelle stehen wie im Deutschen — an zweiter Stelle stehen die Klitika: *Gdje živiš?* aber *Gdje si bio?* (Wo warst du?).\n\n*Ko* und *šta* sind die bosnischen Standardformen; kroatisch heißt es *tko* und *što*.',
    '| Boşnakça | Türkçe |\n|---|---|\n| ko | kim |\n| šta (što) | ne |\n| gdje | nerede |\n| odakle | nereden |\n| kuda | nereye |\n| kako | nasıl |\n| zašto | neden, niçin |\n| koliko | ne kadar, kaç |\n| kad(a) | ne zaman |\n| koji, koja, koje | hangi |\n\nTürkçede soru sözcüğü genellikle fiilden hemen önce, cümlenin içinde durur (*Amra nerede?*). Boşnakçada soru sözcüğü **her zaman başa** gelir, klitikler (*je, si, se, li* …) **hemen ardından** gelir:\n\n- *Gdje **je** Amra?* — Amra nerede?\n- *Kako **se** zoveš?* — Adın ne?\n- *Odakle **ste**?* — Nerelisiniz?\n\n*Ko* ve *šta* Boşnak standardıdır; Hırvatçada *tko* ve *što* denir.',
  ],
  rules: [
    ['Question word first // Fragewort zuerst // Soru sözcüğü başta', 'Start the question with the question word. // Die Frage beginnt mit dem Fragewort. // Soru, soru sözcüğüyle başlar.', [['Šta radiš?', 'What are you doing? // Was machst du? // Ne yapıyorsun?']]],
    ['Clitics right after it // Klitika direkt danach // Klitikler hemen ardından', 'je, si, se, sam … follow the question word. // je, si, se, sam … folgen dem Fragewort. // je, si, se, sam … soru sözcüğünü izler.', [['Ko je to?', 'Who is that? // Wer ist das? // Bu kim?']]],
  ],
  mist: [
    ['Amra gdje je?', 'Gdje je Amra?', 'Possible for emphasis in speech, but the neutral order puts gdje first. // Neutral steht gdje am Anfang. // Nötr söz diziminde gdje başa gelir.'],
    ['Kako zoveš se?', 'Kako se zoveš?', 'The clitic se must be in second position. // se muss an zweiter Stelle stehen. // se ikinci sırada olmalıdır.'],
  ],
  x: [
    Z('fill_blank', '___ je Lejla? — U Mostaru.', ['Gdje :: Gdje,Ko,Kako'], 'Where is Lejla? — In Mostar. // Wo ist Lejla? — In Mostar. // Lejla nerede? — Mostar’da.'),
    O('word_ordering', 'Order: “Who is she?” // Ordne: „Wer ist sie?“ // Sıralayın: “O kim?”', 'Ko je ona'),
  ],
  rel: ['bs-g-questions-da-li-li', 'bs-g-clitic-word-order'],
};
