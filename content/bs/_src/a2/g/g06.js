// A2 grammar topics for chapters 21–24
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-dative-accusative-order', level: 'A2', cat: 'pronouns',
    t: 'Dao sam joj ga: dative + accusative clitics // Dao sam joj ga: Dativ + Akkusativ-Klitika // Dao sam joj ga: yönelme + belirtme klitikleri',
    e: [
      'With verbs of giving, sending, showing, buying (*dati, poslati, pokazati, kupiti, pokloniti, reći, vratiti*) you often replace **both** objects by clitics. The order is fixed: **dative before accusative**.\n\n| full sentence | with clitics |\n|---|---|\n| Dao sam **Lejli** **cvijeće**. | Dao sam **joj ga**. |\n| Poslat ću **tebi** **pismo**. | Poslat ću **ti ga**. |\n| Kupili smo **djeci** **bicikle**. | Kupili smo **im ih**. |\n| Pokazala je **nama** **slike**. | Pokazala **nam ih je**. |\n\n**Position of the auxiliary:**\n- *sam, si, smo, ste, su, ću, ćeš …* come **before** the pronouns: *Dao **sam joj ga**. Dat **ću ti ga**.*\n- *je* (3rd sg. perfekat) comes **after** them: *Dao **joj ga je**.*\n\n**je / ju:** the feminine accusative *je* (her/it) may become **ju** to avoid *je je*: *Dao **mu ju je*** (He gave it [fem.] to him).\n\n**Questions:** *Jesi li **mu ga** dao? Da li **si joj ih** pokazala?*',
      'Bei *dati, poslati, pokazati, kupiti, pokloniti, reći* werden oft **beide** Objekte durch Klitika ersetzt: **Dativ vor Akkusativ**: *Dao sam joj ga. Poslat ću ti ga. Kupili smo im ih.* Hilfsverb *sam, ću …* davor, *je* danach: *Dao joj ga je.* *je* (sie, Akk.) → **ju** vor *je*: *Dao mu ju je.*',
      '*dati, poslati, pokazati, kupiti, pokloniti, reći* ile çoğu zaman **iki** nesne de klitikle değiştirilir: **önce yönelme, sonra belirtme**: *Dao sam joj ga. Poslat ću ti ga. Kupili smo im ih.* *sam, ću …* önce, *je* sonra: *Dao joj ga je.* Dişil *je* → *je*’den önce **ju**: *Dao mu ju je.*',
    ],
    rules: [
      ['Dative + accusative // Dativ + Akkusativ // Yönelme + belirtme', 'mi ga, ti je, mu ih, joj ga, nam ga, vam ih, im ga // mi ga, ti je, mu ih, joj ga, nam ga, vam ih, im ga // mi ga, ti je, mu ih, joj ga, nam ga, vam ih, im ga', [['Vratit ću ti ga sutra.', 'I’ll give it back to you tomorrow. // Ich gebe es dir morgen zurück. // Onu sana yarın geri vereceğim.']]],
      ['je at the end // je am Ende // je sonda', 'Rekla mu ga je. Pokazao nam ih je. // Rekla mu ga je. Pokazao nam ih je. // Rekla mu ga je. Pokazao nam ih je.', [['Ko ti ga je poklonio?', 'Who gave it to you? // Wer hat es dir geschenkt? // Onu sana kim hediye etti?']]],
    ],
    mist: [
      ['Dao sam ga joj.', 'Dao sam joj ga.', 'Dative first. // Dativ zuerst. // Önce yönelme.'],
      ['Joj ga dao sam.', 'Dao sam joj ga.', 'Clitics are never first. // Klitika nie am Anfang. // Klitikler başta olmaz.'],
    ],
    x: [
      O('word_ordering', 'Order: “She showed them to us.” // Ordne: „Sie hat sie uns gezeigt.“ // Sıralayın: “Onları bize gösterdi.”', 'Pokazala nam ih je.'),
      I('sentence_transformation', 'Replace both objects: “Kupit ću mami cvijeće.” // Beide Objekte ersetzen. // İki nesneyi de değiştirin.', 'Kupit ću joj ga.'),
      C('correct_sentence_selection', WHICH, ['Da li si mu ga vratio?', 'Da li si ga mu vratio?', 'Da li mu si ga vratio?'], 0),
    ],
    rel: ['bs-g-pronoun-clitics-full', 'bs-g-pronoun-clitics', 'bs-g-dative'],
  },
  {
    id: 'bs-g-verbal-nouns-intro', level: 'A2', cat: 'word-formation',
    t: 'Verbal nouns: čitanje, pisanje (intro) // Verbalsubstantive: čitanje, pisanje (Einführung) // Fiilden isimler: čitanje, pisanje (giriş)',
    e: [
      'A **verbal noun** (glagolska imenica) names an action, like English *reading, writing* or German *das Lesen*. It is **neuter** and ends in **-nje** (sometimes **-će**).\n\n**Formation:** take the passive participle stem (often = infinitive without *-ti*) and add **-nje**:\n\n| verb | verbal noun |\n|---|---|\n| čitati | čita**nje** (reading) |\n| pisati | pisa**nje** (writing) |\n| pjevati | pjeva**nje** (singing) |\n| kuhati | kuha**nje** (cooking) |\n| učiti | uče**nje** (learning) |\n| raditi | rađe**nje** (doing) |\n| piti | pi**će** (drink) / pije**nje** (drinking) |\n\nVerbs in **-iti** change the consonant before *-enje*, like the passive participle: *učiti → učenje, nositi → nošenje, voziti → vožnja/voženje, slaviti → slavljenje*.\n\nThey decline like *selo*: *Volim kuhanje. Bavim se pjevanjem. O učenju jezika…*',
      'Ein **Verbalsubstantiv** benennt eine Handlung (das Lesen). Es ist **Neutrum** auf **-nje** (manchmal **-će**): *čitanje, pisanje, pjevanje, kuhanje, učenje*. Bei *-iti* Konsonantenwechsel: *nositi → nošenje, slaviti → slavljenje*. Dekliniert wie *selo*: *Bavim se pjevanjem.*',
      '**Fiilden isim** bir eylemi adlandırır (okuma). **Nötr** cinstir ve **-nje** (bazen **-će**) ile biter: *čitanje, pisanje, pjevanje, kuhanje, učenje*. *-iti* fiillerinde ünsüz değişimi: *nositi → nošenje, slaviti → slavljenje*. *selo* gibi çekimlenir: *Bavim se pjevanjem.*',
    ],
    rules: [
      ['-ati → -anje // -ati → -anje // -ati → -anje', 'čitati → čitanje, plesati → plesanje // čitati → čitanje, plesati → plesanje // čitati → čitanje, plesati → plesanje', [['Plivanje je najzdraviji sport.', 'Swimming is the healthiest sport. // Schwimmen ist der gesündeste Sport. // Yüzme en sağlıklı spordur.']]],
      ['-iti → -enje // -iti → -enje // -iti → -enje', 'učiti → učenje, nositi → nošenje, slaviti → slavljenje // učiti → učenje, nositi → nošenje, slaviti → slavljenje // učiti → učenje, nositi → nošenje, slaviti → slavljenje', [['Učenje jezika traje dugo.', 'Learning a language takes a long time. // Eine Sprache zu lernen dauert lange. // Dil öğrenmek uzun sürer.']]],
    ],
    mist: [
      ['učinje', 'učenje', '-iti verbs → -enje. // -iti-Verben → -enje. // -iti fiilleri → -enje.'],
      ['Volim čitati knjiga.', 'Volim čitati knjige. / Volim čitanje knjiga.', 'After a verbal noun the object goes into the genitive. // Nach Verbalsubstantiv Objekt im Genitiv. // Fiilden isimden sonra nesne tamlayan hâlinde.'],
    ],
    x: [
      Z('affix_exercise', 'pjevati → pjeva___ ; učiti → uč___', ['nje', 'enje'], 'singing; learning // Singen; Lernen // şarkı söyleme; öğrenme'),
      M('word_matching', [['kuhati', 'kuhanje'], ['plivati', 'plivanje'], ['slaviti', 'slavljenje']], { i: 'Match verb and verbal noun. // Verb und Verbalsubstantiv zuordnen. // Fiil ve fiilden ismi eşleştirin.' }),
      C('case_selection', 'Bavim se ___ . (pjevanje) // Bavim se ___ . // Bavim se ___ .', ['pjevanjem', 'pjevanje', 'pjevanju'], 0, { i: CASE }),
    ],
    rel: ['bs-g-verbal-nouns', 'bs-g-noun-gender', 'bs-g-verb-baviti-se'],
  },
  {
    id: 'bs-g-verbal-nouns', level: 'A2', cat: 'word-formation',
    t: 'Verbal nouns in use: korištenje, skrolanje // Verbalsubstantive im Gebrauch // Kullanımda fiilden isimler',
    e: [
      'Verbal nouns are very common in **news, instructions and signs**, where they make texts short and neutral:\n\n- *Pušenje zabranjeno.* (Smoking prohibited.)\n- *Zabranjeno parkiranje.* (No parking.)\n- *Korištenje mobitela za vrijeme vožnje je opasno.* (Using a phone while driving is dangerous.)\n- *Čišćenje rijeka počinje u subotu.* (The river clean-up starts on Saturday.)\n\n**The object goes into the genitive:** *čitati novine → čitanje **novina**; koristiti mobitel → korištenje **mobitela**; gledati televiziju → gledanje **televizije***.\n\n**Aspect:** verbal nouns are usually made from **imperfective** verbs (*kupovanje, ne kupljenje*). A few perfective ones are fixed nouns: *otkriće* (discovery), *uzbuđenje* (excitement), *iznenađenje* (surprise).\n\n**Comparison with Turkish and German:** like Turkish *-me/-ma* (*okuma, yüzme*) and German *das + Infinitiv* (*das Lesen*).',
      'Verbalsubstantive sind typisch für **Nachrichten, Anleitungen, Schilder**: *Pušenje zabranjeno. Korištenje mobitela je opasno.* Objekt im **Genitiv**: *čitanje novina, gledanje televizije*. Meist von **imperfektiven** Verben; einige perfektive sind feste Nomen: *otkriće, iznenađenje*.',
      'Fiilden isimler **haber, talimat ve tabelalarda** çok yaygındır: *Pušenje zabranjeno. Korištenje mobitela je opasno.* Nesne **tamlayan** hâlinde: *čitanje novina, gledanje televizije*. Çoğunlukla **bitmemiş** fiillerden yapılır; bazı bitmiş fiillerden olanlar kalıplaşmış isimlerdir: *otkriće, iznenađenje*.',
    ],
    rules: [
      ['Object → genitive // Objekt → Genitiv // Nesne → tamlayan', 'pisanje pisma, učenje jezika, gledanje filmova // pisanje pisma, učenje jezika, gledanje filmova // pisanje pisma, učenje jezika, gledanje filmova', [['Odvajanje otpada nije teško.', 'Separating waste isn’t hard. // Mülltrennung ist nicht schwer. // Atıkları ayırmak zor değil.']]],
    ],
    mist: [
      ['gledanje televizija', 'gledanje televizije', 'Genitive after the verbal noun. // Genitiv nach dem Verbalsubstantiv. // Fiilden isimden sonra tamlayan.'],
    ],
    x: [
      C('case_selection', 'Učenje ___ je zabavno. (jezici) // Učenje ___ je zabavno. // Učenje ___ je zabavno.', ['jezika', 'jezike', 'jezicima'], 0, { i: CASE }),
      I('sentence_transformation', 'Make a sign with a verbal noun: “Ovdje se ne smije pušiti.” → “… zabranjeno.” // Schild mit Verbalsubstantiv. // Fiilden isimle tabela yapın.', 'Pušenje zabranjeno.|Pušenje je zabranjeno.'),
      K('word_categorization', [['verbal noun // Verbalsubstantiv // fiilden isim', ['skrolanje', 'kupovanje', 'parkiranje']], ['other noun // anderes Nomen // diğer isim', ['ekran', 'prodavnica', 'auto']]]),
    ],
    rel: ['bs-g-verbal-nouns-intro', 'bs-g-genitive', 'bs-g-impersonal-se'],
  },
  {
    id: 'bs-g-relative-koji', level: 'A2', cat: 'syntax',
    t: 'koji in all cases // koji in allen Fällen // Tüm hâllerde koji',
    e: [
      '**koji** declines like an adjective (like *moj*). Its **gender and number** come from the noun before it; its **case** comes from its role in the relative clause. Prepositions go **in front of** koji.\n\n| case | masc./neut. sg. | fem. sg. | plural |\n|---|---|---|---|\n| N | koji / koje | koja | koji, koje, koja |\n| G | kojeg(a) | koje | kojih |\n| D/L | kojem(u) | kojoj | kojim(a) |\n| A | koji (inanim.) / kojeg (anim.) / koje | koju | koje, koja |\n| I | kojim | kojom | kojim(a) |\n\nExamples:\n- *Grad **u kojem** živim je mali.* (L)\n- *Djevojka **s kojom** radim je iz Mostara.* (I)\n- *Prijatelj **kojem** sam pisao nije odgovorio.* (D)\n- *Knjiga **bez koje** ne mogu …* (G)\n- *Ljudi **o kojima** pričaš …* (L pl.)\n\nIn colloquial speech, **što** (invariable) also introduces relative clauses about things: *Knjiga što sam je kupio…* At A2, use **koji**.',
      '**koji** wird wie ein Adjektiv dekliniert: **Genus/Numerus** vom Bezugswort, **Fall** aus der Funktion im Relativsatz, Präposition davor: *u kojem živim, s kojom radim, kojem sam pisao, o kojima pričaš*. Umgangssprachlich auch *što*.',
      '**koji** sıfat gibi çekimlenir: **cins/sayı** önceki isimden, **hâl** ilgi cümlesindeki görevden gelir; edat önde: *u kojem živim, s kojom radim, kojem sam pisao, o kojima pričaš*. Günlük dilde *što* da kullanılır.',
    ],
    rules: [
      ['Preposition + koji // Präposition + koji // Edat + koji', 'u kojem, s kojom, o kojima, bez koje // u kojem, s kojom, o kojima, bez koje // u kojem, s kojom, o kojima, bez koje', [['To je kafić u koji idemo svake subote.', 'That’s the café we go to every Saturday. // Das ist das Café, in das wir jeden Samstag gehen. // Her cumartesi gittiğimiz kafe bu.']]],
    ],
    mist: [
      ['Žena s koja radim …', 'Žena s kojom radim …', 's + instrumental → kojom. // s + Instrumental → kojom. // s + araç → kojom.'],
      ['Grad u koji živim …', 'Grad u kojem živim …', 'Location → locative. // Ort → Lokativ. // Yer → bulunma.'],
    ],
    x: [
      C('case_selection', 'To su ljudi ___ sam ti pričala. // To su ljudi ___ sam ti pričala. // To su ljudi ___ sam ti pričala.', ['o kojima', 'o kojim', 'o koje'], 0, { i: CASE }),
      C('case_selection', 'Imam brata ___ se uvijek mogu osloniti. // Imam brata ___ se uvijek mogu osloniti. // Imam brata ___ se uvijek mogu osloniti.', ['na kojeg', 'na kojem', 'na koji'], 0, { i: CASE }),
      I('sentence_transformation', 'Join with koji: “To je stan. U stanu sam živjela pet godina.” // Mit koji verbinden. // koji ile birleştirin.', 'To je stan u kojem sam živjela pet godina.|To je stan u kojem sam pet godina živjela.'),
    ],
    rel: ['bs-g-relative-koji-intro', 'bs-g-adjective-declension', 'bs-g-cases-overview'],
  },
  {
    id: 'bs-g-impersonal-se', level: 'A2', cat: 'verbs',
    t: 'Impersonal se: Ovdje se ne puši // Unpersönliches se: Ovdje se ne puši // Kişisiz se: Ovdje se ne puši',
    e: [
      '**se + verb in the 3rd person** describes what people do in general, rules or customs – like English *one / you / people*, German *man*, Turkish *-ilir / -ınır*.\n\n**1. Without a noun:** verb in 3rd sg.\n- *Ovdje se ne puši.* (No smoking here.)\n- *Kako se ide do stanice?* (How do you get to the station?)\n- *Kako se kaže … na bosanskom?*\n\n**2. With a noun:** the verb agrees with the noun (passive meaning)\n- *Kahva **se pije** polako.* (Coffee is drunk slowly.)\n- *Cvjetovi **se ne beru**.* (Flowers are not picked.)\n\n**3. With modal verbs:** *Ovdje se **ne smije** kupati. Tu se **može** parkirati. Ovo se **mora** uraditi danas.*\n\n**4. Past and future:**\n- past: neuter singular: *Pjeva**lo** se i plesa**lo** do jutra.*\n- future: *Sutra će se raditi do osam.*',
      '**se + 3. Person** = „man“, Regeln, Bräuche: *Ovdje se ne puši. Kako se kaže …?* Mit Nomen kongruiert das Verb: *Kahva se pije polako; Cvjetovi se ne beru.* Mit Modalverb: *Ovdje se ne smije kupati.* Vergangenheit: Neutrum Sg.: *Pjevalo se do jutra.*',
      '**se + 3. şahıs** = genel davranış, kural, gelenek (“-ilir”): *Ovdje se ne puši. Kako se kaže …?* İsimle fiil uyar: *Kahva se pije polako; Cvjetovi se ne beru.* Kip fiiliyle: *Ovdje se ne smije kupati.* Geçmiş: nötr tekil: *Pjevalo se do jutra.*',
    ],
    rules: [
      ['se + 3rd sg. // se + 3. Sg. // se + 3. tekil', 'Ovdje se dobro jede. // Ovdje se dobro jede. // Ovdje se dobro jede.', [['U Bosni se izuva cipele u kući.', 'In Bosnia people take off their shoes in the house. // In Bosnien zieht man im Haus die Schuhe aus. // Bosna’da evde ayakkabı çıkarılır.']]],
      ['Agreement with the noun // Kongruenz mit dem Nomen // İsimle uyum', 'Karte se kupuju na kiosku. // Karte se kupuju na kiosku. // Karte se kupuju na kiosku.', [['Ćevapi se jedu sa somunom i lukom.', 'Ćevapi are eaten with somun bread and onion. // Ćevapi isst man mit Somun und Zwiebeln. // Ćevapi somun ve soğanla yenir.']]],
    ],
    mist: [
      ['Ovdje se ne smijemo pušiti.', 'Ovdje se ne smije pušiti.', 'Impersonal → 3rd sg. // Unpersönlich → 3. Sg. // Kişisiz → 3. tekil.'],
      ['Karte se kupuje na kiosku.', 'Karte se kupuju na kiosku.', 'Agrees with plural karte. // Kongruenz mit karte (Pl.). // Çoğul karte ile uyum.'],
    ],
    x: [
      C('tense_selection', 'Na svadbi se ___ do jutra. // Na svadbi se ___ do jutra. // Na svadbi se ___ do jutra.', ['plesalo', 'plesali', 'plesao'], 0, { i: FORM }),
      Z('verb_conjugation', 'Pita se ___ (jesti) rukama.', ['jede'], 'Pita is eaten with your hands. // Pita isst man mit den Händen. // Börek elle yenir.', { i: FORM }),
      I('translate_sentence', 'Translate: “How do you say ‘tree’ in Bosnian?” // Übersetze: „Wie sagt man ‚Baum‘ auf Bosnisch?“ // Çevirin: “Boşnakçada ‘ağaç’ nasıl denir?”', 'Kako se kaže „tree“ na bosanskom?|Kako se kaže tree na bosanskom?|Kako se na bosanskom kaže „tree“?'),
    ],
    rel: ['bs-g-impersonal-sentences', 'bs-g-reflexive-verbs', 'bs-g-should-treba'],
  },
  {
    id: 'bs-g-should-treba', level: 'A2', cat: 'verbs',
    t: 'Advice: treba, trebalo bi, trebao bi // Ratschläge: treba, trebalo bi, trebao bi // Tavsiye: treba, trebalo bi, trebao bi',
    e: [
      'To say what **should** be done, Bosnian uses *trebati* in three degrees of directness:\n\n| form | meaning | example |\n|---|---|---|\n| **treba** + inf. / **treba da** + present | general rule: one should | *Treba odvajati otpad. Treba da štedimo vodu.* |\n| **ne treba** | one shouldn’t / there’s no need | *Ne treba kupovati plastične flaše.* |\n| **trebalo bi** + inf. / **da** | softer advice (conditional) | *Trebalo bi više šetati.* |\n| **trebao / trebala bih, bi …** | personal advice (conditional) | *Ti bi trebao manje raditi.* |\n| **trebao sam** + inf. | past: I should have | *Trebala sam te poslušati.* |\n\nNote the difference: *ne treba* = it’s not necessary / you shouldn’t; *ne smije se* = it’s forbidden.\n\n*Trebao/trebala bi* agrees with the person: *Ona bi trebala odmoriti. Vi biste trebali probati ćevape.*',
      '*trebati* für Ratschläge: **treba** + Inf. / **treba da** (allgemein), **ne treba** (nicht nötig / sollte nicht), **trebalo bi** (weicher), **trebao/trebala bi** (persönlich): *Ti bi trebao manje raditi.* Vergangenheit: *Trebala sam te poslušati* (ich hätte … sollen). *ne treba* ≠ *ne smije se* (verboten).',
      'Tavsiye için *trebati*: **treba** + mastar / **treba da** (genel), **ne treba** (gerek yok / yapılmamalı), **trebalo bi** (daha yumuşak), **trebao/trebala bi** (kişisel): *Ti bi trebao manje raditi.* Geçmiş: *Trebala sam te poslušati* (dinlemem gerekirdi). *ne treba* ≠ *ne smije se* (yasak).',
    ],
    rules: [
      ['Softer: trebalo bi // Weicher: trebalo bi // Daha yumuşak: trebalo bi', 'Trebalo bi ići ranije spavati. // Trebalo bi ići ranije spavati. // Trebalo bi ići ranije spavati.', [['Trebalo bi da se javiš baki.', 'You should call Grandma. // Du solltest Oma anrufen. // Büyükannene haber vermelisin.']]],
      ['Personal: trebao/trebala bi // Persönlich: trebao/trebala bi // Kişisel: trebao/trebala bi', 'Ti bi trebala odmoriti. // Ti bi trebala odmoriti. // Ti bi trebala odmoriti.', [['Vi biste trebali posjetiti Mostar.', 'You should visit Mostar. // Sie sollten Mostar besuchen. // Mostar’ı ziyaret etmelisiniz.']]],
    ],
    mist: [
      ['Ti trebalo bi odmoriti.', 'Ti bi trebao/trebala odmoriti.', 'Personal advice: bi + trebao/trebala. // Persönlich: bi + trebao/trebala. // Kişisel: bi + trebao/trebala.'],
      ['Ne treba se pušiti ovdje. (meaning forbidden)', 'Ne smije se pušiti ovdje.', 'For prohibitions use ne smije se. // Für Verbote ne smije se. // Yasak için ne smije se.'],
    ],
    x: [
      C('tense_selection', 'Lejla, ti bi ___ više spavati. // Lejla, ti bi ___ više spavati. // Lejla, ti bi ___ više spavati.', ['trebala', 'trebao', 'trebalo'], 0, { i: FORM }),
      I('sentence_transformation', 'Make it softer: “Treba štedjeti struju.” // Weicher machen. // Yumuşatın.', 'Trebalo bi štedjeti struju.|Trebalo bi da štedimo struju.'),
      C('correct_sentence_selection', 'The sign says swimming is forbidden. Which sentence? // Das Schild sagt: Baden verboten. Welcher Satz? // Tabela yüzmenin yasak olduğunu söylüyor. Hangi cümle?', ['Ovdje se ne smije kupati.', 'Ovdje ne treba kupati.', 'Ovdje bi se trebalo kupati.'], 0),
    ],
    rel: ['bs-g-trebati', 'bs-g-conditional-wishes', 'bs-g-impersonal-se'],
  },
  {
    id: 'bs-g-reflexive-verbs-emotions', level: 'A2', cat: 'verbs',
    t: 'Emotion verbs with se: radujem se, bojim se // Gefühlsverben mit se: radujem se, bojim se // se ile duygu fiilleri: radujem se, bojim se',
    e: [
      'Many verbs of feeling are **reflexive** and require a **fixed case or preposition**:\n\n| verb | + | example |\n|---|---|---|\n| radovati se (look forward, be glad) | **dative** | *Radujem se **ljetu**.* |\n| bojati se (be afraid) | **genitive** | *Bojim se **pasa**.* |\n| sjećati se (remember) | **genitive** | *Sjećam se **tog dana**.* |\n| stidjeti se (be ashamed) | **genitive** | *Stidim se **svoje greške**.* |\n| ljutiti se (be angry) | **na + accusative** | *Ljutim se **na brata**.* |\n| brinuti se (worry) | **za + acc.** / **o + loc.** | *Brinem se **za djecu**.* |\n| nadati se (hope) | **da** / **dative** | *Nadam se **da** ćeš doći.* |\n| zaljubiti se (fall in love) | **u + accusative** | *Zaljubio se **u nju**.* |\n\n**Past:** *Radovala sam se, bojao sam se* – se follows the auxiliary; in the 3rd sg. *je* is dropped: *Naljutio se.*\n\n**Imperative:** *Ne brini se! Nemoj se ljutiti!*',
      'Viele Gefühlsverben sind reflexiv mit festem Fall: *radovati se* + Dativ (sich freuen auf/über), *bojati se, sjećati se, stidjeti se* + Genitiv, *ljutiti se na* + Akk., *brinuti se za* + Akk., *nadati se da*, *zaljubiti se u* + Akk. Perfekt: *Radovala sam se; Naljutio se.*',
      'Birçok duygu fiili dönüşlüdür ve sabit hâl ister: *radovati se* + yönelme, *bojati se, sjećati se, stidjeti se* + tamlayan, *ljutiti se na* + belirtme, *brinuti se za* + belirtme, *nadati se da*, *zaljubiti se u* + belirtme. Perfekat: *Radovala sam se; Naljutio se.*',
    ],
    rules: [
      ['bojati se / sjećati se + genitive // + Genitiv // + tamlayan', 'Bojim se visine. Sjećaš li se mene? // Bojim se visine. Sjećaš li se mene? // Bojim se visine. Sjećaš li se mene?', [['Djeca se boje mraka.', 'Children are afraid of the dark. // Kinder haben Angst vor der Dunkelheit. // Çocuklar karanlıktan korkar.']]],
      ['radovati se + dative // + Dativ // + yönelme', 'Radujemo se vašem dolasku. // Radujemo se vašem dolasku. // Radujemo se vašem dolasku.', [['Baka se obradovala našem pozivu.', 'Grandma was glad of our call. // Oma hat sich über unseren Anruf gefreut. // Büyükanne aramamıza sevindi.']]],
    ],
    mist: [
      ['Bojim se pse.', 'Bojim se pasa.', 'bojati se + genitive. // + Genitiv. // + tamlayan.'],
      ['Radujem se na ljeto.', 'Radujem se ljetu.', 'radovati se + dative, no preposition. // + Dativ, ohne Präposition. // + yönelme, edatsız.'],
    ],
    x: [
      C('case_selection', 'Sjećam se ___ . (naša prva šetnja) // Sjećam se ___ . // Sjećam se ___ .', ['naše prve šetnje', 'našu prvu šetnju', 'našoj prvoj šetnji'], 0, { i: CASE }),
      C('case_selection', 'Ljutiš li se ___ ? (ja) // Ljutiš li se ___ ? // Ljutiš li se ___ ?', ['na mene', 'meni', 'mene'], 0, { i: CASE }),
      M('word_matching', [['bojati se', 'visine'], ['radovati se', 'odmoru'], ['ljutiti se', 'na šefa']], { i: 'Match verb and complement. // Verb und Ergänzung zuordnen. // Fiil ve tümleci eşleştirin.' }),
    ],
    rel: ['bs-g-reflexive-verbs', 'bs-g-reflexive-verbs-advanced', 'bs-g-dative-experiencer'],
  },
  {
    id: 'bs-g-dative-experiencer', level: 'A2', cat: 'cases',
    t: 'Žao mi je, hladno mi je: the dative of feeling // Žao mi je, hladno mi je: Dativ des Empfindens // Žao mi je, hladno mi je: duygu bildiren yönelme hâli',
    e: [
      'Many physical and emotional states are expressed **impersonally**: the person who feels is in the **dative**, the verb is **je** (3rd sg.), and the state is an adverb in **-o** (or *žao*, *drago*).\n\n| | English | German | Turkish |\n|---|---|---|---|\n| *Hladno **mi** je.* | I’m cold. | Mir ist kalt. | Üşüyorum. |\n| *Vruće **ti** je?* | Are you hot? | Ist dir heiß? | Sıcakladın mı? |\n| *Dosadno **nam** je.* | We’re bored. | Uns ist langweilig. | Sıkıldık. |\n| *Žao **mu** je.* | He’s sorry. | Es tut ihm leid. | Üzgün. |\n| *Drago **joj** je.* | She’s glad. | Sie freut sich. | Memnun. |\n| ***Djeci** je teško.* | It’s hard for the kids. | Den Kindern fällt es schwer. | Çocuklar zorlanıyor. |\n\n**Past:** *Bilo **mi** je hladno.* (always *bilo*, neuter) – **Future:** *Bit će **ti** lakše.*\n\n**nedostajati (to miss)** works “the other way round”: the **missed** person/thing is the **subject**, the one who misses is in the dative: *Nedostaješ **mi*** (I miss you – lit. “you are missing to me”), *Nedostaju **mi** prijatelji.*\n\nCompare with *sviđati se*: *Sviđa **mi** se Sarajevo.*',
      'Viele Zustände sind **unpersönlich**: Person im **Dativ** + **je** + Adverb auf **-o**: *Hladno mi je. Dosadno nam je. Žao mu je. Drago joj je.* Vergangenheit: *Bilo mi je hladno.* Futur: *Bit će ti lakše.* **nedostajati**: das Vermisste ist Subjekt: *Nedostaješ mi. Nedostaju mi prijatelji.* (wie *sviđati se*).',
      'Birçok durum **kişisizdir**: kişi **yönelme hâlinde** + **je** + **-o** zarfı: *Hladno mi je. Dosadno nam je. Žao mu je. Drago joj je.* Geçmiş: *Bilo mi je hladno.* Gelecek: *Bit će ti lakše.* **nedostajati**: özlenen şey öznedir: *Nedostaješ mi. Nedostaju mi prijatelji.* (*sviđati se* gibi).',
    ],
    rules: [
      ['Dative + je + -o // Dativ + je + -o // Yönelme + je + -o', 'Vruće mi je. Bilo nam je dosadno. // Vruće mi je. Bilo nam je dosadno. // Vruće mi je. Bilo nam je dosadno.', [['Baki je hladno, zatvori prozor.', 'Grandma is cold, close the window. // Oma ist kalt, mach das Fenster zu. // Büyükanne üşüyor, pencereyi kapat.']]],
      ['nedostajati: subject = missed // nedostajati: Subjekt = vermisst // nedostajati: özne = özlenen', 'Nedostaješ mi. Nedostaje mi more. // Nedostaješ mi. Nedostaje mi more. // Nedostaješ mi. Nedostaje mi more.', [['Jako su nam nedostajali.', 'We missed them a lot. // Sie haben uns sehr gefehlt. // Onları çok özledik.']]],
    ],
    mist: [
      ['Ja sam hladno.', 'Hladno mi je.', 'Use the dative construction. // Dativkonstruktion. // Yönelme yapısını kullanın.'],
      ['Ja nedostajem tebe.', 'Nedostaješ mi.', 'The missed person is the subject. // Das Vermisste ist Subjekt. // Özlenen kişi öznedir.'],
    ],
    x: [
      C('case_selection', '___ je žao što nisi došao. (mi, plural: we) // ___ je žao što nisi došao. // ___ je žao što nisi došao.', ['Nama', 'Mi', 'Nas'], 0, { i: CASE }),
      I('sentence_transformation', 'Put into the past: “Dosadno mi je.” // In die Vergangenheit. // Geçmişe koyun.', 'Bilo mi je dosadno.'),
      I('translate_sentence', 'Translate: “I miss my friends.” // Übersetze: „Mir fehlen meine Freunde.“ // Çevirin: “Arkadaşlarımı özlüyorum.”', 'Nedostaju mi prijatelji.|Nedostaju mi moji prijatelji.|Nedostaju mi svoji prijatelji.'),
    ],
    rel: ['bs-g-dative', 'bs-g-voljeti-svidjeti', 'bs-g-reflexive-verbs-emotions'],
  },
];
