const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c14 — Resmî Şart Yapıları (conditional-formal). Contract, consultant talk, negotiation and clauses are fictional models for language practice, not legal advice.
const ch = {
  1: {
    i: 'Contract vocabulary: lessor, force majeure, fixtures, handover, default interest, to perform, default, liable. // Vertragsvokabular. // Ugovorni vokabular.',
    r: 'kiraci kira-bedeli depozito teminat cezai-sart',
    v: [
      ph('kiraya veren', 'lessor|landlord // der Vermieter // zakupodavac|stanodavac'),
      ph('mücbir sebep', 'force majeure // höhere Gewalt // viša sila'),
      n('demirbaş', 'fixtures and fittings|inventory item // das Inventar // inventar|osnovno sredstvo'),
      n('teslim', 'handover|delivery // die Übergabe|Lieferung // predaja|isporuka'),
      ph('gecikme faizi', 'default interest|late-payment interest // die Verzugszinsen // zatezna kamata'),
      ph('ifa etmek', 'to perform|to fulfil (an obligation) // erfüllen // ispuniti (obavezu)'),
      n('temerrüt', 'default (legal) // der Verzug // docnja|kašnjenje (pravno)', { reg: 'technical' }),
      adj('yükümlü', 'obliged|liable // verpflichtet // obavezan|dužan'),
    ],
    s: [
      s('Kiraya veren, daireyi boyanmış olarak teslim etmeyi kabul etti.', 'The lessor agreed to hand over the flat freshly painted. // Der Vermieter übergibt frisch gestrichen. // Zakupodavac je pristao predati stan okrečen.', 'Kiraya veren'),
      s('Deprem gibi mücbir sebepler sözleşmede ayrıca düzenlenmiş.', 'Force majeure events such as earthquakes are regulated separately in the contract. // Höhere Gewalt ist geregelt. // Viša sila poput zemljotresa posebno je uređena u ugovoru.', 'mücbir sebepler'),
      s('Mutfaktaki buzdolabı dairenin demirbaşına dahil.', 'The fridge in the kitchen is part of the flat\'s fixtures. // Der Kühlschrank gehört zum Inventar. // Frižider u kuhinji dio je inventara stana.', 'demirbaşına'),
      s('Anahtar teslimi ayın birinde yapılacak.', 'The handover of the keys will take place on the first of the month. // Schlüsselübergabe am Ersten. // Predaja ključeva bit će prvog u mjesecu.', 'teslimi'),
      s('Geç ödemelerde gecikme faizi uygulanır.', 'Default interest is charged on late payments. // Verzugszinsen werden berechnet. // Na zakašnjela plaćanja obračunava se zatezna kamata.', 'gecikme faizi'),
      s('Taraflar yükümlülüklerini zamanında ifa etmelidir.', 'The parties must perform their obligations on time. // Die Parteien müssen rechtzeitig erfüllen. // Strane moraju na vrijeme ispuniti svoje obaveze.', 'ifa etmelidir'),
      s('Borçlu, ödeme gününü kaçırdığı anda temerrüde düşer.', 'The debtor is in default the moment they miss the payment date. // Der Schuldner gerät in Verzug. // Dužnik pada u docnju čim propusti dan plaćanja.', 'temerrüde'),
      s('Kiracı, daireye verdiği zararı karşılamakla yükümlüdür.', 'The tenant is liable to cover any damage caused to the flat. // Der Mieter haftet für Schäden. // Zakupac je dužan nadoknaditi štetu nanesenu stanu.', 'yükümlüdür'),
    ],
    x: [
      M('word_matching', [['mücbir sebep', 'force majeure // höhere Gewalt // viša sila'], ['temerrüt', 'default // Verzug // docnja'], ['demirbaş', 'fixtures // Inventar // inventar'], ['ifa etmek', 'to perform // erfüllen // ispuniti'], ['kiraya veren', 'lessor // Vermieter // zakupodavac']]),
      C('vocabulary_in_context', 'Sel, yangın ve deprem sözleşmede ___ olarak kabul edilmiştir.', ['mücbir sebep', 'demirbaş', 'gecikme faizi'], 0),
      Z('fill_blank', 'Kiracı, kirayı her ayın beşine kadar ödemekle ___. · Ödemeyi geciktiren taraf ___ düşer.', ['yükümlüdür :: yükümlüdür,temerrüttür,teslimdir', 'temerrüde :: temerrüde,teslime,demirbaşa']),
      K('word_categorization', [['parties // Parteien // strane', ['kiraya veren', 'kiracı', 'kefil']], ['problems // Probleme // problemi', ['temerrüt', 'gecikme faizi', 'mücbir sebep']]]),
      I('vocabulary_recall', 'Turkish for "force majeure"? // Türkisch für „höhere Gewalt“? // Turski za „viša sila“?', 'mücbir sebep'),
    ],
  },
  2: {
    i: 'Reading: extracts from a (fictional) residential rental contract – conditions, obligations and consequences. // Lesen: Auszüge aus einem fiktiven Mietvertrag. // Čitanje: odlomci iz izmišljenog ugovora o zakupu.',
    v: [
      ph('tahliye taahhüdü', 'undertaking to vacate // die Räumungsverpflichtung // obaveza iseljenja'),
      adj('muaccel', 'due (immediately payable) // fällig // dospio', { reg: 'technical' }),
      n('gayrimenkul', 'real estate|immovable property // die Immobilie // nekretnina'),
      n('kefalet', 'surety|guarantee (personal) // die Bürgschaft // jemstvo'),
    ],
    s: [
      s('Bazı ev sahipleri sözleşmeyle birlikte bir tahliye taahhüdü de istiyor.', 'Some landlords also ask for an undertaking to vacate together with the contract. // Manche verlangen eine Räumungsverpflichtung. // Neki stanodavci uz ugovor traže i obavezu iseljenja.', 'tahliye taahhüdü'),
      s('Taksit ödenmezse kalan borcun tamamı muaccel hâle gelir.', 'If an instalment is not paid, the entire remaining debt becomes due. // Die Restschuld wird fällig. // Ako se rata ne plati, cijeli preostali dug dospijeva.', 'muaccel'),
      s('Ailenin tek gayrimenkulü bu küçük daireydi.', 'This small flat was the family\'s only property. // Die einzige Immobilie der Familie. // Ovaj mali stan bio je jedina nekretnina porodice.', 'gayrimenkulü'),
      s('Babam kardeşimin kredisi için kefalet verdi.', 'My father stood surety for my brother\'s loan. // Mein Vater bürgte. // Otac je dao jemstvo za bratov kredit.', 'kefalet'),
    ],
    rd: rd('Konut Kira Sözleşmesi – Özel Şartlar (örnek)', 'professional',
      '(Bu metin, dil öğretimi amacıyla hazırlanmış kurgusal bir sözleşme örneğidir; hukuki danışmanlık yerine geçmez. Taraflar ve adres gerçek değildir.)\n\nKONUT KİRA SÖZLEŞMESİ – ÖZEL ŞARTLAR\n\nKiraya veren: Nesrin Kurgu\nKiracı: Emir Örnek\nKiralanan: Örnek Mahallesi, Deneme Sokak No: 5, Daire: 3\n\nMadde 1 – Süre: İşbu sözleşme bir yıl süreyle yapılmıştır. Taraflardan biri süre bitiminden en az otuz gün önce yazılı bildirimde bulunmadığı takdirde sözleşme aynı şartlarla bir yıl daha uzamış sayılır.\n\nMadde 2 – Kira bedeli ve ödeme: Aylık kira bedeli, her ayın en geç beşinci günü kiraya verenin banka hesabına yatırılır. Kira bedelinin süresinde ödenmemesi hâlinde kiracı, gecikilen her gün için sözleşmede belirtilen oranda gecikme faizi ödemekle yükümlüdür.\n\nMadde 3 – Depozito: Kiracı, sözleşmenin imzalanması sırasında iki aylık kira bedeli tutarında depozito verir. Depozito, dairenin teslim alındığı şekilde iade edilmesi ve kiracının herhangi bir borcunun bulunmaması şartıyla, tahliyeden itibaren en geç on beş gün içinde iade edilir.\n\nMadde 4 – Kullanım: Kiracı, kiraya verenin yazılı izni alınmadıkça daireyi başkasına kiralayamaz ve dairede kalıcı tadilat yapamaz. Aksi hâlde doğacak her türlü zarardan kiracı sorumludur.\n\nMadde 5 – Bakım ve onarım: Olağan kullanımdan kaynaklanan küçük onarımlar kiracıya aittir. Kombi, çatı ve tesisat gibi esaslı arızaların giderilmesi ise, arızanın kiracının kusurundan kaynaklanmaması kaydıyla kiraya verene aittir.\n\nMadde 6 – Mücbir sebepler: Deprem, sel, yangın gibi mücbir sebepler nedeniyle dairenin kullanılamaz hâle gelmesi durumunda taraflar, sözleşmeyi tazminatsız olarak feshetme hakkına sahiptir.',
      null,
      [
        q('main_idea', 'Bu metin neyi düzenliyor?', ['Bir dairenin kiralanmasına ilişkin özel şartları', 'Bir evin satışını', 'Bir iş sözleşmesini'], 0),
        q('specific_information', 'Sözleşme hangi durumda kendiliğinden bir yıl uzar?', ['Taraflardan hiçbiri süre bitiminden en az 30 gün önce yazılı bildirimde bulunmazsa', 'Kiracı kirayı geç öderse', 'Bir deprem olursa'], 0),
        q('specific_information', 'Depozito hangi şartla iade edilir?', ['Daire teslim alındığı şekilde iade edilir ve kiracının borcu yoksa', 'Kiracı yeni bir ev bulursa', 'Kiraya veren isterse'], 0),
        q('mc_comprehension', 'Kombi bozulursa onarımı kim öder?', ['Arıza kiracının kusurundan kaynaklanmıyorsa kiraya veren', 'Her durumda kiracı', 'Kimse'], 0),
        q('contextual_vocabulary', '"Alınmadıkça" (Madde 4) ne demektir?', ['Alınmadığı sürece, alınmazsa', 'Alındıktan sonra', 'Alınırken'], 0),
        q('true_false', 'Mücbir sebep hâlinde taraflardan biri tazminat ödemek zorundadır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['süre bitimi', 'expiry of the term // Ablauf der Frist // istek roka'], ['uzamış sayılmak', 'to be deemed extended // als verlängert gelten // smatrati se produženim'], ['tadilat', 'alteration, renovation // Umbau // preinake'], ['olağan kullanım', 'normal use // gewöhnlicher Gebrauch // uobičajena upotreba'], ['esaslı arıza', 'major defect // wesentlicher Mangel // ozbiljan kvar'], ['kusur', 'fault // Verschulden // krivica'], ['tazminatsız', 'without compensation // entschädigungslos // bez naknade']]),
    x: [
      K('word_categorization', [['condition marker // Bedingungsmarker // marker uslova', ['bildirimde bulunmadığı takdirde', 'ödenmemesi hâlinde', 'alınmadıkça', 'kaynaklanmaması kaydıyla']], ['consequence // Folge // posljedica', ['uzamış sayılır', 'ödemekle yükümlüdür', 'feshetme hakkına sahiptir']]]),
      C('long_reading', 'The tenant wants to install a new kitchen. According to Article 4, what must he do first? // Was muss er tun? // Šta mora prvo uraditi?', ['get the lessor\'s written permission // schriftliche Erlaubnis // dobiti pismenu dozvolu', 'pay two months\' rent // zwei Monatsmieten // platiti dvije kirije', 'nothing // nichts // ništa'], 0),
      M('definition_matching', [['tadilat', 'binada yapılan değişiklik, onarım'], ['kusur', 'bir zarara yol açan hata, ihmal'], ['tazminat', 'bir zararın karşılığı olarak ödenen para'], ['süre bitimi', 'bir sürenin sona ermesi']]),
      W('summarization', 'Summarise Articles 2–5 for a friend in plain Turkish (60–80 words). // Fasse Artikel 2–5 einfach zusammen. // Sažmi članove 2–5 jednostavno.', 60, 80, 'Kirayı her ayın beşine kadar ev sahibinin hesabına yatırman gerekiyor; geç ödersen her gün için faiz işliyor. Başta iki kira tutarında depozito veriyorsun. Evi aldığın gibi bırakırsan ve borcun yoksa, çıktıktan sonra on beş gün içinde geri alıyorsun. Ev sahibinin yazılı izni olmadan evi başkasına kiralayamaz, büyük değişiklik yapamazsın. Küçük tamirler sende, kombi ya da çatı gibi büyük arızalar, senin hatan değilse ev sahibinde.', ['plain language // einfache Sprache // jednostavan jezik', 'four articles // vier Artikel // četiri člana']),
    ],
  },
  3: {
    i: 'Grammar: -DIğI takdirde, -mAsI hâlinde/durumunda, -mAk şartıyla/kaydıyla, -DIğI sürece, -mAdIkçA, şayet. // Grammatik: formelle Bedingungen. // Gramatika: formalni uslovi.',
    v: [
      v('şayet', 'conjunction', 'if (formal) // falls (formell) // ako (formalno)', { reg: 'formal' }),
      ph('şart koşmak', 'to stipulate|to make a condition // zur Bedingung machen // postaviti kao uslov'),
      ph('ödeme planı', 'payment plan|instalment plan // der Zahlungsplan // plan otplate'),
    ],
    s: [
      s('Şayet bir sorun çıkarsa hemen bize haber verin.', 'Should any problem arise, inform us immediately. // Falls ein Problem auftritt … // Ukoliko se pojavi problem, odmah nas obavijestite.', 'Şayet'),
      s('Ev sahibi, evcil hayvan beslenmemesini şart koştu.', 'The landlord stipulated that no pets be kept. // Der Vermieter machte zur Bedingung … // Stanodavac je postavio uslov da se ne drže kućni ljubimci.', 'şart koştu'),
      s('Banka, borcu için altı aylık bir ödeme planı önerdi.', 'The bank offered a six-month payment plan for the debt. // Die Bank bot einen Zahlungsplan an. // Banka je za dug ponudila šestomjesečni plan otplate.', 'ödeme planı'),
    ],
    g: gn('tr-g-conditional-formal', '-DIğI takdirde (in the event that): Ödeme yapılmadığı takdirde … ; -mAsI hâlinde / durumunda (in case of), subject in genitive: Kiracının ödeme yapmaması hâlinde … ; -mAk şartıyla / kaydıyla (on condition that / provided that): Önceden haber vermek şartıyla … ; -DIğI sürece (as long as): Kurallara uyduğunuz sürece … ; -mAdIkçA (unless): Yazılı izin alınmadıkça … ; şayet … -sA (formal if): Şayet ödeme gecikirse … ; -sA dahi (even if, formal). // -DIğI takdirde (im Falle), -mAsI hâlinde/durumunda (Subjekt im Genitiv), -mAk şartıyla/kaydıyla (unter der Bedingung), -DIğI sürece (solange), -mAdIkçA (sofern nicht), şayet … -sA (falls), -sA dahi (selbst wenn). // -DIğI takdirde (u slučaju da), -mAsI hâlinde/durumunda (subjekt u genitivu), -mAk şartıyla/kaydıyla (pod uslovom), -DIğI sürece (dok god), -mAdIkçA (osim ako), şayet … -sA (ako), -sA dahi (čak i ako).', [
      ['Kiracının iki ay üst üste ödeme yapmaması hâlinde kiraya veren sözleşmeyi feshedebilir.', 'If the tenant fails to pay for two months in a row, the lessor may terminate the contract. // … kann der Vermieter kündigen. // Ako zakupac dva mjeseca zaredom ne plati, zakupodavac može raskinuti ugovor.'],
      ['Kurallara uyduğunuz sürece bu salonu ücretsiz kullanabilirsiniz.', 'As long as you follow the rules, you can use this hall free of charge. // Solange Sie die Regeln befolgen … // Dok god poštujete pravila, ovu salu možete koristiti besplatno.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite with "-mAsI hâlinde": Eğer kiracı daireye zarar verirse, depozitodan kesinti yapılır. → Kiracının daireye … depozitodan kesinti yapılır. // Mit hâlinde. // S hâlinde.', 'zarar vermesi hâlinde|Kiracının daireye zarar vermesi hâlinde depozitodan kesinti yapılır.'),
      I('sentence_transformation', 'Rewrite with "-mAk şartıyla": Önceden haber verirsen evcil hayvan besleyebilirsin. → Önceden … evcil hayvan besleyebilirsin. // Mit şartıyla. // S şartıyla.', 'haber vermek şartıyla|Önceden haber vermek şartıyla evcil hayvan besleyebilirsin.'),
      Z('multiple_blanks', 'Kurallara uyduğunuz ___ sorun yaşamazsınız. · İzin alın___ bu alana girilemez. · ___ ödeme gecikirse faiz uygulanır.', ['sürece :: sürece,takdirde,hâlinde', 'madıkça :: madıkça,arak,ıp', 'Şayet :: Şayet,Meğer,Aksi']),
      C('correct_sentence_selection', 'Which sentence is grammatical? // Welcher Satz ist grammatisch? // Koja rečenica je gramatična?', ['Belgelerin eksik olması hâlinde başvuru reddedilir.', 'Belgeler eksik olur hâlinde başvuru reddedilir.', 'Belgelerin eksik olduğu hâlinde takdirde başvuru reddedilir.'], 0),
      C('mc_comprehension', '"Yazılı izin alınmadıkça" means… // bedeutet … // znači…', ['unless written permission is obtained // sofern keine schriftliche Erlaubnis // osim ako se ne dobije pismena dozvola', 'after permission is obtained // nach Erlaubnis // nakon dozvole', 'while permission is being obtained // während // dok se dobija dozvola'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) consumer-rights consultant explains the terms of a subscription contract in a radio programme. // Hören: Eine Beraterin erklärt Vertragsbedingungen. // Slušanje: savjetnica objašnjava uslove ugovora.',
    v: [
      n('alacaklı', 'creditor // der Gläubiger // povjerilac'),
      n('borçlu', 'debtor // der Schuldner // dužnik', { id: 'borclu-kisi' }),
      n('komisyon', 'commission|fee|committee // die Provision|Kommission // provizija|komisija'),
    ],
    s: [
      s('Alacaklı, borcun ödenmesi için icra takibi başlattı.', 'The creditor started enforcement proceedings to collect the debt. // Der Gläubiger leitete Vollstreckung ein. // Povjerilac je pokrenuo izvršni postupak radi naplate duga.', 'Alacaklı'),
      s('Borçlu, ödeme planına uymadı.', 'The debtor did not keep to the payment plan. // Der Schuldner hielt sich nicht an den Plan. // Dužnik se nije pridržavao plana otplate.', 'Borçlu'),
      s('Emlakçı, bir aylık kira tutarında komisyon istedi.', 'The estate agent asked for a commission of one month\'s rent. // Der Makler verlangte eine Monatsmiete Provision. // Agent za nekretnine tražio je proviziju u iznosu jedne kirije.', 'komisyon'),
    ],
    x: [
      C('extended_listening', 'What is the consultant\'s main advice? // Hauptrat? // Glavni savjet?', ['read the conditions about automatic renewal and cancellation before signing // Verlängerungs- und Kündigungsbedingungen lesen // pročitati uslove o automatskom produženju i otkazu', 'never sign any contract // nie unterschreiben // nikad ne potpisivati', 'always pay in cash // immer bar zahlen // uvijek plaćati gotovinom'], 0, { a: '(Kurgusal bir radyo programıdır; genel bilgilendirme amaçlıdır.) Sunucu: Bugün stüdyomuzda tüketici danışmanı Leyla Hanım var. Leyla Hanım, dinleyicilerimizden en çok hangi şikâyet geliyor? Leyla Hanım: En sık duyduğumuz şikâyet, spor salonu ya da dijital platform gibi aboneliklerin kendiliğinden yenilenmesi. Pek çok sözleşmede şöyle bir madde var: "Süre bitiminden en az otuz gün önce iptal talebinde bulunulmadığı takdirde abonelik aynı şartlarla yenilenir." İnsanlar bu maddeyi okumadan imzalıyor, sonra kartlarından para çekildiğinde şaşırıyor. İkinci önemli nokta, cezai şartlar. Bazı sözleşmelerde, "aboneliğin süresinden önce sona erdirilmesi hâlinde kalan ayların ücretinin yarısı tahsil edilir" gibi hükümler bulunuyor. Bu tür şartların ne kadar adil olduğu tartışılabilir, ama imzaladıysanız sizi bağlayabilir. Benim tavsiyem şu: İmzalamadan önce özellikle "takdirde", "hâlinde", "şartıyla" gibi kelimelerin geçtiği cümleleri dikkatle okuyun. Anlamadığınız bir madde varsa sorun; cevap alamıyorsanız imzalamayın.' }),
      C('specific_information', 'What happens if you don\'t cancel at least 30 days before the end? // Was passiert ohne Kündigung? // Šta se desi bez otkaza?', ['the subscription renews automatically // verlängert sich automatisch // pretplata se automatski produžava', 'it ends automatically // endet automatisch // automatski prestaje', 'you get a refund // Rückerstattung // dobijete povrat'], 0, { a: 'Süre bitiminden en az otuz gün önce iptal talebinde bulunulmadığı takdirde abonelik aynı şartlarla yenilenir.' }),
      C('speaker_intention', '"Bu tür şartların ne kadar adil olduğu tartışılabilir, ama imzaladıysanız sizi bağlayabilir." The consultant… // Die Beraterin … // Savjetnica…', ['questions the fairness but warns of the legal effect // zweifelt an Fairness, warnt aber // dovodi u pitanje pravičnost, ali upozorava', 'says the clauses are illegal // nennt sie illegal // kaže da su nezakoniti', 'recommends the clauses // empfiehlt sie // preporučuje ih'], 0, { a: 'Bu tür şartların ne kadar adil olduğu tartışılabilir, ama imzaladıysanız sizi bağlayabilir.' }),
      Z('listen_complete', 'Aboneliğin süresinden önce sona ___ hâlinde kalan ayların ücretinin yarısı ___.', ['erdirilmesi :: erdirilmesi,erdirildiği,erdirmek', 'tahsil edilir :: tahsil edilir,tahsil etti,tahsil edelim'], null, { a: 'Aboneliğin süresinden önce sona erdirilmesi hâlinde kalan ayların ücretinin yarısı tahsil edilir.' }),
      I('dictation', 'Write the final advice. // Schreib den letzten Rat. // Napiši posljednji savjet.', 'Anlamadığınız bir madde varsa sorun; cevap alamıyorsanız imzalamayın.|Anlamadığınız bir madde varsa sorun, cevap alamıyorsanız imzalamayın.', { a: 'Anlamadığınız bir madde varsa sorun; cevap alamıyorsanız imzalamayın.' }),
    ],
  },
  5: {
    i: 'Writing: drafting clear contract clauses with formal conditional structures. // Schreiben: Vertragsklauseln entwerfen. // Pisanje: sastavljanje ugovornih klauzula.',
    v: [
      n('tadil', 'amendment|modification (formal) // die Änderung // izmjena|amandman', { reg: 'formal' }),
      ph('ek protokol', 'additional protocol|addendum // das Zusatzprotokoll // dodatni protokol|aneks'),
      n('senet', 'promissory note|deed|bond // der Schuldschein|die Urkunde // mjenica|isprava'),
    ],
    s: [
      s('Sözleşmede yapılacak her tadil yazılı olmalıdır.', 'Every amendment to the contract must be in writing. // Jede Änderung schriftlich. // Svaka izmjena ugovora mora biti pismena.', 'tadil'),
      s('Yeni kira bedeli bir ek protokolle belirlendi.', 'The new rent was set in an addendum. // Per Zusatzprotokoll. // Nova kirija utvrđena je aneksom.', 'ek protokolle'),
      s('Borcu için alacaklıya bir senet imzaladı.', 'He signed a promissory note to the creditor for his debt. // Er unterschrieb einen Schuldschein. // Za dug je povjeriocu potpisao mjenicu.', 'senet'),
    ],
    x: [
      C('correct_sentence_selection', 'Which clause is clearest and most formal? // Welche Klausel ist am klarsten? // Koja klauzula je najjasnija?', ['Teslim tarihinin aşılması hâlinde yüklenici, geciken her gün için toplam bedelin binde biri oranında ceza öder.', 'Eğer iş gecikirse biraz ceza öder herhalde.', 'Teslim tarihinin aşılması takdirde hâlinde ceza.'], 0),
      I('sentence_transformation', 'Make it a contract clause: Eğer müşteri ödemeyi yapmazsa, iş durdurulur. → Müşterinin ödemeyi … iş durdurulur. // Als Klausel. // Kao klauzula.', 'yapmaması hâlinde|yapmaması durumunda|Müşterinin ödemeyi yapmaması hâlinde iş durdurulur.'),
      O('sentence_ordering', 'Order the clause logically. // Ordne die Klausel. // Poredaj klauzulu.', 'Madde 7 – Gizlilik: || Taraflar, işbu sözleşme kapsamında öğrendikleri bilgileri üçüncü kişilerle paylaşamaz. || Bu yükümlülük, sözleşmenin sona ermesinden sonra iki yıl daha devam eder. || Aksi hâlde doğacak zararlardan ihlali yapan taraf sorumludur.'),
      W('essay', 'Draft four clauses (130–160 words) for a (fictional) freelance translation contract: deadline and late delivery, payment and late payment, revisions, and confidentiality. Use at least four different formal conditional structures. // Vier Klauseln für einen Übersetzungsvertrag. // Četiri klauzule za ugovor o prevođenju.', 130, 160, '(Kurgusal sözleşme örneği)\n\nMadde 1 – Teslim: Çevirmen, metnin çevirisini 15 Mart tarihine kadar teslim etmekle yükümlüdür. Teslim tarihinin çevirmenin kusuru nedeniyle aşılması hâlinde, geciken her gün için toplam bedelin yüzde biri oranında indirim yapılır.\n\nMadde 2 – Ödeme: Ücret, çevirinin teslim edilmesini müteakip on gün içinde ödenir. Ödemenin süresinde yapılmadığı takdirde müşteri, gecikme faizi ödemekle yükümlüdür.\n\nMadde 3 – Düzeltmeler: Çevirmen, teslimden itibaren on dört gün içinde bildirilmesi kaydıyla, iki tura kadar düzeltmeyi ücretsiz yapar. Kaynak metinde değişiklik yapılmadıkça ek düzeltmeler ayrıca ücretlendirilmez.\n\nMadde 4 – Gizlilik: Taraflar, işbu sözleşme kapsamında edindikleri bilgileri üçüncü kişilerle paylaşamaz. Aksi hâlde doğacak her türlü zarardan ihlali gerçekleştiren taraf sorumludur.', ['four clauses // vier Klauseln // četiri klauzule', 'four conditional structures // vier Bedingungsstrukturen // četiri strukture', 'precise wording // präzise // precizno'], { rubric: ['formality', 'grammar', 'clarity', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: a freelance designer and a client negotiate the terms of a project – advance payment, revisions and deadlines. // Dialog: Verhandlung über Projektbedingungen. // Dijalog: pregovori o uslovima projekta.',
    v: [
      n('avans', 'advance (payment) // der Vorschuss // avans'),
      n('revizyon', 'revision // die Überarbeitung // revizija|izmjena'),
      ph('teslim tarihi', 'delivery date|deadline // der Liefertermin // rok isporuke'),
    ],
    s: [
      s('İşe başlamadan önce yüzde otuz avans istiyorum.', 'I ask for a thirty per cent advance before starting work. // Ich verlange 30 % Vorschuss. // Prije početka rada tražim avans od trideset posto.', 'avans'),
      s('Fiyata iki revizyon dahil, fazlası ücretli.', 'Two revisions are included in the price; more cost extra. // Zwei Überarbeitungen inklusive. // Cijena uključuje dvije revizije, svaka dodatna se plaća.', 'revizyon'),
      s('Teslim tarihini bir hafta ileri alabilir miyiz?', 'Can we move the deadline forward by a week? // Können wir den Termin vorziehen? // Možemo li pomjeriti rok isporuke sedmicu ranije?', 'Teslim tarihini'),
    ],
    d: dl('Şartları konuşalım // Lass uns über Bedingungen reden // Razgovarajmo o uslovima', 'Fictional: graphic designer Deniz and café owner Bora negotiate a logo and menu design. // Fiktiv: Designerin und Cafébesitzer. // Izmišljeno: dizajnerica i vlasnik kafića.', [
      ['Bora', 'Deniz Hanım, teklifinizi inceledim. Fiyat uygun ama yüzde elli avans biraz fazla değil mi?', 'Ms Deniz, I\'ve looked at your offer. The price is fine, but isn\'t a fifty per cent advance a bit much? // 50 % Vorschuss ist viel. // Gospođo Deniz, pregledao sam vašu ponudu. Cijena je u redu, ali zar nije pedeset posto avansa malo previše?'],
      ['Deniz', 'Anlıyorum. Geçmişte işi teslim ettiğim hâlde ödemesini alamadığım projeler oldu. Ama şöyle yapabiliriz: İlk taslakları beğenmeniz şartıyla yüzde otuz avansla başlarım, kalanı teslimde.', 'I understand. In the past I\'ve had projects where I delivered the work but wasn\'t paid. But we could do this: provided you like the first drafts, I\'ll start with a thirty per cent advance, the rest on delivery. // 30 % unter der Bedingung … // Razumijem. Ranije sam imala projekte gdje sam isporučila posao, a nisam dobila novac. Ali možemo ovako: pod uslovom da vam se svide prve skice, počinjem s trideset posto avansa, ostatak pri isporuci.'],
      ['Bora', 'Bu daha makul. Revizyonlar konusunda ne diyorsunuz? Ortağım çok titizdir, birkaç kez değiştirmek isteyebilir.', 'That\'s more reasonable. What about revisions? My partner is very meticulous; he may want to change things several times. // Mein Partner ist pingelig. // To je razumnije. A revizije? Moj partner je vrlo pedantan, možda će htjeti mijenjati više puta.'],
      ['Deniz', 'Fiyata üç revizyon dahil. Kapsam değişmediği sürece küçük düzeltmeleri saymıyorum. Ama tasarımın tamamen değiştirilmesi hâlinde bunu yeni bir iş olarak değerlendirmem gerekir.', 'Three revisions are included in the price. As long as the scope doesn\'t change, I don\'t count small corrections. But if the design is completely changed, I\'d have to treat it as a new job. // Solange sich der Umfang nicht ändert … // Cijena uključuje tri revizije. Dok god se obim ne mijenja, sitne ispravke ne računam. Ali ako se dizajn potpuno promijeni, to moram smatrati novim poslom.'],
      ['Bora', 'Anlaşılır. Son olarak teslim tarihi: Açılış ayın yirmisinde. Yetişir mi?', 'Understood. Finally, the deadline: the opening is on the twentieth. Will it be ready? // Schaffen Sie es bis zum 20.? // Jasno. Na kraju, rok: otvaranje je dvadesetog. Hoćete li stići?'],
      ['Deniz', 'Geri bildirimlerinizi iki gün içinde vermeniz kaydıyla evet. Aksi hâlde tarihi birlikte yeniden konuşuruz. Bunların hepsini kısa bir sözleşmeye yazalım, olur mu? Yazılı olması ikimizi de korur.', 'Yes, provided you give your feedback within two days. Otherwise we\'ll discuss the date again together. Let\'s put all this in a short contract, shall we? Having it in writing protects us both. // Schriftlich schützt beide. // Da, pod uslovom da povratne informacije date u roku od dva dana. U suprotnom ćemo ponovo razgovarati o datumu. Hajde da sve to stavimo u kratak ugovor? Pismeno nas oboje štiti.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Deniz want an advance? // Warum Vorschuss? // Zašto avans?', ['she has had clients who didn\'t pay // schlechte Erfahrungen // imala je klijente koji nisu platili', 'she needs a new computer // neuer Computer // treba joj novi kompjuter', 'it is the law // Gesetz // to je zakon'], 0),
      C('dialogue_comprehension', 'When would a change count as a new job? // Wann ist es ein neuer Auftrag? // Kad je izmjena novi posao?', ['if the design is changed completely // bei kompletter Änderung // ako se dizajn potpuno promijeni', 'after one revision // nach einer Überarbeitung // nakon jedne revizije', 'never // nie // nikad'], 0),
      K('word_categorization', [['condition // Bedingung // uslov', ['beğenmeniz şartıyla', 'değişmediği sürece', 'değiştirilmesi hâlinde', 'vermeniz kaydıyla']], ['alternative // Alternative // alternativa', ['Aksi hâlde']]]),
      C('speaker_intention', '"Yazılı olması ikimizi de korur." Deniz is… // Deniz … // Deniz…', ['presenting the contract as fair to both sides // als fair für beide // predstavlja ugovor kao pravičan za oboje', 'threatening Bora // droht Bora // prijeti Bori', 'refusing the job // lehnt ab // odbija posao'], 0),
      R('roleplay', 'You rent out a holiday flat. A guest wants to bring a dog and check out late. Negotiate using formal conditionals (-mAk şartıyla, -mAsI hâlinde, aksi hâlde). // Verhandle mit einem Gast. // Pregovaraj s gostom.', [
        ['Misafir', 'Köpeğimi getirebilir miyim? Çok uslu bir köpektir.', 'Can I bring my dog? He\'s very well-behaved. // Darf ich meinen Hund mitbringen? // Mogu li dovesti psa? Vrlo je dobar.'],
        ['Sen', '…', true],
        ['Misafir', 'Bir de son gün akşama kadar kalabilir miyiz?', 'Also, could we stay until the evening on the last day? // Dürfen wir länger bleiben? // Možemo li ostati do večeri posljednji dan?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: aksi hâlde / aksi takdirde, meğerki, yeter ki, olur da … -sA, -sA dahi – from legal to colloquial. // Grammatik: aksi hâlde, meğerki, yeter ki. // Gramatika: aksi hâlde, meğerki, yeter ki.',
    v: [
      v('meğerki', 'conjunction', 'unless (literary/old) // es sei denn (veraltet) // osim ako (zastarjelo)', { reg: 'literary' }),
      ph('aksi hâlde', 'otherwise // andernfalls // u suprotnom'),
      ph('olur da', 'if by any chance // falls zufällig // ako slučajno'),
    ],
    s: [
      s('Bu hak, meğerki taraflar aksini kararlaştırmış olsun, devredilemez.', 'This right cannot be transferred, unless the parties have agreed otherwise. // … es sei denn, die Parteien vereinbaren anderes. // Ovo pravo se ne može prenijeti, osim ako stranke nisu drugačije ugovorile.', 'meğerki'),
      s('Belgeleri bugün getirin; aksi hâlde başvurunuz işleme alınmaz.', 'Bring the documents today; otherwise your application won\'t be processed. // Andernfalls … // Donesite dokumente danas; u suprotnom vaš zahtjev neće biti obrađen.', 'aksi hâlde'),
      s('Olur da yolda kalırsan beni ara.', 'If by any chance you get stuck on the way, call me. // Falls du liegenbleibst … // Ako slučajno ostaneš na putu, nazovi me.', 'Olur da'),
    ],
    g: gn('tr-g-conditional-formal', 'aksi hâlde / aksi takdirde = otherwise (after an instruction or condition): Süresinde itiraz edin; aksi hâlde karar kesinleşir. meğerki + -sIn / -mIş olsun = unless (old, legal or literary): … devredilemez, meğerki taraflar aksini kararlaştırmış olsun. yeter ki + -sIn / -sA = as long as, provided only that (warm, spoken): Gel, yeter ki geç kalma! / Ne istersen yaparım, yeter ki sen mutlu ol. olur da … -sA = if by any chance (spoken): Olur da beni ararlarsa, yokum de. -sA dahi / -sA bile = even if (dahi more formal): Talep edilse dahi bilgi verilmez. // aksi hâlde/takdirde = andernfalls; meğerki + -sIn/-mIş olsun = es sei denn (veraltet, juristisch, literarisch); yeter ki + -sIn/-sA = Hauptsache (umgangssprachlich); olur da … -sA = falls zufällig; -sA dahi/bile = selbst wenn. // aksi hâlde/takdirde = u suprotnom; meğerki + -sIn/-mIş olsun = osim ako (zastarjelo, pravno, književno); yeter ki + -sIn/-sA = samo da (kolokvijalno); olur da … -sA = ako slučajno; -sA dahi/bile = čak i ako.', [
      ['Her şeyi konuşabiliriz, yeter ki sesini yükseltme.', 'We can talk about anything, as long as you don\'t raise your voice. // Hauptsache, du schreist nicht. // Možemo razgovarati o svemu, samo nemoj dizati glas.'],
      ['Talep edilse dahi kişisel veriler üçüncü kişilerle paylaşılmaz.', 'Personal data is not shared with third parties even if requested. // Selbst auf Anfrage nicht. // Lični podaci ne dijele se s trećim licima čak i ako se zatraže.'],
    ]),
    x: [
      K('word_categorization', [['legal / literary // juristisch // pravno', ['meğerki', 'aksi takdirde', '-sA dahi']], ['spoken // gesprochen // govorno', ['yeter ki', 'olur da', '-sA bile']]]),
      Z('multiple_blanks', 'Sana yardım ederim, ___ sen de bana söz ver. · ___ geç kalırsam, beni beklemeyin. · Formu bugün doldurun; ___ hâlde kaydınız silinir.', ['yeter ki :: yeter ki,meğerki,şayet', 'Olur da :: Olur da,Yeter ki,Aksi', 'aksi :: aksi,şayet,olur']),
      I('sentence_transformation', 'Rewrite more formally: Kimse istese bile bilgileri vermeyiz. → Talep edilse … bilgiler verilmez. // Formeller. // Formalnije.', 'dahi|Talep edilse dahi bilgiler verilmez.'),
      C('scenario_decision', 'You are texting a friend about dinner. Which fits? // SMS an einen Freund. // Poruka prijatelju.', ['Ne yemek istersen yaparım, yeter ki gel!', 'Ne yemek istersen yaparım, meğerki gelmiş olasın.', 'Gelmediğin takdirde yemek iptal edilir.'], 0),
      M('word_matching', [['meğerki', 'unless (old) // es sei denn // osim ako'], ['yeter ki', 'as long as // Hauptsache // samo da'], ['olur da … -sA', 'if by chance // falls zufällig // ako slučajno'], ['aksi hâlde', 'otherwise // andernfalls // u suprotnom']]),
    ],
  },
  8: {
    i: 'Culture: handshake deals and paperwork – "söz senettir", trust in the bazaar, and the move to written contracts. // Kultur: Handschlag oder Vertrag. // Kultura: dogovor rukovanjem ili papir.',
    v: [
      ph('sözlü anlaşma', 'verbal agreement // die mündliche Vereinbarung // usmeni dogovor'),
      ph('söz senettir', 'my word is my bond (lit. "a word is a deed") // ein Wort ist ein Wort // data riječ je zakon'),
      n('tüccar', 'merchant|trader // der Händler|Kaufmann // trgovac'),
      n('alacak', 'receivable|money owed to one // die Forderung // potraživanje'),
    ],
    s: [
      s('Yıllarca sözlü anlaşmayla çalıştılar, hiçbir sorun yaşamadılar.', 'For years they worked on a verbal agreement and never had a problem. // Jahrelang mündlich vereinbart. // Godinama su radili na osnovu usmenog dogovora i nikad nisu imali problema.', 'sözlü anlaşmayla'),
      s('Dedem "Söz senettir" der, verdiği sözden asla dönmezdi.', 'My grandfather used to say "A word is a bond" and never went back on his word. // „Ein Wort ist ein Wort.“ // Djed bi govorio „Data riječ je zakon“ i nikad nije pogazio riječ.', 'Söz senettir'),
      s('Kapalıçarşı\'daki eski tüccarlar müşterilerini adlarıyla tanırdı.', 'The old merchants in the Grand Bazaar knew their customers by name. // Die alten Händler kannten ihre Kunden. // Stari trgovci na Kapalıčaršiji poznavali su mušterije po imenu.', 'tüccarlar'),
      s('Şirketin piyasada tahsil edemediği çok fazla alacağı var.', 'The company has a lot of receivables it can\'t collect. // Viele offene Forderungen. // Firma ima mnogo nenaplaćenih potraživanja.', 'alacağı'),
    ],
    c: 'Turkish has a well-known saying, "Söz senettir" – literally "a word is a deed/bond". In traditional commerce – the bazaar, the neighbourhood grocer (bakkal), wholesale markets – many transactions have long rested on personal trust: a handshake, a promise, and the "veresiye defteri", the notebook in which a shopkeeper records what regular customers buy on credit. Historical guild traditions, often associated with the Ahi organisation (Ahilik) of medieval Anatolia, are frequently cited as the roots of a craftsman\'s ethic of honesty and fair dealing. At the same time, modern Turkish business and private life are increasingly paper-based: rental contracts, employment contracts, notarised documents and e-signatures are standard, and many people now say "Söz uçar, yazı kalır" ("Words fly away, writing remains") – a Turkish equivalent of the Latin "verba volant, scripta manent". A useful C1 insight: in negotiations Turks may combine both worlds – building trust personally (tea, small talk, "abi/abla" forms of address) and then saying politely "Bunu bir de yazıya dökelim, ikimiz için de iyi olur" ("Let\'s also put this in writing – it\'s better for both of us"). Bosnian speakers will recognise the same tension between "dogovor na riječ" and "papir", and the Turkish loanword "veresija" (veresiye) in Bosnian. // „Söz senettir“ – „ein Wort ist eine Urkunde“. Im traditionellen Handel (Basar, bakkal, Großmärkte) beruhte vieles auf persönlichem Vertrauen: Handschlag, Versprechen und das „veresiye defteri“, in dem der Händler Käufe auf Kredit notiert. Als Wurzel einer Handwerksethik der Ehrlichkeit wird oft die mittelalterliche anatolische Ahi-Organisation (Ahilik) genannt. Heute sind Verträge, Notarurkunden und e-Signaturen Standard; man sagt auch „Söz uçar, yazı kalır“ (verba volant, scripta manent). In Verhandlungen werden beide Welten verbunden: erst Vertrauen (Tee, Smalltalk, „abi/abla“), dann höflich „Bunu bir de yazıya dökelim, ikimiz için de iyi olur“. Bosnischsprachige kennen dieselbe Spannung und das Lehnwort „veresija“. // „Söz senettir“ – „riječ je isprava“. U tradicionalnoj trgovini (čaršija, bakal, veletržnice) mnogo toga se zasnivalo na ličnom povjerenju: rukovanje, obećanje i „veresiye defteri“, sveska u koju trgovac upisuje kupovinu na veresiju. Kao korijen zanatske etike poštenja često se navodi srednjovjekovna anadolska organizacija Ahi (Ahilik). Danas su ugovori, notarski dokumenti i e-potpisi standard; kaže se i „Söz uçar, yazı kalır“ (verba volant, scripta manent). U pregovorima se oba svijeta spajaju: prvo povjerenje (čaj, ćaskanje, „abi/abla“), zatim učtivo „Bunu bir de yazıya dökelim, ikimiz için de iyi olur“. Bosanskim govornicima poznata je ista napetost između „dogovora na riječ“ i „papira“, kao i riječ „veresija“.',
    x: [
      C('mc_comprehension', 'What is a "veresiye defteri"? // Was ist ein „veresiye defteri“? // Šta je „veresiye defteri“?', ['a notebook recording purchases on credit // Heft für Käufe auf Kredit // sveska kupovine na veresiju', 'a contract with a bank // Bankvertrag // ugovor s bankom', 'a tax form // Steuerformular // poreski obrazac'], 0),
      C('specific_information', 'Which saying expresses the opposite view to "Söz senettir"? // Welcher Spruch sagt das Gegenteil? // Koja izreka kaže suprotno?', ['Söz uçar, yazı kalır.', 'Damlaya damlaya göl olur.', 'Sabreden derviş muradına ermiş.'], 0),
      C('true_false', 'According to the text, modern Turkish business relies only on handshakes. // Nur Handschlag? // Samo rukovanje?', TF, 1),
      C('appropriate_response', 'After a friendly negotiation over tea, how do you politely suggest a written contract? // Wie schlägt man höflich einen Vertrag vor? // Kako učtivo predložiti pismeni ugovor?', ['Bunu bir de yazıya dökelim, ikimiz için de iyi olur.', 'Size güvenmiyorum, sözleşme yapacağız.', 'Avukatım sizi arayacak.'], 0),
      W('open_question', 'Handshake or written contract? Describe (80–100 words) a situation where you would rely on a verbal agreement and one where you would insist on paperwork. Use at least two formal conditionals. // Handschlag oder Vertrag? // Rukovanje ili ugovor?', 80, 100, 'Bence küçük ve tekrar eden işlerde sözlü anlaşma yeterli olabilir. Örneğin yıllardır tanıdığım bir komşum arabamı yıkamak için yardım isterse, yazılı bir şey istemem. Ancak kira, iş ya da büyük bir alışveriş söz konusuysa mutlaka yazılı sözleşme isterim. Çünkü bir sorun çıkması hâlinde neyin konuşulduğunu kanıtlamak çok zor olur. Ayrıca taraflar iyi niyetli olsa bile insanlar zamanla ayrıntıları farklı hatırlayabilir. Yazılı sözleşme, güvensizlik değil, aksine güveni koruma yöntemidir.', ['two situations // zwei Situationen // dvije situacije', 'two conditionals // zwei Bedingungen // dva uslova']),
    ],
  },
  9: {
    i: 'Speaking: explaining a contract clause to someone else – rephrasing formal conditions in everyday Turkish. // Sprechen: eine Klausel erklären. // Govor: objasniti klauzulu.',
    v: [
      ph('tapu devri', 'transfer of title deed // die Eigentumsübertragung (Grundbuch) // prenos vlasništva (tapije)'),
      n('emlak', 'real estate|property // die Immobilien // nekretnine'),
      n('ortaklık', 'partnership // die Partnerschaft|Teilhaberschaft // partnerstvo|ortakluk'),
    ],
    s: [
      s('Tapu devri için iki tarafın da tapu müdürlüğünde hazır bulunması gerekiyor.', 'Both parties must be present at the land registry for the title transfer. // Beide Parteien müssen anwesend sein. // Za prenos vlasništva obje strane moraju biti prisutne u katastru.', 'Tapu devri'),
      s('Emlak fiyatları son yıllarda çok değişti.', 'Property prices have changed a lot in recent years. // Immobilienpreise haben sich verändert. // Cijene nekretnina mnogo su se promijenile posljednjih godina.', 'Emlak'),
      s('İki arkadaş yirmi yıllık ortaklıklarını dostça sona erdirdi.', 'The two friends ended their twenty-year partnership amicably. // Sie beendeten ihre Partnerschaft. // Dva prijatelja su prijateljski okončala dvadesetogodišnje partnerstvo.', 'ortaklıklarını'),
    ],
    x: [
      P('presentation', { q: 'Your uncle is about to sign this (fictional) clause. Explain it to him in plain Turkish (about 60 seconds) and point out the risk: "Alıcının kalan bedeli tapu devrini müteakip altı ay içinde ödememesi hâlinde, ödenmiş tutarlar cezai şart olarak satıcıda kalır ve satış kendiliğinden hükümsüz hâle gelir." // Erkläre die Klausel. // Objasni klauzulu.', m: 'Amca, bu madde şunu söylüyor: Tapuyu senin adına devrettikten sonra kalan parayı altı ay içinde ödemen gerekiyor. Eğer ödeyemezsen, o zamana kadar ödediğin bütün para satıcıda kalıyor; yani geri alamıyorsun. Üstelik satış da kendiliğinden iptal oluyor, ev sana ait olmuyor. Bu çok ağır bir şart. Bence imzalamadan önce süreyi uzatmayı ya da en azından ödediğin paranın bir kısmının iade edilmesini istemelisin. Bir de mutlaka bir avukata okut.', e: ['tapu', 'altı ay', 'ödeyemezsen', 'geri alamıyorsun', 'iptal'] }),
      C('correct_sentence_selection', 'Best plain version of "İşbu ortaklıktan çekilmek isteyen ortak, bu talebini en az üç ay önceden yazılı olarak bildirmek kaydıyla ortaklıktan ayrılabilir." // Beste einfache Version? // Najbolja jednostavna verzija?', ['Ortaklıktan ayrılmak isteyen kişi, bunu en az üç ay önceden yazılı olarak haber vermek şartıyla ayrılabilir.', 'Ortak üç ay sonra ayrılmak zorundadır.', 'Hiçbir ortak ayrılamaz.'], 0),
      P('read_aloud', { t: 'Alıcının kalan bedeli tapu devrini müteakip altı ay içinde ödememesi hâlinde, ödenmiş tutarlar cezai şart olarak satıcıda kalır.' }),
      R('guided_conversation', 'A friend shows you this gym-contract clause: "Üyeliğin ilk altı ay içinde sona erdirilmesi hâlinde kalan ayların ücretinin tamamı tahsil edilir." Explain it and discuss options. // Erkläre die Fitnessklausel. // Objasni klauzulu teretane.', [
        ['Arkadaş', 'Bu ne demek? İki ay sonra bırakırsam ne olur?', 'What does this mean? What happens if I quit after two months? // Was, wenn ich nach zwei Monaten aufhöre? // Šta ovo znači? Šta ako odustanem nakon dva mjeseca?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki sence imzalamalı mıyım?', 'So do you think I should sign? // Soll ich unterschreiben? // Misliš li da trebam potpisati?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: contract vocabulary and formal conditionals from legal to colloquial. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Söz uçar, yazı kalır.', 'Words fly away, writing remains. // Worte verfliegen, Geschriebenes bleibt. // Riječi odlete, pisano ostaje.', 'kalır'),
    ],
    x: [
      Z('multiple_blanks', 'Ödeme yapılmadığı ___ faiz işler. · Yazılı izin alın___ daire kiralanamaz. · Önceden haber vermek ___ kedi beslenebilir.', ['takdirde :: takdirde,sürece,şartıyla', 'madıkça :: madıkça,ınca,arak', 'şartıyla :: şartıyla,takdirde,hâlinde']),
      M('word_matching', [['avans', 'advance payment // Vorschuss // avans'], ['temerrüt', 'default // Verzug // docnja'], ['tadil', 'amendment // Änderung // izmjena'], ['alacaklı', 'creditor // Gläubiger // povjerilac'], ['sözlü anlaşma', 'verbal agreement // mündliche Vereinbarung // usmeni dogovor']]),
      C('reverse_translation', 'As long as you follow the rules, there is no problem. // Solange Sie die Regeln befolgen … // Dok god poštujete pravila, nema problema.', ['Kurallara uyduğunuz sürece sorun yok.', 'Kurallara uyduğunuz takdirde hâlinde sorun yok.', 'Kurallara uymadıkça sorun yok.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Söz uçar, yazı kalır.|Söz uçar yazı kalır.', { a: 'Söz uçar, yazı kalır.' }),
      C('listen_select', 'What will happen if the tenant leaves early? // Was passiert bei frühem Auszug? // Šta ako zakupac ranije ode?', ['he loses one month\'s deposit // er verliert eine Monatskaution // gubi depozit od jednog mjeseca', 'nothing // nichts // ništa', 'he pays a year\'s rent // ein Jahr Miete // plaća kiriju za godinu'], 0, { a: 'Kiracının sözleşme süresi dolmadan evi boşaltması hâlinde, depozitonun bir aylık kısmı cezai şart olarak kiraya verende kalır.' }),
      W('argument', 'Write an opinion piece (150–180 words): "Automatic renewal clauses in subscriptions should be banned." Present both sides fairly, use at least four formal conditional structures, and give your conclusion. // Meinungsbeitrag zu automatischer Verlängerung. // Mišljenje o automatskom produženju.', 150, 180, 'Abonelik sözleşmelerindeki otomatik yenileme maddeleri, tüketiciler ile şirketler arasında sık sık tartışma konusu oluyor.\n\nBu maddeleri savunanlar, hizmetin kesintisiz devam etmesinin tüketicinin de yararına olduğunu ileri sürüyor. Onlara göre, kullanıcı süre bitiminden önce iptal talebinde bulunduğu takdirde zaten hiçbir sorun yaşanmıyor. Ayrıca şirketler, önceden haber vermek kaydıyla bu uygulamanın şeffaf olduğunu vurguluyor.\n\nEleştirenler ise farklı düşünüyor. Pek çok kişi, sözleşmeyi imzalarken bu ayrıntıyı fark etmiyor; kartından para çekilmediği sürece aboneliğin yenilendiğini bile bilmiyor. Hatırlatma yapılmaması hâlinde tüketici, kullanmadığı bir hizmet için aylarca ödeme yapabiliyor.\n\nBence otomatik yenilemenin tamamen yasaklanması gerekmiyor; ancak şirketlerin yenilemeden en az bir hafta önce açık bir hatırlatma göndermesi zorunlu olmalı. Aksi hâlde bu maddeler, tüketicinin dikkatsizliğinden kazanç sağlayan bir araca dönüşüyor.', ['both sides // beide Seiten // obje strane', 'four conditionals // vier Bedingungen // četiri uslova', 'conclusion // Schluss // zaključak'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
