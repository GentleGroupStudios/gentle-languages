// B2 c35 Ponavljanje B2 – B2 review (all texts invented and marked)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Review: passive with biti and se, passive participles. // Wiederholung: Passiv mit biti und se, Passivpartizipien. // Tekrar: biti ve se ile edilgen, edilgen ortaçlar.',
    r: 'izgradjen',
    v: [
      v('obnovljen', 'adjective', 'renovated|restored // renoviert|wiederaufgebaut // yenilenmiş|restore edilmiş', { f: { f: 'obnovljena', n: 'obnovljeno' } }),
    ],
    s: [
      s('Zgrada je izgrađena krajem devetnaestog stoljeća, a obnovljena prije nekoliko godina.', 'The building was built at the end of the nineteenth century and renovated a few years ago. // Das Gebäude wurde Ende des 19. Jahrhunderts gebaut und vor einigen Jahren renoviert. // Bina on dokuzuncu yüzyılın sonunda inşa edildi, birkaç yıl önce de yenilendi.', 'izgrađena'),
      s('Odluka je donesena jednoglasno, ali još nije objavljena.', 'The decision was made unanimously but has not yet been published. // Die Entscheidung wurde einstimmig getroffen, aber noch nicht veröffentlicht. // Karar oybirliğiyle alındı ama henüz yayımlanmadı.', 'donesena'),
    ],
    g: gn('bs-g-passive-biti', 'Summary: biti + passive participle (Most je obnovljen; Zakon će biti usvojen) focuses on the result or a formal process; se-passive (Most se obnavlja; Ovdje se ne puši) on the ongoing process or general rules; active with an agent is often clearer (Općina je obnovila most). Participles agree in gender and number: izgrađen/izgrađena/izgrađeno/izgrađeni. In news and official texts, the agent is added with od strane only sparingly – prefer the active. // Zusammenfassung: biti-Passiv (Ergebnis), se-Passiv (Prozess, Regeln), Aktiv oft klarer; Partizip kongruiert; „od strane“ sparsam. // Özet: biti edilgeni (sonuç), se edilgeni (süreç, kurallar), etken çoğu zaman daha açık; ortaç uyum gösterir; “od strane” az kullanılmalı.',
      [['Stari most je srušen 1993., a obnovljen je i ponovo otvoren 2004. godine.', 'The Old Bridge was destroyed in 1993 and was rebuilt and reopened in 2004. // Die Alte Brücke wurde 1993 zerstört und 2004 wiederaufgebaut und eröffnet. // Eski Köprü 1993’te yıkıldı, 2004’te yeniden inşa edilip açıldı.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Passive (biti): “Općina je zatvorila park.” → Park … // Passiv: // Edilgen:', 'Park je zatvoren.'),
      I('sentence_transformation', 'se-passive: “Ljudi ovdje prave najbolje pite.” → Ovdje se … // se-Passiv: // se edilgeni:', 'Ovdje se prave najbolje pite.'),
      Z('fill_blank', 'Pjesme su ___ (napisati) prije pedeset godina. :: napisane,napisani,napisana', ['napisane'], 'The poems were written fifty years ago. // Die Gedichte wurden vor fünfzig Jahren geschrieben. // Şiirler elli yıl önce yazıldı.'),
      C('correct_sentence_selection', 'Which sentence sounds most natural in a news report? // Welcher Satz klingt in einer Nachricht am natürlichsten? // Haberde en doğal hangisi?', ['Općina je juče usvojila novi budžet.', 'Od strane općine je od strane vijeća usvojen budžet.', 'Budžet se usvojio od strane općine juče od vijeća.'], 0),
    ],
  },
  2: {
    i: 'Review: verbal adverbs present and past (radeći, uradivši). // Wiederholung: Verbaladverbien. // Tekrar: zarf-fiiller.',
    v: [
      v('ne rekavši ni riječ', 'phrase', 'without saying a word // ohne ein Wort zu sagen // tek kelime etmeden', { reg: 'literary' }),
    ],
    s: [
      s('Ne rekavši ni riječ, ustao je i izašao iz sale.', 'Without saying a word, he stood up and left the hall. // Ohne ein Wort zu sagen, stand er auf und verließ den Saal. // Tek kelime etmeden kalktı ve salondan çıktı.', 'Ne rekavši'),
      s('Čitajući njena pisma, shvatio sam koliko malo sam je poznavao.', 'Reading her letters, I realised how little I had known her. // Beim Lesen ihrer Briefe begriff ich, wie wenig ich sie gekannt hatte. // Mektuplarını okurken onu ne kadar az tanıdığımı anladım.', 'Čitajući'),
    ],
    g: gn('bs-g-verbal-adverb-past', 'Verbal adverb present (-ući/-jući, imperfective): simultaneous action – Čitajući pisma, plakala je. Verbal adverb past (-vši/-avši, perfective): action completed before the main one – Završivši posao, otišao je kući. Both need the same subject as the main clause (*Ušavši u sobu, telefon je zazvonio is wrong). Style: both are typical of written and formal language; in speech use kad/dok/nakon što clauses. // Verbaladverb Präsens = gleichzeitig; Präteritum (-vši) = vorzeitig; gleiches Subjekt nötig; eher schriftlich. // Şimdiki zarf-fiil = eşzamanlı; geçmiş (-vši) = önce; aynı özne gerekli; daha çok yazı dili.',
      [['Završivši studij, vratila se u rodni grad.', 'Having finished her studies, she returned to her home town. // Nach dem Studium kehrte sie in ihre Heimatstadt zurück. // Okulu bitirdikten sonra memleketine döndü.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Verbal adverb past: “Nakon što je pročitao pismo, nazvao je sestru.” → … pismo, nazvao je sestru. // Verbaladverb: // Zarf-fiil:', 'Pročitavši pismo, nazvao je sestru.'),
      I('sentence_transformation', 'Spoken style: “Slušajući radio, kuhala je ručak.” → Dok je …, … // Gesprochen: // Konuşma dili:', 'Dok je slušala radio, kuhala je ručak.'),
      C('correct_sentence_selection', 'Which sentence is correct (same subject)? // Welcher Satz ist korrekt (gleiches Subjekt)? // Hangisi doğru (aynı özne)?', ['Ušavši u sobu, ugledala je stari klavir.', 'Ušavši u sobu, telefon je zazvonio.', 'Ušavši u sobu, kiša je počela.'], 0),
      K('word_categorization', [['simultaneous (-ući) // gleichzeitig // eşzamanlı', ['čitajući', 'pjevajući', 'radeći']], ['before (-vši) // vorzeitig // önce', ['pročitavši', 'otpjevavši', 'uradivši']]]),
    ],
  },
  3: {
    i: 'Review: past tenses in narration – perfect, pluperfect, historical present, aorist. // Wiederholung: Vergangenheitstempora beim Erzählen. // Tekrar: anlatımda geçmiş zamanlar.',
    s: [
      s('Kad smo stigli na aerodrom, naš let je već bio otkazan.', 'When we got to the airport, our flight had already been cancelled. // Als wir am Flughafen ankamen, war unser Flug schon gestrichen. // Havaalanına vardığımızda uçuşumuz çoktan iptal edilmişti.', 'bio otkazan'),
      s('Sjedim ja tako u čekaonici, kad odjednom uđe moj stari profesor.', 'So there I am, sitting in the waiting room, when suddenly in walks my old professor. // Ich sitze also im Wartezimmer, da kommt plötzlich mein alter Professor herein. // Bekleme salonunda öyle oturuyorum, birden eski hocam içeri giriyor.', 'Sjedim', { reg: 'informal' }),
    ],
    g: gn('bs-g-aorist-recognition', 'Narrative toolbox: perfect = main past tense (Bio sam, vidio sam); pluperfect = earlier past (… voz je već bio otišao); historical present = vividness at the climax (I tako ja sjedim …); aorist = quick, completed actions in literature and some fixed spoken forms (uđe, reče, Odoh!); imperfect = literary background (bijaše). In your own B2 writing use mostly the perfect, add pluperfect for clear sequence and present for vivid moments; recognise aorist and imperfect when reading. // Erzählen: Perfekt als Haupttempus, Plusquamperfekt für Vorzeitigkeit, historisches Präsens für Lebendigkeit, Aorist/Imperfekt erkennen. // Anlatım: ana zaman perfect, öncelik için pluperfect, canlılık için tarihî şimdiki zaman, aorist/imperfekti tanıyın.',
      [['Bilo je kasno. Svi su već bili otišli, a ja sam ostala sama s porukom koju nisam razumjela.', 'It was late. Everyone had already left, and I was left alone with a message I didn’t understand. // Es war spät. Alle waren schon gegangen, und ich blieb allein mit einer Nachricht, die ich nicht verstand. // Geç olmuştu. Herkes çoktan gitmişti, ben de anlamadığım bir mesajla yalnız kaldım.']]),
    xa: 'o0 t1',
    x: [
      C('tense_selection', 'Kad sam ušla, film je već ___.', ['bio počeo', 'počinje', 'počne'], 0),
      M('word_matching', [['uđe (aorist)', 'ušao je'], ['bijaše (imperfekt)', 'bio je'], ['bio je otišao (pluskvamperfekt)', 'otišao je ranije'], ['sjedim (historijski prezent)', 'sjedio sam']]),
      W('short_message', 'Tell a short anecdote (80–100 words) about a surprising meeting. Use the perfect, at least one pluperfect and switch to the historical present at the climax. // Erzähle eine Anekdote (80–100 Wörter). // Kısa bir anı anlatın (80–100 kelime).', 80, 100,
        'Prošlog ljeta putovala sam vozom iz Sarajeva u Mostar. Bila sam umorna jer nisam spavala cijelu noć – kasno sam bila završila jedan projekat. Sjela sam do prozora i zaspala. I tako ja spavam, kad me neko lagano dodirne po ramenu. Otvorim oči, a ispred mene stoji moja učiteljica iz osnovne škole! Nisam je bila vidjela dvadeset godina. Prepoznala me po pjegama, kaže. Ostatak puta smo pričale i smijale se, a Mostar je stigao prebrzo.',
        ck2('Perfect + pluperfect + historical present. // Perfekt + Plusquamperfekt + historisches Präsens. // Perfect + pluperfect + tarihî şimdiki zaman.', 'len')),
    ],
  },
  4: {
    i: 'Read a long (invented) feature article about the last coppersmith of an old street. // Lies eine lange (erfundene) Reportage. // Uzun (uydurma) bir röportaj yazısı okuyun.',
    r: 'zanatlija kazandzija segrt majstor',
    v: [
      n('reportaža', 'f', 'reportaže', 'feature article|reportage // die Reportage // röportaj yazısı'),
      n('bakar', 'm', null, 'copper // das Kupfer // bakır'),
      n('nasljednik', 'm', 'nasljednici', 'successor|heir // der Nachfolger|Erbe // varis|halef', { n: 'Feminine: nasljednica. // Weiblich: nasljednica. // Dişil: nasljednica.' }),
    ],
    rd: rd2('Posljednji udarac čekića', 'news',
      'Ovo je izmišljena reportaža. Ulica, likovi i događaji su izmišljeni.\n\nU šest ujutro ulica je još prazna. Turisti spavaju, kafane su zatvorene, a jedini zvuk je ritmično kucanje čekića iz male radnje na uglu. Tu, kao i svako jutro posljednjih pedeset godina, sjedi majstor Hamdija.\n\n„Došao sam ovdje kao šegrt, imao sam četrnaest godina“, kaže, ne prestajući raditi. „Moj majstor me prvu godinu nije pustio ni da dotaknem bakar. Gledao sam i čistio. Tek kad sam bio naučio strpljenje, dobio sam čekić.“\n\nNekada je u ovoj ulici bilo desetak kazandžijskih radnji. Danas je Hamdijina posljednja. Ostale su zatvorene ili pretvorene u suvenirnice u kojima se, kako kaže, „prodaje bakar napravljen bog zna gdje“.\n\nRadeći polahko i precizno, Hamdija za jedan veliki ibrik treba nekoliko dana. Kupci su uglavnom stranci i ljudi iz dijaspore, koji žele „nešto pravo“ za uspomenu. Domaći ljudi, priznaje, rijetko kupuju – „skupo je, a ima i jeftinijeg“.\n\nNajveća briga mu nije novac, nego nasljednik. Prije nekoliko godina imao je šegrta, mladića iz susjedstva, ali on je, završivši zanat, otišao raditi u Austriju. „Ne zamjeram mu“, kaže Hamdija tiho. „Od ovoga se teško živi.“\n\nPrije dvije godine u radnju je ušla studentica dizajna, Hana. Ostala je cijeli dan, gledajući kako radi. Sutradan je došla ponovo. Danas dva puta sedmično sjedi pored njega i uči. „Ne znam da li će ona biti nasljednica“, kaže Hamdija, „ali znam da nisam posljednji koji zna kako se ovo radi. I to mi je dosta.“\n\nKad smo izlazili, ulica se već bila napunila ljudima. Kucanje čekića utapalo se u buci, ali – ako ste znali slušati – još se čulo.',
      [['ritmičan', 'rhythmic // rhythmisch // ritmik'], ['ibrik', 'ewer|coffee pot (copper) // die Kanne (Kupfer) // ibrik'], ['zamjerati', 'to hold against // verübeln // kusur bulmak|gücenmek'], ['utapati se', 'to drown|be drowned out // untergehen // boğulmak (seste)'], ['suvenirnica', 'souvenir shop // der Souvenirladen // hediyelik eşya dükkânı']],
      [
        qi('Koja je glavna tema reportaže?', ['opstanak starog zanata i pitanje nasljednika', 'turizam i suveniri', 'život u Austriji'], 0),
        qs('Koliko godina je Hamdija imao kad je počeo kao šegrt?', ['četrnaest', 'dvadeset', 'pedeset'], 0),
        qm('Zašto je šegrt otišao u Austriju?', ['jer se od zanata teško živi', 'jer se posvađao s majstorom', 'jer je zanat bio prelagan'], 0),
        qt('Hamdija je ljut na svog bivšeg šegrta.', 1),
        qv('Rečenica „Kucanje čekića utapalo se u buci“ znači da …', ['se zvuk čekića teško čuo od buke', 'je čekić pao u vodu', 'je radnja zatvorena'], 0),
      ]),
    x: [
      M('match_headings', [['Jutro u praznoj ulici', 'prvi pasus'], ['Kako je postao majstor', 'drugi pasus'], ['Nekad i sad', 'treći pasus'], ['Nova nada', 'šesti pasus']]),
      K('word_categorization', [['verbal adverbs // Verbaladverbien // zarf-fiiller', ['ne prestajući', 'radeći', 'završivši', 'gledajući']], ['pluperfect // Plusquamperfekt // pluperfect', ['bio naučio', 'bila napunila']]]),
      C('main_idea', 'What gives Hamdija peace at the end? // Was beruhigt Hamdija am Ende? // Sonunda Hamdija’yı ne rahatlatıyor?', ['knowing that his knowledge is passed on // zu wissen, dass sein Wissen weitergegeben wird // bilgisinin aktarıldığını bilmek', 'earning more money // mehr Geld verdienen // daha çok para kazanmak', 'closing the shop // den Laden schließen // dükkânı kapatmak'], 0),
    ],
  },
  5: {
    i: 'Listen to an excerpt from an (invented) radio documentary about a river. // Hör einen Ausschnitt aus einer (erfundenen) Radiodokumentation. // (Uydurma) bir radyo belgeselinden bir parça dinleyin.',
    r: 'dokumentarac svjedocanstvo',
    v: [
      n('radio-dokumentarac', 'm', 'radio-dokumentarci', 'radio documentary // die Radiodokumentation // radyo belgeseli'),
      n('sugovornik', 'm', 'sugovornici', 'interviewee|interlocutor // der Gesprächspartner // sohbet ortağı|konuşulan kişi', { n: 'Feminine: sugovornica. // Weiblich: sugovornica. // Dişil: sugovornica.' }),
    ],
    s: [
      s('Naši sugovornici pamte rijeku kakva je bila prije pedeset godina.', 'Our interviewees remember the river as it was fifty years ago. // Unsere Gesprächspartner erinnern sich an den Fluss vor fünfzig Jahren. // Konuştuğumuz kişiler nehri elli yıl önceki hâliyle hatırlıyor.', 'sugovornici'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What has changed, according to the interviewees? // Was hat sich laut den Befragten geändert? // Konuşulan kişilere göre ne değişti?', ['there is less water and fewer fish, but the river has become cleaner recently // weniger Wasser und Fische, aber zuletzt sauberer // daha az su ve balık var ama son zamanlarda nehir temizlendi', 'nothing at all // gar nichts // hiçbir şey', 'the river has disappeared // der Fluss ist verschwunden // nehir kayboldu'], 0, { i: LISTEN, a: 'Ovo je izmišljen radio-dokumentarac. Narator: Rijeka teče kroz grad stotinama godina. Ali naši sugovornici kažu da nije ista. Starac Ibro: Kad sam bio dijete, ljeti smo skakali s mosta, a ribe je bilo toliko da smo ih hvatali rukama. Narator: Danas je vode ljeti manje, a ribe rijetko ko vidi. Ipak, ima i dobrih vijesti. Aktivistica Ena: Prije deset godina rijeka je bila puna smeća. Organizovali smo akcije čišćenja, i sad se ponovo mogu vidjeti čaplje. Nije savršeno, ali je bolje.' }),
      C('speaker_intention', 'Why does the narrator say “Ipak, ima i dobrih vijesti”? // Warum sagt der Erzähler das? // Anlatıcı bunu neden söylüyor?', ['to balance the negative picture // um das negative Bild auszugleichen // olumsuz tabloyu dengelemek için', 'to end the programme // um die Sendung zu beenden // programı bitirmek için', 'to advertise fishing // um für Angeln zu werben // balıkçılığı tanıtmak için'], 0, { a: 'Ipak, ima i dobrih vijesti.' }),
      C('listen_select', 'What can be seen again on the river? // Was sieht man wieder am Fluss? // Nehirde yeniden ne görülüyor?', ['herons // Reiher // balıkçıllar', 'boats // Boote // tekneler', 'bears // Bären // ayılar'], 0, { a: 'Sad se ponovo mogu vidjeti čaplje.' }),
      I('listen_type', I2.listen, 'Nije savršeno, ali je bolje.', { a: 'Nije savršeno, ali je bolje.' }),
    ],
  },
  6: {
    i: 'A formal negotiation: residents and a (fictional) investor. // Eine formelle Verhandlung: Anwohner und ein (fiktiver) Investor. // Resmî bir müzakere: sakinler ve (kurgusal) bir yatırımcı.',
    r: 'investitor zahtjev prijedlog-b1 kompromis',
    v: [
      n('kontraprijedlog', 'm', 'kontraprijedlozi', 'counter-proposal // der Gegenvorschlag // karşı öneri'),
      v('uzeti u obzir', 'phrase', 'to take into account // berücksichtigen // dikkate almak', { reg: 'formal' }),
    ],
    d: dl('Pregovori // Verhandlungen // Müzakereler', 'A representative of residents, Mrs Đulić, and an investor, Mr Tanović, discuss a planned building next to a park. All invented. // Anwohnervertreterin und Investor. Erfunden. // Sakinler temsilcisi ve yatırımcı. Uydurma.', [
      ['Tanović', 'Hvala što ste došli. Naš projekat predviđa stambenu zgradu sa sedam spratova i podzemnu garažu.', 'Thank you for coming. Our project envisages a seven-storey residential building with an underground car park. // Danke fürs Kommen. Unser Projekt sieht ein siebenstöckiges Wohnhaus mit Tiefgarage vor. // Geldiğiniz için teşekkürler. Projemiz yedi katlı bir konut binası ve yeraltı otoparkı öngörüyor.'],
      ['Đulić', 'Razumijemo potrebu za stanovima. Međutim, stanari su zabrinuti da će zgrada zakloniti park i da će se izgubiti dio zelene površine.', 'We understand the need for flats. However, residents are concerned that the building will overshadow the park and part of the green space will be lost. // Wir verstehen den Bedarf. Die Anwohner befürchten jedoch, dass das Gebäude den Park verschattet und Grünfläche verloren geht. // Konut ihtiyacını anlıyoruz. Ancak sakinler binanın parkı gölgede bırakacağından ve yeşil alanın bir kısmının kaybolacağından endişeli.'],
      ['Tanović', 'Te primjedbe ćemo uzeti u obzir. Šta konkretno predlažete?', 'We will take those objections into account. What exactly do you propose? // Wir berücksichtigen diese Einwände. Was schlagen Sie konkret vor? // Bu itirazları dikkate alacağız. Somut olarak ne öneriyorsunuz?'],
      ['Đulić', 'Naš kontraprijedlog je zgrada s pet spratova, pomjerena deset metara od parka, i javno igralište koje bi finansirao investitor.', 'Our counter-proposal is a five-storey building, moved ten metres away from the park, and a public playground financed by the investor. // Unser Gegenvorschlag: fünf Stockwerke, zehn Meter vom Park abgerückt, und ein öffentlicher Spielplatz, vom Investor finanziert. // Karşı önerimiz beş katlı, parktan on metre uzağa çekilmiş bir bina ve yatırımcının finanse edeceği bir oyun alanı.'],
      ['Tanović', 'Pet spratova bi projekat učinilo neisplativim. Mogli bismo pristati na šest, uz igralište i pomjeranje zgrade.', 'Five storeys would make the project unprofitable. We could agree to six, with the playground and moving the building. // Fünf Stockwerke wären unrentabel. Sechs könnten wir akzeptieren, mit Spielplatz und Verschiebung. // Beş kat projeyi kârsız kılar. Oyun alanı ve binanın kaydırılmasıyla altıyı kabul edebiliriz.'],
      ['Đulić', 'To je korak naprijed. Prenijet ću prijedlog stanarima i odgovor Vam dostaviti pismeno do kraja sedmice.', 'That is a step forward. I will pass the proposal on to the residents and send you our answer in writing by the end of the week. // Das ist ein Fortschritt. Ich gebe den Vorschlag weiter und antworte bis Ende der Woche schriftlich. // Bu ileriye doğru bir adım. Öneriyi sakinlere ileteceğim ve hafta sonuna kadar yazılı yanıt vereceğim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the compromise on the table? // Welcher Kompromiss liegt auf dem Tisch? // Masadaki uzlaşma ne?', ['six storeys, moved away from the park, plus a playground // sechs Stockwerke, abgerückt, plus Spielplatz // altı kat, parktan uzak, artı oyun alanı', 'seven storeys and nothing else // sieben Stockwerke ohne Zusätze // yedi kat, başka bir şey yok', 'no building at all // gar kein Gebäude // hiç bina yok'], 0),
      C('dialogue_comprehension', 'How does Mrs Đulić end the meeting? // Wie beendet Frau Đulić das Treffen? // Bayan Đulić toplantıyı nasıl bitiriyor?', ['she promises a written answer after consulting residents // sie verspricht nach Rücksprache eine schriftliche Antwort // sakinlere danıştıktan sonra yazılı yanıt sözü veriyor', 'she accepts immediately // sie stimmt sofort zu // hemen kabul ediyor', 'she leaves angrily // sie geht wütend // öfkeyle çıkıyor'], 0),
      R('roleplay', 'You represent a student council. Negotiate with the university administration about longer library opening hours. Present a request, react to an objection, make a counter-proposal. // Verhandle über längere Bibliothekszeiten. // Kütüphane saatlerinin uzatılmasını müzakere edin.', [
        ['Prodekanica', 'Razumijem vaš zahtjev, ali nemamo dovoljno osoblja za rad do ponoći.', 'I understand your request, but we don’t have enough staff to stay open until midnight. // Ich verstehe Ihr Anliegen, aber wir haben nicht genug Personal bis Mitternacht. // Talebinizi anlıyorum ama gece yarısına kadar çalışacak yeterli personelimiz yok.'],
        ['Ti', '…', true],
        ['Prodekanica', 'Hm, to bi moglo biti rješenje. A ko bi snosio troškove?', 'Hm, that could be a solution. And who would bear the costs? // Hm, das könnte eine Lösung sein. Und wer trägt die Kosten? // Hım, bu bir çözüm olabilir. Peki masrafları kim karşılar?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: Bosnian idioms and everyday sayings. // Kultur: bosnische Redewendungen und Sprüche. // Kültür: Boşnak deyimleri ve sözleri.',
    r: 'izreka poslovica mudrost',
    v: [
      v('nema šale', 'phrase', 'no joke|seriously // kein Witz // şaka değil'),
      v('k’o da', 'phrase', 'as if (colloquial, from kao da) // als ob (ugs.) // sanki (gündelik)', { reg: 'colloquial' }),
      v('da Bog da', 'phrase', 'may God grant (blessing or curse, context!) // gebe Gott // Allah vere', { reg: 'colloquial' }),
    ],
    c: 'Everyday Bosnian is full of idioms and sayings, many from village life, crafts and the Ottoman period. A few examples: “Polahko, ne gori ti pod nogama” (take it easy, nothing is burning under your feet), “Ne lezi vraže” (just when things go well, something goes wrong), “Ko rano rani, dvije sreće grabi” (the early bird catches the worm), “Bolje vrabac u ruci nego golub na grani” (a bird in the hand), and “nafaka” (one’s allotted share of luck or livelihood). Some expressions with religious origin, such as “da Bog da” or “inšallah”, are used by many people as ordinary phrases, sometimes without a religious meaning. Idioms vary by region and generation; listen to how people around you use them before trying them yourself. (Examples to be checked by a reviewer.) // Alltagsbosnisch ist voller Redewendungen, oft aus dem Dorfleben, Handwerk und der osmanischen Zeit: „Polahko, ne gori ti pod nogama“, „Ne lezi vraže“, „Ko rano rani, dvije sreće grabi“, „Bolje vrabac u ruci nego golub na grani“, „nafaka“. Manche religiösen Ausdrücke (da Bog da, inšallah) werden von vielen als gewöhnliche Floskeln benutzt. Regional und je nach Generation verschieden. (Noch zu prüfen.) // Gündelik Boşnakça, çoğu köy hayatından, zanaatlardan ve Osmanlı döneminden gelen deyimlerle doludur: “Polahko, ne gori ti pod nogama”, “Ne lezi vraže”, “Ko rano rani, dvije sreće grabi”, “Bolje vrabac u ruci nego golub na grani”, “nafaka”. Dinî kökenli bazı ifadeler (da Bog da, inşallah) birçok kişi tarafından sıradan kalıplar olarak kullanılır. Yöreye ve kuşağa göre değişir. (Gözden geçirilmelidir.)',
    s: [
      s('Polahko, ne gori ti pod nogama – stići ćeš na vrijeme.', 'Take it easy, nothing’s burning – you’ll get there on time. // Immer mit der Ruhe, es brennt nicht – du kommst rechtzeitig an. // Acele etme, ayağının altında yangın yok – vaktinde yetişirsin.', 'ne gori ti pod nogama', { reg: 'colloquial' }),
      s('Sve je išlo kako treba, ali ne lezi vraže – pokvario se auto.', 'Everything was going fine, but then of course – the car broke down. // Alles lief gut, aber wie es so kommt – das Auto ging kaputt. // Her şey yolundaydı ama işte – araba bozuldu.', 'ne lezi vraže', { reg: 'colloquial' }),
    ],
    xa: 'r0 t1',
    x: [
      M('word_matching', [['Ko rano rani, dvije sreće grabi.', 'Ko počne rano, više postigne.'], ['Bolje vrabac u ruci nego golub na grani.', 'Bolje malo sigurno nego mnogo nesigurno.'], ['Ne lezi vraže.', 'Baš kad ide dobro, nešto se pokvari.'], ['Polahko, ne gori ti pod nogama.', 'Nemoj žuriti.']]),
      C('appropriate_response', 'A friend is offered a secure but modest job, or an uncertain dream job. Which saying fits caution? // Welcher Spruch passt zur Vorsicht? // Temkin için hangi söz uyar?', ['Bolje vrabac u ruci nego golub na grani.', 'Ko rano rani, dvije sreće grabi.', 'Ne lezi vraže.'], 0),
      P('answer_spoken_question', { q: 'Choose one Bosnian saying from this lesson, explain it in your own words and give an equivalent from your language. // Erkläre einen Spruch und nenne eine Entsprechung. // Bir sözü açıklayın ve kendi dilinizdeki karşılığını verin.', m: 'Izabrala sam izreku „Ko rano rani, dvije sreće grabi“. Ona znači da onaj ko počne rano – rano ustane ili rano počne nešto raditi – ima više prilika za uspjeh. U njemačkom postoji slična izreka: „Morgenstund hat Gold im Mund“, što bi doslovno značilo da jutarnji sat ima zlato u ustima. Iskreno, ja nisam jutarnji tip, pa se s ovom izrekom ne slažem uvijek.' }),
    ],
  },
  8: {
    i: 'Final B2 essay. // Abschließender B2-Essay. // B2 kapanış denemesi.',
    r: 'sve-u-svemu',
    v: [
    ],
    s: [
      s('Sve u svemu, naučiti jezik znači naučiti i drugačije gledati na svijet.', 'All in all, learning a language means learning to see the world differently too. // Alles in allem heißt eine Sprache lernen auch, die Welt anders sehen zu lernen. // Sonuç olarak bir dil öğrenmek dünyaya farklı bakmayı da öğrenmek demektir.', 'Sve u svemu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Essay (250–300 words) on ONE topic: (a) “Is it still worth learning languages in the age of machine translation?” (b) “What should a small country do to keep its young people?” (c) “Tradition and modernity – conflict or dialogue?” Use a clear structure, balanced arguments, hedging, at least one passive, one verbal adverb, one concessive clause and a formal register. No invented statistics. // Essay (250–300 Wörter) zu einem Thema. // Bir konuda deneme (250–300 kelime).', 250, 300,
        'Vrijedi li učiti jezike u doba mašinskog prevođenja?\n\nDanas je dovoljno uperiti telefon u jelovnik i za sekundu ga pročitati na svom jeziku. Zato se sve češće postavlja pitanje ima li smisla godinama učiti strane jezike.\n\nNije sporno da je mašinsko prevođenje izuzetno korisno. Turistima olakšava putovanja, a stručnjacima omogućava da brzo razumiju tekstove iz cijelog svijeta. Ono je razvijeno toliko da su prevodi kratkih i jednostavnih rečenica često sasvim dobri. Za mnoge svakodnevne situacije to je, čini se, dovoljno.\n\nIpak, jezik nije samo sredstvo za razmjenu informacija. Učeći jezik, učimo i način na koji drugi ljudi misle, šale se i izražavaju osjećaje. Mašina može prevesti riječi, ali teško prenosi ironiju, poštovanje ili toplinu koju osjetimo kad nam neko odgovori na našem jeziku. Osim toga, razgovor preko aplikacije stvara distancu: gledamo u ekran, a ne u čovjeka.\n\nNeko bi mogao reći da je učenje jezika preskupo i predugo, posebno odraslima. Iako je to djelimično tačno, istraživanja o učenju jezika – kako se često ističe – ukazuju na to da ono ima i druge koristi, od pamćenja do lakšeg razumijevanja vlastitog jezika. Uz to, niko ne mora naučiti jezik savršeno da bi od njega imao koristi.\n\nSve u svemu, smatram da mašinsko prevođenje ne čini učenje jezika suvišnim, nego ga mijenja. Tehnologija može biti odličan pomoćnik, ali susret s drugom kulturom ostaje ljudski posao. Uostalom, da nisam učila bosanski, ovaj esej ne bih ni napisala.',
        ck2('both', 'hedge', 'Passive, verbal adverb, concessive clause. // Passiv, Verbaladverb, Konzessivsatz. // Edilgen, zarf-fiil, taviz cümlesi.', 'formal', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence is properly hedged for an essay? // Welcher Satz ist angemessen vorsichtig? // Hangi cümle deneme için uygun biçimde temkinli?', ['Čini se da učenje jezika ima koristi i izvan komunikacije.', 'Dokazano je da svi koji uče jezike žive duže.', 'Učenje jezika je potpuno beskorisno.'], 0),
    ],
  },
  9: {
    i: 'A presentation with discussion: present your essay topic and handle questions. // Präsentation mit Diskussion. // Tartışmalı sunum.',
    v: [
      v('da se nadovežem', 'phrase', 'to follow on from that // um daran anzuknüpfen // buna ek olarak', { reg: 'formal' }),
    ],
    s: [
      s('Da se nadovežem na vaše pitanje – i ja sam o tome dugo razmišljala.', 'To follow on from your question – I thought about that for a long time too. // Um an Ihre Frage anzuknüpfen – darüber habe ich auch lange nachgedacht. // Sorunuza ek olarak – ben de bunu uzun süre düşündüm.', 'Da se nadovežem'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present the topic of your final essay in 3 minutes (thesis, two arguments, one counter-argument, conclusion), then answer two imagined questions from the audience politely and precisely. // Präsentiere dein Essaythema (3 Minuten) und beantworte Fragen. // Deneme konunuzu sunun (3 dakika) ve soruları yanıtlayın.', m: 'Poštovani, tema mog izlaganja je pitanje da li vrijedi učiti jezike u doba mašinskog prevođenja. Moja teza je da vrijedi, ali iz drugačijih razloga nego ranije. Prvi argument je kulturni: učeći jezik, učimo kako drugi ljudi misle i osjećaju. Drugi argument je lični: razgovor na nečijem jeziku stvara povjerenje koje aplikacija ne može zamijeniti. Naravno, neko bi mogao reći da je mašina brža i jeftinija – i to je tačno za jednostavne situacije. Ipak, zaključujem da tehnologija može biti pomoćnik, ali ne i zamjena. Hvala na pažnji. – Pitanje iz publike: „A šta je s ljudima koji nemaju vremena?“ – Dobro pitanje. Da se nadovežem: ne treba naučiti jezik savršeno; i deset minuta dnevno donosi rezultate.' }, { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      R('free_conversation', 'Discussion after the presentation: respond to two critical comments, concede where appropriate and defend your main point. // Diskussion nach der Präsentation. // Sunum sonrası tartışma.', [
        ['Slušalac', 'Zar nije nerealno očekivati da svi uče strane jezike?', 'Isn’t it unrealistic to expect everyone to learn foreign languages? // Ist es nicht unrealistisch, das von allen zu erwarten? // Herkesin yabancı dil öğrenmesini beklemek gerçekçi değil mi?'],
        ['Ti', '…', true],
        ['Slušateljica', 'A ako mašine za pet godina budu prevodile i ironiju?', 'And if in five years machines translate irony too? // Und wenn Maschinen in fünf Jahren auch Ironie übersetzen? // Peki beş yıl sonra makineler ironiyi de çevirirse?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Final B2 review: grammar, vocabulary and skills. // Abschluss B2: Grammatik, Wortschatz, Fertigkeiten. // B2 kapanış tekrarı.',
    r: '*', xm: 6,
    s: [
      s('Završivši B2 nivo, možeš pratiti duže tekstove, raspravljati i prilagoditi stil situaciji.', 'Having finished the B2 level, you can follow longer texts, discuss and adapt your style to the situation. // Nach B2 kannst du längeren Texten folgen, diskutieren und den Stil anpassen. // B2 seviyesini bitirdikten sonra uzun metinleri takip edebilir, tartışabilir ve üslubunu duruma uyarlayabilirsin.', 'Završivši'),
    ],
    xa: 'o0 d0',
    x: [
      C('tense_selection', 'Kad smo se vratili, kiša je već ___.', ['bila prestala', 'prestaje', 'prestane'], 0),
      I('sentence_transformation', 'Passive: “Studenti su napisali odlične eseje.” → Odlični eseji … // Passiv: // Edilgen:', 'Odlični eseji su napisani.|Napisani su odlični eseji.'),
      C('correct_sentence_selection', 'Which sentence is the most formal? // Welcher Satz ist am formellsten? // En resmî cümle hangisi?', ['Molimo Vas da nam odgovor dostavite do petka.', 'Javi do petka, može?', 'Ajde pošalji to do petka.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Ne rekavši ni riječ, ustao je i izašao.', { a: 'Ne rekavši ni riječ, ustao je i izašao.' }),
      C('listen_select', 'What is announced? // Was wird angekündigt? // Ne duyuruluyor?', ['a certificate ceremony for the B2 course // eine Zertifikatsfeier für den B2-Kurs // B2 kursu sertifika töreni', 'a new A1 course // ein neuer A1-Kurs // yeni bir A1 kursu', 'a cancelled exam // eine abgesagte Prüfung // iptal edilen sınav'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Svečana dodjela certifikata za polaznike B2 kursa održat će se u petak u šest sati. Čestitamo – i nastavite učiti!' }),
    ],
  },
};
