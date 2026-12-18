// Grammar topic: en-g-verb-patterns-basic (A2). Strings: title "en // de // tr // bs", others "de // tr // bs".
'use strict';
const { C, Z, I, K } = require('../h');

module.exports = {
  id: 'en-g-verb-patterns-basic',
  title: 'Verb + to-infinitive / -ing (basic) // Verb + to-Infinitiv / -ing (Grundlagen) // Fiil + to-mastar / -ing (temel) // Glagol + to-infinitiv / -ing (osnove)',
  exp: {
    de: "Wenn zwei Verben aufeinander folgen, bestimmt das **erste** Verb die Form des zweiten.\n\n| + **to** + Grundform | + **-ing** |\n|---|---|\n| want, need, would like | enjoy |\n| decide, plan, hope | finish |\n| agree, promise, learn | mind |\n| forget, try | avoid, stop, practice |\n\n*I **want to** travel. We **decided to** stay. She **agreed to** help.*\n*I **enjoy** cooking. Have you **finished** eating? Do you **mind** waiting?*\n\n**Achtung**\n- **would like** immer mit *to*: *I'd like **to** come* (nicht ~~I'd like coming~~).\n- **like / love / hate** gehen mit beidem: *I like swimming* = *I like to swim*.\n- **look forward to** + **-ing**: hier ist *to* eine Präposition: *I'm looking forward to **seeing** you* (nicht ~~to see~~).\n- Im Deutschen steht 'zu' nicht immer: *Ich möchte kommen* = *I'd like **to** come*; *Ich muss gehen* = *I need **to** go*.\n- Nach *can, must, should, will* steht **kein** *to*: *I can swim.*\n- *Do you mind…?* – Höfliche Bitte. Antwort 'kein Problem' = *No, not at all.*",
    tr: "İki fiil art arda geldiğinde **birinci** fiil ikincisinin biçimini belirler.\n\n| + **to** + yalın fiil | + **-ing** |\n|---|---|\n| want, need, would like | enjoy |\n| decide, plan, hope | finish |\n| agree, promise, learn | mind |\n| forget, try | avoid, stop, practice |\n\n*I **want to** travel. We **decided to** stay. She **agreed to** help.*\n*I **enjoy** cooking. Have you **finished** eating? Do you **mind** waiting?*\n\n**Dikkat**\n- Türkçede *-mayı/-meyi* her ikisine de karşılık gelir: *gitmeyi istiyorum* (want **to** go), *yemek yapmayı seviyorum* (enjoy cook**ing**). Bu yüzden fiilleri listeyle öğrenin.\n- **would like** her zaman *to* ile: *I'd like **to** come*.\n- **like / love / hate** ikisiyle de olur: *I like swimming* = *I like to swim*.\n- **look forward to** + **-ing**: buradaki *to* bir edattır: *I'm looking forward to **seeing** you* (~~to see~~ değil).\n- *can, must, should, will*'den sonra *to* **yok**: *I can swim.*\n- *Do you mind…?* – kibar rica. 'Sorun değil' = *No, not at all.*",
    bs: "Kad dva glagola stoje jedan iza drugog, **prvi** glagol određuje oblik drugog.\n\n| + **to** + osnovni oblik | + **-ing** |\n|---|---|\n| want, need, would like | enjoy |\n| decide, plan, hope | finish |\n| agree, promise, learn | mind |\n| forget, try | avoid, stop, practice |\n\n*I **want to** travel. We **decided to** stay. She **agreed to** help.*\n*I **enjoy** cooking. Have you **finished** eating? Do you **mind** waiting?*\n\n**Pažnja**\n- U bosanskom poslije oba tipa ide infinitiv ili *da + prezent*: *želim putovati / želim da putujem* (want **to** travel), *uživam kuhati* (enjoy cook**ing**). Zato glagole učite s listom.\n- **would like** uvijek sa *to*: *I'd like **to** come*.\n- **like / love / hate** idu s oba: *I like swimming* = *I like to swim*.\n- **look forward to** + **-ing**: ovdje je *to* prijedlog: *I'm looking forward to **seeing** you* (ne ~~to see~~).\n- Poslije *can, must, should, will* **nema** *to*: *I can swim.*\n- *Do you mind…?* – ljubazna molba. 'Nema problema' = *No, not at all.*",
  },
  rules: [
    ['Verb + to + Grundform // Fiil + to + yalın fiil // Glagol + to + osnovni oblik', 'Nach want, need, would like, decide, plan, hope, agree, promise, learn. // want, need, would like, decide, plan, hope, agree, promise, learn\'den sonra. // Poslije want, need, would like, decide, plan, hope, agree, promise, learn.',
      [['We decided to take the train.', 'Wir haben beschlossen, den Zug zu nehmen. // Trene binmeye karar verdik. // Odlučili smo ići vozom.'], ['He promised to call me.', 'Er hat versprochen, mich anzurufen. // Beni arayacağına söz verdi. // Obećao je da će me nazvati.']]],
    ['Verb + -ing // Fiil + -ing // Glagol + -ing', 'Nach enjoy, finish, mind, avoid, stop, practice. // enjoy, finish, mind, avoid, stop, practice\'ten sonra. // Poslije enjoy, finish, mind, avoid, stop, practice.',
      [['I enjoy walking in the rain.', 'Ich gehe gern im Regen spazieren. // Yağmurda yürümekten hoşlanırım. // Uživam šetati po kiši.'], ['She finished writing the report.', 'Sie hat den Bericht fertig geschrieben. // Raporu yazmayı bitirdi. // Završila je pisanje izvještaja.']]],
    ['look forward to + -ing // look forward to + -ing // look forward to + -ing', 'to ist hier eine Präposition, deshalb -ing. // Buradaki to edattır, bu yüzden -ing. // to je ovdje prijedlog, zato -ing.',
      [["We're looking forward to visiting you.", 'Wir freuen uns darauf, euch zu besuchen. // Sizi ziyaret etmeyi dört gözle bekliyoruz. // Radujemo se posjeti.']]],
  ],
  mist: [
    ['I enjoy to dance.', 'I enjoy dancing.', 'enjoy + -ing. // enjoy + -ing. // enjoy + -ing.'],
    ['She decided going home.', 'She decided to go home.', 'decide + to. // decide + to. // decide + to.'],
    ["I'm looking forward to see you.", "I'm looking forward to seeing you.", 'look forward to + -ing. // look forward to + -ing. // look forward to + -ing.'],
    ['I would like going out tonight.', 'I would like to go out tonight.', 'would like + to. // would like + to. // would like + to.'],
    ['I can to swim.', 'I can swim.', 'Nach Modalverben kein to. // Kiplerden sonra to yok. // Poslije modalnih glagola nema to.'],
  ],
  x: [
    K('word_categorization', [['+ to', ['want', 'decide', 'hope', 'promise']], ['+ -ing', ['enjoy', 'finish', 'avoid', 'mind']]], { ins: 'to oder -ing? // to mu, -ing mi? // to ili -ing?' }),
    Z('multiple_blanks', 'I need ___ (buy) a present for Mia. She enjoys ___ (read), so I hope ___ (find) a nice book.', [['to buy'], ['reading'], ['to find']], 'Ich muss ein Geschenk für Mia kaufen. Sie liest gern, also hoffe ich, ein schönes Buch zu finden. // Mia için bir hediye almam lazım. Okumayı seviyor, o yüzden güzel bir kitap bulmayı umuyorum. // Moram kupiti poklon za Miu. Voli čitati, pa se nadam da ću naći lijepu knjigu.'),
    C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Do you mind opening the door?', 'Do you mind to open the door?', 'Do you mind open the door?', 'Are you mind opening the door?'], 0),
    I('grammar_correction', "Korrigiere: We're looking forward to meet you. // Düzeltin: We're looking forward to meet you. // Ispravite: We're looking forward to meet you.", ["We're looking forward to meeting you.", 'We are looking forward to meeting you.']),
  ],
  rel: ['en-g-like-ing', 'en-g-would-like', 'en-g-object-infinitive-want', 'en-g-can-ability'],
};
