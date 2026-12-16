const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-dative', cat: 'cases',
  t: 'The dative: bratu, sestri, mi, ti // Der Dativ: bratu, sestri, mi, ti // Yönelme hâli: bratu, sestri, mi, ti',
  e: [
    'The **dative** answers **kome?** (to whom? for whom?).\n\n| | nominative | dative sg. |\n|---|---|---|\n| masculine / neuter | brat, prijatelj, dijete | brat**u**, prijatelj**u**, djetet**u** |\n| feminine -a | sestra, majka, Amra | sestr**i**, majc**i**, Amr**i** |\n| masculine in -a | komšija, amidža | komšij**i**, amidž**i** |\n\nBefore -i: k → c, g → z, h → s (*majka → majci, knjiga → knjizi*).\n\n**Pronouns** (clitic / stressed): mi / meni, ti / tebi, mu / njemu, joj / njoj, nam / nama, vam / vama, im / njima.\n\n**Uses**\n1. **Indirect object**: *Dajem bratu knjigu. Šaljem majci poruku. Reci Amri …*\n2. **Verbs with the dative**: *pomagati* (help), *sviđati se* (please), *odgovarati* (suit), *vjerovati* (believe), *telefonirati*.\n3. **Feelings / states**: *Hladno mi je. Dosadno joj je. Žao mi je. Drago mi je.*\n4. **Age in questions**: *Koliko ti je godina?* (= Koliko imaš godina?)\n5. **Possession with body parts / family** (colloquial): *Sestra mi je ljekarka.* (My sister is a doctor.)\n6. **Prepositions k(a)** (towards) and **prema** (towards, according to).',
    'Der **Dativ** antwortet auf **kome?** (wem?).\n\n| | Nominativ | Dativ Sg. |\n|---|---|---|\n| m / n | brat, prijatelj, dijete | brat**u**, prijatelj**u**, djetet**u** |\n| f -a | sestra, majka, Amra | sestr**i**, majc**i**, Amr**i** |\n| m auf -a | komšija | komšij**i** |\n\nVor -i: k → c, g → z, h → s.\n\n**Pronomen**: mi / meni, ti / tebi, mu / njemu, joj / njoj, nam / nama, vam / vama, im / njima.\n\n**Gebrauch** – sehr ähnlich wie im Deutschen:\n1. Indirektes Objekt: *Dajem bratu knjigu.* (Ich gebe meinem Bruder ein Buch.)\n2. Verben: *pomagati* (helfen + Dativ, wie im Deutschen!), *sviđati se* (gefallen), *odgovarati* (passen).\n3. Befinden: *Hladno mi je* (mir ist kalt), *Žao mi je* (es tut mir leid).\n4. *Koliko ti je godina?*\n5. Umgangssprachlich Besitz: *Sestra mi je ljekarka.*',
    '**Yönelme hâli** (dativ) **kome?** (kime? kimin için?) sorusunu yanıtlar – Türkçedeki *-e / -a* ekine benzer.\n\n| | yalın | tekil yönelme |\n|---|---|---|\n| eril / nötr | brat, prijatelj, dijete | brat**u**, prijatelj**u**, djetet**u** |\n| dişil -a | sestra, majka, Amra | sestr**i**, majc**i**, Amr**i** |\n| -a ile biten eril | komšija | komšij**i** |\n\n-i’den önce: k → c, g → z, h → s.\n\n**Zamirler**: mi / meni (bana), ti / tebi (sana), mu / njemu (ona – erkek), joj / njoj (ona – kadın), nam / nama (bize), vam / vama (size), im / njima (onlara).\n\n**Kullanım**\n1. Dolaylı nesne: *Dajem bratu knjigu.* (Kardeşime kitap veriyorum.)\n2. Fiiller: *pomagati* (yardım etmek – Türkçedeki gibi *-e* ile!), *sviđati se* (hoşa gitmek), *odgovarati* (uymak).\n3. His: *Hladno mi je* (üşüyorum), *Žao mi je* (üzgünüm).\n4. *Koliko ti je godina?* (Kaç yaşındasın?)\n5. Günlük dilde sahiplik: *Sestra mi je ljekarka.* (Kız kardeşim doktor.)',
  ],
  rules: [
    ['Masculine/neuter -u // Maskulin/neutral -u // Eril/nötr -u', 'bratu, prijatelju. // bratu. // bratu.', [['Pišem prijatelju pismo.', 'I’m writing a letter to a friend. // Ich schreibe einem Freund einen Brief. // Bir arkadaşa mektup yazıyorum.']]],
    ['Feminine -i // Feminin -i // Dişil -i', 'sestri, majci. // sestri. // sestri.', [['Pomažem nani.', 'I’m helping grandma. // Ich helfe Oma. // Nineme yardım ediyorum.']]],
  ],
  mist: [
    ['Dajem brat knjigu.', 'Dajem bratu knjigu.', 'Indirect object → dative. // Indirektes Objekt → Dativ. // Dolaylı nesne → yönelme.'],
    ['Pomažem majku.', 'Pomažem majci.', 'pomagati + dative. // pomagati + Dativ. // pomagati + yönelme.'],
    ['majki', 'majci', 'k → c before -i. // k → c vor -i. // -i’den önce k → c.'],
  ],
  x: [
    C('case_selection', 'Kupujem poklon ___. (Lejla) // Kupujem poklon ___. (Lejla) // Kupujem poklon ___. (Lejla)', ['Lejli', 'Lejlu', 'Lejle'], 0),
    Z('fill_blank', 'Daj ___ (ja) vodu, molim te. Reci ___ (on) da dođe.', ['mi :: mi,me,ja', 'mu :: mu,ga,on'], 'Give me water, please. Tell him to come. // Gib mir bitte Wasser. Sag ihm, er soll kommen. // Bana su ver lütfen. Ona gelmesini söyle.'),
    I('translate_sentence', 'Translate: “I’m helping my brother.” // Übersetze: „Ich helfe meinem Bruder.“ // Çevirin: “Kardeşime yardım ediyorum.”', 'Pomažem bratu.|Ja pomažem bratu.|Pomažem bratu'),
  ],
  rel: ['bs-g-pronoun-clitics', 'bs-g-voljeti-svidjeti', 'bs-g-impersonal-sentences'],
};
