// A2 grammar topics for chapters 9–12
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-locative-plural', level: 'A2', cat: 'cases',
    t: 'Locative plural // Lokativ Plural // Çoğul bulunma hâli',
    e: [
      'The **locative plural** has the same endings as the **dative** and **instrumental plural**:\n\n| | singular | plural |\n|---|---|---|\n| masc. | u grad**u** | u grad**ovima** |\n| masc. | na zid**u** | na zid**ovima** |\n| neut. | u sel**u** | u sel**ima** |\n| fem. | u sob**i** | u sob**ama** |\n| fem. consonant | u stvar**i** | u stvar**ima** |\n\nShort masculine nouns usually insert **-ov-/-ev-** in the plural: *grad → gradovima, most → mostovima, muž → muževima*.\n\nAdjectives and pronouns: **-im(a)**: *u starim kućama, u ovim gradovima, o mojim prijateljima*.\n\nTypical prepositions: **u, na, o, po, pri**: *po ulicama* (through the streets), *o ljudima* (about people).',
      'Der **Lokativ Plural** = Dativ = Instrumental Plural: Mask./Neutr. **-ima** (*u gradovima, u selima*), Fem. **-ama** (*u sobama*), Fem. auf Konsonant **-ima** (*u stvarima*). Kurze Maskulina mit -ov-/-ev-: *gradovima*. Adjektive **-im(a)**: *u starim kućama*.',
      '**Çoğul bulunma** = yönelme = araç çoğulu: eril/nötr **-ima** (*u gradovima, u selima*), dişil **-ama** (*u sobama*), ünsüzle biten dişil **-ima** (*u stvarima*). Kısa eril isimlere -ov-/-ev- eklenir: *gradovima*. Sıfatlar **-im(a)**: *u starim kućama*.',
    ],
    rules: [
      ['-ima / -ama // -ima / -ama // -ima / -ama', 'u gradovima, u selima, u sobama. // u gradovima, u selima, u sobama. // u gradovima, u selima, u sobama.', [['Djeca se igraju po ulicama.', 'The children play in the streets. // Die Kinder spielen auf den Straßen. // Çocuklar sokaklarda oynuyor.']]],
    ],
    mist: [
      ['u sobima', 'u sobama', 'Feminine -ama. // Feminin -ama. // Dişil -ama.'],
      ['u gradima', 'u gradovima', 'Short masculine nouns add -ov-. // Kurze Maskulina mit -ov-. // Kısa eril isimlere -ov- eklenir.'],
    ],
    x: [
      C('case_selection', 'Živimo u malim ___ . (sela) // Živimo u malim ___ . (sela) // Živimo u malim ___ . (sela)', ['selima', 'sela', 'selama'], 0, { i: CASE }),
      Z('affix_exercise', 'Na zid___ vise slike, a u ladic___ su papiri.', ['ovima', 'ama'], 'Pictures hang on the walls and there are papers in the drawers. // An den Wänden hängen Bilder, in den Schubladen sind Papiere. // Duvarlarda resimler asılı, çekmecelerde kâğıtlar var.'),
    ],
    rel: ['bs-g-locative', 'bs-g-instrumental-plural', 'bs-g-dative-plural', 'bs-g-verbs-of-position'],
  },
  {
    id: 'bs-g-verbs-of-position', level: 'A2', cat: 'verbs',
    t: 'Where is it, where does it go? Verbs of position // Wo ist es, wohin kommt es? Lageverben // Nerede, nereye? Durum fiilleri',
    e: [
      'Bosnian distinguishes **being in a position** (where? → locative) from **moving into a position** (where to? → accusative), like German *liegen/legen, stehen/stellen*.\n\n| position (gdje? + locative) | movement (kuda? + accusative) |\n|---|---|\n| **stajati** (stojim) – stand | **staviti** (stavim) – put (upright or in general) |\n| **ležati** (ležim) – lie | **staviti / položiti** – lay; **leći** (legnem) – lie down |\n| **sjediti** (sjedim) – sit | **sjesti** (sjednem) – sit down |\n| **visjeti** (visim) – hang | **objesiti** (objesim) – hang up |\n\n- *Knjiga **leži na stolu**.* – *Stavi knjigu **na sto**.*\n- *Sjedim **u fotelji**.* – *Sjedni **u fotelju**.*\n- *Kaput **visi u ormaru**.* – *Objesi kaput **u ormar**.*\n\nThe movement verbs are perfective; their imperfective partners are *stavljati, lijegati, sjedati, vješati*.\n\nIn everyday Bosnian *staviti* is the general word for “put” – for lying, standing or hanging objects.',
      '**Lage** (wo? → Lokativ): *stajati, ležati, sjediti, visjeti*. **Bewegung in eine Lage** (wohin? → Akkusativ): *staviti, leći, sjesti, objesiti* – wie *liegen/legen, stehen/stellen, sitzen/sich setzen, hängen/aufhängen*. *staviti* ist das allgemeine „tun, stellen, legen“.',
      '**Durum** (nerede? → bulunma): *stajati* (durmak), *ležati* (yatmak), *sjediti* (oturmak), *visjeti* (asılı olmak). **Bir konuma hareket** (nereye? → belirtme): *staviti* (koymak), *leći* (uzanmak), *sjesti* (oturmak), *objesiti* (asmak). Türkçedeki *-de* / *-e* ayrımına benzer: *masada duruyor* – *masaya koy*.',
    ],
    rules: [
      ['Position + locative // Lage + Lokativ // Durum + bulunma', 'Ključevi leže na stolu. // Ključevi leže na stolu. // Ključevi leže na stolu.', [['Auto stoji ispred kuće.', 'The car is standing in front of the house. // Das Auto steht vor dem Haus. // Araba evin önünde duruyor.']]],
      ['Movement + accusative // Bewegung + Akkusativ // Hareket + belirtme', 'Stavi ključeve na sto. // Stavi ključeve na sto. // Stavi ključeve na sto.', [['Sjela je na klupu.', 'She sat down on the bench. // Sie hat sich auf die Bank gesetzt. // Banka oturdu.']]],
    ],
    mist: [
      ['Stavi to na stolu.', 'Stavi to na sto.', 'Movement → accusative. // Bewegung → Akkusativ. // Hareket → belirtme.'],
      ['Slika visi na zid.', 'Slika visi na zidu.', 'Position → locative. // Lage → Lokativ. // Durum → bulunma.'],
    ],
    x: [
      Z('fill_blank', 'Mobitel ___ na krevetu. ___ ga u torbu!', ['leži :: leži,stavi,sjedi', 'Stavi :: Leži,Stavi,Visi'], 'The phone is lying on the bed. Put it in the bag! // Das Handy liegt auf dem Bett. Steck es in die Tasche! // Telefon yatağın üstünde. Onu çantaya koy!'),
      C('correct_sentence_selection', WHICH, ['Objesi jaknu na vješalicu.', 'Objesi jaknu na vješalici.', 'Visi jaknu na vješalicu.'], 0),
    ],
    rel: ['bs-g-direction-location', 'bs-g-locative-plural', 'bs-g-cases-overview'],
  },
  {
    id: 'bs-g-motion-verbs-prefixes', level: 'A2', cat: 'verbs',
    t: 'Verbs of motion with prefixes // Bewegungsverben mit Präfixen // Ön ekli hareket fiilleri',
    e: [
      '*ići* (to go) combines with prefixes; each prefix adds a direction and makes the verb **perfective**. The stem *-ići* changes to *-đem* in the present and *-šao/-šla* in the past.\n\n| prefix | perfective | present | past | imperfective | meaning |\n|---|---|---|---|---|---|\n| do- | doći | dođem | došao | dolaziti | come, arrive |\n| od- | otići | odem | otišao | odlaziti | leave, go away |\n| u- | ući | uđem | ušao | ulaziti | go in, enter |\n| iz- | izaći | izađem | izašao | izlaziti | go out, get off |\n| pro- | proći | prođem | prošao | prolaziti | pass, go through |\n| pre- | preći | pređem | prešao | prelaziti | cross |\n| ob- | obići | obiđem | obišao | obilaziti | go round, visit |\n| na- | naići | naiđem | naišao | nailaziti | come across |\n\nThe same prefixes work with *nositi* (carry: *donijeti, odnijeti, unijeti, iznijeti*) and *voziti* (drive: *dovesti, odvesti*).\n\nPrefix and preposition often match: *ući **u** zgradu, izaći **iz** zgrade, doći **do** trga, otići **od** kuće, preći **preko** ulice*.',
      '*ići* + Präfix → perfektive Bewegungsverben: **doći** (kommen), **otići** (weggehen), **ući** (hineingehen), **izaći** (hinausgehen, aussteigen), **proći** (vorbeigehen), **preći** (überqueren), **obići** (umrunden, besichtigen). Präsens *-đem* (dođem, uđem), Perfekt *-šao* (došao, ušao). Imperfektiv: *dolaziti, ulaziti, izlaziti …* Präfix und Präposition passen oft zusammen: *ući u, izaći iz, doći do*.',
      '*ići* + ön ek → bitmiş hareket fiilleri: **doći** (gelmek), **otići** (gitmek), **ući** (girmek), **izaći** (çıkmak, inmek), **proći** (geçmek), **preći** (karşıya geçmek), **obići** (dolaşmak). Şimdiki *-đem* (dođem, uđem), geçmiş *-šao* (došao, ušao). Bitmemiş: *dolaziti, ulaziti, izlaziti …* Ön ek ve edat çoğunlukla uyumludur: *ući u, izaći iz, doći do*.',
    ],
    rules: [
      ['Prefix = preposition // Präfix = Präposition // Ön ek = edat', 'ući u, izaći iz, doći do. // ući u, izaći iz, doći do. // ući u, izaći iz, doći do.', [['Izašla je iz tramvaja i ušla u banku.', 'She got off the tram and went into the bank. // Sie stieg aus der Straßenbahn und ging in die Bank. // Tramvaydan inip bankaya girdi.']]],
    ],
    mist: [
      ['Ja sam ušao iz sobe.', 'Ja sam izašao iz sobe.', 'Out = izaći (iz). // Hinaus = izaći (iz). // Dışarı = izaći (iz).'],
      ['Otidem sutra.', 'Otići ću sutra. / Idem sutra.', 'Perfective present is not used alone for the future. // Perfektives Präsens nicht allein fürs Futur. // Bitmiş şimdiki zaman tek başına gelecek için kullanılmaz.'],
    ],
    x: [
      Z('verb_conjugation', 'Kad ___ (ući, ti) u zgradu, idi lijevo. Jučer sam ___ (proći) pored tvoje kuće.', ['uđeš', 'prošao|prošla'], 'When you go into the building, go left. Yesterday I went past your house. // Wenn du ins Gebäude gehst, geh links. Gestern bin ich an deinem Haus vorbeigegangen. // Binaya girince sola git. Dün evinin önünden geçtim.'),
      M('word_matching', [['ući', 'ulaziti'], ['izaći', 'izlaziti'], ['otići', 'odlaziti'], ['preći', 'prelaziti']], { i: 'Match perfective and imperfective. // Ordne perfektiv und imperfektiv zu. // Bitmiş ve bitmemişi eşleştirin.' }),
    ],
    rel: ['bs-g-aspect-pairs', 'bs-g-prepositions-direction', 'bs-g-direction-location'],
  },
  {
    id: 'bs-g-prepositions-direction', level: 'A2', cat: 'prepositions',
    t: 'Prepositions of direction: kroz, preko, prema, uz, niz // Richtungspräpositionen: kroz, preko, prema, uz, niz // Yön edatları: kroz, preko, prema, uz, niz',
    e: [
      '| preposition | case | meaning | example |\n|---|---|---|---|\n| **kroz** | acc. | through | kroz park, kroz šumu |\n| **niz** | acc. | down | niz ulicu, niz stepenice |\n| **uz** | acc. | up, along; with | uz brdo, uz rijeku; kahva uz kolač |\n| **preko** | gen. | across, over; via | preko mosta, preko ulice; preko interneta |\n| **duž** | gen. | along | duž obale |\n| **do** | gen. | to, as far as, next to | do trga; sjedi do mene |\n| **od** | gen. | from | od stanice |\n| **iz** | gen. | out of | iz kuće |\n| **prema** | dat. | towards | prema centru |\n| **k(a)** | dat. | to (a person), towards | idem ka izlazu, k doktoru |\n\n*preko puta* (+ gen.) means “opposite”: *preko puta pošte*.',
      '| Präposition | Fall | Bedeutung |\n|---|---|---|\n| **kroz** | Akk. | durch |\n| **niz** | Akk. | hinunter |\n| **uz** | Akk. | hinauf, entlang; zu |\n| **preko** | Gen. | über; via |\n| **duž** | Gen. | entlang |\n| **do / od / iz** | Gen. | bis / von / aus |\n| **prema** | Dat. | in Richtung |\n| **k(a)** | Dat. | zu |\n\n*preko puta* + Gen. = gegenüber.',
      '| edat | hâl | anlam |\n|---|---|---|\n| **kroz** | belirtme | içinden |\n| **niz** | belirtme | aşağı |\n| **uz** | belirtme | yukarı, boyunca; yanında |\n| **preko** | tamlayan | üzerinden, karşıya; aracılığıyla |\n| **duž** | tamlayan | boyunca |\n| **do / od / iz** | tamlayan | -e kadar / -den / içinden |\n| **prema** | yönelme | -e doğru |\n| **k(a)** | yönelme | -e (kişiye) |\n\n*preko puta* + tamlayan = karşısında.',
    ],
    rules: [
      ['Accusative: kroz, niz, uz // Akkusativ: kroz, niz, uz // Belirtme: kroz, niz, uz', 'kroz grad, niz brdo, uz stepenice. // kroz grad, niz brdo, uz stepenice. // kroz grad, niz brdo, uz stepenice.', [['Vozili smo se biciklima kroz šumu.', 'We cycled through the forest. // Wir sind mit dem Fahrrad durch den Wald gefahren. // Ormanın içinden bisikletle geçtik.']]],
      ['Genitive: preko, duž // Genitiv: preko, duž // Tamlayan: preko, duž', 'preko trga, duž rijeke. // preko trga, duž rijeke. // preko trga, duž rijeke.', [['Kupila sam kartu preko interneta.', 'I bought the ticket online. // Ich habe die Karte online gekauft. // Bileti internetten aldım.']]],
    ],
    mist: [
      ['kroz parka', 'kroz park', 'kroz + accusative. // kroz + Akk. // kroz + belirtme.'],
      ['preko most', 'preko mosta', 'preko + genitive. // preko + Gen. // preko + tamlayan.'],
    ],
    x: [
      C('case_selection', 'Idite prema ___ . (stanica) // Idite prema ___ . (stanica) // Idite prema ___ . (stanica)', ['stanici', 'stanicu', 'stanice'], 0, { i: CASE }),
      K('word_categorization', [['+ accusative // + Akk. // + belirtme', ['kroz', 'niz']], ['+ genitive // + Gen. // + tamlayan', ['preko', 'duž', 'iz']], ['+ dative // + Dat. // + yönelme', ['prema']]]),
    ],
    rel: ['bs-g-prepositions-place', 'bs-g-motion-verbs-prefixes', 'bs-g-direction-location'],
  },
  {
    id: 'bs-g-time-prepositions', level: 'A2', cat: 'prepositions',
    t: 'Time prepositions // Zeitpräpositionen // Zaman edatları',
    e: [
      '| preposition | case | meaning | example |\n|---|---|---|---|\n| **u** | acc. | at (clock), on (day) | u pet sati, u srijedu |\n| **za** | acc. | in (future); for (period planned) | za deset minuta; za vikend |\n| **prije** | gen. | ago; before | prije dvije godine; prije ručka |\n| **poslije / nakon** | gen. | after | poslije posla, nakon filma |\n| **oko** | gen. | around, about | oko osam |\n| **tokom / u toku** | gen. | during | tokom ljeta |\n| **od … do** | gen. | from … to/until | od devet do pet |\n| **do** | gen. | by, until | do petka |\n| **pred** | acc. | just before | pred ispit, pred zimu |\n| **krajem / početkom / sredinom** | gen. | at the end / beginning / middle of | krajem maja |\n\nNo preposition for many time expressions: *ujutro, navečer, ljeti, ponedjeljkom, prošle sedmice, ove godine* (genitive), *svaki dan* (accusative).\n\n**za vs. prije**: *za sat vremena* = in an hour (future); *prije sat vremena* = an hour ago.',
      '| Präposition | Fall | Bedeutung |\n|---|---|---|\n| **u** | Akk. | um, am |\n| **za** | Akk. | in (Zukunft) |\n| **prije** | Gen. | vor |\n| **poslije / nakon** | Gen. | nach |\n| **oko** | Gen. | gegen, ungefähr |\n| **tokom** | Gen. | während |\n| **od … do** | Gen. | von … bis |\n| **pred** | Akk. | kurz vor |\n| **krajem / početkom** | Gen. | Ende / Anfang |\n\n*za sat vremena* = in einer Stunde; *prije sat vremena* = vor einer Stunde.',
      '| edat | hâl | anlam |\n|---|---|---|\n| **u** | belirtme | saat …’de, … günü |\n| **za** | belirtme | … sonra (gelecek) |\n| **prije** | tamlayan | … önce |\n| **poslije / nakon** | tamlayan | … sonra |\n| **oko** | tamlayan | … civarında |\n| **tokom** | tamlayan | … boyunca |\n| **od … do** | tamlayan | …’den …’e kadar |\n| **pred** | belirtme | … hemen önce |\n| **krajem / početkom** | tamlayan | … sonunda / başında |\n\n*za sat vremena* = bir saat sonra; *prije sat vremena* = bir saat önce.',
    ],
    rules: [
      ['za (future) vs. prije (past) // za (Zukunft) vs. prije (Vergangenheit) // za (gelecek) – prije (geçmiş)', 'za pet minuta / prije pet minuta. // za pet minuta / prije pet minuta. // za pet minuta / prije pet minuta.', [['Došla sam prije sat vremena, a idem za deset minuta.', 'I came an hour ago and I’m leaving in ten minutes. // Ich bin vor einer Stunde gekommen und gehe in zehn Minuten. // Bir saat önce geldim, on dakika sonra gidiyorum.']]],
      ['Genitive time phrases // Zeitangaben im Genitiv // Tamlayan hâlinde zaman ifadeleri', 'prošle sedmice, krajem juna, tokom zime. // prošle sedmice, krajem juna, tokom zime. // prošle sedmice, krajem juna, tokom zime.', [['Krajem augusta idemo na more.', 'At the end of August we’re going to the seaside. // Ende August fahren wir ans Meer. // Ağustos sonunda denize gidiyoruz.']]],
    ],
    mist: [
      ['Došao sam za sat.', 'Došao sam prije sat vremena.', 'Past → prije. // Vergangenheit → prije. // Geçmiş → prije.'],
      ['poslije ručak', 'poslije ručka', 'poslije + genitive. // poslije + Gen. // poslije + tamlayan.'],
    ],
    x: [
      Z('multiple_blanks', 'Radim ___ devet ___ pet. ___ posla idem u teretanu.', ['od :: od,do,Poslije', 'do :: od,do,Poslije', 'Poslije :: od,do,Poslije'], 'I work from nine to five. After work I go to the gym. // Ich arbeite von neun bis fünf. Nach der Arbeit gehe ich ins Fitnessstudio. // Dokuzdan beşe kadar çalışıyorum. İşten sonra spor salonuna gidiyorum.'),
      C('case_selection', 'Tokom ___ smo bili na moru. (ljeto) // Tokom ___ smo bili na moru. (ljeto) // Tokom ___ smo bili na moru. (ljeto)', ['ljeta', 'ljeto', 'ljetu'], 0, { i: CASE }),
    ],
    rel: ['bs-g-time-expressions', 'bs-g-telling-time'],
  },
  {
    id: 'bs-g-future-review', level: 'A2', cat: 'verbs',
    t: 'Future tense review (futur I) // Futur-Wiederholung (Futur I) // Gelecek zaman tekrarı (futur I)',
    e: [
      '**Futur I** = infinitive + short forms of *htjeti*: **ću, ćeš, će, ćemo, ćete, će**.\n\n| | clitic first impossible → | pronoun first |\n|---|---|---|\n| ja | putovat ću | ja ću putovati |\n| ti | putovat ćeš | ti ćeš putovati |\n| on/ona | putovat će | on će putovati |\n| mi | putovat ćemo | mi ćemo putovati |\n| vi | putovat ćete | vi ćete putovati |\n| oni | putovat će | oni će putovati |\n\n**Spelling** (Bosnian standard): when *ću* follows the infinitive, the final *-i* is dropped and written separately: *radit ću, putovat ćemo*. Infinitives in **-ći** keep their form: *ići ću, doći ćeš, moći će*. The fused spelling *radiću* is Serbian standard; in BiH you will also see it.\n\n**Negation**: *neću, nećeš, neće, nećemo, nećete, neće* + infinitive: *Neću putovati.*\n\n**Questions**: *Hoćeš li putovati?* / *Da li ćeš putovati?* – short answers *Hoću. / Neću.*\n\n**Aspect in the future**: imperfective = process (*Čitat ću cijelo veče*), perfective = completed result (*Pročitat ću knjigu do petka*).\n\nThe construction *ja ću da radim* is colloquial (eastern); standard is *ja ću raditi*.',
      '**Futur I** = Infinitiv + *ću, ćeš, će, ćemo, ćete, će*. Bosnische Schreibung: *radit ću* (ohne -i), aber *ići ću, doći ću*. Verneinung: *neću* + Infinitiv. Frage: *Hoćeš li …?* – *Hoću. / Neću.* Aspekt: imperfektiv = Verlauf, perfektiv = Ergebnis (*Pročitat ću knjigu do petka*).',
      '**Futur I** = mastar + *ću, ćeš, će, ćemo, ćete, će*. Boşnakça yazım: *radit ću* (-i düşer), ama *ići ću, doći ću*. Olumsuz: *neću* + mastar. Soru: *Hoćeš li …?* – *Hoću. / Neću.* Görünüş: bitmemiş = süreç, bitmiş = sonuç (*Pročitat ću knjigu do petka* = cumaya kadar kitabı okuyup bitireceğim).',
    ],
    rules: [
      ['Spelling: radit ću // Schreibung: radit ću // Yazım: radit ću', 'Infinitive without -i before ću; -ći verbs unchanged. // Infinitiv ohne -i vor ću; -ći unverändert. // ću’dan önce mastar -i’siz; -ći fiilleri değişmez.', [['Sutra ću ići na posao, a navečer ću gledati film.', 'Tomorrow I’ll go to work and in the evening I’ll watch a film. // Morgen gehe ich zur Arbeit und abends schaue ich einen Film. // Yarın işe gideceğim, akşam da film izleyeceğim.']]],
      ['Negation and questions // Verneinung und Fragen // Olumsuz ve soru', 'Neću doći. Hoćeš li doći? // Neću doći. Hoćeš li doći? // Neću doći. Hoćeš li doći?', [['Hoćete li ostati na večeri? — Nećemo, hvala.', 'Will you stay for dinner? — No, thank you. // Bleibt ihr zum Abendessen? — Nein, danke. // Akşam yemeğine kalacak mısınız? — Hayır, teşekkürler.']]],
    ],
    mist: [
      ['Ću putovati sutra.', 'Putovat ću sutra. / Sutra ću putovati.', 'ću never stands first. // ću nie am Anfang. // ću asla başta olmaz.'],
      ['Ne ću doći.', 'Neću doći.', 'neću is one word. // neću in einem Wort. // neću bitişik yazılır.'],
    ],
    x: [
      I('sentence_transformation', 'Put into the future: “Mi idemo u kino.” // Ins Futur setzen. // Gelecek zamana çevirin.', 'Mi ćemo ići u kino.|Ići ćemo u kino.'),
      C('correct_sentence_selection', WHICH, ['Gledat ću film.', 'Gledati ću film.', 'Ću gledati film.'], 0),
    ],
    rel: ['bs-g-future-tense', 'bs-g-aspect-future', 'bs-g-purpose-clauses-da'],
  },
  {
    id: 'bs-g-purpose-clauses-da', level: 'A2', cat: 'conjunctions',
    t: 'Purpose clauses with da // Finalsätze mit da // da ile amaç cümleleri',
    e: [
      'To say **why / what for** someone does something, Bosnian uses **da + present tense**. The verb after *da* has its own person ending:\n\n- *Idem u prodavnicu **da kupim** hljeb.* – I’m going to the shop to buy bread.\n- *Došla je **da nam pomogne**.* – She came to help us.\n- *Zovem te **da ti kažem** …* – I’m calling to tell you …\n\nThis works in all tenses of the main clause: *Išli smo u Mostar da vidimo most. Ići ćemo u Mostar da vidimo most.*\n\nAfter verbs of motion (*ići, doći, otići*) the **infinitive** is also possible: *Idem kupiti hljeb.* – but *da* + present is more common in Bosnian.\n\n**More formal**: *kako bi* + l-participle (conditional): *Učim **kako bih** razgovarao s nanom.*\n\n**Negative purpose** (so that … not): *da ne* + present: *Pišem to **da ne zaboravim**.*\n\nOther ways to give reasons: *zbog* + gen. (because of), *radi* + gen. (for the sake of): *zbog kiše, radi posla*.',
      'Zweck („um … zu“) = **da + Präsens** mit eigener Personalendung: *Idem u prodavnicu da kupim hljeb.* Nach Bewegungsverben auch Infinitiv möglich: *Idem kupiti hljeb.* Formell: *kako bih* + Partizip. Verneint: *da ne zaboravim* (um nicht zu vergessen). Ähnlich: *zbog* + Gen. (wegen), *radi* + Gen. (zwecks).',
      'Amaç (“-mek için”) = **da + şimdiki zaman**, fiil kendi şahıs ekini alır: *Idem u prodavnicu da kupim hljeb* (ekmek almak için dükkâna gidiyorum). Hareket fiillerinden sonra mastar da olur: *Idem kupiti hljeb.* Resmî: *kako bih* + ortaç. Olumsuz: *da ne zaboravim* (unutmamak için). Ayrıca: *zbog* + tamlayan (yüzünden), *radi* + tamlayan (için).',
    ],
    rules: [
      ['da + present // da + Präsens // da + şimdiki zaman', 'The verb takes the ending of its own subject. // Das Verb hat die Endung des eigenen Subjekts. // Fiil kendi öznesinin ekini alır.', [['Mama je došla da joj pomognem.', 'Mum came so that I would help her. // Mama kam, damit ich ihr helfe. // Annem ona yardım etmem için geldi.']]],
      ['da ne // da ne // da ne', 'so that … not. // damit … nicht. // -memek için.', [['Ustani rano da ne zakasniš.', 'Get up early so you’re not late. // Steh früh auf, damit du nicht zu spät kommst. // Geç kalmamak için erken kalk.']]],
    ],
    mist: [
      ['Idem da kupiti hljeb.', 'Idem da kupim hljeb.', 'da + present, not infinitive. // da + Präsens. // da + şimdiki zaman.'],
      ['Učim bosanski za razgovarati.', 'Učim bosanski da razgovaram.', 'No za + infinitive for purpose. // Kein za + Infinitiv. // za + mastar kullanılmaz.'],
    ],
    x: [
      Z('verb_conjugation', 'Došli smo da vas ___ (vidjeti, mi). Piši spisak da ne ___ (zaboraviti, ti).', ['vidimo', 'zaboraviš'], 'We came to see you. Write a list so you don’t forget. // Wir sind gekommen, um euch zu sehen. Schreib eine Liste, damit du nichts vergisst. // Sizi görmek için geldik. Unutmamak için liste yaz.'),
      I('translate_sentence', 'Translate: “I’m saving money to travel.” // Übersetze: „Ich spare Geld, um zu reisen.“ // Çevirin: “Seyahat etmek için para biriktiriyorum.”', 'Štedim novac da putujem.|Štedim pare da putujem.|Štedim novac da bih putovao.|Štedim novac kako bih putovala.|Štedim novac da mogu putovati.'),
    ],
    rel: ['bs-g-future-review', 'bs-g-conditional-polite', 'bs-g-conjunctions-jer-ali'],
  },
];
