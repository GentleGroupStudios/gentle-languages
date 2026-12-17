const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-praeteritum', cat: 'tenses',
  title: 'The Präteritum (simple past) // Präteritum (yazı dilinde geçmiş zaman) // Präteritum (pripovjedno prošlo vrijeme)',
  exp: {
    en: `The **Präteritum** is the past tense of **written narration**: biographies, novels, news reports, fairy tales. In everyday speech Germans mostly use the Perfekt — except with *sein, haben*, the modal verbs and a few frequent verbs (*es gab, ich dachte, ich wusste*).

**Regular (weak) verbs** add **-te-** to the stem:
| | arbeiten | leben |
|---|---|---|
| ich | arbeit**ete** | leb**te** |
| du | arbeit**etest** | leb**test** |
| er/sie/es | arbeit**ete** | leb**te** |
| wir | arbeit**eten** | leb**ten** |
| ihr | arbeit**etet** | leb**tet** |
| sie/Sie | arbeit**eten** | leb**ten** |

**Irregular (strong) verbs** change the vowel and take **no ending** in *ich* and *er/sie/es*: *gehen → ging, kommen → kam, finden → fand, schreiben → schrieb.*
**Mixed verbs** change the vowel **and** add -te: *denken → dachte, bringen → brachte, kennen → kannte, wissen → wusste.*

Separable verbs separate as in the present: *Er **kam** 1995 in Hamburg **an**.*

English has a similar split (*work → worked* vs. *go → went*), so think of "-ed verbs" and "irregular verbs" — but unlike English, German narrative past is used mainly in writing.`,
    tr: `**Präteritum**, **yazılı anlatımın** geçmiş zamanıdır: biyografiler, romanlar, haberler, masallar. Günlük konuşmada Almanlar çoğunlukla Perfekt kullanır — *sein, haben*, modal fiiller ve birkaç sık fiil (*es gab, ich dachte, ich wusste*) dışında.

Türkçedeki **-di'li geçmiş** gibi düşünebilirsiniz; ama Almancada bu zaman daha çok yazıda kullanılır.

**Düzenli (zayıf) fiiller** köke **-te-** ekler:
| | arbeiten | leben |
|---|---|---|
| ich | arbeit**ete** | leb**te** |
| du | arbeit**etest** | leb**test** |
| er/sie/es | arbeit**ete** | leb**te** |
| wir | arbeit**eten** | leb**ten** |
| ihr | arbeit**etet** | leb**tet** |
| sie/Sie | arbeit**eten** | leb**ten** |

**Düzensiz (güçlü) fiiller** ünlü değiştirir ve *ich* ile *er/sie/es* biçiminde **ek almaz**: *gehen → ging, kommen → kam, finden → fand, schreiben → schrieb.*
**Karma fiiller** hem ünlü değiştirir hem -te alır: *denken → dachte, bringen → brachte, kennen → kannte, wissen → wusste.*

Ayrılabilen fiiller şimdiki zamandaki gibi ayrılır: *Er **kam** 1995 in Hamburg **an**.*

Türkçede tek bir geçmiş eki vardır; Almancada ise düzensiz biçimleri tek tek ezberlemek gerekir — en sık 30–40 fiille başlayın.`,
    bs: `**Präteritum** je prošlo vrijeme **pisanog pripovijedanja**: biografije, romani, vijesti, bajke. U svakodnevnom govoru Nijemci uglavnom koriste Perfekt — osim kod *sein, haben*, modalnih glagola i nekoliko čestih glagola (*es gab, ich dachte, ich wusste*).

Po upotrebi podsjeća na bosanski **aorist/imperfekat** u pripovijedanju (*dođe, reče, bijaše*): to je "knjiško" prošlo vrijeme, ali u njemačkom je mnogo živije u pisanim tekstovima.

**Pravilni (slabi) glagoli** dobijaju **-te-** iza osnove:
| | arbeiten | leben |
|---|---|---|
| ich | arbeit**ete** | leb**te** |
| du | arbeit**etest** | leb**test** |
| er/sie/es | arbeit**ete** | leb**te** |
| wir | arbeit**eten** | leb**ten** |
| ihr | arbeit**etet** | leb**tet** |
| sie/Sie | arbeit**eten** | leb**ten** |

**Nepravilni (jaki) glagoli** mijenjaju samoglasnik i **nemaju nastavka** u *ich* i *er/sie/es*: *gehen → ging, kommen → kam, finden → fand, schreiben → schrieb.*
**Mješoviti glagoli** mijenjaju samoglasnik **i** dobijaju -te: *denken → dachte, bringen → brachte, kennen → kannte, wissen → wusste.*

Odvojivi glagoli se odvajaju kao u prezentu: *Er **kam** 1995 in Hamburg **an**.*`,
  },
  rules: [
    ['Regular verbs: stem + -te // Düzenli fiiller: kök + -te // Pravilni glagoli: osnova + -te',
     'Stems ending in -t/-d or consonant + n add -ete: arbeitete, redete, öffnete. // -t/-d ya da ünsüz + n ile biten kökler -ete alır: arbeitete, redete, öffnete. // Osnove na -t/-d ili suglasnik + n dobijaju -ete: arbeitete, redete, öffnete.',
     [['Sie lebte zehn Jahre in Wien.', 'She lived in Vienna for ten years. // On yıl Viyana\'da yaşadı. // Živjela je deset godina u Beču.'],
      ['Mein Großvater arbeitete in einer Fabrik.', 'My grandfather worked in a factory. // Dedem bir fabrikada çalıştı. // Moj djed je radio u fabrici.']]],
    ['Irregular verbs: new vowel, no ending in ich/er // Düzensiz fiiller: yeni ünlü, ich/er\'de ek yok // Nepravilni glagoli: novi samoglasnik, bez nastavka u ich/er',
     'Learn them with the three principal parts: gehen – ging – ist gegangen. // Üç ana biçimle öğrenin: gehen – ging – ist gegangen. // Učite ih s tri osnovna oblika: gehen – ging – ist gegangen.',
     [['Nach der Schule ging er nach Berlin.', 'After school he went to Berlin. // Okuldan sonra Berlin\'e gitti. // Poslije škole otišao je u Berlin.'],
      ['Wir fanden schnell eine Wohnung.', 'We found a flat quickly. // Çabucak bir daire bulduk. // Brzo smo našli stan.']]],
    ['Mixed verbs: new vowel + -te // Karma fiiller: yeni ünlü + -te // Mješoviti glagoli: novi samoglasnik + -te',
     'denken – dachte, bringen – brachte, kennen – kannte, nennen – nannte, rennen – rannte, wissen – wusste. // denken – dachte, bringen – brachte, kennen – kannte, nennen – nannte, rennen – rannte, wissen – wusste. // denken – dachte, bringen – brachte, kennen – kannte, nennen – nannte, rennen – rannte, wissen – wusste.',
     [['Niemand wusste, wo sie war.', 'Nobody knew where she was. // Kimse onun nerede olduğunu bilmiyordu. // Niko nije znao gdje je ona.']]],
    ['Speech vs. writing // Konuşma ve yazı // Govor i pisanje',
     'Writing: Präteritum. Speaking: Perfekt — but war, hatte, konnte, musste, wollte, es gab are normal in speech too. // Yazı: Präteritum. Konuşma: Perfekt — ama war, hatte, konnte, musste, wollte, es gab konuşmada da normaldir. // Pisanje: Präteritum. Govor: Perfekt — ali war, hatte, konnte, musste, wollte, es gab su normalni i u govoru.',
     [['Gestern war ich müde, deshalb habe ich früh geschlafen.', 'Yesterday I was tired, so I went to bed early. // Dün yorgundum, bu yüzden erken yattım. // Juče sam bio umoran, pa sam rano legao.']]],
  ],
  mist: [
    ['Er gehte nach Hause.', 'Er ging nach Hause.', 'gehen is irregular: ging. // gehen düzensizdir: ging. // gehen je nepravilan: ging.'],
    ['Sie kamte 1998 nach Deutschland.', 'Sie kam 1998 nach Deutschland.', 'Irregular verbs have no ending in the 3rd person singular. // Düzensiz fiiller 3. tekil şahısta ek almaz. // Nepravilni glagoli nemaju nastavak u 3. licu jednine.'],
    ['Ich denkte an dich.', 'Ich dachte an dich.', 'denken is a mixed verb: dachte. // denken karma fiildir: dachte. // denken je mješoviti glagol: dachte.'],
    ['Er arbeitte viel.', 'Er arbeitete viel.', 'Stems ending in -t need -ete. // -t ile biten köklere -ete gelir. // Osnove na -t traže -ete.'],
  ],
  x: [
    Z('verb_conjugation', 'Meine Mutter ___ (wachsen) in einem Dorf auf. Mit 18 ___ (ziehen) sie in die Stadt und ___ (arbeiten) als Verkäuferin.', ['wuchs', 'zog', 'arbeitete'],
      'My mother grew up in a village. At 18 she moved to the city and worked as a shop assistant. // Annem bir köyde büyüdü. 18 yaşında şehre taşındı ve satıcı olarak çalıştı. // Moja majka je odrasla u selu. S 18 godina preselila se u grad i radila kao prodavačica.'),
    M('word_matching', [['gehen', 'ging'], ['denken', 'dachte'], ['schreiben', 'schrieb'], ['bringen', 'brachte'], ['finden', 'fand'], ['sein', 'war']]),
    K('word_categorization', [['regelmäßig', ['lebte', 'machte', 'wohnte']], ['unregelmäßig', ['kam', 'blieb', 'sah']], ['gemischt', ['kannte', 'wusste', 'dachte']]]),
    C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Er kam um acht Uhr an.', 'Er ankam um acht Uhr.', 'Er kamte um acht Uhr an.'], 0),
  ],
  rel: ['de-g-praeteritum-common', 'de-g-praeteritum-sein-haben', 'de-g-plusquamperfekt'],
},
{
  id: 'de-g-plusquamperfekt', cat: 'tenses',
  title: 'Plusquamperfekt (past perfect) // Plusquamperfekt (geçmişin geçmişi) // Plusquamperfekt (pluskvamperfekat)',
  exp: {
    en: `The **Plusquamperfekt** expresses something that happened **before** another past event — exactly like the English **past perfect** (*had eaten*).

**Form:** *hatte/war* (Präteritum of haben/sein) + **past participle**. The choice of *haben* or *sein* is the same as in the Perfekt.
- *Ich **hatte** schon **gegessen**, als er anrief.* — I had already eaten when he called.
- *Der Zug **war** schon **abgefahren**.* — The train had already left.

It is typical after **nachdem**: *Nachdem sie das Studium **beendet hatte**, zog sie nach Berlin.*

Don't overuse it: like in English, if the order is clear (*first … then …*), the simple past is enough.`,
    tr: `**Plusquamperfekt**, geçmişteki bir olaydan **daha önce** olan bir şeyi anlatır. Türkçede bunu çoğu zaman **-mişti** ile karşılarız: *yemiştim, gitmişti.*

**Yapı:** *hatte/war* (haben/sein'ın Präteritum'u) + **geçmiş zaman ortacı (Partizip II)**. *haben* mı *sein* mı seçimi Perfekt'teki gibidir.
- *Ich **hatte** schon **gegessen**, als er anrief.* — O aradığında ben çoktan **yemiştim**.
- *Der Zug **war** schon **abgefahren**.* — Tren çoktan **kalkmıştı**.

Özellikle **nachdem** (-dıktan sonra) ile kullanılır: *Nachdem sie das Studium **beendet hatte**, zog sie nach Berlin.* — Üniversiteyi bitirdikten sonra Berlin'e taşındı.

Dikkat: Türkçedeki *-mişti* bazen sadece "duyulan geçmiş" anlamı taşır; Almanca Plusquamperfekt ise yalnızca **zaman sırası** bildirir.`,
    bs: `**Plusquamperfekt** izražava radnju koja se desila **prije** neke druge prošle radnje. Bosanski ima pluskvamperfekat (*bio sam pojeo, bila je otišla*), ali se u govoru rijetko koristi — u njemačkom je mnogo češći, posebno u pisanim pričama.

**Gradnja:** *hatte/war* (Präteritum od haben/sein) + **particip perfekta**. Izbor *haben* ili *sein* je isti kao u Perfektu.
- *Ich **hatte** schon **gegessen**, als er anrief.* — Već sam bio jeo kad je nazvao.
- *Der Zug **war** schon **abgefahren**.* — Voz je već bio otišao.

Tipičan je poslije **nachdem** (nakon što): *Nachdem sie das Studium **beendet hatte**, zog sie nach Berlin.* — Nakon što je završila studij, preselila se u Berlin.

U bosanskom bismo često rekli samo "kad sam završila…" — u njemačkom ovdje treba Plusquamperfekt.`,
  },
  rules: [
    ['hatte/war + participle // hatte/war + ortaç // hatte/war + particip',
     'Verbs of movement and change of state use war; most others hatte. // Hareket ve durum değişikliği fiilleri war, diğerlerinin çoğu hatte alır. // Glagoli kretanja i promjene stanja koriste war, većina ostalih hatte.',
     [['Als wir ankamen, hatte der Film schon begonnen.', 'When we arrived, the film had already started. // Vardığımızda film çoktan başlamıştı. // Kad smo stigli, film je već bio počeo.'],
      ['Sie war vorher noch nie geflogen.', 'She had never flown before. // Daha önce hiç uçağa binmemişti. // Nikad prije nije bila letjela avionom.']]],
    ['nachdem + Plusquamperfekt, main clause in Präteritum // nachdem + Plusquamperfekt, ana cümle Präteritum // nachdem + Plusquamperfekt, glavna rečenica u Präteritumu',
     'The earlier action goes in the nachdem-clause. // Önceki eylem nachdem yan cümlesine girer. // Ranija radnja ide u rečenicu s nachdem.',
     [['Nachdem er die Prüfung bestanden hatte, feierte er mit Freunden.', 'After he had passed the exam, he celebrated with friends. // Sınavı geçtikten sonra arkadaşlarıyla kutladı. // Nakon što je položio ispit, slavio je s prijateljima.']]],
  ],
  mist: [
    ['Nachdem ich gegessen habe, ging ich spazieren.', 'Nachdem ich gegessen hatte, ging ich spazieren.', 'Past main clause → Plusquamperfekt in the nachdem-clause. // Ana cümle geçmişteyse nachdem cümlesi Plusquamperfekt olur. // Ako je glavna rečenica u prošlosti, uz nachdem ide Plusquamperfekt.'],
    ['Der Bus hatte schon abgefahren.', 'Der Bus war schon abgefahren.', 'abfahren takes sein. // abfahren sein ile kurulur. // abfahren se gradi sa sein.'],
    ['Ich hatte schon gegessen gehabt.', 'Ich hatte schon gegessen.', 'Only one auxiliary: hatte + participle. // Tek yardımcı fiil: hatte + ortaç. // Samo jedan pomoćni glagol: hatte + particip.'],
  ],
  x: [
    Z('fill_blank', 'Als ich am Bahnhof ankam, ___ der Zug schon ___.', [['war', ['war', 'hatte', 'ist']], 'abgefahren'],
      'When I arrived at the station, the train had already left. // İstasyona vardığımda tren çoktan kalkmıştı. // Kad sam stigao na stanicu, voz je već bio otišao.'),
    I('sentence_transformation', 'Plusquamperfekt: Sie schreibt die E-Mail. → Sie …', ['Sie hatte die E-Mail geschrieben.']),
    C('tense_selection', 'Nachdem wir die Wohnung ___, zogen wir um.', ['gefunden hatten', 'gefunden haben', 'fanden'], 0),
    O('word_ordering', 'After she had eaten, she went to sleep. // Yemek yedikten sonra uyumaya gitti. // Nakon što je jela, otišla je spavati.', 'Nachdem || sie || gegessen || hatte || , || ging || sie || schlafen'),
  ],
  rel: ['de-g-praeteritum', 'de-g-temporal-clauses', 'de-g-perfekt-sein'],
},
{
  id: 'de-g-als-wenn', cat: 'conjunctions',
  title: 'als or wenn? // als mı wenn mi? // als ili wenn?',
  exp: {
    en: `Both **als** and **wenn** can mean *when*, and both send the verb to the end. The difference is about **time and frequency**:

| | past | present/future |
|---|---|---|
| **once** | **als** | wenn |
| **repeatedly** | **wenn** (often *immer wenn*) | wenn |

- ***Als** ich zehn **war**, zogen wir nach Köln.* (one period in the past)
- ***Wenn** wir Oma **besuchten**, gab es immer Kuchen.* (every time)
- ***Wenn** ich nach Hause **komme**, rufe ich dich an.* (future)

Don't confuse it with **wann** (question word): *Wann kommst du?* — *Ich weiß nicht, wann er kommt.* English "when" covers all three!`,
    tr: `**als** ve **wenn** ikisi de "-dığında / -ınca" anlamına gelebilir ve ikisi de fiili sona gönderir. Fark **zaman ve sıklıkla** ilgilidir:

| | geçmiş | şimdi/gelecek |
|---|---|---|
| **bir kez** | **als** | wenn |
| **tekrar tekrar** | **wenn** (çoğu zaman *immer wenn*) | wenn |

- ***Als** ich zehn **war**, zogen wir nach Köln.* — On yaşındayken Köln'e taşındık. (geçmişte tek bir dönem)
- ***Wenn** wir Oma **besuchten**, gab es immer Kuchen.* — Ninemi ziyaret ettiğimizde **her seferinde** kek olurdu.
- ***Wenn** ich nach Hause **komme**, rufe ich dich an.* — Eve gelince seni ararım.

Türkçede "-dığında" hepsini karşılar; bu yüzden kendinize sorun: **Geçmişte tek sefer mi?** → als.

**wann** soru sözcüğüdür: *Wann kommst du?* — Ne zaman geliyorsun? *Ich weiß nicht, wann er kommt.*`,
    bs: `I **als** i **wenn** mogu značiti "kad(a)", i oba šalju glagol na kraj. Razlika je u **vremenu i učestalosti**:

| | prošlost | sadašnjost/budućnost |
|---|---|---|
| **jednom** | **als** | wenn |
| **više puta** | **wenn** (često *immer wenn*) | wenn |

- ***Als** ich zehn **war**, zogen wir nach Köln.* — Kad sam imao deset godina, preselili smo se u Köln. (jedan period)
- ***Wenn** wir Oma **besuchten**, gab es immer Kuchen.* — Kad god bismo posjetili nanu, bilo je kolača.
- ***Wenn** ich nach Hause **komme**, rufe ich dich an.* — Kad dođem kući, nazvat ću te.

Bosanski "kad" pokriva sve slučajeve. Pomaže: ako u bosanskom možete reći **"kad god"** → wenn; jednokratni događaj u prošlosti → als.

**wann** je upitna riječ: *Wann kommst du?* — Kad dolaziš? *Ich weiß nicht, wann er kommt.*`,
  },
  rules: [
    ['als: one event or period in the past // als: geçmişte tek olay/dönem // als: jedan događaj ili period u prošlosti',
     'Also for life periods: als Kind, als ich jung war. // Hayat dönemleri için de: als ich jung war. // I za životne periode: als ich jung war.',
     [['Als ich das erste Mal in Berlin war, regnete es.', 'When I was in Berlin for the first time, it rained. // Berlin\'e ilk geldiğimde yağmur yağıyordu. // Kad sam prvi put bio u Berlinu, padala je kiša.']]],
    ['wenn: repeated past, present, future // wenn: geçmişte tekrar, şimdi, gelecek // wenn: ponavljanje u prošlosti, sadašnjost, budućnost',
     'immer wenn / jedes Mal wenn make the repetition clear. // immer wenn / jedes Mal wenn tekrarı belirginleştirir. // immer wenn / jedes Mal wenn naglašavaju ponavljanje.',
     [['Immer wenn es schneite, bauten wir einen Schneemann.', 'Whenever it snowed, we built a snowman. // Ne zaman kar yağsa kardan adam yapardık. // Kad god je padao snijeg, pravili smo snjegovića.']]],
  ],
  mist: [
    ['Wenn ich gestern nach Hause kam, war niemand da.', 'Als ich gestern nach Hause kam, war niemand da.', 'One event in the past → als. // Geçmişte tek olay → als. // Jedan događaj u prošlosti → als.'],
    ['Als ich Zeit habe, rufe ich dich an.', 'Wenn ich Zeit habe, rufe ich dich an.', 'Future/present → wenn. // Gelecek/şimdi → wenn. // Budućnost/sadašnjost → wenn.'],
    ['Wann ich klein war, …', 'Als ich klein war, …', 'wann is only a question word. // wann yalnızca soru sözcüğüdür. // wann je samo upitna riječ.'],
  ],
  x: [
    Z('fill_blank', '___ ich 2015 nach Deutschland kam, sprach ich kein Wort Deutsch.', [['Als', ['Als', 'Wenn', 'Wann']]]),
    Z('multiple_blanks', '___ wir als Kinder bei Opa waren, durften wir lange aufbleiben. ___ ich zwölf war, starb er leider. Ich denke oft an ihn, ___ ich seine Fotos sehe.', [['Wenn', ['Als', 'Wenn', 'Wann']], ['Als', ['Als', 'Wenn', 'Wann']], ['wenn', ['als', 'wenn', 'wann']]]),
    K('word_categorization', [['als', ['Als ich geheiratet habe, …', 'Als Kind …', 'Als der Krieg zu Ende war, …']], ['wenn', ['Immer wenn ich krank war, …', 'Wenn du morgen kommst, …', 'Jedes Mal, wenn es regnete, …']]]),
    I('sentence_transformation', 'Verbinden Sie mit als: Ich war 18. Ich habe den Führerschein gemacht. (Präteritum: machte)', ['Als ich 18 war, machte ich den Führerschein.', 'Als ich 18 war, habe ich den Führerschein gemacht.']),
  ],
  rel: ['de-g-wenn-clauses', 'de-g-temporal-clauses', 'de-g-subordinate-clauses'],
},
{
  id: 'de-g-verbs-with-prepositions', cat: 'verbs',
  title: 'Verbs with prepositions // Edat alan fiiller // Glagoli s prijedlozima',
  exp: {
    en: `Many German verbs are tied to a **fixed preposition**, often a different one from English:
- *warten **auf** + Akk.* — wait **for**
- *denken **an** + Akk.* — think **of/about**
- *sich interessieren **für** + Akk.* — be interested **in**
- *sich freuen **auf** + Akk.* — look forward **to** / *sich freuen **über** + Akk.* — be happy **about**
- *träumen **von** + Dat.* — dream **of**
- *Angst haben **vor** + Dat.* — be afraid **of**
- *teilnehmen **an** + Dat.* — take part **in**
- *sprechen **mit** + Dat. **über** + Akk.* — talk **to** sb **about** sth

The preposition also fixes the **case**. With two-way prepositions (*an, auf, über, vor, in*) used with verbs, the case is not about place — you simply learn it: *auf/über* are almost always accusative, *vor* is dative.

**Learn verb + preposition + case as one unit:** *warten auf + A.*`,
    tr: `Birçok Almanca fiil **sabit bir edatla** kullanılır. Türkçede bunun karşılığı çoğu zaman bir **hâl ekidir**:
- *warten **auf** + Akk.* — **-i** beklemek
- *denken **an** + Akk.* — **-i** düşünmek
- *sich interessieren **für** + Akk.* — **-e** ilgi duymak
- *sich freuen **auf** + Akk.* — **-i** dört gözle beklemek / *sich freuen **über** + Akk.* — **-e** sevinmek
- *träumen **von** + Dat.* — **-i** hayal etmek
- *Angst haben **vor** + Dat.* — **-den** korkmak
- *teilnehmen **an** + Dat.* — **-e** katılmak
- *sprechen **mit** + Dat. **über** + Akk.* — biri**yle** bir şey **hakkında** konuşmak

Edat aynı zamanda **hâli** de belirler. *an, auf, über, vor, in* gibi iki yönlü edatlar fiille kullanıldığında yer anlamı taşımaz; hâli ezberlemek gerekir: *auf/über* neredeyse her zaman Akkusativ, *vor* Dativ.

Türkçe ekten edat tahmin edilemez (*-den korkmak = Angst vor*, ama *-den hoşlanmak* edatsız: *mögen*). **Fiil + edat + hâli birlikte öğrenin:** *warten auf + A.*`,
    bs: `Mnogi njemački glagoli imaju **fiksan prijedlog**. I bosanski ima glagole s prijedlozima (*čekati na, misliti na, sanjati o*), ali se prijedlozi često ne poklapaju:
- *warten **auf** + Akk.* — čekati (na)
- *denken **an** + Akk.* — misliti **na**
- *sich interessieren **für** + Akk.* — zanimati se **za**
- *sich freuen **auf** + Akk.* — radovati se (budućem) / *sich freuen **über** + Akk.* — radovati se (nečemu što je tu)
- *träumen **von** + Dat.* — sanjati **o**
- *Angst haben **vor** + Dat.* — bojati se (genitiv bez prijedloga!)
- *teilnehmen **an** + Dat.* — učestvovati **u**
- *sprechen **mit** + Dat. **über** + Akk.* — razgovarati **s** nekim **o** nečemu

Prijedlog određuje i **padež**. Kod *an, auf, über, vor, in* uz glagole padež ne zavisi od mjesta — treba ga naučiti: *auf/über* skoro uvijek akuzativ, *vor* dativ. Pazite: bosanski "o" ide s lokativom, ali njemački *über* uz glagole traži **akuzativ**: *über **den** Film sprechen.*

**Učite glagol + prijedlog + padež zajedno:** *warten auf + A.*`,
  },
  rules: [
    ['Prepositions with accusative // Akkusativ alan edatlar // Prijedlozi s akuzativom',
     'warten auf, sich freuen auf/über, denken an, sich erinnern an, sich interessieren für, sich ärgern über, sich kümmern um, sich bewerben um. // warten auf, sich freuen auf/über, denken an, sich erinnern an, sich interessieren für, sich ärgern über, sich kümmern um, sich bewerben um. // warten auf, sich freuen auf/über, denken an, sich erinnern an, sich interessieren für, sich ärgern über, sich kümmern um, sich bewerben um.',
     [['Ich warte schon eine Stunde auf den Bus.', 'I have been waiting for the bus for an hour. // Bir saattir otobüsü bekliyorum. // Već sat vremena čekam autobus.'],
      ['Erinnerst du dich an unseren ersten Urlaub?', 'Do you remember our first holiday? // İlk tatilimizi hatırlıyor musun? // Sjećaš li se našeg prvog odmora?']]],
    ['Prepositions with dative // Dativ alan edatlar // Prijedlozi s dativom',
     'träumen von, Angst haben vor, teilnehmen an, sprechen mit, sich verabreden mit, fragen nach, gehören zu, sich trennen von. // träumen von, Angst haben vor, teilnehmen an, sprechen mit, sich verabreden mit, fragen nach, gehören zu, sich trennen von. // träumen von, Angst haben vor, teilnehmen an, sprechen mit, sich verabreden mit, fragen nach, gehören zu, sich trennen von.',
     [['Sie hat Angst vor der Prüfung.', 'She is afraid of the exam. // Sınavdan korkuyor. // Boji se ispita.'],
      ['Er träumt von einem Haus am Meer.', 'He dreams of a house by the sea. // Deniz kenarında bir ev hayal ediyor. // Sanja o kući na moru.']]],
    ['sich freuen auf vs. über // sich freuen auf ile über // sich freuen auf i über',
     'auf = something in the future; über = something present or past. // auf = gelecekteki bir şey; über = şimdiki ya da geçmiş bir şey. // auf = nešto buduće; über = nešto sadašnje ili prošlo.',
     [['Ich freue mich auf den Urlaub. Ich freue mich über dein Geschenk.', 'I\'m looking forward to the holiday. I\'m happy about your present. // Tatili dört gözle bekliyorum. Hediyene çok sevindim. // Radujem se odmoru. Radujem se tvom poklonu.']]],
  ],
  mist: [
    ['Ich warte für den Bus.', 'Ich warte auf den Bus.', 'English "wait for" → warten auf. // warten auf kalıbıdır. // Kaže se warten auf.'],
    ['Wir sprechen über dem Film.', 'Wir sprechen über den Film.', 'sprechen über + accusative. // sprechen über + Akkusativ. // sprechen über + akuzativ (ne lokativ!).'],
    ['Ich interessiere mich an Musik.', 'Ich interessiere mich für Musik.', 'sich interessieren für. // sich interessieren für kalıbıdır. // sich interessieren für (zanimati se za).'],
    ['Er hat Angst von Hunden.', 'Er hat Angst vor Hunden.', 'Angst haben vor + dative. // Angst haben vor + Dativ. // Angst haben vor + dativ.'],
  ],
  x: [
    M('word_matching', [['warten', 'auf + A'], ['träumen', 'von + D'], ['sich interessieren', 'für + A'], ['Angst haben', 'vor + D'], ['teilnehmen', 'an + D'], ['sich kümmern', 'um + A']]),
    Z('fill_blank', 'Ich freue mich sehr ___ das Wochenende. Wir nehmen ___ einem Stadtlauf teil.', [['auf', ['auf', 'über', 'für']], ['an', ['an', 'bei', 'in']]],
      'I\'m really looking forward to the weekend. We are taking part in a city run. // Hafta sonunu dört gözle bekliyorum. Bir şehir koşusuna katılıyoruz. // Jako se radujem vikendu. Učestvujemo u gradskoj trci.'),
    C('case_selection', 'Er denkt oft an ___ Kindheit in Mostar.', ['seine', 'seiner', 'seinem'], 0),
    I('grammar_correction', 'Korrigieren Sie: Sie ärgert sich auf ihren Kollegen.', ['Sie ärgert sich über ihren Kollegen.']),
  ],
  rel: ['de-g-prepositional-adverbs', 'de-g-reflexive-verbs', 'de-g-accusative-case', 'de-g-dative-case'],
},
];
