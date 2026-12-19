// A2 grammar topics for chapters 4–8
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-perfekat-word-order', level: 'A2', cat: 'word-order',
    t: 'Clitic order in past-tense sentences // Klitikreihenfolge im Perfekt // Geçmiş zaman cümlelerinde klitik sırası',
    e: [
      'Short unstressed words (**clitics**) form a cluster that stands in **second position** – after the first word or the first phrase. Inside the cluster the order is fixed:\n\n| 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|\n| **li** | auxiliary *sam, si, smo, ste, su, bih …* | **dative** *mi, ti, mu, joj, nam, vam, im* | **accusative/genitive** *me, te, ga, je (ju), nas, vas, ih* | **se** | **je** (3rd sg. auxiliary) |\n\n- *Dao **sam mu ga**.* – I gave it to him.\n- *Dala **mu ga je**.* – She gave it to him. (*je* goes last!)\n- *Jesi **li mu** rekao?* – Did you tell him?\n- *Vratio **se**.* – He came back. (*je* drops next to *se*.)\n\nThe first position can be a word (*Jučer*), a phrase (*Prošle subote*), a subject (*Amra*) or a conjunction (*kad, da, jer, ako*): *Kad **sam mu** rekao …*\n\nIf *je* (her) meets *je* (is), use *ju* for “her/it”: *Dao **ju je** sestri.*',
      'Klitika bilden eine Gruppe an **zweiter Stelle**. Feste Reihenfolge: **li** → Hilfsverb (*sam, si, smo, ste, su, bih*) → **Dativ** (*mi, ti, mu, joj …*) → **Akkusativ** (*me, te, ga, je …*) → **se** → **je**.\n\n- *Dao sam mu ga.* – Ich habe es ihm gegeben.\n- *Dala mu ga je.* – Sie hat es ihm gegeben (*je* zuletzt!).\n- *Vratio se.* – Er ist zurückgekommen (*je* fällt weg).\n\nDie erste Stelle kann auch eine Konjunktion sein: *Kad sam mu rekao …*. Bei *je + je* sagt man *ju je*.',
      'Klitikler **ikinci sırada** bir grup oluşturur. Sabit sıra: **li** → yardımcı fiil (*sam, si, smo, ste, su, bih*) → **yönelme** (*mi, ti, mu, joj …*) → **belirtme** (*me, te, ga, je …*) → **se** → **je**.\n\n- *Dao sam mu ga.* – Onu ona verdim.\n- *Dala mu ga je.* – (O kadın) onu ona verdi (*je* en sonda!).\n- *Vratio se.* – Geri döndü (*je* düşer).\n\nİlk sırada bağlaç da olabilir: *Kad sam mu rekao …*. *je + je* yerine *ju je* denir.',
    ],
    rules: [
      ['je goes last // je steht am Ende // je en sona gelir', 'Dala mu ga je. / Rekla mi je. // Dala mu ga je. / Rekla mi je. // Dala mu ga je. / Rekla mi je.', [['Poslao nam ih je jučer.', 'He sent them to us yesterday. // Er hat sie uns gestern geschickt. // Onları dün bize gönderdi.']]],
      ['After conjunctions // Nach Konjunktionen // Bağlaçlardan sonra', 'Kad, da, jer, ako count as the first word. // Kad, da, jer, ako zählen als erstes Wort. // Kad, da, jer, ako ilk sözcük sayılır.', [['Rekla je da mu se javila.', 'She said she had called him. // Sie sagte, dass sie sich bei ihm gemeldet hat. // Ona haber verdiğini söyledi.']]],
    ],
    mist: [
      ['Dao ga mu je.', 'Dao mu ga je.', 'Dative before accusative. // Dativ vor Akkusativ. // Yönelme belirtmeden önce.'],
      ['Dala je mu ga.', 'Dala mu ga je.', 'je goes to the end of the cluster. // je ans Ende. // je sona.'],
    ],
    x: [
      O('word_ordering', 'Put in order: “She told it to me.” // Ordne: „Sie hat es mir gesagt.“ // Sıralayın: “Onu bana söyledi.”', 'Rekla mi je to.', { alts: [['To', 'mi', 'je', 'rekla.']] }),
      C('correct_sentence_selection', WHICH, ['Jesi li mu ga dao?', 'Jesi li ga mu dao?', 'Li si mu ga dao?'], 0),
      I('sentence_transformation', 'Replace “Emiru” and “ključ” with pronouns: “Amra je dala Emiru ključ.” // Ersetze durch Pronomen. // Zamirlerle değiştirin.', 'Amra mu ga je dala.|Dala mu ga je.'),
    ],
    rel: ['bs-g-clitic-word-order', 'bs-g-perfekat-review', 'bs-g-pronoun-clitics-full', 'bs-g-dative-accusative-order'],
  },
  {
    id: 'bs-g-time-conjunctions', level: 'A2', cat: 'conjunctions',
    t: 'Time clauses: kad, dok, prije nego što, nakon što, čim // Temporalsätze: kad, dok, prije nego što, nakon što, čim // Zaman cümleleri: kad, dok, prije nego što, nakon što, čim',
    e: [
      '| conjunction | meaning | typical aspect |\n|---|---|---|\n| **kad(a)** | when, whenever | both |\n| **dok** | while | imperfective |\n| **dok ne** | until | perfective |\n| **prije nego što** | before | both |\n| **nakon što / pošto / poslije nego što** | after | perfective |\n| **čim** | as soon as | perfective |\n| **otkako / otkad** | since | both |\n\n- *Kad sam bio mali, živio sam u Tuzli.*\n- *Dok je kuhala, slušala je radio.*\n- *Čekaj dok ne dođem!* (until I come – note the **ne**, no negative meaning)\n- *Čim stignem, javit ću ti se.* – for the future, Bosnian uses the **perfective present** after *kad, čim, dok ne, nakon što*: *Kad završim, zovem te.*\n\nAfter the conjunction, clitics come immediately: *Kad **sam** stigao …*. Word order otherwise stays the same.',
      '| Konjunktion | Bedeutung | Aspekt |\n|---|---|---|\n| **kad** | als, wenn | beide |\n| **dok** | während | imperfektiv |\n| **dok ne** | bis | perfektiv |\n| **prije nego što** | bevor | beide |\n| **nakon što** | nachdem | perfektiv |\n| **čim** | sobald | perfektiv |\n\n*Čekaj dok ne dođem!* – das *ne* ist nicht verneinend. Für die Zukunft nach *kad, čim*: perfektives Präsens: *Kad završim, zovem te.* Klitika direkt nach der Konjunktion. Anders als im Deutschen bleibt das Verb nicht am Ende.',
      '| bağlaç | anlam | görünüş |\n|---|---|---|\n| **kad** | -dığında | ikisi de |\n| **dok** | -ken | bitmemiş |\n| **dok ne** | -e kadar | bitmiş |\n| **prije nego što** | -meden önce | ikisi de |\n| **nakon što** | -dikten sonra | bitmiş |\n| **čim** | -ir -mez | bitmiş |\n\n*Čekaj dok ne dođem!* – buradaki *ne* olumsuz değildir. Gelecek için *kad, čim*’den sonra bitmiş fiilin şimdiki zamanı: *Kad završim, zovem te.* Türkçede yan cümle fiili sonda ek alır; Boşnakçada bağlaç başta, fiil normal yerindedir.',
    ],
    rules: [
      ['dok + imperfective // dok + Imperfektiv // dok + bitmemiş', 'Two parallel processes. // Zwei parallele Vorgänge. // İki paralel süreç.', [['Dok sam spavao, padala je kiša.', 'While I was sleeping, it rained. // Während ich schlief, regnete es. // Ben uyurken yağmur yağdı.']]],
      ['čim / nakon što + perfective // čim / nakon što + Perfektiv // čim / nakon što + bitmiş', 'A completed first action. // Abgeschlossene erste Handlung. // Tamamlanmış ilk eylem.', [['Nakon što je pojeo, otišao je.', 'After he had eaten, he left. // Nachdem er gegessen hatte, ging er. // Yemeğini yedikten sonra gitti.']]],
    ],
    mist: [
      ['Kad stigao sam, …', 'Kad sam stigao, …', 'Clitic right after kad. // Klitikon direkt nach kad. // Klitik kad’dan hemen sonra.'],
      ['Dok sam pročitao, …', 'Dok sam čitao, …', 'dok (while) needs an imperfective verb. // dok (während) braucht Imperfektiv. // dok (-ken) bitmemiş fiil ister.'],
    ],
    x: [
      Z('fill_blank', '___ sam stigla kući, nazvala sam mamu.', ['Čim|Kad|Nakon što :: Čim,Dok,Prije nego što'], 'As soon as I got home, I called mum. // Sobald ich zu Hause war, rief ich Mama an. // Eve varır varmaz annemi aradım.'),
      C('tense_selection', 'Dok je Emir ___ , djeca su se igrala. // Dok je Emir ___ , djeca su se igrala. // Dok je Emir ___ , djeca su se igrala.', ['radio', 'uradio'], 0, { i: 'Imperfective or perfective? // Imperfektiv oder Perfektiv? // Bitmemiş mi bitmiş mi?' }),
      I('translate_sentence', 'Translate: “Wait until I come!” // Übersetze: „Warte, bis ich komme!“ // Çevirin: “Ben gelene kadar bekle!”', 'Čekaj dok ne dođem!|Sačekaj dok ne dođem!'),
    ],
    rel: ['bs-g-aspect-pairs', 'bs-g-conjunctions-jer-ali', 'bs-g-aspect-future'],
  },
  {
    id: 'bs-g-conditional-polite', level: 'A2', cat: 'verbs',
    t: 'The conditional for polite requests: htio bih // Der Konditional für höfliche Bitten: htio bih // Kibar ricalarda şart kipi: htio bih',
    e: [
      'The **conditional (kondicional I)** = clitic form of *biti* in the conditional + **l-participle**.\n\n| | bi- | example (htjeti) |\n|---|---|---|\n| ja | **bih** | htio / htjela bih |\n| ti | **bi** | htio / htjela bi |\n| on/ona/ono | **bi** | htio / htjela / htjelo bi |\n| mi | **bismo** | htjeli / htjele bismo |\n| vi | **biste** | htjeli / htjele biste |\n| oni/one | **bi** | htjeli / htjele bi |\n\nAt A2 its main use is **politeness**:\n- *Htio / Htjela bih kahvu.* – I would like a coffee.\n- *Molio / Molila bih račun.* – I would like the bill, please.\n- *Biste li mogli …?* / *Da li biste mogli …?* – Could you …?\n- *Mogao / Mogla bih …* – I could …\n- *Trebao / Trebala bih …* – I should …\n\n*bih, biste …* are clitics → second position: *Ja **bih** htio …* / *Htio **bih** …*. In colloquial speech *bi* is often used for all persons (*ja bi*), but standard Bosnian keeps *bih, bismo, biste*.',
      '**Konditional I** = Konditionalform von *biti* (*bih, bi, bi, bismo, biste, bi*) + **l-Partizip**: *Htio/Htjela bih kahvu* – ich hätte gern einen Kaffee. *Biste li mogli …?* – Könnten Sie …? *Trebao bih …* – Ich sollte …\n\n*bih* ist ein Klitikon (zweite Stelle). Umgangssprachlich hört man *ja bi*; standardsprachlich *bih*. Das Partizip richtet sich nach dem Geschlecht: Frauen sagen *htjela bih*.',
      '**Şart kipi I** = *biti*’nin şart biçimi (*bih, bi, bi, bismo, biste, bi*) + **l-ortacı**: *Htio/Htjela bih kahvu* – bir kahve isterdim. *Biste li mogli …?* – … -abilir misiniz? *Trebao bih …* – … -meliyim.\n\n*bih* klitiktir (ikinci sıra). Ortaç cinsiyete uyar: kadın *htjela bih*, erkek *htio bih* der. Türkçedeki *-ir miydiniz / isterdim* kibarlığına benzer.',
    ],
    rules: [
      ['Speaker’s gender // Geschlecht des Sprechers // Konuşanın cinsiyeti', 'Htio bih (m) / Htjela bih (f). // Htio bih (m) / Htjela bih (f). // Htio bih (e) / Htjela bih (k).', [['Htjela bih rezervisati sobu.', 'I would like to book a room. // Ich möchte ein Zimmer reservieren. // Bir oda ayırtmak isterdim.']]],
      ['Polite questions // Höfliche Fragen // Kibar sorular', 'Biste li mogli …? Da li biste mogli …? // Biste li mogli …? // Biste li mogli …?', [['Biste li mi mogli pomoći?', 'Could you help me? // Könnten Sie mir helfen? // Bana yardım edebilir misiniz?']]],
    ],
    mist: [
      ['Ja bi htio kahvu.', 'Ja bih htio kahvu.', 'Standard 1st person: bih. // Standard: bih. // Standart 1. tekil: bih.'],
      ['Bih htjela vodu.', 'Htjela bih vodu.', 'bih cannot stand first. // bih nicht am Anfang. // bih başta olamaz.'],
    ],
    x: [
      Z('verb_conjugation', 'Mi ___ htjeli platiti. ___ li mi mogli dati jelovnik?', ['bismo', 'Biste'], 'We would like to pay. Could you give me the menu? // Wir würden gern zahlen. Könnten Sie mir die Speisekarte geben? // Ödemek isteriz. Bana menüyü verebilir misiniz?'),
      C('correct_sentence_selection', 'A woman asks politely for water: // Eine Frau bittet höflich um Wasser: // Bir kadın kibarca su istiyor:', ['Molila bih čašu vode.', 'Molio bih čašu vode.', 'Bih molila čašu vode.'], 0),
      I('sentence_transformation', 'Make it polite: “Možete li mi pomoći?” // Mach es höflicher. // Daha kibar yapın.', 'Biste li mi mogli pomoći?|Da li biste mi mogli pomoći?'),
    ],
    rel: ['bs-g-modal-verbs', 'bs-g-conditional-wishes', 'bs-g-conditional-clauses-ako'],
  },
  {
    id: 'bs-g-genitive-partitive', level: 'A2', cat: 'cases',
    t: 'Some bread: the partitive genitive // Etwas Brot: der partitive Genitiv // Biraz ekmek: kısmi tamlayan',
    e: [
      'The genitive expresses **an unspecified part or amount** of something – English “some”, German “etwas”, Turkish “biraz”.\n\n| accusative (the whole / specific) | genitive (some) |\n|---|---|\n| *Daj mi **vodu**.* – Give me the water. | *Daj mi **vode**.* – Give me some water. |\n| *Kupio sam **hljeb**.* – I bought the bread. | *Ima li **hljeba**?* – Is there any bread? |\n\n**Always genitive after quantity words**: *malo, puno, mnogo, dovoljno, previše, nešto, koliko* and measures: *čaša vode, šoljica kahve, kilo jabuka, komad pite, kriška hljeba, litar mlijeka, tegla meda*.\n\n**After negated existence** (*nema*): *Nema mlijeka.* – There’s no milk.\n\nThe partitive is typical for mass nouns (food, liquids, materials).',
      'Der Genitiv drückt eine **unbestimmte Menge** aus („etwas“): *Daj mi vode* (etwas Wasser) vs. *Daj mi vodu* (das Wasser). Immer Genitiv nach Mengenwörtern (*malo, puno, dovoljno, čaša, kilo, komad*) und nach *nema*: *Nema mlijeka.*',
      'Tamlayan hâli **belirsiz bir miktarı** (“biraz”) anlatır: *Daj mi vode* (biraz su) – *Daj mi vodu* (suyu). Miktar sözcüklerinden (*malo, puno, dovoljno, čaša, kilo, komad*) ve *nema*’dan sonra her zaman tamlayan: *Nema mlijeka.*',
    ],
    rules: [
      ['Quantities // Mengen // Miktarlar', 'čaša vode, komad pite, malo šećera. // čaša vode, komad pite, malo šećera. // čaša vode, komad pite, malo šećera.', [['Stavi malo soli i puno bibera.', 'Add a little salt and lots of pepper. // Gib etwas Salz und viel Pfeffer dazu. // Biraz tuz ve bolca karabiber koy.']]],
      ['nema + genitive // nema + Genitiv // nema + tamlayan', 'Nema hljeba. Nema vremena. // Nema hljeba. Nema vremena. // Nema hljeba. Nema vremena.', [['Danas nema svježe ribe.', 'There’s no fresh fish today. // Heute gibt es keinen frischen Fisch. // Bugün taze balık yok.']]],
    ],
    mist: [
      ['čaša voda', 'čaša vode', 'Measure + genitive. // Maß + Genitiv. // Ölçü + tamlayan.'],
      ['Nema mlijeko.', 'Nema mlijeka.', 'nema + genitive. // nema + Genitiv. // nema + tamlayan.'],
    ],
    x: [
      C('case_selection', 'Imaš li malo ___ ? (vrijeme) // Imaš li malo ___ ? (vrijeme) // Imaš li malo ___ ? (vrijeme)', ['vremena', 'vrijeme', 'vremenom'], 0, { i: CASE }),
      K('word_categorization', [['some (genitive) // etwas (Genitiv) // biraz (tamlayan)', ['Daj mi vode.', 'Kupi sira.']], ['the whole (accusative) // das Ganze (Akkusativ) // tamamı (belirtme)', ['Popij vodu.', 'Pojeo sam sir.']]]),
    ],
    rel: ['bs-g-genitive', 'bs-g-genitive-plural', 'bs-g-numbers-genitive'],
  },
  {
    id: 'bs-g-genitive-plural', level: 'A2', cat: 'cases',
    t: 'Genitive plural // Genitiv Plural // Çoğul tamlayan hâli',
    e: [
      'The genitive plural is needed after **5 and more**, after *puno, mnogo, malo, nekoliko, koliko, većina*, and with *od / iz / bez …* + plural.\n\n| | nom. pl. | gen. pl. | example |\n|---|---|---|---|\n| masc. | gradovi, stanovi | grad**ova**, stan**ova** | pet gradova |\n| masc. (long) | studenti | student**a** | deset studenata (inserted a) |\n| fem. -a | jabuke, sestre | jabuk**a**, sest**a**r**a** | puno jabuka |\n| fem. consonant | stvari | stvar**i** | mnogo stvari |\n| neuter | sela, jaja | sel**a**, jaj**a** | deset jaja |\n\n**Inserted a**: when the stem ends in two consonants, -a- is often inserted: *sestra → sestara, pjesma → pjesama, student → studenata, prozor → prozora* (no cluster).\n\n**Some fem. nouns** take *-i*: *majki, olovki* (also *olovaka*), *limenki*.\n\n**Irregular**: *ljudi* (people), *djece* (children), *mjeseci* (months), *sati* (hours, after numbers), *prsti*.\n\nNumbers 2–4 take the **genitive singular** (dva grada, tri jabuke) – see *bs-g-numbers-genitive*.',
      'Der Genitiv Plural steht nach **5+**, *puno, mnogo, malo, nekoliko, koliko*. Endungen: Mask. -a (oft -ova/-eva: gradova), Fem. -a (jabuka; mit eingeschobenem a: sestara, pjesama), Fem. auf Konsonant -i (stvari), Neutr. -a (sela). Unregelmäßig: ljudi, djece, mjeseci, sati. Nach 2–4: Genitiv Singular.',
      'Çoğul tamlayan **5 ve üstü**, *puno, mnogo, malo, nekoliko, koliko*’den sonra gelir. Ekler: eril -a (çoğu zaman -ova/-eva: gradova), dişil -a (jabuka; araya a girer: sestara, pjesama), ünsüzle biten dişil -i (stvari), nötr -a (sela). Düzensiz: ljudi, djece, mjeseci, sati. 2–4’ten sonra tekil tamlayan.',
    ],
    rules: [
      ['Inserted a // Eingeschobenes a // Araya giren a', 'sestra → sestara, pjesma → pjesama. // sestra → sestara, pjesma → pjesama. // sestra → sestara, pjesma → pjesama.', [['Znam puno bosanskih pjesama.', 'I know a lot of Bosnian songs. // Ich kenne viele bosnische Lieder. // Çok sayıda Boşnak şarkısı biliyorum.']]],
      ['5+ and quantity words // 5+ und Mengenwörter // 5+ ve miktar sözcükleri', 'pet stanova, mnogo ljudi, nekoliko dana. // pet stanova, mnogo ljudi, nekoliko dana. // pet stanova, mnogo ljudi, nekoliko dana.', [['U grupi je dvanaest studenata.', 'There are twelve students in the group. // In der Gruppe sind zwölf Studenten. // Grupta on iki öğrenci var.']]],
    ],
    mist: [
      ['pet jabuke', 'pet jabuka', '5+ → genitive plural. // 5+ → Gen. Pl. // 5+ → çoğul tamlayan.'],
      ['puno sestra', 'puno sestara', 'Inserted a. // Eingeschobenes a. // Araya a girer.'],
    ],
    x: [
      C('case_selection', 'U parku je bilo mnogo ___ . (dijete) // U parku je bilo mnogo ___ . (dijete) // U parku je bilo mnogo ___ . (dijete)', ['djece', 'djeca', 'djetetu'], 0, { i: CASE }),
      Z('affix_exercise', 'Imam pet sest___ i šest bra___ .', ['ara', 'će'], 'I have five sisters and six brothers. // Ich habe fünf Schwestern und sechs Brüder. // Beş kız kardeşim ve altı erkek kardeşim var.', { x: 'sestra → sestara; brat → braće (collective). // sestara; braće (Kollektiv). // sestara; braće (topluluk adı).' }),
    ],
    rel: ['bs-g-numbers-genitive', 'bs-g-genitive', 'bs-g-genitive-partitive'],
  },
  {
    id: 'bs-g-demonstratives-cases', level: 'A2', cat: 'pronouns',
    t: 'ovaj, taj, onaj in all cases // ovaj, taj, onaj in allen Fällen // ovaj, taj, onaj bütün hâllerde',
    e: [
      'Bosnian has three demonstratives: **ovaj** (this, near me), **taj** (that, near you / just mentioned), **onaj** (that, over there). They decline like adjectives.\n\n| | masc. | fem. | neut. |\n|---|---|---|---|\n| N | ovaj | ova | ovo |\n| G | ovog(a) | ove | ovog(a) |\n| D/L | ovom(e) | ovoj | ovom(e) |\n| A | ovaj / ovog (animate) | ovu | ovo |\n| I | ovim | ovom | ovim |\n\n| plural | masc. | fem. | neut. |\n|---|---|---|---|\n| N | ovi | ove | ova |\n| G | ovih | ovih | ovih |\n| D/I/L | ovim | ovim | ovim |\n| A | ove | ove | ova |\n\n**taj**: tog, tom, tu, toj, tim, tih. **onaj**: onog, onom, onu, onoj, onim, onih.\n\nAlso: *ovakav / takav / onakav* (this kind of …) decline the same way: *u ovakvom gradu*.\n\n*to* is used for “that/it” referring to a whole idea: *To je dobro. Ne znam to.*',
      'Drei Demonstrativa: **ovaj** (dieser, bei mir), **taj** (der da, bei dir), **onaj** (jener dort). Deklination wie Adjektive: ovaj – ovog – ovom – ovim; ova – ove – ovoj – ovu; Plural ovi – ovih – ovim. taj: tog, tom, tu, toj; onaj: onog, onom, onu, onoj. *ovakav/takav/onakav* = so ein.',
      'Üç işaret sözcüğü: **ovaj** (bu, bana yakın), **taj** (şu, sana yakın), **onaj** (o, uzakta) – Türkçedeki *bu/şu/o* sistemine çok benzer! Sıfat gibi çekilir: ovaj – ovog – ovom – ovim; ova – ove – ovoj – ovu; çoğul ovi – ovih – ovim. *ovakav/takav/onakav* = böyle/öyle/öyle bir.',
    ],
    rules: [
      ['Three distances // Drei Entfernungen // Üç mesafe', 'ovaj – taj – onaj. // ovaj – taj – onaj. // ovaj (bu) – taj (şu) – onaj (o).', [['Ova knjiga je moja, ta je tvoja, a ona tamo je Emirova.', 'This book is mine, that one is yours, and the one over there is Emir’s. // Dieses Buch ist meins, das da ist deins, und das dort ist Emirs. // Bu kitap benim, şu senin, oradaki de Emir’in.']]],
      ['Like adjectives // Wie Adjektive // Sıfat gibi', 'u ovom gradu, s onim čovjekom, od te žene. // u ovom gradu, s onim čovjekom, od te žene. // u ovom gradu, s onim čovjekom, od te žene.', [['Šta misliš o tom filmu?', 'What do you think about that film? // Was hältst du von dem Film? // O film hakkında ne düşünüyorsun?']]],
    ],
    mist: [
      ['u ovaj gradu', 'u ovom gradu', 'Locative: ovom. // Lokativ: ovom. // Bulunma: ovom.'],
      ['Vidim onaj čovjek.', 'Vidim onog čovjeka.', 'Animate accusative = genitive. // Belebt: Akk. = Gen. // Canlı belirtme = tamlayan.'],
    ],
    x: [
      C('case_selection', 'Ko je ta žena s ___ psom? (onaj) // Ko je ta žena s ___ psom? (onaj) // Ko je ta žena s ___ psom? (onaj)', ['onim', 'onom', 'onaj'], 0, { i: CASE }),
      Z('fill_blank', 'Ne sviđa mi se ___ (ova) boja, više volim ___ (onaj) crveni kaput.', ['ova', 'onaj'], 'I don’t like this colour, I prefer that red coat. // Diese Farbe gefällt mir nicht, ich mag lieber den roten Mantel dort. // Bu rengi sevmedim, o kırmızı paltoyu tercih ederim.'),
    ],
    rel: ['bs-g-demonstratives', 'bs-g-adjective-declension'],
  },
  {
    id: 'bs-g-adjective-declension', level: 'A2', cat: 'adjectives',
    t: 'Adjective declension // Adjektivdeklination // Sıfat çekimi',
    e: [
      'Adjectives agree with their noun in **gender, number and case**.\n\n**Singular**\n\n| | masc. | neut. | fem. |\n|---|---|---|---|\n| N | nov(i) | novo | nova |\n| G | novog(a) | novog(a) | nove |\n| D/L | novom(e) | novom(e) | novoj |\n| A | nov(i) / novog (anim.) | novo | novu |\n| I | novim | novim | novom |\n\n**Plural** (all genders): N novi / nove / nova · G **novih** · D/I/L **novim(a)** · A nove / nove / nova.\n\n**Soft consonants** (č, ć, dž, đ, j, lj, nj, š, ž, c): *-og/-om* → *-eg/-em*: *vrućeg čaja, u svježem hljebu*.\n\n**Possessives** *moj, tvoj, naš, vaš, svoj* follow the same pattern: *mog(a)/mojeg, mom(e)/mojem, mojim; moje, mojoj, moju*.\n\nThe optional final vowels (*novoga, novome, novima*) are more formal or poetic.',
      'Adjektive richten sich nach **Genus, Numerus und Kasus** des Nomens.\n\nSingular: Mask./Neutr. nov – novog – novom – novim; Fem. nova – nove – novoj – novu – novom. Plural: novi/nove/nova – novih – novim – nove. Nach weichen Konsonanten -eg/-em (vrućeg). Possessiva genauso: mog, mom, mojim, moju.',
      'Sıfatlar isimle **cinsiyet, sayı ve hâl** bakımından uyuşur (Türkçede sıfatlar çekilmez!).\n\nTekil: eril/nötr nov – novog – novom – novim; dişil nova – nove – novoj – novu – novom. Çoğul: novi/nove/nova – novih – novim – nove. Yumuşak ünsüzden sonra -eg/-em (vrućeg). İyelik sıfatları da aynı: mog, mom, mojim, moju.',
    ],
    rules: [
      ['Feminine -oj / -u / -om // Feminin -oj / -u / -om // Dişil -oj / -u / -om', 'u lijepoj kući, vidim lijepu kuću, s lijepom kućom. // u lijepoj kući, vidim lijepu kuću, s lijepom kućom. // u lijepoj kući, vidim lijepu kuću, s lijepom kućom.', [['Živimo u maloj kući s velikom baštom.', 'We live in a small house with a big garden. // Wir wohnen in einem kleinen Haus mit großem Garten. // Büyük bahçeli küçük bir evde yaşıyoruz.']]],
      ['Plural -ih / -im // Plural -ih / -im // Çoğul -ih / -im', 'nema novih stanova; s dobrim ljudima. // nema novih stanova; s dobrim ljudima. // nema novih stanova; s dobrim ljudima.', [['Pričali smo o starim vremenima.', 'We talked about the old times. // Wir haben über alte Zeiten gesprochen. // Eski zamanlardan konuştuk.']]],
    ],
    mist: [
      ['u lijepa kuća', 'u lijepoj kući', 'Locative: -oj / -i. // Lokativ. // Bulunma hâli.'],
      ['s novi prijatelji', 's novim prijateljima', 'Instrumental plural -im / -ima. // Instr. Pl. // Çoğul araç.'],
    ],
    x: [
      Z('multiple_blanks', 'Sjedimo u ___ (mali) kafiću i pričamo o ___ (nov) poslu.', ['malom', 'novom'], 'We’re sitting in a small café talking about the new job. // Wir sitzen in einem kleinen Café und reden über die neue Arbeit. // Küçük bir kafede oturup yeni iş hakkında konuşuyoruz.'),
      C('case_selection', 'Nemam ___ cipela. (crn) // Nemam ___ cipela. (crn) // Nemam ___ cipela. (crn)', ['crnih', 'crne', 'crnim'], 0, { i: CASE }),
      I('grammar_correction', 'Correct: “Idem sa moja nova prijateljica.” // Korrigiere. // Düzeltin.', 'Idem sa mojom novom prijateljicom.|Idem s mojom novom prijateljicom.|Idem sa svojom novom prijateljicom.'),
    ],
    rel: ['bs-g-adjective-agreement', 'bs-g-definite-indefinite-adjectives', 'bs-g-cases-overview'],
  },
  {
    id: 'bs-g-definite-indefinite-adjectives', level: 'A2', cat: 'adjectives',
    t: 'nov or novi? Indefinite and definite adjectives // nov oder novi? Unbestimmte und bestimmte Adjektive // nov mu novi mi? Belirsiz ve belirli sıfatlar',
    e: [
      'In the **masculine nominative (and inanimate accusative) singular** many adjectives have two forms:\n\n- **indefinite (short)**: *nov, velik, star, dobar* – “a …”, something new in the conversation, and after *biti*: *Imam nov auto. Auto je nov.*\n- **definite (long)**: *novi, veliki, stari, dobri* – “the …”, something known or specific: *Novi auto je u garaži.* *Koji auto? – Novi.*\n\nThe long form is **always** used:\n- after *koji?* and in answers to it,\n- after *ovaj/taj/onaj* and possessives: *ovaj novi auto, moj stari prijatelj*,\n- in names and fixed terms: *Stari most, Novi Sad, bosanski jezik*.\n\nSome adjectives have **only the long form**: *mali, bosanski, njemački, zimski, ljetni, jučerašnji*, and all possessive adjectives in *-ski, -čki, -nji*.\n\nIn the other cases the difference is mostly lost; everyday speech prefers the long forms (*novog, novom*). Feminine and neuter look the same in both forms.',
      'Im **Mask. Nom. Sg.** haben viele Adjektive zwei Formen: **unbestimmt** *nov* („ein neuer“, nach *biti*: *Auto je nov*) und **bestimmt** *novi* („der neue“: *Novi auto je u garaži*). Lange Form immer nach *koji?*, *ovaj*, Possessiva und in Namen (*Stari most, bosanski jezik*). Nur lang: *mali, bosanski, zimski*. Vergleichbar mit „ein neuer / der neue“.',
      '**Eril yalın tekilde** pek çok sıfatın iki biçimi vardır: **belirsiz** *nov* (“yeni bir”, *biti*’den sonra: *Auto je nov*) ve **belirli** *novi* (“o yeni”: *Novi auto je u garaži*). Uzun biçim her zaman *koji?*, *ovaj*, iyelik sözcüklerinden sonra ve adlarda (*Stari most*). Sadece uzun: *mali, bosanski, zimski*. Türkçede bu ayrım “bir” ve bağlamla yapılır.',
    ],
    rules: [
      ['After biti → short // Nach biti → kurz // biti’den sonra → kısa', 'Grad je velik. Film je dobar. // Grad je velik. Film je dobar. // Grad je velik. Film je dobar.', [['Ovaj stan je nov, ali je malen.', 'This flat is new, but it’s small. // Diese Wohnung ist neu, aber klein. // Bu daire yeni ama küçük.']]],
      ['Known or named → long // Bekannt oder Name → lang // Bilinen veya ad → uzun', 'Stari most, moj novi telefon. // Stari most, moj novi telefon. // Stari most, moj novi telefon.', [['Koji džemper želiš? — Plavi.', 'Which jumper do you want? — The blue one. // Welchen Pullover willst du? — Den blauen. // Hangi kazağı istiyorsun? — Maviyi.']]],
    ],
    mist: [
      ['Koji kaput? — Crn.', 'Koji kaput? — Crni.', 'Answer to koji → long form. // Antwort auf koji → lang. // koji’ye cevap → uzun.'],
      ['bosansk jezik', 'bosanski jezik', '-ski has only the long form. // -ski nur lang. // -ski sadece uzun.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Moj stari prijatelj živi u Mostaru.', 'Moj star prijatelj živi u Mostaru.', 'Moj staro prijatelj živi u Mostaru.'], 0),
      Z('fill_blank', 'Imam ___ telefon. ___ telefon je jako brz.', ['nov|novi :: nov,novi', 'Novi :: Nov,Novi'], 'I have a new phone. The new phone is very fast. // Ich habe ein neues Handy. Das neue Handy ist sehr schnell. // Yeni bir telefonum var. Yeni telefon çok hızlı.'),
    ],
    rel: ['bs-g-adjective-declension', 'bs-g-adjective-agreement'],
  },
  {
    id: 'bs-g-comparative', level: 'A2', cat: 'adjectives',
    t: 'Comparative: veći od, bolji nego // Komparativ: veći od, bolji nego // Karşılaştırma: veći od, bolji nego',
    e: [
      '**Formation**\n\n| ending | examples |\n|---|---|\n| **-iji** (most adjectives) | nov → nov**iji**, star → star**iji**, jeftin → jeftin**iji**, zanimljiv → zanimljiv**iji** |\n| **-ji** with sound change | brz → br**ži**, mlad → mla**đi**, skup → skup**lji**, jak → ja**či**, tih → ti**ši**, drag → dra**ži**, tvrd → tvr**đi** |\n| **-ši** | lak → lak**ši**, mek → mek**ši**, lijep → lje**pši** |\n| irregular | dobar → **bolji**, loš/zao → **gori**, velik → **veći**, mali → **manji**, dug → **duži**, kratak → **kraći**, visok → **viši**, nizak → **niži**, širok → **širi**, dubok → **dublji**, blizak → **bliži**, dalek → **dalji**, težak → **teži** |\n\nComparatives decline like ordinary adjectives: *veći, veća, veće; većeg, većoj …*\n\n**“than”**: **od + genitive** (*brži od autobusa, stariji od mene*) or **nego + same case** (*brži nego autobus*). Before a clause or adverb only *nego*: *Bolje je nego što misliš. Danas je toplije nego jučer.*\n\n**Equality**: *isto tako … kao*, *(ni)je tako … kao*: *Nije tako velik kao Sarajevo.*\n\n**Intensifiers**: *mnogo/puno/daleko bolji* (much better), *malo bolji* (a bit better), *sve bolji* (better and better).\n\n**Adverbs**: brzo → brže, dobro → bolje, loše → gore, mnogo → više, malo → manje.',
      '**Bildung**: meist **-iji** (noviji, stariji, jeftiniji); **-ji** mit Lautwandel (brži, mlađi, skuplji, jači, tiši); **-ši** (lakši, ljepši); unregelmäßig: bolji, gori, veći, manji, duži, kraći, viši, niži, širi, teži.\n\n„als“: **od + Genitiv** (*brži od autobusa*) oder **nego** (*brži nego autobus*); vor Nebensatz nur *nego*. Gleichheit: *tako … kao*. Verstärkung: *mnogo bolji, sve bolji* (immer besser).',
      '**Yapılış**: çoğunlukla **-iji** (noviji, stariji, jeftiniji); ses değişimiyle **-ji** (brži, mlađi, skuplji, jači, tiši); **-ši** (lakši, ljepši); düzensiz: bolji, gori, veći, manji, duži, kraći, viši, niži, širi, teži.\n\n“-den”: **od + tamlayan** (*brži od autobusa* = otobüsten daha hızlı) veya **nego** (*brži nego autobus*). Türkçedeki *daha* yerine sıfatın kendisi değişir. Eşitlik: *tako … kao* (… kadar). Güçlendirme: *mnogo bolji* (çok daha iyi), *sve bolji* (gittikçe daha iyi).',
    ],
    rules: [
      ['od + genitive // od + Genitiv // od + tamlayan', 'stariji od brata, veći od Mostara. // stariji od brata, veći od Mostara. // stariji od brata, veći od Mostara.', [['Lejla je mlađa od Amre.', 'Lejla is younger than Amra. // Lejla ist jünger als Amra. // Lejla Amra’dan küçük.']]],
      ['nego before clauses // nego vor Nebensätzen // yan cümleden önce nego', 'Skuplje je nego što sam mislio. // Skuplje je nego što sam mislio. // Skuplje je nego što sam mislio.', [['Danas je hladnije nego jučer.', 'Today it’s colder than yesterday. // Heute ist es kälter als gestern. // Bugün dünkünden daha soğuk.']]],
    ],
    mist: [
      ['više dobar', 'bolji', 'Use the comparative form, not više + adjective. // Komparativform statt više + Adjektiv. // više + sıfat yerine karşılaştırma biçimi.'],
      ['stariji od ja', 'stariji od mene', 'od + genitive pronoun. // od + Genitiv. // od + tamlayan zamir.'],
    ],
    x: [
      Z('fill_blank', 'Mostar je ___ (topao) od Sarajeva.', ['topliji'], 'Mostar is warmer than Sarajevo. // Mostar ist wärmer als Sarajevo. // Mostar Saraybosna’dan daha sıcak.'),
      M('word_matching', [['brz', 'brži'], ['lijep', 'ljepši'], ['dobar', 'bolji'], ['dug', 'duži']], { i: 'Match. // Ordne zu. // Eşleştirin.' }),
      C('case_selection', 'Ti si viši od ___ . (ja) // Ti si viši od ___ . (ja) // Ti si viši od ___ . (ja)', ['mene', 'ja', 'meni'], 0, { i: CASE }),
    ],
    rel: ['bs-g-superlative', 'bs-g-adjective-declension'],
  },
  {
    id: 'bs-g-superlative', level: 'A2', cat: 'adjectives',
    t: 'Superlative: naj- // Superlativ: naj- // En üstünlük: naj-',
    e: [
      'The superlative = **naj- + comparative**: *najnoviji, najstariji, najbrži, najbolji, najgori, najveći, najmanji, najljepši*.\n\n**“in / of”**\n- *u* + locative: *najveći grad **u zemlji***\n- *od* + genitive: *najbolji **od svih***, *najmlađi **od nas***\n- *na svijetu*: *najljepši grad na svijetu*\n- *jedan od* + genitive plural: *jedan **od najljepših** gradova*\n\n**Adverbs**: najbrže, najbolje, najviše, najmanje.\n\n**Very** is *vrlo, jako, veoma*: *vrlo lijep*. For emphasis people also say *najnajbolji* (jokingly) or *daleko najbolji* (by far the best).\n\nSuperlatives normally use the long (definite) form: *Najveći grad je Sarajevo.*',
      'Superlativ = **naj- + Komparativ**: najnoviji, najbolji, najveći, najljepši. „in/von“: *u* + Lokativ, *od* + Genitiv, *na svijetu*, *jedan od* + Gen. Pl. Adverbien: najbolje, najviše, najmanje. „sehr“: *vrlo, jako, veoma*.',
      'En üstünlük = **naj- + karşılaştırma**: najnoviji, najbolji, najveći, najljepši (Türkçedeki *en*). “-de/-in en”: *u* + bulunma, *od* + tamlayan, *na svijetu*, *jedan od* + çoğul tamlayan (… -den biri). Zarflar: najbolje, najviše, najmanje. “çok”: *vrlo, jako, veoma*.',
    ],
    rules: [
      ['naj- + comparative // naj- + Komparativ // naj- + karşılaştırma', 'najbolji, najgori, najveći. // najbolji, najgori, najveći. // najbolji, najgori, najveći.', [['Ovo je najgori dan u mom životu!', 'This is the worst day of my life! // Das ist der schlimmste Tag meines Lebens! // Bu hayatımın en kötü günü!']]],
      ['jedan od + genitive plural // jedan od + Gen. Pl. // jedan od + çoğul tamlayan', 'jedna od najljepših rijeka. // jedna od najljepših rijeka. // jedna od najljepših rijeka.', [['Sarajevo je jedan od najstarijih gradova u regiji.', 'Sarajevo is one of the oldest cities in the region. // Sarajevo ist eine der ältesten Städte der Region. // Saraybosna bölgenin en eski şehirlerinden biri.']]],
    ],
    mist: [
      ['najdobriji', 'najbolji', 'Built on the irregular comparative. // Vom unregelmäßigen Komparativ. // Düzensiz karşılaştırmadan yapılır.'],
      ['najveći grad od zemlje', 'najveći grad u zemlji', 'Place → u + locative. // Ort → u + Lokativ. // Yer → u + bulunma.'],
    ],
    x: [
      Z('fill_blank', 'Ovo je ___ (lijep) dan ove godine.', ['najljepši'], 'This is the most beautiful day of this year. // Das ist der schönste Tag dieses Jahres. // Bu, bu yılın en güzel günü.'),
      C('correct_sentence_selection', WHICH, ['On je najmlađi od svih.', 'On je najmlađi od sve.', 'On je najviše mlad od svih.'], 0),
    ],
    rel: ['bs-g-comparative'],
  },
];
