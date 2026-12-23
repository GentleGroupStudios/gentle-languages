// C1 c14 Ekološka politika – Environmental policy: past conditional (counterfactuals) and argument structure.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Environmental-policy vocabulary: emissions, energy transition, renewables, subsidies, impact assessment. // Umweltpolitischer Wortschatz. // Çevre politikası kelimeleri.',
    r: 'ugalj odrziv rudnik rudar emisija energetska-tranzicija termoelektrana',
    v: [
      v('obnovljiv', 'adjective', 'renewable // erneuerbar // yenilenebilir', { f: { f: 'obnovljiva', n: 'obnovljivo' } }),
      n('subvencija', 'f', 'subvencije', 'subsidy // die Subvention // sübvansiyon|teşvik'),
      n('koncesija', 'f', 'koncesije', 'concession (licence to exploit a resource) // die Konzession // imtiyaz|ruhsat'),
      n('procjena uticaja na okoliš', 'f', null, 'environmental impact assessment // die Umweltverträglichkeitsprüfung // çevresel etki değerlendirmesi', { n: 'Also: na životnu sredinu. // Auch: na životnu sredinu. // na životnu sredinu da denir.' }),
      n('zagađenje zraka', 'n', null, 'air pollution // die Luftverschmutzung // hava kirliliği'),
      n('dekarbonizacija', 'f', null, 'decarbonisation // die Dekarbonisierung // karbonsuzlaştırma'),
      v('pravedna tranzicija', 'phrase', 'just transition // der gerechte Übergang // adil dönüşüm'),
    ],
    s: [
      s('Pravedna tranzicija znači da rudari ne smiju ostati bez posla i perspektive.', 'A just transition means that miners must not be left without work or prospects. // Gerechter Übergang heißt, dass Bergleute nicht ohne Arbeit bleiben dürfen. // Adil dönüşüm, madencilerin işsiz ve geleceksiz kalmaması demektir.', 'Pravedna tranzicija'),
      s('Za svaku novu koncesiju potrebna je procjena uticaja na okoliš.', 'Every new concession requires an environmental impact assessment. // Jede neue Konzession erfordert eine Umweltverträglichkeitsprüfung. // Her yeni ruhsat için çevresel etki değerlendirmesi gerekir.', 'koncesiju'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['subvencija', 'novčana pomoć države određenom sektoru'], ['koncesija', 'pravo na korištenje prirodnog resursa na određeno vrijeme'], ['dekarbonizacija', 'smanjenje upotrebe fosilnih goriva'], ['emisija', 'ispuštanje štetnih materija u zrak']], { i: I3.def }),
      K('word_categorization', [['fossil // fossil // fosil', ['ugalj', 'termoelektrana', 'nafta']], ['renewable // erneuerbar // yenilenebilir', ['solarna energija', 'vjetroelektrana', 'biomasa']]]),
      C('vocabulary_in_context', 'U zimskim mjesecima ___ u nekim gradovima dostiže zabrinjavajuće nivoe.', ['zagađenje zraka', 'koncesija', 'subvencija'], 0),
      C('antonym_selection', 'obnovljiv ↔ ?', ['neobnovljiv', 'održiv', 'zagađen'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an opinion piece: coal or renewables? // Lies einen Kommentar: Kohle oder Erneuerbare? // Bir görüş yazısı okuyun: kömür mü, yenilenebilir mi?',
    r: 'ugljicni-otisak',
    v: [
      n('energetska zajednica', 'f', null, 'Energy Community (international treaty organisation) // die Energiegemeinschaft // Enerji Topluluğu'),
    ],
    rd: rd2('Ugalj ili sunce – lažna dilema?', 'essay',
      'Rasprava o energiji u Bosni i Hercegovini često se svodi na pitanje: ugalj ili obnovljivi izvori? Zemlja veliki dio električne energije dobija iz termoelektrana na ugalj, a rudnici u nekim regijama zapošljavaju hiljade ljudi i čine osnovu lokalne ekonomije. Istovremeno, BiH je kao članica Energetske zajednice preuzela obaveze usklađivanja s evropskim energetskim i okolišnim pravilima.\n\nZagovornici brže tranzicije ističu da stare termoelektrane doprinose zagađenju zraka i da bi se ulaganjem u solarnu energiju i vjetar mogla otvoriti nova radna mjesta. Kritičari odgovaraju da se energetski sistem ne može promijeniti preko noći, da obnovljivi izvori zavise od vremena i da bi naglo zatvaranje rudnika ostavilo čitave gradove bez prihoda.\n\nČini mi se da je pitanje „ugalj ili sunce“ postavljeno pogrešno. Pravo pitanje glasi: kojim tempom i uz koje mjere? Bez plana za rudare, prekvalifikacije i socijalne podrške, svaka tranzicija naići će na otpor – i to opravdan. S druge strane, ako se odluke budu stalno odgađale, cijena kasnijeg prilagođavanja bit će još veća.\n\nDa je ovakva rasprava ozbiljno vođena prije dvadeset godina, danas bismo, možda, imali manje dilema. Ali bolje je početi sada nego nikad.',
      [['svoditi se na', 'to boil down to // sich reduzieren auf // indirgenmek'], ['zagovornik', 'advocate // der Befürworter // savunucu'], ['preko noći', 'overnight // über Nacht // bir gecede'], ['naići na otpor', 'to meet resistance // auf Widerstand stoßen // dirençle karşılaşmak'], ['odgađati', 'to postpone // aufschieben // ertelemek']],
      [
        qi('Šta autor smatra „lažnom dilemom“?', ['izbor „ugalj ili sunce“ – pravo pitanje je tempo i mjere', 'izbor između dvije stranke', 'pitanje cijene struje'], 0),
        qs('Čega je BiH članica prema tekstu?', ['Energetske zajednice', 'OPEC-a', 'Evropske unije'], 0),
        qm('Koji argument navode kritičari brze tranzicije?', ['naglo zatvaranje rudnika ostavilo bi gradove bez prihoda', 'sunce je preskupo', 'termoelektrane ne zagađuju'], 0),
        qt('Autor smatra da je otpor rudara potpuno neopravdan.', 1),
        qv('„Preko noći“ u tekstu znači …', ['vrlo brzo, odjednom', 'noću', 'tajno'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'kontekst: ugalj i međunarodne obaveze'], ['2. pasus', 'argumenti obje strane'], ['3. pasus', 'autorov stav: tempo i mjere'], ['4. pasus', 'kontrafaktički zaključak']], { i: I3.head }),
      C('long_reading', 'How does the author treat the opposing side? // Wie behandelt der Autor die Gegenseite? // Yazar karşı tarafa nasıl yaklaşıyor?', ['acknowledges their resistance as partly justified // erkennt Widerstand teils als berechtigt an // direnci kısmen haklı görüyor', 'ridicules them // macht sich lustig // alay ediyor', 'ignores them // ignoriert sie // görmezden geliyor'], 0),
    ],
  },
  3: {
    i: 'Counterfactual arguments with the past conditional: Da je uloženo …, bilo bi … / Da smo ranije počeli … // Kontrafaktische Argumente. // Gerçek dışı geçmiş koşul.',
    r: 'propustena-prilika',
    v: [
      v('da je na vrijeme', 'phrase', 'if … had in time // wenn … rechtzeitig … wäre/hätte // zamanında … olsaydı'),
    ],
    s: [
      s('Da je novac uložen na vrijeme, danas bismo imali čišći zrak.', 'If the money had been invested in time, we would have cleaner air today. // Wäre das Geld rechtzeitig investiert worden, hätten wir heute sauberere Luft. // Para zamanında yatırılsaydı bugün daha temiz havamız olurdu.', 'Da je novac uložen'),
      s('Da smo ranije počeli s prekvalifikacijom, tranzicija bi bila bezbolnija.', 'If we had started retraining earlier, the transition would have been less painful. // Hätten wir früher mit Umschulung begonnen, wäre der Übergang schmerzloser gewesen. // Yeniden eğitime daha erken başlasaydık dönüşüm daha acısız olurdu.', 'Da smo ranije počeli'),
    ],
    g: gn('bs-g-conditional-past', 'Counterfactual (unreal past) conditions: da + perfect (da je uloženo, da smo počeli) in the if-clause; main clause with conditional I (bismo imali – result now) or conditional II/past conditional (bila bi bila / bi bila – result in the past; in modern usage conditional I is usual for both). Present-result mix: Da je uloženo prije deset godina, danas bismo imali … . Formal alternative: Da nije bilo …, ne bi … (but for …). In argumentation, counterfactuals point to missed opportunities: Da je ova mjera uvedena ranije, troškovi bi bili manji. // Irreale Vergangenheit: da + Perfekt (da je uloženo), Hauptsatz mit Konditional I (bismo imali); Mischung mit Gegenwartsfolge; Da nije bilo … ne bi … ; verpasste Chancen. // Gerçek dışı geçmiş: da + perfekt (da je uloženo), ana cümlede şart I (bismo imali); bugüne etki eden karışık yapı; Da nije bilo … ne bi …; kaçırılmış fırsatlar.',
      [['Da nije bilo protesta, rijeka bi danas bila u cijevima.', 'Had it not been for the protests, the river would be in pipes today. // Ohne die Proteste wäre der Fluss heute in Rohren. // Protestolar olmasaydı nehir bugün borulardan akıyor olurdu.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Make a counterfactual: “Nismo uložili u filtere, pa je zrak zagađen.” → Da smo … // Kontrafaktisch. // Gerçek dışı koşul.', 'Da smo uložili u filtere, zrak ne bi bio zagađen.|Da smo uložili u filtere, zrak bi bio čišći.'),
      Z('multiple_blanks', 'Da ___ zakon usvojen ranije, danas ___ imali manje problema.', ['je :: je,bi,su', 'bismo :: bismo,smo,ćemo'], 'If the law had been adopted earlier, we would have fewer problems today. // Wäre das Gesetz früher verabschiedet worden … // Kanun daha önce kabul edilseydi …'),
      C('correct_sentence_selection', 'Which is a counterfactual about the past? // Was ist kontrafaktisch über die Vergangenheit? // Hangisi geçmişe dair gerçek dışı?', ['Da je studija provedena, projekat ne bi bio odobren.', 'Ako se studija provede, projekat neće biti odobren.', 'Kad bude studija, vidjet ćemo.'], 0),
      I('translate_sentence', 'Translate: “Had it not been for the protests, the plant would have been built.” // Übersetze. // Çevirin.', 'Da nije bilo protesta, elektrana bi bila izgrađena.|Da nije bilo protesta, elektrana bi bila sagrađena.'),
    ],
  },
  4: {
    i: 'Listen to an excerpt from an invented parliamentary debate. // Hör einen Auszug aus einer erfundenen Parlamentsdebatte. // Uydurma bir meclis tartışmasından bir bölüm dinleyin.',
    v: [
      n('zastupnik', 'm', 'zastupnici', 'member of parliament|representative // der Abgeordnete // milletvekili', { n: 'f. zastupnica; also poslanik. // f. zastupnica; auch poslanik. // Kadın: zastupnica; poslanik da denir.', id: 'zastupnik-c1' }),
      n('replika', 'f', 'replike', 'reply (in parliament: short response) // die Replik|Erwiderung // cevap hakkı', { id: 'replika-parlament' }),
      v('uvaženi kolega', 'phrase', 'honourable colleague // verehrter Kollege // sayın meslektaşım', { reg: 'formal' }),
    ],
    s: [
      s('Uvaženi kolega, vi govorite o prošlosti, a mi govorimo o planu za budućnost.', 'Honourable colleague, you are talking about the past, and we are talking about a plan for the future. // Verehrter Kollege, Sie sprechen über die Vergangenheit … // Sayın meslektaşım, siz geçmişten bahsediyorsunuz, biz gelecek planından.', 'Uvaženi kolega'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the first MP’s main demand? // Hauptforderung? // Birinci milletvekilinin ana talebi?', ['a social plan for miners before closing mines // ein Sozialplan für Bergleute // madenler kapanmadan önce madenciler için sosyal plan', 'building a new coal plant // ein neues Kohlekraftwerk // yeni bir kömür santrali', 'banning solar panels // Solarverbot // güneş panellerini yasaklamak'], 0, { i: LISTEN, a: 'Ovo je izmišljena rasprava. – Zastupnica Begić: Gospodine predsjedavajući, niko u ovoj sali ne osporava potrebu za čišćim zrakom. Ali prije nego što zatvorimo ijedan rudnik, tražimo socijalni program za rudare i njihove porodice. Bez toga, ovaj prijedlog je neprihvatljiv. – Zastupnik Lukić, replika: Uvažena koleginice, slažem se da rudari ne smiju biti žrtve. Ali da smo o tome ozbiljno razgovarali prije deset godina, danas ne bismo bili pod ovolikim pritiskom rokova. Svaka godina odgađanja povećava troškove za sve građane.' }),
      C('speaker_intention', 'What does Lukić do in his reply? // Was tut Lukić in seiner Replik? // Lukić cevabında ne yapıyor?', ['concedes a point, then argues that delay is costly // räumt ein und argumentiert dann // bir noktayı kabul edip gecikmenin maliyetli olduğunu savunuyor', 'insults his colleague // beleidigt // hakaret ediyor', 'changes the topic // wechselt das Thema // konuyu değiştiriyor'], 0, { a: 'Uvažena koleginice, slažem se da rudari ne smiju biti žrtve. Ali da smo o tome ozbiljno razgovarali prije deset godina, danas ne bismo bili pod ovolikim pritiskom rokova.' }),
      Z('listen_complete', 'Svaka godina ___ povećava troškove za sve građane.', ['odgađanja :: odgađanja,ulaganja,rasprave'], 'Every year of delay increases costs for all citizens. // Jedes Jahr Aufschub erhöht die Kosten. // Her erteleme yılı maliyetleri artırıyor.', { i: LISTEN, a: 'Svaka godina odgađanja povećava troškove za sve građane.' }),
      M('listen_match', [['Begić', 'socijalni program za rudare'], ['Lukić', 'odgađanje povećava troškove'], ['oboje', 'rudari ne smiju biti žrtve'], ['niko', 'ne osporava potrebu za čišćim zrakom']], { i: LISTEN, a: 'Begić traži socijalni program za rudare. Lukić upozorava da odgađanje povećava troškove. Oboje se slažu da rudari ne smiju biti žrtve, a niko ne osporava potrebu za čišćim zrakom.' }),
    ],
  },
  5: {
    i: 'Policy language: mjere, ciljevi, provedba, nositelji, rokovi – structuring a policy argument. // Politiksprache: Maßnahmen, Ziele, Umsetzung. // Politika dili: önlemler, hedefler, uygulama.',
    r: 'mjera-b1 cilj rok',
    v: [
      n('provedba', 'f', null, 'implementation // die Umsetzung // uygulama', { n: 'Also implementacija, sprovođenje. // Auch implementacija. // implementacija da denir.' }),
      n('nositelj', 'm', 'nositelji', 'responsible body|lead (of a measure) // der Träger|die zuständige Stelle // sorumlu kurum', { n: 'Also nosilac. // Auch nosilac. // nosilac da denir.' }),
      v('kratkoročno, srednjoročno i dugoročno', 'phrase', 'in the short, medium and long term // kurz-, mittel- und langfristig // kısa, orta ve uzun vadede'),
      n('mjerljiv cilj', 'm', 'mjerljivi ciljevi', 'measurable objective // das messbare Ziel // ölçülebilir hedef'),
    ],
    s: [
      s('Za svaku mjeru potrebno je odrediti nositelja, rok i mjerljiv cilj.', 'For each measure a responsible body, a deadline and a measurable objective must be defined. // Für jede Maßnahme sind Träger, Frist und messbares Ziel festzulegen. // Her önlem için sorumlu kurum, süre ve ölçülebilir hedef belirlenmeli.', 'nositelja'),
    ],
    g: gn('bs-g-argument-structure', 'A policy argument typically moves: problem (Problem predstavlja …) → objective (Cilj je …, Mjerljivi cilj: …) → measures (Predlaže se uvođenje …; Mjera 1: …) → implementation (Nositelj: …, Rok: …, Sredstva: …) → expected effects (Očekuje se da će …) → risks and counter-arguments (Moguća zamjerka je …, ali …). Connectors: prvo/drugo/konačno, s tim u vezi, imajući u vidu, nadalje, stoga. Timeframes: kratkoročno / srednjoročno / dugoročno. // Politikargument: Problem → Ziel → Maßnahmen → Umsetzung (Träger, Frist, Mittel) → erwartete Wirkung → Risiken; Konnektoren: s tim u vezi, imajući u vidu, stoga. // Politika argümanı: sorun → hedef → önlemler → uygulama (sorumlu, süre, kaynak) → beklenen etki → riskler; bağlaçlar: s tim u vezi, imajući u vidu, stoga.',
      [['Imajući u vidu zdravstvene troškove, predlaže se postepeno uvođenje strožih standarda.', 'Bearing in mind health costs, the gradual introduction of stricter standards is proposed. // Angesichts der Gesundheitskosten wird vorgeschlagen … // Sağlık maliyetleri göz önünde bulundurularak … önerilmektedir.']]),
    xa: 'o0 t0',
    x: [
      O('sentence_ordering', 'Order the policy-brief elements. // Ordne die Elemente. // Öğeleri sıralayın.', 'Problem predstavlja visoko zagađenje zraka zimi. || Cilj je smanjiti broj dana s prekomjernim zagađenjem za polovinu. || Predlaže se subvencioniranje prelaska na toplotne pumpe. || Nositelj je gradska uprava, a rok je pet godina. || Moguća zamjerka su troškovi, ali dugoročno su zdravstveni troškovi veći.'),
      M('word_matching', [['kratkoročno', 'u narednih godinu dana'], ['srednjoročno', 'u narednih tri do pet godina'], ['dugoročno', 'u narednih deset i više godina'], ['nositelj', 'ko je odgovoran za provedbu']], { i: 'Match. // Ordne zu. // Eşleştirin.' }),
      C('correct_sentence_selection', 'Which objective is measurable? // Welches Ziel ist messbar? // Hangi hedef ölçülebilir?', ['Smanjiti emisije čestica za 30 % do 2030.', 'Poboljšati kvalitet života.', 'Raditi na boljem okolišu.'], 0),
      Z('fill_blank', '___ u vidu troškove, mjeru treba uvoditi postepeno.', ['Imajući :: Imajući,Imati,Imao'], 'Bearing the costs in mind, the measure should be introduced gradually. // Angesichts der Kosten … // Maliyetleri göz önünde bulundurarak …'),
    ],
  },
  6: {
    i: 'A stakeholder meeting about a planned small hydropower plant (invented). // Ein Treffen der Interessengruppen (erfunden). // Paydaş toplantısı (uydurma).',
    r: 'mala-hidroelektrana',
    v: [
      n('zainteresovana strana', 'f', 'zainteresovane strane', 'stakeholder|interested party // die Interessengruppe // paydaş'),
      n('javna rasprava', 'f', 'javne rasprave', 'public consultation // die öffentliche Anhörung // kamuoyu istişaresi'),
    ],
    d: dl('Sastanak // Das Treffen // Toplantı', 'An invented municipality discusses a small hydropower plant: investor, local resident, environmental NGO, mayor. // Investor, Anwohnerin, NGO, Bürgermeister (erfunden). // Yatırımcı, yerel sakin, STK, belediye başkanı (uydurma).', [
      ['Načelnik', 'Dobro došli na javnu raspravu. Molim svaku zainteresovanu stranu da kratko iznese stav.', 'Welcome to the public consultation. I ask each stakeholder to state their position briefly. // Willkommen zur Anhörung. Bitte jede Seite kurz Stellung nehmen. // Kamuoyu istişaresine hoş geldiniz. Her paydaştan görüşünü kısaca sunmasını rica ediyorum.'],
      ['Investitor', 'Projekat donosi zelenu energiju, dvadeset radnih mjesta tokom gradnje i prihod općini od koncesije.', 'The project brings green energy, twenty jobs during construction and concession revenue for the municipality. // Grüne Energie, zwanzig Jobs, Konzessionseinnahmen. // Proje yeşil enerji, inşaat süresince yirmi iş ve belediyeye ruhsat geliri getiriyor.'],
      ['Mještanka', 'A šta ostaje nama? Ljeti rijeka i sad skoro presuši. Ako je stavite u cijev, ostat će nam suho korito.', 'And what is left for us? In summer the river almost dries up even now. If you put it in a pipe, we’ll be left with a dry riverbed. // Und was bleibt uns? Im Sommer trocknet der Fluss fast aus … // Peki bize ne kalıyor? Yazın nehir şimdiden neredeyse kuruyor. Boruya alırsanız elimizde kuru bir dere yatağı kalır.'],
      ['Predstavnica udruženja', 'Procjena uticaja na okoliš ne uzima u obzir ribe ni sušne godine. Tražimo novu, nezavisnu studiju.', 'The environmental impact assessment does not take into account the fish or dry years. We demand a new, independent study. // Die UVP berücksichtigt weder Fische noch Dürrejahre. Wir fordern eine neue, unabhängige Studie. // ÇED ne balıkları ne de kurak yılları dikkate alıyor. Yeni ve bağımsız bir çalışma istiyoruz.'],
      ['Investitor', 'Spremni smo garantovati minimalni protok vode u koritu.', 'We are ready to guarantee a minimum flow of water in the riverbed. // Wir garantieren eine Mindestwassermenge. // Dere yatağında asgari su akışını garanti etmeye hazırız.'],
      ['Načelnik', 'Hvala. Prijedlog za nezavisnu studiju i garanciju protoka unijet ćemo u zapisnik i razmotriti prije bilo kakve odluke.', 'Thank you. The proposal for an independent study and the flow guarantee will be entered in the minutes and considered before any decision. // Danke. Beides kommt ins Protokoll und wird vor jeder Entscheidung geprüft. // Teşekkürler. Bağımsız çalışma önerisi ve akış garantisi tutanağa geçirilecek ve her karardan önce değerlendirilecek.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does the NGO demand? // Was fordert die NGO? // STK ne talep ediyor?', ['a new, independent study // eine neue, unabhängige Studie // yeni, bağımsız bir çalışma', 'more jobs // mehr Jobs // daha fazla iş', 'a bigger plant // ein größeres Kraftwerk // daha büyük santral'], 0),
      C('dialogue_comprehension', 'What concession does the investor make? // Welches Zugeständnis macht der Investor? // Yatırımcı hangi tavizi veriyor?', ['guaranteeing a minimum water flow // Mindestwassermenge garantieren // asgari su akışı garantisi', 'giving up the project // auf das Projekt verzichten // projeden vazgeçmek', 'paying residents // Anwohner bezahlen // sakinlere ödeme'], 0),
      R('roleplay', 'You chair a public consultation. Summarise the positions neutrally and propose a next step. // Du leitest die Anhörung. Fasse neutral zusammen. // İstişareyi yönetiyorsunuz. Tarafsız özetleyin.', [
        ['Mještanin', 'Niko nas ništa ne pita, sve je već dogovoreno!', 'Nobody asks us anything, it’s all been agreed already! // Niemand fragt uns! // Kimse bize bir şey sormuyor, her şey çoktan kararlaştırılmış!'],
        ['Ti', '…', { o: ['Razumijem vaše nezadovoljstvo. Upravo zato smo ovdje – vaš stav ulazi u zapisnik.', 'Smirite se, nije to vaša stvar.', 'Tačno, sve je dogovoreno.'], c: 0 }],
        ['Investitor', 'Mi poštujemo zakon i imamo sve dozvole.', 'We respect the law and have all the permits. // Wir halten uns an das Gesetz. // Yasaya uyuyoruz ve tüm izinlerimiz var.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: citizens’ activism for rivers. // Kultur: Bürgerengagement für Flüsse. // Kültür: nehirler için yurttaş aktivizmi.',
    r: 'aktivistkinja',
    v: [
      v('dežurati', 'verb', 'to keep watch|to be on duty // Wache halten // nöbet tutmak'),
    ],
    c: 'In recent years many small hydropower projects across Bosnia and Herzegovina have provoked local resistance, as residents fear for drinking water, fishing and the landscape. One widely reported example is the village of Kruščica near Vitez, where from 2017 local women, together with neighbours, blocked a bridge for many months to stop construction on the river; the protest became known as “Hrabre žene Kruščice” (the brave women of Kruščica). One of the organisers, Maida Bilal, later received the international Goldman Environmental Prize. Supporters see such initiatives as an example of grassroots democracy; investors and some authorities point to the need for renewable energy and legal certainty. (Names, dates and the prize to be checked by a reviewer.) // In den letzten Jahren haben viele Kleinwasserkraft-Projekte in BiH lokalen Widerstand ausgelöst. Ein bekanntes Beispiel ist das Dorf Kruščica bei Vitez, wo ab 2017 Frauen aus dem Ort monatelang eine Brücke blockierten, um Bauarbeiten am Fluss zu verhindern („Hrabre žene Kruščice“). Eine der Organisatorinnen, Maida Bilal, erhielt später den internationalen Goldman-Umweltpreis. Befürworter sehen darin Basisdemokratie; Investoren und manche Behörden verweisen auf erneuerbare Energie und Rechtssicherheit. (Zu prüfen.) // Son yıllarda Bosna-Hersek’teki birçok küçük HES projesi yerel direnişe yol açtı. Bilinen bir örnek Vitez yakınlarındaki Kruščica köyüdür: 2017’den itibaren köyün kadınları nehirdeki inşaatı durdurmak için aylarca bir köprüyü kapattı (“Hrabre žene Kruščice”). Organizatörlerden Maida Bilal daha sonra uluslararası Goldman Çevre Ödülü’nü aldı. Destekçiler bunu taban demokrasisi olarak görüyor; yatırımcılar ve bazı yetkililer yenilenebilir enerji ve hukuki güvenlik ihtiyacına dikkat çekiyor. (Kontrol edilmelidir.)',
    s: [
      s('Mještanke su mjesecima dežurale na mostu, i danju i noću.', 'The local women kept watch on the bridge for months, day and night. // Die Frauen hielten monatelang Tag und Nacht Wache auf der Brücke. // Yerel kadınlar aylarca gece gündüz köprüde nöbet tuttu.', 'dežurale'),
    ],
    xa: 't0 r0',
    x: [
      C('true_false', 'The note presents only the activists’ point of view. // Nur die Sicht der Aktivistinnen? // Not yalnızca aktivistlerin görüşünü mü sunuyor?', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('specific_information', 'Where is Kruščica? // Wo liegt Kruščica? // Kruščica nerede?', ['near Vitez // bei Vitez // Vitez yakınında', 'near Mostar // bei Mostar // Mostar yakınında', 'near Bihać // bei Bihać // Bihać yakınında'], 0),
      W('open_question', 'Is local protest or national planning more important for environmental decisions? Give a balanced view (80–110 words). // Lokaler Protest oder nationale Planung? Ausgewogen (80–110 Wörter). // Yerel protesto mu ulusal planlama mı? Dengeli bir görüş (80–110 kelime).', 80, 110, 'Smatram da su oba nivoa potrebna. Nacionalna strategija može osigurati da država ispuni međunarodne obaveze i razvija obnovljive izvore tamo gdje je to najsmislenije. S druge strane, mještani najbolje poznaju svoju rijeku i svoje potrebe, pa bez njihovog učešća planovi lako postanu nepravedni. Da su lokalne zajednice ranije uključene u planiranje, vjerovatno bi bilo manje sukoba. Zato bih predložio obavezne i ozbiljne javne rasprave prije svake koncesije.', ck3('bal', 'counter', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a policy brief (250–300 words) on winter air pollution in an invented city. // Schreib ein Policy Brief (250–300 Wörter). // Politika notu yazın (250–300 kelime).',
    v: [
      n('kratki pregled politike', 'm', null, 'policy brief // das Policy Brief|Kurzdossier // politika notu', { n: 'Often called “policy brief” in professional use. // Oft „policy brief“. // Genellikle “policy brief” denir.' }),
      v('preporučuje se', 'phrase', 'it is recommended // es wird empfohlen // … önerilmektedir', { reg: 'formal' }),
    ],
    s: [
      s('Preporučuje se da se mjere uvode postepeno, uz podršku najugroženijim domaćinstvima.', 'It is recommended that the measures be introduced gradually, with support for the most vulnerable households. // Es wird empfohlen, die Maßnahmen schrittweise einzuführen … // Önlemlerin en kırılgan hanelere destekle kademeli olarak uygulanması önerilmektedir.', 'Preporučuje se'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a policy brief (250–300 words) for the council of an invented city with winter smog: problem, objective (measurable), 2–3 measures with responsible body and deadline, expected effects, risks and a counter-argument, recommendation. Use at least one counterfactual. State that the city is invented. // Schreib ein Policy Brief (250–300 Wörter). // Bir politika notu yazın (250–300 kelime).', 250, 300,
        'Kratki pregled politike: Zimsko zagađenje zraka u Gradu X (izmišljeni grad)\n\nProblem\nGrad X svake zime bilježi veliki broj dana s prekomjernim zagađenjem zraka. Glavni izvori su individualna ložišta na ugalj, saobraćaj i lokalna industrija. Posljedice se ogledaju u većem broju respiratornih oboljenja i troškovima zdravstva.\n\nCilj\nSmanjiti broj dana s prekomjernim zagađenjem za 50 % u roku od pet godina.\n\nPrijedlog mjera\n1. Subvencioniranje prelaska domaćinstava s uglja na toplotne pumpe ili daljinsko grijanje. Nositelj: gradska uprava. Rok: pet godina.\n2. Uvođenje sistema ranog upozoravanja i besplatnog javnog prevoza u danima visokog zagađenja. Nositelj: gradsko javno preduzeće. Rok: jedna godina.\n3. Strožije kontrole emisija industrijskih postrojenja. Nositelj: nadležna inspekcija. Rok: dvije godine.\n\nOčekivani efekti\nOčekuje se da će mjere kratkoročno smanjiti vrhove zagađenja, a dugoročno i zdravstvene troškove.\n\nRizici i protuargumenti\nMoguća zamjerka je visok trošak subvencija. Međutim, da su slične mjere uvedene prije deset godina, grad bi danas vjerovatno manje trošio na liječenje. Drugi rizik je da najsiromašnija domaćinstva ne mogu sufinansirati prelazak, pa im treba osigurati veći procenat podrške.\n\nPreporuka\nPreporučuje se da gradsko vijeće usvoji paket mjera u cjelini i uvede godišnje izvještavanje o napretku.',
        ck3('nom', 'counter', 'fic', 'len'), { rubric: ['task', 'structure', 'coherence', 'formality', 'grammar'] }),
    ],
  },
  9: {
    i: 'Defend a policy in front of critics: concede, counter, reaffirm. // Eine Politik verteidigen. // Bir politikayı savunun.',
    v: [
      v('to je opravdana zabrinutost, ali', 'phrase', 'that is a justified concern, but // das ist eine berechtigte Sorge, aber // bu haklı bir endişe, ama'),
      v('ostajem pri stavu da', 'phrase', 'I maintain that // ich bleibe dabei, dass // … görüşümü koruyorum', { reg: 'formal' }),
    ],
    s: [
      s('To je opravdana zabrinutost, ali ostajem pri stavu da je cijena nečinjenja veća.', 'That is a justified concern, but I maintain that the cost of doing nothing is higher. // Das ist eine berechtigte Sorge, aber ich bleibe dabei, dass Nichtstun teurer ist. // Bu haklı bir endişe ama hiçbir şey yapmamanın bedelinin daha yüksek olduğu görüşümü koruyorum.', 'ostajem pri stavu da'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Defend the policy brief from lesson 8 against two critics. Concede one point each time, then counter. // Verteidige das Policy Brief gegen Kritik. // Politika notunu eleştirilere karşı savunun.', [
        ['Kritičar 1', 'Vaše subvencije će isprazniti gradski budžet.', 'Your subsidies will empty the city budget. // Ihre Subventionen leeren den Haushalt. // Teşvikleriniz şehir bütçesini boşaltacak.'],
        ['Ti', '…', true],
        ['Kritičarka 2', 'Ljudi neće htjeti mijenjati grijanje, navikli su na ugalj.', 'People won’t want to change their heating, they are used to coal. // Die Leute sind an Kohle gewöhnt. // İnsanlar ısınmayı değiştirmek istemez, kömüre alışkınlar.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'A critic says: “Ovo je preskupo.” The best defence: // Beste Verteidigung? // En iyi savunma?', ['Trošak jeste visok, ali ostajem pri stavu da je cijena nečinjenja – u zdravlju i novcu – veća.', 'Niste u pravu, tačka.', 'Pa šta ako je skupo?'], 0),
    ],
  },
  10: {
    i: 'Review: environmental policy vocabulary, counterfactuals, policy structure. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Da je javna rasprava održana na vrijeme, sukob bi se možda izbjegao.', 'If the public consultation had been held in time, the conflict might have been avoided. // Hätte die Anhörung rechtzeitig stattgefunden … // İstişare zamanında yapılsaydı çatışma belki önlenirdi.', 'javna rasprava'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Pravo na korištenje rijeke za proizvodnju struje na 30 godina je ___.', ['koncesija', 'subvencija', 'emisija'], 0),
      Z('fill_blank', 'Da ___ ranije počeli, danas bismo bili dalje.', ['smo :: smo,bismo,ćemo'], 'If we had started earlier, we would be further along today. // Hätten wir früher angefangen … // Daha erken başlasaydık …'),
      I('sentence_transformation', 'Nominal style: “Grad će provesti mjere.” → Provedba … // Nominalstil. // İsim üslubu.', 'Provedba mjera bit će u nadležnosti grada.|Provedbu mjera vršit će grad.|Provedba mjera povjerena je gradu.'),
      C('correct_sentence_selection', 'Which is a measurable objective? // Messbares Ziel? // Ölçülebilir hedef?', ['Do 2030. udio obnovljivih izvora povećati na 40 %.', 'Biti zeleniji grad.', 'Brinuti o prirodi.'], 0),
      C('reverse_translation', '“just transition”', ['pravedna tranzicija', 'brza tranzicija', 'obnovljiva tranzicija'], 0),
    ],
  },
};
