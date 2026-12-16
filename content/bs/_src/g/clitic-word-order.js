const { C, O, I } = require('../h');
module.exports = {
  id: 'bs-g-clitic-word-order', cat: 'syntax',
  t: 'Clitics in second position // Klitika an zweiter Stelle // İkinci sıradaki klitikler',
  e: [
    '**Clitics** are short, unstressed words that lean on the word before them. They **never start a sentence** and stand in **second position** – after the first word or the first phrase.\n\nClitics you know or will learn in A1:\n- short forms of *biti*: **sam, si, je, smo, ste, su**\n- the question particle **li**\n- future auxiliary **ću, ćeš, će …** (Chapter 20)\n- short pronouns **me, te, ga, mu, joj …** (Chapter 18)\n\n| first position | clitic | rest |\n|---|---|---|\n| Ja | sam | učitelj. |\n| Učitelj | sam. | |\n| Danas | sam | jako umoran. |\n| Moja sestra | je | ljekarka. |\n| Jesi | li | umoran? |\n\n*Sam učitelj.* ✗ — the clitic cannot be first. If you want to start with the verb, use the long form in questions: *Jesi li …? Jeste li …?*\n\nWhen there are several clitics, they come in a fixed order: **li – verb clitics (sam, si, ću…) – dative – accusative – je**. Example: *Da li si mu rekao?* You will practise this step by step.',
    '**Klitika** sind kurze, unbetonte Wörter, die sich an das vorige Wort anlehnen. Sie stehen **nie am Satzanfang**, sondern an **zweiter Stelle** – nach dem ersten Wort oder der ersten Wortgruppe. Das erinnert an die deutsche Verbzweitstellung, betrifft aber nur diese kleinen Wörter.\n\nKlitika in A1:\n- Kurzformen von *biti*: **sam, si, je, smo, ste, su**\n- Fragepartikel **li**\n- Futur-Hilfsverb **ću, ćeš, će …** (Kapitel 20)\n- kurze Pronomen **me, te, ga, mu, joj …** (Kapitel 18)\n\n| erste Stelle | Klitikon | Rest |\n|---|---|---|\n| Ja | sam | učitelj. |\n| Učitelj | sam. | |\n| Danas | sam | jako umoran. |\n| Moja sestra | je | ljekarka. |\n| Jesi | li | umoran? |\n\n*Sam učitelj.* ✗. Frage mit Verb am Anfang: Langform *Jesi li …? Jeste li …?*\n\nMehrere Klitika haben eine feste Reihenfolge: **li – Verbklitika (sam, si, ću…) – Dativ – Akkusativ – je**, z. B. *Da li si mu rekao?*',
    '**Klitikler** vurgusuz, kısa sözcüklerdir ve önceki sözcüğe yaslanırlar. Cümleye **asla başlamazlar**, **ikinci sırada** dururlar – ilk sözcükten ya da ilk sözcük öbeğinden sonra. Türkçedeki *mi* soru ekine biraz benzer: o da tek başına cümle başında durmaz.\n\nA1’de öğreneceğiniz klitikler:\n- *biti*’nin kısa biçimleri: **sam, si, je, smo, ste, su**\n- soru eki **li**\n- gelecek zaman yardımcı fiili **ću, ćeš, će …** (20. bölüm)\n- kısa zamirler **me, te, ga, mu, joj …** (18. bölüm)\n\n| birinci sıra | klitik | geri kalan |\n|---|---|---|\n| Ja | sam | učitelj. |\n| Učitelj | sam. | |\n| Danas | sam | jako umoran. |\n| Moja sestra | je | ljekarka. |\n| Jesi | li | umoran? |\n\n*Sam učitelj.* ✗. Fiille başlayan sorularda uzun biçim kullanılır: *Jesi li …? Jeste li …?*\n\nBirden çok klitik varsa sıraları sabittir: **li – fiil klitikleri (sam, si, ću…) – yönelme – belirtme – je**, örneğin *Da li si mu rekao?*',
  ],
  rules: [
    ['Never first // Nie am Anfang // Asla başta değil', 'A clitic needs a word before it. // Ein Klitikon braucht ein Wort davor. // Klitikten önce bir sözcük gerekir.', [['Umoran sam.', 'I’m tired. // Ich bin müde. // Yorgunum.']]],
    ['After the first phrase // Nach der ersten Wortgruppe // İlk öbekten sonra', 'A phrase like “moja sestra” counts as one unit. // „moja sestra“ zählt als eine Einheit. // “moja sestra” tek birim sayılır.', [['Moja sestra je ljekarka.', 'My sister is a doctor. // Meine Schwester ist Ärztin. // Kız kardeşim doktor.']]],
  ],
  mist: [
    ['Sam umoran.', 'Umoran sam.', 'sam cannot open the sentence. // sam kann den Satz nicht eröffnen. // sam cümleyi başlatamaz.'],
    ['Si li student?', 'Jesi li student?', 'Use the long form jesi at the start of a question. // Am Fragesatzanfang die Langform jesi. // Soru başında uzun biçim jesi.'],
  ],
  x: [
    O('word_ordering', 'Order the words: “We are students.” // Ordne: „Wir sind Studenten.“ // Sıralayın: “Biz öğrenciyiz.”', 'Mi smo studenti.', { alts: [['Studenti', 'smo', 'mi.']] }),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Danas je Amra kod kuće.', 'Je danas Amra kod kuće.', 'Danas Amra kod kuće je je.'], 0),
    I('grammar_correction', 'Correct: “Su iz Mostara.” // Korrigiere: „Su iz Mostara.“ // Düzeltin: “Su iz Mostara.”', 'Oni su iz Mostara.|Iz Mostara su.|One su iz Mostara.|Oni su iz Mostara'),
  ],
  rel: ['bs-g-biti-present', 'bs-g-questions-da-li-li', 'bs-g-pronoun-clitics', 'bs-g-future-tense'],
};
