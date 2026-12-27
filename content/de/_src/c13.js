const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'The healthcare system: statutory or private insurance? // Sağlık sistemi: zorunlu mu özel mi sigorta? // Zdravstveni sistem: obavezno ili privatno osiguranje?',
    v: [
      n('Krankenkasse', 'f', 'die Krankenkassen', 'health insurance fund // sağlık sigortası kurumu // zdravstveno osiguranje|kasa'),
      w('gesetzlich versichert', 'phrase', 'covered by statutory health insurance // zorunlu sağlık sigortalı // obavezno osiguran', { id: 'gesetzlich-versichert' }),
      w('privat versichert', 'phrase', 'privately insured // özel sigortalı // privatno osiguran', { id: 'privat-versichert' }),
      n('Beitrag', 'm', 'die Beiträge', 'contribution|premium // prim, aidat // doprinos'),
      n('Versichertenkarte', 'f', 'die Versichertenkarten', 'health insurance card // sigorta kartı // kartica osiguranja'),
      n('Facharzt', 'm', 'die Fachärzte', 'specialist (doctor) // uzman doktor // specijalista', { f: 'Fachärztin' }),
      n('Überweisung', 'f', 'die Überweisungen', 'referral|bank transfer // sevk|havale // uputnica|transfer'),
      n('Zuzahlung', 'f', 'die Zuzahlungen', 'co-payment // katkı payı // participacija'),
      w('kostenlos', 'adjective', 'free of charge // ücretsiz // besplatan'),
      n('Wartezeit', 'f', 'die Wartezeiten', 'waiting time // bekleme süresi // vrijeme čekanja'),
    ],
    r: 'rezept apotheke hausarzt',
    s: [
      s('In Deutschland sind etwa 90 Prozent der Menschen gesetzlich versichert.', 'In Germany about 90 percent of people have statutory health insurance. // Almanya\'da insanların yaklaşık yüzde 90\'ı zorunlu sağlık sigortalı. // U Njemačkoj je oko 90 posto ljudi obavezno osigurano.', 'gesetzlich versichert'),
      s('Für Medikamente zahlt man meistens eine kleine Zuzahlung.', 'For medicines you usually pay a small co-payment. // İlaçlar için genellikle küçük bir katkı payı ödenir. // Za lijekove se obično plaća mala participacija.', 'Zuzahlung'),
      s('Bitte vergessen Sie Ihre Versichertenkarte nicht.', 'Please don\'t forget your health insurance card. // Lütfen sigorta kartınızı unutmayın. // Molim vas, ne zaboravite karticu osiguranja.', 'Versichertenkarte'),
    ],
    c: 'In Austria the card is called "e-card", in Switzerland everyone must buy basic insurance ("Grundversicherung") from a private insurer and pays a yearly deductible ("Franchise"). // Avusturya\'da karta "e-card" denir; İsviçre\'de herkes özel bir sigortacıdan temel sigorta ("Grundversicherung") almak zorundadır ve yıllık muafiyet ("Franchise") öder. // U Austriji se kartica zove "e-card", a u Švicarskoj svako mora kupiti osnovno osiguranje ("Grundversicherung") kod privatnog osiguravača i plaća godišnju franšizu ("Franchise").',
    x: [
      M('word_matching', [['die Krankenkasse', 'health insurance fund // sağlık sigortası kurumu // zdravstveno osiguranje'], ['die Überweisung', 'referral // sevk // uputnica'], ['der Beitrag', 'contribution // prim // doprinos'], ['die Wartezeit', 'waiting time // bekleme süresi // vrijeme čekanja']]),
      C('vocabulary_in_context', 'Für einen Termin beim Facharzt brauche ich oft eine ___ vom Hausarzt.', ['Überweisung', 'Zuzahlung', 'Wartezeit'], 0),
      K('word_categorization', [['Person', ['der Facharzt', 'die Hausärztin', 'der Apotheker']], ['Dokument', ['die Überweisung', 'das Rezept', 'die Versichertenkarte']]]),
    ],
  },
  2: {
    i: 'Getting a specialist appointment – how it works. // Uzman doktordan randevu almak – nasıl yapılır. // Kako dobiti termin kod specijaliste.',
    v: [n('Terminservicestelle', 'f', 'die Terminservicestellen', 'appointment service centre // randevu hizmet merkezi // služba za zakazivanje termina')],
    r: 'facharzt ueberweisung wartezeit krankenkasse',
    rd: rd('Facharzttermin – so geht\'s', 'article', `
Sie haben Rückenschmerzen, und Ihre Hausärztin meint, Sie sollten zum Orthopäden? Dann beginnt für viele gesetzlich Versicherte die Suche nach einem Termin. Wartezeiten von acht Wochen und mehr sind keine Seltenheit. Diese Tipps helfen:

1. Lassen Sie sich eine Überweisung geben. Sie ist nicht immer Pflicht, aber mit einer dringenden Überweisung bekommen Sie leichter einen Termin.

2. Rufen Sie die Terminservicestelle an: Unter der Nummer 116 117 vermittelt sie gesetzlich Versicherten innerhalb von vier Wochen einen Facharzttermin – allerdings nicht unbedingt bei Ihrem Wunscharzt und nicht immer in Ihrer Nähe.

3. Nutzen Sie Online-Portale. Viele Praxen bieten freie Termine im Internet an. Schauen Sie früh morgens nach, dann werden oft abgesagte Termine frei.

4. Fragen Sie nach einer Warteliste. Wenn jemand absagt, ruft die Praxis Sie an.

5. Bei akuten Problemen gilt: Nachts und am Wochenende hilft der ärztliche Bereitschaftsdienst – ebenfalls unter 116 117. In lebensbedrohlichen Notfällen wählen Sie die 112.

Übrigens: Privat Versicherte bekommen oft schneller einen Termin. Das ist ein bekanntes Problem, über das in der Politik seit Jahren diskutiert wird.`,
      [['die Seltenheit', 'rarity // nadir durum // rijetkost'], ['vermitteln', 'to arrange (for someone) // aracılık etmek // posredovati'], ['absagen', 'to cancel // iptal etmek // otkazati'], ['der Bereitschaftsdienst', 'on-call medical service // nöbetçi hekim hizmeti // dežurna služba'], ['lebensbedrohlich', 'life-threatening // hayati tehlike arz eden // opasan po život']],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['Tipps geben, wie man schneller einen Facharzttermin bekommt', 'Orthopäden vorstellen', 'erklären, wie man Arzt wird'], 0),
        q('specific_information', 'Wofür ist die Nummer 112?', ['für lebensbedrohliche Notfälle', 'für Facharzttermine', 'für Online-Termine'], 0),
        TF('Die Terminservicestelle garantiert einen Termin beim Wunscharzt.', false),
        q('mc_comprehension', 'Warum soll man früh morgens online nachschauen?', ['Dann sind oft abgesagte Termine frei.', 'Dann sind die Praxen geschlossen.', 'Dann ist das Internet schneller.'], 0),
      ]),
    x: [
      M('match_headings', [['Tipp 1', 'Mit Überweisung geht es leichter'], ['Tipp 2', 'Eine zentrale Telefonnummer'], ['Tipp 3', 'Im Internet suchen'], ['Tipp 5', 'Hilfe in der Nacht und im Notfall']]),
      C('scenario_decision', 'Es ist Samstagabend, Ihr Kind hat hohes Fieber, aber keine Atemnot. Wen rufen Sie an?', ['den ärztlichen Bereitschaftsdienst (116 117)', 'die Krankenkasse', 'niemanden, ich warte bis Dienstag'], 0),
    ],
  },
  3: {
    i: 'Adjectives used as nouns: der Kranke, ein Kranker. // İsim olarak kullanılan sıfatlar: der Kranke, ein Kranker. // Pridjevi kao imenice: der Kranke, ein Kranker.',
    g: ['de-g-adjectives-as-nouns', 'Many adjectives and participles can be used as nouns for people: krank → der/die Kranke, angestellt → der/die Angestellte, versichert → der/die Versicherte. They are written with a capital letter but keep adjective endings: der Kranke, ein Kranker, die Kranken, Kranke (no article). Feminine: die Kranke, eine Kranke. Words like der Deutsche, der Erwachsene, der Bekannte, der Verwandte work the same way. // Birçok sıfat ve ortaç kişiler için isim olarak kullanılabilir: krank → der/die Kranke, angestellt → der/die Angestellte. Büyük harfle yazılır ama sıfat çekim eklerini korur: der Kranke, ein Kranker, die Kranken, Kranke (artikelsiz). der Deutsche, der Erwachsene, der Bekannte, der Verwandte da aynı şekilde çekimlenir. // Mnogi pridjevi i participi mogu se koristiti kao imenice za osobe: krank → der/die Kranke, angestellt → der/die Angestellte. Pišu se velikim slovom, ali zadržavaju pridjevske nastavke: der Kranke, ein Kranker, die Kranken, Kranke (bez člana). Isto tako der Deutsche, der Erwachsene, der Bekannte, der Verwandte.',
      [['Ein Bekannter von mir arbeitet als Pfleger.', 'An acquaintance of mine works as a nurse. // Bir tanıdığım hemşire olarak çalışıyor. // Jedan moj poznanik radi kao medicinski tehničar.']]],
    v: [n('Angestellte', 'm', 'die Angestellten', 'employee // çalışan|maaşlı çalışan // namještenik|zaposlenik', { f: 'Angestellte' }), n('Arbeitslose', 'm', 'die Arbeitslosen', 'unemployed person // işsiz // nezaposleni', { f: 'Arbeitslose' }), n('Erwachsene', 'm', 'die Erwachsenen', 'adult // yetişkin // odrasla osoba', { f: 'Erwachsene' })],
    r: 'krank bekannte verwandte',
    s: [
      s('Die Angestellten zahlen die Hälfte des Beitrags.', 'Employees pay half of the contribution. // Çalışanlar primin yarısını öder. // Zaposleni plaćaju polovinu doprinosa.', 'Angestellten'),
      s('Auch Arbeitslose sind in Deutschland krankenversichert.', 'Unemployed people in Germany also have health insurance. // Almanya\'da işsizler de sağlık sigortalıdır. // I nezaposleni su u Njemačkoj zdravstveno osigurani.', 'Arbeitslose'),
      s('Für Erwachsene kostet die Impfung nichts.', 'The vaccination costs nothing for adults. // Aşı yetişkinler için ücretsiz. // Za odrasle vakcinacija ne košta ništa.', 'Erwachsene'),
      s('Ein Kranker braucht vor allem Ruhe.', 'A sick person needs rest above all. // Bir hastanın her şeyden önce dinlenmeye ihtiyacı var. // Bolesniku prije svega treba mir.', 'Kranker'),
    ],
    x: [
      Z('multiple_blanks', 'Der ___ (krank) liegt in Zimmer 4. Eine ___ (verwandt) von ihm wartet draußen. Alle ___ (angestellt) bekommen einen Bonus.', [['Kranke'], ['Verwandte'], ['Angestellten']]),
      C('case_selection', 'Ich habe gestern einen ___ getroffen.', ['Bekannten', 'Bekannte', 'Bekannter'], 0),
      I('sentence_transformation', 'Schreiben Sie mit Nomen: Die Leute, die versichert sind, bekommen eine Karte. → Die …', ['Die Versicherten bekommen eine Karte.']),
      K('word_categorization', [['der …', ['Kranke', 'Deutsche', 'Erwachsene']], ['ein …', ['Kranker', 'Deutscher', 'Erwachsener']]], { ins: 'Sort by the article that fits. // Uygun artikele göre ayırın. // Razvrstajte prema odgovarajućem članu.' }),
    ],
  },
  4: {
    i: 'Being admitted to hospital. // Hastaneye yatış. // Prijem u bolnicu.',
    v: [n('Aufnahme', 'f', 'die Aufnahmen', 'admission|recording // kabul, yatış|kayıt // prijem|snimak'), n('Einverständniserklärung', 'f', 'die Einverständniserklärungen', 'consent form // onay formu // izjava o saglasnosti'), w('nüchtern', 'adjective', 'with an empty stomach|sober // aç karnına|ayık // natašte|trijezan'), n('Angehörige', 'm', 'die Angehörigen', 'relative|next of kin // yakın, aile üyesi // član porodice|srodnik', { f: 'Angehörige' })],
    r: 'versichertenkarte allergie operation',
    d: dl('Die Aufnahme im Krankenhaus // Hastaneye yatış // Prijem u bolnicu', 'Hasan Yıldız arrives at the hospital for a knee operation. // Hasan Yıldız diz ameliyatı için hastaneye geliyor. // Hasan Yıldız dolazi u bolnicu na operaciju koljena.', [
      ['Pflegerin', 'Guten Morgen, Herr Yıldız. Sie kommen zur Knie-OP morgen, richtig?', 'Good morning, Mr Yıldız. You\'re here for the knee operation tomorrow, right? // Günaydın Bay Yıldız. Yarınki diz ameliyatı için geldiniz, değil mi? // Dobro jutro, gospodine Yıldız. Došli ste zbog operacije koljena sutra, zar ne?'],
      ['Hasan', 'Ja, genau. Hier sind meine Versichertenkarte und die Einweisung von meinem Arzt.', 'Yes, exactly. Here are my insurance card and the referral from my doctor. // Evet, aynen. İşte sigorta kartım ve doktorumun yatış sevki. // Da, tačno. Evo moje kartice osiguranja i uputnice za bolnicu od mog doktora.'],
      ['Pflegerin', 'Danke. Haben Sie Allergien oder nehmen Sie regelmäßig Medikamente?', 'Thank you. Do you have any allergies or take any medication regularly? // Teşekkürler. Alerjiniz var mı veya düzenli ilaç kullanıyor musunuz? // Hvala. Imate li alergije ili redovno uzimate lijekove?'],
      ['Hasan', 'Ich bin allergisch gegen Penicillin. Und ich nehme jeden Morgen eine Tablette gegen Bluthochdruck.', 'I\'m allergic to penicillin. And I take a pill for high blood pressure every morning. // Penisiline alerjim var. Bir de her sabah tansiyon için bir tablet alıyorum. // Alergičan sam na penicilin. I svako jutro uzimam tabletu za visok pritisak.'],
      ['Pflegerin', 'Gut, das notiere ich. Wer ist Ihr Angehöriger, falls wir jemanden informieren müssen?', 'Good, I\'ll note that. Who is your next of kin in case we need to inform someone? // Tamam, not ediyorum. Birini bilgilendirmemiz gerekirse yakınınız kim? // Dobro, zabilježit ću. Ko je vaš srodnik, ako treba nekoga obavijestiti?'],
      ['Hasan', 'Meine Frau, Elif Yıldız. Ihre Nummer steht auf dem Formular.', 'My wife, Elif Yıldız. Her number is on the form. // Eşim, Elif Yıldız. Numarası formda yazıyor. // Moja supruga, Elif Yıldız. Njen broj je na formularu.'],
      ['Pflegerin', 'Prima. Der Narkosearzt kommt heute Nachmittag zum Aufklärungsgespräch, danach unterschreiben Sie die Einverständniserklärung. Ab Mitternacht müssen Sie nüchtern bleiben – also nichts essen und nichts trinken.', 'Great. The anaesthetist will come this afternoon to explain everything, after that you sign the consent form. From midnight you must not eat or drink anything. // Harika. Anestezi doktoru bu öğleden sonra bilgilendirme görüşmesine gelecek, sonra onay formunu imzalayacaksınız. Gece yarısından itibaren aç kalmalısınız – yani hiçbir şey yemeyin ve içmeyin. // Odlično. Anesteziolog dolazi popodne na razgovor, poslije toga potpisujete izjavu o saglasnosti. Od ponoći morate ostati natašte – dakle ništa ne jesti i ne piti.'],
      ['Hasan', 'Auch kein Wasser?', 'Not even water? // Su da mı yok? // Ni vode?'],
      ['Pflegerin', 'Bis sechs Uhr morgens dürfen Sie noch einen Schluck Wasser trinken. Danach nichts mehr.', 'Until six in the morning you may still have a sip of water. After that, nothing. // Sabah altıya kadar bir yudum su içebilirsiniz. Ondan sonra hiçbir şey. // Do šest ujutro smijete popiti gutljaj vode. Poslije toga ništa.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wogegen ist Hasan allergisch?', ['gegen Penicillin', 'gegen Nüsse', 'gegen nichts'], 0),
      C('dialogue_comprehension', 'Was bedeutet „nüchtern bleiben“ hier?', ['nichts essen und nichts trinken', 'keinen Alkohol trinken', 'im Bett bleiben'], 0),
      R('roleplay', 'You are being admitted to hospital. Answer the nurse. // Hastaneye yatırılıyorsunuz. Hemşireye cevap verin. // Primaju vas u bolnicu. Odgovorite sestri.', [
        ['Pfleger', 'Haben Sie Allergien?', 'Do you have any allergies? // Alerjiniz var mı? // Imate li alergije?'],
        LT(['Ja, ich bin allergisch gegen Pflaster.', 'Ja, ich habe Allergie Pflaster.', 'Allergien? Gern.'], 0),
        ['Pfleger', 'Wer soll im Notfall informiert werden?', 'Who should be informed in an emergency? // Acil durumda kim bilgilendirilmeli? // Koga treba obavijestiti u hitnom slučaju?'],
        LT(['Meine Schwester. Ihre Nummer gebe ich Ihnen gleich.', 'Keine Ahnung.', 'Ein Bekannte.'], 0),
      ]),
    ],
  },
  5: {
    i: 'Visiting hours: listening to a hospital announcement. // Ziyaret saatleri: bir hastane anonsunu dinlemek. // Vrijeme posjeta: slušanje bolničke obavijesti.',
    g: ['de-g-adjectives-as-nouns', 'Notice the nominalized adjectives in the announcement: die Angehörigen, Besucher und Kranke, für Erwachsene, ein Verwandter. // Anonstaki isimleşmiş sıfatlara dikkat edin: die Angehörigen, Kranke, für Erwachsene, ein Verwandter. // Obratite pažnju na poimeničene pridjeve u obavijesti: die Angehörigen, Kranke, für Erwachsene, ein Verwandter.',
      [['Liebe Angehörige, bitte beachten Sie die Besuchszeiten.', 'Dear relatives, please observe the visiting hours. // Sevgili hasta yakınları, lütfen ziyaret saatlerine uyun. // Dragi srodnici, molimo poštujte vrijeme posjeta.']]],
    v: [n('Besuchszeit', 'f', 'die Besuchszeiten', 'visiting hours // ziyaret saati // vrijeme posjeta'), n('Intensivstation', 'f', 'die Intensivstationen', 'intensive care unit // yoğun bakım // intenzivna njega')],
    r: 'angehoerige erwachsene',
    d: dl('Besuchszeit // Ziyaret saati // Vrijeme posjeta', 'Recorded announcement at the entrance of St. Josef Hospital. // St. Josef Hastanesi girişinde kayıtlı anons. // Snimljena obavijest na ulazu u bolnicu sv. Josipa.', [
      ['Ansage', 'Liebe Angehörige und Besucher, herzlich willkommen im St.-Josef-Krankenhaus. Unsere Besuchszeiten sind täglich von 14 bis 19 Uhr.', 'Dear relatives and visitors, welcome to St. Josef Hospital. Our visiting hours are daily from 2 to 7 pm. // Sevgili hasta yakınları ve ziyaretçiler, St. Josef Hastanesine hoş geldiniz. Ziyaret saatlerimiz her gün 14.00–19.00 arasıdır. // Dragi srodnici i posjetioci, dobro došli u bolnicu sv. Josipa. Vrijeme posjeta je svaki dan od 14 do 19 sati.'],
      ['Ansage', 'Damit unsere Kranken sich gut erholen können, bitten wir Sie: Kommen Sie mit höchstens zwei Personen pro Patient.', 'So that our patients can recover well, we ask you: come with at most two people per patient. // Hastalarımızın iyi dinlenebilmesi için sizden ricamız: hasta başına en fazla iki kişiyle gelin. // Kako bi se naši bolesnici dobro oporavili, molimo vas: dolazite najviše dvoje po pacijentu.'],
      ['Ansage', 'Auf der Intensivstation darf nur ein Angehöriger zur Zeit ins Zimmer. Bitte melden Sie sich dort vorher an der Klingel.', 'In the intensive care unit only one relative may enter the room at a time. Please ring the bell there first. // Yoğun bakımda aynı anda odaya yalnızca bir yakın girebilir. Lütfen önce oradaki zili çalın. // Na intenzivnoj njezi u sobu smije samo jedan srodnik istovremeno. Molimo vas da se prije toga javite na zvono.'],
      ['Ansage', 'Kinder unter zwölf Jahren dürfen nur in Begleitung eines Erwachsenen kommen. Blumen sind auf der Intensivstation nicht erlaubt.', 'Children under twelve may only come accompanied by an adult. Flowers are not allowed in the intensive care unit. // On iki yaşından küçük çocuklar yalnızca bir yetişkin eşliğinde gelebilir. Yoğun bakımda çiçeğe izin verilmez. // Djeca mlađa od dvanaest godina smiju doći samo u pratnji odrasle osobe. Cvijeće nije dozvoljeno na intenzivnoj njezi.'],
      ['Ansage', 'Die Cafeteria im Erdgeschoss ist von 8 bis 18 Uhr geöffnet. Vielen Dank für Ihr Verständnis.', 'The cafeteria on the ground floor is open from 8 am to 6 pm. Thank you for your understanding. // Zemin kattaki kafeterya 08.00–18.00 arası açıktır. Anlayışınız için teşekkür ederiz. // Kafeterija u prizemlju radi od 8 do 18 sati. Hvala na razumijevanju.'],
    ]),
    x: [
      C('extended_listening', 'Wann sind die Besuchszeiten?', ['täglich von 14 bis 19 Uhr', 'täglich von 8 bis 18 Uhr', 'nur am Wochenende'], 0),
      C('extended_listening', 'Was ist auf der Intensivstation nicht erlaubt?', ['Blumen', 'Besuch von Angehörigen', 'Klingeln'], 0),
      I('listen_type', 'Wie viele Personen dürfen höchstens pro Patient kommen? (Zahl)', ['zwei', '2']),
      Z('listen_complete', 'Kinder unter zwölf Jahren dürfen nur in Begleitung eines ___ kommen.', ['Erwachsenen'], null, { audio: 'Kinder unter zwölf Jahren dürfen nur in Begleitung eines Erwachsenen kommen.' }),
    ],
  },
  6: {
    i: 'Prevention, check-ups and vaccinations. // Koruyucu sağlık, check-up ve aşılar. // Prevencija, pregledi i vakcinacije.',
    v: [
      n('Vorsorgeuntersuchung', 'f', 'die Vorsorgeuntersuchungen', 'preventive check-up // koruyucu muayene // preventivni pregled'),
      n('Impfung', 'f', 'die Impfungen', 'vaccination // aşı // vakcinacija'),
      n('Impfpass', 'm', 'die Impfpässe', 'vaccination record // aşı kartı // knjižica vakcinacije'),
      vb('impfen', 'impft|impfte|hat geimpft', 'to vaccinate // aşılamak // vakcinisati'),
      n('Blutdruck', 'm', '(kein Plural)', 'blood pressure // tansiyon // krvni pritisak'),
      n('Zahnreinigung', 'f', 'die Zahnreinigungen', 'teeth cleaning // diş temizliği // čišćenje zuba'),
      vb('vorbeugen', 'beugt vor|beugte vor|hat vorgebeugt', 'to prevent // önlemek // spriječiti|preventivno djelovati'),
    ],
    r: 'krankenkasse kostenlos',
    s: [
      s('Ab 35 haben gesetzlich Versicherte alle drei Jahre Anspruch auf einen Check-up.', 'From age 35, people with statutory insurance are entitled to a check-up every three years. // 35 yaşından itibaren zorunlu sigortalılar üç yılda bir check-up hakkına sahiptir. // Od 35. godine obavezno osigurani imaju pravo na pregled svake tri godine.', 'Check-up'),
      s('Bringen Sie bitte Ihren Impfpass mit.', 'Please bring your vaccination record. // Lütfen aşı kartınızı getirin. // Molim vas, ponesite knjižicu vakcinacije.', 'Impfpass'),
      s('Mit Sport kann man vielen Krankheiten vorbeugen.', 'With exercise you can prevent many illnesses. // Sporla birçok hastalığı önleyebilirsiniz. // Sportom se mogu spriječiti mnoge bolesti.', 'vorbeugen'),
    ],
    x: [
      M('word_matching', [['die Impfung', 'vaccination // aşı // vakcinacija'], ['der Blutdruck', 'blood pressure // tansiyon // krvni pritisak'], ['vorbeugen', 'to prevent // önlemek // spriječiti'], ['die Zahnreinigung', 'teeth cleaning // diş temizliği // čišćenje zuba']]),
      C('vocabulary_in_context', 'Vor der Reise nach Thailand sollten Sie Ihren ___ kontrollieren lassen.', ['Impfpass', 'Blutdruck', 'Beitrag'], 0),
      P('answer_spoken_question', { q: 'Welche Vorsorgeuntersuchungen machen Sie regelmäßig?', model: 'Ich gehe zweimal im Jahr zum Zahnarzt und mache einmal im Jahr eine Zahnreinigung. Außerdem lasse ich regelmäßig meinen Blutdruck messen.' }),
    ],
  },
  7: {
    i: 'Healthcare in Germany, Austria, Switzerland – and at home. // Almanya, Avusturya, İsviçre\'de – ve memlekette sağlık sistemi. // Zdravstvo u Njemačkoj, Austriji, Švicarskoj – i kod kuće.',
    v: [n('Gesundheitssystem', 'n', 'die Gesundheitssysteme', 'healthcare system // sağlık sistemi // zdravstveni sistem')],
    r: 'krankenkasse beitrag zuzahlung facharzt wartezeit',
    rd: rd('Gesundheitssysteme im Vergleich', 'culture', `
Wer in ein deutschsprachiges Land zieht, muss sich krankenversichern. Aber die Systeme sind unterschiedlich.

In Deutschland gibt es gesetzliche und private Krankenkassen. Angestellte, die weniger als etwa 73 000 Euro im Jahr verdienen, sind automatisch gesetzlich versichert. Den Beitrag – rund 15 Prozent des Bruttogehalts plus Zusatzbeitrag – teilen sich Arbeitnehmer und Arbeitgeber. Kinder und Ehepartner ohne eigenes Einkommen sind kostenlos mitversichert.

In Österreich ist man über die Arbeit automatisch bei der Österreichischen Gesundheitskasse versichert. Man kann aber zusätzlich zu einem „Wahlarzt“ gehen, der privat abrechnet; einen Teil der Kosten bekommt man zurück.

Die Schweiz funktioniert anders: Jeder Einwohner muss selbst eine Grundversicherung abschließen. Die Prämie hängt nicht vom Einkommen ab, sondern vom Wohnort und vom Alter. Für Menschen mit kleinem Einkommen gibt es Zuschüsse.

In der Türkei sind die meisten Menschen über die staatliche Sozialversicherung SGK versichert; viele Familien schließen zusätzlich private Versicherungen ab, um in Privatkliniken schneller behandelt zu werden. In Bosnien und Herzegowina ist das System nach Kantonen und Entitäten organisiert, und viele Patienten klagen über lange Wartezeiten.

Was überall gleich ist: Die Kosten steigen – und die Diskussion darüber, wer sie bezahlen soll, hört nie auf.`,
      [['sich krankenversichern', 'to take out health insurance // sağlık sigortası yaptırmak // zdravstveno se osigurati'], ['abrechnen', 'to bill // fatura etmek // obračunati'], ['die Prämie', 'premium // prim // premija'], ['der Zuschuss', 'subsidy // destek, yardım // subvencija'], ['klagen über', 'to complain about // -den şikâyet etmek // žaliti se na']],
      [
        q('specific_information', 'Wer ist in Deutschland kostenlos mitversichert?', ['Kinder und Ehepartner ohne eigenes Einkommen', 'alle Rentner', 'alle Studierenden'], 0),
        q('mc_comprehension', 'Wovon hängt die Prämie in der Schweiz ab?', ['von Wohnort und Alter', 'vom Einkommen', 'vom Beruf'], 0),
        TF('In Österreich muss man selbst eine Versicherung abschließen.', false),
        q('main_idea', 'Was haben alle Systeme gemeinsam?', ['Die Kosten steigen.', 'Alles ist kostenlos.', 'Es gibt keine Wartezeiten.'], 0),
      ]),
    x: [
      W('essay', 'Compare the healthcare system in your country with that of Germany, Austria or Switzerland (100–130 words). Mention costs, waiting times and what you like or miss. // Ülkenizin sağlık sistemini Almanya, Avusturya veya İsviçre\'ninkiyle karşılaştırın (100–130 sözcük). Masraflardan, bekleme sürelerinden ve neyi sevdiğinizden ya da özlediğinizden bahsedin. // Uporedite zdravstveni sistem svoje zemlje s njemačkim, austrijskim ili švicarskim (100–130 riječi). Spomenite troškove, čekanje i šta vam se sviđa ili nedostaje.', 100, 130, ['grammar', 'coherence', 'structure', 'task'],
        'In Bosnien und Herzegowina ist man über die Arbeit krankenversichert, aber das System ist kompliziert, weil jeder Kanton eigene Regeln hat. Wenn man einen Facharzt braucht, wartet man oft mehrere Monate. Viele Leute gehen deshalb in private Praxen und bezahlen selbst.\n\nIn Deutschland ist der Beitrag hoch, aber dafür ist fast alles abgedeckt: Arztbesuche, Krankenhaus und die meisten Medikamente. Auch hier gibt es Wartezeiten für Fachärzte, obwohl die Terminservicestelle hilft. Was mir gefällt, ist, dass Kinder und Ehepartner ohne Einkommen kostenlos mitversichert sind.\n\nWas ich vermisse? In Sarajevo kennt man seinen Hausarzt oft persönlich, und man kann ihn auch mal privat anrufen. Das wäre in Deutschland undenkbar.',
        ['introduction // giriş // uvod', 'costs // masraflar // troškovi', 'waiting times // bekleme süreleri // čekanje', 'personal opinion // kişisel görüş // lično mišljenje', 'paragraphs // paragraflar // pasusi']),
    ],
  },
  8: {
    i: 'Describing a hospital stay. // Bir hastane yatışını anlatmak. // Opisivanje boravka u bolnici.',
    g: ['de-g-adjectives-as-nouns', 'When telling about a hospital stay you often need nominalized adjectives: die anderen Kranken, mein Zimmernachbar, die Angehörigen, ein Bekannter hat mich besucht. // Hastane yatışını anlatırken sık sık isimleşmiş sıfatlara ihtiyaç duyarsınız: die anderen Kranken, die Angehörigen, ein Bekannter hat mich besucht. // Kad pričate o boravku u bolnici, često trebaju poimeničeni pridjevi: die anderen Kranken, die Angehörigen, ein Bekannter hat mich besucht.',
      [['Jeden Tag haben mich Verwandte besucht.', 'Relatives visited me every day. // Her gün akrabalar beni ziyaret etti. // Svaki dan su me posjećivali rođaci.']]],
    v: [n('Krankenhausaufenthalt', 'm', 'die Krankenhausaufenthalte', 'hospital stay // hastanede kalış // boravak u bolnici'), vb('entlassen', 'entlässt|entließ|hat entlassen', 'to discharge|to dismiss // taburcu etmek|işten çıkarmak // otpustiti')],
    r: 'aufnahme angehoerige operation',
    s: [
      s('Nach vier Tagen wurde ich entlassen.', 'I was discharged after four days. // Dört gün sonra taburcu edildim. // Nakon četiri dana sam otpušten.', 'entlassen'),
      s('Mein Krankenhausaufenthalt war kürzer, als ich gedacht hatte.', 'My hospital stay was shorter than I had expected. // Hastanede kalışım düşündüğümden kısa sürdü. // Moj boravak u bolnici bio je kraći nego što sam mislio.', 'Krankenhausaufenthalt'),
    ],
    x: [
      P('presentation', { q: 'Talk for 1–2 minutes about a hospital stay (yours or someone you know): why, how long, the staff, visitors, how you felt. // Bir hastane yatışı hakkında 1–2 dakika konuşun (sizin veya tanıdığınızın): neden, ne kadar, personel, ziyaretçiler, nasıl hissettiniz. // Govorite 1–2 minute o boravku u bolnici (svom ili nekog poznatog): zašto, koliko dugo, osoblje, posjete, kako ste se osjećali.', model: 'Vor zwei Jahren war ich wegen einer Blinddarmentzündung im Krankenhaus. Ich bin nachts mit starken Bauchschmerzen in die Notaufnahme gefahren und wurde am nächsten Morgen operiert. Die Pflegerinnen waren sehr freundlich, obwohl sie sehr viel zu tun hatten. In meinem Zimmer lag noch ein anderer Kranker, ein älterer Herr, der viel erzählt hat. Jeden Nachmittag haben mich Verwandte und ein Bekannter aus dem Deutschkurs besucht. Nach vier Tagen wurde ich entlassen.' }),
      O('sentence_ordering', 'Bringen Sie die Geschichte in die richtige Reihenfolge.', 'Ich hatte plötzlich starke Bauchschmerzen. || Meine Frau hat den Notarzt gerufen. || Im Krankenhaus wurde ich sofort operiert. || Am nächsten Tag kamen die ersten Verwandten zu Besuch. || Nach vier Tagen wurde ich entlassen.'),
    ],
  },
  9: {
    i: 'Writing a letter to your health insurer. // Sağlık sigortanıza mektup yazmak. // Pisanje pisma zdravstvenom osiguranju.',
    g: ['de-g-adjectives-as-nouns', 'Official letters to insurers use nominalized forms: als Versicherter / Versicherte, für Familienangehörige, die Hinterbliebenen. // Sigortaya yazılan resmî mektuplarda isimleşmiş biçimler kullanılır: als Versicherter / Versicherte, für Familienangehörige. // Službena pisma osiguranju koriste poimeničene oblike: als Versicherter / Versicherte, für Familienangehörige.',
      [['Als Versicherte bitte ich Sie um eine Kostenübernahme.', 'As a policyholder I ask you to cover the costs. // Sigortalı olarak masrafların karşılanmasını rica ediyorum. // Kao osiguranica molim vas da preuzmete troškove.']]],
    v: [n('Kostenübernahme', 'f', 'die Kostenübernahmen', 'assumption of costs // masrafların karşılanması // preuzimanje troškova'), n('Versichertennummer', 'f', 'die Versichertennummern', 'insurance number // sigorta numarası // broj osiguranja')],
    r: 'krankenkasse zuzahlung versichertenkarte',
    x: [
      W('formal_email', 'Write a letter to your health insurer (90–110 words). Your 6-year-old daughter needs glasses / your husband needs physiotherapy. Ask whether the insurer covers the costs, give your insurance number, and ask what documents you need. // Sağlık sigortanıza bir mektup yazın (90–110 sözcük). 6 yaşındaki kızınızın gözlüğe / eşinizin fizyoterapiye ihtiyacı var. Sigortanın masrafları karşılayıp karşılamadığını sorun, sigorta numaranızı verin ve hangi belgelere ihtiyacınız olduğunu sorun. // Napišite pismo zdravstvenom osiguranju (90–110 riječi). Vaša kćerka od 6 godina treba naočale / vaš muž treba fizioterapiju. Pitajte pokriva li osiguranje troškove, navedite broj osiguranja i pitajte koji dokumenti su potrebni.', 90, 110, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Anfrage Kostenübernahme Brille – Versichertennummer A123456789\n\nSehr geehrte Damen und Herren,\n\nmeine Tochter Lejla (6 Jahre) ist als Familienangehörige bei Ihnen mitversichert. Bei der Vorsorgeuntersuchung hat die Augenärztin festgestellt, dass sie schlecht sieht und eine Brille braucht. Die Optikerin hat uns einen Kostenvoranschlag über 180 Euro gegeben.\n\nIch möchte Sie fragen, ob Sie die Kosten ganz oder teilweise übernehmen. Welche Unterlagen brauchen Sie dafür? Reicht das Rezept der Augenärztin, oder muss ich die Rechnung schicken?\n\nVielen Dank im Voraus für Ihre Antwort.\n\nMit freundlichen Grüßen\nAmela Kovač',
        ['subject with insurance number // sigorta numaralı konu // predmet s brojem osiguranja', 'describe the situation // durumu anlatın // opišite situaciju', 'clear question // açık soru // jasno pitanje', 'ask about documents // belgeleri sorun // pitajte za dokumente', 'formal closing // resmî kapanış // formalan završetak']),
      C('correct_sentence_selection', 'Which sentence fits a formal letter? // Hangi cümle resmî bir mektuba uyar? // Koja rečenica odgovara formalnom pismu?', ['Ich bitte Sie um eine kurze Rückmeldung.', 'Schreib mir schnell zurück!', 'Melde dich mal, ja?'], 0),
    ],
  },
  10: {
    i: 'Review: the healthcare system and adjectives as nouns. // Tekrar: sağlık sistemi ve isim olarak sıfatlar. // Ponavljanje: zdravstveni sistem i pridjevi kao imenice.',
    r: 'krankenkasse ueberweisung facharzt zuzahlung beitrag impfung vorsorgeuntersuchung angestellte arbeitslose erwachsene angehoerige entlassen',
    x: [
      Z('multiple_blanks', 'Alle ___ (versichert) bekommen eine Karte. Ein ___ (bekannt) von mir ist Arzt. Die ___ (angehörig) dürfen bis 19 Uhr bleiben.', [['Versicherten'], ['Bekannter'], ['Angehörigen']]),
      C('case_selection', 'Die Krankenkasse zahlt auch für ___.', ['Arbeitslose', 'Arbeitsloser', 'Arbeitslosen'], 0, { hint: 'Plural without article // artikelsiz çoğul // množina bez člana' }),
      M('definition_matching', [['die Überweisung', 'ein Papier vom Hausarzt für den Facharzt'], ['die Zuzahlung', 'ein kleiner Betrag, den man selbst bezahlt'], ['die Impfung', 'schützt vor einer Krankheit'], ['nüchtern', 'ohne Essen und Trinken']]),
      I('vocabulary_recall', 'Wie heißt das Wort? Man ist im Krankenhaus fertig und darf nach Hause gehen: Man wird …', ['entlassen']),
      P('answer_spoken_question', { q: 'Was gefällt Ihnen am Gesundheitssystem hier, und was finden Sie schwierig?', model: 'Mir gefällt, dass fast alle Behandlungen bezahlt werden. Schwierig finde ich die langen Wartezeiten bei Fachärzten.' }),
    ],
  },
};
