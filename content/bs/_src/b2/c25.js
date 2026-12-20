// B2 c25 Posao i život – Work–life balance
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Working conditions: productivity, availability after hours, a four-day week. // Arbeitsbedingungen: Produktivität, Erreichbarkeit, Vier-Tage-Woche. // Çalışma koşulları: verimlilik, mesai dışı ulaşılabilirlik, dört günlük hafta.',
    r: 'prekovremeni-rad radno-vrijeme poslodavac zaposlenik plata sindikat dostupnost',
    v: [
      n('produktivnost', 'f', null, 'productivity // die Produktivität // verimlilik'),
      v('efikasan', 'adjective', 'efficient // effizient // verimli|etkili', { f: { f: 'efikasna', n: 'efikasno' } }),
      n('četverodnevna radna sedmica', 'f', null, 'four-day working week // die Vier-Tage-Woche // dört günlük çalışma haftası'),
      n('satnica', 'f', 'satnice', 'hourly wage // der Stundenlohn // saat ücreti'),
      v('neplaćen', 'adjective', 'unpaid // unbezahlt // ücretsiz|ödenmemiş', { f: { f: 'neplaćena', n: 'neplaćeno' } }),
      n('pravo na isključenje', 'n', null, 'right to disconnect // das Recht auf Nichterreichbarkeit // bağlantıyı kesme hakkı'),
      n('radna atmosfera', 'f', null, 'working atmosphere // das Arbeitsklima // çalışma ortamı'),
    ],
    s: [
      s('Neki poslodavci očekuju stalnu dostupnost, čak i vikendom.', 'Some employers expect constant availability, even at weekends. // Manche Arbeitgeber erwarten ständige Erreichbarkeit, sogar am Wochenende. // Bazı işverenler hafta sonları bile sürekli ulaşılabilir olmayı bekliyor.', 'dostupnost'),
      s('Pobornici četverodnevne radne sedmice tvrde da ljudi tako postaju efikasniji.', 'Supporters of the four-day week claim that people become more efficient that way. // Befürworter der Vier-Tage-Woche behaupten, Menschen würden so effizienter. // Dört günlük haftanın savunucuları insanların böyle daha verimli olduğunu iddia ediyor.', 'efikasniji'),
      s('Prekovremeni sati u toj firmi su često neplaćeni.', 'Overtime hours at that company are often unpaid. // Überstunden in dieser Firma sind oft unbezahlt. // O şirkette fazla mesai saatleri çoğu zaman ödenmiyor.', 'neplaćeni'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['satnica', 'iznos koji se plaća za jedan sat rada'], ['dostupnost', 'mogućnost da te neko kontaktira'], ['pravo na isključenje', 'pravo da poslije posla ne odgovaraš na poruke'], ['produktivnost', 'koliko se uradi za određeno vrijeme']], { i: I2.def }),
      C('antonym_selection', 'plaćen ↔ ?', ['neplaćen', 'efikasan', 'dostupan'], 0, { i: I2.ant }),
      K('word_categorization', [['good for balance // gut für die Balance // denge için iyi', ['pravo na isključenje', 'četverodnevna radna sedmica', 'dobra radna atmosfera']], ['bad for balance // schlecht für die Balance // denge için kötü', ['neplaćeni prekovremeni rad', 'stalna dostupnost']]]),
      C('vocabulary_in_context', 'Nije stvar u broju sati, nego u tome koliko je čovjek ___.', ['efikasan', 'neplaćen', 'dostupan'], 0),
    ],
  },
  2: {
    i: 'Read an opinion article about working from home. The author is invented. // Lies einen Meinungsartikel über Homeoffice. Erfunden. // Uzaktan çalışma hakkında bir görüş yazısı okuyun. Uydurma.',
    r: 'kancelarija saobracaj',
    v: [
      n('rad od kuće', 'm', null, 'working from home // das Homeoffice // evden çalışma'),
      v('hibridni', 'adjective', 'hybrid // hybrid // hibrit', { f: { f: 'hibridna', n: 'hibridno' } }),
      n('izolacija', 'f', null, 'isolation // die Isolation // yalnızlık|izolasyon'),
      v('brisati granice', 'phrase', 'to blur boundaries // Grenzen verwischen // sınırları bulanıklaştırmak'),
      n('putovanje na posao', 'n', null, 'commute // der Arbeitsweg // işe gidiş geliş'),
    ],
    rd: rd2('Kuhinja kao kancelarija', 'essay',
      'Ovo je izmišljena kolumna, napisana za vježbu.\n\nKada sam prije nekoliko godina počela raditi od kuće, mislila sam da sam dobila na lotu. Nema putovanja na posao, nema gužve u tramvaju, kafa je moja, a pidžama – priznajem – ponekad i radna odjeća.\n\nPrvih mjeseci bila sam efikasnija nego ikad. Ali onda se nešto promijenilo. Kuhinjski sto postao je kancelarija, kancelarija je postala dnevni boravak, a posao je polahko ušao u svaki kutak stana. Laptop je uvijek bio otvoren. Odgovarala sam na mejlove u deset uveče „samo da završim“. Rad od kuće, shvatila sam, briše granice između posla i života – a granice nisu uvijek loša stvar.\n\nDruga stvar koju nisam očekivala je izolacija. Nedostajali su mi kratki razgovori uz kafu, šale kolega, čak i njihovo kašnjenje na sastanke.\n\nDanas radim hibridno: dva dana u kancelariji, tri kod kuće. Laptop navečer zatvaram i stavljam u ladicu – doslovno. Ne tvrdim da je to rješenje za svakoga. Nekome rad od kuće znači više vremena s djecom, nekome mir za koncentraciju. Ali ako mene pitate, najvažnije nije gdje radimo, nego da znamo kad smo završili.',
      [['dobiti na lotu', 'to win the lottery // im Lotto gewinnen // piyango çıkmak'], ['pidžama', 'pyjamas // der Schlafanzug // pijama'], ['kutak', 'corner (cosy) // die Ecke // köşe'], ['ladica', 'drawer // die Schublade // çekmece'], ['doslovno', 'literally // buchstäblich // kelimenin tam anlamıyla']],
      [
        qi('Koja je glavna misao autorice?', ['važno je postaviti granicu između posla i privatnog života', 'rad od kuće je uvijek loš', 'svi bi trebali raditi samo u kancelariji'], 0),
        qm('Šta je autoricu iznenadilo?', ['osjećaj izolacije', 'veća plata', 'manje mejlova'], 0),
        qs('Koliko dana sedmično autorica danas radi u kancelariji?', ['dva', 'tri', 'pet'], 0),
        qt('Autorica tvrdi da je hibridni rad najbolje rješenje za sve ljude.', 1),
        qv('„Rad od kuće briše granice“ znači da …', ['posao i privatni život se miješaju', 'ljudi rade manje', 'stan postaje veći'], 0),
      ]),
    x: [
      C('main_idea', 'What does closing the laptop in a drawer symbolise? // Was symbolisiert der Laptop in der Schublade? // Dizüstüyü çekmeceye koymak neyi simgeliyor?', ['a clear end to the working day // ein klares Ende des Arbeitstages // iş gününün net bir sonu', 'a new job // einen neuen Job // yeni bir iş', 'a broken laptop // einen kaputten Laptop // bozuk bir dizüstü'], 0),
      O('sentence_ordering', 'Order the stages of the author’s experience. // Ordne die Phasen. // Aşamaları sıralayın.', 'Oduševljenje: nema putovanja na posao. || Posao ulazi u svaki kutak stana. || Osjećaj izolacije. || Hibridni rad i jasne granice.'),
      I('complete_sentence', 'Complete: Najvažnije nije gdje radimo, nego da znamo kad smo ___. // Ergänze. // Tamamlayın.', 'završili'),
    ],
  },
  3: {
    i: 'Verbal nouns in formal texts: usklađivanje, smanjenje, uvođenje. // Verbalsubstantive im formellen Text. // Resmî metinlerde fiilden türemiş isimler.',
    r: 'zahtjev smanjenje',
    v: [
      n('usklađivanje', 'n', null, 'reconciling|balancing // die Vereinbarkeit|Abstimmung // bağdaştırma|uyumlaştırma'),
      n('uvođenje', 'n', null, 'introduction (of a measure) // die Einführung // uygulamaya koyma'),
      n('poboljšanje', 'n', 'poboljšanja', 'improvement // die Verbesserung // iyileştirme'),
    ],
    s: [
      s('Uvođenje kliznog radnog vremena olakšalo je usklađivanje posla i porodice.', 'The introduction of flexitime made it easier to reconcile work and family. // Die Einführung der Gleitzeit erleichterte die Vereinbarkeit von Beruf und Familie. // Esnek mesainin getirilmesi iş ile aileyi bağdaştırmayı kolaylaştırdı.', 'Uvođenje', { reg: 'formal' }),
      s('Sindikat traži smanjenje prekovremenog rada i poboljšanje uslova.', 'The union is demanding a reduction in overtime and an improvement in conditions. // Die Gewerkschaft fordert weniger Überstunden und bessere Bedingungen. // Sendika fazla mesainin azaltılmasını ve koşulların iyileştirilmesini istiyor.', 'smanjenje', { reg: 'formal' }),
    ],
    g: gn('bs-g-verbal-nouns-advanced', 'Formal and administrative texts “nominalise”: instead of a verb clause they use a verbal noun in -nje/-će plus genitive: Uvesti klizno radno vrijeme → uvođenje kliznog radnog vremena; smanjiti troškove → smanjenje troškova; uskladiti posao i porodicu → usklađivanje posla i porodice. Chains of such nouns (zahtjev za smanjenje broja prekovremenih sati) are typical of bureaucratic style; in everyday writing, turn them back into verbs for clarity. // Formelle Texte nominalisieren: Verbalsubstantiv auf -nje/-će + Genitiv. Lange Ketten wirken bürokratisch. // Resmî metinler isimleştirir: -nje/-će + tamlayan. Uzun zincirler bürokratik durur.',
      [['Cilj projekta je poboljšanje uslova rada i smanjenje stresa.', 'The project’s aim is to improve working conditions and reduce stress. // Ziel des Projekts ist die Verbesserung der Arbeitsbedingungen und die Verringerung von Stress. // Projenin amacı çalışma koşullarını iyileştirmek ve stresi azaltmaktır.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominalise: “Treba smanjiti troškove.” → Potrebno je … // Nominalisieren: // İsimleştirin:', 'Potrebno je smanjenje troškova.'),
      I('sentence_transformation', 'De-nominalise (simpler): “Izvršeno je poboljšanje sistema.” → Sistem je … // Vereinfachen: // Sadeleştirin:', 'Sistem je poboljšan.'),
      Z('affix_exercise', 'uskladiti → uskla ___ :: đivanje,dnja,divati', ['đivanje'], 'reconcile → reconciling // abstimmen → Abstimmung // uyumlaştırmak → uyumlaştırma'),
      C('correct_sentence_selection', 'Which sentence fits an official company memo? // Welcher Satz passt in ein offizielles Rundschreiben? // Resmî bir şirket duyurusuna hangisi uyar?', ['Od prvog mjeseca počinje uvođenje kliznog radnog vremena.', 'Ajmo od mjeseca raditi kad hoćemo.', 'Klizno radno vrijeme je super, jeee!'], 0),
    ],
  },
  4: {
    i: 'Listen to two short (invented) burnout stories. // Hör zwei kurze (erfundene) Burnout-Geschichten. // İki kısa (uydurma) tükenmişlik hikâyesi dinleyin.',
    r: 'sagorijevanje iscrpljen stres mentalno-zdravlje nesanica puci',
    v: [
      v('naučiti reći ne', 'phrase', 'to learn to say no // lernen, Nein zu sagen // hayır demeyi öğrenmek'),
      n('upozoravajući znak', 'm', 'upozoravajući znakovi', 'warning sign // das Warnsignal // uyarı işareti'),
    ],
    s: [
      s('Nesanica i stalna razdražljivost mogu biti upozoravajući znakovi.', 'Insomnia and constant irritability can be warning signs. // Schlaflosigkeit und ständige Reizbarkeit können Warnsignale sein. // Uykusuzluk ve sürekli huzursuzluk uyarı işaretleri olabilir.', 'upozoravajući znakovi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What do both stories have in common? // Was haben beide Geschichten gemeinsam? // İki hikâyenin ortak noktası ne?', ['both people ignored early warning signs // beide ignorierten frühe Warnsignale // ikisi de erken uyarı işaretlerini görmezden geldi', 'both lost their jobs // beide verloren den Job // ikisi de işini kaybetti', 'both are teachers // beide sind Lehrer // ikisi de öğretmen'], 0, { i: LISTEN, a: 'Ovo su izmišljene priče. Prva: Zovem se Edin, radio sam kao programer. Godinu dana sam spavao po četiri sata i govorio sebi da je to privremeno. Jednog jutra jednostavno nisam mogao ustati iz kreveta. Danas znam da je nesanica bila upozoravajući znak. Druga: Ja sam Sabina, medicinska sestra. Uvijek sam pristajala na dodatne smjene, nisam znala reći ne. Kad sam pukla, plakala sam u autobusu bez razloga. Uz pomoć stručnjaka naučila sam reći ne – i to je bila najteža lekcija.' }),
      C('speaker_intention', 'What does Sabina mean by “the hardest lesson”? // Was meint Sabina mit der „schwersten Lektion“? // Sabina “en zor ders” derken ne kastediyor?', ['learning to set limits // lernen, Grenzen zu setzen // sınır koymayı öğrenmek', 'learning a new job // einen neuen Beruf lernen // yeni bir meslek öğrenmek', 'learning to drive // Autofahren lernen // araba kullanmayı öğrenmek'], 0, { a: 'Uz pomoć stručnjaka naučila sam reći ne – i to je bila najteža lekcija.' }),
      C('listen_select', 'What was Edin’s warning sign? // Was war Edins Warnsignal? // Edin’in uyarı işareti neydi?', ['insomnia // Schlaflosigkeit // uykusuzluk', 'headaches // Kopfschmerzen // baş ağrısı', 'losing weight // Gewichtsverlust // kilo kaybı'], 0, { a: 'Danas znam da je nesanica bila upozoravajući znak.' }),
      I('listen_type', I2.listen, 'Uvijek sam pristajala na dodatne smjene, nisam znala reći ne.', { a: 'Uvijek sam pristajala na dodatne smjene, nisam znala reći ne.' }),
    ],
  },
  5: {
    i: 'Asking your manager for flexible working hours. // Den Chef um flexible Arbeitszeit bitten. // Yöneticiden esnek çalışma saati istemek.',
    r: 'nadredjeni kompromis',
    v: [
      n('klizno radno vrijeme', 'n', null, 'flexitime // die Gleitzeit // esnek mesai'),
      v('probni period', 'phrase', 'trial period // die Probezeit|Testphase // deneme süresi'),
      v('ne bih htio da …', 'phrase', 'I wouldn’t want … // ich möchte nicht, dass … // … istemem', { reg: 'formal' }),
    ],
    d: dl('Fleksibilno radno vrijeme // Flexible Arbeitszeit // Esnek çalışma saati', 'Amra asks her manager, Mr Hadžić, for flexitime. (Invented situation.) // Amra bittet ihren Chef um Gleitzeit. (Erfunden.) // Amra yöneticisinden esnek mesai istiyor. (Uydurma.)', [
      ['Amra', 'Gospodine Hadžiću, imate li pet minuta? Htjela bih nešto predložiti.', 'Mr Hadžić, do you have five minutes? I’d like to suggest something. // Herr Hadžić, haben Sie fünf Minuten? Ich möchte etwas vorschlagen. // Bay Hadžić, beş dakikanız var mı? Bir öneride bulunmak istiyorum.'],
      ['Hadžić', 'Naravno, izvolite.', 'Of course, go ahead. // Natürlich, bitte. // Tabii, buyurun.'],
      ['Amra', 'Od septembra moj sin kreće u vrtić koji se otvara tek u osam. Da li bi bilo moguće da radim od devet do pet, umjesto od osam do četiri?', 'From September my son starts kindergarten, which only opens at eight. Would it be possible for me to work nine to five instead of eight to four? // Ab September geht mein Sohn in den Kindergarten, der erst um acht öffnet. Wäre es möglich, von neun bis fünf statt acht bis vier zu arbeiten? // Eylülden itibaren oğlum ancak sekizde açılan bir kreşe başlıyor. Sekiz–dört yerine dokuz–beş çalışmam mümkün olur mu?'],
      ['Hadžić', 'Razumijem. Problem je što su jutarnji sastanci u osam i po.', 'I understand. The problem is that the morning meetings are at half past eight. // Verstehe. Das Problem ist, dass die Morgenbesprechungen um halb neun sind. // Anlıyorum. Sorun şu ki sabah toplantıları sekiz buçukta.'],
      ['Amra', 'Na sastanke bih se mogla uključiti online iz kuće, a ostatak posla nadoknaditi poslijepodne. Ne bih htjela da tim zbog toga trpi.', 'I could join the meetings online from home and make up the rest of the work in the afternoon. I wouldn’t want the team to suffer because of it. // Ich könnte mich online zuschalten und den Rest nachmittags nachholen. Ich möchte nicht, dass das Team darunter leidet. // Toplantılara evden çevrimiçi katılıp işin kalanını öğleden sonra telafi edebilirim. Ekibin bundan zarar görmesini istemem.'],
      ['Hadžić', 'Dobro. Hajde da probamo s probnim periodom od tri mjeseca, pa ćemo vidjeti kako ide.', 'All right. Let’s try a trial period of three months and see how it goes. // Gut. Probieren wir es drei Monate lang aus und sehen, wie es läuft. // Peki. Üç aylık bir deneme süresiyle deneyelim, sonra nasıl gittiğine bakarız.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Amra ask for different hours? // Warum bittet Amra um andere Arbeitszeiten? // Amra neden farklı saatler istiyor?', ['her son’s kindergarten opens at eight // der Kindergarten ihres Sohnes öffnet um acht // oğlunun kreşi sekizde açılıyor', 'she wants to work less // sie will weniger arbeiten // daha az çalışmak istiyor', 'she has a second job // sie hat einen Zweitjob // ikinci bir işi var'], 0),
      C('dialogue_comprehension', 'What makes her request convincing? // Was macht ihre Bitte überzeugend? // Talebini ikna edici yapan ne?', ['she offers a solution for the manager’s concern // sie bietet eine Lösung für die Sorge des Chefs // yöneticinin endişesine çözüm sunuyor', 'she threatens to leave // sie droht zu kündigen // istifayla tehdit ediyor', 'she complains about colleagues // sie beschwert sich über Kollegen // iş arkadaşlarından şikâyet ediyor'], 0),
      R('roleplay', 'Ask your manager for one day of remote work per week. Give a reason, anticipate an objection and offer a trial period. // Bitte um einen Homeoffice-Tag. // Haftada bir gün uzaktan çalışma isteyin.', [
        ['Šefica', 'Izvolite, o čemu se radi?', 'Go ahead, what is it about? // Bitte, worum geht es? // Buyurun, konu nedir?'],
        ['Ti', '…', true],
        ['Šefica', 'Hm, a kako ćemo onda biti sigurni da ste dostupni?', 'Hm, and how can we be sure you’re available then? // Hm, und wie stellen wir sicher, dass Sie erreichbar sind? // Hım, o zaman ulaşılabilir olduğunuzdan nasıl emin olacağız?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: '“I should have …”: the past conditional for regret and criticism. // „Ich hätte … sollen“: Konditional der Vergangenheit. // “… meliydim”: pişmanlık için geçmiş şart.',
    r: 'propustiti prilika',
    v: [
      v('trebao sam ranije', 'phrase', 'I should have … earlier // ich hätte früher … sollen // daha önce … meliydim'),
      v('kamo sreće da', 'phrase', 'if only // wenn doch nur // keşke'),
      v('naknadna pamet', 'phrase', 'hindsight // die Weisheit im Nachhinein // sonradan akıl'),
    ],
    s: [
      s('Trebao sam ranije reći da mi je previše, a ne čekati da puknem.', 'I should have said earlier that it was too much for me, instead of waiting until I snapped. // Ich hätte früher sagen sollen, dass es mir zu viel ist, statt zu warten, bis ich zusammenbreche. // Bana fazla geldiğini daha önce söylemeliydim, çökmeyi beklememeliydim.', 'Trebao sam'),
      s('Kamo sreće da sam tada imala hrabrosti odbiti tu ponudu.', 'If only I’d had the courage to turn down that offer back then. // Hätte ich doch damals den Mut gehabt, das Angebot abzulehnen. // Keşke o zaman o teklifi reddedecek cesaretim olsaydı.', 'Kamo sreće'),
    ],
    g: gn('bs-g-conditional-past', 'Regret and criticism about the past: trebao/trebala sam + infinitive (Trebao sam ranije otići); past conditional bio bih + l-participle (Bio bih ostao da su mi ponudili bolje uslove), often in everyday speech simply bih + l-participle (Ostao bih da …). Unreal past condition: da sam znao, … (Da sam znala, ne bih prihvatila). Wishes: kamo sreće da …, da sam bar … // Bedauern: trebao sam + Infinitiv; Konditional II bio bih + l-Partizip; da sam znao …; kamo sreće da … // Pişmanlık: trebao sam + mastar; geçmiş şart bio bih + l-ortaç; da sam znao …; kamo sreće da …',
      [['Da sam znala koliko će me to koštati, ne bih bila prihvatila taj posao.', 'Had I known what it would cost me, I wouldn’t have taken that job. // Hätte ich gewusst, was es mich kostet, hätte ich den Job nicht angenommen. // Bunun bana neye mal olacağını bilseydim o işi kabul etmezdim.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Regret: “Nisam uzeo godišnji odmor.” → Trebao sam … // Bedauern: // Pişmanlık:', 'Trebao sam uzeti godišnji odmor.'),
      Z('multiple_blanks', 'Da ___ znala, ne ___ pristala. :: sam,bih,bi,sem', ['sam', 'bih'], 'Had I known, I wouldn’t have agreed. // Hätte ich es gewusst, hätte ich nicht zugestimmt. // Bilseydim kabul etmezdim.'),
      C('tense_selection', 'Choose the correct past conditional. // Wähle den richtigen Konditional II. // Doğru geçmiş şartı seçin.', ['Bio bih ostao duže da nije bilo toliko stresa.', 'Bio sam ostao duže da nije bilo toliko stresa.', 'Bih bio ostati duže da nije bilo toliko stresa.'], 0),
      I('grammar_correction', 'Correct: “Da sam znao, ne bi došao.” (speaker = I) // Korrigiere. // Düzeltin.', 'Da sam znao, ne bih došao.'),
    ],
  },
  7: {
    i: 'Culture: coffee breaks, “polahko” and leisure. // Kultur: Kaffeepausen, „polahko“ und Freizeit. // Kültür: kahve molaları, “polahko” ve boş zaman.',
    r: 'kahva cejf merak sijelo',
    v: [
      v('polahko', 'adverb', 'slowly|take it easy // langsam|immer mit der Ruhe // yavaş yavaş|acele etme', { reg: 'colloquial' }),
      n('dokolica', 'f', null, 'leisure|idleness // die Muße // aylaklık|boş vakit'),
      n('ahbab', 'm', 'ahbabi', 'good friend|companion // der Kumpel|Freund // ahbap|dost', { reg: 'colloquial' }),
      v('ubijati vrijeme', 'phrase', 'to kill time // die Zeit totschlagen // vakit öldürmek'),
    ],
    c: 'In everyday speech in Bosnia and Herzegovina, “polahko” (slowly, easy) is often used as a friendly piece of advice: don’t rush, things will work out. Coffee (kahva/kafa) is more than a drink – it is a reason to sit together, and a “kahva” with colleagues, neighbours or friends can last a long time. Visitors sometimes see this as laziness, but many people describe it as a deliberate way of protecting time for conversation and relationships (ćejf, merak, sijelo). At the same time, many people in BiH work long hours, have more than one job or commute far, so the relaxed image is only part of the picture. Talking about “polahko” as a national character trait is a stereotype – treat it with humour, not as a fact. // „Polahko“ (langsam, ruhig) ist im Alltag ein freundlicher Rat: nicht hetzen. Kaffee ist ein Anlass zum Zusammensitzen und kann lange dauern. Manche Besucher halten das für Faulheit, viele beschreiben es als bewussten Schutz der Zeit für Beziehungen. Zugleich arbeiten viele Menschen in BiH lange oder in mehreren Jobs. „Polahko“ als Nationaleigenschaft ist ein Stereotyp. // Gündelik dilde “polahko” (yavaş, sakin) dostça bir öğüttür: acele etme. Kahve bir arada oturmak için bir bahanedir ve uzun sürebilir. Bazı ziyaretçiler bunu tembellik sanır; birçok kişi ise ilişkilere vakit ayırmanın bilinçli bir yolu olarak anlatır. Öte yandan BiH’de birçok kişi uzun saatler ya da birden çok işte çalışıyor. “Polahko”yu ulusal bir özellik saymak bir klişedir.',
    s: [
      s('„Polahko, stići ćemo“, rekao je i naručio još jednu kahvu.', '“Take it easy, we’ll make it,” he said and ordered another coffee. // „Immer mit der Ruhe, wir schaffen das“, sagte er und bestellte noch einen Kaffee. // “Acele etme, yetişiriz” dedi ve bir kahve daha ısmarladı.', 'Polahko', { reg: 'colloquial' }),
      s('Za jedne je to dokolica, za druge vrijeme za ahbabe i razgovor.', 'For some it’s idleness, for others time for friends and conversation. // Für die einen Müßiggang, für die anderen Zeit für Freunde und Gespräch. // Kimine göre aylaklık, kimine göre dostlara ve sohbete ayrılan zaman.', 'dokolica'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kako tekst opisuje sliku o „polahko“ kao nacionalnoj osobini?', ['kao stereotip', 'kao naučnu činjenicu', 'kao zakon'], 0, { p: 'Mnogi koriste riječ „polahko“ kao prijateljski savjet. Ipak, mnogi ljudi rade dugo ili na dva posla, pa je priča o „polahko“ kao nacionalnoj osobini samo stereotip.' }),
      C('appropriate_response', 'A colleague is panicking about a small deadline. A friendly, colloquial reply: // Ein Kollege gerät in Panik. Freundliche Antwort: // Bir iş arkadaşı küçük bir teslim tarihi için panikliyor. Samimi cevap:', ['Polahko, stići ćemo – hajmo prvo popiti kahvu.', 'Morate odmah završiti!', 'To nije moj problem.'], 0),
      M('word_matching', [['polahko', 'bez žurbe'], ['ahbab', 'dobar prijatelj'], ['dokolica', 'slobodno vrijeme bez obaveza'], ['ubijati vrijeme', 'raditi nešto samo da prođe vrijeme']]),
    ],
  },
  8: {
    i: 'Write an essay on work culture. // Schreib einen Essay über Arbeitskultur. // İş kültürü üzerine bir deneme yazın.',
    r: 'godisnji-odmor slobodno-vrijeme s-jedne-strane-s-druge-strane',
    v: [
      v('u konačnici', 'adverb', 'ultimately // letztlich // nihayetinde', { reg: 'formal' }),
    ],
    s: [
      s('U konačnici, pitanje nije koliko radimo, nego kako živimo.', 'Ultimately the question isn’t how much we work, but how we live. // Letztlich ist die Frage nicht, wie viel wir arbeiten, sondern wie wir leben. // Nihayetinde mesele ne kadar çalıştığımız değil, nasıl yaşadığımızdır.', 'U konačnici'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Essay (200–250 words): “Do we live to work or work to live?” Introduction, arguments on both sides (s jedne strane … s druge strane), at least two verbal nouns in formal style, one regret/past-conditional example, a balanced conclusion. No invented statistics. // Essay (200–250 Wörter): „Leben, um zu arbeiten, oder arbeiten, um zu leben?“ // Deneme (200–250 kelime): “Çalışmak için mi yaşıyoruz, yaşamak için mi çalışıyoruz?”', 200, 250,
        'Živimo li da bismo radili ili radimo da bismo živjeli?\n\nPosao zauzima velik dio našeg života, pa nije čudno što se često pitamo koliko mu prostora treba dati. Odgovor, čini se, nije jednostavan.\n\nS jedne strane, posao nam daje sigurnost, osjećaj smisla i priliku da učimo. Mnogi ljudi u poslu pronalaze prijatelje, pa čak i dio identiteta. Za njih ozbiljan rad nije teret, nego izvor zadovoljstva. Osim toga, u zemljama gdje plate nisu visoke, ljudi često nemaju izbora nego da rade puno.\n\nS druge strane, stalna dostupnost i neplaćeni prekovremeni rad vode ka iscrpljenosti. Ko radi bez granica, nema vremena za porodicu, prijatelje i odmor. Mnogi koji su doživjeli sagorijevanje kažu da bi postupili drugačije: „Trebao sam ranije stati.“ Zato je usklađivanje posla i privatnog života važno ne samo za pojedinca, nego i za poslodavce – iscrpljen radnik nije efikasan radnik.\n\nU konačnici, mislim da je rad važan dio života, ali ne bi smio biti cijeli život. Uvođenje jasnih pravila – na primjer prava na isključenje – moglo bi pomoći da obje strane budu zadovoljnije.',
        ck2('both', 'conn2', 'formal', 'No invented statistics. // Keine erfundenen Statistiken. // Uydurma istatistik yok.', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence is a good, balanced essay conclusion? // Welcher Satz ist ein guter, ausgewogener Schluss? // Hangisi iyi, dengeli bir sonuçtur?', ['Rad je važan, ali ne bi smio potisnuti sve ostalo.', 'Ko radi puno, taj je glup.', 'Posao je jedino što je bitno.'], 0),
    ],
  },
  9: {
    i: 'Negotiate working conditions in a job interview. // Arbeitsbedingungen im Vorstellungsgespräch verhandeln. // İş görüşmesinde çalışma koşullarını müzakere etmek.',
    r: 'pregovarati ugovor',
    v: [
      v('da li postoji mogućnost', 'phrase', 'is there a possibility // besteht die Möglichkeit // … mümkün mü|olanağı var mı', { reg: 'formal' }),
      v('to mi je ključno', 'phrase', 'that is key for me // das ist für mich entscheidend // bu benim için çok önemli'),
    ],
    s: [
      s('Da li postoji mogućnost da dva dana sedmično radim od kuće?', 'Is there a possibility for me to work from home two days a week? // Besteht die Möglichkeit, zwei Tage pro Woche im Homeoffice zu arbeiten? // Haftada iki gün evden çalışma olanağı var mı?', 'Da li postoji mogućnost', { reg: 'formal' }),
    ],
    xa: 'r0 t0',
    x: [
      R('roleplay', 'Final round of a job interview. Negotiate at least two conditions (salary, remote work, hours, holidays). Be polite, firm and ready to compromise. // Verhandle zwei Bedingungen. // En az iki koşulu müzakere edin.', [
        ['Direktorica', 'Drago nam je što ste u užem izboru. Imate li pitanja o uslovima?', 'We’re glad you’re on the shortlist. Do you have any questions about the conditions? // Schön, dass Sie in der engeren Wahl sind. Haben Sie Fragen zu den Bedingungen? // Kısa listede olmanıza sevindik. Koşullarla ilgili sorunuz var mı?'],
        ['Ti', '…', true],
        ['Direktorica', 'Rad od kuće kod nas obično počinje tek nakon probnog rada.', 'Working from home here usually only starts after the probation period. // Homeoffice gibt es bei uns meist erst nach der Probezeit. // Bizde evden çalışma genelde deneme süresinden sonra başlar.'],
        ['Ti', '…', true],
        ['Direktorica', 'Dobro, o tome možemo razgovarati. Još nešto?', 'All right, we can talk about that. Anything else? // Gut, darüber können wir reden. Noch etwas? // Peki, bunu konuşabiliriz. Başka bir şey?'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'The offered salary is lower than expected. A firm but polite response: // Das Gehalt ist niedriger als erwartet. // Önerilen maaş beklenenden düşük.', ['Hvala na ponudi. Očekivala sam nešto više, s obzirom na iskustvo – da li ima prostora za razgovor?', 'To je smiješno malo.', 'U redu, prihvatam sve.'], 0),
    ],
  },
  10: {
    i: 'Review: working conditions, verbal nouns, past conditional. // Wiederholung: Arbeitsbedingungen, Verbalsubstantive, Konditional II. // Tekrar: çalışma koşulları, fiilden isimler, geçmiş şart.',
    r: '*', xm: 6,
    s: [
      s('Da sam ranije uzela odmor, vjerovatno ne bih bila ovako iscrpljena.', 'If I’d taken a holiday earlier, I probably wouldn’t be this exhausted. // Hätte ich früher Urlaub genommen, wäre ich wohl nicht so erschöpft. // Daha önce izin almış olsaydım muhtemelen bu kadar bitkin olmazdım.', 'Da sam'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Mogućnost da sam biraš kada počinješ i završavaš posao zove se ___ radno vrijeme.', ['klizno', 'neplaćeno', 'hibridno'], 0),
      I('sentence_transformation', 'Nominalise: “Treba uvesti pravo na isključenje.” → Potrebno je … // Nominalisieren: // İsimleştirin:', 'Potrebno je uvođenje prava na isključenje.'),
      C('synonym_selection', 'ahbab = ?', ['prijatelj', 'šef', 'komšija'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Rad od kuće briše granice između posla i života.', { a: 'Rad od kuće briše granice između posla i života.' }),
      C('listen_select', 'What is new in the company? // Was ist neu in der Firma? // Şirkette ne yeni?', ['no work e-mails after 6 p.m. // keine Arbeitsmails nach 18 Uhr // akşam altıdan sonra iş e-postası yok', 'longer working hours // längere Arbeitszeiten // daha uzun çalışma saatleri', 'a new canteen // eine neue Kantine // yeni bir yemekhane'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Od sljedećeg mjeseca u našoj firmi uvodi se pravo na isključenje: poslije osamnaest sati niko nije dužan odgovarati na poslovne mejlove.' }),
    ],
  },
};
