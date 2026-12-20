// B2 c22 Potrošačko društvo – Consumer society
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Advertising and consumption: consumer, target group, impulse buying, brand. // Werbung und Konsum. // Reklam ve tüketim.',
    r: 'reklama potrosnja popust akcija kredit',
    v: [
      n('potrošač', 'm', 'potrošači', 'consumer // der Verbraucher // tüketici', { n: 'Feminine: potrošačica. // Weiblich: potrošačica. // Dişil: potrošačica.' }),
      n('potrošačko društvo', 'n', null, 'consumer society // die Konsumgesellschaft // tüketim toplumu'),
      n('ciljna grupa', 'f', 'ciljne grupe', 'target group // die Zielgruppe // hedef kitle'),
      n('impulsivna kupovina', 'f', null, 'impulse buying // der Impulskauf // dürtüsel alışveriş'),
      n('brend', 'm', 'brendovi', 'brand // die Marke|der Brand // marka'),
      n('influenser', 'm', 'influenseri', 'influencer // der Influencer // fenomen|influencer', { n: 'Feminine: influenserica. // Weiblich: influenserica. // Dişil: influenserica.' }),
      n('rasprodaja', 'f', 'rasprodaje', 'clearance sale // der Ausverkauf|Schlussverkauf // indirim sezonu|tasfiye', { id: 'rasprodaja-b2' }),
      v('polovan', 'adjective', 'second-hand|used // gebraucht // ikinci el', { f: { f: 'polovna', n: 'polovno' } }),
      vb('zadužiti se', 'zadužim,zaduže,zadužio', 'to get into debt // sich verschulden // borçlanmak'),
    ],
    s: [
      s('Reklama je jasno usmjerena na ciljnu grupu od petnaest do dvadeset pet godina.', 'The ad is clearly aimed at a target group aged fifteen to twenty-five. // Die Werbung zielt klar auf die Zielgruppe der 15- bis 25-Jährigen. // Reklam açıkça on beş ile yirmi beş yaş arasındaki hedef kitleye yönelik.', 'ciljnu grupu'),
      s('Za vrijeme rasprodaje lako je napraviti impulsivnu kupovinu koju kasnije požalimo.', 'During a sale it’s easy to make an impulse purchase that we later regret. // Im Ausverkauf macht man leicht einen Impulskauf, den man später bereut. // İndirim döneminde sonradan pişman olacağımız dürtüsel bir alışveriş yapmak kolay.', 'impulsivnu kupovinu'),
      s('Neki se zaduže samo da bi imali telefon najnovijeg brenda.', 'Some people get into debt just to have a phone of the newest brand. // Manche verschulden sich, nur um das neueste Markenhandy zu haben. // Bazıları sadece en yeni marka telefona sahip olmak için borçlanıyor.', 'zaduže'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['ciljna grupa', 'ljudi kojima je reklama namijenjena'], ['impulsivna kupovina', 'kupovina bez planiranja, iz trenutne želje'], ['influenser', 'osoba koja na mrežama utiče na mišljenje pratilaca'], ['polovan', 'koji je već neko koristio']], { i: I2.def }),
      C('antonym_selection', 'polovan ↔ ?', ['nov', 'jeftin', 'skup'], 0, { i: I2.ant }),
      C('vocabulary_in_context', 'Kupio je auto na kredit i jako se ___.', ['zadužio', 'uštedio', 'reklamirao'], 0),
      K('word_categorization', [['marketing // Marketing // pazarlama', ['ciljna grupa', 'brend', 'influenser']], ['consumer behaviour // Verbraucherverhalten // tüketici davranışı', ['impulsivna kupovina', 'zadužiti se', 'štedjeti']]]),
    ],
  },
  2: {
    i: 'Read: the truth about fast fashion. An explanatory article without figures. // Lies: die Wahrheit über Fast Fashion. // Okuyun: hızlı moda hakkındaki gerçek.',
    r: 'otpad reciklaza garderoba jednokratan',
    v: [
      n('brza moda', 'f', null, 'fast fashion // die Fast Fashion // hızlı moda'),
      n('tekstilna industrija', 'f', null, 'textile industry // die Textilindustrie // tekstil endüstrisi'),
      n('radni uslovi', 'm', null, 'working conditions // die Arbeitsbedingungen // çalışma koşulları', { n: 'Plural. // Plural. // Çoğul.' }),
      n('kolekcija', 'f', 'kolekcije', 'collection (fashion) // die Kollektion // koleksiyon'),
    ],
    rd: rd2('Majica za jednu sezonu', 'article',
      'Prije nekoliko decenija modne kuće su izbacivale dvije kolekcije godišnje: proljeće-ljeto i jesen-zima. Danas neki lanci u radnje svake sedmice donose nove modele. To se zove „brza moda“: odjeća koja se brzo proizvodi, jeftino prodaje i, nažalost, brzo baca.\n\nZa kupca je to na prvi pogled odlično. Što je odjeća jeftinija, to je lakše kupiti nešto novo za svaku priliku. Ali cijena koju ne vidimo na etiketi plaća se negdje drugo.\n\nPrvo, mnogi izvještaji upozoravaju na loše radne uslove u tvornicama u nekim zemljama, gdje radnici rade dugo za male plate. Drugo, tekstilna industrija troši mnogo vode i energije, a jeftini materijali se teško recikliraju. Treće, odjeća koja se nosi samo nekoliko puta postaje praktično jednokratna – i završava kao otpad.\n\nŠta može uraditi pojedinac? Stručnjaci za održivu modu najčešće savjetuju jednostavne stvari: kupovati manje, ali kvalitetnije; nositi stvari duže; popravljati; kupovati polovno; i prije svake kupovine postaviti pitanje: „Hoću li ovo nositi barem trideset puta?“\n\nTo ne znači da nikad ne smijemo kupiti ništa novo. Ali znači da bi moda mogla ponovo postati ono što je nekad bila – izraz ličnosti, a ne potrošni materijal. (Opći opis bez brojki; tvrdnje se zasnivaju na često navođenim izvještajima, koje treba provjeriti.)',
      [['izbacivati', 'to release|to put out // herausbringen // piyasaya sürmek'], ['lanac', 'chain (of shops) // die Kette // zincir (mağaza)'], ['etiketa', 'label|price tag // das Etikett // etiket'], ['tvornica', 'factory // die Fabrik // fabrika'], ['potrošni materijal', 'consumable // das Verbrauchsmaterial // sarf malzemesi']],
      [
        qi('Šta je glavna ideja teksta?', ['brza moda ima skrivene društvene i ekološke cijene', 'moda je potpuno nevažna', 'treba kupovati što više jeftine odjeće'], 0),
        qs('Koliko kolekcija godišnje su nekad imale modne kuće?', ['dvije', 'dvanaest', 'pedeset dvije'], 0),
        qm('Koji savjet tekst daje?', ['kupovati manje, ali kvalitetnije', 'nikad ne kupovati ništa novo', 'bacati odjeću nakon jedne sezone'], 0),
        qt('Autor tvrdi da je zabranjeno kupovati novu odjeću.', 1),
        qv('„Cijena koju ne vidimo na etiketi“ znači …', ['posljedice koje plaćaju drugi ljudi i priroda', 'skriveni popust', 'cijena u drugoj valuti'], 0),
      ]),
    x: [
      C('main_idea', 'What is the role of the “thirty times” question? // Welche Rolle hat die Frage „dreißig Mal“? // “Otuz kez” sorusunun işlevi ne?', ['a simple rule to avoid unnecessary purchases // eine einfache Regel gegen unnötige Käufe // gereksiz alışverişten kaçınmak için basit bir kural', 'a statistic // eine Statistik // bir istatistik', 'a price // ein Preis // bir fiyat'], 0),
      O('sentence_ordering', 'Order the hidden costs as in the text. // Ordne die versteckten Kosten. // Gizli maliyetleri sıralayın.', 'loši radni uslovi u tvornicama || velika potrošnja vode i energije || odjeća postaje jednokratna i otpad'),
      C('contextual_vocabulary', '„Izraz ličnosti, a ne potrošni materijal“ – šta je „potrošni materijal“?', ['nešto što se brzo potroši i baci', 'skupa umjetnina', 'materijal za gradnju'], 0),
    ],
  },
  3: {
    i: 'The more …, the less …: što više, to manje; sve više; daleko jeftiniji. // Je mehr …, desto weniger … // Ne kadar çok …, o kadar az …',
    r: 'sto-to sve-vise sve-manje',
    v: [
      v('utoliko više', 'phrase', 'all the more // umso mehr // bir o kadar daha', { reg: 'formal' }),
      v('nesrazmjerno', 'adverb', 'disproportionately // unverhältnismäßig // orantısız biçimde'),
    ],
    s: [
      s('Što više kupujemo, to manje cijenimo ono što imamo.', 'The more we buy, the less we value what we have. // Je mehr wir kaufen, desto weniger schätzen wir, was wir haben. // Ne kadar çok alırsak sahip olduklarımıza o kadar az değer veririz.', 'Što više'),
      s('Sve više mladih kupuje polovnu odjeću, a sve manje ide u tržne centre.', 'More and more young people buy second-hand clothes and fewer and fewer go to shopping malls. // Immer mehr junge Leute kaufen gebraucht, immer weniger gehen ins Einkaufszentrum. // Gittikçe daha çok genç ikinci el giysi alıyor, gittikçe daha azı AVM’ye gidiyor.', 'Sve više'),
    ],
    g: gn('bs-g-comparative-advanced', 'Correlative comparison: što + comparative …, to + comparative (Što ranije počneš, to bolje). Progressive change: sve + comparative (sve skuplje – more and more expensive, sve više, sve manje). Intensified comparison: mnogo/daleko/znatno + comparative (daleko jeftiniji – far cheaper); nešto/malo + comparative (nešto skuplji – somewhat more expensive). Comparison with “od” + genitive or “nego” + case of the compared item: jeftiniji od novog / jeftiniji nego prošle godine. // Što … to (je … desto); sve + Komparativ (immer mehr); daleko/znatno + Komparativ; od + Gen. oder nego. // Što … to (ne kadar … o kadar); sve + karşılaştırma (gittikçe); daleko/znatno + karşılaştırma; od + -in hali ya da nego.',
      [['Polovna jakna je daleko jeftinija od nove, a kvalitet je često bolji.', 'The second-hand jacket is far cheaper than a new one, and the quality is often better. // Die gebrauchte Jacke ist viel billiger als eine neue, und die Qualität oft besser. // İkinci el ceket yenisinden çok daha ucuz ve kalitesi çoğu zaman daha iyi.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Use što … to: “Kad je reklama glasnija, ljudi je manje vjeruju.” → // Mit što … to: // što … to ile:', 'Što je reklama glasnija, to joj ljudi manje vjeruju.|Što je reklama glasnija, to joj manje vjeruju.'),
      Z('multiple_blanks', '___ duže nosiš stvari, ___ manje otpada praviš. :: Što,to,Sve,daleko', ['Što', 'to'], 'The longer you wear things, the less waste you make. // Je länger du Dinge trägst, desto weniger Müll machst du. // Eşyaları ne kadar uzun giyersen o kadar az atık üretirsin.'),
      C('correct_sentence_selection', 'Which sentence describes a growing trend? // Welcher Satz beschreibt einen wachsenden Trend? // Hangi cümle büyüyen bir eğilimi anlatıyor?', ['Cijene su sve više.', 'Cijene su više nego jučer.', 'Cijene su visoke.'], 0),
      C('vocabulary_in_context', 'Ovaj telefon je ___ skuplji od prošlogodišnjeg modela.', ['znatno', 'sve', 'što'], 0),
    ],
  },
  4: {
    i: 'Listen: two media students analyse a radio ad. The ad and the product are invented. // Hör: zwei Studierende analysieren einen Radiospot. Erfunden. // Dinleyin: iki öğrenci bir radyo reklamını analiz ediyor. Uydurma.',
    v: [
      n('poruka', 'f', 'poruke', 'message (of an ad) // die Botschaft // mesaj', { id: 'poruka-ad-b2' }),
      v('ograničena ponuda', 'phrase', 'limited offer // begrenztes Angebot // sınırlı teklif'),
      vb('stvarati pritisak', 'stvaram,stvaraju,stvarao', 'to create pressure // Druck erzeugen // baskı yaratmak'),
    ],
    s: [
      s('Fraza „ograničena ponuda“ stvara pritisak da odmah kupimo.', 'The phrase “limited offer” creates pressure to buy immediately. // Die Phrase „begrenztes Angebot“ erzeugt Druck, sofort zu kaufen. // “Sınırlı teklif” ifadesi hemen almamız için baskı yaratıyor.', 'ograničena ponuda'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Which technique do the students notice first? // Welche Technik fällt zuerst auf? // Öğrenciler ilk hangi tekniği fark ediyor?', ['time pressure (“only today”) // Zeitdruck („nur heute“) // zaman baskısı (“sadece bugün”)', 'humour // Humor // mizah', 'statistics // Statistik // istatistik'], 0, { i: LISTEN, a: 'Ovo je izmišljena reklama i izmišljena analiza. Reklama: Samo danas! Ograničena ponuda! Pametni sat Zvijezda X – jer vi zaslužujete najbolje! Već hiljade zadovoljnih kupaca! Studentica Nina: Prvo što primjećujem je vremenski pritisak: samo danas, ograničena ponuda. Student Adnan: I „vi zaslužujete najbolje“ – laskanje. A „hiljade zadovoljnih kupaca“ – ko ih je brojao? Nema izvora. Nina: Tačno. I nigdje ne kažu šta sat zapravo radi bolje od drugih.' }),
      C('speaker_intention', 'Why does Adnan ask “ko ih je brojao?” // Warum fragt Adnan „wer hat sie gezählt?“ // Adnan neden “onları kim saydı?” diye soruyor?', ['to point out the claim has no source // um darauf hinzuweisen, dass es keine Quelle gibt // iddianın kaynağı olmadığını belirtmek için', 'because he wants to count // weil er zählen will // saymak istediği için', 'to praise the ad // um die Werbung zu loben // reklamı övmek için'], 0, { a: 'A „hiljade zadovoljnih kupaca“ – ko ih je brojao? Nema izvora.' }),
      C('listen_select', 'What is missing from the ad, according to Nina? // Was fehlt laut Nina? // Nina’ya göre reklamda eksik olan ne?', ['concrete information about the product // konkrete Informationen zum Produkt // ürün hakkında somut bilgi', 'music // Musik // müzik', 'a price in euros // ein Preis in Euro // euro fiyatı'], 0, { a: 'I nigdje ne kažu šta sat zapravo radi bolje od drugih.' }),
      C('identify_spoken_word', I2.spot, ['laskanje', 'lagati', 'lakat'], 0, { a: 'laskanje' }),
    ],
  },
  5: {
    i: 'Do we really need it? A couple discusses a purchase. // Brauchen wir das wirklich? // Buna gerçekten ihtiyacımız var mı?',
    v: [
      v('treba li nam', 'phrase', 'do we need // brauchen wir // ihtiyacımız var mı'),
      v('baciti pare', 'phrase', 'to waste money // Geld verschwenden // para çarçur etmek', { reg: 'colloquial' }),
      vb('prespavati', 'prespavam,prespavaju,prespavao', 'to sleep on it // eine Nacht darüber schlafen // üzerinde bir gece düşünmek'),
    ],
    d: dl('Treba li nam to? // Brauchen wir das? // Buna ihtiyacımız var mı?', 'Selma and Damir look at a new robot vacuum cleaner online (invented). // Selma und Damir schauen sich online einen Saugroboter an (erfunden). // Selma ve Damir internette yeni bir robot süpürgeye bakıyor (uydurma).', [
      ['Damir', 'Vidi ovo! Robot-usisivač, pedeset posto popusta, samo do ponoći!', 'Look at this! A robot vacuum, fifty percent off, only until midnight! // Schau mal! Ein Saugroboter, fünfzig Prozent Rabatt, nur bis Mitternacht! // Şuna bak! Robot süpürge, yüzde elli indirim, sadece gece yarısına kadar!'],
      ['Selma', 'Polako. Treba li nam to stvarno, ili nam se samo sviđa popust?', 'Slow down. Do we really need it, or do we just like the discount? // Langsam. Brauchen wir das wirklich, oder gefällt uns nur der Rabatt? // Yavaş. Ona gerçekten ihtiyacımız var mı, yoksa sadece indirim mi hoşumuza gidiyor?'],
      ['Damir', 'Pa… stan je mali, imamo usisivač koji radi. Ali vidi kako je pametan!', 'Well… the flat is small, we have a vacuum that works. But look how smart it is! // Na ja … die Wohnung ist klein, wir haben einen funktionierenden Staubsauger. Aber schau, wie schlau er ist! // Şey… daire küçük, çalışan bir süpürgemiz var. Ama bak ne kadar akıllı!'],
      ['Selma', 'Imamo pravilo: sve preko sto maraka prespavamo. Ako i sutra misliš da nam treba, razgovaraćemo.', 'We have a rule: we sleep on anything over a hundred marks. If you still think tomorrow that we need it, we’ll talk. // Wir haben eine Regel: Bei allem über hundert Mark schlafen wir eine Nacht darüber. Wenn du morgen noch meinst, wir brauchen es, reden wir. // Bir kuralımız var: yüz markın üstündeki her şeyi bir gece düşünürüz. Yarın hâlâ ihtiyacımız olduğunu düşünürsen konuşuruz.'],
      ['Damir', 'Ali sutra više neće biti popusta!', 'But tomorrow the discount will be gone! // Aber morgen gibt es keinen Rabatt mehr! // Ama yarın indirim olmayacak!'],
      ['Selma', 'Upravo zato i postoji „samo do ponoći“ – da ne razmišljamo. Ne želim baciti pare na nešto što nam ne treba.', 'That’s exactly why “only until midnight” exists – so we don’t think. I don’t want to waste money on something we don’t need. // Genau dafür gibt es „nur bis Mitternacht“ – damit wir nicht nachdenken. Ich will kein Geld für etwas ausgeben, das wir nicht brauchen. // “Sadece gece yarısına kadar” tam da düşünmeyelim diye var. İhtiyacımız olmayan bir şeye para çarçur etmek istemiyorum.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the couple’s rule? // Was ist die Regel des Paares? // Çiftin kuralı ne?', ['they sleep on purchases over 100 marks // bei Käufen über 100 Mark schlafen sie eine Nacht darüber // 100 markın üstündeki alışverişleri bir gece düşünüyorlar', 'they never buy online // sie kaufen nie online // internetten hiç almıyorlar', 'they only buy at sales // sie kaufen nur im Ausverkauf // sadece indirimde alıyorlar'], 0),
      C('dialogue_comprehension', 'How does Selma interpret “only until midnight”? // Wie deutet Selma „nur bis Mitternacht“? // Selma “sadece gece yarısına kadar”ı nasıl yorumluyor?', ['as a trick to stop people thinking // als Trick, damit man nicht nachdenkt // insanların düşünmesini engelleyen bir hile olarak', 'as a real chance // als echte Chance // gerçek bir fırsat olarak', 'as a mistake // als Fehler // bir hata olarak'], 0),
      C('appropriate_response', 'A friend wants to buy something only because it’s on sale. You say: // Ein Freund will nur wegen des Rabatts kaufen. // Bir arkadaş sadece indirimde diye bir şey almak istiyor.', ['Treba li ti to stvarno, ili ti se sviđa samo popust?', 'Kupi dva!', 'Popust je uvijek dobar.'], 0),
    ],
  },
  6: {
    i: 'Manipulative language: Samo danas!, Već hiljade …, Vi to zaslužujete. // Manipulative Sprache. // Manipülatif dil.',
    v: [
      n('laskanje', 'n', null, 'flattery // die Schmeichelei // dalkavukluk|pohpohlama'),
      n('lažna hitnost', 'f', null, 'false urgency // falsche Dringlichkeit // sahte aciliyet'),
      v('dokazano', 'adverb', 'proven (claim) // nachweislich|bewiesen // kanıtlanmış', { n: 'Ask: who proved it? // Frag: wer hat es bewiesen? // Sorun: kim kanıtladı?' }),
      n('sitna slova', 'n', null, 'small print // das Kleingedruckte // küçük harfli kısım (dipnot)', { n: 'Plural. // Plural. // Çoğul.' }),
    ],
    s: [
      s('Pročitajte sitna slova prije nego što potpišete ugovor.', 'Read the small print before you sign the contract. // Lesen Sie das Kleingedruckte, bevor Sie den Vertrag unterschreiben. // Sözleşmeyi imzalamadan önce küçük harfli kısımları okuyun.', 'sitna slova'),
      s('„Dokazano djelotvorno“ ne znači ništa ako nije navedeno ko je to dokazao.', '“Proven effective” means nothing if it doesn’t say who proved it. // „Nachweislich wirksam“ bedeutet nichts, wenn nicht steht, wer es bewiesen hat. // “Etkisi kanıtlanmış” kimin kanıtladığı belirtilmemişse hiçbir şey ifade etmez.', 'Dokazano'),
    ],
    g: gn('bs-g-persuasive-language', 'Recognise manipulative advertising language: false urgency (Samo danas! Dok traju zalihe!), social proof without source (Već hiljade zadovoljnih kupaca), flattery (Vi to zaslužujete), vague authority (Stručnjaci preporučuju, Dokazano), absolute superlatives (Najbolji na svijetu), hidden conditions in the small print (uz ugovor na 24 mjeseca). Ask: Who says so? Compared with what? What is NOT said? // Manipulative Werbesprache erkennen: falsche Dringlichkeit, Social Proof ohne Quelle, Schmeichelei, vage Autorität, absolute Superlative, Kleingedrucktes. Fragen: Wer sagt das? Im Vergleich womit? Was wird verschwiegen? // Manipülatif reklam dilini tanıyın: sahte aciliyet, kaynaksız sosyal kanıt, pohpohlama, belirsiz otorite, mutlak üstünlükler, küçük harfler. Sorun: Kim söylüyor? Neye göre? Ne söylenmiyor?',
      [['„Besplatan telefon!“ – uz ugovor na dvije godine, piše sitnim slovima.', '“Free phone!” – with a two-year contract, it says in small print. // „Gratis-Handy!“ – mit Zweijahresvertrag, steht im Kleingedruckten. // “Bedava telefon!” – küçük harflerle iki yıllık sözleşmeyle yazıyor.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['false urgency // falsche Dringlichkeit // sahte aciliyet', ['Samo danas!', 'Dok traju zalihe!', 'Još samo tri komada!']], ['flattery // Schmeichelei // pohpohlama', ['Vi to zaslužujete.', 'Za one koji znaju šta žele.', 'Jer vrijedite.']]]),
      C('correct_sentence_selection', 'Which ad sentence is the most informative and least manipulative? // Welcher Satz ist am informativsten? // Hangi reklam cümlesi en bilgilendirici ve en az manipülatif?', ['Baterija traje do dva dana, garancija je tri godine.', 'Najbolji sat na svijetu!', 'Samo danas, samo za vas!'], 0),
      I('sentence_transformation', 'Rewrite neutrally: “Dokazano najbolja krema na svijetu!” → (no claim without source) // Neutral umschreiben: // Tarafsız yeniden yazın:', 'Krema za njegu kože.|Ovo je krema za njegu kože.|Krema za suhu kožu.'),
      C('vocabulary_in_context', 'Uslovi kredita bili su skriveni u ___.', ['sitnim slovima', 'laskanju', 'lažnoj hitnosti'], 0),
    ],
  },
  7: {
    i: 'Culture: second-hand culture in BiH. // Kultur: Secondhand-Kultur in BiH. // Kültür: BiH’de ikinci el kültürü.',
    v: [
      n('buvljak', 'm', 'buvljaci', 'flea market // der Flohmarkt // bit pazarı'),
      v('na kilo', 'phrase', 'by weight (second-hand clothes) // nach Gewicht // kiloyla'),
      n('sekendhend', 'm', null, 'second-hand shop // der Secondhandladen // ikinci el dükkânı', { n: 'Also written “second hand”. // Auch „second hand“. // “second hand” da yazılır.' }),
      vb('prekrojiti', 'prekrojim,prekroje,prekrojio', 'to alter|to re-cut (clothes) // umschneidern // yeniden dikmek|tadil etmek'),
    ],
    c: 'Second-hand shopping has a long tradition in BiH. In many towns there are “second hand” shops, some of which sell clothes by the kilo (na kilo), and flea markets (buvljak) where you can find everything from old records to tools. For many families, especially after the war, used clothing was a necessity rather than a choice. Today, more and more young people buy second-hand for different reasons: lower prices, unique pieces and concern for the environment. Alongside this, tailors who alter and repair clothes and shoemakers have remained part of everyday life in many neighbourhoods, and online platforms for selling used items have become popular. At the same time, buying second-hand is still sometimes linked with poverty, and some people feel embarrassed by it – an attitude that is slowly changing. (General description; to be checked by a reviewer.) // Secondhand hat in BiH eine lange Tradition. In vielen Städten gibt es Secondhandläden, manche verkaufen Kleidung nach Gewicht (na kilo), und Flohmärkte (buvljak) mit allem von Schallplatten bis Werkzeug. Für viele Familien, besonders nach dem Krieg, war Gebrauchtkleidung Notwendigkeit. Heute kaufen immer mehr junge Leute gebraucht – wegen niedriger Preise, Einzelstücken und Umweltbewusstsein. Schneider und Schuster, die reparieren und ändern, gehören in vielen Vierteln zum Alltag; Online-Plattformen für Gebrauchtes sind beliebt. Zugleich wird Secondhand manchmal noch mit Armut verbunden – eine Haltung, die sich langsam ändert. (Allgemein; noch zu prüfen.) // BiH’de ikinci el alışverişin uzun bir geleneği var. Birçok şehirde bazıları kiloyla (na kilo) giysi satan “second hand” dükkânlar ve eski plaklardan aletlere kadar her şeyin bulunduğu bit pazarları (buvljak) var. Özellikle savaştan sonra birçok aile için kullanılmış giysi bir tercih değil, zorunluluktu. Bugün giderek daha fazla genç farklı nedenlerle ikinci el alıyor: düşük fiyatlar, tek parçalar ve çevre kaygısı. Giysi tamir eden terziler ve kunduracılar birçok mahallede gündelik hayatın parçası olarak kaldı; ikinci el satış platformları da popüler oldu. Aynı zamanda ikinci el alışveriş bazen hâlâ yoksullukla ilişkilendiriliyor – yavaş yavaş değişen bir tutum. (Genel açıklama; gözden geçirilmelidir.)',
    s: [
      s('Na buvljaku sam za sitne pare našla stari gramofon.', 'At the flea market I found an old record player for next to nothing. // Auf dem Flohmarkt habe ich für ein paar Münzen einen alten Plattenspieler gefunden. // Bit pazarında üç kuruşa eski bir pikap buldum.', 'buvljaku', { alt: ['Na buvljaku sam za sitne pare našao stari gramofon.'] }),
      s('Krojačica mi je prekrojila mamin kaput iz osamdesetih.', 'The tailor altered my mum’s coat from the eighties for me. // Die Schneiderin hat mir Mamas Mantel aus den Achtzigern umgeändert. // Terzi annemin seksenlerden kalma paltosunu bana göre yeniden dikti.', 'prekrojila'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto danas mladi kupuju polovnu odjeću?', ['zbog cijene, jedinstvenih komada i brige za okoliš', 'jer je nova odjeća zabranjena', 'jer nema prodavnica'], 0, { p: 'Danas sve više mladih kupuje polovnu odjeću iz različitih razloga: cijene su niže, mogu se naći jedinstveni komadi, a mnogi žele smanjiti otpad i zaštititi okoliš.' }),
      C('true_false', 'According to the text, nobody associates second-hand with poverty any more. // Niemand verbindet Secondhand mehr mit Armut. // Metne göre artık kimse ikinci eli yoksullukla ilişkilendirmiyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['buvljak', 'flea market // Flohmarkt // bit pazarı'], ['na kilo', 'by weight // nach Gewicht // kiloyla'], ['prekrojiti', 'to alter // umändern // tadil etmek'], ['polovan', 'second-hand // gebraucht // ikinci el']]),
    ],
  },
  8: {
    i: 'Write an essay on consumerism. // Schreib einen Essay über Konsum. // Tüketim üzerine bir deneme yazın.',
    v: [
      n('materijalizam', 'm', null, 'materialism // der Materialismus // maddecilik'),
      n('kvalitet života', 'm', null, 'quality of life // die Lebensqualität // yaşam kalitesi'),
    ],
    s: [
      s('Više stvari ne znači automatski bolji kvalitet života.', 'More things don’t automatically mean a better quality of life. // Mehr Dinge bedeuten nicht automatisch mehr Lebensqualität. // Daha çok eşya otomatik olarak daha iyi yaşam kalitesi demek değil.', 'kvalitet života'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an essay (200–240 words): “Does consumption make us happy?” Use at least two correlative comparisons (što … to, sve više), one example of manipulative advertising, a counter-argument and a conclusion. No invented statistics. // Schreib einen Essay (200–240 Wörter): „Macht Konsum glücklich?“ // Bir deneme yazın (200–240 kelime): “Tüketim bizi mutlu eder mi?”', 200, 240,
        'Da li nas kupovina čini sretnima?\n\nNeki dan sam u ormaru našla majicu koju nikad nisam obukla. Etiketa je još bila na njoj. Sjetila sam se kako sam je kupila – „samo danas, minus sedamdeset posto“ – i kako sam bila sretna tih pet minuta na blagajni.\n\nŽivimo u vremenu u kojem je kupovina sve lakša. Jedan klik i paket stiže sutra. Reklame nas uvjeravaju da „zaslužujemo“ novi telefon, novu jaknu, novo iskustvo. Što više vidimo tuđe živote na društvenim mrežama, to više imamo osjećaj da nam nešto fali.\n\nIstina je da nam neke stvari zaista olakšavaju život. Dobra mašina za veš ili udobne cipele nisu materijalizam, nego potreba. Kupovina može biti i zadovoljstvo – poklon za prijatelja, knjiga koju dugo čekamo.\n\nProblem nastaje kad kupovina postane način da riješimo dosadu, stres ili usamljenost. Tada radost brzo nestaje, a ostaju stvari, dug i nova želja. Što više kupujemo bez razloga, to manje cijenimo ono što već imamo.\n\nZaključno, mislim da nas ne čine sretnima stvari, nego ono što s njima radimo i s kim ih dijelimo. Moja majica s etiketom sada čeka nekoga na buvljaku. Možda će njemu donijeti više sreće nego meni.',
        ck2('struct', 'Uses two correlative comparisons and one example of manipulative advertising. // Zwei Korrelativvergleiche, ein Beispiel manipulativer Werbung. // İki karşılıklı karşılaştırma, bir manipülatif reklam örneği.', 'both', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence is a fair counter-argument? // Welcher Satz ist ein faires Gegenargument? // Hangi cümle adil bir karşı argüman?', ['Istina je da nam neke stvari zaista olakšavaju život.', 'Ko kupuje, glup je.', 'Kupovina je uvijek loša.'], 0),
    ],
  },
  9: {
    i: 'Create and present an honest ad. // Eine ehrliche Werbung erstellen und präsentieren. // Dürüst bir reklam hazırlayıp sunmak.',
    r: 'prednost',
    v: [
      v('pošteno rečeno', 'phrase', 'to be fair|honestly speaking // ehrlich gesagt // dürüst olmak gerekirse'),
    ],
    s: [
      s('Pošteno rečeno, naš proizvod nije najjeftiniji, ali traje duže.', 'To be fair, our product isn’t the cheapest, but it lasts longer. // Ehrlich gesagt ist unser Produkt nicht das billigste, aber es hält länger. // Dürüst olmak gerekirse ürünümüz en ucuzu değil ama daha uzun dayanıyor.', 'Pošteno rečeno'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Create a 45–60 second “honest ad” for an invented product: persuasive but without manipulation – real advantages, one honest weakness, concrete information, a call to action. Present it. // Präsentiere eine „ehrliche Werbung“ (45–60 Sek.) für ein erfundenes Produkt. // Uydurma bir ürün için 45–60 saniyelik “dürüst reklam” sunun.', m: 'Predstavljam vam „Torbu za sve“ – izmišljeni proizvod jedne male radionice. Torba je napravljena od starih jedara i cerada, pa je svaka jedinstvena. Nepromočiva je, ima tri pregrade i jak kaiš. Pošteno rečeno, nije najjeftinija i nije najlakša torba na tržištu. Ali uz nju dobijate besplatnu popravku pet godina. Ne nudimo vam „samo danas“ ni „najbolju torbu na svijetu“. Nudimo vam torbu koja će trajati. Pogledajte je na našoj stranici, pa odlučite – bez žurbe.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A customer asks whether your product is the best on the market. An honest answer: // Ehrliche Antwort: // Dürüst bir cevap:', ['Ne bih rekao najbolji, ali ima nekoliko jasnih prednosti.', 'Naravno, najbolji je na svijetu!', 'Svi kažu da jeste.'], 0),
    ],
  },
  10: {
    i: 'Review: advertising vocabulary, što … to, manipulative language. // Wiederholung: Werbung, što … to, manipulative Sprache. // Tekrar: reklam kelimeleri, što … to, manipülatif dil.',
    r: '*', xm: 6,
    s: [
      s('Što je reklama agresivnija, to je važnije pročitati sitna slova.', 'The more aggressive the ad, the more important it is to read the small print. // Je aggressiver die Werbung, desto wichtiger ist das Kleingedruckte. // Reklam ne kadar saldırgansa küçük harfli kısımları okumak o kadar önemli.', 'Što je'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Kupila sam haljinu bez razmišljanja – bila je to ___ kupovina.', ['impulsivna', 'polovna', 'ciljna'], 0),
      I('sentence_transformation', 'Use “sve”: “Cijene rastu i rastu.” → Cijene su … // Mit „sve“: // “sve” ile:', 'Cijene su sve više.|Cijene su sve veće.'),
      C('synonym_selection', 'laskanje = ?', ['ulagivanje', 'kritika', 'popust'], 0, { i: I2.syn }),
      C('listen_select', 'What trick does the ad use? // Welchen Trick nutzt die Werbung? // Reklam hangi hileyi kullanıyor?', ['false urgency // falsche Dringlichkeit // sahte aciliyet', 'honest comparison // ehrlicher Vergleich // dürüst karşılaştırma', 'a real study // eine echte Studie // gerçek bir araştırma'], 0, { i: LISTEN, a: 'Ovo je izmišljena reklama. Požurite! Još samo tri komada! Ponuda važi dok traju zalihe!' }),
      W('summarization', SUMM + ' (50–70 words / Wörter / kelime)', 50, 70, 'Tekst objašnjava pojam brze mode: odjeća se brzo proizvodi, jeftino prodaje i brzo baca. Iako je to povoljno za kupce, skrivene cijene su loši radni uslovi, velika potrošnja vode i energije i mnogo otpada. Savjeti su kupovati manje i kvalitetnije, nositi stvari duže, popravljati i kupovati polovno.', ck2('task', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
};
