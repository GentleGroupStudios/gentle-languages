// A2 grammar topics for chapters 17–20
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-modal-verbs-past', level: 'A2', cat: 'verbs',
    t: 'Modal verbs in the past // Modalverben in der Vergangenheit // Geçmişte kip fiilleri',
    e: [
      'Modal verbs form the **perfekat** like other verbs (auxiliary + l-participle) and are followed by an **infinitive**:\n\n| infinitive | m. | f. | pl. |\n|---|---|---|---|\n| morati (must) | morao | morala | morali |\n| moći (can) | **mogao** | **mogla** | mogli |\n| htjeti (want) | **htio** | **htjela** | htjeli |\n| smjeti (may) | **smio** | **smjela** | smjeli |\n| trebati (should) | trebao | trebala | trebali |\n\n- *Morala sam raditi do osam.* (I had to work until eight.)\n- *Nisam mogao spavati.* (I couldn’t sleep.)\n- *Htjeli smo ići na more.* (We wanted to go to the sea.)\n- *Djeca nisu smjela izlaziti.* (The children weren’t allowed out.)\n\n**Negative:** nisam / nisi / nije … + participle: *Nisam htjela doći.*\n\n**Questions:** *Jesi li mogao doći? / Da li si mogao doći?*\n\nNote: *trebao sam* often means “I should have / I was supposed to”: *Trebao sam te nazvati.*',
      'Modalverben bilden das **Perfekt** normal + **Infinitiv**: *morao/morala, mogao/mogla, htio/htjela, smio/smjela, trebao/trebala*.\n\n*Morala sam raditi. Nisam mogao spavati. Htjeli smo ići na more. Djeca nisu smjela izlaziti.*\n\n*Trebao sam te nazvati* = Ich hätte dich anrufen sollen.',
      'Kip fiilleri **perfekatı** normal yapar + **mastar**: *morao/morala, mogao/mogla, htio/htjela, smio/smjela, trebao/trebala*.\n\n*Morala sam raditi. Nisam mogao spavati. Htjeli smo ići na more. Djeca nisu smjela izlaziti.*\n\n*Trebao sam te nazvati* = Seni aramam gerekirdi.',
    ],
    rules: [
      ['Irregular participles // Unregelmäßige Partizipien // Düzensiz ortaçlar', 'moći → mogao, mogla; htjeti → htio, htjela; smjeti → smio, smjela // moći → mogao, mogla; htjeti → htio, htjela; smjeti → smio, smjela // moći → mogao, mogla; htjeti → htio, htjela; smjeti → smio, smjela', [['Htio sam ti reći, ali nisam mogao.', 'I wanted to tell you, but I couldn’t. // Ich wollte es dir sagen, konnte aber nicht. // Sana söylemek istedim ama söyleyemedim.']]],
    ],
    mist: [
      ['Ja sam možeo doći.', 'Mogao sam doći.', 'Participle of moći is mogao. // Partizip von moći ist mogao. // moći’nin ortacı mogao.'],
      ['Morala sam da radim.', 'Morala sam raditi. (also: morala sam da radim – colloquial)', 'Both are used; the infinitive is more standard in Bosnian. // Beides üblich; Infinitiv ist standardnäher. // İkisi de kullanılır; mastar daha standarttır.'],
    ],
    x: [
      C('tense_selection', 'Jučer (mi) nismo ___ izaći zbog kiše. // Jučer (mi) nismo ___ izaći zbog kiše. // Jučer (mi) nismo ___ izaći zbog kiše.', ['mogli', 'mogle', 'moći'], 0, { i: FORM }),
      Z('verb_conjugation', 'Selma je ___ (htjeti) studirati u Beču.', ['htjela'], 'Selma wanted to study in Vienna. // Selma wollte in Wien studieren. // Selma Viyana’da okumak istedi.', { i: FORM }),
      M('word_matching', [['moći', 'mogla'], ['htjeti', 'htjela'], ['smjeti', 'smjela']], { i: 'Match infinitive and feminine participle. // Infinitiv und feminines Partizip zuordnen. // Mastar ve dişil ortacı eşleştirin.' }),
    ],
    rel: ['bs-g-modal-verbs', 'bs-g-perfekat', 'bs-g-trebati'],
  },
  {
    id: 'bs-g-relative-koji-intro', level: 'A2', cat: 'syntax',
    t: 'Relative clauses with koji (intro) // Relativsätze mit koji (Einführung) // koji ile ilgi cümleleri (giriş)',
    e: [
      '**koji, koja, koje** (who, which, that) introduces a relative clause. It declines like an adjective.\n\n- **Gender and number** come from the noun it refers to.\n- **Case** comes from its role in the relative clause.\n\n| role | masc. | fem. | neut. |\n|---|---|---|---|\n| subject (nom.) | čovjek **koji** radi | žena **koja** radi | dijete **koje** spava |\n| object (acc.) | film **koji** gledam (inanim.) / čovjek **kojeg** znam (anim.) | knjiga **koju** čitam | pismo **koje** pišem |\n\nPlural nominative: *koji* (m.), *koje* (f.), *koja* (n.): *studenti koji…, knjige koje…*\n\n**Rules:**\n1. The relative pronoun can **never be left out**: English *the book I read* = *knjiga **koju** čitam*.\n2. A **comma** usually separates the clause: *Djevojka, koja…* – in practice, a defining clause in the middle of a sentence is often written without commas.\n3. Clitics come right after koji: *knjiga koju **sam** kupio*.',
      '**koji, koja, koje** leitet Relativsätze ein, dekliniert wie ein Adjektiv. **Genus/Numerus** vom Bezugswort, **Fall** von der Funktion im Relativsatz: *čovjek koji radi, knjiga koju čitam, čovjek kojeg znam*. Darf **nie** wegfallen. Klitika direkt nach koji: *knjiga koju sam kupio*.',
      '**koji, koja, koje** ilgi cümlesi başlatır, sıfat gibi çekimlenir. **Cins/sayı** ilgili isimden, **hâl** ilgi cümlesindeki görevden gelir: *čovjek koji radi, knjiga koju čitam, čovjek kojeg znam*. **Asla** atlanmaz. Klitikler koji’den hemen sonra: *knjiga koju sam kupio*.',
    ],
    rules: [
      ['Subject: koji/koja/koje // Subjekt: koji/koja/koje // Özne: koji/koja/koje', 'Profesorica koja predaje … // Profesorica koja predaje … // Profesorica koja predaje …', [['Grad koji najviše volim je Mostar.', 'The city I love most is Mostar. // Die Stadt, die ich am meisten liebe, ist Mostar. // En sevdiğim şehir Mostar.']]],
      ['Object: koju / kojeg // Objekt: koju / kojeg // Nesne: koju / kojeg', 'knjiga koju čitam, prijatelj kojeg čekam // knjiga koju čitam, prijatelj kojeg čekam // knjiga koju čitam, prijatelj kojeg čekam', [['To je kolega kojeg sam upoznala na sastanku.', 'That’s the colleague I met at the meeting. // Das ist der Kollege, den ich in der Besprechung kennengelernt habe. // Bu, toplantıda tanıştığım iş arkadaşı.']]],
    ],
    mist: [
      ['Knjiga koja čitam …', 'Knjiga koju čitam …', 'Object → accusative koju. // Objekt → Akkusativ koju. // Nesne → belirtme koju.'],
      ['Film sam gledao je dobar.', 'Film koji sam gledao je dobar.', 'koji cannot be omitted. // koji darf nicht fehlen. // koji atlanamaz.'],
    ],
    x: [
      C('case_selection', 'Žena ___ si vidio je moja tetka. // Žena ___ si vidio je moja tetka. // Žena ___ si vidio je moja tetka.', ['koju', 'koja', 'kojoj'], 0, { i: CASE }),
      Z('affix_exercise', 'Djeca koj___ se igraju u parku su moji unuci.', ['a'], 'The children who are playing in the park are my grandchildren. // Die Kinder, die im Park spielen, sind meine Enkel. // Parkta oynayan çocuklar benim torunlarım.', { x: 'djeca is grammatically feminine singular → koja. // djeca ist grammatisch fem. Sg. → koja. // djeca dilbilgisel olarak dişil tekil → koja.' }),
      I('sentence_transformation', 'Join with koji: “Imam prijateljicu. Ona živi u Banjoj Luci.” // Mit koji verbinden. // koji ile birleştirin.', 'Imam prijateljicu koja živi u Banjoj Luci.'),
    ],
    rel: ['bs-g-relative-koji', 'bs-g-adjective-declension', 'bs-g-accusative'],
  },
  {
    id: 'bs-g-possessive-adjectives', level: 'A2', cat: 'adjectives',
    t: 'Amrin, Emirov: possessive adjectives // Amrin, Emirov: Possessivadjektive // Amrin, Emirov: iyelik sıfatları',
    e: [
      'To say **whose** something is when the owner is **one person** (usually a name or a family word), Bosnian prefers a **possessive adjective** to the genitive.\n\n| owner | suffix | example |\n|---|---|---|\n| masc. (consonant) | **-ov** | Emir → **Emirov** auto, direktor → **direktorov** sto |\n| masc. (soft consonant: j, lj, nj, č, ć, š, ž, dž, đ, c) | **-ev** | prijatelj → **prijateljev**, muž → **mužev** |\n| fem. and masc. in **-a** | **-in** | Amra → **Amrin**, mama → **mamin**, tata → **tatin**, Mujo → **Mujin** |\n\nIn **-in** words, k/g/h before -in change: *baka → **bakin***, *seka → sekin* (usually kept), *Olga → Olgin*.\n\nThe possessive adjective **declines like an indefinite adjective** and agrees with the **owned thing**:\n- *Amrin brat, Amrina sestra, Amrino dijete*\n- *u Amrinoj kući, s Emirovim prijateljima, kod tatinog brata*\n\nWith **more than one word** or with **plural owners**, use the genitive: *auto mog brata, kuća mojih roditelja*.',
      'Gehört etwas **einer Person**, nimmt man ein **Possessivadjektiv**: Mask. **-ov/-ev** (*Emirov, prijateljev*), Fem. und Mask. auf -a **-in** (*Amrin, mamin, tatin*). Es kongruiert mit dem Besitz: *Amrin brat, Amrina sestra, u Amrinoj kući*. Bei mehreren Wörtern oder mehreren Besitzern Genitiv: *auto mog brata*.',
      'Bir şey **tek bir kişiye** aitse **iyelik sıfatı** kullanılır: eril **-ov/-ev** (*Emirov, prijateljev*), dişil ve -a ile biten eril **-in** (*Amrin, mamin, tatin*). Sahip olunan şeyle uyuşur: *Amrin brat, Amrina sestra, u Amrinoj kući*. Birden fazla kelime veya sahip varsa tamlayan: *auto mog brata*.',
    ],
    rules: [
      ['-ov / -ev // -ov / -ev // -ov / -ev', 'Tarikov, Tomov, direktorov; prijateljev, mužev // Tarikov, Tomov, direktorov; prijateljev, mužev // Tarikov, Tomov, direktorov; prijateljev, mužev', [['Tomova mama je iz Londona.', 'Tom’s mum is from London. // Toms Mutter ist aus London. // Tom’un annesi Londralı.']]],
      ['-in // -in // -in', 'Amrin, Lejlin, mamin, tatin, bakin // Amrin, Lejlin, mamin, tatin, bakin // Amrin, Lejlin, mamin, tatin, bakin', [['Sjedili smo u bakinoj bašti.', 'We sat in Grandma’s garden. // Wir saßen in Omas Garten. // Büyükannemin bahçesinde oturduk.']]],
    ],
    mist: [
      ['Amrov sto', 'Amrin sto', 'Names in -a take -in. // Namen auf -a → -in. // -a ile biten adlar -in alır.'],
      ['Mojeg bratov auto', 'Auto mog brata', 'With more than one word, use the genitive. // Bei mehreren Wörtern Genitiv. // Birden fazla kelimede tamlayan.'],
    ],
    x: [
      Z('affix_exercise', 'To je Lejl___ kuća, a ovo je Haris___ auto.', ['ina', 'ov'], 'That’s Lejla’s house and this is Haris’s car. // Das ist Lejlas Haus, und das ist Haris’ Auto. // Bu Lejla’nın evi, bu da Haris’in arabası.'),
      C('case_selection', 'Idemo kod ___ roditelja. (Emir) // Idemo kod ___ roditelja. // Idemo kod ___ roditelja.', ['Emirovih', 'Emirovi', 'Emirovim'], 0, { i: CASE }),
      I('sentence_transformation', '“knjiga od mame” → possessive adjective // → Possessivadjektiv // → iyelik sıfatı', 'mamina knjiga'),
    ],
    rel: ['bs-g-possessives', 'bs-g-genitive', 'bs-g-svoj'],
  },
  {
    id: 'bs-g-svoj', level: 'A2', cat: 'pronouns',
    t: 'svoj – one’s own // svoj – eigen // svoj – kendi',
    e: [
      '**svoj, svoja, svoje** is a reflexive possessive: it refers to the **subject of the same clause** and can be used for **all persons**.\n\n| | with svoj | with moj/njegov… |\n|---|---|---|\n| 1st/2nd person | *Volim **svoj** grad.* | *Volim **moj** grad.* (both OK) |\n| 3rd person | *Emir voli **svoju** ženu.* (his own) | *Emir voli **njegovu** ženu.* (another man’s!) |\n\nIn the **3rd person** the difference matters: *svoj* = the subject’s own; *njegov / njen / njihov* = someone else’s.\n\n**svoj can’t be (part of) the subject**: ~~*Svoja sestra radi u banci.*~~ → *Njegova sestra radi u banci.*\n\nIt declines like *moj*: *svog(a), svom(e), svojim; svoju, svojoj; svoje, svojih…*\n\nIn **dependent clauses** svoj refers to that clause’s subject: *Amra je rekla da Emir traži **svoj** ključ* (Emir’s own key).',
      '**svoj** bezieht sich auf das **Subjekt des Satzes**, für alle Personen. In der 3. Person wichtig: *Emir voli svoju ženu* (seine eigene) vs. *njegovu ženu* (die eines anderen!). **Nicht im Subjekt:** *Njegova sestra …*, nicht *Svoja sestra …*. Dekliniert wie *moj*.',
      '**svoj** cümlenin **öznesine** döner, tüm şahıslarda kullanılır. 3. şahısta önemli: *Emir voli svoju ženu* (kendi karısını) / *njegovu ženu* (başkasının!). **Öznede kullanılmaz:** *Njegova sestra …*, *Svoja sestra …* değil. *moj* gibi çekimlenir.',
    ],
    rules: [
      ['3rd person: svoj ≠ njegov // 3. Person: svoj ≠ njegov // 3. şahıs: svoj ≠ njegov', 'Tarik je prodao svoj auto. (his own) // Tarik je prodao svoj auto. (sein eigenes) // Tarik je prodao svoj auto. (kendi)', [['Lejla je pozvala svoje prijateljice.', 'Lejla invited her (own) friends. // Lejla hat ihre Freundinnen eingeladen. // Lejla kendi arkadaşlarını davet etti.']]],
    ],
    mist: [
      ['Svoj brat živi u Beču.', 'Moj/Njegov brat živi u Beču.', 'svoj cannot be in the subject. // svoj nicht im Subjekt. // svoj öznede olmaz.'],
      ['Haris je zaboravio njegov telefon. (meaning his own)', 'Haris je zaboravio svoj telefon.', 'For the subject’s own thing, use svoj. // Für das Eigene des Subjekts svoj. // Öznenin kendi şeyi için svoj.'],
    ],
    x: [
      C('correct_sentence_selection', 'Amra lent her own book. // Amra hat ihr eigenes Buch verliehen. // Amra kendi kitabını ödünç verdi.', ['Amra je posudila svoju knjigu.', 'Amra je posudila njenu knjigu.', 'Svoja knjiga je Amrina.'], 0),
      C('case_selection', 'Razgovarao sam sa ___ šefom. // Razgovarao sam sa ___ šefom. // Razgovarao sam sa ___ šefom.', ['svojim', 'svoj', 'svojem'], 0, { i: CASE }),
      I('grammar_correction', 'Correct: “Svoj otac je doktor.” // Korrigiere. // Düzeltin.', 'Moj otac je doktor.|Njegov otac je doktor.|Njen otac je doktor.'),
    ],
    rel: ['bs-g-possessives', 'bs-g-possessive-adjectives', 'bs-g-reflexive-verbs'],
  },
  {
    id: 'bs-g-future-exact-intro', level: 'A2', cat: 'tenses',
    t: 'Kad završim / Kad budem imao: future time clauses // Zeitsätze in der Zukunft // Gelecek zaman cümleleri',
    e: [
      'In **time and condition clauses about the future** (after *kad, čim, ako, dok ne, nakon što, prije nego što*), Bosnian does **not** use the normal future (*ću + infinitive*). Instead:\n\n**1. Perfective verbs → present tense**\n- *Kad **završim** fakultet, zaposlit ću se.* (When I finish university…)\n- *Čim **stignem**, javit ću ti se.*\n\n**2. biti and imperfective verbs → future II (futur drugi)** = *budem, budeš, bude, budemo, budete, budu* + l-participle\n- *Kad **budem imao** vremena, posjetit ću te.*\n- *Kad **budeš bila** u Sarajevu, javi se.*\n- *Ako **bude padala** kiša, ostajemo kod kuće.*\n\nThe **main clause** stays in the future I or imperative: *…, nazvat ću te / …, nazovi me.*\n\nForms of future II for *biti*: *budem* alone is enough: *Kad budem u Mostaru…* (When I am in Mostar…)',
      'In **Zeit- und Bedingungssätzen über die Zukunft** (*kad, čim, ako, dok ne …*) **kein Futur I**. Stattdessen:\n\n1. **perfektive Verben → Präsens:** *Kad završim fakultet, zaposlit ću se.*\n2. **biti und imperfektive Verben → Futur II** (*budem … + Partizip*): *Kad budem imao vremena, posjetit ću te.*\n\nHauptsatz: Futur I oder Imperativ.',
      '**Gelecekle ilgili zaman ve koşul cümlelerinde** (*kad, čim, ako, dok ne …*) **Futur I kullanılmaz**:\n\n1. **bitmiş fiiller → şimdiki zaman:** *Kad završim fakultet, zaposlit ću se.*\n2. **biti ve bitmemiş fiiller → Futur II** (*budem … + ortaç*): *Kad budem imao vremena, posjetit ću te.*\n\nAna cümle: Futur I ya da emir.',
    ],
    rules: [
      ['kad + perfective present // kad + perfektives Präsens // kad + bitmiş şimdiki zaman', 'Kad dođeš, pokazat ću ti grad. // Kad dođeš, pokazat ću ti grad. // Kad dođeš, pokazat ću ti grad.', [['Čim završim, idemo.', 'As soon as I finish, we’ll go. // Sobald ich fertig bin, gehen wir. // Bitirir bitirmez gidiyoruz.']]],
      ['kad + budem + participle // kad + budem + Partizip // kad + budem + ortaç', 'Kad budem imala djecu … // Kad budem imala djecu … // Kad budem imala djecu …', [['Kad budemo u Neumu, kupat ćemo se svaki dan.', 'When we’re in Neum, we’ll swim every day. // Wenn wir in Neum sind, baden wir jeden Tag. // Neum’dayken her gün denize gireceğiz.']]],
    ],
    mist: [
      ['Kad ću završiti, nazvat ću te.', 'Kad završim, nazvat ću te.', 'No future I after kad. // Kein Futur I nach kad. // kad’dan sonra Futur I olmaz.'],
      ['Kad ću biti u Sarajevu …', 'Kad budem u Sarajevu …', 'biti → budem. // biti → budem. // biti → budem.'],
    ],
    x: [
      C('tense_selection', 'Kad ___ stariji, razumjet ćeš. // Kad ___ stariji, razumjet ćeš. // Kad ___ stariji, razumjet ćeš.', ['budeš', 'ćeš biti', 'si'], 0, { i: FORM }),
      Z('verb_conjugation', 'Čim ___ (vidjeti) Emira, reći ću mu.', ['vidim'], 'As soon as I see Emir, I’ll tell him. // Sobald ich Emir sehe, sage ich es ihm. // Emir’i görür görmez ona söyleyeceğim.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Kad budem imao novca, kupit ću bicikl.', 'Kad ću imati novca, kupit ću bicikl.', 'Kad imat ću novca, kupit ću bicikl.'], 0),
    ],
    rel: ['bs-g-future-tense', 'bs-g-future-review', 'bs-g-time-conjunctions', 'bs-g-conditional-clauses-ako'],
  },
  {
    id: 'bs-g-aspect-future', level: 'A2', cat: 'tenses',
    t: 'Aspect in the future // Aspekt im Futur // Gelecek zamanda görünüş',
    e: [
      'The future tense exists for **both aspects**, and the choice works as in the past:\n\n| perfective future | imperfective future |\n|---|---|\n| one complete action, a result | process, duration, repetition |\n| *Napisat ću pismo.* (I’ll write the letter – finished) | *Pisat ću cijelo popodne.* (I’ll be writing all afternoon) |\n| *Do petka ću pročitati knjigu.* | *Svako veče ću čitati.* |\n| *Za mjesec dana ću uštedjeti 500 KM.* | *Štedjet ću svaki mjesec.* |\n\n**Signal words**\n- perfective: *do* (by), *za* + time (in/within), *odmah*, *konačno*\n- imperfective: *cijeli dan, svaki dan, često, uvijek, dugo, od … do …*\n\nWith **početi / prestati** (start/stop) always use the **imperfective** infinitive: *Počet ću učiti.*',
      'Futur gibt es in **beiden Aspekten**: perfektiv = abgeschlossenes Ergebnis (*Napisat ću pismo*), imperfektiv = Verlauf, Dauer, Wiederholung (*Pisat ću cijelo popodne; Svako veče ću čitati*). Signale: *do, za + Zeit* → pf.; *cijeli dan, svaki dan, često* → ipf. Nach *početi/prestati* immer imperfektiv.',
      'Gelecek **iki görünüşte** de vardır: bitmiş = tamamlanmış sonuç (*Napisat ću pismo*), bitmemiş = süreç, süre, tekrar (*Pisat ću cijelo popodne; Svako veče ću čitati*). İpuçları: *do, za + zaman* → bitmiş; *cijeli dan, svaki dan, često* → bitmemiş. *početi/prestati*’dan sonra her zaman bitmemiş.',
    ],
    rules: [
      ['Result → perfective // Ergebnis → perfektiv // Sonuç → bitmiş', 'Do večeras ću završiti. // Do večeras ću završiti. // Do večeras ću završiti.', [['Za pet minuta ću ti poslati adresu.', 'In five minutes I’ll send you the address. // In fünf Minuten schicke ich dir die Adresse. // Beş dakika içinde sana adresi göndereceğim.']]],
      ['Process / repetition → imperfective // Verlauf / Wiederholung → imperfektiv // Süreç / tekrar → bitmemiş', 'Ljeti ću raditi u kafiću. // Ljeti ću raditi u kafiću. // Ljeti ću raditi u kafiću.', [['Svaki dan ću ti pisati.', 'I’ll write to you every day. // Ich schreibe dir jeden Tag. // Sana her gün yazacağım.']]],
    ],
    mist: [
      ['Svaki dan ću napisati pismo.', 'Svaki dan ću pisati pismo.', 'Repetition → imperfective. // Wiederholung → imperfektiv. // Tekrar → bitmemiş.'],
      ['Počet ću naučiti španski.', 'Počet ću učiti španski.', 'početi + imperfective. // početi + imperfektiv. // početi + bitmemiş.'],
    ],
    x: [
      C('tense_selection', 'Za sat vremena ću ___ ručak. // Za sat vremena ću ___ ručak. // Za sat vremena ću ___ ručak.', ['skuhati', 'kuhati', 'kuham'], 0, { i: FORM }),
      C('tense_selection', 'Ljeti ću često ___ na Bjelašnicu. // Ljeti ću često ___ na Bjelašnicu. // Ljeti ću često ___ na Bjelašnicu.', ['ići', 'otići', 'doći'], 0, { i: FORM }),
      K('word_categorization', [['perfective signal // perfektives Signal // bitmiş ipucu', ['do petka', 'za dva sata', 'odmah']], ['imperfective signal // imperfektives Signal // bitmemiş ipucu', ['svaki dan', 'cijelo ljeto', 'često']]]),
    ],
    rel: ['bs-g-aspect-pairs', 'bs-g-future-tense', 'bs-g-aspect-intro'],
  },
  {
    id: 'bs-g-conditional-wishes', level: 'A2', cat: 'verbs',
    t: 'Wishes and offers with the conditional // Wünsche und Angebote mit dem Konditional // Şart kipiyle dilekler ve teklifler',
    e: [
      'The **conditional** = *bih, bi, bi, bismo, biste, bi* + l-participle.\n\n| | sg. | pl. |\n|---|---|---|\n| 1 | **bih** volio/voljela | **bismo** voljeli |\n| 2 | **bi** volio/voljela | **biste** voljeli |\n| 3 | **bi** volio/voljela/voljelo | **bi** voljeli |\n\nTypical uses at A2:\n- **Wishes:** *Volio / Voljela bih vidjeti Japan.* (I’d love to…) *Htio / Htjela bih …* (I’d like…)\n- **Invitations and offers:** *Bi li htio doći?* (to a friend) – *Biste li htjeli nešto popiti?* (polite)\n- **Preferences:** *Radije bih ostao kod kuće.* (I’d rather…)\n- **Polite requests:** *Da li biste mogli …?* (Could you…?)\n- **Evaluations:** *Bilo bi lijepo / super da dođeš.* (It would be nice if…)\n\nThe conditional auxiliary is a clitic: it stands in **second position**: *Rado **bih** došla. Ja **bih** radije čaj.* In questions: *Bi li …? / Biste li …?*',
      'Konditional = *bih, bi, bi, bismo, biste, bi* + l-Partizip. Wünsche: *Volio/Voljela bih …*; Einladungen: *Bi li htio …? / Biste li htjeli …?*; Vorlieben: *Radije bih …*; Bitten: *Da li biste mogli …?*; *Bilo bi lijepo da …* Das Hilfsverb ist Klitikon (2. Stelle).',
      'Şart kipi = *bih, bi, bi, bismo, biste, bi* + l-ortacı. Dilek: *Volio/Voljela bih …*; davet: *Bi li htio …? / Biste li htjeli …?*; tercih: *Radije bih …*; rica: *Da li biste mogli …?*; *Bilo bi lijepo da …* Yardımcı fiil klitiktir (2. sıra).',
    ],
    rules: [
      ['Wish: volio/voljela bih // Wunsch: volio/voljela bih // Dilek: volio/voljela bih', 'Voljela bih naučiti svirati saz. // Voljela bih naučiti svirati saz. // Voljela bih naučiti svirati saz.', [['Volio bih da si ovdje.', 'I wish you were here. // Ich wünschte, du wärst hier. // Keşke burada olsan.']]],
      ['Offer: bi li / biste li // Angebot: bi li / biste li // Teklif: bi li / biste li', 'Biste li htjeli kahvu? // Biste li htjeli kahvu? // Biste li htjeli kahvu?', [['Bi li htjela plesati?', 'Would you like to dance? // Möchtest du tanzen? // Dans etmek ister misin?']]],
    ],
    mist: [
      ['Ja bi volio …', 'Ja bih volio …', '1st person: bih. // 1. Person: bih. // 1. şahıs: bih.'],
      ['Bih voljela doći.', 'Voljela bih doći.', 'bih cannot start the sentence. // bih nicht am Satzanfang. // bih cümleye başlamaz.'],
    ],
    x: [
      C('tense_selection', 'Mi ___ voljeli ići s vama. // Mi ___ voljeli ići s vama. // Mi ___ voljeli ići s vama.', ['bismo', 'biste', 'bi'], 0, { i: FORM }),
      O('word_ordering', 'Order: “I’d rather drink tea.” // Ordne: „Ich würde lieber Tee trinken.“ // Sıralayın: “Çay içmeyi tercih ederim.”', 'Radije bih pio čaj.', { alts: [['Radije', 'bih', 'pila', 'čaj.']] }),
      I('sentence_transformation', 'Make it polite: “Hoćete li sok?” → // Höflich: // Kibar:', 'Biste li htjeli sok?|Da li biste htjeli sok?'),
    ],
    rel: ['bs-g-conditional-polite', 'bs-g-voljeti-svidjeti', 'bs-g-conditional-clauses-ako'],
  },
  {
    id: 'bs-g-connectors', level: 'A2', cat: 'syntax',
    t: 'Connectors: zato, ipak, nego, osim toga // Konnektoren: zato, ipak, nego, osim toga // Bağlaçlar: zato, ipak, nego, osim toga',
    e: [
      'Connectors make texts flow. The most important at A2:\n\n| meaning | connector | example |\n|---|---|---|\n| cause | **jer** (because) | *Ne idem, **jer** sam umoran.* |\n| result | **zato, zbog toga, stoga** (that’s why) | *Umoran sam, **zato** ne idem.* |\n| contrast | **ali, a, međutim** (but, however) | *Lijepo je, **ali** skupo.* |\n| concession | **ipak** (still), **iako** (although) | *Kiša pada, **ipak** idemo.* |\n| correction | **nego** (but rather – after a negative) | *Nije skupo, **nego** jeftino.* |\n| addition | **i, osim toga, također** | ***Osim toga**, hotel ima bazen.* |\n| alternative | **ili … ili**, **ni … ni** | ***Ni** jedem **ni** pijem.* |\n\n**ali vs. nego:** use **nego** to replace a denied element (*ne X nego Y*); use **ali** to add a contrast (*nije skupo, ali nije ni dobro*).\n\n**zato vs. jer:** *jer* gives the reason, *zato* the consequence: *Ne dolazim **jer** radim. = Radim, **zato** ne dolazim.*',
      'Wichtigste Konnektoren: Grund **jer**; Folge **zato, zbog toga, stoga**; Gegensatz **ali, a, međutim**; Einräumung **ipak, iako**; Korrektur nach Verneinung **nego** (*ne X nego Y*); Zusatz **osim toga, također**; Alternative **ili … ili, ni … ni**. *jer* = Grund, *zato* = Folge.',
      'Önemli bağlaçlar: neden **jer**; sonuç **zato, zbog toga, stoga**; karşıtlık **ali, a, međutim**; kabul **ipak, iako**; olumsuzdan sonra düzeltme **nego** (*ne X nego Y*); ekleme **osim toga, također**; seçenek **ili … ili, ni … ni**. *jer* = neden, *zato* = sonuç.',
    ],
    rules: [
      ['ne … nego // ne … nego // ne … nego', 'Ne idem autobusom, nego pješke. // Ne idem autobusom, nego pješke. // Ne idem autobusom, nego pješke.', [['To nije moj, nego tvoj ključ.', 'That’s not my key, it’s yours. // Das ist nicht mein, sondern dein Schlüssel. // Bu benim değil, senin anahtarın.']]],
      ['jer ↔ zato // jer ↔ zato // jer ↔ zato', 'Ostajem kod kuće jer sam bolestan. = Bolestan sam, zato ostajem kod kuće. // Ostajem kod kuće jer sam bolestan. = Bolestan sam, zato ostajem kod kuće. // Ostajem kod kuće jer sam bolestan. = Bolestan sam, zato ostajem kod kuće.', [['Nisam spavala, zato sam umorna.', 'I didn’t sleep, that’s why I’m tired. // Ich habe nicht geschlafen, deshalb bin ich müde. // Uyumadım, bu yüzden yorgunum.']]],
    ],
    mist: [
      ['Nije hladno, ali toplo.', 'Nije hladno, nego toplo.', 'Correction after a negative → nego. // Korrektur nach Verneinung → nego. // Olumsuzdan sonra düzeltme → nego.'],
      ['Umoran sam, jer ne idem.', 'Umoran sam, zato ne idem.', 'zato introduces the result. // zato leitet die Folge ein. // zato sonucu başlatır.'],
    ],
    x: [
      C('vocabulary_in_context', 'Volim more, ___ ove godine idemo na planinu. // Volim more, ___ ove godine idemo na planinu. // Volim more, ___ ove godine idemo na planinu.', ['ali', 'nego', 'jer'], 0, { i: 'Choose the connector. // Wähle den Konnektor. // Bağlacı seçin.' }),
      M('word_matching', [['cause // Grund // neden', 'jer'], ['result // Folge // sonuç', 'zato'], ['concession // Einräumung // kabul', 'ipak'], ['addition // Zusatz // ekleme', 'osim toga']]),
      I('sentence_transformation', 'Rewrite with zato: “Ne idem na posao jer sam bolestan.” // Mit zato umformen. // zato ile yeniden yazın.', 'Bolestan sam, zato ne idem na posao.|Bolestan sam i zato ne idem na posao.'),
    ],
    rel: ['bs-g-conjunctions-jer-ali', 'bs-g-time-conjunctions', 'bs-g-purpose-clauses-da'],
  },
];
