const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Stress and conflicts at work. // İş yerinde stres ve çatışmalar. // Stres i konflikti na poslu.',
    v: [
      n('Konflikt', 'm', 'die Konflikte', 'conflict // çatışma // konflikt|sukob'),
      n('Druck', 'm', '(kein Plural)', 'pressure // baskı // pritisak'),
      n('Überstunde', 'f', 'die Überstunden', 'overtime hour // fazla mesai // prekovremeni sat'),
      n('Arbeitsbelastung', 'f', 'die Arbeitsbelastungen', 'workload // iş yükü // radno opterećenje'),
      vb('sich beschweren', 'beschwert sich|beschwerte sich|hat sich beschwert', 'to complain // şikâyet etmek // žaliti se'),
      vb('streiten', 'streitet|stritt|hat gestritten', 'to argue|to quarrel // tartışmak|kavga etmek // svađati se'),
      w('überfordert', 'adjective', 'overwhelmed|overstretched // bunalmış, kaldıramayan // preopterećen'),
      w('erschöpft', 'adjective', 'exhausted // bitkin // iscrpljen'),
      vb('sich ärgern über', 'ärgert sich über|ärgerte sich über|hat sich geärgert über', 'to be annoyed about // -e kızmak // ljutiti se zbog', { id: 'sich-aergern-ueber' }),
      n('Mobbing', 'n', '(kein Plural)', 'bullying at work // iş yerinde zorbalık (mobbing) // mobing'),
    ],
    r: 'stress kollege',
    s: [
      s('In letzter Zeit fühle ich mich bei der Arbeit total überfordert.', 'Lately I\'ve felt completely overwhelmed at work. // Son zamanlarda işte kendimi tamamen bunalmış hissediyorum. // U posljednje vrijeme se na poslu osjećam potpuno preopterećeno.', 'überfordert'),
      s('Wir haben diesen Monat schon zwanzig Überstunden gemacht.', 'We\'ve already done twenty hours of overtime this month. // Bu ay şimdiden yirmi saat fazla mesai yaptık. // Ovaj mjesec smo već odradili dvadeset prekovremenih sati.', 'Überstunden'),
      s('Er ärgert sich darüber, dass niemand ihm hilft.', 'He\'s annoyed that nobody helps him. // Kimsenin ona yardım etmemesine kızıyor. // Ljuti se što mu niko ne pomaže.', 'ärgert sich'),
    ],
    x: [
      M('word_matching', [['der Druck', 'pressure // baskı // pritisak'], ['erschöpft', 'exhausted // bitkin // iscrpljen'], ['streiten', 'to argue // tartışmak // svađati se'], ['die Überstunde', 'overtime // fazla mesai // prekovremeni sat']]),
      C('vocabulary_in_context', 'Sie hat zu viele Aufgaben und zu wenig Zeit. Sie ist ___.', ['überfordert', 'pünktlich', 'gelangweilt'], 0),
      K('word_categorization', [['Ursache', ['zu viele Überstunden', 'ein Konflikt mit dem Chef', 'hoher Druck']], ['Folge', ['Schlafprobleme', 'Kopfschmerzen', 'erschöpft sein']]]),
    ],
  },
  2: {
    i: 'Burnout: reading about stress at work. // Tükenmişlik: iş stresi hakkında okuma. // Sagorijevanje: čitanje o stresu na poslu.',
    g: ['de-g-concessive-obwohl', 'The text uses obwohl for contrasts: Obwohl er erschöpft war, hat er weitergearbeitet. – an expected consequence does not happen. // Metinde zıtlık için obwohl kullanılıyor: Obwohl er erschöpft war, hat er weitergearbeitet. – beklenen sonuç gerçekleşmiyor. // Tekst koristi obwohl za suprotnost: Obwohl er erschöpft war, hat er weitergearbeitet. – očekivana posljedica se ne dešava.',
      [['Obwohl sie krank war, ging sie ins Büro.', 'Although she was ill, she went to the office. // Hasta olmasına rağmen ofise gitti. // Iako je bila bolesna, otišla je u kancelariju.']]],
    v: [n('Burnout', 'n', '(kein Plural)', 'burnout // tükenmişlik sendromu // sagorijevanje'), n('Erholung', 'f', '(kein Plural)', 'recovery|rest // dinlenme, toparlanma // odmor|oporavak')],
    r: 'ueberfordert erschoepft druck ueberstunde',
    rd: rd('Ausgebrannt', 'article', `
Jahrelang war Murat K. der Erste im Büro und der Letzte, der ging. Der 41-jährige Projektleiter aus Köln hat Mails im Urlaub beantwortet und nachts Präsentationen vorbereitet. „Ich dachte, das gehört dazu", sagt er heute.

Vor zwei Jahren kam der Zusammenbruch. Obwohl er acht Stunden im Bett lag, war er morgens völlig erschöpft. Er konnte sich nicht mehr konzentrieren, vergaß Termine und reagierte gereizt auf seine Familie. Seine Hausärztin stellte die Diagnose: Burnout.

Burnout ist keine offizielle Krankheit, sondern ein Syndrom, das durch chronischen Stress am Arbeitsplatz entsteht. Typisch sind drei Merkmale: totale Erschöpfung, innere Distanz zur Arbeit und das Gefühl, nichts mehr zu schaffen. Laut Umfragen fühlt sich in Deutschland etwa jeder vierte Beschäftigte häufig gestresst.

Murat war drei Monate krankgeschrieben und hat danach eine Therapie gemacht. Trotzdem war der Weg zurück schwer. „Obwohl ich wieder gesund war, hatte ich Angst vor dem ersten Arbeitstag." Heute arbeitet er in Teilzeit und schaltet sein Diensthandy um 18 Uhr aus.

Expertinnen raten: Pausen ernst nehmen, Grenzen setzen und früh Hilfe suchen – beim Hausarzt, beim Betriebsrat oder bei einer Beratungsstelle.`,
      [['der Zusammenbruch', 'breakdown // çöküş // slom'], ['gereizt', 'irritable // sinirli // razdražljiv'], ['krankgeschrieben sein', 'to be on sick leave // raporlu olmak // biti na bolovanju'], ['der Betriebsrat', 'works council // işçi temsilciliği // radničko vijeće'], ['Grenzen setzen', 'to set boundaries // sınır koymak // postaviti granice']],
      [
        q('main_idea', 'Worum geht es in dem Text?', ['um einen Mann mit Burnout und wie man sich schützen kann', 'um eine neue Diät', 'um die Arbeit eines Betriebsrats'], 0),
        q('specific_information', 'Wie lange war Murat krankgeschrieben?', ['drei Monate', 'zwei Jahre', 'acht Wochen'], 0),
        TF('Burnout ist eine offizielle Krankheit.', false),
        q('mc_comprehension', 'Was hat sich in Murats Arbeitsleben geändert?', ['Er arbeitet in Teilzeit und ist abends nicht erreichbar.', 'Er arbeitet jetzt mehr als früher.', 'Er hat die Firma gekauft.'], 0),
        q('contextual_vocabulary', '„Ich dachte, das gehört dazu." bedeutet:', ['Ich dachte, das ist normal.', 'Ich dachte, das gehört mir.', 'Ich dachte, das ist verboten.'], 0),
      ]),
    x: [
      W('summarization', 'Summarize Murat\'s story in 4–5 sentences (50–70 words). // Murat\'ın hikâyesini 4–5 cümlede özetleyin (50–70 sözcük). // Sažmite Muratovu priču u 4–5 rečenica (50–70 riječi).', 50, 70, ['grammar', 'coherence', 'task'],
        'Murat hat jahrelang zu viel gearbeitet, auch im Urlaub und nachts. Vor zwei Jahren hatte er ein Burnout: Obwohl er genug schlief, war er immer erschöpft. Er war drei Monate krankgeschrieben und hat eine Therapie gemacht. Heute arbeitet er in Teilzeit und schaltet sein Diensthandy abends aus.', []),
    ],
  },
  3: {
    i: 'obwohl: although – an unexpected contrast. // obwohl: -e rağmen – beklenmedik bir zıtlık. // obwohl: iako – neočekivana suprotnost.',
    g: ['de-g-concessive-obwohl', 'obwohl introduces a subordinate clause: the verb goes to the end. It expresses that something happens against expectation: Obwohl ich krank war, bin ich zur Arbeit gegangen. If the obwohl-clause comes first, the main clause starts with the verb (verb, verb). Colloquially you also hear "obwohl" + main clause word order as a correction ("…, obwohl – nein, lieber doch nicht"), but in writing use verb-final order. // obwohl yan cümle başlatır: fiil sona gider. Beklentiye aykırı bir şeyi ifade eder: Obwohl ich krank war, bin ich zur Arbeit gegangen. obwohl-cümlesi başta gelirse ana cümle fiille başlar (fiil, fiil). // obwohl uvodi zavisnu rečenicu: glagol ide na kraj. Izražava nešto što se dešava suprotno očekivanju: Obwohl ich krank war, bin ich zur Arbeit gegangen. Ako je obwohl-rečenica prva, glavna počinje glagolom (glagol, glagol).',
      [['Obwohl wir viel zu tun haben, machen wir pünktlich Feierabend.', 'Although we have a lot to do, we finish work on time. // Çok işimiz olmasına rağmen işten zamanında çıkıyoruz. // Iako imamo puno posla, završavamo na vrijeme.']]],
    r: 'krank erschoepft ueberstunde',
    s: [
      s('Obwohl ich krank war, bin ich ins Büro gegangen.', 'Although I was ill, I went to the office. // Hasta olmama rağmen ofise gittim. // Iako sam bio bolestan, otišao sam u kancelariju.', 'Obwohl'),
      s('Sie macht keine Pause, obwohl sie sehr müde ist.', 'She doesn\'t take a break although she is very tired. // Çok yorgun olmasına rağmen mola vermiyor. // Ne pravi pauzu iako je jako umorna.', 'obwohl'),
      s('Obwohl das Gehalt gut ist, will er kündigen.', 'Although the salary is good, he wants to quit. // Maaşı iyi olmasına rağmen istifa etmek istiyor. // Iako je plata dobra, želi dati otkaz.', 'Obwohl'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit obwohl: Es regnet. Wir gehen spazieren.', ['Obwohl es regnet, gehen wir spazieren.', 'Wir gehen spazieren, obwohl es regnet.']),
      O('word_ordering', 'Although he has a lot of work, he helps his colleague. // Çok işi olmasına rağmen meslektaşına yardım ediyor. // Iako ima puno posla, pomaže kolegi.', 'Obwohl || er || viel || Arbeit || hat || , || hilft || er || seinem || Kollegen'),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Obwohl sie Urlaub hat, liest sie ihre Mails.', 'Obwohl sie hat Urlaub, liest sie ihre Mails.', 'Obwohl sie Urlaub hat, sie liest ihre Mails.'], 0),
      Z('fill_blank', 'Er ist zufrieden, ___ er wenig verdient. Ich arbeite heute, ___ Sonntag ist.', [['obwohl', ['obwohl', 'weil', 'damit']], ['obwohl', ['obwohl', 'weil', 'wenn']]]),
    ],
  },
  4: {
    i: 'obwohl or trotzdem? Two ways to express contrast. // obwohl mı trotzdem mi? Zıtlığı ifade etmenin iki yolu. // obwohl ili trotzdem? Dva načina izražavanja suprotnosti.',
    g: ['de-g-concessive-obwohl', 'obwohl is a conjunction (verb at the end) and introduces the reason one would expect the opposite. trotzdem is an adverb that starts the second main clause (position 1, verb in position 2) and introduces the surprising result: Er ist müde, trotzdem arbeitet er. = Obwohl er müde ist, arbeitet er. trotzdem can also stand after the verb: Er ist müde, er arbeitet trotzdem. Don\'t mix them: *Obwohl er müde ist, trotzdem arbeitet er. // obwohl bağlaçtır (fiil sonda) ve tersini beklememize neden olan durumu verir. trotzdem zarftır, ikinci ana cümleyi başlatır (fiil 2. sırada) ve şaşırtıcı sonucu verir: Er ist müde, trotzdem arbeitet er. = Obwohl er müde ist, arbeitet er. İkisini karıştırmayın. // obwohl je veznik (glagol na kraju) i uvodi razlog zbog kojeg bismo očekivali suprotno. trotzdem je prilog koji počinje drugu glavnu rečenicu (glagol na 2. mjestu) i uvodi iznenađujući rezultat: Er ist müde, trotzdem arbeitet er. = Obwohl er müde ist, arbeitet er. Ne miješajte ih.',
      [['Die Stimmung im Team ist schlecht. Trotzdem bleibe ich in der Firma.', 'The mood in the team is bad. Nevertheless I\'m staying with the company. // Ekipteki hava kötü. Yine de şirkette kalıyorum. // Atmosfera u timu je loša. Ipak ostajem u firmi.']]],
    r: 'konflikt sich-beschweren',
    s: [
      s('Er ist müde, trotzdem arbeitet er weiter.', 'He\'s tired, but he keeps working anyway. // Yorgun, yine de çalışmaya devam ediyor. // Umoran je, ali ipak radi dalje.', 'trotzdem'),
      s('Der Chef hat Nein gesagt. Wir versuchen es trotzdem noch einmal.', 'The boss said no. We\'re going to try again anyway. // Şef hayır dedi. Yine de bir kez daha deneyeceğiz. // Šef je rekao ne. Ipak ćemo pokušati još jednom.', 'trotzdem'),
    ],
    x: [
      I('sentence_transformation', 'Schreiben Sie mit trotzdem: Obwohl die Arbeit stressig ist, macht sie mir Spaß.', ['Die Arbeit ist stressig, trotzdem macht sie mir Spaß.', 'Die Arbeit ist stressig. Trotzdem macht sie mir Spaß.', 'Die Arbeit ist stressig, sie macht mir trotzdem Spaß.']),
      Z('multiple_blanks', 'Ich habe mich beschwert, ___ hat sich nichts geändert. ___ ich mich beschwert habe, hat sich nichts geändert.', [['trotzdem', ['trotzdem', 'obwohl', 'deshalb']], ['Obwohl', ['Obwohl', 'Trotzdem', 'Deshalb']]]),
      Z('fill_blank', 'Sie verdient gut, ___ ist sie unzufrieden.', [['trotzdem', ['trotzdem', 'obwohl', 'weil']]]),
      I('grammar_correction', 'Korrigieren Sie: Obwohl es spät ist, trotzdem arbeiten wir noch.', ['Obwohl es spät ist, arbeiten wir noch.', 'Es ist spät, trotzdem arbeiten wir noch.']),
      K('word_categorization', [['Verb am Ende', ['obwohl', 'weil', 'dass']], ['Verb an Position 2', ['trotzdem', 'deshalb', 'außerdem']]]),
    ],
  },
  5: {
    i: 'Talking to the boss about too much work. // Çok fazla iş hakkında şefle konuşmak. // Razgovor sa šeficom o previše posla.',
    v: [n('Priorität', 'f', 'die Prioritäten', 'priority // öncelik // prioritet')],
    r: 'ueberstunde arbeitsbelastung ueberfordert',
    d: dl('Gespräch mit der Chefin // Şefle konuşma // Razgovor sa šeficom', 'Emina, a graphic designer, asks her boss for a meeting. // Grafik tasarımcı Emina, şefinden bir görüşme ister. // Emina, grafička dizajnerica, traži razgovor sa šeficom.', [
      ['Frau Lorenz', 'Kommen Sie rein, Frau Mehić. Was kann ich für Sie tun?', 'Come in, Ms Mehić. What can I do for you? // Buyurun, Mehić Hanım. Sizin için ne yapabilirim? // Uđite, gospođo Mehić. Šta mogu učiniti za vas?'],
      ['Emina', 'Ich wollte mit Ihnen über meine Arbeitsbelastung sprechen. Obwohl ich jeden Tag Überstunden mache, schaffe ich meine Aufgaben nicht mehr.', 'I wanted to talk to you about my workload. Although I do overtime every day, I can\'t manage my tasks anymore. // Sizinle iş yüküm hakkında konuşmak istedim. Her gün fazla mesai yapmama rağmen görevlerimi artık yetiştiremiyorum. // Htjela sam razgovarati s vama o svom opterećenju. Iako svaki dan radim prekovremeno, više ne stižem završiti zadatke.'],
      ['Frau Lorenz', 'Oh, das wusste ich nicht. Seit wann ist das so?', 'Oh, I didn\'t know that. Since when has it been like this? // Ah, bunu bilmiyordum. Ne zamandan beri böyle? // Oh, to nisam znala. Otkad je tako?'],
      ['Emina', 'Seit Herr Brandt in Elternzeit ist, mache ich seine Kunden mit. Das ist eigentlich zu viel für eine Person.', 'Since Mr Brandt went on parental leave, I\'ve been looking after his clients too. That\'s really too much for one person. // Bay Brandt ebeveyn iznine çıktığından beri onun müşterilerine de bakıyorum. Bu aslında bir kişi için fazla. // Otkako je gospodin Brandt na roditeljskom odsustvu, radim i s njegovim klijentima. To je zapravo previše za jednu osobu.'],
      ['Frau Lorenz', 'Verstehe. Trotzdem sind die Projekte wichtig. Was schlagen Sie vor?', 'I see. Still, the projects are important. What do you suggest? // Anlıyorum. Yine de projeler önemli. Ne öneriyorsunuz? // Razumijem. Ipak, projekti su važni. Šta predlažete?'],
      ['Emina', 'Wir könnten Prioritäten setzen. Und vielleicht könnte eine Freelancerin die kleineren Aufträge übernehmen.', 'We could set priorities. And perhaps a freelancer could take over the smaller jobs. // Öncelik belirleyebiliriz. Belki daha küçük işleri bir serbest çalışan üstlenebilir. // Mogli bismo odrediti prioritete. A možda bi neka frilenserka mogla preuzeti manje narudžbe.'],
      ['Frau Lorenz', 'Gute Idee. Schicken Sie mir bis Freitag eine Liste mit allen Projekten, dann entscheiden wir zusammen.', 'Good idea. Send me a list of all the projects by Friday, then we\'ll decide together. // İyi fikir. Cumaya kadar bana tüm projelerin listesini gönderin, sonra birlikte karar veririz. // Dobra ideja. Pošaljite mi do petka listu svih projekata, pa ćemo zajedno odlučiti.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum hat Emina so viel Arbeit?', ['Sie macht die Kunden eines Kollegen mit.', 'Sie ist neu in der Firma.', 'Sie arbeitet sehr langsam.'], 0),
      C('dialogue_comprehension', 'Was soll Emina bis Freitag machen?', ['eine Liste mit allen Projekten schicken', 'eine Freelancerin suchen', 'Urlaub nehmen'], 0),
      R('guided_conversation', 'Talk to your boss about a problem. // Şefinizle bir sorun hakkında konuşun. // Razgovarajte sa šefom o problemu.', [
        ['Chef', 'Sie wollten mich sprechen?', 'You wanted to talk to me? // Benimle konuşmak mı istediniz? // Htjeli ste razgovarati sa mnom?'],
        LT(['Ja, ich habe ein Problem mit den Arbeitszeiten. Obwohl ich Teilzeit arbeite, muss ich oft bis 18 Uhr bleiben.', 'Ja, alles ist schlecht hier.', 'Nein, nichts.'], 0),
        ['Chef', 'Hm. Und was wäre Ihr Vorschlag?', 'Hm. And what would you suggest? // Hm. Öneriniz ne olurdu? // Hm. A šta biste predložili?'],
        LT(['Ich könnte früher anfangen, damit ich um 15 Uhr gehen kann.', 'Ich will mehr Geld.', 'Das ist Ihr Problem.'], 0),
      ]),
    ],
  },
  6: {
    i: 'Conflict in the team: listening to two sides. // Ekipte çatışma: iki tarafı dinlemek. // Konflikt u timu: slušanje obje strane.',
    v: [n('Schichtplan', 'm', 'die Schichtpläne', 'shift schedule // vardiya planı // raspored smjena'), w('ungerecht', 'adjective', 'unfair // haksız // nepravedan')],
    r: 'konflikt streiten sich-beschweren',
    d: dl('Ärger im Team // Ekipte sorun // Problemi u timu', 'Two nurses argue about the shift schedule. // İki hemşire vardiya planı yüzünden tartışıyor. // Dvije medicinske sestre svađaju se oko rasporeda smjena.', [
      ['Jana', 'Sag mal, Aylin, warum hast du schon wieder Weihnachten frei? Ich muss zum dritten Mal arbeiten!', 'Tell me, Aylin, why do you have Christmas off again? I have to work for the third time! // Söylesene Aylin, neden yine Noel\'de izinlisin? Ben üçüncü kez çalışmak zorundayım! // Reci mi, Aylin, zašto opet imaš slobodan Božić? Ja moram raditi treći put!'],
      ['Aylin', 'Moment mal. Ich arbeite dafür jedes Jahr an Silvester und an Ostern. Das habe ich mit der Stationsleitung so vereinbart.', 'Just a moment. In return I work every year on New Year\'s Eve and at Easter. I agreed that with the ward manager. // Bir dakika. Bunun karşılığında her yıl yılbaşı gecesi ve Paskalya\'da çalışıyorum. Bunu servis sorumlusuyla böyle kararlaştırdım. // Samo malo. Zato ja svake godine radim na Silvestrovo i za Uskrs. To sam tako dogovorila sa glavnom sestrom.'],
      ['Jana', 'Das wusste ich nicht. Trotzdem finde ich es ungerecht, dass ich nie gefragt werde.', 'I didn\'t know that. Still, I think it\'s unfair that I\'m never asked. // Bunu bilmiyordum. Yine de bana hiç sorulmamasını haksızlık buluyorum. // To nisam znala. Ipak mislim da je nepravedno što mene nikad ne pitaju.'],
      ['Aylin', 'Da hast du recht. Wir sollten den Schichtplan für die Feiertage zusammen im Team besprechen, damit alle mitreden können.', 'You\'re right. We should discuss the holiday shift schedule together as a team so that everyone has a say. // Haklısın. Herkes söz sahibi olsun diye bayram vardiya planını ekipçe konuşmalıyız. // U pravu si. Trebale bismo zajedno u timu razgovarati o rasporedu za praznike, da svi mogu reći svoje.'],
      ['Jana', 'Okay. Tut mir leid, dass ich so laut war. Ich bin einfach total erschöpft.', 'Okay. Sorry I was so loud. I\'m just completely exhausted. // Tamam. Bu kadar yüksek sesle konuştuğum için özür dilerim. Sadece çok bitkinim. // U redu. Izvini što sam bila tako glasna. Jednostavno sam potpuno iscrpljena.'],
    ]),
    x: [
      C('extended_listening', 'Worüber streiten Jana und Aylin?', ['über den Schichtplan an Feiertagen', 'über das Gehalt', 'über einen Patienten'], 0),
      C('speaker_intention', 'Was möchte Aylin mit ihrem Vorschlag erreichen?', ['eine faire Lösung für alle', 'dass Jana kündigt', 'mehr Urlaub für sich'], 0),
      C('extended_listening', 'Was macht Jana am Ende des Gesprächs?', ['Sie entschuldigt sich.', 'Sie kündigt.', 'Sie geht zur Stationsleitung.'], 0),
      Z('listen_complete', 'Das wusste ich nicht. ___ finde ich es ungerecht, dass ich nie gefragt werde.', ['Trotzdem'], null, { audio: 'Das wusste ich nicht. Trotzdem finde ich es ungerecht, dass ich nie gefragt werde.' }),
    ],
  },
  7: {
    i: 'Workers\' rights in Germany, Austria and Switzerland. // Almanya, Avusturya ve İsviçre\'de çalışan hakları. // Prava radnika u Njemačkoj, Austriji i Švicarskoj.',
    v: [
      n('Arbeitsvertrag', 'm', 'die Arbeitsverträge', 'employment contract // iş sözleşmesi // ugovor o radu'),
      n('Kündigungsschutz', 'm', '(kein Plural)', 'protection against dismissal // işten çıkarılmaya karşı koruma // zaštita od otkaza'),
      n('Mindestlohn', 'm', 'die Mindestlöhne', 'minimum wage // asgari ücret // minimalna plata'),
      n('Krankmeldung', 'f', 'die Krankmeldungen', 'sick note|notification of illness // hastalık bildirimi // prijava bolovanja'),
      n('Gewerkschaft', 'f', 'die Gewerkschaften', 'trade union // sendika // sindikat'),
      n('Anspruch', 'm', 'die Ansprüche', 'entitlement|claim // hak // pravo (na nešto)'),
    ],
    r: 'urlaub betriebsrat',
    s: [
      s('Jeder Arbeitnehmer hat Anspruch auf mindestens vier Wochen Urlaub.', 'Every employee is entitled to at least four weeks of holiday. // Her çalışanın en az dört hafta izin hakkı vardır. // Svaki radnik ima pravo na najmanje četiri sedmice godišnjeg odmora.', 'Anspruch'),
      s('Ab dem vierten Krankheitstag brauchen Sie eine Krankmeldung vom Arzt.', 'From the fourth day of illness you need a sick note from a doctor. // Hastalığın dördüncü gününden itibaren doktordan rapor gerekir. // Od četvrtog dana bolesti treba vam potvrda o bolovanju od doktora.', 'Krankmeldung'),
      s('Sie ist Mitglied in der Gewerkschaft.', 'She is a member of the trade union. // Sendika üyesi. // Ona je članica sindikata.', 'Gewerkschaft'),
    ],
    c: 'In Germany the legal minimum is 20 holiday days for a five-day week (most contracts give 25–30); Austria guarantees 25 working days (five weeks), Switzerland four weeks. Many employers want a sick note ("Krankschreibung", in Austria "Krankenstandsbestätigung") from day 1 – check your contract. // Almanya\'da yasal asgari izin beş günlük haftada 20 gündür (çoğu sözleşme 25–30 gün verir); Avusturya 25 iş günü (beş hafta), İsviçre dört hafta garanti eder. Birçok işveren ilk günden rapor ister – sözleşmenize bakın. // U Njemačkoj je zakonski minimum 20 dana odmora za petodnevnu sedmicu (većina ugovora daje 25–30); Austrija garantuje 25 radnih dana (pet sedmica), Švicarska četiri sedmice. Mnogi poslodavci traže potvrdu o bolovanju od prvog dana – provjerite ugovor.',
    x: [
      M('definition_matching', [['der Mindestlohn', 'der niedrigste Lohn, den man pro Stunde zahlen darf'], ['die Gewerkschaft', 'eine Organisation, die die Interessen der Arbeitnehmer vertritt'], ['der Arbeitsvertrag', 'ein Dokument mit Gehalt, Arbeitszeit und Urlaub'], ['die Krankmeldung', 'die Information an den Arbeitgeber, dass man krank ist']]),
      C('scenario_decision', 'Sie sind am Montagmorgen krank. Was machen Sie zuerst?', ['Ich informiere sofort meinen Arbeitgeber und gehe zum Arzt.', 'Ich bleibe zu Hause und sage nichts.', 'Ich schreibe am Freitag eine Mail.'], 0),
      C('vocabulary_in_context', 'Wer lange in einer Firma arbeitet, hat einen besseren ___.', ['Kündigungsschutz', 'Mindestlohn', 'Schichtplan'], 0),
    ],
  },
  8: {
    i: 'Work-life balance: Feierabend ist Feierabend. // İş-yaşam dengesi: Mesai bitti mi bitti. // Ravnoteža posla i života: kraj radnog vremena je kraj.',
    v: [n('Feierabend', 'm', 'die Feierabende', 'end of the working day|evening off // mesai bitimi // kraj radnog dana'), vb('abschalten', 'schaltet ab|schaltete ab|hat abgeschaltet', 'to switch off|to unwind // kapatmak|kafasını dinlemek // isključiti|opustiti se')],
    r: 'erholung urlaub',
    rd: rd('Feierabend ist Feierabend', 'culture', `
„Schönen Feierabend!" – diesen Satz hört man in deutschen Büros jeden Tag gegen 17 Uhr. Für viele Menschen in Deutschland ist die Grenze zwischen Arbeit und Freizeit sehr wichtig. Wer um fünf geht, gilt nicht als faul, sondern als gut organisiert.

Einige große Firmen leiten nach Feierabend keine E-Mails mehr an Diensthandys weiter. In Frankreich gibt es sogar ein „Recht auf Nichterreichbarkeit". In Deutschland wird darüber noch diskutiert.

Für Zugewanderte ist das manchmal überraschend. „In Istanbul habe ich oft bis acht oder neun Uhr abends gearbeitet", erzählt Deniz, die jetzt in Frankfurt lebt. „Obwohl ich hier weniger Stunden arbeite, schaffe ich genauso viel, weil die Arbeit besser geplant ist." Edin aus Mostar sieht es kritischer: „Die Kollegen sind nett, aber nach 17 Uhr verschwinden alle sofort. Bei uns geht man nach der Arbeit noch zusammen auf einen Kaffee."

Auch Pausen sind gesetzlich geregelt: Wer mehr als sechs Stunden arbeitet, muss mindestens 30 Minuten Pause machen. Und Sonntag ist in Deutschland und Österreich für die meisten ein Ruhetag – viele Geschäfte sind geschlossen.`,
      [['gelten als', 'to be considered // olarak görülmek // smatrati se'], ['die Nichterreichbarkeit', 'being unreachable // ulaşılamaz olma // nedostupnost'], ['verschwinden', 'to disappear // kaybolmak // nestati'], ['gesetzlich geregelt', 'regulated by law // yasayla düzenlenmiş // zakonski uređeno']],
      [
        TF('Wer pünktlich um 17 Uhr geht, gilt in Deutschland oft als faul.', false),
        q('specific_information', 'Wie lange muss die Pause bei mehr als sechs Stunden Arbeit sein?', ['mindestens 30 Minuten', '15 Minuten', 'eine Stunde'], 0),
        q('mc_comprehension', 'Was vermisst Edin?', ['gemeinsame Zeit mit Kollegen nach der Arbeit', 'längere Arbeitszeiten', 'mehr Geld'], 0),
        q('mc_comprehension', 'Warum schafft Deniz in weniger Zeit genauso viel?', ['weil die Arbeit besser geplant ist', 'weil sie schneller tippt', 'weil sie weniger Aufgaben hat'], 0),
      ]),
    x: [
      W('open_question', 'How do people in your country separate work and free time? Compare with the text (60–80 words). // Sizin ülkenizde insanlar işi ve boş zamanı nasıl ayırıyor? Metinle karşılaştırın (60–80 sözcük). // Kako ljudi u vašoj zemlji razdvajaju posao i slobodno vrijeme? Uporedite s tekstom (60–80 riječi).', 60, 80, ['grammar', 'coherence', 'task'],
        'In Bosnien arbeiten viele Menschen in Büros von acht bis vier. Danach trifft man sich oft mit Kollegen auf einen Kaffee, deshalb ist die Grenze zwischen Arbeit und Freizeit nicht so streng. Obwohl ich das schön finde, mag ich auch den deutschen Feierabend: Man kann wirklich abschalten und hat Zeit für die Familie.', []),
      P('answer_spoken_question', { q: 'Was machen Sie, um nach der Arbeit abzuschalten?', model: 'Ich gehe meistens eine halbe Stunde spazieren, um den Kopf frei zu bekommen. Abends lese ich keine Arbeitsmails mehr.' }),
    ],
  },
  9: {
    i: 'Describing a problem at work in writing. // İşteki bir sorunu yazılı olarak anlatmak. // Pisani opis problema na poslu.',
    r: 'konflikt arbeitsbelastung betriebsrat ueberstunde',
    x: [
      W('formal_email', 'Write to the works council (Betriebsrat) about a problem (80–100 words): describe the situation, what you have already tried (use obwohl and trotzdem), and ask for a meeting. // İşçi temsilciliğine (Betriebsrat) bir sorun hakkında yazın (80–100 sözcük): durumu anlatın, neler denediğinizi belirtin (obwohl ve trotzdem kullanın) ve görüşme isteyin. // Napišite radničkom vijeću (Betriebsrat) o problemu (80–100 riječi): opišite situaciju, šta ste već pokušali (koristite obwohl i trotzdem) i zatražite sastanak.', 80, 100, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Bitte um ein Gespräch – Überstunden im Lager\n\nSehr geehrte Damen und Herren,\n\nich arbeite seit drei Jahren im Lager und wende mich mit einem Problem an Sie. Seit Januar müssen wir fast jeden Samstag arbeiten, obwohl das nicht in unserem Arbeitsvertrag steht. Die Überstunden werden außerdem nicht bezahlt. Ich habe schon zweimal mit unserem Teamleiter gesprochen. Trotzdem hat sich nichts geändert. Viele Kollegen sind inzwischen erschöpft.\n\nKönnten wir uns nächste Woche zu einem Gespräch treffen? Ich habe montags und mittwochs nach 15 Uhr Zeit.\n\nMit freundlichen Grüßen\nDragan Petrović',
        ['describe the problem // sorunu anlatın // opišite problem', 'obwohl', 'trotzdem', 'concrete request // somut istek // konkretan zahtjev', 'formal greeting and closing // resmî selamlama ve kapanış // formalan pozdrav i završetak'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
      O('sentence_ordering', 'Bringen Sie die Sätze in eine logische Reihenfolge.', 'Seit zwei Monaten habe ich ein Problem mit dem Schichtplan. || Ich muss jedes Wochenende arbeiten, obwohl wir eigentlich rotieren sollten. || Ich habe schon mit der Teamleitung gesprochen. || Trotzdem hat sich nichts geändert. || Deshalb bitte ich Sie um ein Gespräch.'),
    ],
  },
  10: {
    i: 'Review: problems at work, obwohl and trotzdem. // Tekrar: iş yerinde sorunlar, obwohl ve trotzdem. // Ponavljanje: problemi na poslu, obwohl i trotzdem.',
    r: 'konflikt druck ueberstunde ueberfordert erschoepft sich-beschweren streiten arbeitsvertrag mindestlohn gewerkschaft feierabend abschalten',
    x: [
      Z('multiple_blanks', '___ sie viel Stress hat, ist sie immer freundlich. Er hat wenig geschlafen, ___ ist er pünktlich. Wir bleiben, ___ es spät ist.', [['Obwohl', ['Obwohl', 'Trotzdem', 'Weil']], ['trotzdem', ['trotzdem', 'obwohl', 'weil']], ['obwohl', ['obwohl', 'trotzdem', 'deshalb']]]),
      I('sentence_transformation', 'Schreiben Sie mit obwohl: Das Team ist klein. Trotzdem schaffen wir viel.', ['Obwohl das Team klein ist, schaffen wir viel.', 'Wir schaffen viel, obwohl das Team klein ist.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich habe mich beschwert, trotzdem ist nichts passiert.', 'Ich habe mich beschwert, trotzdem nichts ist passiert.', 'Ich habe mich beschwert, obwohl ist nichts passiert.'], 0),
      M('word_matching', [['der Feierabend', 'end of the working day // mesai bitimi // kraj radnog dana'], ['die Gewerkschaft', 'trade union // sendika // sindikat'], ['überfordert', 'overwhelmed // bunalmış // preopterećen'], ['der Mindestlohn', 'minimum wage // asgari ücret // minimalna plata']]),
      P('answer_spoken_question', { q: 'Was stresst Sie bei der Arbeit oder im Deutschkurs – und was machen Sie trotzdem gern?', model: 'Mich stresst, dass ich oft viele Aufgaben gleichzeitig habe. Trotzdem gehe ich gern zur Arbeit, weil meine Kollegen sehr nett sind.' }),
    ],
  },
};
