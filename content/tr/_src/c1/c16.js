const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c16 — Yeniden İfade ve Özetleme (paraphrase-summary-structures). The report, lecture and dialogue are fictional; all figures in them are invented for practice.
const ch = {
  1: {
    i: 'Summary language: in other words, supporting idea, key point, essence, to make a summary, to distil, word for word. // Sprache des Zusammenfassens. // Jezik sažimanja.',
    r: 'ozetlemek ana-fikir kisa-ve-oz ana-hatlariyla toparlamak',
    v: [
      ph('başka bir deyişle', 'in other words // mit anderen Worten // drugim riječima'),
      ph('diğer bir ifadeyle', 'in other words (formal) // anders ausgedrückt // drugačije rečeno'),
      ph('yardımcı fikir', 'supporting idea // der Nebengedanke|unterstützende Gedanke // pomoćna ideja'),
      ph('kilit nokta', 'key point|crux // der springende Punkt // ključna tačka'),
      n('öz', 'essence|core|gist // der Kern|das Wesentliche // suština|bit'),
      ph('özet çıkarmak', 'to make a summary // eine Zusammenfassung machen // napraviti sažetak'),
      vb('damıtmak', 'damıtıyorum', 'to distil // destillieren // destilirati'),
      ph('kelimesi kelimesine', 'word for word // Wort für Wort // od riječi do riječi'),
    ],
    s: [
      s('Proje bütçeyi aştı; başka bir deyişle ek kaynak bulmamız gerekiyor.', 'The project exceeded its budget; in other words, we need to find extra funds. // Mit anderen Worten: mehr Geld. // Projekat je premašio budžet; drugim riječima, moramo naći dodatna sredstva.', 'başka bir deyişle'),
      s('Katılım düşük kaldı; diğer bir ifadeyle kampanya hedefine ulaşamadı.', 'Turnout remained low; in other words, the campaign didn\'t reach its goal. // Anders gesagt: Ziel verfehlt. // Odziv je bio slab; drugačije rečeno, kampanja nije postigla cilj.', 'diğer bir ifadeyle'),
      s('Her paragrafta bir ana fikir ve birkaç yardımcı fikir bulunur.', 'Each paragraph contains one main idea and several supporting ideas. // Hauptgedanke und Nebengedanken. // Svaki paragraf ima jednu glavnu i nekoliko pomoćnih ideja.', 'yardımcı fikir'),
      s('Tartışmanın kilit noktası maliyet değil, güvenlikti.', 'The crux of the debate was not cost but safety. // Der springende Punkt war Sicherheit. // Ključna tačka rasprave nije bila cijena, nego sigurnost.', 'kilit noktası'),
      s('Uzun konuşmanın özü aslında tek bir cümleydi.', 'The essence of the long speech was really a single sentence. // Der Kern war ein Satz. // Suština dugog govora zapravo je bila jedna rečenica.', 'özü'),
      s('Her bölümden yarım sayfalık bir özet çıkarın.', 'Make a half-page summary of each chapter. // Fasst jedes Kapitel zusammen. // Napravite sažetak od pola stranice za svako poglavlje.', 'özet çıkarın'),
      s('İyi bir özet, uzun bir metni birkaç cümleye damıtır.', 'A good summary distils a long text into a few sentences. // Eine gute Zusammenfassung destilliert. // Dobar sažetak destilira dug tekst u nekoliko rečenica.', 'damıtır'),
      s('Özette kaynak metni kelimesi kelimesine tekrarlamayın.', 'Don\'t repeat the source text word for word in a summary. // Nicht Wort für Wort wiederholen. // U sažetku ne ponavljajte izvorni tekst od riječi do riječi.', 'kelimesi kelimesine'),
    ],
    x: [
      M('word_matching', [['başka bir deyişle', 'in other words // mit anderen Worten // drugim riječima'], ['kilit nokta', 'key point // springender Punkt // ključna tačka'], ['öz', 'essence // Kern // suština'], ['damıtmak', 'to distil // destillieren // destilirati'], ['kelimesi kelimesine', 'word for word // Wort für Wort // od riječi do riječi']]),
      M('definition_matching', [['ana fikir', 'metnin asıl söylemek istediği'], ['yardımcı fikir', 'ana fikri destekleyen düşünce'], ['özet', 'bir metnin kısaltılmış hâli'], ['kilit nokta', 'bir konunun en can alıcı yeri']]),
      C('vocabulary_in_context', 'Satışlar yüzde yirmi düştü; ___ ilk çeyrek kötü geçti.', ['başka bir deyişle', 'kelimesi kelimesine', 'yardımcı fikir'], 0),
      Z('fill_blank', 'Bu raporun ___ şu: Bütçe yetersiz. · Lütfen bu makaleden yarım sayfalık bir özet ___.', ['özü :: özü,dili,sesi', 'çıkarın :: çıkarın,koyun,verin']),
      I('vocabulary_recall', 'Turkish for "word for word"? // Türkisch für „Wort für Wort“? // Turski za „od riječi do riječi“?', 'kelimesi kelimesine|kelime kelime'),
    ],
  },
  2: {
    i: 'Reading: extracts from a long (fictional) municipal report on urban green spaces. All figures are invented. Practise identifying main points for a summary. // Lesen: ein fiktiver städtischer Bericht. // Čitanje: izmišljeni općinski izvještaj.',
    v: [
      ph('faaliyet raporu', 'annual activity report // der Tätigkeitsbericht // izvještaj o radu'),
      n('bulgular', 'findings // die Befunde|Ergebnisse // nalazi'),
      ph('sonuç bölümü', 'conclusion section // der Schlussteil // zaključni dio'),
      ph('karar verici', 'decision-maker // der Entscheidungsträger // donosilac odluka'),
    ],
    s: [
      s('Belediyenin yıllık faaliyet raporu internet sitesinde yayımlandı.', 'The municipality\'s annual activity report was published on its website. // Der Tätigkeitsbericht wurde veröffentlicht. // Godišnji izvještaj o radu općine objavljen je na njenoj stranici.', 'faaliyet raporu'),
      s('Araştırmanın bulguları beklentilerle örtüşmüyor.', 'The study\'s findings do not match expectations. // Die Befunde decken sich nicht. // Nalazi istraživanja ne poklapaju se s očekivanjima.', 'bulguları'),
      s('Pek çok okuyucu önce raporun sonuç bölümünü okur.', 'Many readers read the conclusion section of a report first. // Viele lesen zuerst den Schluss. // Mnogi čitaoci prvo pročitaju zaključni dio izvještaja.', 'sonuç bölümünü'),
      s('Rapor, karar vericilere üç somut öneri sunuyor.', 'The report offers decision-makers three concrete recommendations. // Drei Empfehlungen für Entscheidungsträger. // Izvještaj donosiocima odluka nudi tri konkretne preporuke.', 'karar vericilere'),
    ],
    rd: rd('Kentsel Yeşil Alanlar Raporu (özet bölümler)', 'professional',
      '(Bu rapor kurgusaldır; "Kurgusal Şehir" adlı hayalî bir belediye için yazılmıştır ve içindeki bütün sayılar örnek amaçlı uydurulmuştur.)\n\n1. GİRİŞ\n\nBu rapor, Kurgusal Şehir\'deki kamusal yeşil alanların mevcut durumunu, kullanım biçimlerini ve gelecekteki ihtiyaçlarını değerlendirmek amacıyla hazırlanmıştır. Çalışma kapsamında şehirdeki 48 park yerinde incelenmiş, 1.200 kişiyle anket yapılmış ve mahalle temsilcileriyle altı odak grup görüşmesi gerçekleştirilmiştir.\n\n2. BULGULAR\n\n2.1. Erişim: Şehir merkezindeki mahallelerde yaşayanların büyük bölümü, en yakın parka on dakikadan kısa sürede yürüyerek ulaşabildiğini belirtmiştir. Buna karşılık son on yılda hızla büyüyen çevre mahallelerde bu oran belirgin biçimde düşmektedir. Başka bir deyişle, şehrin büyüdüğü yerlerde yeşil alan yatırımı nüfus artışının gerisinde kalmıştır.\n\n2.2. Kullanım: Ankete katılanların yarıdan fazlası parkları en çok yürüyüş ve çocuklarıyla vakit geçirmek için kullandığını ifade etmiştir. Gençler ise spor alanlarının yetersizliğinden ve akşam saatlerindeki aydınlatma eksikliğinden yakınmaktadır.\n\n2.3. Bakım: İncelenen parkların yaklaşık üçte birinde oyun aletlerinin eskidiği, bank ve çöp kutularının yetersiz olduğu tespit edilmiştir. Odak grup görüşmelerinde katılımcılar, bakım sorunlarının parkların güvenlik algısını doğrudan etkilediğinin altını çizmiştir.\n\n3. SONUÇ VE ÖNERİLER\n\nBulgular, Kurgusal Şehir\'de yeşil alanların varlığından çok dağılımı ve niteliği konusunda sorunlar bulunduğunu göstermektedir. Bu doğrultuda karar vericilere şu öneriler sunulmaktadır: (1) Yeni imar planlarında çevre mahallelerde park yapımına öncelik verilmesi; (2) mevcut parkların aydınlatma ve oyun alanlarının yenilenmesi; (3) gençlerin ve mahalle sakinlerinin park tasarım süreçlerine katılımını sağlayacak düzenli bir danışma mekanizması kurulması.',
      null,
      [
        q('main_idea', 'Raporun temel sonucu nedir?', ['Sorun yeşil alanların varlığından çok dağılımı ve niteliğindedir.', 'Şehirde hiç park yoktur.', 'Parklar tamamen yeterlidir.'], 0),
        q('specific_information', 'Rapor hangi yöntemleri kullanmış?', ['Yerinde inceleme, anket ve odak grup görüşmeleri', 'Yalnızca uydu fotoğrafları', 'Yalnızca belediye kayıtları'], 0),
        q('specific_information', 'Gençler en çok neden şikâyet ediyor?', ['Spor alanlarının ve akşam aydınlatmasının yetersizliğinden', 'Parkların çok kalabalık olmasından', 'Köpeklerden'], 0),
        q('mc_comprehension', '"Başka bir deyişle" ile başlayan cümle (2.1) ne işlev görüyor?', ['Önceki bulguyu daha genel bir sonuca çeviriyor', 'Yeni bir konuya geçiyor', 'Bulguyu reddediyor'], 0),
        q('contextual_vocabulary', '"Yatırım nüfus artışının gerisinde kalmıştır" ne anlama gelir?', ['Yatırım, artan nüfusa yetişememiştir', 'Yatırım nüfustan fazladır', 'Nüfus azalmıştır'], 0),
        q('true_false', 'Rapordaki sayılar gerçek bir belediyeye aittir.', ['Doğru', 'Yanlış'], 1),
      ],
      [['kamusal', 'public // öffentlich // javni'], ['odak grup', 'focus group // Fokusgruppe // fokus grupa'], ['erişim', 'access // Zugang // pristup'], ['yakınmak', 'to complain // klagen // žaliti se'], ['güvenlik algısı', 'perceived safety // Sicherheitsgefühl // osjećaj sigurnosti'], ['imar planı', 'zoning plan // Bebauungsplan // urbanistički plan']]),
    x: [
      K('word_categorization', [['main finding // Hauptbefund // glavni nalaz', ['Çevre mahallelerde parka erişim düşük.', 'Bakım sorunları güvenlik algısını etkiliyor.']], ['supporting detail // Detail // detalj', ['48 park incelendi.', '1.200 kişiyle anket yapıldı.']]]),
      C('long_reading', 'Which sentence best states the essence of the report in one line? // Kern in einem Satz? // Suština u jednoj rečenici?', ['Kurgusal Şehir\'in yeşil alanları eşit dağılmamış ve bakıma muhtaç; rapor öncelikli yatırım ve katılım öneriyor.', 'Kurgusal Şehir\'de 48 park var.', 'Gençler spor yapmayı seviyor.'], 0),
      M('word_matching', [['erişim', 'access // Zugang // pristup'], ['odak grup', 'focus group // Fokusgruppe // fokus grupa'], ['imar planı', 'zoning plan // Bebauungsplan // urbanistički plan'], ['yakınmak', 'to complain // klagen // žaliti se']]),
      W('summarization', 'Write an abstract-style summary of the report (80–100 words): purpose, method, main findings, recommendations. Use summary verbs (ele almak, ortaya koymak, önermek). // Kurzfassung (80–100 Wörter). // Sažetak (80–100 riječi).', 80, 100, 'Bu kurgusal rapor, Kurgusal Şehir\'deki kamusal yeşil alanların durumunu ele almaktadır. Yerinde incelemeler, 1.200 kişilik bir anket ve odak grup görüşmelerine dayanan çalışma, merkez mahallelerde parklara erişimin iyi olduğunu, ancak hızla büyüyen çevre mahallelerde yetersiz kaldığını ortaya koymaktadır. Ayrıca parkların önemli bir kısmında bakım ve aydınlatma eksiklikleri tespit edilmiştir. Rapor, çevre mahallelerde yeni park yapımına öncelik verilmesini, mevcut parkların yenilenmesini ve sakinlerin tasarım süreçlerine katılımını sağlayacak bir danışma mekanizması kurulmasını önermektedir.', ['purpose + method // Zweck + Methode // cilj + metoda', 'findings // Befunde // nalazi', 'recommendations // Empfehlungen // preporuke', 'no opinion // keine Meinung // bez mišljenja']),
    ],
  },
  3: {
    i: 'Grammar: paraphrasing structures – reformulation markers, synonyms, word-class change, voice change, perspective change. // Grammatik: Paraphrasestrukturen. // Gramatika: strukture parafraze.',
    v: [
      ph('aslına sadık', 'faithful to the original // originalgetreu // vjeran originalu'),
      ph('yorum katmak', 'to add one\'s own interpretation // eigene Deutung hinzufügen // dodati vlastito tumačenje'),
      vb('eksiltmek', 'eksiltiyorum', 'to diminish|to leave out|to reduce // verringern|weglassen // umanjiti|izostaviti'),
    ],
    s: [
      s('Çeviri, aslına sadık ama biraz ağır olmuş.', 'The translation is faithful to the original but a bit heavy. // Originalgetreu, aber schwerfällig. // Prijevod je vjeran originalu, ali pomalo težak.', 'aslına sadık'),
      s('Özet yazarken metne kendi yorumunu katmamalısın.', 'When writing a summary you shouldn\'t add your own interpretation to the text. // Keine eigene Deutung. // Kad pišeš sažetak, ne smiješ dodavati vlastito tumačenje.', 'yorumunu katmamalısın'),
      s('Editör, metinden hiçbir önemli bilgiyi eksiltmeden kısaltmış.', 'The editor shortened the text without leaving out any important information. // Gekürzt, ohne Wichtiges wegzulassen. // Urednik je skratio tekst ne izostavivši nijednu važnu informaciju.', 'eksiltmeden'),
    ],
    g: gn('tr-g-paraphrase-summary-structures', 'Reformulation markers: başka bir deyişle / diğer bir ifadeyle (formal), yani (spoken), daha açık bir ifadeyle, kısacası / özetle. Paraphrase techniques: (1) synonyms (artış → yükselme, önemli → kayda değer); (2) change word class (Fiyatlar arttı → fiyat artışı; karar verdi → karar aldı); (3) active ↔ passive (Belediye parkı yeniledi → Park belediye tarafından yenilendi); (4) change perspective/order (Bu nedenle … → … sonucunda …). Keep the meaning, don\'t add opinions (yorum katmamak), don\'t leave out key information (eksiltmemek). // Umformulierung: başka bir deyişle / diğer bir ifadeyle, yani, daha açık bir ifadeyle, kısacası. Techniken: Synonyme; Wortart wechseln (arttı → artış); Aktiv ↔ Passiv; Perspektive ändern. Bedeutung erhalten, keine Meinung, nichts Wichtiges weglassen. // Preformulisanje: başka bir deyişle / diğer bir ifadeyle, yani, daha açık bir ifadeyle, kısacası. Tehnike: sinonimi; promjena vrste riječi (arttı → artış); aktiv ↔ pasiv; promjena perspektive. Sačuvati značenje, bez mišljenja, ništa važno ne izostaviti.', [
      ['Kira fiyatları hızla yükseldi. → Kira fiyatlarında hızlı bir artış yaşandı.', 'Rents rose quickly. → There was a rapid increase in rents. // Mieten stiegen schnell. → Es gab einen schnellen Anstieg. // Kirije su brzo porasle. → Došlo je do brzog rasta kirija.'],
      ['Belediye eski kütüphaneyi yeniledi. → Eski kütüphane belediye tarafından yenilendi.', 'The municipality renovated the old library. → The old library was renovated by the municipality. // Aktiv → Passiv. // Općina je obnovila staru biblioteku. → Staru biblioteku obnovila je općina.'],
    ]),
    x: [
      I('sentence_transformation', 'Paraphrase with a noun: İşsizlik oranı geçen yıl düştü. → Geçen yıl işsizlik oranında bir … yaşandı. // Mit Nomen. // S imenicom.', 'düşüş|azalma|gerileme'),
      I('sentence_transformation', 'Paraphrase in the passive: Araştırmacılar 500 kişiyle görüştü. → 500 kişiyle … // Passiv. // Pasiv.', 'görüşüldü|araştırmacılar tarafından görüşüldü|görüşme yapıldı'),
      C('correct_sentence_selection', 'Which paraphrase adds an opinion (and is therefore unfaithful)? Original: "Toplantıya az kişi katıldı." // Welche Paraphrase fügt Meinung hinzu? // Koja parafraza dodaje mišljenje?', ['Toplantıya katılım ne yazık ki utanç verici derecede düşüktü.', 'Toplantıya katılım düşüktü.', 'Toplantıya katılanların sayısı azdı.'], 0),
      M('word_matching', [['önemli', 'kayda değer'], ['artmak', 'yükselmek'], ['sorun', 'mesele'], ['sonuç olarak', 'netice itibarıyla']]),
      Z('fill_blank', 'Gelirler düştü; ___ ifadeyle şirket küçülmek zorunda.', ['diğer bir :: diğer bir,kelimesi,aslına']),
    ],
  },
  4: {
    i: 'Listening: a short (fictional) university lecture on "the attention economy" – take notes and summarise. // Hören: eine fiktive Vorlesung zum Zusammenfassen. // Slušanje: izmišljeno predavanje za sažimanje.',
    v: [
      adj('can alıcı', 'crucial|vital (the heart of the matter) // entscheidend // ključni|najvažniji'),
      n('şema', 'diagram|scheme|outline // das Schema // shema|dijagram'),
      ph('satır arası', 'between the lines // zwischen den Zeilen // između redova'),
    ],
    s: [
      s('Konunun can alıcı noktasına gelmeden konuşma bitti.', 'The talk ended before it got to the crux of the matter. // Bevor es zum entscheidenden Punkt kam. // Govor je završio prije nego što se došlo do suštine.', 'can alıcı'),
      s('Not alırken basit bir şema çizmek çok işe yarar.', 'Drawing a simple diagram is very useful when taking notes. // Ein einfaches Schema hilft. // Pri vođenju bilješki jednostavna shema mnogo pomaže.', 'şema'),
      s('Mektubun satır aralarında büyük bir hayal kırıklığı seziliyordu.', 'Great disappointment could be sensed between the lines of the letter. // Zwischen den Zeilen Enttäuschung. // Između redova pisma osjećalo se veliko razočarenje.', 'satır aralarında'),
    ],
    x: [
      C('extended_listening', 'What is the lecturer\'s central claim? // Zentrale These? // Glavna teza?', ['our attention has become a scarce resource that companies compete for // Aufmerksamkeit ist ein knappes Gut // naša pažnja postala je oskudan resurs', 'smartphones should be banned // Smartphones verbieten // pametne telefone treba zabraniti', 'advertising is disappearing // Werbung verschwindet // reklame nestaju'], 0, { a: '(Kurgusal bir derstir.) Arkadaşlar, bugünkü konumuz "dikkat ekonomisi". Kavramın özü şu: Bilgi bol, ama bizim dikkatimiz sınırlı. Başka bir deyişle, artık kıt olan şey bilgi değil, dikkat. Bu nedenle pek çok dijital şirket, ürün olarak aslında bizim dikkatimizi satıyor; ne kadar uzun süre ekranda kalırsak, o kadar çok reklam gösterilebiliyor. Bunu sağlamak için bildirimler, sonsuz kaydırma ve otomatik oynatma gibi tasarım özellikleri kullanılıyor. Ancak burada can alıcı bir noktayı vurgulamak istiyorum: Bu, teknolojinin kendisinin kötü olduğu anlamına gelmez. Sorun, tasarımın kimin çıkarına göre yapıldığıdır. Derste üç çözüm yolunu tartışacağız: bireysel alışkanlıklar, şirketlerin tasarım etiği ve kamusal düzenlemeler. Kısacası, dikkatimizi geri kazanmak hem kişisel hem de toplumsal bir mesele.' }),
      O('sentence_ordering', 'Order your lecture notes. // Ordne die Notizen. // Poredaj bilješke.', 'Tanım: bilgi bol, dikkat kıt || Şirketler dikkati satıyor (reklam) || Araçlar: bildirim, sonsuz kaydırma, otomatik oynatma || Uyarı: teknoloji kötü değil, tasarım kimin çıkarına? || Üç çözüm: birey, şirket etiği, düzenleme', { a: 'Kavramın özü şu: Bilgi bol, ama bizim dikkatimiz sınırlı. Şirketler dikkatimizi satıyor. Bildirimler, sonsuz kaydırma ve otomatik oynatma kullanılıyor. Bu, teknolojinin kötü olduğu anlamına gelmez. Üç çözüm yolunu tartışacağız.' }),
      C('speaker_intention', 'Why does the lecturer say "Bu, teknolojinin kendisinin kötü olduğu anlamına gelmez"? // Warum dieser Satz? // Zašto ta rečenica?', ['to prevent an oversimplified conclusion // um Vereinfachung zu verhindern // da spriječi pojednostavljen zaključak', 'to change the topic // Themenwechsel // da promijeni temu', 'to advertise a product // Werbung // da reklamira proizvod'], 0, { a: 'Ancak burada can alıcı bir noktayı vurgulamak istiyorum: Bu, teknolojinin kendisinin kötü olduğu anlamına gelmez. Sorun, tasarımın kimin çıkarına göre yapıldığıdır.' }),
      I('listen_type', 'Write the "in other words" sentence. // Schreib den Satz mit „başka bir deyişle“. // Napiši rečenicu s „başka bir deyişle“.', 'Başka bir deyişle, artık kıt olan şey bilgi değil, dikkat.|Başka bir deyişle artık kıt olan şey bilgi değil, dikkat.', { a: 'Başka bir deyişle, artık kıt olan şey bilgi değil, dikkat.' }),
      W('summarization', 'Summarise the lecture in 50–70 words for a classmate who missed it. // Fasse für einen Kommilitonen zusammen. // Sažmi za kolegu.', 50, 70, 'Hoca, "dikkat ekonomisi" kavramını anlattı. Buna göre bilgi bol, ama dikkatimiz sınırlı; şirketler de aslında dikkatimizi reklamcılara satıyor. Bunun için bildirimler, sonsuz kaydırma ve otomatik oynatma gibi tasarımlar kullanılıyor. Hoca, sorunun teknolojinin kendisi değil, tasarımın kimin çıkarına yapıldığı olduğunun altını çizdi. Derste bireysel, şirket etiğiyle ilgili ve yasal olmak üzere üç çözüm yolu tartışılacak.', ['main claim // Hauptthese // glavna teza', 'key nuance // Nuance // nijansa', 'concise // knapp // sažeto'], { a: 'Bilgi bol, ama bizim dikkatimiz sınırlı. Şirketler dikkatimizi satıyor. Sorun, tasarımın kimin çıkarına göre yapıldığıdır. Üç çözüm yolunu tartışacağız.' }),
    ],
  },
  5: {
    i: 'Writing: a summary – select, condense, reformulate, keep proportions, no opinions. // Schreiben: eine Zusammenfassung. // Pisanje: sažetak.',
    v: [
      vb('ayıklamak', 'ayıklıyorum', 'to sort out|to weed out|to pick out // aussortieren // probrati|odstraniti'),
      vb('yoğunlaştırmak', 'yoğunlaştırıyorum', 'to condense|to concentrate // verdichten|konzentrieren // zgusnuti|koncentrisati'),
      vb('kısaltmak', 'kısaltıyorum', 'to shorten|to abbreviate // kürzen // skratiti'),
    ],
    s: [
      s('Önce gereksiz örnekleri ayıkla, sonra ana fikirleri yaz.', 'First weed out unnecessary examples, then write down the main ideas. // Erst Unnötiges aussortieren. // Prvo odstrani nepotrebne primjere, pa zapiši glavne ideje.', 'ayıkla'),
      s('Üç sayfalık bilgiyi tek paragrafta yoğunlaştırdı.', 'She condensed three pages of information into one paragraph. // Drei Seiten in einem Absatz. // Tri stranice informacija zgusnula je u jedan paragraf.', 'yoğunlaştırdı'),
      s('Metni kısaltırken anlamı bozmamaya dikkat et.', 'When shortening the text, be careful not to distort the meaning. // Beim Kürzen Sinn bewahren. // Kad skraćuješ tekst, pazi da ne narušiš značenje.', 'kısaltırken'),
    ],
    x: [
      K('word_categorization', [['keep // behalten // zadržati', ['ana fikir', 'temel bulgular', 'sonuç']], ['remove // entfernen // izbaciti', ['uzun örnekler', 'tekrarlar', 'kendi yorumun']]]),
      O('sentence_ordering', 'Order the steps of writing a summary. // Ordne die Schritte. // Poredaj korake.', 'Metni bir kez baştan sona oku. || Her paragrafın ana fikrini işaretle. || Gereksiz örnekleri ve tekrarları ayıkla. || Ana fikirleri kendi cümlelerinle yeniden ifade et. || Özeti kaynakla karşılaştırıp kontrol et.'),
      I('sentence_transformation', 'Condense into one sentence (-An): Pek çok öğrenci yurtta kalıyor. Bu öğrenciler çalışma salonlarından şikâyetçi. → … // Verdichte. // Sažmi.', 'Yurtta kalan pek çok öğrenci çalışma salonlarından şikâyetçi.|Yurtta kalan öğrencilerin çoğu çalışma salonlarından şikâyetçi.'),
      W('summarization', 'Summarise the reading text from Chapter 10 l02 ("Boşalan plazalar, dolan mahalleler") – or any long article you know – in exactly 100–120 words. Keep proportions, use at least two reformulation markers and three summary verbs. // Zusammenfassung 100–120 Wörter. // Sažetak 100–120 riječi.', 100, 120, 'Kurgusal bir köşe yazısı olan "Boşalan plazalar, dolan mahalleler", uzaktan çalışmanın şehir yaşamı üzerindeki etkilerini ele almaktadır. Yazar, iş merkezlerinin çevresindeki lokanta ve dükkânların müşteri kaybettiğini, buna karşılık yerleşim bölgelerindeki kahvecilerin ve fırınların canlandığını belirtmektedir. Başka bir deyişle, şehrin ekonomik hareketliliği merkezden mahallelere kaymaktadır. Ancak yazar, bu değişimin herkesi aynı biçimde etkilemediğinin altını çizer: Kasiyerler, şoförler ve hemşireler gibi yerinde çalışmak zorunda olanlar için "esnek çalışma" bir seçenek değildir. Yazı, boşalan ofis binalarının nasıl dönüştürüleceği sorusunu gündeme getirmekte ve şehirlerin değişen alışkanlıklara göre yeniden düşünülmesi gerektiği sonucuna varmaktadır. Kısacası, uzaktan çalışma yalnızca işi değil, şehrin kendisini de dönüştürmektedir.', ['100–120 words // Wörter // riječi', 'proportions kept // Proportionen // proporcije', 'markers + summary verbs // Marker + Verben // markeri + glagoli'], { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: checking understanding in a project meeting – paraphrasing what someone said to make sure you got it right. // Dialog: Verständnis prüfen. // Dijalog: provjera razumijevanja.',
    v: [
      ph('anladığım kadarıyla', 'as far as I understand // soweit ich verstehe // koliko sam razumio'),
      vb('netleştirmek', 'netleştiriyorum', 'to clarify|to make precise // präzisieren|klären // razjasniti|precizirati'),
      ph('açıklık getirmek', 'to shed light on|to clarify // Klarheit schaffen // rasvijetliti|razjasniti'),
    ],
    s: [
      s('Anladığım kadarıyla toplantı yarına ertelendi, değil mi?', 'As far as I understand, the meeting has been postponed to tomorrow, right? // Soweit ich verstehe … // Koliko sam razumio, sastanak je odgođen za sutra, zar ne?', 'Anladığım kadarıyla'),
      s('Başlamadan önce hedefleri netleştirelim.', 'Before we start, let\'s clarify the goals. // Lasst uns die Ziele klären. // Prije početka, razjasnimo ciljeve.', 'netleştirelim'),
      s('Bakanlık, tartışmalı konuya bir açıklamayla açıklık getirdi.', 'The ministry clarified the controversial issue with a statement. // Das Ministerium schuf Klarheit. // Ministarstvo je saopćenjem rasvijetlilo sporno pitanje.', 'açıklık getirdi'),
    ],
    d: dl('Doğru anladım mı? // Habe ich richtig verstanden? // Jesam li dobro razumio?', 'Fictional: project manager Zeynep explains changes; new team member Emir checks his understanding. // Fiktiv: Projektbesprechung. // Izmišljeno: sastanak tima.', [
      ['Zeynep', 'Müşteri, uygulamanın ilk sürümünü Mart yerine Nisan sonunda istiyor, ama bunun karşılığında iki yeni özellik ekletmek istiyor: çevrimdışı mod ve karanlık tema. Bütçe değişmiyor.', 'The client wants the first version of the app at the end of April instead of March, but in return wants two new features: offline mode and dark theme. The budget stays the same. // Später, aber zwei neue Funktionen; Budget gleich. // Klijent želi prvu verziju aplikacije krajem aprila umjesto marta, ali zauzvrat želi dvije nove funkcije: offline način i tamnu temu. Budžet se ne mijenja.'],
      ['Emir', 'Anladığım kadarıyla, bir ay fazladan süremiz var ama iş yükü de artıyor. Başka bir deyişle, ek süre aslında yeni özelliklere gidiyor; değil mi?', 'As far as I understand, we have an extra month, but the workload also increases. In other words, the extra time actually goes to the new features, right? // Mit anderen Worten … // Koliko sam razumio, imamo mjesec dana više, ali se i obim posla povećava. Drugim riječima, dodatno vrijeme zapravo ide na nove funkcije, zar ne?'],
      ['Zeynep', 'Aynen öyle. Bir de şunu netleştireyim: Karanlık tema kolay, ama çevrimdışı mod veritabanı yapısını etkiliyor.', 'Exactly. And let me clarify this: the dark theme is easy, but offline mode affects the database structure. // Lass mich präzisieren … // Upravo tako. I da razjasnim: tamna tema je laka, ali offline način utiče na strukturu baze podataka.'],
      ['Emir', 'Yani şunu mu demek istiyorsunuz: Veritabanı ekibinin planı da değişmeli ve onlarla bu hafta konuşmamız gerekiyor?', 'So do you mean that the database team\'s plan must change too, and we need to talk to them this week? // Meinen Sie also … ? // Znači, hoćete reći da se i plan tima za bazu podataka mora promijeniti i da s njima trebamo razgovarati ove sedmice?'],
      ['Zeynep', 'Evet, tam olarak bunu kastediyorum. İyi ki sordun; toplantı notlarına da bunu yazalım ki herkes aynı şeyi anlasın.', 'Yes, that\'s exactly what I mean. Good thing you asked; let\'s put that in the meeting notes too, so that everyone understands the same thing. // Genau das meine ich. // Da, upravo to mislim. Dobro je što si pitao; zapišimo to i u zapisnik da svi isto razumiju.'],
      ['Emir', 'O zaman kısaca özetleyeyim: Teslim Nisan sonu, iki yeni özellik, bütçe aynı, veritabanı ekibiyle bu hafta toplantı. Eksik bir şey var mı?', 'Then let me sum up briefly: delivery end of April, two new features, same budget, meeting with the database team this week. Anything missing? // Kurze Zusammenfassung. // Onda da ukratko sumiram: isporuka krajem aprila, dvije nove funkcije, isti budžet, sastanak s timom za bazu ove sedmice. Nedostaje li nešto?'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the trade-off the client proposes? // Welcher Tausch? // Koja je razmjena?', ['one more month but two extra features, same budget // ein Monat mehr, zwei Funktionen, gleiches Budget // mjesec više, dvije funkcije, isti budžet', 'less time and more money // weniger Zeit, mehr Geld // manje vremena, više novca', 'no changes // keine Änderungen // bez promjena'], 0),
      K('word_categorization', [['checking / paraphrasing // prüfen // provjeravanje', ['Anladığım kadarıyla …', 'Yani şunu mu demek istiyorsunuz: …', 'Başka bir deyişle …']], ['confirming // bestätigen // potvrđivanje', ['Aynen öyle.', 'Tam olarak bunu kastediyorum.']]]),
      C('speaker_intention', 'Why does Emir summarise at the end? // Warum fasst Emir zusammen? // Zašto Emir sumira?', ['to make sure nothing is missing or misunderstood // um Missverständnisse zu vermeiden // da se uvjeri da ništa ne nedostaje', 'to end the meeting quickly // um schnell zu enden // da brzo završi', 'to criticise Zeynep // um Zeynep zu kritisieren // da kritikuje Zeynep'], 0),
      I('complete_sentence', 'Complete the checking question: Yani şunu mu demek … // Vervollständige. // Dovrši.', 'istiyorsunuz|istiyorsun'),
      R('roleplay', 'Your landlord explains a complicated change in the service charges. Paraphrase what you understood, ask a clarifying question and summarise. // Paraphrasiere die Erklärung des Vermieters. // Parafraziraj objašnjenje stanodavca.', [
        ['Ev sahibi', 'Önümüzdeki aydan itibaren aidat yüzde on artacak, ama asansör bakımı artık aidattan değil, ayrı bir fondan karşılanacak. O fona da yılda bir kez ödeme yapacaksınız.', 'From next month the service charge goes up by ten per cent, but lift maintenance will no longer come from it but from a separate fund, which you\'ll pay into once a year. // Nebenkosten +10 %, Aufzug aus separatem Fonds. // Od idućeg mjeseca zajednički troškovi rastu deset posto, ali održavanje lifta ide iz posebnog fonda u koji ćete uplaćivati jednom godišnje.'],
        ['Sen', '…', true],
        ['Ev sahibi', 'Evet, doğru anlamışsınız. Başka sorunuz var mı?', 'Yes, you\'ve understood correctly. Any other questions? // Richtig verstanden. // Da, dobro ste razumjeli. Imate li još pitanja?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: condensing information with participles (-An, -DIk, -AcAk) and nominalisation – turning two or three sentences into one. // Grammatik: Verdichten mit Partizipien. // Gramatika: sažimanje participima.',
    v: [
      ph('sadede gelmek', 'to come to the point // zur Sache kommen // preći na stvar'),
      adj('özlü', 'concise|pithy // prägnant // sažet|jezgrovit'),
      vb('uzatmak', 'uzatıyorum', 'to lengthen|to drag out // in die Länge ziehen // odužiti|produžiti'),
    ],
    s: [
      s('Lafı dolandırma, sadede gel lütfen.', 'Don\'t beat around the bush – come to the point, please. // Komm zur Sache. // Ne okolišaj, pređi na stvar, molim te.', 'sadede gel'),
      s('Atasözleri, kuşakların deneyimini özlü bir biçimde aktarır.', 'Proverbs convey the experience of generations in a pithy way. // Sprichwörter sind prägnant. // Poslovice na jezgrovit način prenose iskustvo generacija.', 'özlü'),
      s('Toplantıyı gereksiz yere uzatmayalım.', 'Let\'s not drag the meeting out unnecessarily. // Lasst uns das Treffen nicht in die Länge ziehen. // Nemojmo nepotrebno odužiti sastanak.', 'uzatmayalım'),
    ],
    g: gn('tr-g-paraphrase-summary-structures', 'Condense with participles. -An (head = subject of the clause): Öğrenciler ankete katıldı. Çoğu memnundu. → Ankete katılan öğrencilerin çoğu memnundu. -DIk + possessive (head = object/other role): Belediye bir rapor hazırladı. Raporda üç öneri var. → Belediyenin hazırladığı raporda üç öneri var. -AcAk (future): Gelecek yıl başlayacak projenin bütçesi belli değil. Nominalise a whole clause with -mA / -DIk: Su tüketimi azaldı; bu sevindirici. → Su tüketiminin azalması sevindirici. Chains of participles condense well, but more than two before one noun become hard to read. // Verdichten mit Partizipien. -An (Kopf = Subjekt): Ankete katılan öğrenciler. -DIk + Possessiv (Kopf = Objekt u. a.): Belediyenin hazırladığı rapor. -AcAk (Zukunft): Gelecek yıl başlayacak proje. Nominalisierung: Su tüketiminin azalması sevindirici. Nicht mehr als zwei Partizipien vor einem Nomen. // Sažimanje participima. -An (glava = subjekt): Ankete katılan öğrenciler. -DIk + posesiv (glava = objekat i sl.): Belediyenin hazırladığı rapor. -AcAk (budućnost): Gelecek yıl başlayacak proje. Nominalizacija: Su tüketiminin azalması sevindirici. Ne više od dva participa ispred jedne imenice.', [
      ['Geçen yıl açılan kütüphaneyi ziyaret eden öğrenci sayısı her ay artıyor.', 'The number of students visiting the library that opened last year is increasing every month. // Die Zahl der Besucher der letztes Jahr eröffneten Bibliothek steigt. // Broj učenika koji posjećuju biblioteku otvorenu prošle godine raste svakog mjeseca.'],
      ['Raporda önerilen çözümlerin uygulanması en az iki yıl sürecek.', 'Implementing the solutions proposed in the report will take at least two years. // Die Umsetzung der vorgeschlagenen Lösungen … // Provođenje rješenja predloženih u izvještaju trajat će najmanje dvije godine.'],
    ]),
    x: [
      I('sentence_transformation', 'Condense with -An: Bazı çalışanlar uzaktan çalışıyor. Bu çalışanlar daha az stres yaşıyor. → … // Verdichte. // Sažmi.', 'Uzaktan çalışan çalışanlar daha az stres yaşıyor.|Uzaktan çalışanlar daha az stres yaşıyor.'),
      I('sentence_transformation', 'Condense with -DIk: Hükümet yeni bir yasa çıkardı. Yasa tartışma yarattı. → Hükümetin … // Verdichte. // Sažmi.', 'çıkardığı yasa tartışma yarattı|Hükümetin çıkardığı yasa tartışma yarattı.'),
      I('sentence_transformation', 'Nominalise: Fiyatlar yükseldi; bu, tüketicileri endişelendiriyor. → Fiyatların … tüketicileri endişelendiriyor. // Nominalisiere. // Nominalizuj.', 'yükselmesi|Fiyatların yükselmesi tüketicileri endişelendiriyor.'),
      C('correct_sentence_selection', 'Which condensed sentence is correct? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Belediyenin açtığı yeni park çok kalabalık.', 'Belediyenin açan yeni park çok kalabalık.', 'Belediye açtığı yeni park çok kalabalık.'], 0),
      Z('fill_blank', 'Gelecek ay ___ (başlamak) kurs için kayıtlar sürüyor. · Toplantıya ___ (katılmak) herkes not aldı.', ['başlayacak :: başlayacak,başlayan,başladığı', 'katılan :: katılan,katıldığı,katılacağı']),
    ],
  },
  8: {
    i: 'Culture: executive summaries in Turkish business – "yönetici özeti", bullet points, and what managers expect to read first. // Kultur: Executive Summaries. // Kultura: izvršni sažeci.',
    v: [
      ph('yönetici özeti', 'executive summary // die Management-Zusammenfassung // izvršni sažetak'),
      ph('madde imi', 'bullet point // der Aufzählungspunkt // tačka nabrajanja|bullet'),
      ph('anahtar nokta', 'key point // der Kernpunkt // ključna tačka'),
    ],
    s: [
      s('Yönetim kurulu raporun yalnızca yönetici özetini okudu.', 'The board read only the executive summary of the report. // Der Vorstand las nur die Zusammenfassung. // Upravni odbor pročitao je samo izvršni sažetak izvještaja.', 'yönetici özetini'),
      s('Sunumda uzun paragraflar yerine madde imleri kullan.', 'Use bullet points instead of long paragraphs in the presentation. // Aufzählungspunkte statt Absätze. // U prezentaciji koristi tačke umjesto dugih paragrafa.', 'madde imleri'),
      s('Toplantının üç anahtar noktasını e-postayla herkese gönderdim.', 'I e-mailed everyone the three key points of the meeting. // Ich schickte die Kernpunkte. // Svima sam e-mailom poslao tri ključne tačke sastanka.', 'anahtar noktasını'),
    ],
    c: 'In Turkish companies – especially large ones and multinationals – reports and proposals usually open with a "yönetici özeti" (executive summary), a term that has become standard alongside the English loan. Managers are often short of time, so the summary is expected to answer quickly: What is the problem? What did we find? What do we recommend? How much will it cost and when? Typical formal phrases are "Bu raporun amacı … değerlendirmektir", "Temel bulgular şunlardır:", "Önerimiz … yönündedir", "Karar verilmesi gereken husus …". Bullet points (madde imleri) are common, and slides in Turkish business presentations often use nominal, verbless phrases: "Pazar payında artış", "Maliyetlerin düşürülmesi", "Yeni pazarlara açılım". This nominal style echoes the academic nominalisation you met earlier in this course. Politeness and hierarchy still matter: a summary addressed to senior management usually avoids blunt criticism and frames problems as "iyileştirme alanları" (areas for improvement). In many workplaces you will also hear the mixed "plaza dili" ("executive summary\'yi hazırladın mı?"), but in written documents the Turkish terms are preferred. Bosnian readers will find the format familiar from international companies in their own region, where "izvršni sažetak" plays the same role. // In türkischen Unternehmen beginnen Berichte meist mit einem „yönetici özeti“. Manager erwarten schnell: Problem, Befund, Empfehlung, Kosten, Zeitplan. Formeln: „Bu raporun amacı … değerlendirmektir“, „Temel bulgular şunlardır:“, „Önerimiz … yönündedir“. Aufzählungspunkte (madde imleri) und nominale Folien („Pazar payında artış“) sind üblich – ein Echo der akademischen Nominalisierung. Hierarchie zählt: Probleme werden als „iyileştirme alanları“ formuliert. Mündlich hört man „plaza dili“, schriftlich bevorzugt man türkische Begriffe. // U turskim firmama izvještaji obično počinju „yönetici özeti“. Menadžeri brzo očekuju: problem, nalaz, preporuku, troškove, rokove. Formule: „Bu raporun amacı … değerlendirmektir“, „Temel bulgular şunlardır:“, „Önerimiz … yönündedir“. Tačke nabrajanja (madde imleri) i nominalni slajdovi („Pazar payında artış“) uobičajeni su – odjek akademske nominalizacije. Hijerarhija je važna: problemi se formulišu kao „iyileştirme alanları“. Usmeno se čuje „plaza dili“, a pismeno se preferiraju turski termini. Bosanskim čitaocima format je poznat iz međunarodnih firmi, gdje „izvršni sažetak“ ima istu ulogu.',
    x: [
      C('mc_comprehension', 'Which questions should an executive summary answer first? // Welche Fragen zuerst? // Na koja pitanja prvo?', ['problem, findings, recommendation, cost and timing // Problem, Befunde, Empfehlung, Kosten, Zeit // problem, nalazi, preporuka, cijena, rok', 'the history of the company // Firmengeschichte // historija firme', 'the author\'s biography // Biografie // biografija autora'], 0),
      C('specific_information', 'How are problems often framed for senior management? // Wie formuliert man Probleme? // Kako se formulišu problemi?', ['as "iyileştirme alanları" (areas for improvement) // als Verbesserungsbereiche // kao područja za poboljšanje', 'as disasters // als Katastrophen // kao katastrofe', 'they are not mentioned // gar nicht // ne spominju se'], 0),
      M('word_matching', [['Temel bulgular şunlardır:', 'The key findings are: // Die wichtigsten Befunde: // Ključni nalazi su:'], ['Önerimiz … yönündedir.', 'Our recommendation is to … // Wir empfehlen … // Naša preporuka je …'], ['Pazar payında artış', 'Increase in market share // Steigerung des Marktanteils // Rast tržišnog udjela'], ['iyileştirme alanları', 'areas for improvement // Verbesserungsbereiche // područja za poboljšanje']]),
      I('sentence_transformation', 'Turn into a nominal slide bullet: Maliyetleri düşürmemiz gerekiyor. → Maliyetlerin … // Als Folienpunkt. // Kao tačka slajda.', 'düşürülmesi|Maliyetlerin düşürülmesi'),
      W('essay', 'Write an executive summary (100–130 words) of the (fictional) green-space report from l02, addressed to the mayor. Use bullet points for findings and recommendations. // Executive Summary an den Bürgermeister. // Izvršni sažetak za gradonačelnika.', 100, 130, 'YÖNETİCİ ÖZETİ\n\nBu raporun amacı, Kurgusal Şehir\'deki kamusal yeşil alanların durumunu değerlendirmek ve öncelikli yatırım alanlarını belirlemektir.\n\nTemel bulgular şunlardır:\n• Merkez mahallelerde parklara erişim yeterli; çevre mahallelerde ise belirgin biçimde düşük.\n• İncelenen parkların yaklaşık üçte birinde oyun aletleri, banklar ve aydınlatma yenilenmeye muhtaç.\n• Gençler spor alanlarının ve akşam aydınlatmasının yetersizliğini vurguluyor.\n\nÖnerilerimiz:\n• Yeni imar planlarında çevre mahallelerde park yapımına öncelik verilmesi\n• Mevcut parkların aydınlatma ve oyun alanlarının iki yıl içinde yenilenmesi\n• Sakinlerin ve gençlerin katılımıyla düzenli bir danışma mekanizması kurulması\n\nKarar verilmesi gereken husus, ilk yatırım döneminde hangi mahallelere öncelik verileceğidir.', ['purpose // Zweck // cilj', 'bullet points // Aufzählung // tačke', 'decision needed // Entscheidung // potrebna odluka'], { rubric: ['structure', 'formality', 'clarity', 'task'] }),
    ],
  },
  9: {
    i: 'Speaking: summarising orally – a film, a meeting or an article in 60–90 seconds, with signposting. // Sprechen: mündlich zusammenfassen. // Govor: usmeni sažetak.',
    v: [
      ph('bir cümleyle', 'in a single sentence // in einem Satz // u jednoj rečenici'),
      ph('ana başlık', 'main heading|headline // die Hauptüberschrift // glavni naslov'),
      ph('sözü uzatmamak', 'not to go on too long|to keep it short // sich kurz fassen // ne dužiti'),
    ],
    s: [
      s('Bu kitabı bir cümleyle anlatmak zorunda olsaydım, "yalnızlık" derdim.', 'If I had to describe this book in one sentence, I\'d say "loneliness". // In einem Satz: Einsamkeit. // Kad bih ovu knjigu morao opisati jednom rečenicom, rekao bih „samoća“.', 'bir cümleyle'),
      s('Gazetenin ana başlığı herkesi şaşırttı.', 'The newspaper\'s main headline surprised everyone. // Die Schlagzeile überraschte. // Glavni naslov novina iznenadio je sve.', 'ana başlığı'),
      s('Sözü uzatmadan teşekkür edip yerime oturdum.', 'Without going on too long, I thanked everyone and sat down. // Ohne lange Rede. // Ne dužeći, zahvalio sam se i sjeo.', 'Sözü uzatmadan'),
    ],
    x: [
      P('presentation', { q: 'Summarise a film or book you know in 60–90 seconds: one-sentence essence, three main stages, the ending (or "no spoilers"), and one sentence on its theme. Use signposts: kısaca, öncelikle, ardından, sonunda, özetle. // Fasse einen Film zusammen. // Sažmi film.', m: 'Bugün size kısaca "Huzur" adlı romanı özetleyeceğim; ama sonunu söylemeyeceğim. Bir cümleyle anlatmak gerekirse, bu roman İkinci Dünya Savaşı arifesinde İstanbul\'da bir aşkın ve bir kuşağın iç huzursuzluğunun hikâyesi. Öncelikle kahraman Mümtaz\'ın çocukluğunu ve yetişmesini öğreniyoruz. Ardından Nuran\'la tanışmaları ve Boğaz\'da geçen mutlu bir yaz anlatılıyor. Sonunda ise geçmişten gelen gölgeler ve dönemin kaygıları bu ilişkiyi zorluyor. Özetle roman, aşk, müzik, İstanbul ve zaman üzerine derin bir düşünce kitabı; sabırlı okurlar için unutulmaz bir deneyim.', e: ['kısaca', 'Bir cümleyle', 'Öncelikle', 'Ardından', 'Özetle'] }),
      C('appropriate_response', 'Your boss asks: "Toplantıda ne konuşuldu? Bir dakikam var." Best start? // Chef hat eine Minute. // Šef ima minutu.', ['Kısaca üç konu: bütçe onaylandı, teslim tarihi bir hafta kaydı, yeni bir tasarımcı alınacak.', 'Şöyle anlatayım, önce Ahmet geldi, sonra kahve içtik, sonra…', 'Hiçbir şey konuşulmadı.'], 0),
      P('read_aloud', { t: 'Bir cümleyle anlatmak gerekirse, bu rapor yeşil alanların eşit dağılmadığını ve acil bakıma ihtiyaç duyduğunu gösteriyor.' }),
      R('guided_conversation', 'A colleague missed a long webinar and asks you what it was about. Summarise it (invent a topic), answer a follow-up question and offer to share your notes. // Fasse ein Webinar zusammen. // Sažmi vebinar.', [
        ['Meslektaş', 'Dünkü webinara katılamadım. Neler anlatıldı, kısaca söyler misin?', 'I couldn\'t attend yesterday\'s webinar. Can you tell me briefly what was covered? // Was wurde besprochen? // Nisam mogao prisustvovati jučerašnjem vebinaru. Možeš li mi ukratko reći šta je rečeno?'],
        ['Sen', '…', true],
        ['Meslektaş', 'Bizim ekibi ilgilendiren bir şey var mıydı?', 'Was there anything relevant to our team? // Etwas für unser Team? // Je li bilo nešto važno za naš tim?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: summary language, paraphrase techniques, condensing with participles, executive summaries. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir özet, okuru metne geri dönmek zorunda bırakmaz.', 'A good summary doesn\'t force the reader to go back to the text. // Eine gute Zusammenfassung erspart das Original. // Dobar sažetak ne tjera čitaoca da se vraća tekstu.', 'bırakmaz'),
    ],
    x: [
      Z('multiple_blanks', 'Gelirler düştü; başka bir ___ zor bir yıl geçirdik. · Belediyenin ___ (hazırlamak) rapor yayımlandı. · Ankete ___ (katılmak) kişilerin çoğu memnun.', ['deyişle :: deyişle,ifadeyle,sözle', 'hazırladığı :: hazırladığı,hazırlayan,hazırlayacak', 'katılan :: katılan,katıldığı,katılacak']),
      M('word_matching', [['yönetici özeti', 'executive summary // Management-Zusammenfassung // izvršni sažetak'], ['ayıklamak', 'to weed out // aussortieren // odstraniti'], ['aslına sadık', 'faithful to the original // originalgetreu // vjeran originalu'], ['sadede gelmek', 'to come to the point // zur Sache kommen // preći na stvar'], ['madde imi', 'bullet point // Aufzählungspunkt // tačka nabrajanja']]),
      C('reverse_translation', 'As far as I understand, the deadline has changed. // Soweit ich verstehe, hat sich die Frist geändert. // Koliko sam razumio, rok se promijenio.', ['Anladığım kadarıyla teslim tarihi değişti.', 'Anladığım için teslim tarihi değişti.', 'Teslim tarihi anlaşıldığı kadar değişti.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'İyi bir özet, okuru metne geri dönmek zorunda bırakmaz.|İyi bir özet okuru metne geri dönmek zorunda bırakmaz.', { a: 'İyi bir özet, okuru metne geri dönmek zorunda bırakmaz.' }),
      C('listen_select', 'Which is the best one-sentence summary of what you hear? // Beste Ein-Satz-Zusammenfassung? // Najbolji sažetak u jednoj rečenici?', ['The library will extend its hours during exams but close the café. // Längere Öffnung, Café zu. // Biblioteka produžava radno vrijeme, ali zatvara kafić.', 'The library will close. // Bibliothek schließt. // Biblioteka se zatvara.', 'Exams are cancelled. // Prüfungen fallen aus. // Ispiti su otkazani.'], 0, { a: 'Sınav dönemi boyunca kütüphanemiz gece yarısına kadar açık olacaktır. Ancak bu süre zarfında personel yetersizliği nedeniyle kafeterya hizmet vermeyecektir.' }),
      W('summarization', 'Choose a long news article or report you have read recently (in any language). Write a Turkish summary of 150–180 words: source, topic, main points in proportion, conclusion – no opinion. Then add ONE separate sentence with your own view, clearly marked "Kendi görüşüm:". // Zusammenfassung + ein Satz Meinung. // Sažetak + jedna rečenica mišljenja.', 150, 180, 'Kaynak: bir haber sitesinde yayımlanan uzun bir analiz (konu genel olarak aktarılmıştır).\n\nYazı, Avrupa\'daki pek çok şehirde son yıllarda hızla yaygınlaşan paylaşımlı elektrikli scooter\'ların kent ulaşımına etkilerini ele almaktadır. Yazara göre bu araçlar, özellikle kısa mesafelerde otomobil kullanımına bir alternatif sunmakta ve gençler arasında büyük ilgi görmektedir. Bununla birlikte yazı, kaldırımlara gelişigüzel bırakılan scooter\'ların yayalar ve özellikle engelli bireyler için ciddi bir engel oluşturduğunun altını çizmektedir. Ayrıca kask kullanımının düşük olması nedeniyle kazalarda yaralanmaların arttığına değinilmektedir. Bazı belediyelerin park alanlarını sınırlandırdığı, hız limitleri koyduğu, bir kısmının ise bu hizmeti tamamen yasakladığı belirtilmektedir. Yazar, sorunun aracın kendisinden çok düzenleme eksikliğinden kaynaklandığı sonucuna varmakta ve şehirlerin açık kurallar ile denetimi birlikte uygulaması gerektiğini önermektedir.\n\nKendi görüşüm: Bence belirlenmiş park alanları zorunlu hâle getirilirse scooter\'lar şehirler için gerçekten yararlı olabilir.', ['proportionate summary // ausgewogen // proporcionalno', 'no opinion in summary // keine Meinung // bez mišljenja', 'separate marked opinion // markierte Meinung // označeno mišljenje'], { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
};
module.exports = fin(ch);
