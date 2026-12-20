// B2 grammar topics for chapters 14–21: pluperfect, persuasive-language, numbers-statistics, gender-sensitive-language
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-pluperfect', level: 'B2', cat: 'verbs',
    t: 'The pluperfect: bio sam otišao, bila je zaboravila // Das Plusquamperfekt: bio sam otišao // Pluskvamperfekt: bio sam otišao',
    e: [
      'The **pluperfect** (*pluskvamperfekat*) expresses an action that was completed **before another past action** – the “past of the past”.\n\n**Form:** perfect of *biti* + active participle of the main verb:\n\n| | masc. | fem. |\n|---|---|---|\n| ja | *bio sam otišao* | *bila sam otišla* |\n| ti | *bio si otišao* | *bila si otišla* |\n| on/ona | *bio je otišao* | *bila je otišla* |\n| mi | *bili smo otišli* | *bile smo otišle* |\n| vi | *bili ste otišli* | *bile ste otišle* |\n| oni/one | *bili su otišli* | *bile su otišle* |\n\nAn older, literary form uses the imperfect of *biti*: *bijah otišao, bijaše rekao*. You only need to recognise it.\n\n**Use:**\n1. **Anteriority**, when the order of events matters: *Kad smo stigli na stanicu, voz je već bio otišao.* (When we arrived, the train had already left.)\n2. **An earlier state that was later reversed**: *Bio sam zaboravio ključeve, pa sam se vratio.* (I had forgotten my keys – and then remembered.)\n3. **Background in narration and memories**: *Te godine smo se bili preselili u Tuzlu.*\n\n**In everyday speech** the simple perfect often replaces it when the order is clear from words like *već, prije toga, ranije*: *Kad smo stigli, voz je već otišao.* Both are correct; the pluperfect is more precise and slightly more formal or narrative.',
      'Das **Plusquamperfekt** drückt eine Handlung aus, die **vor einer anderen vergangenen Handlung** abgeschlossen war. Form: Perfekt von *biti* + Partizip: *bio sam otišao, bila je otišla*. Literarisch auch *bijah otišao*. Gebrauch: 1. Vorzeitigkeit (*Kad smo stigli, voz je već bio otišao*), 2. früherer, später aufgehobener Zustand (*Bio sam zaboravio ključeve*), 3. Hintergrund in Erzählungen und Erinnerungen. Umgangssprachlich ersetzt oft das Perfekt mit *već, ranije* das Plusquamperfekt.',
      '**Pluskvamperfekt**, geçmişteki **başka bir eylemden önce** tamamlanmış bir eylemi anlatır (“-mişti”). Biçim: *biti*nin perfekatı + etken ortaç: *bio sam otišao, bila je otišla*. Edebî dilde *bijah otišao*. Kullanım: 1. öncelik (*Kad smo stigli, voz je već bio otišao* – vardığımızda tren çoktan gitmişti), 2. sonradan değişen önceki durum (*Bio sam zaboravio ključeve* – anahtarları unutmuştum), 3. anlatı ve anılarda arka plan. Konuşmada *već, ranije* ile çoğu zaman basit perfekat yeterlidir.',
    ],
    rules: [
      ['Form: bio + participle // Form: bio + Partizip // Biçim: bio + ortaç', 'Both participles agree with the subject: bila sam došla, bili su otišli. // Beide Partizipien richten sich nach dem Subjekt. // Her iki ortaç da özneyle uyumludur.', [['Kad je Amra stigla, gosti su već bili otišli.', 'When Amra arrived, the guests had already left. // Als Amra ankam, waren die Gäste schon gegangen. // Amra geldiğinde misafirler çoktan gitmişti.']]],
      ['Reversed earlier state // Aufgehobener Zustand // Sonradan değişen durum', 'Bio sam zaboravio = I had forgotten (but then remembered). // Ich hatte es vergessen (dann fiel es mir ein). // Unutmuştum (sonra hatırladım).', [['Bila sam izgubila nadu, a onda je stiglo pismo.', 'I had lost hope, and then the letter arrived. // Ich hatte die Hoffnung verloren, dann kam der Brief. // Umudumu yitirmiştim, sonra mektup geldi.']]],
      ['Literary form // Literarische Form // Edebî biçim', 'bijah/bijaše + participle, only to recognise. // nur erkennen // yalnızca tanımak için', [['Bijaše već pala noć kad se vratiše.', 'Night had already fallen when they returned. // Es war schon Nacht, als sie zurückkehrten. // Döndüklerinde gece çoktan çökmüştü.']]],
    ],
    mist: [
      ['Kad smo stigli, voz je bio otišla.', 'Kad smo stigli, voz je već bio otišao.', 'Both participles agree with “voz” (masc.). // Beide Partizipien maskulin. // Her iki ortaç da eril.'],
      ['Bio sam otišla.', 'Bila sam otišla. / Bio sam otišao.', 'Do not mix genders in the two participles. // Kein Genusmix. // İki ortaçta cinsiyetleri karıştırmayın.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Kad sam se probudila, sunce je već bilo izašlo.', 'Kad sam se probudila, sunce je već bio izašla.', 'Kad sam se probudila, sunce je već bilo izašao.'], 0),
      Z('verb_conjugation', 'Kad je policija stigla, lopovi su već ___ (pobjeći). :: bili pobjegli,bio pobjegao,bile pobjegle', ['bili pobjegli'], 'When the police arrived, the thieves had already fled. // Als die Polizei kam, waren die Diebe schon geflohen. // Polis geldiğinde hırsızlar çoktan kaçmıştı.'),
      I('sentence_transformation', 'Pluperfect: “Zaboravila sam kišobran, pa sam se vratila.” → // Plusquamperfekt: // Pluskvamperfekt:', 'Bila sam zaboravila kišobran, pa sam se vratila.'),
    ],
    rel: ['bs-g-pluperfect-intro', 'bs-g-narrative-tenses', 'bs-g-reported-speech-advanced'],
  },
  {
    id: 'bs-g-persuasive-language', level: 'B2', cat: 'style',
    t: 'Persuasive language: zar ne bi bilo bolje …?, upravo zato, svi znamo // Überzeugende Sprache // İkna edici dil',
    e: [
      'Persuasive texts (speeches, adverts, campaigns, opinion columns) use a small set of recognisable devices. At B2 you should be able to **use** them and to **notice** when they are used on you.\n\n| device | example |\n|---|---|\n| rhetorical question | *Zar ne bi bilo bolje da djeca idu pješice u školu?* |\n| inclusive “we” | *Svi mi želimo čist grad.* / *Hajde da zajedno …* |\n| emphasis particles | *upravo zato, baš ovdje, čak i djeca, ni manje ni više nego* |\n| contrast for effect | *Ne trebaju nam obećanja, nego rezultati.* |\n| triads (three items) | *čist, siguran i zelen grad* |\n| appeal to emotion | *Zamislite svoje dijete na ovom raskršću.* |\n| appeal to authority / evidence | *Prema podacima Zavoda za statistiku …* (only if real!) |\n| imperative / call to action | *Potpišite peticiju! Dođite u subotu!* |\n\n**Manipulative devices to recognise:** generalisations (*svi znaju, niko ne vjeruje*), false dilemmas (*ili ovo ili propast*), vague sources (*stručnjaci kažu, kako se priča*), loaded words (*skandalozno, sramotno*).\n\n**Register:** a speech or campaign may be emotional; an opinion essay should stay argumentative and support claims with real, checkable evidence.',
      'Überzeugende Texte nutzen typische Mittel: rhetorische Frage (*Zar ne bi bilo bolje …?*), inklusives „wir“ (*Svi mi želimo …*), Betonungspartikeln (*upravo zato, čak i*), Kontrast (*Ne obećanja, nego rezultati*), Dreierfiguren, Appell an Gefühle, Berufung auf (echte!) Quellen, Imperativ. Manipulation erkennen: Verallgemeinerungen (*svi znaju*), falsche Dilemmata, vage Quellen (*stručnjaci kažu*), wertende Wörter.',
      'İkna edici metinler belirli araçlar kullanır: retorik soru (*Zar ne bi bilo bolje …?*), kapsayıcı “biz” (*Svi mi želimo …*), vurgu edatları (*upravo zato, čak i*), karşıtlık (*obećanja değil rezultati*), üçlemeler, duygulara seslenme, (gerçek!) kaynaklara dayanma, emir kipi. Manipülasyonu tanıyın: genellemeler (*svi znaju*), yanlış ikilemler, belirsiz kaynaklar (*stručnjaci kažu*), yüklü sözcükler.',
    ],
    rules: [
      ['Rhetorical question // Rhetorische Frage // Retorik soru', 'Zar ne …? / Zar nije …? expects “yes”. // Erwartet „ja“. // “Evet” cevabı bekler.', [['Zar nije vrijeme da i naš grad dobije biciklističke staze?', 'Isn’t it time our town got cycle lanes too? // Ist es nicht Zeit, dass auch unsere Stadt Radwege bekommt? // Şehrimizin de bisiklet yolları alma zamanı gelmedi mi?']]],
      ['Contrast for effect // Kontrast // Etkili karşıtlık', 'Ne … nego … // nicht … sondern … // … değil, …', [['Ne trebaju nam nove riječi, nego nova djela.', 'We don’t need new words, but new deeds. // Wir brauchen keine neuen Worte, sondern neue Taten. // Yeni sözlere değil, yeni icraatlara ihtiyacımız var.']]],
      ['Vague sources // Vage Quellen // Belirsiz kaynaklar', 'Replace “stručnjaci kažu” with a real, named source – or drop the claim. // Durch echte Quelle ersetzen oder streichen. // Gerçek bir kaynakla değiştirin ya da iddiayı çıkarın.', [['Kako navodi izvještaj općine iz prošle godine, …', 'As last year’s municipal report states, … // Wie der Bericht der Gemeinde vom letzten Jahr angibt … // Belediyenin geçen yılki raporunun belirttiği gibi …']]],
    ],
    mist: [
      ['Svi znaju da je to najbolje rješenje.', 'Mnogi smatraju da je to dobro rješenje, jer …', 'Avoid generalisations; give a reason. // Verallgemeinerung vermeiden. // Genellemeden kaçının, gerekçe verin.'],
      ['Stručnjaci kažu da …', 'Prema [named source], …', 'Name the source or leave it out. // Quelle nennen. // Kaynağı belirtin.'],
    ],
    x: [
      K('word_categorization', [['fair persuasion // faire Überzeugung // adil ikna', ['Zar ne bi bilo bolje …?', 'Prema izvještaju općine …', 'Hajde da zajedno …']], ['manipulation // Manipulation // manipülasyon', ['Svi znaju da …', 'Ili ovo ili propast!', 'Stručnjaci kažu …']]]),
      C('correct_sentence_selection', 'Which sentence is a rhetorical question? // Welcher Satz ist eine rhetorische Frage? // Hangisi retorik soru?', ['Zar nije vrijeme da nešto promijenimo?', 'Koliko je sati?', 'Gdje je stanica?'], 0),
      I('sentence_transformation', 'Make it a contrast with “ne … nego”: “Trebaju nam rezultati, a ne obećanja.” → // Mit „ne … nego“: // “ne … nego” ile:', 'Ne trebaju nam obećanja, nego rezultati.'),
    ],
    rel: ['bs-g-argument-structure', 'bs-g-rhetoric', 'bs-g-discourse-markers'],
  },
  {
    id: 'bs-g-numbers-statistics', level: 'B2', cat: 'numbers',
    t: 'Numbers and statistics: posto, polovina, trećina, porastao za, u prosjeku // Zahlen und Statistik // Sayılar ve istatistik',
    e: [
      'Talking about data needs a few fixed patterns.\n\n**Percentages:** *posto* is invariable: *pet posto, dvadeset posto građana* (genitive plural after it). In writing: *20 %* or *20 posto*; *procenat/postotak* = the percentage: *procenat nezaposlenih*.\n\n**Fractions:** *polovina/pola* (half), *trećina* (third), *četvrtina* (quarter), *dvije trećine, tri četvrtine*: *Trećina ispitanika je odgovorila …* (verb usually agrees with the fraction: feminine singular).\n\n**Change:** *porasti / pasti / smanjiti se / povećati se* **za** + amount (by) and **na** + amount (to): *Broj turista je porastao **za** 10 % **na** 2 miliona.* *Udvostručiti se* (to double), *prepoloviti se* (to halve).\n\n**Approximation and comparison:** *oko, otprilike, gotovo, nešto više od, manje od, u prosjeku, u poređenju s, u odnosu na*.\n\n**Agreement:** after 2–4 → *su porasla/porasle* or neutral *je poraslo*; after 5+ and *posto* → neuter singular is common: *Dvadeset posto građana **je glasalo**.*\n\n**Ethics:** quote only real data with a named source and year (*prema podacima Agencije za statistiku BiH za 2021. godinu*). In exercises, invented figures must be marked as invented.',
      'Daten beschreiben: *posto* ist unveränderlich (*pet posto građana*, Gen. Pl.). Brüche: *polovina, trećina, četvrtina*. Veränderung: *porasti/pasti za* (um) und *na* (auf): *porastao za 10 % na 2 miliona*. Annäherung: *oko, otprilike, u prosjeku, u odnosu na*. Kongruenz: nach 5+ und *posto* meist Neutrum Singular (*20 posto građana je glasalo*). Nur echte Daten mit Quelle und Jahr zitieren; erfundene Zahlen kennzeichnen.',
      'Veri anlatmak: *posto* çekimsizdir (*pet posto građana*, çoğul -in hali). Kesirler: *polovina, trećina, četvrtina*. Değişim: *porasti/pasti za* (… kadar) ve *na* (…’e): *za 10 % na 2 miliona*. Yaklaşıklık: *oko, otprilike, u prosjeku, u odnosu na*. Uyum: 5+ ve *posto*dan sonra çoğunlukla nötr tekil (*20 posto građana je glasalo*). Yalnızca kaynağı ve yılı belli gerçek verileri aktarın; uydurma sayıları belirtin.',
    ],
    rules: [
      ['za vs. na // za vs. na // za ve na', 'za = by how much, na = to what level. // za = um, na = auf. // za = ne kadar, na = hangi düzeye.', [['Cijena je porasla za pet maraka, na trideset maraka. (izmišljen primjer)', 'The price rose by five marks, to thirty marks. (invented example) // Der Preis stieg um fünf auf dreißig Mark. (erfundenes Beispiel) // Fiyat beş mark artarak otuz marka çıktı. (uydurma örnek)']]],
      ['Fractions // Brüche // Kesirler', 'trećina/polovina + genitive; verb in fem. sg. // Verb fem. Sg. // fiil dişil tekil', [['Polovina ispitanika je rekla da čita vijesti na mobitelu. (izmišljen primjer)', 'Half of the respondents said they read news on their phone. (invented) // Die Hälfte der Befragten … (erfunden) // Katılımcıların yarısı … (uydurma)']]],
      ['posto + genitive plural // posto + Gen. Pl. // posto + çoğul -in hali', 'Neuter singular verb is usual. // Meist Neutrum Sg. // Fiil genellikle nötr tekil.', [['Oko trideset posto studenata radi uz studij. (izmišljen primjer)', 'About thirty percent of students work while studying. (invented) // Etwa dreißig Prozent … (erfunden) // Öğrencilerin yüzde otuzu kadarı … (uydurma)']]],
    ],
    mist: [
      ['porastao na 10 % (meaning: by 10 %)', 'porastao za 10 %', 'za = by, na = to. // za = um, na = auf. // za = kadar, na = -e.'],
      ['dvadeset posta', 'dvadeset posto', '“posto” does not change. // „posto“ ist unveränderlich. // “posto” çekimlenmez.'],
    ],
    x: [
      Z('fill_blank', 'Broj korisnika se povećao ___ polovinu. :: za,na,od', ['za'], 'The number of users increased by half. // Die Zahl der Nutzer stieg um die Hälfte. // Kullanıcı sayısı yarı yarıya arttı.'),
      M('word_matching', [['polovina', '1/2'], ['trećina', '1/3'], ['četvrtina', '1/4'], ['dvije trećine', '2/3']], { i: 'Match words and fractions. // Wörter und Brüche zuordnen. // Sözcükleri ve kesirleri eşleştirin.' }),
      C('correct_sentence_selection', WHICH, ['Dvadeset posto građana je glasalo poštom. (izmišljen primjer)', 'Dvadeset posta građana je glasalo poštom.', 'Dvadeset posto građani su glasali poštom.'], 0),
    ],
    rel: ['bs-g-numbers-large', 'bs-g-numbers-genitive', 'bs-g-collective-numbers'],
  },
  {
    id: 'bs-g-gender-sensitive-language', level: 'B2', cat: 'word-formation',
    t: 'Gender-sensitive language: nastavnik/nastavnica, studenti i studentice // Geschlechtersensible Sprache // Cinsiyete duyarlı dil',
    e: [
      'Bosnian has grammatical gender, so job titles and group nouns show whether we mean men, women or both.\n\n**Feminine job titles** are formed with suffixes:\n\n| suffix | examples |\n|---|---|\n| **-ica** | *nastavnik → nastavnica, profesor → profesorica*, *advokat → advokatica* |\n| **-ka** | *student → studentkinja / studentica, Bosanac → Bosanka, novinar → novinarka* |\n| **-inja** | *psiholog → psihologinja, biolog → biologinja, sudija → sutkinja* |\n| **-ica / -ka** (varies) | *ministar → ministrica / ministarka, doktor → doktorica* |\n\nUsage varies between speakers and institutions (*profesorica* vs. *profesor* for a woman); official texts in BiH increasingly use both forms.\n\n**Mixed groups:** traditionally the masculine plural covers everyone (*studenti* = male and female students). Gender-sensitive alternatives:\n- doublets: *studenti i studentice*, *građani i građanke*, *poštovane kolegice i kolege*\n- slash forms in forms/notices: *student/ica*, *kandidat/kinja*\n- neutral wording: *osobe koje studiraju*, *stanovništvo*, *zaposleni* (adjectival nouns)\n\n**Agreement:** a female professional takes feminine agreement even with a masculine title: *Doktor Hodžić je rekla …* (possible) – but *Doktorica Hodžić je rekla …* is now common.\n\nThis is a socially discussed topic; there is no single correct answer. At B2, recognise all variants and choose consistently within one text.',
      'Bosnisch hat grammatisches Geschlecht. Feminine Berufsbezeichnungen: *-ica* (*nastavnica, profesorica*), *-ka/-kinja* (*novinarka, studentkinja*), *-inja* (*psihologinja*). Der Gebrauch variiert. Gemischte Gruppen: traditionell maskuliner Plural; geschlechtersensibel: Doppelformen (*studenti i studentice*), Schrägstrich (*student/ica*), neutrale Formulierungen (*zaposleni, osobe koje …*). Gesellschaftlich diskutiert – innerhalb eines Textes konsequent bleiben.',
      'Boşnakçada dilbilgisel cinsiyet vardır. Dişil meslek adları: *-ica* (*nastavnica, profesorica*), *-ka/-kinja* (*novinarka, studentkinja*), *-inja* (*psihologinja*). Kullanım değişkendir. Karma gruplar: geleneksel olarak eril çoğul; cinsiyete duyarlı seçenekler: ikili biçimler (*studenti i studentice*), eğik çizgi (*student/ica*), nötr ifadeler (*zaposleni, osobe koje …*). Tartışılan bir konudur; bir metin içinde tutarlı olun.',
    ],
    rules: [
      ['Feminine titles // Feminine Titel // Dişil unvanlar', '-ica, -ka/-kinja, -inja // -ica, -ka/-kinja, -inja // -ica, -ka/-kinja, -inja', [['Novinarka je razgovarala s psihologinjom i jednom profesoricom.', 'The (female) journalist talked to a (female) psychologist and a (female) professor. // Die Journalistin sprach mit einer Psychologin und einer Professorin. // Kadın gazeteci bir kadın psikolog ve bir kadın profesörle konuştu.']]],
      ['Doublets // Doppelformen // İkili biçimler', 'Polite openings and announcements. // Höfliche Anreden und Mitteilungen. // Nazik hitaplar ve duyurular.', [['Poštovane kolegice i kolege, dobro došli.', 'Dear colleagues (female and male), welcome. // Liebe Kolleginnen und Kollegen, willkommen. // Değerli meslektaşlarım (kadın ve erkek), hoş geldiniz.']]],
      ['Neutral wording // Neutrale Formulierung // Nötr ifade', 'zaposleni, stanovništvo, osobe koje … // zaposleni, stanovništvo // zaposleni, stanovništvo', [['Svi zaposleni dobit će obavijest mailom.', 'All employees will receive a notice by email. // Alle Beschäftigten erhalten eine Mitteilung per E-Mail. // Tüm çalışanlar e-postayla bildirim alacak.']]],
    ],
    mist: [
      ['Poštovane kolege i kolegice, … Dragi studenti, …', 'Poštovane kolegice i kolege, … Drage studentice i studenti, …', 'Stay consistent within one text. // Im Text konsequent bleiben. // Metin içinde tutarlı olun.'],
      ['psihologica', 'psihologinja', 'Nouns in -log take -inja. // -log → -loginja. // -log ile bitenler -inja alır.'],
    ],
    x: [
      M('word_matching', [['novinar', 'novinarka'], ['psiholog', 'psihologinja'], ['nastavnik', 'nastavnica'], ['student', 'studentica']], { i: 'Match masculine and feminine. // Maskulin und feminin zuordnen. // Eril ve dişili eşleştirin.' }),
      Z('affix_exercise', 'Naša nova biolog___ dolazi iz Bihaća. :: inja,ica,ka', ['inja'], 'Our new (female) biologist comes from Bihać. // Unsere neue Biologin kommt aus Bihać. // Yeni kadın biyoloğumuz Bihać’tan geliyor.'),
      C('correct_sentence_selection', 'Which opening is gender-sensitive and consistent? // Welche Anrede ist geschlechtersensibel und konsequent? // Hangi hitap cinsiyete duyarlı ve tutarlı?', ['Drage studentice i studenti, poštovane kolegice i kolege …', 'Dragi studenti, poštovane kolegice i kolege …', 'Drage studentice, dragi svi …'], 0),
    ],
    rel: ['bs-g-noun-gender', 'bs-g-word-formation', 'bs-g-register-styles'],
  },
];
