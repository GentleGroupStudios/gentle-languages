// Grammar topic: en-g-possessive-pronouns (A2). Strings: title "en // de // tr // bs", others "de // tr // bs".
'use strict';
const { C, Z, I } = require('../h');

module.exports = {
  id: 'en-g-possessive-pronouns',
  title: 'Possessive pronouns: mine, yours, hers; whose // Possessivpronomen: mine, yours, hers; whose // İyelik zamirleri: mine, yours, hers; whose // Prisvojne zamjenice: mine, yours, hers; whose',
  exp: {
    de: "| Begleiter (+ Nomen) | Pronomen (allein) | Deutsch |\n|---|---|---|\n| my bag | **mine** | meiner / meine / meins |\n| your bag | **yours** | deiner / Ihrer |\n| his bag | **his** | seiner |\n| her bag | **hers** | ihrer (von ihr) |\n| our bag | **ours** | unserer |\n| their bag | **theirs** | ihrer (von ihnen) |\n\n**Begleiter oder Pronomen?** Vor einem Nomen steht *my, your …*; ohne Nomen *mine, yours …*: *This is **my** bag. → This bag is **mine**.*\n\n**Keine Endungen:** Im Deutschen ändert sich *meiner/meine/meins* nach Genus. Im Englischen gibt es nur **mine** – für alles: *The car / the bike / the keys are **mine**.*\n\n**Kein Apostroph:** *yours, hers, ours, theirs* – nie ~~your's~~, ~~her's~~.\n\n**Wem gehört …?** – *Whose …?*\n- *Whose bag is this?* / *Whose is this bag?* – *It's **mine** / **Tom's**.*\n- Achtung: *whose* (wessen) und *who's* (= who is) klingen gleich!\n\n**Ein Freund von mir** = *a friend **of mine*** (nicht ~~a friend of me~~).",
    tr: "| Sıfat (+ isim) | Zamir (tek başına) | Türkçe |\n|---|---|---|\n| my bag | **mine** | benimki |\n| your bag | **yours** | seninki / sizinki |\n| his bag | **his** | onunki (erkek) |\n| her bag | **hers** | onunki (kadın) |\n| our bag | **ours** | bizimki |\n| their bag | **theirs** | onlarınki |\n\n**Türkçeyle karşılaştırma:** Türkçede *-ki* ekiyle yapılır: *benim çantam → benimki*. İngilizcede isimden önce *my, your …*, isim olmadan *mine, yours …* kullanılır: *This is **my** bag. → This bag is **mine**.*\n\n**Cinsiyet:** *his* (erkek) / *hers* (kadın) – Türkçede ikisi de *onunki*.\n\n**Kesme işareti yok:** *yours, hers, ours, theirs* – asla ~~your's~~, ~~her's~~.\n\n**Kimin?** – *Whose …?*\n- *Whose bag is this?* (= Bu çanta kimin?) – *It's **mine** / **Tom's**.*\n- Dikkat: *whose* (kimin) ile *who's* (= who is) aynı okunur!\n\n**Benim bir arkadaşım** = *a friend **of mine*** (~~a friend of me~~ değil).",
    bs: "| Pridjev (+ imenica) | Zamjenica (samostalno) | Bosanski |\n|---|---|---|\n| my bag | **mine** | moj / moja / moje |\n| your bag | **yours** | tvoj / Vaš |\n| his bag | **his** | njegov |\n| her bag | **hers** | njen |\n| our bag | **ours** | naš |\n| their bag | **theirs** | njihov |\n\n**Najčešća greška:** Na bosanskom je oblik isti (*moja torba – torba je moja*). Na engleskom **nije**: ispred imenice *my, your …*, samostalno *mine, yours …*: *This is **my** bag. → This bag is **mine**.* (ne ~~This bag is my~~, ne ~~mine bag~~).\n\n**Bez roda i broja:** *mine* = moj, moja, moje, moji: *The car / the bike / the keys are **mine**.*\n\n**Bez apostrofa:** *yours, hers, ours, theirs* – nikad ~~your's~~, ~~her's~~.\n\n**Čije je …?** – *Whose …?*\n- *Whose bag is this?* (= Čija je ovo torba?) – *It's **mine** / **Tom's**.*\n- Pažnja: *whose* (čiji) i *who's* (= who is) se isto izgovaraju!\n\n**Moj prijatelj (jedan od mojih)** = *a friend **of mine*** (ne ~~a friend of me~~).",
  },
  rules: [
    ['my + Nomen, mine allein // my + isim, mine tek başına // my + imenica, mine samostalno', 'Possessivpronomen ersetzen Begleiter + Nomen. // İyelik zamiri, iyelik sıfatı + ismin yerini tutar. // Prisvojna zamjenica zamjenjuje pridjev + imenicu.',
      [["That's not your coffee. It's mine.", 'Das ist nicht dein Kaffee. Das ist meiner. // O senin kahven değil. Benimki. // To nije tvoja kafa. Moja je.'], ['Their kids are older than ours.', 'Ihre Kinder sind älter als unsere. // Onların çocukları bizimkilerden büyük. // Njihova djeca su starija od naše.']]],
    ['Whose …? // Whose …? // Whose …?', 'Frage nach dem Besitzer. // Sahibini sormak için. // Pitanje o vlasniku.',
      [['Whose jacket is this? – It\'s Ben\'s.', 'Wem gehört diese Jacke? – Ben. // Bu ceket kimin? – Ben\'in. // Čija je ovo jakna? – Benova.']]],
    ['a friend of mine // a friend of mine // a friend of mine', 'Einer von mehreren: of + Possessivpronomen. // Birçoğundan biri: of + iyelik zamiri. // Jedan od više: of + prisvojna zamjenica.',
      [['Lisa is a colleague of mine.', 'Lisa ist eine Kollegin von mir. // Lisa benim bir iş arkadaşım. // Lisa je moja koleginica.']]],
  ],
  mist: [
    ['This is mine bag.', 'This is my bag. / This bag is mine.', 'Vor Nomen: my. // İsimden önce: my. // Ispred imenice: my.'],
    ['Is this pen your?', 'Is this pen yours?', 'Ohne Nomen: yours. // İsim yoksa: yours. // Bez imenice: yours.'],
    ["The house is their's.", 'The house is theirs.', 'Kein Apostroph. // Kesme işareti yok. // Bez apostrofa.'],
    ["Who's car is this?", 'Whose car is this?', "who's = who is; Besitz: whose. // who's = who is; sahiplik: whose. // who's = who is; vlasništvo: whose."],
    ['He is a friend of me.', 'He is a friend of mine.', 'of + mine. // of + mine. // of + mine.'],
  ],
  x: [
    C('case_selection', "These aren't my keys. ___ are on a red keychain.", ['Mine', 'My', 'Me', 'I'], 0),
    Z('fill_blank', "Is this Mark's phone? – No, ___ is black. Maybe it's Anna's. – No, ___ is in her bag.", [['his', ['his', 'him', 'he']], ['hers', ['hers', 'her', 'she']]], 'Ist das Marks Handy? – Nein, seins ist schwarz. Vielleicht ist es Annas. – Nein, ihres ist in ihrer Tasche. // Bu Mark\'ın telefonu mu? – Hayır, onunki siyah. Belki Anna\'nındır. – Hayır, onunki çantasında. // Je li ovo Markov mobitel? – Ne, njegov je crn. Možda je Annin. – Ne, njen je u torbi.'),
    I('sentence_transformation', 'Schreib um: This is their table. → This table is … // Yeniden yazın: This is their table. → This table is … // Prepišite: This is their table. → This table is …', ['This table is theirs.']),
  ],
  rel: ['en-g-possessive-adjectives', 'en-g-possessive-s', 'en-g-object-pronouns', 'en-g-personal-pronouns'],
};
