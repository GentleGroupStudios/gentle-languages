const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');
const adv = (t, tr, o) => v(t, 'adverb', tr, o);

// C1 c04 — Alıntı Zarflar (loan-adverbs-en). Editorial and parliamentary speech are fictional; purism facts listed in REVIEW_NOTES.
const ch = {
  1: {
    i: 'Formal loan adverbs in -en: relatively, personally, essentially, especially, approximately, extraordinarily, mostly, absolutely not, of necessity. // Formelle Lehnadverbien auf -en. // Formalni posuđeni prilozi na -en.',
    r: 'tamamen kismen aslen nadiren tesadufen',
    v: [
      adv('nispeten', 'relatively|comparatively // relativ|verhältnismäßig // relativno|srazmjerno'),
      adv('şahsen', 'personally|in person // persönlich // lično'),
      adv('esasen', 'essentially|in fact // im Grunde|eigentlich // u suštini|zapravo', { reg: 'formal' }),
      adv('bilhassa', 'especially|particularly // besonders // posebno|naročito', { reg: 'formal' }),
      adv('takriben', 'approximately // ungefähr|etwa // približno|otprilike', { reg: 'formal' }),
      adv('fevkalade', 'extraordinarily|exceptionally // außerordentlich // izvanredno|izuzetno', { reg: 'formal' }),
      adv('ekseriya', 'mostly|usually // meistens // uglavnom|obično', { reg: 'formal' }),
      adv('katiyen', 'absolutely (not) // keinesfalls|absolut (nicht) // nikako|apsolutno (ne)'),
      adv('mecburen', 'of necessity|having no choice // notgedrungen // silom prilika|nužno'),
    ],
    s: [
      s('Bu yıl kış nispeten ılık geçti.', 'This year the winter was relatively mild. // Der Winter war relativ mild. // Ove godine zima je bila relativno blaga.', 'nispeten'),
      s('Şahsen ben bu karara katılmıyorum.', 'Personally, I don\'t agree with this decision. // Ich persönlich stimme nicht zu. // Lično, ja se ne slažem s ovom odlukom.', 'Şahsen'),
      s('Sorun esasen bir iletişim eksikliğinden kaynaklanıyor.', 'The problem essentially stems from a lack of communication. // Das Problem liegt im Grunde an mangelnder Kommunikation. // Problem u suštini proizlazi iz nedostatka komunikacije.', 'esasen'),
      s('Bilhassa yaşlıların bu düzenlemeden etkilenmesi bekleniyor.', 'Older people in particular are expected to be affected by this regulation. // Besonders Ältere sind betroffen. // Očekuje se da će ova regulativa naročito pogoditi starije.', 'Bilhassa'),
      s('Toplantıya takriben üç yüz kişi katıldı.', 'Approximately three hundred people attended the meeting. // Etwa dreihundert Personen nahmen teil. // Sastanku je prisustvovalo približno tri stotine ljudi.', 'takriben'),
      s('Konser fevkalade güzeldi, salon ayakta alkışladı.', 'The concert was exceptionally beautiful; the hall gave a standing ovation. // Das Konzert war außerordentlich schön. // Koncert je bio izvanredan, dvorana je aplaudirala na nogama.', 'fevkalade'),
      s('Dedem ekseriya sabahları gazete okurdu.', 'My grandfather mostly read the newspaper in the mornings. // Mein Großvater las meist morgens Zeitung. // Moj djed je uglavnom ujutro čitao novine.', 'ekseriya'),
      s('Bu tür davranışları katiyen kabul etmiyoruz.', 'We absolutely do not accept this kind of behaviour. // Solches Verhalten akzeptieren wir keinesfalls. // Ovakvo ponašanje nikako ne prihvatamo.', 'katiyen'),
      s('Otobüs kaçınca mecburen taksiye bindik.', 'When we missed the bus, we had no choice but to take a taxi. // Notgedrungen nahmen wir ein Taxi. // Kad nam je pobjegao autobus, morali smo uzeti taksi.', 'mecburen'),
    ],
    x: [
      M('word_matching', [['nispeten', 'relatively // relativ // relativno'], ['şahsen', 'personally // persönlich // lično'], ['takriben', 'approximately // ungefähr // približno'], ['ekseriya', 'mostly // meistens // uglavnom'], ['mecburen', 'of necessity // notgedrungen // prisilno']]),
      C('synonym_selection', 'Closest to "bilhassa"? // Am nächsten? // Najbliže?', ['özellikle', 'nadiren', 'tümüyle'], 0),
      C('vocabulary_in_context', 'Gürültü yapan komşuları ___ uyarmak istemedim, bir not bıraktım.', ['şahsen', 'takriben', 'ekseriya'], 0),
      K('word_categorization', [['degree // Grad // stepen', ['nispeten', 'fevkalade', 'kısmen']], ['frequency // Häufigkeit // učestalost', ['ekseriya', 'nadiren']], ['attitude // Haltung // stav', ['şahsen', 'mecburen', 'katiyen']]]),
      I('vocabulary_recall', 'Formal loan adverb for "approximately"? // Formelles Lehnadverb für „ungefähr“? // Formalni prilog za „približno“?', 'takriben'),
    ],
  },
  2: {
    i: 'Reading: a (fictional) newspaper editorial about closing a historic city library – notice the formal adverbs. // Lesen: ein fiktiver Leitartikel. // Čitanje: izmišljeni uvodnik.',
    v: [
      n('başyazı', 'editorial|leading article // der Leitartikel // uvodnik'),
      adv('resmen', 'officially; (coll.) downright // offiziell; regelrecht // zvanično; (kol.) pravo pravcato'),
      adv('fiilen', 'in practice|de facto // faktisch|de facto // faktički|de facto'),
      adv('ziyadesiyle', 'exceedingly|more than enough // überaus|reichlich // izuzetno|više nego dovoljno', { reg: 'formal' }),
    ],
    s: [
      s('Gazetenin bugünkü başyazısı eğitim bütçesini eleştiriyor.', 'Today\'s editorial criticises the education budget. // Der heutige Leitartikel kritisiert das Bildungsbudget. // Današnji uvodnik kritikuje budžet za obrazovanje.', 'başyazısı'),
      s('Köprü yarın resmen trafiğe açılacak.', 'The bridge will officially open to traffic tomorrow. // Die Brücke wird morgen offiziell eröffnet. // Most će sutra zvanično biti otvoren za saobraćaj.', 'resmen'),
      s('Kanun hâlâ yürürlükte ama fiilen uygulanmıyor.', 'The law is still in force but in practice it isn\'t applied. // Das Gesetz gilt, wird aber faktisch nicht angewandt. // Zakon je još na snazi, ali se faktički ne primjenjuje.', 'fiilen'),
      s('Misafirperverliğiniz için ziyadesiyle teşekkür ederim.', 'I thank you most sincerely for your hospitality. // Ich danke Ihnen überaus herzlich. // Najljepše vam zahvaljujem na gostoprimstvu.', 'ziyadesiyle'),
    ],
    rd: rd('Başyazı: Kütüphanenin ışığı sönmesin', 'news',
      'KÜTÜPHANENİN IŞIĞI SÖNMESİN\n(Bu kurgusal bir örnektir. Şehir, kütüphane ve gazete ders için uydurulmuştur.)\n\nBelediye meclisinin geçen hafta aldığı karar, şehrimizde ziyadesiyle tartışıldı. Karara göre, takriben yüz yıllık bir binada hizmet veren Çarşı Kütüphanesi "maliyet gerekçesiyle" önümüzdeki yaz kapatılacak, kitaplar ise şehir dışındaki yeni kampüse taşınacak.\n\nŞunu baştan söyleyelim: Belediyenin bütçe sıkıntısını anlamıyor değiliz. Eski binanın bakımı nispeten pahalıdır ve kütüphanenin ziyaretçi sayısı son yıllarda kısmen azalmıştır. Ne var ki bir kütüphanenin değeri yalnızca ziyaretçi sayısıyla ölçülemez.\n\nÇarşı Kütüphanesi, esasen bir kitap deposu değil, bir buluşma yeridir. Bilhassa öğrenciler, emekliler ve evinde sessiz bir köşesi olmayanlar için şehrin ortasında ücretsiz, sıcak ve güvenli bir mekândır. Kampüs şehir merkezine otobüsle bir saat uzaklıktadır; dolayısıyla karar, kütüphaneyi kâğıt üzerinde korurken fiilen pek çok kişi için ulaşılmaz kılmaktadır.\n\nKararın alınış biçimi de sorunludur. Mahalle sakinlerine ve kütüphane çalışanlarına danışılmamış, karar resmen açıklanmadan önce basına sızmıştır. Bu durum, belediyeye duyulan güveni ister istemez zedelemektedir.\n\nÖnerimiz açıktır: Karar askıya alınmalı, binanın kısmen kafe ya da kültür merkezi olarak kullanılması gibi alternatifler şeffaf bir biçimde tartışılmalıdır. Şehrin hafızası, katiyen bir bütçe kalemine indirgenmemelidir.',
      null,
      [
        q('main_idea', 'Başyazının temel önerisi nedir?', ['Kararın askıya alınması ve alternatiflerin şeffafça tartışılması', 'Kütüphanenin hemen kapatılması', 'Yeni kampüsün daha büyük yapılması'], 0),
        q('mc_comprehension', 'Yazara göre karar neden "fiilen" sorunludur?', ['Kampüs uzak olduğu için birçok kişi kütüphaneye ulaşamayacak', 'Kitaplar yok edilecek', 'Kütüphane çok pahalı olacak'], 0),
        q('specific_information', 'Kararın alınış biçiminde hangi sorun vardı?', ['Sakinlere ve çalışanlara danışılmadı', 'Meclis toplanmadı', 'Karar yabancı dilde yazıldı'], 0),
        q('true_false', 'Yazar belediyenin bütçe sorununu tamamen görmezden geliyor.', ['Doğru', 'Yanlış'], 1, 'He says "anlamıyor değiliz" – they do understand it. // „Wir verstehen es durchaus.“ // „Razumijemo to.“'),
        q('contextual_vocabulary', '"Anlamıyor değiliz" ifadesi ne anlama geliyor?', ['Anlıyoruz', 'Hiç anlamıyoruz', 'Anlamak istemiyoruz'], 0),
        q('contextual_vocabulary', '"Bir bütçe kalemine indirgenmek" ne demek?', ['Yalnızca bir harcama maddesi olarak görülmek', 'Bütçeden çıkarılmak', 'Daha çok para almak'], 0),
      ],
      [['askıya almak', 'to suspend // aussetzen // suspendovati'], ['sızmak', 'to leak // durchsickern // procuriti'], ['zedelemek', 'to damage (trust, reputation) // beschädigen // narušiti'], ['indirgemek', 'to reduce (to) // reduzieren auf // svesti na'], ['ister istemez', 'inevitably // zwangsläufig // htio-ne htio']]),
    x: [
      K('word_categorization', [['concession to the other side // Zugeständnis // ustupak', ['bütçe sıkıntısını anlamıyor değiliz', 'bakımı nispeten pahalıdır']], ['criticism // Kritik // kritika', ['fiilen ulaşılmaz kılmaktadır', 'danışılmamış', 'güveni zedelemektedir']]]),
      C('long_reading', 'Which rhetorical strategy does the editorial use in paragraph 2? // Welche Strategie in Absatz 2? // Koja strategija u 2. pasusu?', ['it first acknowledges the opposing argument, then counters it // erst Zugeständnis, dann Widerspruch // prvo priznaje protivni argument, pa ga pobija', 'it tells a personal story // persönliche Geschichte // lična priča', 'it lists statistics // Statistiken // statistika'], 0),
      M('match_headings', [['Paragraf 1', 'Karar ve tartışma'], ['Paragraf 3', 'Kütüphanenin asıl işlevi'], ['Paragraf 4', 'Sürecin sorunları'], ['Paragraf 5', 'Öneri']]),
      W('open_question', 'Write a short reader\'s letter (70–90 words) replying to the editorial – agree or disagree. Use at least three -en adverbs. // Leserbrief (70–90 Wörter). // Pismo čitaoca (70–90 riječi).', 70, 90, 'Sayın Editör,\n\nBaşyazınızı ilgiyle okudum ve büyük ölçüde katılıyorum. Şahsen öğrencilik yıllarımın takriben dört yılını Çarşı Kütüphanesi\'nde geçirdim. Evimiz kalabalıktı; ders çalışabildiğim tek sessiz yer orasıydı. Belediyenin bütçe kaygısını anlıyorum, ancak binanın kısmen bir kafeye dönüştürülmesi hem gelir sağlayabilir hem de kütüphaneyi yaşatabilir. Bilhassa gençler için bu mekânın kapanması büyük bir kayıp olur.\n\nSaygılarımla,\nEmina S.', ['position // Position // stav', 'three -en adverbs // drei -en-Adverbien // tri priloga na -en', 'letter form // Briefform // forma pisma']),
    ],
  },
  3: {
    i: 'Grammar: the -en adverbs – fixed loan forms, what they combine with, hybrids to avoid, and register. // Grammatik: die -en-Adverbien. // Gramatika: prilozi na -en.',
    v: [
      adv('hukuken', 'legally|in legal terms // rechtlich // pravno|u pravnom smislu', { reg: 'formal' }),
      adv('maddeten', 'materially|financially // materiell // materijalno'),
      adv('manen', 'morally|spiritually // moralisch|seelisch // moralno|duhovno'),
    ],
    s: [
      s('Hukuken haklı olabilirsiniz, ama vicdanen durum farklı.', 'Legally you may be right, but morally it\'s different. // Rechtlich mögen Sie recht haben, moralisch nicht. // Pravno možda ste u pravu, ali po savjesti je drugačije.', 'Hukuken'),
      s('Deprem ailenin hem maddeten hem manen sarsılmasına yol açtı.', 'The earthquake shook the family both materially and emotionally. // Das Beben erschütterte die Familie materiell und seelisch. // Zemljotres je porodicu potresao i materijalno i duhovno.', 'maddeten'),
      s('Bu zor günlerde bize manen destek olan herkese teşekkür ederiz.', 'We thank everyone who supported us morally in these hard days. // Danke an alle, die uns seelisch beistanden. // Zahvaljujemo svima koji su nas u ovim teškim danima moralno podržali.', 'manen'),
    ],
    g: gn('tr-g-loan-adverbs-en', 'The -en adverbs are fixed loanwords from Arabic adverbial forms, not a living Turkish suffix. 1) Common everyday ones: tamamen, kısmen, aslen, zaten, şahsen, resmen. 2) Formal/written: nispeten, esasen, bilhassa, takriben, ekseriya, fiilen, hukuken, maddeten, manen, katiyen (+ negative). 3) Archaic/legal: binaenaleyh (therefore), mamafih (nevertheless), mealen (in substance). 4) Pairs: maddeten ve manen (materially and morally) is a fixed collocation. 5) Never attach -en to native or Western words: *güzelen, *telefonen; the hybrid *ayrıyeten is non-standard (ayrıca). 6) Neutral equivalents: tümüyle, bir ölçüde, görece, yaklaşık, özellikle, çoğunlukla, uygulamada, hukuki açıdan, kişisel olarak. 7) Colloquial resmen = "downright": Resmen bizi kandırdılar! // Die -en-Adverbien sind feste arabische Lehnformen, kein lebendiges Suffix. 1) Alltäglich: tamamen, kısmen, aslen, zaten, şahsen, resmen. 2) Formell: nispeten, esasen, bilhassa, takriben, ekseriya, fiilen, hukuken, maddeten, manen, katiyen (+ Verneinung). 3) Archaisch: binaenaleyh, mamafih, mealen. 4) Feste Paarung: maddeten ve manen. 5) Nie an einheimische/westliche Wörter: *telefonen; *ayrıyeten ist Nichtstandard. 6) Neutrale Entsprechungen: tümüyle, bir ölçüde, görece, yaklaşık, özellikle, çoğunlukla, uygulamada. 7) Umgangssprachlich resmen = „regelrecht“. // Prilozi na -en su ustaljene arapske posuđenice, a ne živ sufiks. 1) Svakodnevni: tamamen, kısmen, aslen, zaten, şahsen, resmen. 2) Formalni: nispeten, esasen, bilhassa, takriben, ekseriya, fiilen, hukuken, maddeten, manen, katiyen (+ negacija). 3) Arhaični: binaenaleyh, mamafih, mealen. 4) Ustaljen par: maddeten ve manen. 5) Nikad uz domaće/zapadne riječi: *telefonen; *ayrıyeten je nestandardno. 6) Neutralni ekvivalenti: tümüyle, bir ölçüde, görece, yaklaşık, özellikle, çoğunlukla, uygulamada. 7) Kolokvijalno resmen = „pravo pravcato“.', [
      ['Sözleşme hukuken geçerli, ama fiilen hiçbir işe yaramıyor.', 'The contract is legally valid but in practice useless. // Rechtlich gültig, faktisch nutzlos. // Ugovor je pravno valjan, ali faktički ne služi ničemu.'],
      ['Resmen bizi kandırdılar!', 'They downright tricked us! // Die haben uns regelrecht reingelegt! // Pravo su nas prevarili!'],
    ]),
    x: [
      Z('fill_blank', 'Afet bölgesindeki ailelere hem ___ hem manen destek olunmalı.', ['maddeten :: maddeten,hukuken,takriben']),
      I('grammar_correction', 'Correct: Sonuçları size telefonen bildireceğiz, ayrıyeten e-posta da göndereceğiz. // Korrigiere. // Ispravi.', 'Sonuçları size telefonla bildireceğiz, ayrıca e-posta da göndereceğiz.'),
      C('mc_comprehension', 'In "Bu maç resmen rezalet!" resmen means… // bedeutet … // znači…', ['downright, truly // regelrecht // pravo pravcato', 'officially // offiziell // zvanično', 'legally // rechtlich // pravno'], 0),
      M('definition_matching', [['fiilen', 'uygulamada'], ['hukuken', 'hukuki açıdan'], ['şahsen', 'kişisel olarak'], ['esasen', 'aslında, temelde']]),
      C('correct_sentence_selection', 'Which sentence uses katiyen correctly? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Bu odaya katiyen sigara içilmez.', 'Bu odada katiyen sigara içilir.', 'Katiyen geldim.'], 0),
    ],
  },
  4: {
    i: 'Listening: part of a (fictional) speech in a municipal assembly / parliament-style session about library funding – formal address and adverbs. // Hören: eine fiktive Rede in einer Ratssitzung. // Slušanje: izmišljeni govor na sjednici vijeća.',
    v: [
      ph('oturum başkanı', 'chair of the session // der/die Sitzungsvorsitzende // predsjedavajući sjednice'),
      adj('muhterem', 'esteemed|honourable // verehrt|geehrt // poštovani|uvaženi', { reg: 'formal' }),
      ph('istirham etmek', 'to beg|to request humbly // inständig bitten // usrdno moliti', { reg: 'formal' }),
      adv('peyderpey', 'gradually|step by step // nach und nach // postepeno', { reg: 'formal' }),
    ],
    s: [
      s('Oturum başkanı konuşmacıya iki dakika ek süre verdi.', 'The chair gave the speaker two extra minutes. // Die Vorsitzende gab zwei Minuten mehr. // Predsjedavajući je govorniku dao dvije minute više.', 'Oturum başkanı'),
      s('Muhterem dinleyiciler, sözlerime başlamadan önce hepinizi saygıyla selamlıyorum.', 'Esteemed listeners, before I begin I greet you all respectfully. // Verehrte Zuhörer, ich grüße Sie. // Uvaženi slušaoci, prije nego što počnem, sve vas srdačno pozdravljam.', 'Muhterem'),
      s('Kararın yeniden gözden geçirilmesini istirham ediyorum.', 'I humbly request that the decision be reconsidered. // Ich bitte inständig um Überprüfung. // Usrdno molim da se odluka preispita.', 'istirham ediyorum'),
      s('Yeni sistem peyderpey bütün ilçelerde uygulanacak.', 'The new system will be introduced gradually in all districts. // Das System wird nach und nach eingeführt. // Novi sistem postepeno će se primjenjivati u svim općinama.', 'peyderpey'),
    ],
    x: [
      C('extended_listening', 'What does the speaker propose? // Was schlägt die Rednerin vor? // Šta govornica predlaže?', ['to close the branch libraries gradually only after consulting residents // nur nach Anhörung schrittweise schließen // postepeno zatvaranje tek nakon konsultacija', 'to close all libraries immediately // sofort schließen // odmah zatvoriti sve', 'to double the budget // Budget verdoppeln // udvostručiti budžet'], 0, { a: '(Kurgusal bir meclis konuşması.) Sayın Başkan, muhterem meclis üyeleri; hepinizi saygıyla selamlıyorum. Gündemdeki bütçe teklifi, esasen hepimizin paylaştığı bir kaygıdan doğmuştur: kaynakların verimli kullanılması. Bu kaygıya şahsen katılıyorum. Ne var ki teklifte, mahalle kütüphanelerinin takriben altı ay içinde tamamen kapatılması öngörülmektedir. Bu kütüphaneler, bilhassa çocuklar ve yaşlılar için, ekseriya şehirdeki tek ücretsiz kültür mekânıdır. Önerim şudur: Kapatma kararı, mahalle sakinleriyle yapılacak toplantılardan sonra ve ancak peyderpey uygulanmalıdır. Kütüphanelerin kısmen kültür merkezlerine dönüştürülmesi de değerlendirilmelidir. Teklifin bu yönde yeniden düzenlenmesini yüce heyetinizden istirham ediyorum. Teşekkür ederim.' }),
      M('listen_match', [['Sayın Başkan, muhterem meclis üyeleri', 'address // Anrede // obraćanje'], ['Bu kaygıya şahsen katılıyorum.', 'concession // Zugeständnis // ustupak'], ['Önerim şudur:', 'proposal // Vorschlag // prijedlog'], ['… istirham ediyorum.', 'formal request // formelle Bitte // formalna molba']], { a: 'Sayın Başkan, muhterem meclis üyeleri; hepinizi saygıyla selamlıyorum. Bu kaygıya şahsen katılıyorum. Önerim şudur: … Teklifin bu yönde yeniden düzenlenmesini yüce heyetinizden istirham ediyorum.' }),
      C('identify_spoken_word', 'Which adverb do you hear? // Welches Adverb hörst du? // Koji prilog čuješ?', ['peyderpey', 'takriben', 'fevkalade'], 0, { a: 'Kapatma kararı ancak peyderpey uygulanmalıdır.' }),
      C('speaker_intention', 'Why does the speaker say "Bu kaygıya şahsen katılıyorum"? // Warum dieser Satz? // Zašto ova rečenica?', ['to show goodwill before criticising the proposal // um Wohlwollen zu zeigen // da pokaže dobru volju prije kritike', 'to support the proposal fully // volle Unterstützung // da potpuno podrži prijedlog', 'to end the speech // um die Rede zu beenden // da završi govor'], 0, { a: 'Gündemdeki bütçe teklifi, esasen hepimizin paylaştığı bir kaygıdan doğmuştur: kaynakların verimli kullanılması. Bu kaygıya şahsen katılıyorum. Ne var ki…' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bu kütüphaneler bilhassa çocuklar ve yaşlılar için önemlidir.|Bu kütüphaneler, bilhassa çocuklar ve yaşlılar için önemlidir.', { a: 'Bu kütüphaneler, bilhassa çocuklar ve yaşlılar için önemlidir.' }),
    ],
  },
  5: {
    i: 'Writing: upgrading the register of a text – from chat to formal letter, choosing adverbs and verbs. // Schreiben: das Register eines Textes anheben. // Pisanje: podizanje registra teksta.',
    v: [
      adv('hakikaten', 'truly|really // wahrhaftig|wirklich // zaista|uistinu'),
      adv('umumiyetle', 'generally|in general // im Allgemeinen // općenito|uglavnom', { reg: 'formal' }),
      v('binaenaleyh', 'conjunction', 'therefore|consequently // folglich|demnach // stoga|prema tome', { reg: 'formal', n: 'Archaic/legal; in modern texts prefer bu nedenle or dolayısıyla. // Archaisch; heute bu nedenle. // Arhaično; danas bu nedenle.' }),
    ],
    s: [
      s('Yardımınız hakikaten çok işimize yaradı.', 'Your help was truly very useful to us. // Ihre Hilfe war wirklich sehr nützlich. // Vaša pomoć nam je zaista mnogo značila.', 'hakikaten'),
      s('Bu bölgede kışlar umumiyetle sert geçer.', 'Winters in this region are generally harsh. // Die Winter sind hier im Allgemeinen hart. // Zime u ovom kraju su općenito oštre.', 'umumiyetle'),
      s('Süre dolmuştur; binaenaleyh başvurunuz işleme alınamamaktadır.', 'The deadline has passed; consequently your application cannot be processed. // Die Frist ist abgelaufen; folglich … // Rok je istekao; stoga se vaša prijava ne može obraditi.', 'binaenaleyh'),
    ],
    x: [
      M('word_matching', [['baya', 'oldukça'], ['hemen hemen', 'takriben / yaklaşık'], ['herhâlde', 'muhtemelen'], ['o yüzden', 'bu nedenle / dolayısıyla'], ['kendim', 'şahsen']], { i: 'Match the informal word with a more formal equivalent. // Ordne formelle Entsprechungen zu. // Poveži s formalnijim ekvivalentom.' }),
      I('sentence_transformation', 'Make it formal: Toplantıya ben kendim gelemem, o yüzden arkadaşım gelecek. → … // Formell. // Formalno.', 'Toplantıya şahsen katılamayacağım; bu nedenle yerime bir çalışma arkadaşım katılacaktır.|Toplantıya şahsen katılamayacağım, bu nedenle yerime bir meslektaşım katılacaktır.|Toplantıya şahsen katılamayacağımdan yerime bir meslektaşım katılacaktır.'),
      W('formal_email', 'Rewrite this message to a landlord as a formal letter to the building management (90–120 words): "Selam, kalorifer yine bozuldu ya! Baya soğuk, çocuklar hasta oldu herhâlde. Hemen hemen bir haftadır böyle. Bi bakın artık lütfen." Use at least three formal adverbs or connectors. // Formeller Brief (90–120 Wörter). // Formalno pismo (90–120 riječi).', 90, 120, 'Sayın Site Yöneticiliği,\n\nBinamızın B blokundaki merkezî ısıtma sistemi takriben bir haftadır çalışmamaktadır. Hava sıcaklıklarının son günlerde ziyadesiyle düştüğü göz önüne alındığında, durum bilhassa küçük çocuklu aileler ve yaşlı sakinler için ciddi bir sağlık riski oluşturmaktadır. Nitekim ailemizde iki çocuk soğuk algınlığı geçirmiştir.\n\nKonuyu daha önce telefonla da bildirmiş olmamıza rağmen henüz bir çalışma yapılmamıştır. Bu nedenle arızanın en kısa sürede giderilmesini ve tarafımıza bilgi verilmesini rica ederim.\n\nGereğinin yapılmasını arz ederim.\n\nSaygılarımla,\nLejla Hadžić\nB Blok, Daire 12', ['formal address + closing // Anrede + Schluss // obraćanje + završetak', 'three formal adverbs/connectors // drei formelle Adverbien // tri formalna priloga', 'clear request // klare Bitte // jasna molba'], { rubric: ['formality', 'structure', 'task'] }),
      C('correct_sentence_selection', 'Which sentence mixes registers awkwardly? // Welcher Satz mischt Register ungeschickt? // Koja rečenica nespretno miješa registre?', ['Binaenaleyh kanka, akşam maça gidiyoz.', 'Bu nedenle toplantı ertelenmiştir.', 'O yüzden akşam maça gidiyoruz.'], 0),
    ],
  },
  6: {
    i: 'Dialogue: two (fictional) colleagues edit a speech and argue about formal vs. everyday synonyms. // Dialog: formelle und alltägliche Synonyme (fiktiv). // Dijalog: formalni i svakodnevni sinonimi (izmišljeno).',
    v: [
      adv('mütemadiyen', 'continually|incessantly // ununterbrochen // neprestano', { reg: 'formal' }),
      adj('aleni', 'open|public|overt // öffentlich|offen // javan|otvoren', { reg: 'formal' }),
      v('mamafih', 'conjunction', 'nevertheless|however // dennoch|jedoch // ipak|međutim', { reg: 'formal', n: 'Old-fashioned; in modern texts bununla birlikte or yine de. // Altmodisch. // Zastarjelo.' }),
    ],
    s: [
      s('Komşunun köpeği bütün gece mütemadiyen havladı.', 'The neighbour\'s dog barked incessantly all night. // Der Hund bellte ununterbrochen. // Komšijin pas je neprestano lajao cijelu noć.', 'mütemadiyen'),
      s('Duruşmalar kural olarak aleni yapılır.', 'Hearings are, as a rule, held in public. // Verhandlungen sind grundsätzlich öffentlich. // Ročišta su po pravilu javna.', 'aleni'),
      s('Hava kötüydü; mamafih yürüyüşe çıktık.', 'The weather was bad; nevertheless we went for a walk. // Das Wetter war schlecht; dennoch gingen wir. // Vrijeme je bilo loše; ipak smo otišli u šetnju.', 'mamafih'),
    ],
    d: dl('Eş anlamlılar // Synonyme // Sinonimi', 'Fictional: Burak and Selma prepare the mayor\'s speech for a library opening. // Fiktiv: Burak und Selma schreiben eine Rede. // Izmišljeno: Burak i Selma pišu govor.', [
      ['Burak', 'Konuşmanın girişine "Muhterem misafirler, mamafih bugün fevkalade bir gün" yazdım. Nasıl?', 'I wrote "Esteemed guests, nevertheless today is an extraordinary day" for the opening. How\'s that? // Wie klingt das? // Za uvod govora napisao sam „Uvaženi gosti, ipak danas je izvanredan dan“. Kako ti se čini?'],
      ['Selma', 'Kusura bakma ama biraz eski bir gazete gibi olmuş. Hem "mamafih" burada anlamsız, ortada bir karşıtlık yok ki.', 'Sorry, but it sounds a bit like an old newspaper. And "mamafih" makes no sense here – there\'s no contrast. // Klingt wie eine alte Zeitung; „mamafih“ passt nicht. // Izvini, ali zvuči kao stare novine. A i „mamafih“ ovdje nema smisla, nema nikakve suprotnosti.'],
      ['Burak', 'Resmî bir açılış ama! Başkan "Merhaba arkadaşlar" diye mi başlasın?', 'But it\'s an official opening! Should the mayor start with "Hi guys"? // Soll er mit „Hallo Leute“ anfangen? // Ali to je zvanično otvaranje! Treba li gradonačelnik početi sa „Zdravo, prijatelji“?'],
      ['Selma', 'Tabii ki hayır. Ama resmî olmak eskimiş kelimeler kullanmak demek değil. "Değerli konuklar, bugün hakikaten özel bir gün" desek hem saygılı hem doğal olur.', 'Of course not. But being formal doesn\'t mean using outdated words. "Dear guests, today is truly a special day" would be both respectful and natural. // Formell heißt nicht veraltet. // Naravno da ne. Ali biti formalan ne znači koristiti zastarjele riječi. „Dragi gosti, danas je zaista poseban dan“ bilo bi i s poštovanjem i prirodno.'],
      ['Burak', 'Peki "kütüphane mütemadiyen açık olacak" kısmı?', 'And the part "the library will be incessantly open"? // Und „mütemadiyen açık“? // A dio „biblioteka će biti neprestano otvorena“?'],
      ['Selma', '"Mütemadiyen" daha çok rahatsız edici, durmadan tekrarlanan şeyler için kullanılır: mütemadiyen şikâyet etmek gibi. "Hafta sonları da açık olacak" demek yeterli.', '"Mütemadiyen" is used more for annoying, constantly repeated things – like complaining incessantly. "It will also be open at weekends" is enough. // Eher für Lästiges. // „Mütemadiyen“ se više koristi za dosadne stvari koje se stalno ponavljaju, kao neprestano žaliti se. Dovoljno je reći „bit će otvorena i vikendom“.'],
      ['Burak', 'Anladım. Yani amaç ağırbaşlı ama anlaşılır olmak. Baştan yazıyorum.', 'Got it. So the goal is to be dignified but understandable. I\'m rewriting it. // Würdevoll, aber verständlich. // Shvatio sam. Znači cilj je biti dostojanstven, ali razumljiv. Pišem ispočetka.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why is "mamafih" wrong in Burak\'s sentence? // Warum ist „mamafih“ falsch? // Zašto je „mamafih“ pogrešno?', ['it expresses contrast, but there is none // es drückt Gegensatz aus, den es nicht gibt // izražava suprotnost koje nema', 'it is a rude word // es ist unhöflich // nepristojna je riječ', 'it is English // es ist Englisch // engleska je riječ'], 0),
      C('dialogue_comprehension', 'What connotation does "mütemadiyen" have, according to Selma? // Welche Konnotation hat „mütemadiyen“? // Kakvu konotaciju ima „mütemadiyen“?', ['annoying, constantly repeated actions // lästige, ständig wiederholte Handlungen // dosadne, stalno ponavljane radnje', 'very positive // sehr positiv // vrlo pozitivnu', 'religious // religiös // vjersku'], 0),
      I('complete_sentence', 'Selma\'s rule: Resmî olmak … // Selmas Regel. // Selmino pravilo.', 'eskimiş kelimeler kullanmak demek değil|eski kelimeler kullanmak demek değil|eskimiş kelimeler kullanmak anlamına gelmez'),
      M('word_matching', [['mütemadiyen', 'durmadan'], ['aleni', 'açık, herkesin önünde'], ['mamafih', 'yine de'], ['muhterem', 'değerli, saygıdeğer']]),
      R('roleplay', 'Help a friend whose wedding speech is full of archaic words. Suggest natural alternatives tactfully. // Hilf beim Hochzeitstoast. // Pomozi s govorom na vjenčanju.', [
        ['Arkadaş', 'Düğün konuşmamı dinler misin? "Muhterem davetliler, binaenaleyh bugün kardeşimin fevkalade düğünündeyiz…"', 'Will you listen to my wedding speech? "Esteemed guests, consequently today we are at my brother\'s extraordinary wedding…" // Hörst du dir meine Rede an? // Hoćeš li poslušati moj govor za vjenčanje? „Uvaženi uzvanici, prema tome danas smo na izvanrednom vjenčanju mog brata…“'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama sıradan kelimelerle çok basit olmaz mı?', 'But won\'t it be too plain with ordinary words? // Wird es nicht zu schlicht? // Ali neće li biti previše obično s običnim riječima?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: native alternatives – tümüyle, büyük ölçüde, aşağı yukarı, uygulamada – and how to choose between loan and native forms. // Grammatik: einheimische Alternativen. // Gramatika: domaće alternative.',
    v: [
      adv('tümüyle', 'entirely|wholly // gänzlich|völlig // u cijelosti|potpuno'),
      ph('büyük ölçüde', 'to a great extent|largely // weitgehend // u velikoj mjeri'),
      ph('aşağı yukarı', 'more or less|roughly // mehr oder weniger|ungefähr // manje-više|otprilike'),
    ],
    s: [
      s('Eski şehir merkezi depremden sonra tümüyle yeniden inşa edildi.', 'The old town centre was entirely rebuilt after the earthquake. // Das Zentrum wurde völlig neu aufgebaut. // Stari gradski centar je nakon zemljotresa u cijelosti obnovljen.', 'tümüyle'),
      s('Proje büyük ölçüde gönüllülerin emeğiyle tamamlandı.', 'The project was largely completed through volunteers\' work. // Weitgehend durch Freiwillige. // Projekat je u velikoj mjeri završen zahvaljujući radu volontera.', 'büyük ölçüde'),
      s('Buradan istasyona aşağı yukarı yirmi dakika sürer.', 'From here to the station takes roughly twenty minutes. // Etwa zwanzig Minuten. // Odavde do stanice treba otprilike dvadeset minuta.', 'aşağı yukarı'),
    ],
    g: gn('tr-g-loan-adverbs-en', 'Loan vs. native adverbs: a choice of style, not of meaning. 1) Many -en adverbs have Öz Türkçe or neutral alternatives created or popularised in the 20th century: tamamen ~ tümüyle / büsbütün; kısmen ~ bir ölçüde / kimi yönlerden; nispeten ~ görece; takriben ~ yaklaşık / aşağı yukarı; ekseriya ~ çoğunlukla; fiilen ~ uygulamada; bilhassa ~ özellikle. 2) Register: aşağı yukarı is conversational; yaklaşık is neutral; takriben is formal or old-fashioned. 3) Collocation matters: tamamen yanlış, büyük ölçüde doğru, kısmen haklı, görece düşük, fiilen imkânsız. 4) Many writers mix both sets; academic texts in education and social sciences often prefer native forms (görece, tümüyle), legal texts keep loans (hukuken, fiilen). 5) Avoid doubling: *tamamen tümüyle; *yaklaşık takriben. // Lehn- vs. einheimische Adverbien: eine Stilfrage. 1) tamamen ~ tümüyle; kısmen ~ bir ölçüde; nispeten ~ görece; takriben ~ yaklaşık / aşağı yukarı; ekseriya ~ çoğunlukla; fiilen ~ uygulamada; bilhassa ~ özellikle. 2) Register: aşağı yukarı umgangssprachlich, yaklaşık neutral, takriben formell. 3) Kollokationen: tamamen yanlış, büyük ölçüde doğru, kısmen haklı, görece düşük. 4) Sozialwissenschaften bevorzugen oft einheimische, Jura Lehnformen. 5) Keine Doppelung. // Posuđeni vs. domaći prilozi: pitanje stila. 1) tamamen ~ tümüyle; kısmen ~ bir ölçüde; nispeten ~ görece; takriben ~ yaklaşık / aşağı yukarı; ekseriya ~ çoğunlukla; fiilen ~ uygulamada; bilhassa ~ özellikle. 2) Registar: aşağı yukarı kolokvijalno, yaklaşık neutralno, takriben formalno. 3) Kolokacije: tamamen yanlış, büyük ölçüde doğru, kısmen haklı, görece düşük. 4) Društvene nauke često biraju domaće, pravo posuđene oblike. 5) Bez udvajanja.', [
      ['Raporun bulguları büyük ölçüde doğru, ama yorumlar kısmen tartışmalı.', 'The report\'s findings are largely correct, but the interpretations are partly debatable. // Weitgehend richtig, teilweise strittig. // Nalazi izvještaja su u velikoj mjeri tačni, ali tumačenja su djelimično sporna.'],
      ['Bu planı bu bütçeyle uygulamak uygulamada imkânsız.', 'Implementing this plan with this budget is impossible in practice. // In der Praxis unmöglich. // Provesti ovaj plan s ovim budžetom u praksi je nemoguće.'],
    ]),
    x: [
      K('word_categorization', [['loan // Lehnwort // posuđenica', ['takriben', 'ekseriya', 'fiilen']], ['native / neutral // einheimisch // domaće', ['yaklaşık', 'çoğunlukla', 'uygulamada']]]),
      Z('multiple_blanks', 'Açıklama ___ yanlış değil, ___ doğru. · Toplantı ___ iki saat sürdü.', ['tamamen :: tamamen,büyük ölçüde,aşağı yukarı', 'kısmen :: kısmen,tümüyle,takriben', 'aşağı yukarı :: aşağı yukarı,kısmen,fiilen']),
      I('sentence_transformation', 'Rewrite with native forms: Takriben yüz kişi katıldı ve toplantı nispeten sakin geçti. → … // Mit einheimischen Formen. // S domaćim oblicima.', 'Yaklaşık yüz kişi katıldı ve toplantı görece sakin geçti.|Aşağı yukarı yüz kişi katıldı ve toplantı görece sakin geçti.'),
      C('antonym_selection', 'Opposite in degree of "tümüyle"? // Gegenteil? // Suprotno?', ['kısmen', 'tamamen', 'büsbütün'], 0),
      C('correct_sentence_selection', 'Which collocation is natural? // Welche Kollokation ist natürlich? // Koja kolokacija je prirodna?', ['büyük ölçüde doğru', 'büyük ölçüde imkânsız takriben', 'aşağı yukarı kesinlikle'], 0),
    ],
  },
  8: {
    i: 'Culture: language purism debates – the 1930s language reform, Öz Türkçe coinages and the arguments on both sides. // Kultur: Sprachreinheitsdebatten. // Kultura: debate o jezičkom purizmu.',
    v: [
      n('özleştirme', 'purification (of the language)|replacing loanwords // die Sprachreinigung // pročišćavanje jezika'),
      n('uydurukça', '(pejorative) "made-up language" // (abwertend) „erfundene Sprache“ // (pogrdno) „izmišljeni jezik“', { reg: 'informal' }),
      adj('eskimiş', 'outdated|obsolete // veraltet // zastario'),
      n('sadeleştirme', 'simplification // die Vereinfachung // pojednostavljivanje'),
    ],
    s: [
      s('Özleştirme hareketi bugün de farklı biçimlerde tartışılıyor.', 'The language purification movement is still discussed in different ways today. // Die Sprachreinigung wird bis heute diskutiert. // Pokret pročišćavanja jezika i danas se raspravlja na različite načine.', 'Özleştirme'),
      s('Bazı yazarlar yeni türetilen kelimeleri küçümseyerek "uydurukça" diye nitelendirdi.', 'Some writers dismissively called the newly coined words "made-up language". // Manche nannten die Neubildungen abwertend „uydurukça“. // Neki pisci su nove riječi podrugljivo nazivali „uydurukça“.', 'uydurukça'),
      s('Dedemin mektuplarındaki pek çok kelime bugün eskimiş sayılıyor.', 'Many words in my grandfather\'s letters are considered outdated today. // Viele Wörter gelten heute als veraltet. // Mnoge riječi u djedovim pismima danas se smatraju zastarjelim.', 'eskimiş'),
      s('Eski metinlerin sadeleştirme yoluyla yeniden yayımlanması tartışmalı.', 'Republishing old texts in simplified form is controversial. // Vereinfachte Neuausgaben sind umstritten. // Ponovno objavljivanje starih tekstova u pojednostavljenom obliku je sporno.', 'sadeleştirme'),
    ],
    c: 'After the introduction of the Latin alphabet in 1928, the Turkish Language Association (Türk Dil Kurumu, founded in 1932 under the name Türk Dili Tetkik Cemiyeti) led a "language reform" (Dil Devrimi) that aimed to replace many Arabic and Persian loanwords with words of Turkic origin, either revived from older texts and dialects or newly derived from Turkish roots. Many of these words are now completely ordinary: okul (school, replacing mektep), uçak (aeroplane, replacing tayyare), sınav (exam, alongside imtihan), bilim (science, alongside ilim), özgür (free, alongside hür). The debate about özleştirme has continued ever since. Supporters see it as making the written language closer to everyday speech and easier for everyone to learn; critics argue that some coinages were artificial (the pejorative uydurukça), that the break cut readers off from Ottoman-era literature, and that a language naturally absorbs loanwords. Today most Turkish speakers use both layers freely, and the choice between, say, tamamen and tümüyle or ilim and bilim often signals style, register or a writer\'s cultural orientation rather than a difference in meaning. Bosnian speakers will find a parallel: Bosnian keeps many turcizmi (sokak, ćuprija, merak, avlija), and attitudes towards them are also part of discussions about language and identity. // Nach Einführung des lateinischen Alphabets 1928 führte die Türkische Sprachgesellschaft (Türk Dil Kurumu, 1932 als Türk Dili Tetkik Cemiyeti gegründet) eine Sprachreform (Dil Devrimi) an, die viele arabische und persische Lehnwörter durch Wörter türkischen Ursprungs ersetzen sollte – aus alten Texten und Dialekten wiederbelebt oder neu abgeleitet. Viele sind heute ganz normal: okul (statt mektep), uçak (statt tayyare), sınav (neben imtihan), bilim (neben ilim), özgür (neben hür). Befürworter sehen eine Annäherung der Schrift- an die Alltagssprache; Kritiker halten manche Neubildungen für künstlich (abwertend uydurukça), beklagen den Bruch mit der osmanischen Literatur und betonen, dass Sprachen Lehnwörter natürlich aufnehmen. Heute nutzen die meisten Sprecher beide Schichten; die Wahl (tamamen/tümüyle, ilim/bilim) signalisiert oft Stil, Register oder kulturelle Orientierung. Im Bosnischen gibt es eine Parallele: viele turcizmi (sokak, ćuprija, merak, avlija), deren Bewertung ebenfalls Teil von Identitätsdebatten ist. // Nakon uvođenja latinice 1928. Društvo za turski jezik (Türk Dil Kurumu, osnovano 1932. kao Türk Dili Tetkik Cemiyeti) predvodilo je jezičku reformu (Dil Devrimi) s ciljem da mnoge arapske i perzijske posuđenice zamijeni riječima turkijskog porijekla – oživljenim iz starih tekstova i dijalekata ili novoizvedenim. Mnoge su danas sasvim obične: okul (umjesto mektep), uçak (umjesto tayyare), sınav (uz imtihan), bilim (uz ilim), özgür (uz hür). Pristalice vide približavanje pisanog jezika svakodnevnom govoru; kritičari smatraju neke tvorenice vještačkim (pogrdno uydurukça), žale zbog prekida s osmanskom književnošću i ističu da jezik prirodno prima posuđenice. Danas većina govornika koristi oba sloja, a izbor (tamamen/tümüyle, ilim/bilim) često signalizira stil, registar ili kulturnu orijentaciju. U bosanskom postoji paralela: mnogi turcizmi (sokak, ćuprija, merak, avlija), a stavovi prema njima također su dio rasprava o jeziku i identitetu.',
    x: [
      M('word_matching', [['mektep', 'okul'], ['tayyare', 'uçak'], ['imtihan', 'sınav'], ['ilim', 'bilim'], ['hür', 'özgür']]),
      C('mc_comprehension', 'Which is an argument of critics of the reform? // Argument der Kritiker? // Argument kritičara?', ['the break cut readers off from Ottoman-era literature // Bruch mit osmanischer Literatur // prekid s osmanskom književnošću', 'it made the written language closer to speech // Nähe zur Alltagssprache // približavanje govoru', 'it introduced the Latin alphabet // führte das Alphabet ein // uvela latinicu'], 0),
      C('true_false', 'According to the text, today speakers must choose only one layer of vocabulary. // Man muss sich für eine Schicht entscheiden. // Mora se izabrati samo jedan sloj.', TF, 1),
      C('specific_information', 'In which year was the Turkish Language Association founded? // Gründungsjahr? // Godina osnivanja?', ['1932', '1928', '1923'], 0),
      W('open_question', 'Should a language "protect" itself from loanwords? Discuss with examples from Turkish and Bosnian (or another language) in 90–120 words; present both sides neutrally before giving your view. // Sollte eine Sprache sich vor Lehnwörtern „schützen“? // Treba li jezik „štititi“ od posuđenica?', 90, 120, 'Dillerin yabancı kelimelerden korunması gerekip gerekmediği eski bir tartışma. Özleştirmeyi savunanlara göre, halkın kolayca anlayacağı kelimeler eğitimde fırsat eşitliği sağlar; nitekim okul ve sınav gibi kelimeler bugün herkes tarafından kullanılıyor. Karşı görüştekiler ise dilin yaşayan bir varlık olduğunu, alıntı kelimelerin de kültürel bir zenginlik taşıdığını belirtiyor. Boşnakçadaki "sokak" ya da "merak" gibi Türkçe kökenli kelimeler buna güzel bir örnek. Şahsen ben zorla yasaklamaya değil, yeni kavramlar için anlaşılır karşılıklar önermeye taraftarım. Gerisini kullanıcılar zaten kendisi belirler.', ['both sides // beide Seiten // obje strane', 'examples // Beispiele // primjeri', 'own view // eigene Meinung // vlastiti stav'], { rubric: ['coherence', 'task', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Speaking: a formal speech – greeting, thanks, main message and closing in an elevated but natural register. // Sprechen: eine formelle Rede. // Govor: formalni govor.',
    v: [
      ph('takdirlerinize sunmak', 'to submit for your consideration // Ihrer Beurteilung vorlegen // predati na vašu ocjenu', { reg: 'formal' }),
      adv('katiyetle', 'with certainty|categorically // mit Bestimmtheit // sa sigurnošću|kategorički', { reg: 'formal' }),
      ph('kelimenin tam anlamıyla', 'in the true sense of the word|literally // im wahrsten Sinne des Wortes // u punom smislu riječi'),
    ],
    s: [
      s('Hazırladığımız projeyi takdirlerinize sunuyoruz.', 'We submit the project we have prepared for your consideration. // Wir legen Ihnen das Projekt vor. // Pripremljeni projekat predajemo na vašu ocjenu.', 'takdirlerinize sunuyoruz'),
      s('Bu iddiayı katiyetle reddediyoruz.', 'We categorically reject this claim. // Wir weisen dies entschieden zurück. // Ovu tvrdnju kategorički odbacujemo.', 'katiyetle'),
      s('Gönüllülerimiz kelimenin tam anlamıyla gece gündüz çalıştı.', 'Our volunteers worked day and night in the true sense of the word. // Im wahrsten Sinne Tag und Nacht. // Naši volonteri su u punom smislu riječi radili danonoćno.', 'kelimenin tam anlamıyla'),
    ],
    x: [
      O('sentence_ordering', 'Order the parts of a short formal speech. // Ordne die Teile. // Poredaj dijelove.', 'Sayın Başkan, değerli konuklar; hepinizi saygıyla selamlıyorum. || Bugün burada bulunmaktan büyük onur duyuyorum. || Bu kütüphane, kelimenin tam anlamıyla bir mahalle emeğinin ürünüdür. || Katkı sunan herkese şahsım ve kurumum adına teşekkür ederim. || Kütüphanemizin şehrimize hayırlı olmasını diliyorum.'),
      P('presentation', { q: 'Give a 90-second formal speech at the opening of a (fictional) community centre: greeting, thanks, one sentence about its purpose, one about the people who built it, closing wish. Use at least three formal adverbs (şahsen, bilhassa, kelimenin tam anlamıyla …) but keep it natural. // Formelle Rede (90 Sek.). // Formalni govor (90 sek).', m: 'Sayın Belediye Başkanım, değerli komşularım, sevgili gençler; hepinizi saygıyla selamlıyorum. Bugün burada, mahallemizin yeni kültür merkezinin açılışında bulunmaktan şahsen büyük mutluluk duyuyorum. Bu bina, kelimenin tam anlamıyla bir dayanışmanın ürünüdür: Duvarlarını ustalarımız ördü, kitaplıklarını gönüllülerimiz doldurdu, bahçesini çocuklarımız dikti. Bilhassa iki yıl boyunca hafta sonlarını bu projeye ayıran gönüllülerimize ayrıca teşekkür etmek istiyorum. Burası, yaşı ve dili ne olursa olsun herkesin buluşabileceği bir yer olacak. Kültür merkezimizin mahallemize ve şehrimize hayırlı olmasını diliyor, hepinizi saygıyla selamlıyorum.', e: ['saygıyla selamlıyorum', 'şahsen', 'kelimenin tam anlamıyla', 'bilhassa', 'hayırlı olmasını'] }),
      C('appropriate_response', 'At the end of a formal speech you want to invite questions. Best phrase? // Fragen einladen. // Pozvati na pitanja.', ['Sorularınız varsa memnuniyetle yanıtlamak isterim.', 'Soru var mı ya?', 'Binaenaleyh soru sorunuz mamafih.'], 0),
      P('read_aloud', { t: 'Muhterem misafirler, bu eser kelimenin tam anlamıyla bir mahalle emeğinin ürünüdür; katkı sunan herkese şahsım adına teşekkür ederim.' }),
    ],
  },
  10: {
    i: 'Chapter review: -en adverbs, register choice, native alternatives, purism debates. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Resmî olmak, eskimiş kelimeler kullanmak demek değildir.', 'Being formal does not mean using outdated words. // Formell heißt nicht veraltet. // Biti formalan ne znači koristiti zastarjele riječi.', 'eskimiş'),
    ],
    x: [
      Z('multiple_blanks', 'Toplantıya ___ üç yüz kişi katıldı. · Afetzedelere hem maddeten hem ___ destek olduk. · Kanun yürürlükte ama ___ uygulanmıyor.', ['takriben :: takriben,katiyen,hukuken', 'manen :: manen,resmen,şahsen', 'fiilen :: fiilen,nispeten,mecburen']),
      M('word_matching', [['ekseriya', 'çoğunlukla'], ['nispeten', 'görece'], ['bilhassa', 'özellikle'], ['takriben', 'yaklaşık'], ['fiilen', 'uygulamada']]),
      C('reverse_translation', 'Personally, I find this decision partly fair. // Persönlich finde ich die Entscheidung teilweise gerecht. // Lično, ovu odluku smatram djelimično pravednom.', ['Şahsen bu kararı kısmen adil buluyorum.', 'Şahsen bu kararı katiyen adil buluyorum.', 'Takriben bu kararı şahsen adil buluyorum.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Resmî olmak, eskimiş kelimeler kullanmak demek değildir.|Resmî olmak eskimiş kelimeler kullanmak demek değildir.|Resmi olmak, eskimiş kelimeler kullanmak demek değildir.', { a: 'Resmî olmak, eskimiş kelimeler kullanmak demek değildir.' }),
      C('scenario_decision', 'You are writing a formal complaint to a ministry. Which style is best? // Beschwerde an ein Ministerium. // Žalba ministarstvu.', ['formal but modern: bu nedenle, özellikle, yaklaşık, plus a few established -en adverbs // formell, aber modern // formalno, ali moderno', 'as many archaic words as possible // möglichst archaisch // što arhaičnije', 'chat style with abbreviations // Chatstil // stil ćaskanja'], 0),
      W('text_correction', 'This announcement is overloaded with archaic words. Rewrite it in modern formal Turkish (50–70 words): "Muhterem sakinlerimiz, binaenaleyh su tesisatında mütemadiyen arıza vuku bulmaktadır; mamafih tamirat peyderpey icra edilecektir. Takriben üç gün sürecek tamirat esnasında ekseriya su olmayacaktır." // Modern formell umschreiben. // Prepiši moderno formalno.', 50, 70, 'Değerli sakinlerimiz,\n\nSu tesisatında sık sık arıza meydana gelmektedir. Bu nedenle onarım çalışmaları aşamalı olarak yapılacaktır. Yaklaşık üç gün sürecek çalışmalar sırasında suyun çoğu zaman kesik olacağını bildirir, anlayışınız için teşekkür ederiz.\n\nSite Yönetimi', ['modern formal register // modern formell // moderno formalno', 'same content // gleicher Inhalt // isti sadržaj', 'clear structure // klare Struktur // jasna struktura'], { rubric: ['formality', 'clarity', 'grammar'] }),
      R('free_conversation', 'Discuss with a Turkish friend: Do you prefer writers who use many older loanwords or those who write in plain modern Turkish? Why? // Welche Schreibweise bevorzugst du? // Koji stil pisanja preferiraš?', [
        ['Arkadaş', 'Ben eski kelimeleri seviyorum; dile bir derinlik katıyorlar. Sence modern sade Türkçe biraz yavan değil mi?', 'I love old words; they add depth to the language. Don\'t you think plain modern Turkish is a bit bland? // Ist modernes Türkisch nicht fade? // Ja volim stare riječi; daju jeziku dubinu. Ne misliš li da je jednostavan moderni turski malo bljutav?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama gençler eski kelimeleri anlamazsa, eski edebiyatı nasıl okuyacaklar?', 'But if young people don\'t understand old words, how will they read older literature? // Wie lesen die Jungen dann alte Literatur? // Ali ako mladi ne razumiju stare riječi, kako će čitati staru književnost?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
module.exports = fin(ch);
