// A2 grammar topics for chapters 13–16
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-indirect-questions', level: 'A2', cat: 'syntax',
    t: 'Indirect questions // Indirekte Fragen // Dolaylı sorular',
    e: [
      'An **indirect question** is a question inside another sentence: *Znate li gdje je stanica?* (Do you know where the station is?).\n\n**1. Questions with a question word** (ko, šta, gdje, kad, kako, koliko, zašto…): the question word stays and the word order is **normal**:\n\n| direct | indirect |\n|---|---|\n| Gdje je lift? | Znate li **gdje je** lift? |\n| Kad polazi voz? | Reci mi **kad polazi** voz. |\n| Koliko košta? | Pitao je **koliko košta**. |\n\n**2. Yes/no questions** become **da li …** or **verb + li**:\n\n| direct | indirect |\n|---|---|\n| Je li otvoreno? | Ne znam **da li je** otvoreno. / Ne znam **je li** otvoreno. |\n| Ima li soba? | Provjerit ću **ima li** soba. |\n\n**3. No tense shift.** Unlike English, the tense of the original question stays: *Pitao me je gdje **živim*** (He asked me where I lived – literally “where I live”).\n\nA comma is usually **not** written before the indirect question.',
      'Eine **indirekte Frage** steht in einem anderen Satz: *Znate li gdje je stanica?*\n\n**1. Mit Fragewort** (ko, šta, gdje, kad, koliko …): Fragewort bleibt, **normale** Wortstellung: *Gdje je lift? → Znate li gdje je lift?*\n\n**2. Ja/Nein-Fragen** → **da li …** oder **Verb + li**: *Ne znam da li je otvoreno / je li otvoreno.* (= „ob“)\n\n**3. Keine Zeitverschiebung:** *Pitao me je gdje živim* (wörtlich: wo ich wohne). Meist kein Komma.',
      '**Dolaylı soru** başka bir cümlenin içindeki sorudur: *Znate li gdje je stanica?*\n\n**1. Soru sözcüklü** (ko, šta, gdje, kad, koliko …): soru sözcüğü kalır, **normal** sıra: *Gdje je lift? → Znate li gdje je lift?*\n\n**2. Evet/hayır soruları** → **da li …** ya da **fiil + li**: *Ne znam da li je otvoreno / je li otvoreno.* (“-ip -mediğini”)\n\n**3. Zaman kayması yoktur:** *Pitao me je gdje živim.* Genelde virgül konmaz.',
    ],
    rules: [
      ['Question word + normal order // Fragewort + normale Stellung // Soru sözcüğü + normal sıra', 'Znate li gdje je …? Možete li mi reći kad …? // Znate li gdje je …? Možete li mi reći kad …? // Znate li gdje je …? Možete li mi reći kad …?', [['Možete li mi reći kako da dođem do muzeja?', 'Can you tell me how to get to the museum? // Können Sie mir sagen, wie ich zum Museum komme? // Müzeye nasıl gideceğimi söyleyebilir misiniz?']]],
      ['Yes/no → da li / verb + li // Ja/Nein → da li / Verb + li // Evet/hayır → da li / fiil + li', 'Ne znam da li dolazi. = Ne znam dolazi li. // Ne znam da li dolazi. = Ne znam dolazi li. // Ne znam da li dolazi. = Ne znam dolazi li.', [['Pitaj ga da li ima vremena.', 'Ask him if he has time. // Frag ihn, ob er Zeit hat. // Ona vakti olup olmadığını sor.']]],
    ],
    mist: [
      ['Znate li gdje lift je?', 'Znate li gdje je lift?', 'The verb follows the question word, as in a direct question. // Das Verb folgt dem Fragewort. // Fiil soru sözcüğünü izler.'],
      ['Ne znam ako je otvoreno.', 'Ne znam da li je otvoreno.', 'ako = if (condition), not “whether”. // ako = wenn (Bedingung), nicht „ob“. // ako koşul bildirir, “-ip -mediği” değil.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Ne znam kad počinje film.', 'Ne znam kad film počinje li.', 'Ne znam ako počinje film.'], 0),
      I('sentence_transformation', 'Make it indirect: “Ima li slobodnih soba?” → “Pitat ću …” // Indirekte Frage. // Dolaylı soru.', 'Pitat ću da li ima slobodnih soba.|Pitat ću ima li slobodnih soba.'),
      O('word_ordering', 'Order the words. // Ordne die Wörter. // Kelimeleri sıralayın.', 'Znate li koliko košta karta?'),
    ],
    rel: ['bs-g-questions-da-li-li', 'bs-g-question-words', 'bs-g-conditional-polite'],
  },
  {
    id: 'bs-g-dative-plural', level: 'A2', cat: 'cases',
    t: 'Dative plural and verbs with the dative // Dativ Plural und Verben mit Dativ // Çoğul yönelme hâli ve yönelme alan fiiller',
    e: [
      'The **dative plural** has the same endings as the **instrumental** and **locative plural**:\n\n| | singular | plural |\n|---|---|---|\n| masc. | prijatelj**u** | prijatelj**ima** |\n| masc. short | grad**u** | grad**ovima** |\n| neut. | sel**u** | sel**ima** |\n| fem. | sestr**i** | sestr**ama** |\n| masc. in -a | komšij**i** | komšij**ama** |\n\nAdjectives and possessives: **-im(a)**: *mojim roditeljima, svim studentima, našim gostima*.\n\nPersonal pronouns: **nama, vama, njima** (clitics **nam, vam, im**).\n\n**Verbs with the dative** (the person who receives, profits or is affected): *dati, poslati, reći, pomoći, zahvaliti (se), vjerovati, čestitati, odgovoriti, smetati, telefonirati, obradovati se*.\n\n*Pomažem roditeljima. Čestitali smo im. Zahvalila sam kolegama.*',
      '**Dativ Plural** = Instrumental = Lokativ Plural: m./n. **-ima** (*prijateljima, selima*), kurze Maskulina **-ovima** (*gradovima*), f. und Maskulina auf -a **-ama** (*sestrama, komšijama*). Adjektive **-im(a)**. Pronomen: *nama, vama, njima (nam, vam, im)*.\n\n**Verben mit Dativ:** *dati, poslati, reći, pomoći, zahvaliti, vjerovati, čestitati, odgovoriti, smetati, telefonirati*.',
      '**Çoğul yönelme** = araç = bulunma çoğulu: er./nötr **-ima** (*prijateljima, selima*), kısa eril **-ovima** (*gradovima*), dişil ve -a ile biten eril **-ama** (*sestrama, komšijama*). Sıfatlar **-im(a)**. Zamirler: *nama, vama, njima (nam, vam, im)*.\n\n**Yönelme alan fiiller:** *dati, poslati, reći, pomoći, zahvaliti, vjerovati, čestitati, odgovoriti, smetati, telefonirati*.',
    ],
    rules: [
      ['-ima / -ama // -ima / -ama // -ima / -ama', 'prijateljima, gradovima, selima, sestrama, komšijama // prijateljima, gradovima, selima, sestrama, komšijama // prijateljima, gradovima, selima, sestrama, komšijama', [['Poslala sam razglednice svim prijateljima.', 'I sent postcards to all my friends. // Ich habe allen Freunden Postkarten geschickt. // Bütün arkadaşlarıma kartpostal gönderdim.']]],
      ['Verbs + dative // Verben + Dativ // Fiil + yönelme', 'pomoći, vjerovati, čestitati, zahvaliti, smetati // pomoći, vjerovati, čestitati, zahvaliti, smetati // pomoći, vjerovati, čestitati, zahvaliti, smetati', [['Ne vjerujem političarima.', 'I don’t trust politicians. // Ich traue Politikern nicht. // Politikacılara güvenmem.']]],
    ],
    mist: [
      ['Pomažem roditelje.', 'Pomažem roditeljima.', 'pomoći takes the dative. // pomoći verlangt Dativ. // pomoći yönelme hâli alır.'],
      ['komšijima', 'komšijama', 'Masculine nouns in -a decline like feminines in the plural. // Maskulina auf -a wie Feminina. // -a ile biten eril isimler çoğulda dişil gibi çekimlenir.'],
    ],
    x: [
      C('case_selection', 'Čestitam ___ na diplomi. (kolege) // Čestitam ___ na diplomi. // Čestitam ___ na diplomi.', ['kolegama', 'kolegima', 'kolege'], 0, { i: CASE }),
      Z('affix_exercise', 'Pomogli smo nov___ komšij___ .', ['im', 'ama'], 'We helped the new neighbours. // Wir haben den neuen Nachbarn geholfen. // Yeni komşulara yardım ettik.'),
      K('word_categorization', [['+ dative // + Dativ // + yönelme', ['zahvaliti', 'vjerovati', 'smetati']], ['+ accusative // + Akkusativ // + belirtme', ['vidjeti', 'zvati', 'posjetiti']]]),
    ],
    rel: ['bs-g-dative', 'bs-g-instrumental-plural', 'bs-g-locative-plural', 'bs-g-pronoun-clitics-full'],
  },
  {
    id: 'bs-g-pronoun-clitics-full', level: 'A2', cat: 'pronouns',
    t: 'Clitic order: Daj mi ga! // Reihenfolge der Klitika: Daj mi ga! // Klitik sırası: Daj mi ga!',
    e: [
      'Short (clitic) forms always stand in **second position** in the clause, in a fixed order:\n\n| 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|\n| **li** | auxiliary (sam, si, smo, ste, su, ću, ćeš… / bih…) | **dative** (mi, ti, mu, joj, nam, vam, im) | **accusative / genitive** (me, te, ga, je/ju, nas, vas, ih) | **se** | **je** (3rd sg. auxiliary) |\n\nExamples:\n- *Poslao **sam ti ga**.* (I sent it to you.)\n- *Da **li si mu ga** dao?* (Did you give it to him?)\n- *Dala **mu ga je**.* (She gave it to him.) – **je** comes last.\n- *Javio **mi se**.* (He got in touch with me.) – with **se**, the auxiliary **je** is normally dropped.\n- *Dat **ću joj ih** sutra.* (I’ll give them to her tomorrow.)\n\nThe feminine accusative *je* becomes **ju** before the auxiliary *je*: *Dao **ju je** sestri.* (Both *Dao sam joj je* and *Dao sam joj ju* are heard.)\n\nClitics never start a sentence: ~~*Mi ga pošalji*~~ → *Pošalji mi ga*.',
      'Klitika stehen an **zweiter Stelle** in fester Reihenfolge: **li – Hilfsverb – Dativ – Akkusativ/Genitiv – se – je**.\n\n*Poslao sam ti ga. Da li si mu ga dao? Dala mu ga je. Javio mi se.* (je fällt nach se meist weg). *je* (sie, Akk.) → **ju** vor dem Hilfsverb *je*: *Dao ju je sestri.* Klitika nie am Satzanfang.',
      'Klitikler cümlede **ikinci sırada** ve sabit sıradadır: **li – yardımcı fiil – yönelme – belirtme/tamlayan – se – je**.\n\n*Poslao sam ti ga. Da li si mu ga dao? Dala mu ga je. Javio mi se.* (se’den sonra je genelde düşer). Dişil *je* (onu) yardımcı fiil *je*’den önce **ju** olur: *Dao ju je sestri.* Klitikler cümleye başlamaz.',
    ],
    rules: [
      ['Dative before accusative // Dativ vor Akkusativ // Yönelme belirtmeden önce', 'mi ga, ti ih, joj ga, nam ih // mi ga, ti ih, joj ga, nam ih // mi ga, ti ih, joj ga, nam ih', [['Kad ćeš mi ih vratiti?', 'When will you give them back to me? // Wann gibst du sie mir zurück? // Onları bana ne zaman geri vereceksin?']]],
      ['je goes last // je steht am Ende // je en sona gelir', 'Dao mu ga je. Pokazala nam ih je. // Dao mu ga je. Pokazala nam ih je. // Dao mu ga je. Pokazala nam ih je.', [['Rekla mi je to jučer.', 'She told me that yesterday. // Sie hat es mir gestern gesagt. // Bunu bana dün söyledi.']]],
    ],
    mist: [
      ['Poslao sam ga ti.', 'Poslao sam ti ga.', 'Dative (ti) comes before accusative (ga). // Dativ vor Akkusativ. // Yönelme belirtmeden önce.'],
      ['Dao je mu ga.', 'Dao mu ga je.', 'je comes after the other clitics. // je kommt nach den anderen Klitika. // je diğer klitiklerden sonra gelir.'],
    ],
    x: [
      O('word_ordering', 'Order the words: “Did you send it to her?” // Ordne: „Hast du es ihr geschickt?“ // Sıralayın: “Onu ona gönderdin mi?”', 'Da li si joj ga poslao?'),
      C('correct_sentence_selection', WHICH, ['Vratio mi ih je.', 'Vratio je mi ih.', 'Vratio ih mi je.'], 0),
      I('grammar_correction', 'Correct the sentence: “Pokazala sam ga mu.” // Korrigiere den Satz. // Cümleyi düzeltin.', 'Pokazala sam mu ga.'),
    ],
    rel: ['bs-g-pronoun-clitics', 'bs-g-perfekat-word-order', 'bs-g-dative-accusative-order'],
  },
  {
    id: 'bs-g-reflexive-verbs-advanced', level: 'A2', cat: 'verbs',
    t: 'Reflexive verbs in the perfekat // Reflexive Verben im Perfekt // Perfekatta dönüşlü fiiller',
    e: [
      'Many everyday verbs need **se**: *osjećati se* (feel), *povrijediti se* (get hurt), *prehladiti se* (catch a cold), *oporaviti se* (recover), *posjeći se* (cut oneself), *razboljeti se* (fall ill), *bojati se* (be afraid), *smijati se* (laugh).\n\n**Position of se in the perfekat:** se follows the auxiliary (and the dative clitic):\n- *Povrijedio **sam se**.* / *Povrijedila **si se**?*\n- *Prehladili **smo se**.*\n- 3rd person singular: the auxiliary **je** is dropped after se: *Povrijedio **se**.* (“Povrijedio se je” is also heard colloquially.)\n- In questions: *Da li **si se** povrijedio? / Jesi li se povrijedio?*\n\n**Body parts** normally go without a possessive: *Slomio je **ruku*** (He broke his arm). With a reflexive verb, the dative shows the owner: *Posjekla sam **se** po prstu*, or *Boli **me** ruka*.\n\nSome verbs change meaning with se: *osjećati* (feel something) vs. *osjećati se* (feel + adverb): *Osjećam bol. / Osjećam se loše.*',
      'Viele Alltagsverben brauchen **se**: *osjećati se, povrijediti se, prehladiti se, oporaviti se, posjeći se, razboljeti se*.\n\n**Perfekt:** se nach dem Hilfsverb: *Povrijedio sam se.* 3. Sg.: **je** fällt weg: *Povrijedio se.* Fragen: *Jesi li se povrijedio?*\n\n**Körperteile** ohne Possessiv: *Slomio je ruku.* Bedeutungsunterschied: *Osjećam bol* (ich spüre Schmerz) / *Osjećam se loše* (ich fühle mich schlecht).',
      'Birçok günlük fiil **se** ister: *osjećati se, povrijediti se, prehladiti se, oporaviti se, posjeći se, razboljeti se*.\n\n**Perfekat:** se yardımcı fiilden sonra gelir: *Povrijedio sam se.* 3. tekil: **je** düşer: *Povrijedio se.* Soru: *Jesi li se povrijedio?*\n\n**Vücut bölümleri** iyeliksiz: *Slomio je ruku.* Anlam farkı: *Osjećam bol* (ağrı hissediyorum) / *Osjećam se loše* (kendimi kötü hissediyorum).',
    ],
    rules: [
      ['aux + se // Hilfsverb + se // yardımcı fiil + se', 'Prehladila sam se. Oporavili smo se. // Prehladila sam se. Oporavili smo se. // Prehladila sam se. Oporavili smo se.', [['Jesi li se već oporavio od gripe?', 'Have you recovered from the flu yet? // Hast du dich schon von der Grippe erholt? // Gripten iyileştin mi?']]],
      ['3rd sg.: se without je // 3. Sg.: se ohne je // 3. tekil: je’siz se', 'Razbolio se. Osjećala se loše. // Razbolio se. Osjećala se loše. // Razbolio se. Osjećala se loše.', [['Tarik se povrijedio na treningu.', 'Tarik got hurt at training. // Tarik hat sich beim Training verletzt. // Tarik antrenmanda sakatlandı.']]],
    ],
    mist: [
      ['Ja sam se osjećam bolje.', 'Osjećam se bolje.', 'Present tense: no auxiliary. // Präsens ohne Hilfsverb. // Şimdiki zamanda yardımcı fiil yok.'],
      ['Povrijedio sam svoju nogu.', 'Povrijedio sam nogu.', 'No possessive with body parts. // Kein Possessiv bei Körperteilen. // Vücut bölümlerinde iyelik yok.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Lejla se prehladila.', 'Lejla je se prehladila.', 'Lejla prehladila je se.'], 0),
      O('word_ordering', 'Order: “Have you hurt yourself?” // Ordne: „Hast du dich verletzt?“ // Sıralayın: “Yaralandın mı?”', 'Jesi li se povrijedio?'),
      Z('fill_blank', 'Kako ___ osjeća tvoj otac? — Bolje, oporavio ___ .', ['se', 'se'], 'How is your father feeling? — Better, he has recovered. // Wie fühlt sich dein Vater? — Besser, er hat sich erholt. // Baban nasıl? — Daha iyi, iyileşti.'),
    ],
    rel: ['bs-g-reflexive-verbs', 'bs-g-perfekat-word-order', 'bs-g-reflexive-verbs-emotions'],
  },
  {
    id: 'bs-g-trebati', level: 'A2', cat: 'verbs',
    t: 'trebati: need and should // trebati: brauchen und sollen // trebati: ihtiyaç ve gereklilik',
    e: [
      '**trebati** has three common patterns.\n\n**1. To need something** – the thing needed is the **subject**, the person is in the **dative**:\n- *Treba **mi** lijek.* (I need medicine.)\n- *Trebaju **mi** tablete.* (I need tablets – plural subject → trebaju.)\n- *Treba li **ti** pomoć?* (Do you need help?)\n- Colloquially also personal: *Trebam lijek.*\n\n**2. Should, personal** – trebati + infinitive or + da + present:\n- *Trebaš se odmoriti.* = *Trebaš da se odmoriš.*\n\n**3. Should, impersonal** – treba + da + present, or treba + infinitive:\n- *Treba da piješ puno vode.* (You should drink a lot of water.)\n- *Treba jesti voće.* (One should eat fruit.)\n\n**Past:**\n- need: *Trebao mi je doktor. Trebala mi je pomoć. Trebale su mi naočale.* (agrees with the thing!)\n- should: *Trebao sam ići.* (I should have gone / I was supposed to go.) *Trebalo je ići.* (impersonal)',
      '**trebati** hat drei Muster:\n\n**1. brauchen:** Sache = Subjekt, Person im **Dativ**: *Treba mi lijek. Trebaju mi tablete.* (umgangssprachlich auch *Trebam lijek*).\n\n**2. sollen, persönlich:** *Trebaš se odmoriti / Trebaš da se odmoriš.*\n\n**3. unpersönlich:** *Treba da piješ vode. Treba jesti voće.*\n\n**Vergangenheit:** *Trebala mi je pomoć* (kongruiert mit der Sache). *Trebao sam ići* (ich hätte gehen sollen). *Trebalo je ići.*',
      '**trebati** üç kalıpla kullanılır:\n\n**1. ihtiyaç:** şey **özne**, kişi **yönelme hâlinde**: *Treba mi lijek. Trebaju mi tablete.* (günlük dilde *Trebam lijek* de).\n\n**2. -meli, kişili:** *Trebaš se odmoriti / Trebaš da se odmoriš.*\n\n**3. kişisiz:** *Treba da piješ vode. Treba jesti voće.*\n\n**Geçmiş:** *Trebala mi je pomoć* (şeyle uyum). *Trebao sam ići* (gitmem gerekiyordu). *Trebalo je ići.*',
    ],
    rules: [
      ['Treba mi / Trebaju mi // Treba mi / Trebaju mi // Treba mi / Trebaju mi', 'Singular thing → treba; plural thing → trebaju. // Sache Sg. → treba, Pl. → trebaju. // Tekil şey → treba, çoğul → trebaju.', [['Trebaju nam nove stolice.', 'We need new chairs. // Wir brauchen neue Stühle. // Yeni sandalyelere ihtiyacımız var.']]],
      ['Treba da + present // Treba da + Präsens // Treba da + şimdiki zaman', 'Treba da ideš kući. = Trebaš ići kući. // Treba da ideš kući. = Trebaš ići kući. // Treba da ideš kući. = Trebaš ići kući.', [['Treba da se javiš mami.', 'You should call Mum. // Du solltest Mama anrufen. // Annene haber vermelisin.']]],
    ],
    mist: [
      ['Ja treba lijek.', 'Treba mi lijek. / Trebam lijek.', 'The person is in the dative (or trebam). // Person im Dativ (oder trebam). // Kişi yönelme hâlinde (ya da trebam).'],
      ['Treba mi tablete.', 'Trebaju mi tablete.', 'The verb agrees with the plural thing. // Verb kongruiert mit der Sache im Plural. // Fiil çoğul şeyle uyar.'],
    ],
    x: [
      C('tense_selection', '___ mi je tvoja pomoć. // ___ mi je tvoja pomoć. // ___ mi je tvoja pomoć.', ['Trebala', 'Trebao', 'Trebalo'], 0, { i: FORM, x: 'pomoć is feminine. // pomoć ist feminin. // pomoć dişildir.' }),
      C('case_selection', 'Treba li ___ nešto? (vi) // Treba li ___ nešto? // Treba li ___ nešto?', ['vam', 'vas', 'vi'], 0, { i: CASE }),
      I('sentence_transformation', 'Rewrite impersonally: “Trebaš spavati.” → “Treba da …” // Unpersönlich umformen. // Kişisiz yazın.', 'Treba da spavaš.'),
    ],
    rel: ['bs-g-modal-verbs', 'bs-g-should-treba', 'bs-g-dative'],
  },
  {
    id: 'bs-g-conditional-clauses-ako', level: 'A2', cat: 'syntax',
    t: 'Real conditions with ako // Reale Bedingungen mit ako // ako ile gerçek koşul',
    e: [
      '**ako** (if) introduces a **real** (possible) condition.\n\n| condition | result |\n|---|---|\n| Ako **imaš** temperaturu, | **uzmi** tabletu. (imperative) |\n| Ako **pada** kiša, | **ostajemo** kod kuće. (present) |\n| Ako **dođeš**, | **ići ćemo** u kino. (future) |\n| Ako **budeš imao** vremena, | **nazovi** me. (future II) |\n\n**Present vs. future II:** for the future, *ako* + **perfective present** is normal in speech (*Ako dođeš…*). With imperfective verbs and *biti/imati*, the **future II** (*budem, budeš… + participle*) sounds more natural: *Ako budeš imala vremena…, Ako bude padala kiša…*\n\n**Negative:** *Ako ne prođe za dva dana, idi doktoru.*\n\nThe *ako*-clause can come first (with a comma) or second (usually without): *Nazovi me ako budeš imao vremena.*\n\nUnreal conditions (*If I were rich…*) use **kad bi** / **da** – that comes at B1.',
      '**ako** (wenn/falls) = **reale** Bedingung: *Ako imaš temperaturu, uzmi tabletu. Ako dođeš, ići ćemo u kino.* Für Zukunft mit *biti/imati* oder imperfektiven Verben **Futur II**: *Ako budeš imao vremena, nazovi me.* Verneint: *Ako ne prođe …* Irreale Bedingungen (*kad bi, da*) → B1.',
      '**ako** (eğer/-se) **gerçek** koşul bildirir: *Ako imaš temperaturu, uzmi tabletu. Ako dođeš, ići ćemo u kino.* Gelecek için *biti/imati* ya da bitmemiş fiillerle **Futur II**: *Ako budeš imao vremena, nazovi me.* Olumsuz: *Ako ne prođe …* Gerçek dışı koşullar (*kad bi, da*) → B1.',
    ],
    rules: [
      ['ako + present // ako + Präsens // ako + şimdiki zaman', 'Ako želiš, idemo zajedno. // Ako želiš, idemo zajedno. // Ako želiš, idemo zajedno.', [['Ako stigneš ranije, sačekaj me ispred.', 'If you arrive earlier, wait for me in front. // Wenn du früher ankommst, warte vorne auf mich. // Erken varırsan beni önde bekle.']]],
      ['ako + future II // ako + Futur II // ako + Futur II', 'Ako budem mogao, doći ću. // Ako budem mogao, doći ću. // Ako budem mogao, doći ću.', [['Ako bude lijepo vrijeme, idemo na Trebević.', 'If the weather is nice, we’ll go to Trebević. // Wenn das Wetter schön ist, gehen wir auf den Trebević. // Hava güzel olursa Trebević’e gidiyoruz.']]],
    ],
    mist: [
      ['Ako ću imati vremena, doći ću.', 'Ako budem imao vremena, doći ću.', 'No future I after ako. // Kein Futur I nach ako. // ako’dan sonra Futur I kullanılmaz.'],
      ['Ne znam ako dolazi.', 'Ne znam da li dolazi.', '“whether” is da li, not ako. // „ob“ = da li. // “-ip -mediği” = da li.'],
    ],
    x: [
      C('tense_selection', 'Ako ___ kiša, ostat ćemo kod kuće. // Ako ___ kiša, ostat ćemo kod kuće. // Ako ___ kiša, ostat ćemo kod kuće.', ['bude padala', 'će padati', 'bi padala'], 0, { i: FORM }),
      M('word_matching', [['Ako si gladan,', 'jedi nešto.'], ['Ako ne znaš put,', 'pitaj nekoga.'], ['Ako budeš umoran,', 'odmori se.']], { i: 'Match the halves. // Ordne zu. // Eşleştirin.' }),
      I('translate_sentence', 'Translate: “If you have time, call me.” // Übersetze: „Wenn du Zeit hast, ruf mich an.“ // Çevirin: “Vaktin varsa beni ara.”', 'Ako imaš vremena, nazovi me.|Ako budeš imao vremena, nazovi me.|Ako budeš imala vremena, nazovi me.|Nazovi me ako imaš vremena.'),
    ],
    rel: ['bs-g-future-review', 'bs-g-imperative', 'bs-g-conditional-wishes'],
  },
  {
    id: 'bs-g-imperative-negative', level: 'A2', cat: 'verbs',
    t: 'Don’t …! Negative imperative // Nicht …! Verneinter Imperativ // Yapma! Olumsuz emir',
    e: [
      'There are two ways to say **“don’t”**:\n\n**1. nemoj / nemojmo / nemojte + infinitive** – works with any verb and is very common:\n- *Nemoj zaboraviti!* (Don’t forget!)\n- *Nemojte pušiti ovdje.* (Please don’t smoke here.)\n- *Nemojmo kasniti.* (Let’s not be late.)\n- Colloquially also *nemoj da* + present: *Nemoj da se ljutiš.*\n\n**2. ne + imperative of an imperfective verb:**\n- *Ne brini!* (Don’t worry!) *Ne zaboravljaj!* *Ne pušite!*\n\nWith a **perfective** imperative, *ne* sounds like a warning about an accident: *Ne padni!* (Careful, don’t fall!) *Ne zaboravi ključeve!* is an exception – it is very common.\n\nPolite signs often use the infinitive: *Ne pušiti. Ne dirati.* (Do not smoke. Do not touch.)',
      '**„Nicht …!“**: 1) **nemoj / nemojmo / nemojte + Infinitiv**: *Nemoj zaboraviti! Nemojte pušiti.* 2) **ne + Imperativ eines imperfektiven Verbs**: *Ne brini! Ne zaboravljaj!* Perfektiv + ne = Warnung: *Ne padni!* (Ausnahme: *Ne zaboravi …* ist üblich). Schilder: *Ne pušiti.*',
      '**“Yapma!”**: 1) **nemoj / nemojmo / nemojte + mastar**: *Nemoj zaboraviti! Nemojte pušiti.* 2) **ne + bitmemiş fiilin emri**: *Ne brini! Ne zaboravljaj!* Bitmiş fiil + ne = uyarı: *Ne padni!* (*Ne zaboravi …* yaygın bir istisnadır). Tabelalar: *Ne pušiti.*',
    ],
    rules: [
      ['nemoj + infinitive // nemoj + Infinitiv // nemoj + mastar', 'Nemoj ići! Nemojte se ljutiti! // Nemoj ići! Nemojte se ljutiti! // Nemoj ići! Nemojte se ljutiti!', [['Nemoj piti kafu na prazan stomak.', 'Don’t drink coffee on an empty stomach. // Trink keinen Kaffee auf nüchternen Magen. // Aç karnına kahve içme.']]],
      ['ne + imperfective // ne + imperfektiv // ne + bitmemiş', 'Ne plači! Ne vičite! // Ne plači! Ne vičite! // Ne plači! Ne vičite!', [['Ne brinite, sve će biti u redu.', 'Don’t worry, everything will be fine. // Machen Sie sich keine Sorgen, alles wird gut. // Merak etmeyin, her şey yoluna girecek.']]],
    ],
    mist: [
      ['Nemoj pij!', 'Nemoj piti! / Ne pij!', 'nemoj + infinitive. // nemoj + Infinitiv. // nemoj + mastar.'],
      ['Ne kupi to!', 'Nemoj to kupiti! / Ne kupuj to!', 'Use nemoj or the imperfective verb. // nemoj oder imperfektives Verb. // nemoj ya da bitmemiş fiil.'],
    ],
    x: [
      I('sentence_transformation', 'Make it negative: “Otvori prozor!” // Verneine. // Olumsuz yapın.', 'Nemoj otvoriti prozor!|Ne otvaraj prozor!|Nemoj otvarati prozor!'),
      Z('affix_exercise', 'Nemoj___ pušiti u sobi! (Vi)', ['te'], 'Don’t smoke in the room! // Rauchen Sie nicht im Zimmer! // Odada sigara içmeyin!'),
      C('correct_sentence_selection', WHICH, ['Ne brini za mene.', 'Ne pobrini za mene.', 'Nemoj brini za mene.'], 0),
    ],
    rel: ['bs-g-imperative', 'bs-g-aspect-pairs', 'bs-g-conditional-clauses-ako'],
  },
];
