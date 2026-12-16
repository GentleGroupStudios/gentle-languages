const { C, Z, O } = require('../h');
module.exports = {
  id: 'bs-g-pronoun-clitics', cat: 'pronouns',
  t: 'Short pronouns: me, te, ga / mi, ti, mu // Kurze Pronomen: me, te, ga / mi, ti, mu // Kısa zamirler: me, te, ga / mi, ti, mu',
  e: [
    'Personal pronouns have **long (stressed)** and **short (clitic)** forms in the accusative, genitive and dative.\n\n| | accusative / genitive | | dative | |\n|---|---|---|---|---|\n| | clitic | stressed | clitic | stressed |\n| ja | me | mene | mi | meni |\n| ti | te | tebe | ti | tebi |\n| on, ono | ga | njega | mu | njemu |\n| ona | je (ju) | nju (gen. nje) | joj | njoj |\n| mi | nas | nas | nam | nama |\n| vi | vas | vas | vam | vama |\n| oni | ih | njih | im | njima |\n\n**Clitics** are the normal, unstressed choice. They stand in **second position**: *Vidim te. Sutra te zovem. Boli me glava.*\n\n**Stressed forms** are used:\n- for emphasis or contrast: *Mene boli glava, a ne tebe.*\n- after prepositions: *za mene, kod njega, sa mnom* (instrumental), *o njoj*\n- alone: *Koga zoveš? — Tebe.*\n\n**Order in a cluster**: li – verb clitic – **dative – accusative** – se – je: *Daj mi ga! Da li si mu ga dao?*\n\n**Typical constructions**: *Boli me …* (… hurts me), *Sviđa mi se …*, *Hladno mi je*, *Zovem se …*',
    'Personalpronomen haben **lange (betonte)** und **kurze (klitische)** Formen.\n\n| | Akkusativ / Genitiv | | Dativ | |\n|---|---|---|---|---|\n| | Klitikon | betont | Klitikon | betont |\n| ja | me | mene | mi | meni |\n| ti | te | tebe | ti | tebi |\n| on, ono | ga | njega | mu | njemu |\n| ona | je (ju) | nju | joj | njoj |\n| mi | nas | nas | nam | nama |\n| vi | vas | vas | vam | vama |\n| oni | ih | njih | im | njima |\n\nKlitika sind die normale Wahl, an **zweiter Stelle**: *Vidim te. Sutra te zovem.* – anders als im Deutschen, wo das Pronomen frei steht.\n\nBetonte Formen: zur Betonung (*Mene boli glava, a ne tebe*), nach Präpositionen (*za mene, kod njega*), allein (*Tebe.*).\n\nReihenfolge: li – Verbklitikon – **Dativ – Akkusativ** – se – je: *Daj mi ga!* (Gib es mir!)',
    'Şahıs zamirlerinin belirtme, tamlayan ve yönelme hâllerinde **uzun (vurgulu)** ve **kısa (klitik)** biçimleri vardır.\n\n| | belirtme / tamlayan | | yönelme | |\n|---|---|---|---|---|\n| | klitik | vurgulu | klitik | vurgulu |\n| ja | me | mene | mi | meni |\n| ti | te | tebe | ti | tebi |\n| on, ono | ga | njega | mu | njemu |\n| ona | je (ju) | nju | joj | njoj |\n| mi | nas | nas | nam | nama |\n| vi | vas | vas | vam | vama |\n| oni | ih | njih | im | njima |\n\nKlitikler normal seçimdir ve **ikinci sırada** durur: *Vidim te.* (Seni görüyorum.) *Sutra te zovem.* (Yarın seni ararım.)\n\nVurgulu biçimler: vurgu için (*Mene boli glava, a ne tebe* – Benim başım ağrıyor, seninki değil), edatlardan sonra (*za mene* – benim için), tek başına (*Tebe.* – Seni.).\n\nSıra: li – fiil klitiği – **yönelme – belirtme** – se – je: *Daj mi ga!* (Onu bana ver!)',
  ],
  rules: [
    ['Clitic in second position // Klitikon an zweiter Stelle // Klitik ikinci sırada', 'Vidim te. / Ja te vidim. // … // …', [['Sutra ga zovem.', 'I’ll call him tomorrow. // Ich rufe ihn morgen an. // Yarın onu ararım.']]],
    ['Stressed after prepositions // Betont nach Präpositionen // Edatlardan sonra vurgulu', 'za mene, kod tebe, sa njim. // … // …', [['Ovo je za tebe.', 'This is for you. // Das ist für dich. // Bu senin için.']]],
  ],
  mist: [
    ['Te vidim.', 'Vidim te.', 'Clitic not first. // Klitikon nicht am Anfang. // Klitik başta olmaz.'],
    ['za me', 'za mene', 'After prepositions use the stressed form. // Nach Präpositionen betonte Form. // Edattan sonra vurgulu biçim.'],
    ['Daj ga mi!', 'Daj mi ga!', 'Dative before accusative. // Dativ vor Akkusativ. // Yönelme belirtmeden önce.'],
  ],
  x: [
    O('word_ordering', 'Order: “Give it to me!” // Ordne: „Gib es mir!“ // Sıralayın: “Onu bana ver!”', 'Daj mi ga!'),
    Z('fill_blank', 'Poznaješ li Amru? — Poznajem ___. Ovo je poklon za ___ (ona).', ['je :: je,ga,joj', 'nju :: nju,je,joj'], 'Do you know Amra? — I know her. This is a present for her. // Kennst du Amra? — Ich kenne sie. Das ist ein Geschenk für sie. // Amra’yı tanıyor musun? — Tanıyorum. Bu onun için bir hediye.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Mene zovu Haris.', 'Me zovu Haris.', 'Zovu me Haris je.'], 0, { x: 'Clitic me cannot be first; stressed mene can. // me nicht am Anfang, mene schon. // me başta olamaz, mene olabilir.' }),
  ],
  rel: ['bs-g-clitic-word-order', 'bs-g-dative', 'bs-g-accusative'],
};
