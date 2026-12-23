// C1 c40 Ponavljanje C1 – Review of C1: style and register, complex syntax, idioms and nuance; integrated skills. All texts and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Review: style and register – functional styles, nominal vs. verbal style, stylistic synonyms. // Wiederholung: Stil und Register. // Tekrar: üslup ve düzey.',
    r: 'pogoditi-ton',
    v: [
      n('stilska kompetencija', 'f', null, 'stylistic competence // die stilistische Kompetenz // üslup yetkinliği'),
    ],
    s: [
      s('Na nivou C1 nije dovoljno biti tačan – treba i pogoditi ton.', 'At C1 it is not enough to be correct – you also have to strike the right tone. // Auf C1 muss man auch den richtigen Ton treffen. // C1 düzeyinde doğru olmak yetmez – doğru tonu da tutturmak gerekir.', 'pogoditi ton'),
      s('Obavještavamo vas da je sastanak odgođen. – Sastanak je pomjeren, javim ti novi termin.', 'We inform you that the meeting has been postponed. – The meeting’s been moved, I’ll let you know the new time. // Formell vs. informell. // Resmî ve gayriresmî.', 'Sastanak je pomjeren'),
    ],
    g: gn('bs-g-register-styles', 'C1 review of register: choose the functional style first (naučni, administrativni, publicistički, književnoumjetnički, razgovorni), then align vocabulary (stylistic synonyms: preminuti/umrijeti, sredstva/pare), syntax (nominal chains vs. verbs; impersonal vs. personal), person (mi institucije, vi poštovanja, ti) and tone (hedged, neutral, expressive). Typical C1 errors: mixing registers within one text, overusing nominal style where verbal style is clearer, colloquial particles (ma, bre, ono) in formal writing, and Turkisms or slang without stylistic intent. // C1-Wiederholung Register: erst Funktionalstil wählen, dann Lexik, Syntax, Person und Ton angleichen; typische Fehler: Registermischung, Nominalstil-Übermaß, Umgangssprachliches im Formellen. // C1 üslup tekrarı: önce işlevsel üslubu seçin, sonra söz varlığı, sözdizimi, kişi ve tonu uyumlayın; tipik hatalar: üslup karışımı, aşırı isim üslubu, resmî yazıda gündelik öğeler.',
      [['Molimo vas da dokumentaciju dostavite do petka. – Pošalji mi papire do petka, molim te.', 'Please submit the documents by Friday. – Send me the papers by Friday, please. // Bitte reichen Sie … – Schick mir … // Belgeleri cumaya kadar iletmenizi rica ederiz. – Kâğıtları cumaya kadar gönder lütfen.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['Na osnovu člana 7. …', 'administrativni'], ['Čini se da rezultati …', 'naučni'], ['Grad bez vode – ko je kriv?', 'publicistički'], ['Ma pusti to, bolan.', 'razgovorni']], { i: I3.reg3 }),
      I('sentence_transformation', 'Formal: “Pošalji mi papire do petka.” // Formell. // Resmî.', 'Molimo vas da dokumentaciju dostavite do petka.|Molim vas da mi dokumente pošaljete do petka.|Molimo da dokumentaciju dostavite do petka.'),
      I('sentence_transformation', 'Verbal, clearer: “Izvršeno je obavljanje provjere dokumentacije.” // Verbal, klarer. // Fiilli, daha açık.', 'Dokumentacija je provjerena.|Provjerili smo dokumentaciju.', { i: I3.verb }),
      C('scenario_decision', 'You write to a university dean. Which closing fits? // Schluss an einen Dekan? // Dekana yazıyorsunuz – hangi kapanış?', ['S poštovanjem,', 'Pozz,', 'Ćao, vidimo se!'], 0),
    ],
  },
  2: {
    i: 'Review: complex syntax – relative structures, futur II, past conditional, concessive and causal clauses. // Wiederholung: komplexe Syntax. // Tekrar: karmaşık sözdizimi.',
    r: 'ma-koliko-c1',
    v: [
    ],
    s: [
      s('Ma koliko rezultati bili zanimljivi, uzorak je premali za čvrste zaključke.', 'However interesting the results may be, the sample is too small for firm conclusions. // So interessant die Ergebnisse auch sind … // Sonuçlar ne kadar ilginç olsa da örneklem kesin sonuçlar için çok küçük.', 'Ma koliko'),
      s('Da smo znali ono o čemu nam je govorila, postupili bismo drugačije.', 'Had we known what she was telling us about, we would have acted differently. // Hätten wir gewusst, wovon sie sprach … // Bize anlattığı şeyi bilseydik farklı davranırdık.', 'o čemu'),
    ],
    g: gn('bs-g-complex-subordination', 'C1 review of complex syntax: relative clauses with declined koji, čiji and prepositional relatives (o čemu, na koji način; ono što); concessive clauses (iako, mada, premda; ma koliko, ma kako + present or conditional; uprkos tome što); causal and consequential clauses (budući da, s obzirom na to da; tako da, zbog čega); futur II in temporal and conditional clauses (kad budemo završili, ako bude potrebno); unreal past conditions (da smo znali … postupili bismo); infinitive vs. da + present (Moram ići / Moram da idem – both accepted; the infinitive is more common in Bosnian standard usage). Aim for clarity: no more than two subordinate levels per sentence in most genres. // Komplexe Syntax: Relativsätze (čiji, o čemu), Konzessivsätze (ma koliko, uprkos tome što), Kausalsätze, Futur II, irreale Vergangenheitsbedingung; Infinitiv vs. da + Präsens; max. zwei Unterordnungsebenen. // Karmaşık sözdizimi: ilgi cümleleri (čiji, o čemu), ödünleme (ma koliko, uprkos tome što), neden, futur II, gerçek dışı geçmiş koşul; mastar ile da + şimdiki zaman; en fazla iki yan cümle düzeyi.',
      [['Uprkos tome što je projekat kasnio, svi rokovi koji su bili ključni ispoštovani su.', 'Despite the project being late, all deadlines that were crucial were met. // Obwohl das Projekt verspätet war … // Proje gecikmiş olsa da kilit olan tüm süreler tutuldu.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Kad ___ završili analizu, objavit ćemo rezultate ___ su nas iznenadili.', ['budemo :: budemo,ćemo,smo', 'koji :: koji,što,čiji'], 'When we have finished the analysis, we will publish the results that surprised us. // Wenn wir … fertig sind … // Analizi bitirdiğimizde bizi şaşırtan sonuçları yayımlayacağız.'),
      I('sentence_transformation', 'Concessive with “ma koliko”: “Rezultati su zanimljivi, ali uzorak je mali.” // Mit „ma koliko“. // “ma koliko” ile.', 'Ma koliko rezultati bili zanimljivi, uzorak je mali.|Ma koliko su rezultati zanimljivi, uzorak je mali.'),
      C('correct_sentence_selection', 'Which sentence is correct and clear? // Welcher Satz ist korrekt und klar? // Hangisi doğru ve açık?', ['Autorica čija je knjiga nagrađena govorila je o temi o kojoj se rijetko piše.', 'Autorica koja je knjiga nagrađena govorila je o temi što se o njoj rijetko piše.', 'Autorica čiji knjiga nagrađen govorila je o temi koji se rijetko piše.'], 0),
      Z('verb_conjugation', 'Da ___ (vi, pitati) ranije, rekli bismo vam.', ['ste pitali :: ste pitali,biste pitali,ćete pitati'], 'If you had asked earlier, we would have told you. // Hätten Sie früher gefragt … // Daha önce sorsaydınız size söylerdik.'),
    ],
  },
  3: {
    i: 'Review: idioms and nuance – idioms, irony, hedging, diplomatic formulas. // Wiederholung: Redewendungen und Nuancen. // Tekrar: deyimler ve nüanslar.',
    v: [
      v('između redova', 'phrase', 'between the lines // zwischen den Zeilen // satır aralarında', { id: 'izmedju-redova-c1' }),
    ],
    s: [
      s('U saopćenju piše „konstruktivan razgovor“, ali između redova čita se da dogovora nema.', 'The statement says “constructive talks”, but between the lines one reads that there is no agreement. // Zwischen den Zeilen … // Açıklamada “yapıcı görüşme” yazıyor ama satır aralarında anlaşma olmadığı okunuyor.', 'između redova'),
    ],
    g: gn('bs-g-stylistic-devices', 'C1 review of nuance: (1) idioms – register and fixed parts (prodavati maglu, praviti se Englez, bacati pijesak u oči); (2) irony – markers tobože, kao bajagi, kako da ne, exaggerated officialese; (3) hedging – scale from gotovo sigurno to teško da; (4) diplomatic formulas – konstruktivan, otvoren i iskren razgovor, izraziti zabrinutost; (5) stylistic devices – metaphor, metonymy, hyperbole, litotes (nije loše = good), euphemism (preminuti, osobe s invaliditetom). Interpreting nuance means asking what is meant but not said, and who would say it in which situation. // Nuancen-Wiederholung: Redewendungen, Ironie, Hedging, diplomatische Formeln, Stilmittel (Litotes: nije loše = gut; Euphemismus); fragen, was gemeint, aber nicht gesagt ist. // Nüans tekrarı: deyimler, ironi, kaçınma, diplomatik kalıplar, üslup araçları (litotes: nije loše = iyi; örtmece); söylenmeyen ama kastedileni sorun.',
      [['Nije loše za prvi pokušaj. (= prilično dobro)', 'Not bad for a first try. (= quite good) // Nicht schlecht (= ziemlich gut). // İlk deneme için fena değil. (= oldukça iyi)']]),
    xa: 'o0',
    x: [
      C('mc_comprehension', '„Nije loše za prvi pokušaj.“ – What does the speaker mean? // Was meint der Sprecher? // Konuşan ne demek istiyor?', ['it is quite good (litotes) // ziemlich gut (Litotes) // oldukça iyi (litotes)', 'it is terrible // schrecklich // berbat', 'he hasn’t seen it // nicht gesehen // görmemiş'], 0, { i: I3.imp }),
      M('word_matching', [['prodavati maglu', 'davati prazna obećanja'], ['izraziti duboku zabrinutost', 'oštro kritikovati'], ['teško da će', 'malo je vjerovatno'], ['kako da ne', 'ironično: sigurno ne']], { i: 'Match expression and meaning. // Ausdruck ↔ Bedeutung. // İfade ↔ anlam.' }),
      K('word_categorization', [['hedging', ['čini se da', 'upućuje na', 'vjerovatno']], ['irony // Ironie // ironi', ['tobože', 'kao bajagi', 'kako da ne']], ['diplomacy // Diplomatie // diplomasi', ['konstruktivan razgovor', 'pozvati na suzdržanost']]]),
      C('vocabulary_in_context', 'Umjesto „umro je“ u čitulji pišemo „___“ – to je eufemizam.', ['preminuo je', 'otegnuo je papke', 'nestao je'], 0),
    ],
  },
  4: {
    i: 'Read a demanding essay (invented): Does a language belong to its speakers? // Ein anspruchsvoller Essay (erfunden). // Zorlu bir deneme (uydurma).',
    r: 'jezicka-politika',
    v: [
      n('govorna zajednica', 'f', 'govorne zajednice', 'speech community // die Sprachgemeinschaft // dil topluluğu'),
    ],
    rd: rd2('Kome pripada jezik?', 'essay',
      '(Ovo je izmišljen esej izmišljene autorice.)\n\nPitanje „kome pripada jezik“ zvuči jednostavno samo dok ga ne pokušamo ozbiljno postaviti. Da li jezik pripada državi koja ga propisuje, institucijama koje ga normiraju, piscima koji ga oblikuju ili ljudima koji ga svakodnevno govore? Svaki od tih odgovora sadrži dio istine, ali nijedan, uzet sam za sebe, nije dovoljan.\n\nNorma je, nesumnjivo, potrebna. Bez dogovora o pravopisu, terminologiji i gramatici teško bi bilo pisati zakone, udžbenike ili naučne radove razumljive svima. Međutim, norma nastaje iz upotrebe, a ne obrnuto. Riječi koje danas smatramo standardnim nekada su bile novotarije, dijalektizmi ili posuđenice, a neke koje su se smatrale „ispravnima“ danas zvuče arhaično. Jezik se, drugim riječima, mijenja brže nego što ga priručnici mogu opisati.\n\nU društvima u kojima je jezik povezan s pitanjima identiteta, kao što je to slučaj u Bosni i Hercegovini i regiji, rasprave o jeziku lako postaju rasprave o pripadnosti. Tada se zaboravlja da govornici svakodnevno pokazuju veliku fleksibilnost: razumiju se bez prevodioca, prilagođavaju izgovor i leksiku sagovorniku, a pri tome ne gube osjećaj za vlastiti jezički izraz. Upravo ta praksa možda je najbolji dokaz da jezik ne može biti posjed jedne institucije.\n\nAko jezik ikome pripada, onda pripada govornoj zajednici u cjelini – onima koji ga čuvaju i onima koji ga mijenjaju, onima koji pišu pravopise i onima koji ih krše u šali. Jezička politika koja to razumije ne bi trebala samo propisivati, nego i slušati.',
      [['nesumnjivo', 'undoubtedly // zweifellos // kuşkusuz'], ['normirati', 'to standardise // normieren // standartlaştırmak'], ['novotarija', 'novelty|innovation (often pejorative) // die Neuerung // yenilik (küçümseyici)'], ['posjed', 'possession // der Besitz // mülk'], ['kršiti', 'to break (rules) // brechen // çiğnemek']],
      [
        qi('Koja je glavna teza eseja?', ['jezik pripada govornoj zajednici u cjelini, a norma treba slušati upotrebu', 'jezik pripada samo državi', 'norma je potpuno nepotrebna'], 0),
        qs('Šta autorica kaže o odnosu norme i upotrebe?', ['norma nastaje iz upotrebe, a ne obrnuto', 'upotreba nastaje iz norme', 'nemaju nikakve veze'], 0),
        qm('Šta je, prema autorici, dokaz da jezik ne može biti posjed jedne institucije?', ['svakodnevna fleksibilnost govornika koji se razumiju i prilagođavaju', 'broj rječnika', 'zakoni o jeziku'], 0),
        qt('Autorica tvrdi da je norma nepotrebna.', 1),
        qv('„Novotarija“ ovdje znači …', ['nova riječ ili pojava, nekada smatrana neprihvatljivom', 'stara tradicija', 'pravopisno pravilo'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'pitanje i više mogućih odgovora'], ['2. pasus', 'potreba za normom i njene granice'], ['3. pasus', 'jezik i identitet; fleksibilnost govornika'], ['4. pasus', 'zaključak: jezik i zajednica']], { i: I3.head }),
      C('long_reading', 'How does the author treat the sensitive topic of language and identity? // Wie behandelt sie das sensible Thema? // Hassas konuyu nasıl ele alıyor?', ['neutrally, without naming or ranking communities, focusing on speakers’ practice // neutral, ohne Gruppen zu werten // toplulukları adlandırmadan ya da sıralamadan, konuşanların pratiğine odaklanarak tarafsızca', 'by taking one side // parteiisch // taraf tutarak', 'by ignoring it // gar nicht // görmezden gelerek'], 0),
    ],
  },
  5: {
    i: 'Listen to an invented academic lecture on register in contact situations. // Hör eine erfundene Vorlesung. // Uydurma bir akademik ders dinleyin.',
    v: [
      n('akomodacija', 'f', null, 'accommodation (adapting speech to the listener) // die Akkommodation // uyum sağlama (konuşmada)'),
    ],
    s: [
      s('Akomodacija znači da govor prilagođavamo sagovorniku, često nesvjesno.', 'Accommodation means adapting our speech to the interlocutor, often unconsciously. // Akkommodation heißt … // Uyum sağlama, konuşmamızı çoğu zaman bilinçsizce muhatabımıza uyarlamamız demektir.', 'Akomodacija'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', I3.lect.split(' // ')[0] + ': What are the two directions of accommodation? // ' + I3.lect.split(' // ')[1] + ': Welche zwei Richtungen? // ' + I3.lect.split(' // ')[2] + ': Uyumun iki yönü ne?', ['convergence (becoming similar) and divergence (stressing difference) // Konvergenz und Divergenz // yakınlaşma ve uzaklaşma', 'reading and writing // Lesen und Schreiben // okuma ve yazma', 'past and future // Vergangenheit und Zukunft // geçmiş ve gelecek'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. – Kad razgovaramo, rijetko govorimo uvijek isto. Teorija akomodacije opisuje kako govor prilagođavamo sagovorniku. Postoje dva osnovna smjera. Konvergencija znači da postajemo sličniji sagovorniku – usporavamo, biramo njegove riječi, ponekad čak i naglasak – najčešće kad želimo pokazati bliskost ili da nas bolje razumije. Divergencija je suprotno: naglašavamo razliku, recimo kada želimo pokazati pripadnost vlastitoj grupi ili distancu. Važno je reći da nijedan smjer nije sam po sebi dobar ili loš. Ono što je na C1 nivou ključno jeste da te izbore pravite svjesno.' }),
      M('listen_match', [['konvergencija', 'postati sličniji sagovorniku'], ['divergencija', 'naglasiti razliku'], ['motiv konvergencije', 'bliskost, razumijevanje'], ['ključno na C1', 'svjesni izbori']], { i: LISTEN, a: 'Konvergencija: postajemo sličniji sagovorniku. Divergencija: naglašavamo razliku. Konvergenciju biramo zbog bliskosti. Na C1 je ključno birati svjesno.' }),
      C('speaker_intention', 'Why does the lecturer say “nijedan smjer nije sam po sebi dobar ili loš”? // Warum? // Neden?', ['to avoid a normative judgement and stress conscious choice // keine Wertung, bewusste Wahl // kuralcı yargıdan kaçınıp bilinçli seçimi vurgulamak için', 'to end the lecture // beenden // dersi bitirmek için', 'to criticise students // Kritik // öğrencileri eleştirmek için'], 0, { a: 'Nijedan smjer nije sam po sebi dobar ili loš.' }),
      I('dictation', I3.listen, 'Ono što je na C1 nivou ključno jeste da te izbore pravite svjesno.', { a: 'Ono što je na C1 nivou ključno jeste da te izbore pravite svjesno.' }),
    ],
  },
  6: {
    i: 'A high-stakes negotiation (invented): a publisher and an author negotiate a contract. // Eine schwierige Verhandlung (erfunden). // Zorlu bir pazarlık (uydurma).',
    v: [
      v('krajnja ponuda', 'phrase', 'final offer // das letzte Angebot // son teklif'),
      v('naći zajednički jezik', 'phrase', 'to find common ground // eine gemeinsame Sprache finden // ortak bir dil bulmak'),
    ],
    d: dl('Ugovor // Vertrag // Sözleşme', 'An invented publisher and an author negotiate rights for a translated novel. // Verleger und Autorin verhandeln. // Yayıncı ile yazar pazarlık ediyor.', [
      ['Izdavač', 'Spremni smo objaviti roman, ali honorar koji tražite je, nažalost, iznad naših mogućnosti.', 'We are ready to publish the novel, but the fee you are asking for is, unfortunately, beyond our means. // … über unseren Möglichkeiten. // Romanı yayımlamaya hazırız ama istediğiniz ücret maalesef imkânlarımızın üstünde.'],
      ['Autorica', 'Razumijem. Međutim, roman je već preveden na tri jezika, što govori o interesu. Šta biste mogli ponuditi?', 'I understand. However, the novel has already been translated into three languages, which indicates interest. What could you offer? // Bereits in drei Sprachen … Was können Sie bieten? // Anlıyorum. Ancak roman şimdiden üç dile çevrildi, bu ilgiyi gösteriyor. Ne önerebilirsiniz?'],
      ['Izdavač', 'Nešto niži honorar, ali veći procenat od prodaje i promociju na dva sajma knjiga.', 'A somewhat lower fee, but a higher percentage of sales and promotion at two book fairs. // Niedrigeres Honorar, mehr Prozente, Messen. // Biraz daha düşük ücret ama satıştan daha yüksek pay ve iki kitap fuarında tanıtım.'],
      ['Autorica', 'To zvuči kao osnova za razgovor. Pod uslovom da prava za film ostanu kod mene, mogla bih prihvatiti niži honorar.', 'That sounds like a basis for discussion. Provided the film rights stay with me, I could accept a lower fee. // Unter der Bedingung, dass die Filmrechte bei mir bleiben … // Bu bir görüşme zemini gibi. Film hakları bende kalması şartıyla daha düşük ücreti kabul edebilirim.'],
      ['Izdavač', 'Vidim da možemo naći zajednički jezik. Poslat ćemo vam nacrt ugovora do petka.', 'I see we can find common ground. We will send you a draft contract by Friday. // Wir finden eine gemeinsame Sprache … // Ortak bir dil bulabileceğimizi görüyorum. Cumaya kadar size sözleşme taslağı göndereceğiz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does the author trade for accepting a lower fee? // Was tauscht die Autorin? // Yazar düşük ücreti neyle takas ediyor?', ['keeping the film rights // Filmrechte behalten // film haklarını elinde tutmak', 'a new car // ein Auto // yeni bir araba', 'no promotion // keine Werbung // tanıtımsız'], 0),
      C('speaker_intention', 'Why does the author mention three translations? // Warum drei Übersetzungen? // Neden üç çeviriden söz ediyor?', ['to strengthen her negotiating position with evidence of interest // Verhandlungsposition stärken // ilgi kanıtıyla pazarlık konumunu güçlendirmek için', 'to brag // angeben // böbürlenmek için', 'to change the topic // ablenken // konuyu değiştirmek için'], 0),
      R('roleplay', 'Negotiate the price of a translation job with an invented client who offers too little. Acknowledge, argue with evidence, propose a conditional compromise, and close politely. // Verhandle einen Übersetzungsauftrag. // Bir çeviri işinin ücretini pazarlık edin.', [
        ['Klijent', 'Možemo platiti samo pola onoga što ste naveli. Budžet je takav.', 'We can only pay half of what you quoted. That’s the budget. // Nur die Hälfte. // Belirttiğinizin sadece yarısını ödeyebiliriz. Bütçe böyle.'],
        ['Ti', '…', true],
        ['Klijent', 'A ako produžimo rok za dvije sedmice?', 'And if we extend the deadline by two weeks? // Und mit zwei Wochen mehr Zeit? // Peki süreyi iki hafta uzatırsak?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Write an academic essay (350–450 words). // Schreib einen akademischen Essay. // Akademik bir deneme yazın.',
    v: [
      v('zaključno se može reći', 'phrase', 'in conclusion it can be said // abschließend lässt sich sagen // sonuç olarak denebilir ki', { reg: 'formal' }),
    ],
    s: [
      s('Zaključno se može reći da višejezičnost nije problem, nego resurs koji treba njegovati.', 'In conclusion it can be said that multilingualism is not a problem but a resource to be nurtured. // Abschließend … // Sonuç olarak çok dillilik bir sorun değil, beslenmesi gereken bir kaynaktır denebilir.', 'Zaključno se može reći'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an academic essay (350–450 words) on one of these questions: (a) “Da li tehnologija čini jezik siromašnijim?” (b) “Treba li norma pratiti upotrebu ili je usmjeravati?” (c) “Može li se kultura razumjeti bez jezika?” Include: introduction with thesis and structure, at least two arguments and one counter-argument, hedging, cohesion devices, one nominal and one verbal paraphrase, and a conclusion with limits. No invented facts presented as real. // Akademischer Essay (350–450 Wörter). // Akademik deneme (350–450 kelime).', 350, 450,
        'Treba li norma pratiti upotrebu ili je usmjeravati?\n\nRasprave o jezičkoj normi često se svode na dvije suprotstavljene pozicije. Prema prvoj, norma treba usmjeravati upotrebu i čuvati jezik od „kvarenja“. Prema drugoj, ona treba samo opisivati ono što govornici već rade. U ovom eseju zastupat ću tezu da norma mora prvenstveno pratiti upotrebu, ali da joj ne treba oduzeti ni određenu usmjeravajuću ulogu. U nastavku ću najprije razmotriti argumente za usmjeravanje, zatim argumente za praćenje, a na kraju ponuditi sintezu.\n\nZagovornici usmjeravanja s pravom ističu da standardni jezik ima javne funkcije. Zakoni, udžbenici i naučni radovi moraju biti razumljivi i dosljedni, a to nije moguće bez dogovorenih pravila. Osim toga, norma može pomoći u stvaranju terminologije za nove oblasti, umjesto da se svaki novi pojam preuzima neprilagođen iz drugih jezika.\n\nS druge strane, historija pokazuje da norma koja zanemaruje upotrebu brzo gubi autoritet. Ako priručnik propisuje oblike koje gotovo niko ne koristi, govornici ga jednostavno ignorišu. Štaviše, pretjerano strogo propisivanje može stvoriti osjećaj nesigurnosti kod govornika, koji počinju vjerovati da „ne znaju svoj jezik“. Drugim riječima, norma koja se udaljava od govornika riskira da postane nevažna.\n\nMoglo bi se prigovoriti da praćenje upotrebe vodi u haos, jer se tada sve može smatrati ispravnim. Taj prigovor, međutim, zanemaruje razliku između opisa i prihvatanja. Opisivati upotrebu ne znači automatski je preporučiti za svaki stil; znači poznavati je i na osnovu toga donositi promišljene preporuke.\n\nČini se, dakle, da je najuvjerljiviji model u kojem norma polazi od istraživanja stvarne upotrebe, a zatim, uz jasno obrazloženje, preporučuje rješenja za formalne stilove. Takva norma ne bi bila ni puki zapisničar ni strogi sudija, nego savjetnik. Zaključno se može reći da pitanje nije „pratiti ili usmjeravati“, nego kako usmjeravati na osnovu praćenja. Pri tome treba priznati da ovaj esej ne ulazi u konkretne primjere iz pojedinačnih priručnika, što bi bila tema za dalje istraživanje.',
        ck3('counter', 'coh', 'nuance', 'nom', 'len'), { rubric: ['task', 'structure', 'coherence', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'A debate (C1 final): “Treba li učenje drugog stranog jezika biti obavezno do kraja srednje škole?” // Debatte. // Münazara.',
    v: [
      v('dozvolite mi da dodam', 'phrase', 'allow me to add // erlauben Sie mir zu ergänzen // eklememe izin verin', { reg: 'formal' }),
    ],
    s: [
      s('Dozvolite mi da dodam još jedan argument koji do sada nije spomenut.', 'Allow me to add one more argument that has not been mentioned so far. // Erlauben Sie mir zu ergänzen … // Şimdiye kadar söylenmemiş bir argüman daha eklememe izin verin.', 'Dozvolite mi da dodam'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Debate: argue FOR the motion. Opening statement, rebuttal with evidence-based reasoning, and a closing statement with a synthesis. // Debatte: dafür argumentieren. // Önerge lehine savunun.', [
        ['Moderatorica', 'Imate dvije minute za uvodno izlaganje.', 'You have two minutes for your opening statement. // Zwei Minuten Eröffnung. // Açılış için iki dakikanız var.'],
        ['Ti', '…', true],
        ['Protivnik', 'Učenici su već preopterećeni. Bolje je jedan strani jezik dobro nego dva loše.', 'Pupils are already overloaded. Better one foreign language well than two badly. // Lieber eine Sprache gut … // Öğrenciler zaten aşırı yüklü. İki dili kötü öğrenmektense birini iyi öğrenmek daha iyi.'],
        ['Ti', '…', true],
        ['Moderatorica', 'Molim završnu riječ.', 'Your closing remarks, please. // Schlusswort bitte. // Kapanış sözünüz lütfen.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Best way to rebut “jedan jezik dobro nego dva loše”: // Beste Erwiderung? // En iyi karşılık?', ['To je lažna dilema: problem nije broj jezika, nego kvalitet nastave i broj časova.', 'To je glupo.', 'Možda ste u pravu, ne znam.'], 0),
    ],
  },
  9: {
    i: 'Culture: Bosnian at C1 – what next? // Kultur: Bosnisch auf C1 – wie weiter? // Kültür: C1’de Boşnakça – sırada ne var?',
    v: [
      n('jezički osjećaj', 'm', null, 'feel for the language // das Sprachgefühl // dil duygusu'),
    ],
    c: 'Reaching C1 means you can use Bosnian flexibly for social, academic and professional purposes, understand implicit meaning, and choose register deliberately. From here, progress is less about new grammar and more about breadth and depth: reading widely across genres (literature, essays, journalism, specialist texts), listening to varied speakers and regional accents, and writing regularly for real readers. Many advanced learners also explore the shared and distinct features of Bosnian, Croatian, Montenegrin and Serbian, which are mutually intelligible; doing so with curiosity and respect for how speakers name and experience their language is part of linguistic and cultural competence. Above all, a C1 speaker develops jezički osjećaj – a feel for what sounds natural, appropriate and expressive in a given situation. (General guidance; no claims to check except mutual intelligibility.) // C1 heißt: Bosnisch flexibel nutzen, Implizites verstehen, Register bewusst wählen. Fortschritt bedeutet nun Breite und Tiefe: viel lesen, verschiedene Sprecher und Akzente hören, regelmäßig für echte Leser schreiben. Viele Fortgeschrittene erkunden auch Gemeinsamkeiten und Unterschiede von Bosnisch, Kroatisch, Montenegrinisch und Serbisch, die gegenseitig verständlich sind – mit Neugier und Respekt dafür, wie Sprecher ihre Sprache benennen. Vor allem entwickelt man Sprachgefühl. // C1, Boşnakçayı esnek kullanmak, örtük anlamı kavramak ve üslubu bilinçli seçmek demektir. Bundan sonra ilerleme yeni dilbilgisinden çok genişlik ve derinlikle ilgilidir: farklı türlerde bol okumak, değişik konuşucuları ve bölgesel aksanları dinlemek, gerçek okurlar için düzenli yazmak. Birçok ileri düzey öğrenci karşılıklı anlaşılabilir olan Boşnakça, Hırvatça, Karadağca ve Sırpçanın ortak ve ayrı özelliklerini de keşfeder; bunu merakla ve konuşanların dillerini nasıl adlandırdığına saygıyla yapmak dilsel ve kültürel yetkinliğin parçasıdır. Her şeyden önce C1 konuşucusu dil duygusu geliştirir.',
    s: [
      s('Jezički osjećaj ne stiče se iz udžbenika, nego iz hiljada sati slušanja i čitanja.', 'A feel for the language is not acquired from textbooks but from thousands of hours of listening and reading. // Sprachgefühl erwirbt man nicht aus Lehrbüchern … // Dil duygusu ders kitabından değil, binlerce saatlik dinleme ve okumadan edinilir.', 'Jezički osjećaj'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'According to the text, what matters most after C1? // Was zählt nach C1 am meisten? // C1’den sonra en önemli olan ne?', ['breadth and depth of input and output, developing a feel for the language // Breite, Tiefe, Sprachgefühl // girdi ve çıktının genişliği ve derinliği, dil duygusu', 'memorising more grammar tables // mehr Tabellen // daha çok tablo ezberlemek', 'stopping practice // aufhören // pratiği bırakmak'], 0),
      W('open_question', 'Reflect on your C1 journey (100–130 words): what was hardest, which register you feel most at home in, and one concrete goal for the next year. // Reflexion über C1. // C1 yolculuğunuz üzerine düşünün.', 100, 130, 'Najteže mi je na C1 nivou bilo razumjeti ono što nije izrečeno: ironiju, diplomatske formule i aluzije. Dugo sam rečenicu „imali smo otvoren i iskren razgovor“ shvatala doslovno. Najsigurnije se osjećam u publicističkom stilu, jer redovno čitam portale i kolumne, dok mi je administrativni stil još uvijek naporan – previše genitiva! Iznenadilo me je koliko mi je pomoglo pisanje istog sadržaja u više stilova. Moj cilj za narednu godinu je da napišem jedan stručni članak i dam ga na čitanje izvornom govorniku, a usput da pročitam bar četiri romana bosanskohercegovačkih autora.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  10: {
    i: 'Final review C1: mixed tasks. // Abschlusswiederholung C1. // C1 genel tekrar.',
    r: '*', xm: 8,
    s: [
      s('Ma koliko se trudili, jezik nikad nećemo naučiti do kraja – i to je dobra vijest.', 'However hard we try, we will never learn a language completely – and that is good news. // So sehr wir uns bemühen … // Ne kadar uğraşsak da bir dili asla sonuna kadar öğrenemeyiz – ve bu iyi bir haber.', 'Ma koliko se trudili'),
    ],
    xa: 'o0 d0',
    x: [
      C('mc_comprehension', '„Kako da ne, sigurno će sve biti gotovo do sutra.“ – Meaning? // Bedeutung? // Anlamı?', ['the speaker doubts it (irony) // Zweifel (Ironie) // konuşan şüpheli (ironi)', 'the speaker is sure // sicher // konuşan emin', 'the speaker is asking // fragt // konuşan soruyor'], 0, { i: I3.imp }),
      I('sentence_transformation', 'Hedge: “Ova mjera će riješiti problem.” // Abschwächen. // Yumuşatın.', 'Ova mjera bi mogla doprinijeti rješavanju problema.|Ova mjera vjerovatno će ublažiti problem.|Moguće je da će ova mjera pomoći u rješavanju problema.'),
      Z('fill_blank', 'Kad ___ dobili odgovor, javit ćemo vam se.', ['budemo :: budemo,ćemo,smo'], 'When we have received an answer, we will get back to you. // Wenn wir eine Antwort haben … // Cevap aldığımızda size döneceğiz.'),
      C('correct_sentence_selection', 'Which is appropriate for an official statement? // Was passt in eine offizielle Erklärung? // Resmî açıklamaya hangisi uyar?', ['Izražavamo zabrinutost zbog odgađanja i pozivamo na nastavak dijaloga.', 'Ljuti smo, ovo je bez veze.', 'Ma pusti, proći će.'], 0),
      M('word_matching', [['tobože', 'ironija'], ['upućuje na', 'hedging'], ['u cilju unapređenja', 'nominalni stil'], ['avlija', 'stilski obojen turcizam']], { i: 'Match expression and category. // Ausdruck ↔ Kategorie. // İfade ↔ kategori.' }),
      C('reverse_translation', '“a feel for the language”', ['jezički osjećaj', 'jezička politika', 'govorna zajednica'], 0),
    ],
  },
};
