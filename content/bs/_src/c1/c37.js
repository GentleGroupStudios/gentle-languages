// C1 c37 Zdravstvena politika – Health policy and society: policy nominal style, weighing evidence. Minister, town hall and data are invented; no real statistics.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Health-policy vocabulary: primary care, specialisation, public health, supplementary insurance. // Wortschatz Gesundheitspolitik. // Sağlık politikası kelimeleri.',
    r: 'zdravstveno-osiguranje fond-zdravstvenog-osiguranja odliv-mozgova lista-cekanja dom-zdravlja nostrifikacija solidarnost participacija reforma medicinska-sestra dostupnost',
    v: [
      n('zdravstvena politika', 'f', null, 'health policy // die Gesundheitspolitik // sağlık politikası'),
      n('primarna zdravstvena zaštita', 'f', null, 'primary health care // die Primärversorgung // birinci basamak sağlık hizmeti'),
      n('porodična medicina', 'f', null, 'family medicine // die Allgemeinmedizin // aile hekimliği'),
      n('specijalizacija', 'f', 'specijalizacije', 'specialist training // die Facharztausbildung // uzmanlık eğitimi'),
      n('javno zdravstvo', 'n', null, 'public health // das öffentliche Gesundheitswesen // halk sağlığı'),
      n('dopunsko osiguranje', 'n', null, 'supplementary insurance // die Zusatzversicherung // tamamlayıcı sigorta'),
      n('zdravstveni radnik', 'm', 'zdravstveni radnici', 'health worker // die Gesundheitsfachkraft // sağlık çalışanı', { n: 'f. zdravstvena radnica. // f. zdravstvena radnica. // Kadın: zdravstvena radnica.' }),
      n('kadrovski deficit', 'm', null, 'staff shortage // der Personalmangel // personel açığı', { reg: 'formal' }),
      v('zadržati kadar', 'phrase', 'to retain staff // Personal halten // personeli elde tutmak'),
    ],
    s: [
      s('Kadrovski deficit najviše se osjeća u primarnoj zdravstvenoj zaštiti u manjim mjestima.', 'The staff shortage is felt most in primary health care in smaller places. // Personalmangel … in kleineren Orten. // Personel açığı en çok küçük yerlerdeki birinci basamak sağlık hizmetinde hissediliyor.', 'Kadrovski deficit'),
      s('Bolnice pokušavaju zadržati kadar boljim uslovima specijalizacije.', 'Hospitals try to retain staff with better conditions for specialist training. // Kliniken versuchen, Personal zu halten … // Hastaneler daha iyi uzmanlık koşullarıyla personeli tutmaya çalışıyor.', 'zadržati kadar'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['primarna zdravstvena zaštita', 'prvi kontakt pacijenta sa zdravstvenim sistemom'], ['specijalizacija', 'dodatno usavršavanje ljekara u jednoj oblasti'], ['dopunsko osiguranje', 'osiguranje koje pokriva troškove izvan osnovnog'], ['kadrovski deficit', 'nedostatak stručnog osoblja']], { i: I3.def }),
      K('word_categorization', [['system // System // sistem', ['javno zdravstvo', 'dopunsko osiguranje', 'primarna zdravstvena zaštita']], ['staff // Personal // personel', ['zdravstveni radnik', 'specijalizacija', 'kadrovski deficit']]]),
      C('vocabulary_in_context', 'Pacijenti u selima žale se na slabu ___ ljekara.', ['dostupnost', 'specijalizaciju', 'solidarnost'], 0),
      C('synonym_selection', 'kadrovski deficit ≈ ?', ['nedostatak osoblja', 'višak novca', 'lista čekanja'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an analytical article: doctors leaving the country. // Lies: Ärzte verlassen das Land. // Ülkeyi terk eden doktorlar.',
    v: [
      n('push i pull faktori', 'm', null, 'push and pull factors (pl.) // Push- und Pull-Faktoren // itici ve çekici etkenler', { id: 'push-pull-faktori' }),
      v('osipanje kadra', 'phrase', 'gradual loss of staff // der schleichende Personalverlust // personel erimesi'),
    ],
    rd: rd2('Ko će nas liječiti?', 'article',
      'Odlazak ljekara i medicinskih sestara u inostranstvo jedna je od najčešće spominjanih tema u javnim raspravama o zdravstvu u Bosni i Hercegovini, ali i u drugim zemljama regije. Najčešće destinacije su zemlje Evropske unije s razvijenim zdravstvenim sistemima i nedostatkom osoblja, poput Njemačke i Austrije.\n\nIstraživači migracija obično razlikuju takozvane push i pull faktore. Među faktorima koji „guraju“ zdravstvene radnike iz zemlje navode se niže plate, ograničen pristup specijalizacijama, preopterećenost, nedovoljna opremljenost ustanova i percepcija da se napreduje po vezama, a ne po zaslugama. Faktori koji „privlače“ su bolji uslovi rada, jasnija pravila napredovanja, mogućnost usavršavanja i, ne manje važno, sigurnija budućnost za porodicu.\n\nPosljedice se ne osjećaju odmah, nego postepeno: osipanje kadra najprije pogađa manje sredine i određene specijalnosti, a liste čekanja se produžavaju. Istovremeno, zemlja gubi ulaganje u obrazovanje stručnjaka koje je sama finansirala.\n\nRasprava o rješenjima često je polarizovana. Jedni predlažu obavezu rada u zemlji određeni broj godina nakon specijalizacije, drugi upozoravaju da prisila samo odgađa odlazak i narušava motivaciju. Mnogi stručnjaci zato naglašavaju da nema jedne mjere, nego da je potreban skup politika: bolje plaće, transparentno napredovanje, ulaganje u opremu i podrška mladim ljekarima. Možda je ključno pitanje ne kako zabraniti odlazak, nego kako učiniti ostanak privlačnim.',
      [['preopterećenost', 'overload|overwork // die Überlastung // aşırı iş yükü'], ['po vezama', 'through connections (nepotism) // durch Beziehungen // torpille'], ['zasluga', 'merit // das Verdienst // hak|liyakat'], ['prisila', 'compulsion|coercion // der Zwang // zorlama'], ['polarizovan', 'polarised // polarisiert // kutuplaşmış']],
      [
        qi('Šta je glavna ideja teksta?', ['odlazak zdravstvenih radnika ima više uzroka i traži skup politika, a ne jednu mjeru', 'zabrana odlaska je jedino rješenje', 'ljekari ne odlaze iz BiH'], 0),
        qs('Šta se, prema tekstu, navodi kao push faktor?', ['napredovanje po vezama, a ne po zaslugama', 'bolji uslovi rada u inostranstvu', 'sigurnija budućnost porodice'], 0),
        qm('Zašto neki kritikuju obavezu rada u zemlji?', ['jer prisila odgađa odlazak i narušava motivaciju', 'jer je preskupa', 'jer niko ne želi specijalizaciju'], 0),
        qt('Prema tekstu, posljedice odlaska osjećaju se odmah i svuda jednako.', 1),
        qv('„Osipanje kadra“ znači …', ['postepeni gubitak osoblja', 'naglo zapošljavanje', 'obuku kadra'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'tema i destinacije'], ['2. pasus', 'push i pull faktori'], ['3. pasus', 'postepene posljedice'], ['4. pasus', 'polarizovana rasprava o rješenjima']], { i: I3.head }),
      C('long_reading', 'What does the author suggest is the key question? // Was ist laut Autor die Schlüsselfrage? // Yazara göre kilit soru ne?', ['how to make staying attractive rather than ban leaving // Bleiben attraktiv machen statt Verbot // ayrılmayı yasaklamak yerine kalmayı cazip hâle getirmek', 'how to train fewer doctors // weniger Ärzte ausbilden // daha az doktor yetiştirmek', 'how to close hospitals // Kliniken schließen // hastaneleri kapatmak'], 0),
    ],
  },
  3: {
    i: 'Policy nominal style: jačanje, unapređenje, uvođenje, osiguravanje + genitive; nominal headings in policy documents. // Nominalstil in Politikpapieren. // Politika belgelerinde isim üslubu.',
    r: 'jacanje',
    v: [
      n('osiguravanje', 'n', null, 'ensuring|provision // die Sicherstellung // sağlama|güvence altına alma', { n: 'Not to be confused with osiguranje (insurance). // Nicht verwechseln mit osiguranje (Versicherung). // osiguranje (sigorta) ile karıştırmayın.' }),
    ],
    s: [
      s('Cilj 1: Jačanje primarne zdravstvene zaštite u ruralnim područjima.', 'Objective 1: Strengthening primary health care in rural areas. // Ziel 1: Stärkung der Primärversorgung … // Hedef 1: Kırsal alanlarda birinci basamak sağlık hizmetinin güçlendirilmesi.', 'Jačanje primarne zdravstvene zaštite'),
      s('Mjera predviđa osiguravanje stipendija za specijalizante u deficitarnim oblastima.', 'The measure provides for ensuring scholarships for specialist trainees in shortage areas. // Die Maßnahme sieht Stipendien vor … // Tedbir, açık bulunan alanlardaki uzmanlık öğrencileri için burs sağlanmasını öngörüyor.', 'osiguravanje stipendija'),
    ],
    g: gn('bs-g-nominalisation', 'Policy documents use nominal headings and goals: Jačanje …, Unapređenje …, Uvođenje …, Osiguravanje …, Smanjenje …, each followed by a genitive chain (Smanjenje lista čekanja za specijalističke preglede). In running text: verbal noun as subject or object (Mjera predviđa uvođenje …; Cilj je smanjenje …). Parallelism matters: in a list, use the same form for each item (all nouns or all infinitives). Keep chains to three genitives; turn longer ones into a relative clause or verbs (… pregleda koji se obavljaju u domovima zdravlja). // Politikpapiere: nominale Überschriften (Jačanje …, Uvođenje …) mit Genitivketten; im Text Verbalsubstantiv als Subjekt/Objekt; Parallelismus in Listen; max. drei Genitive. // Politika belgeleri: isimsel başlıklar (Jačanje …, Uvođenje …) ve genitif zincirleri; metinde fiilden isim özne/nesne olarak; listelerde koşutluk; en fazla üç genitif.',
      [['Mjere: (1) uvođenje stipendija, (2) smanjenje administrativnog opterećenja, (3) jačanje mentorstva.', 'Measures: (1) introduction of scholarships, (2) reduction of administrative burden, (3) strengthening of mentoring. // Maßnahmen: Einführung, Reduzierung, Stärkung … // Tedbirler: (1) burs uygulaması, (2) idari yükün azaltılması, (3) mentorluğun güçlendirilmesi.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominal heading: “Trebamo smanjiti liste čekanja.” → // Nominale Überschrift. // İsimsel başlık.', 'Smanjenje lista čekanja|Smanjenje lista čekanja.|Smanjenje listi čekanja', { i: I3.nom }),
      C('correct_sentence_selection', 'Which list is parallel? // Welche Liste ist parallel? // Hangi liste koşut?', ['uvođenje stipendija, jačanje mentorstva, smanjenje birokratije', 'uvođenje stipendija, jačati mentorstvo, birokratija manja', 'uvesti stipendije, jačanje mentorstva, da se smanji birokratija'], 0),
      Z('affix_exercise', 'smanjiti → smanj___ (verbal noun)', ['enje :: enje,ivanje,ost'], 'smanjiti → smanjenje (reduction). // Reduzierung. // azaltma.', { i: I3.aff }),
      C('vocabulary_in_context', 'Kompanija nudi ___ (insurance) za zaposlene; država radi na ___ (ensuring) dostupnosti ljekara.', ['osiguranje … osiguravanju', 'osiguravanje … osiguranju', 'osiguranje … osiguranju'], 0),
    ],
  },
  4: {
    i: 'Listen to an interview with an invented health minister. // Hör ein Interview mit einer erfundenen Gesundheitsministerin. // Uydurma bir sağlık bakanıyla röportaj.',
    v: [
      v('izbjeći odgovor', 'phrase', 'to dodge the question // einer Frage ausweichen // sorudan kaçmak'),
      v('konkretno', 'adverb', 'specifically|concretely // konkret // somut olarak'),
    ],
    s: [
      s('Možete li konkretno reći kada će nova mjera stupiti na snagu?', 'Can you say specifically when the new measure will come into force? // Können Sie konkret sagen, wann … // Yeni tedbirin ne zaman yürürlüğe gireceğini somut olarak söyleyebilir misiniz?', 'konkretno'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'Does the minister answer the question about the date? // Beantwortet sie die Frage nach dem Datum? // Bakan tarih sorusuna cevap veriyor mu?', ['no – she avoids it with general phrases // nein – sie weicht aus // hayır – genel ifadelerle kaçıyor', 'yes – next Monday // ja – nächsten Montag // evet – gelecek pazartesi', 'yes – in ten years // ja – in zehn Jahren // evet – on yıl içinde'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju s izmišljenom ministricom. – Novinarka: Ministrice, ljekari odlaze, a liste čekanja rastu. Šta konkretno radite? – Ministrica: Hvala na pitanju. Ovo je izuzetno važna tema kojoj posvećujemo punu pažnju. U pripremi je strategija jačanja primarne zdravstvene zaštite i zadržavanja kadra. – Novinarka: Možete li konkretno reći kada će strategija biti usvojena? – Ministrica: Radimo intenzivno, u saradnji sa svim relevantnim akterima, i vjerujem da ćemo u narednom periodu imati dobre rezultate. – Novinarka: Dakle, datum još ne znate? – Ministrica: Ne bih prejudicirala, ali proces je u toku.' }),
      C('speaker_intention', 'What does the journalist do with “Dakle, datum još ne znate?” // Was macht die Journalistin? // Gazeteci ne yapıyor?', ['she exposes the evasion by summarising it bluntly // entlarvt das Ausweichen // kaçamağı açıkça özetleyerek ortaya koyuyor', 'she apologises // entschuldigt sich // özür diliyor', 'she agrees fully // stimmt zu // tamamen katılıyor'], 0, { a: 'Dakle, datum još ne znate?' }),
      M('listen_match', [['„Hvala na pitanju.“', 'kupovanje vremena'], ['„posvećujemo punu pažnju“', 'opća fraza bez sadržaja'], ['„u narednom periodu“', 'nema roka'], ['„proces je u toku“', 'ništa još nije završeno']], { i: LISTEN, a: 'Hvala na pitanju. Posvećujemo punu pažnju. U narednom periodu. Proces je u toku.' }),
      I('dictation', I3.listen, 'U pripremi je strategija jačanja primarne zdravstvene zaštite.', { a: 'U pripremi je strategija jačanja primarne zdravstvene zaštite.' }),
    ],
  },
  5: {
    i: 'Weighing evidence: strength of evidence, anecdote vs. data, correlation vs. causation, conflicting studies. // Evidenz abwägen. // Kanıtları tartmak.',
    v: [
      v('pojedinačan slučaj', 'phrase', 'individual case|anecdote // der Einzelfall // tekil vaka'),
      n('pouzdanost', 'f', null, 'reliability // die Zuverlässigkeit // güvenilirlik'),
      v('dokazi su oprečni', 'phrase', 'the evidence is conflicting // die Belege widersprechen sich // kanıtlar çelişkili', { reg: 'formal' }),
    ],
    s: [
      s('Pojedinačan slučaj može biti potresan, ali ne govori ništa o cijelom sistemu.', 'An individual case can be moving, but it says nothing about the whole system. // Ein Einzelfall … sagt nichts über das System. // Tekil bir vaka sarsıcı olabilir ama bütün sistem hakkında bir şey söylemez.', 'Pojedinačan slučaj'),
      s('Kada su dokazi oprečni, treba ispitati pouzdanost svakog izvora.', 'When the evidence is conflicting, the reliability of each source must be examined. // Wenn die Belege sich widersprechen … // Kanıtlar çelişkili olduğunda her kaynağın güvenilirliği incelenmelidir.', 'dokazi oprečni'),
    ],
    g: gn('bs-g-argument-structure', 'Weighing evidence in argument: grade the evidence (snažni/čvrsti dokazi, ograničeni dokazi, pojedinačni slučajevi, anegdotski dokazi); evaluate sources (pouzdanost, reprezentativnost uzorka, metodologija, sukob interesa); distinguish correlation and causation (povezano je s vs. uzrokuje); handle conflicting findings (Dokazi su oprečni: dok jedna studija …, druga …); conclude proportionally (Na osnovu raspoloživih dokaza, čini se da …; Dokazi ne podržavaju tvrdnju da …). Typical connectors: s obzirom na, uprkos tome, štaviše, naprotiv. // Evidenz abwägen: Stärke einstufen, Quellen bewerten, Korrelation ≠ Kausalität, widersprüchliche Befunde, verhältnismäßig schließen (Na osnovu raspoloživih dokaza …). // Kanıt tartma: gücünü derecelendirin, kaynakları değerlendirin, korelasyon ≠ nedensellik, çelişkili bulgular, orantılı sonuç (Na osnovu raspoloživih dokaza …).',
      [['Dokazi ne podržavaju tvrdnju da su privatne klinike same po sebi efikasnije.', 'The evidence does not support the claim that private clinics are inherently more efficient. // Die Belege stützen die Behauptung nicht … // Kanıtlar özel kliniklerin kendiliğinden daha verimli olduğu iddiasını desteklemiyor.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order from strongest to weakest evidence: // Von stärkster zu schwächster Evidenz. // En güçlüden en zayıfa sıralayın.', 'Pregled više velikih studija s istim rezultatom. || Jedna velika, dobro osmišljena studija. || Mala anketa u jednoj bolnici. || Priča jednog pacijenta na društvenim mrežama.'),
      C('correct_sentence_selection', 'Which conclusion is proportional to an invented small survey? // Welche Schlussfolgerung ist angemessen? // Hangi sonuç orantılı?', ['Na osnovu ove male ankete može se samo pretpostaviti da je problem prisutan.', 'Ova anketa dokazuje da je cijeli sistem propao.', 'Anketa je potpuno bezvrijedna.'], 0),
      I('sentence_transformation', 'Correct the causal overclaim: “Privatne klinike uzrokuju duže liste čekanja u javnim bolnicama.” // Kausale Übertreibung korrigieren. // Nedensel abartıyı düzeltin.', 'Rast broja privatnih klinika povezan je s dužim listama čekanja u javnim bolnicama.|Privatne klinike povezane su s dužim listama čekanja u javnim bolnicama.|Rast privatnih klinika mogao bi biti povezan s dužim listama čekanja.'),
      Z('multiple_blanks', 'Dokazi su ___: dok jedna studija pokazuje poboljšanje, ___ ne pokazuje nikakvu razliku.', ['oprečni :: oprečni,čvrsti,jasni', 'druga :: druga,ista,svaka'], 'The evidence is conflicting: while one study shows improvement, another shows no difference. // … widersprüchlich: während … // Kanıtlar çelişkili: bir çalışma iyileşme gösterirken diğeri hiçbir fark göstermiyor.'),
    ],
  },
  6: {
    i: 'A town hall meeting on a local clinic (invented). // Bürgerversammlung zur Ambulanz (erfunden). // Yerel sağlık ocağı hakkında halk toplantısı.',
    r: 'dati-rijec',
    v: [
      v('dežurna služba', 'phrase', 'on-call service (out-of-hours) // der Bereitschaftsdienst // nöbetçi hizmet'),
    ],
    d: dl('Ambulanta u Rječici // Ambulanz in Rječica // Rječica sağlık ocağı', 'An invented village, its residents and a health-centre director. // Erfundenes Dorf. // Uydurma bir köy.', [
      ['Direktor doma zdravlja', 'Zbog kadrovskog deficita ambulanta u Rječici od iduće godine radit će samo tri dana sedmično.', 'Due to the staff shortage, the clinic in Rječica will open only three days a week from next year. // Wegen Personalmangel nur drei Tage pro Woche. // Personel açığı nedeniyle Rječica sağlık ocağı gelecek yıldan itibaren haftada sadece üç gün açık olacak.'],
      ['Mještanka', 'A šta s nama starijima koji nemamo auto? Do grada je trideset kilometara.', 'And what about us older people who don’t have a car? It’s thirty kilometres to town. // Und wir Älteren ohne Auto? // Peki arabası olmayan biz yaşlılar ne olacak? Şehre otuz kilometre.'],
      ['Direktor doma zdravlja', 'Razumijem vašu zabrinutost. Predviđeno je da medicinska sestra jednom sedmično obilazi nepokretne pacijente.', 'I understand your concern. It is planned for a nurse to visit immobile patients once a week. // Eine Pflegekraft soll Immobile wöchentlich besuchen. // Endişenizi anlıyorum. Hareket edemeyen hastaları haftada bir bir hemşirenin ziyaret etmesi öngörülüyor.'],
      ['Mještanin', 'Uz dužno poštovanje, to je premalo. Da li ste razmišljali o telemedicini ili o stanu za mladog ljekara?', 'With all due respect, that is too little. Have you considered telemedicine or a flat for a young doctor? // Telemedizin oder eine Wohnung für eine junge Ärztin? // Kusura bakmayın ama bu çok az. Teletıp ya da genç bir doktor için konut düşündünüz mü?'],
      ['Direktor doma zdravlja', 'To su konstruktivni prijedlozi. Ako općina obezbijedi stan, mogli bismo raspisati konkurs.', 'Those are constructive suggestions. If the municipality provides a flat, we could advertise a position. // Wenn die Gemeinde eine Wohnung stellt … // Yapıcı öneriler. Belediye konut sağlarsa ilan açabiliriz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What condition does the director set for hiring a doctor? // Welche Bedingung? // Hangi koşul?', ['that the municipality provides a flat // Gemeinde stellt Wohnung // belediyenin konut sağlaması', 'that residents pay more // höhere Beiträge // halkın daha fazla ödemesi', 'that the clinic closes // Schließung // ocağın kapanması'], 0),
      C('mc_comprehension', 'Mještanin: “Uz dužno poštovanje, to je premalo.” – Register and function? // Register und Funktion? // Üslup ve işlev?', ['polite but firm disagreement // höflich, aber bestimmt // kibar ama kararlı itiraz', 'rude insult // grobe Beleidigung // kaba hakaret', 'full agreement // volle Zustimmung // tam onay'], 0),
      R('roleplay', 'You are a resident at the town hall. Ask the director for specifics (when, how often, who pays), weigh his evidence and propose one alternative. // Du bist Bewohner/in. // Bir köylüsünüz.', [
        ['Direktor', 'Naši podaci pokazuju da ambulantu ionako posjećuje malo ljudi.', 'Our data show that few people visit the clinic anyway. // Unsere Daten zeigen … wenige Besucher. // Verilerimiz zaten ocağa az kişinin geldiğini gösteriyor.'],
        ['Ti', '…', true],
        ['Direktor', 'Podaci su iz prošle godine, kada je ljekar često bio odsutan.', 'The data are from last year, when the doctor was often absent. // Daten aus dem Vorjahr, als der Arzt oft fehlte. // Veriler geçen yıldan, doktorun sık sık bulunmadığı dönemden.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: solidarity in healthcare. // Kultur: Solidarität im Gesundheitswesen. // Kültür: sağlıkta dayanışma.',
    r: 'humanitarna-akcija',
    v: [
      n('princip solidarnosti', 'm', null, 'solidarity principle // das Solidaritätsprinzip // dayanışma ilkesi'),
    ],
    c: 'Public health insurance in Bosnia and Herzegovina is based on the solidarity principle: those who work pay contributions, which also cover children, pensioners and the unemployed who are registered. The system is decentralised: in the Federation of BiH there are cantonal health insurance institutes and a federal solidarity fund, Republika Srpska has one health insurance fund, and Brčko District has its own fund, which can make access to treatment across these boundaries complicated. Alongside the formal system, informal solidarity is very visible: fundraising campaigns (humanitarne akcije) on social media and in the diaspora regularly collect money for treatment abroad, especially for children. These campaigns show strong community solidarity, but they are also discussed as a sign of gaps in the public system. (Description simplified; institutional details for review.) // Die öffentliche Krankenversicherung in BiH beruht auf dem Solidaritätsprinzip: Erwerbstätige zahlen Beiträge, die auch Kinder, Rentner und registrierte Arbeitslose abdecken. Das System ist dezentral: in der FBiH kantonale Versicherungsanstalten und ein föderaler Solidaritätsfonds, in der RS ein Fonds, im Distrikt Brčko ein eigener Fonds – was den Zugang über diese Grenzen kompliziert machen kann. Daneben ist informelle Solidarität sehr sichtbar: Spendenaktionen in sozialen Medien und in der Diaspora sammeln regelmäßig Geld für Behandlungen im Ausland, besonders für Kinder – Zeichen starker Gemeinschaft, aber auch von Lücken im öffentlichen System. (Vereinfacht; zur Prüfung.) // BiH’de kamu sağlık sigortası dayanışma ilkesine dayanır: çalışanlar prim öder; bu primler çocukları, emeklileri ve kayıtlı işsizleri de kapsar. Sistem ademi merkezidir: Federasyon’da kanton sağlık sigortası kurumları ve federal bir dayanışma fonu, Sırp Cumhuriyeti’nde tek bir fon, Brčko Bölgesi’nde ayrı bir fon vardır; bu, bu sınırlar arasında tedaviye erişimi karmaşıklaştırabilir. Resmî sistemin yanında gayriresmî dayanışma da çok görünürdür: sosyal medyada ve diasporada yürütülen yardım kampanyaları özellikle çocukların yurt dışındaki tedavisi için düzenli olarak para toplar. Bu kampanyalar güçlü bir topluluk dayanışmasını gösterir ama kamu sistemindeki boşlukların bir işareti olarak da tartışılır. (Basitleştirilmiş; kontrol için.)',
    s: [
      s('Za liječenje djevojčice u inostranstvu humanitarna akcija skupila je novac za samo nekoliko dana.', 'For the girl’s treatment abroad, a fundraiser collected the money in just a few days. // Eine Spendenaktion sammelte das Geld in wenigen Tagen. // Kızın yurt dışındaki tedavisi için bir yardım kampanyası parayı sadece birkaç günde topladı.', 'humanitarna akcija'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What double meaning do fundraising campaigns have according to the text? // Welche Doppelbedeutung? // Kampanyaların ikili anlamı ne?', ['strong solidarity, but also a sign of gaps in the public system // Solidarität, aber auch Systemlücken // güçlü dayanışma ama aynı zamanda kamu sistemindeki boşlukların işareti', 'they are illegal // illegal // yasa dışı', 'they replace all taxes // ersetzen Steuern // tüm vergilerin yerini alır'], 0),
      C('specific_information', 'How is health insurance organised in the Federation of BiH? // Wie in der FBiH organisiert? // Federasyon’da nasıl örgütlü?', ['cantonal institutes plus a federal solidarity fund // kantonale Anstalten + Solidaritätsfonds // kanton kurumları ve federal dayanışma fonu', 'one private company // eine Privatfirma // tek bir özel şirket', 'no insurance at all // keine Versicherung // hiç sigorta yok'], 0),
      W('open_question', 'Should private fundraising for medical treatment be encouraged or seen as a warning sign? Weigh the evidence (80–110 words). // Spendenaktionen fördern oder Warnsignal? // Yardım kampanyaları teşvik mi edilmeli, uyarı işareti mi?', 80, 110, 'Humanitarne akcije pokazuju nešto lijepo: ljudi su spremni pomoći nepoznatima, često vrlo brzo i velikodušno. Za pojedinačnu porodicu takva pomoć može značiti život. Ipak, čini mi se da ih ne bi trebalo smatrati rješenjem. Ako se liječenje redovno finansira donacijama, to upućuje na to da javni sistem ne pokriva ono što bi trebao. Osim toga, pomoć dobijaju oni čija priča najviše dirne javnost, a ne nužno oni kojima je najpotrebnija. Zato bih rekla: solidarnost treba pozdraviti, ali i shvatiti kao upozorenje institucijama.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a policy recommendation (250–300 words). // Schreib eine Politikempfehlung. // Politika önerisi yazın.',
    r: 'ciljna-grupa',
    v: [
      n('preporuka', 'f', 'preporuke', 'recommendation // die Empfehlung // öneri', { id: 'preporuka-c1' }),
    ],
    s: [
      s('Ciljna grupa mjere su mladi ljekari u prve tri godine specijalizacije.', 'The target group of the measure is young doctors in the first three years of specialist training. // Zielgruppe sind junge Ärzte … // Tedbirin hedef grubu uzmanlığın ilk üç yılındaki genç doktorlar.', 'Ciljna grupa'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a policy recommendation (250–300 words) for an invented cantonal ministry on retaining young doctors. Sections: problem (no real statistics; invented figures marked), options considered (2–3) with evidence weighed, recommended option, measures (nominal list, parallel), expected effects (hedged), risks. // Politikempfehlung (250–300 Wörter). // Politika önerisi (250–300 kelime).', 250, 300,
        'Preporuka: zadržavanje mladih ljekara u Kantonu X\n(Izmišljen dokument za izmišljeno ministarstvo; bez stvarnih podataka.)\n\n1. Problem\nKanton X suočava se s odlaskom mladih ljekara, posebno nakon završene specijalizacije. Posljedica je kadrovski deficit u manjim mjestima i produžavanje lista čekanja.\n\n2. Razmotrene opcije\na) Obaveza rada u kantonu pet godina nakon specijalizacije. Ova mjera bi kratkoročno mogla zadržati dio kadra, ali iskustva iz regije upućuju na to da prisila narušava motivaciju i odgađa, a ne sprečava odlazak.\nb) Povećanje plata. Bolje plate su važan faktor, ali dostupni dokazi sugerišu da same po sebi nisu dovoljne ako se ne poprave uslovi rada.\nc) Paket mjera usmjerenih na uslove rada i napredovanja. Ova opcija je složenija, ali odgovara na više push faktora istovremeno.\n\n3. Preporučena opcija\nPreporučuje se opcija c), uz umjereno povećanje plata.\n\n4. Mjere\n– uvođenje transparentnih kriterija za dodjelu specijalizacija;\n– osiguravanje mentorstva za specijalizante;\n– smanjenje administrativnog opterećenja kroz digitalizaciju;\n– obezbjeđivanje stambene podrške u deficitarnim sredinama.\n\n5. Očekivani efekti\nOčekuje se da bi paket mogao smanjiti odlazak, iako je teško procijeniti u kojoj mjeri. Efekti bi vjerovatno bili vidljivi tek srednjoročno.\n\n6. Rizici\nGlavni rizik je nedovoljno finansiranje i nedosljedna primjena. Zbog toga se preporučuje godišnje praćenje rezultata i javni izvještaj.',
        ck3('fic', 'nom', 'nuance', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Debate a health reform. // Eine Gesundheitsreform debattieren. // Bir sağlık reformunu tartışın.',
    r: 'pod-pretpostavkom-da',
    v: [
      v('na čemu zasnivate tu tvrdnju', 'phrase', 'what do you base that claim on // worauf stützen Sie diese Behauptung // bu iddiayı neye dayandırıyorsunuz', { reg: 'formal' }),
    ],
    s: [
      s('Na čemu zasnivate tvrdnju da će reforma smanjiti liste čekanja?', 'What do you base the claim on that the reform will reduce waiting lists? // Worauf stützen Sie … // Reformun bekleme listelerini kısaltacağı iddiasını neye dayandırıyorsunuz?', 'Na čemu zasnivate'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Debate: argue AGAINST compulsory years of service for doctors after specialist training. Ask your opponent for evidence and weigh it. // Debatte: gegen Pflichtdienst. // Münazara: zorunlu hizmete karşı.', [
        ['Protivnica', 'Država plaća specijalizaciju, pa je normalno da ljekar vrati dug radom ovdje.', 'The state pays for specialist training, so it’s normal for the doctor to repay the debt by working here. // Der Staat zahlt … Schuld zurückzahlen. // Uzmanlığı devlet ödüyor, doktorun borcunu burada çalışarak ödemesi normal.'],
        ['Ti', '…', true],
        ['Protivnica', 'U nekim zemljama to funkcioniše.', 'In some countries that works. // In einigen Ländern funktioniert das. // Bazı ülkelerde bu işe yarıyor.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Opponent: “Svi ljekari odlaze samo zbog novca.” Best evidence-based reply: // Beste evidenzbasierte Antwort? // En iyi kanıta dayalı cevap?', ['Na čemu zasnivate tu tvrdnju? Ljekari u istraživanjima navode i uslove rada i napredovanje, ne samo platu.', 'To je laž.', 'Možda, ne znam.'], 0),
    ],
  },
  10: {
    i: 'Review: health policy – nominal style, weighing evidence. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Cilj mjere je jačanje primarne zdravstvene zaštite i smanjenje lista čekanja.', 'The aim of the measure is to strengthen primary care and reduce waiting lists. // Ziel ist die Stärkung … // Tedbirin amacı birinci basamağı güçlendirmek ve bekleme listelerini kısaltmak.', 'jačanje primarne zdravstvene zaštite'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Nedostatak stručnog osoblja zove se ___.', ['kadrovski deficit', 'dopunsko osiguranje', 'javno zdravstvo'], 0),
      I('sentence_transformation', 'Nominal heading: “Treba uvesti stipendije za specijalizante.” // Nominale Überschrift. // İsimsel başlık.', 'Uvođenje stipendija za specijalizante|Uvođenje stipendija za specijalizante.', { i: I3.nom }),
      C('correct_sentence_selection', 'Which conclusion is proportional? // Welche Schlussfolgerung ist verhältnismäßig? // Hangi sonuç orantılı?', ['Na osnovu raspoloživih dokaza, čini se da mjera ima ograničen efekat.', 'Jedan pacijent je rekao da je loše, dakle sistem je propao.', 'Studija dokazuje sve zauvijek.'], 0),
      Z('fill_blank', 'Dokazi su ___, pa je potrebno dodatno istraživanje.', ['oprečni :: oprečni,čvrsti,jasni'], 'The evidence is conflicting, so further research is needed. // … widersprüchlich … // Kanıtlar çelişkili …'),
      C('reverse_translation', '“primary health care”', ['primarna zdravstvena zaštita', 'javno zdravstvo', 'porodična medicina'], 0),
    ],
  },
};
