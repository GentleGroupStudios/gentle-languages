// Grammar topic: en-g-indefinite-pronouns (A2). Strings: title "en // de // tr // bs", others "de // tr // bs".
'use strict';
const { C, Z, I } = require('../h');

module.exports = {
  id: 'en-g-indefinite-pronouns',
  title: 'something, anybody, nowhere – one negative only // something, anybody, nowhere – nur eine Verneinung // something, anybody, nowhere – tek olumsuzluk // something, anybody, nowhere – samo jedna negacija',
  exp: {
    de: "| | Sachen | Personen | Orte |\n|---|---|---|---|\n| **some-** (positiv, Angebote) | something | someone / somebody | somewhere |\n| **any-** (Fragen, nach *not*) | anything | anyone / anybody | anywhere |\n| **no-** (schon negativ!) | nothing | no one / nobody | nowhere |\n| **every-** (alle) | everything | everyone / everybody | everywhere |\n\n**Nur EINE Verneinung pro Satz!**\n- ~~I didn't see nothing.~~ → **I didn't see anything.** = **I saw nothing.**\n- ~~Nobody didn't come.~~ → **Nobody came.**\n\nDas Deutsche hat auch nur eine Verneinung (*Ich habe **nichts** gesehen*). Übersetze *nichts* also mit *nothing* **ohne** *not* oder mit *not … anything*.\n\n**Fragen:** meist *any-*: *Did you see **anything**?* Bei Angeboten und Bitten *some-*: *Would you like **something** to drink?*\n\n**Verb im Singular:** *Somebody **is** at the door. Everybody **knows** him.*\n\n**Achtung:** *jemand* = **someone**, *niemand* = **no one**, *irgendwo* = **somewhere**, *überall* = **everywhere**. *no one* wird getrennt geschrieben (BrE auch *no-one*); *nobody, nothing, nowhere* zusammen.",
    tr: "| | Şeyler | Kişiler | Yerler |\n|---|---|---|---|\n| **some-** (olumlu, teklif) | something (bir şey) | someone / somebody (biri) | somewhere (bir yer) |\n| **any-** (soru, *not*'tan sonra) | anything | anyone / anybody | anywhere |\n| **no-** (zaten olumsuz!) | nothing (hiçbir şey) | no one / nobody (hiç kimse) | nowhere (hiçbir yer) |\n| **every-** (hepsi) | everything (her şey) | everyone / everybody (herkes) | everywhere (her yer) |\n\n**Cümlede TEK olumsuzluk!** Türkçede *Hiçbir şey görmedim* cümlesinde hem *hiç* hem de fiildeki *-me* olumsuzdur. İngilizcede bu **yanlıştır**:\n- ~~I didn't see nothing.~~ → **I didn't see anything.** = **I saw nothing.**\n- ~~Nobody didn't come.~~ (*Kimse gelmedi*) → **Nobody came.**\n\nYani: ya fiil olumsuz + *any-*, ya da fiil olumlu + *no-*.\n\n**Sorular:** genelde *any-*: *Did you see **anything**?* (Bir şey gördün mü?) Teklif ve ricalarda *some-*: *Would you like **something** to drink?*\n\n**Fiil tekil:** *Somebody **is** at the door. Everybody **knows** him.*",
    bs: "| | Stvari | Osobe | Mjesta |\n|---|---|---|---|\n| **some-** (potvrdno, ponude) | something (nešto) | someone / somebody (neko) | somewhere (negdje) |\n| **any-** (pitanja, poslije *not*) | anything (išta) | anyone / anybody (iko) | anywhere (igdje) |\n| **no-** (već odrično!) | nothing (ništa) | no one / nobody (niko) | nowhere (nigdje) |\n| **every-** (svi) | everything (sve) | everyone / everybody (svi) | everywhere (svuda) |\n\n**Samo JEDNA negacija u rečenici!** Bosanski ima dvostruku negaciju: *Niko **nije** došao. **Nisam ništa** vidio.* Engleski **nema**:\n- ~~I didn't see nothing.~~ → **I didn't see anything.** = **I saw nothing.**\n- ~~Nobody didn't come.~~ → **Nobody came.**\n\nZnači: ili odrični glagol + *any-*, ili potvrdni glagol + *no-*.\n\n**Pitanja:** obično *any-*: *Did you see **anything**?* (Jesi li išta vidio?) U ponudama i molbama *some-*: *Would you like **something** to drink?*\n\n**Glagol u jednini:** *Somebody **is** at the door. Everybody **knows** him.* (Pažnja: bos. *svi znaju* – množina, engl. *everybody knows* – jednina!)",
  },
  rules: [
    ['some- in positiven Sätzen // Olumlu cümlede some- // some- u potvrdnim rečenicama', 'Auch in Angeboten und Bitten. // Teklif ve ricalarda da. // I u ponudama i molbama.',
      [['There is someone in the garden.', 'Im Garten ist jemand. // Bahçede biri var. // Neko je u bašti.'], ['Can I have something to eat?', 'Kann ich etwas zu essen haben? // Yiyecek bir şey alabilir miyim? // Mogu li dobiti nešto za jelo?']]],
    ['any- in Fragen und nach not // Sorularda ve not\'tan sonra any- // any- u pitanjima i poslije not', 'not + any- = no-. // not + any- = no-. // not + any- = no-.',
      [['Did anybody call?', 'Hat jemand angerufen? // Arayan oldu mu? // Je li iko zvao?'], ["We didn't go anywhere.", 'Wir sind nirgendwohin gegangen. // Hiçbir yere gitmedik. // Nismo nigdje išli.']]],
    ['no- = schon negativ // no- = zaten olumsuz // no- = već odrično', 'Mit no- steht das Verb positiv. // no- ile fiil olumlu kalır. // Uz no- glagol je potvrdan.',
      [['Nobody knows the answer.', 'Niemand kennt die Antwort. // Cevabı kimse bilmiyor. // Niko ne zna odgovor.'], ['There was nothing in the box.', 'In der Kiste war nichts. // Kutuda hiçbir şey yoktu. // U kutiji nije bilo ništa.']]],
    ['every- + Verb im Singular // every- + tekil fiil // every- + glagol u jednini', 'everybody, everything + is / has / knows. // everybody, everything + is / has / knows. // everybody, everything + is / has / knows.',
      [['Everybody likes Mia.', 'Alle mögen Mia. // Herkes Mia\'yı sever. // Svi vole Miju.']]],
  ],
  mist: [
    ["I didn't see nothing.", "I didn't see anything. / I saw nothing.", 'Nur eine Verneinung. // Tek olumsuzluk. // Samo jedna negacija.'],
    ["Nobody didn't come to the party.", 'Nobody came to the party.', 'nobody ist schon negativ. // nobody zaten olumsuz. // nobody je već odrično.'],
    ["I can't find my keys nowhere.", "I can't find my keys anywhere.", "not (can't) + anywhere. // not (can't) + anywhere. // not (can't) + anywhere."],
    ['Everybody know him.', 'Everybody knows him.', 'Singular: knows. // Tekil: knows. // Jednina: knows.'],
    ['Is there somebody in the office? (neutral question)', 'Is there anybody in the office?', 'In neutralen Fragen: any-. // Nötr sorularda: any-. // U neutralnim pitanjima: any-.'],
  ],
  x: [
    I('grammar_correction', "Korrigiere: We didn't buy nothing. // Düzeltin: We didn't buy nothing. // Ispravite: We didn't buy nothing.", ["We didn't buy anything.", 'We did not buy anything.', 'We bought nothing.']),
    Z('fill_blank', "I looked ___, but I couldn't find my phone ___.", [['everywhere', ['everywhere', 'nowhere', 'anywhere']], ['anywhere', ['anywhere', 'nowhere', 'somewhere']]], 'Ich habe überall gesucht, aber ich konnte mein Handy nirgendwo finden. // Her yere baktım ama telefonumu hiçbir yerde bulamadım. // Tražio sam svuda, ali nigdje nisam mogao naći mobitel.'),
    C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Nobody called me yesterday.', "Nobody didn't call me yesterday.", "Anybody didn't call me yesterday.", 'Nobody calls me yesterday.'], 0),
    I('sentence_transformation', "Schreib mit no-: I didn't meet anyone. → I met … // no- ile yazın: I didn't meet anyone. → I met … // Napišite s no-: I didn't meet anyone. → I met …", ['I met no one.', 'I met nobody.', 'I met no-one.']),
  ],
  rel: ['en-g-quantifiers', 'en-g-there-is-there-are', 'en-g-present-simple-negatives-questions', 'en-g-past-simple-negatives-questions'],
};
