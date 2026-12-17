const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Reading flat ads: abbreviations and key terms. // Daire ilanlarını okumak: kısaltmalar ve temel terimler. // Čitanje oglasa za stanove: skraćenice i ključni pojmovi.',
    v: [
      n('Kaltmiete', 'f', 'die Kaltmieten', 'basic rent (without heating/utilities) // ısınma ve aidat hariç kira // osnovna kirija (bez režija)'),
      n('Warmmiete', 'f', 'die Warmmieten', 'rent including heating and utilities // her şey dahil kira // kirija s režijama'),
      n('Kaution', 'f', 'die Kautionen', 'deposit // depozito // depozit|kaucija', { n: 'Max. 3 Kaltmieten in Germany. // Almanya\'da en fazla 3 kira. // U Njemačkoj najviše 3 osnovne kirije.' }),
      n('Makler', 'm', 'die Makler', 'estate agent|realtor // emlakçı // agent za nekretnine'),
      n('Provision', 'f', 'die Provisionen', 'commission (agent fee) // komisyon // provizija'),
      n('Altbau', 'm', 'die Altbauten', 'old building (pre-1949) // eski bina // stara gradnja'),
      n('Neubau', 'm', 'die Neubauten', 'new building // yeni bina // novogradnja'),
      n('Einbauküche', 'f', 'die Einbauküchen', 'fitted kitchen // ankastre mutfak // ugrađena kuhinja', { n: 'Abbreviation EBK. Many German flats are rented without a kitchen! // Kısaltma EBK. Almanya\'da birçok daire mutfaksız kiralanır! // Skraćenica EBK. Mnogi stanovi u Njemačkoj iznajmljuju se bez kuhinje!' }),
      w('möbliert', 'adjective', 'furnished // eşyalı // namješten'),
      w('provisionsfrei', 'adjective', 'commission-free // komisyonsuz // bez provizije'),
      w('zentral gelegen', 'phrase', 'centrally located // merkezi konumda // u centru|centralno smješten'),
      w('ab sofort', 'phrase', 'available immediately // hemen // odmah (slobodan)'),
    ],
    r: 'miete nebenkosten quadratmeter zimmer balkon stock erdgeschoss aufzug vermieter anzeige',
    s: [
      s('Die Kaltmiete beträgt 650 Euro, dazu kommen 180 Euro Nebenkosten.', 'The basic rent is 650 euros, plus 180 euros for utilities. // Kira 650 euro, buna 180 euro aidat ekleniyor. // Osnovna kirija je 650 eura, plus 180 eura režija.', 'Kaltmiete'),
      s('Die Wohnung ist provisionsfrei und ab sofort frei.', 'The flat is commission-free and available immediately. // Daire komisyonsuz ve hemen boş. // Stan je bez provizije i slobodan odmah.', 'provisionsfrei'),
      s('Ich suche eine helle Zweizimmerwohnung im Altbau.', 'I\'m looking for a bright two-room flat in an old building. // Eski bir binada aydınlık iki odalı bir daire arıyorum. // Tražim svijetao dvosoban stan u staroj gradnji.', 'Altbau'),
      s('Die Kaution beträgt drei Monatsmieten.', 'The deposit is three months\' rent. // Depozito üç aylık kira tutarında. // Depozit iznosi tri mjesečne kirije.', 'Kaution'),
    ],
    x: [
      M('word_matching', [['2-Zi.-Whg.', 'Zweizimmerwohnung'], ['EBK', 'Einbauküche'], ['NK', 'Nebenkosten'], ['EG', 'Erdgeschoss'], ['qm / m²', 'Quadratmeter'], ['KM', 'Kaltmiete']]),
      C('vocabulary_in_context', 'Kaltmiete 700 €, Nebenkosten 150 €. Wie hoch ist die Warmmiete?', ['850 €', '700 €', '550 €'], 0),
      C('short_reading', 'Welche Wohnung passt zu einer Studentin ohne Möbel und mit wenig Geld?', ['1-Zi.-Whg., 28 m², möbl., WM 480 €, provisionsfrei', '4-Zi.-Whg., 110 m², Neubau, KM 1.600 €', '3-Zi.-Whg., Altbau, KM 950 € + NK, Provision 2 KM'], 0, { passage: 'Wohnungsanzeigen' }),
      K('word_categorization', [['Kosten', ['die Kaution', 'die Provision', 'die Nebenkosten']], ['Ausstattung', ['die Einbauküche', 'der Balkon', 'der Aufzug']]]),
    ],
  },
  2: {
    i: 'Relative clauses (nominative): eine Wohnung, die hell ist. // İlgi cümleleri (Nominativ): eine Wohnung, die hell ist. // Relativne rečenice (nominativ): eine Wohnung, die hell ist.',
    g: ['de-g-relative-clauses', 'A relative clause describes a noun. The relative pronoun agrees in gender and number with the noun (der/die/das, plural die). If it is the subject of its clause, it is in the nominative. The conjugated verb goes to the end; commas around the clause. Ich suche eine Wohnung, die einen Balkon hat. Der Vermieter, der sehr nett ist, wohnt im Erdgeschoss. // İlgi cümlesi bir ismi niteler. İlgi zamiri cinsiyet ve sayıda isme uyar (der/die/das, çoğul die). Yan cümlede özne ise Nominativ\'dedir. Çekimli fiil sona gider; cümle virgülle ayrılır. Ich suche eine Wohnung, die einen Balkon hat. — Balkonu olan bir daire arıyorum. // Relativna rečenica opisuje imenicu. Relativna zamjenica se slaže u rodu i broju s imenicom (der/die/das, množina die). Ako je subjekat svoje rečenice, stoji u nominativu. Konjugirani glagol ide na kraj; zarezi oko rečenice. Ich suche eine Wohnung, die einen Balkon hat. — Tražim stan koji ima balkon.',
      [['Das ist ein Haus, das direkt am Park liegt.', 'That\'s a house that is right by the park. // Bu, parkın hemen yanında olan bir ev. // To je kuća koja se nalazi odmah uz park.']]],
    r: 'hell ruhig balkon vermieter',
    s: [
      s('Wir suchen eine Wohnung, die nicht zu teuer ist.', 'We\'re looking for a flat that isn\'t too expensive. // Çok pahalı olmayan bir daire arıyoruz. // Tražimo stan koji nije preskup.', 'die nicht zu teuer ist'),
      s('Der Makler, der uns die Wohnung gezeigt hat, war sehr freundlich.', 'The estate agent who showed us the flat was very friendly. // Bize daireyi gösteren emlakçı çok nazikti. // Agent koji nam je pokazao stan bio je vrlo ljubazan.', 'der uns die Wohnung gezeigt hat'),
      s('Das Zimmer, das zum Hof liegt, ist sehr ruhig.', 'The room that faces the courtyard is very quiet. // Avluya bakan oda çok sessiz. // Soba koja gleda na dvorište je vrlo mirna.', 'das zum Hof liegt'),
      s('Nachbarn, die laut Musik hören, nerven mich.', 'Neighbours who play loud music annoy me. // Yüksek sesle müzik dinleyen komşular beni sinir ediyor. // Komšije koje glasno slušaju muziku me nerviraju.', 'die laut Musik hören'),
    ],
    x: [
      Z('fill_blank', 'Ich möchte einen Balkon, ___ nach Süden geht, und eine Küche, ___ groß genug ist.', [['der', ['der', 'die', 'das']], ['die', ['der', 'die', 'das']]]),
      I('sentence_transformation', 'Verbinden Sie: Das ist die Wohnung. Sie kostet 800 Euro warm.', ['Das ist die Wohnung, die 800 Euro warm kostet.']),
      I('sentence_transformation', 'Verbinden Sie: Ich kenne einen Makler. Er arbeitet ohne Provision.', ['Ich kenne einen Makler, der ohne Provision arbeitet.']),
      O('word_ordering', 'We\'re looking for a flat that has two bedrooms. // İki yatak odası olan bir daire arıyoruz. // Tražimo stan koji ima dvije spavaće sobe.', 'Wir || suchen || eine || Wohnung || , || die || zwei || Schlafzimmer || hat'),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das Haus, das am Fluss steht, gehört meiner Tante.', 'Das Haus, der am Fluss steht, gehört meiner Tante.', 'Das Haus, das steht am Fluss, gehört meiner Tante.'], 0),
    ],
  },
  3: {
    i: 'Relative pronouns in the accusative and dative: den, dem, denen … // Akkusativ ve Dativ\'de ilgi zamirleri. // Relativne zamjenice u akuzativu i dativu.',
    g: ['de-g-relative-clauses', 'The case of the relative pronoun depends on its role in the relative clause. Accusative: den (m), die, das, die (pl): die Wohnung, die ich gesehen habe. Dative: dem (m/n), der (f), denen (pl): der Vermieter, dem ich geschrieben habe; die Nachbarn, denen ich helfe. Ask: Ich habe ihn/sie/es gesehen? → Accusative. Ich habe ihm/ihr geschrieben? → Dative. // İlgi zamirinin hâli, yan cümledeki görevine bağlıdır. Akkusativ: den (m), die, das, die (çoğul): die Wohnung, die ich gesehen habe — gördüğüm daire. Dativ: dem (m/n), der (f), denen (çoğul): der Vermieter, dem ich geschrieben habe — yazdığım ev sahibi. // Padež relativne zamjenice zavisi od njene uloge u relativnoj rečenici. Akuzativ: den (m), die, das, die (mn): die Wohnung, die ich gesehen habe — stan koji sam vidio. Dativ: dem (m/s), der (ž), denen (mn): der Vermieter, dem ich geschrieben habe — stanodavac kojem sam pisao.',
      [['Die Nachbarn, denen ich meinen Schlüssel gebe, wohnen im dritten Stock.', 'The neighbours I give my key to live on the third floor. // Anahtarımı verdiğim komşular üçüncü katta oturuyor. // Komšije kojima dajem ključ stanuju na trećem spratu.']]],
    r: 'vermieter makler kaution nachbar',
    s: [
      s('Die Wohnung, die wir gestern besichtigt haben, war zu dunkel.', 'The flat we viewed yesterday was too dark. // Dün gezdiğimiz daire çok karanlıktı. // Stan koji smo jučer pogledali bio je pretaman.', 'die wir gestern besichtigt haben'),
      s('Der Vermieter, dem ich die Unterlagen geschickt habe, hat noch nicht geantwortet.', 'The landlord I sent the documents to hasn\'t replied yet. // Belgeleri gönderdiğim ev sahibi henüz cevap vermedi. // Stanodavac kojem sam poslao dokumente još nije odgovorio.', 'dem ich die Unterlagen geschickt habe'),
      s('Das ist der Makler, den alle empfehlen.', 'That\'s the agent everyone recommends. // Bu, herkesin önerdiği emlakçı. // To je agent kojeg svi preporučuju.', 'den alle empfehlen'),
      s('Die Mieter, denen der Lärm zu viel war, haben sich beschwert.', 'The tenants who found the noise too much complained. // Gürültüye dayanamayan kiracılar şikâyet etti. // Stanari kojima je buka bila previše žalili su se.', 'denen der Lärm zu viel war'),
    ],
    x: [
      Z('multiple_blanks', 'Die Wohnung, ___ ich gefunden habe, ist super. Die Vermieterin, ___ ich gestern angerufen habe, ist sehr nett. Und die Nachbarn, mit ___ ich gesprochen habe, auch.', [['die', ['die', 'der', 'den']], ['die', ['die', 'der', 'denen']], ['denen', ['denen', 'den', 'die']]]),
      C('case_selection', 'Der Hausmeister, ___ ich den Schaden gemeldet habe, kommt morgen.', ['dem', 'den', 'der'], 0),
      I('sentence_transformation', 'Verbinden Sie: Das ist die Nachbarin. Ich habe ihr Blumen gebracht.', ['Das ist die Nachbarin, der ich Blumen gebracht habe.']),
      I('sentence_transformation', 'Verbinden Sie: Wo ist der Schlüssel? Du hast ihn gestern gefunden.', ['Wo ist der Schlüssel, den du gestern gefunden hast?']),
    ],
  },
  4: {
    i: 'An article about flat hunting in big cities. // Büyük şehirlerde ev arama hakkında bir makale. // Članak o traženju stana u velikim gradovima.',
    v: [n('Wohnungsmarkt', 'm', 'die Wohnungsmärkte', 'housing market // konut piyasası // tržište stanova'), n('Bewerber', 'm', 'die Bewerber', 'applicant // başvuran // kandidat|podnosilac prijave'), w('bezahlbar', 'adjective', 'affordable // uygun fiyatlı // pristupačan')],
    r: 'miete kaltmiete makler kaution',
    rd: rd('Wohnungssuche in der Großstadt', 'article', `
Wer in München, Berlin, Hamburg oder Frankfurt eine Wohnung sucht, braucht vor allem eins: Geduld. Auf eine gute Anzeige, die online erscheint, melden sich oft mehr als hundert Interessenten – manchmal schon in der ersten Stunde.

„Zur Besichtigung kamen fünfzig Leute, die alle mit einer Mappe voller Dokumente vor der Tür standen", erzählt Amra Hodžić, die als Krankenpflegerin in München arbeitet. „Ich habe sechs Monate gesucht, bis ich endlich eine Zusage bekommen habe."

Der Grund ist einfach: In den Großstädten gibt es zu wenige Wohnungen, die bezahlbar sind. Die Mieten sind in den letzten zehn Jahren stark gestiegen; in München zahlt man inzwischen oft über 20 Euro pro Quadratmeter. Viele Menschen, die in der Stadt arbeiten, ziehen deshalb ins Umland und pendeln.

Experten geben Tipps, die die Chancen verbessern: Man sollte alle Unterlagen schon vorher vorbereiten – Gehaltsnachweise, eine Schufa-Auskunft und eine Mieterselbstauskunft. Außerdem lohnt es sich, schnell und persönlich zu antworten. Eine kurze Nachricht, in der man sich freundlich vorstellt, ist besser als ein Standardtext. Und: Auch Freunde und Kollegen fragen! Viele Wohnungen werden nie öffentlich angeboten, sondern direkt an Bekannte weitergegeben.

Was kann die Politik tun? Die Städte bauen mehr Sozialwohnungen, und in vielen Regionen gilt die „Mietpreisbremse", die zu starke Mieterhöhungen verhindern soll. Doch bis sich der Markt entspannt, werden noch Jahre vergehen.`,
      [['der Interessent', 'interested party // ilgilenen kişi // zainteresirana osoba'], ['die Zusage', 'acceptance, yes // olumlu cevap // pozitivan odgovor'], ['pendeln', 'to commute // işe gidip gelmek // putovati na posao'], ['der Gehaltsnachweis', 'proof of income // maaş belgesi // potvrda o plati'], ['die Mietpreisbremse', 'rent cap // kira artış freni // ograničenje kirija']],
      [
        q('main_idea', 'Was ist das Hauptthema?', ['Die Wohnungssuche in Großstädten ist sehr schwierig.', 'Amra hat eine Wohnung gekauft.', 'Die Mieten sinken.'], 0),
        q('specific_information', 'Wie lange hat Amra gesucht?', ['sechs Monate', 'eine Stunde', 'zehn Jahre'], 0),
        TF('Viele Menschen ziehen wegen der hohen Mieten ins Umland.', true),
        q('mc_comprehension', 'Welcher Tipp steht NICHT im Text?', ['einen Makler mit hoher Provision nehmen', 'Unterlagen vorher vorbereiten', 'Freunde und Kollegen fragen'], 0),
        q('contextual_vocabulary', '„bis sich der Markt entspannt" bedeutet:', ['bis die Situation leichter wird', 'bis der Markt schließt', 'bis alle Wohnungen verkauft sind'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'Viele Bewerber für wenige Anzeigen'], ['Absatz 2', 'Eine persönliche Erfahrung'], ['Absatz 3', 'Gründe für die Wohnungsnot'], ['Absatz 4', 'Tipps für die Suche'], ['Absatz 5', 'Was die Politik macht']]),
      C('long_reading', 'Warum ist eine persönliche Nachricht besser als ein Standardtext?', ['Weil der Vermieter einen guten ersten Eindruck bekommt.', 'Weil sie kürzer ist.', 'Weil man dann keine Unterlagen braucht.'], 0),
    ],
  },
  5: {
    i: 'At the flat viewing: asking the right questions. // Daire gezisinde doğru soruları sormak. // Na razgledanju stana: postavljanje pravih pitanja.',
    v: [n('Besichtigung', 'f', 'die Besichtigungen', 'viewing // gezme (daire) // razgledanje'), n('Zusage', 'f', 'die Zusagen', 'acceptance|confirmation // olumlu cevap // potvrda|pozitivan odgovor'), n('Absage', 'f', 'die Absagen', 'rejection|cancellation // ret // odbijanje|otkazivanje')],
    r: 'besichtigen kaltmiete nebenkosten kaution einbaukueche hell ruhig',
    d: dl('Die Wohnungsbesichtigung // Daire gezisi // Razgledanje stana', 'Emre views a flat in Cologne-Nippes with the landlady, Frau Krüger. // Emre, Köln-Nippes\'te ev sahibi Krüger Hanım ile bir daireyi geziyor. // Emre razgleda stan u Köln-Nippesu sa stanodavkom, gospođom Krüger.', [
      ['Frau Krüger', 'Guten Tag, Sie sind Herr Kaya? Kommen Sie rein. Das hier ist das Wohnzimmer, das nach Süden geht.', 'Hello, are you Mr Kaya? Come in. This is the living room, which faces south. // Merhaba, Bay Kaya siz misiniz? Buyurun. Burası güneye bakan oturma odası. // Dobar dan, vi ste gospodin Kaya? Uđite. Ovo je dnevna soba, koja gleda na jug.'],
      ['Emre', 'Schön hell! Darf ich fragen, wie hoch die Nebenkosten sind?', 'Nice and bright! May I ask how high the utility costs are? // Çok aydınlık! Aidatın ne kadar olduğunu sorabilir miyim? // Lijepo svijetlo! Smijem li pitati koliko su režije?'],
      ['Frau Krüger', '170 Euro im Monat, Heizung inklusive. Strom zahlen Sie extra.', '170 euros a month, heating included. You pay electricity separately. // Ayda 170 euro, ısınma dahil. Elektriği ayrıca ödüyorsunuz. // 170 eura mjesečno, grijanje uključeno. Struju plaćate posebno.'],
      ['Emre', 'Und die Küche, die ich auf den Fotos gesehen habe – bleibt die in der Wohnung?', 'And the kitchen I saw in the photos – does it stay in the flat? // Fotoğraflarda gördüğüm mutfak – dairede kalıyor mu? // A kuhinja koju sam vidio na fotografijama – ostaje li u stanu?'],
      ['Frau Krüger', 'Ja, die Einbauküche gehört zur Wohnung. Der Vormieter, dem sie gehörte, hat sie mir verkauft.', 'Yes, the fitted kitchen belongs to the flat. The previous tenant, who owned it, sold it to me. // Evet, ankastre mutfak daireye ait. Sahibi olan önceki kiracı onu bana sattı. // Da, ugrađena kuhinja pripada stanu. Prethodni stanar, čija je bila, prodao mi ju je.'],
      ['Emre', 'Gut. Gibt es einen Keller oder einen Platz für Fahrräder?', 'Good. Is there a cellar or a place for bicycles? // İyi. Bodrum ya da bisiklet için bir yer var mı? // Dobro. Ima li podrum ili mjesto za bicikle?'],
      ['Frau Krüger', 'Einen kleinen Kellerraum, ja. Die Fahrräder stehen im Hof. Wann könnten Sie denn einziehen?', 'A small cellar room, yes. The bikes are kept in the courtyard. When could you move in? // Küçük bir bodrum odası var, evet. Bisikletler avluda duruyor. Ne zaman taşınabilirsiniz? // Mala podrumska prostorija, da. Bicikli stoje u dvorištu. Kad biste se mogli useliti?'],
      ['Emre', 'Ab dem ersten März. Ich habe alle Unterlagen dabei: Gehaltsnachweise, Schufa und die Selbstauskunft.', 'From the first of March. I have all the documents with me: proof of income, Schufa and the tenant self-disclosure. // Bir Mart\'tan itibaren. Bütün belgeler yanımda: maaş belgeleri, Schufa ve kiracı beyanı. // Od prvog marta. Imam sve dokumente sa sobom: potvrde o plati, Schufu i samoprocjenu.'],
      ['Frau Krüger', 'Sehr gut vorbereitet! Ich melde mich bis Freitag bei Ihnen.', 'Very well prepared! I\'ll get back to you by Friday. // Çok iyi hazırlanmışsınız! Cumaya kadar size haber veririm. // Vrlo dobro pripremljeno! Javit ću vam se do petka.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist in den Nebenkosten enthalten?', ['die Heizung', 'der Strom', 'der Keller'], 0),
      C('dialogue_comprehension', 'Wo stehen die Fahrräder?', ['im Hof', 'im Keller', 'im Flur'], 0),
      C('speaker_intention', 'Was meint Frau Krüger mit „Sehr gut vorbereitet!"?', ['Sie hat einen positiven Eindruck von Emre.', 'Sie findet Emre zu ungeduldig.', 'Sie möchte die Unterlagen nicht.'], 0),
      R('guided_conversation', 'You are at a viewing. Ask the landlord questions. // Bir daire gezisindesiniz. Ev sahibine sorular sorun. // Na razgledanju ste. Postavite pitanja stanodavcu.', [
        ['Herr Brandt', 'So, das ist die Wohnung. Haben Sie Fragen?', 'So, this is the flat. Do you have any questions? // İşte daire bu. Sorularınız var mı? // Evo, ovo je stan. Imate li pitanja?'],
        LT(['Wie hoch ist die Kaution?', 'Wie hoch ist die Kaution ist?', 'Wo ist die Kaution hoch?'], 0),
        ['Herr Brandt', 'Zwei Kaltmieten, also 1.300 Euro.', 'Two months\' basic rent, so 1,300 euros. // İki kira, yani 1.300 euro. // Dvije osnovne kirije, dakle 1.300 eura.'],
        LT(['Ist die Wohnung, die oben liegt, auch noch frei?', 'Ist die Wohnung, die liegt oben, auch noch frei?', 'Ist die Wohnung, der oben liegt, auch noch frei?'], 0),
        ['Herr Brandt', 'Nein, die ist leider schon vermietet.', 'No, unfortunately that one\'s already let. // Hayır, maalesef o çoktan kiralandı. // Ne, taj je nažalost već iznajmljen.'],
        LT(['Schade. Bis wann muss ich mich entscheiden?', 'Schade. Wann muss ich entscheiden mich?', 'Schade. Bis wann entscheide ich?'], 0),
      ]),
    ],
  },
  6: {
    i: 'A phone call to a landlord: understanding information about a flat. // Ev sahibine telefon: daire hakkındaki bilgileri anlamak. // Telefonski poziv stanodavcu: razumjeti informacije o stanu.',
    r: 'besichtigung kaltmiete kaution warmmiete ab-sofort',
    x: [
      C('extended_listening', 'Wann ist die Besichtigung?', ['am Donnerstag um 18 Uhr', 'am Dienstag um 8 Uhr', 'am Samstag um 16 Uhr'], 0, { audio: 'Hausverwaltung Schneider, guten Tag. Sie rufen wegen der Dreizimmerwohnung in der Lindenstraße an? Die Wohnung ist 72 Quadratmeter groß und liegt im zweiten Stock, leider ohne Aufzug. Die Kaltmiete beträgt 890 Euro, die Nebenkosten etwa 210 Euro. Die Kaution sind drei Kaltmieten. Haustiere sind leider nicht erlaubt. Die Besichtigung ist am Donnerstag um 18 Uhr. Bitte bringen Sie eine Mieterselbstauskunft mit.' }),
      C('extended_listening', 'Was ist NICHT erlaubt?', ['Haustiere', 'Fahrräder', 'Besuch'], 0, { audio: 'Haustiere sind leider nicht erlaubt.' }),
      Z('listen_complete', 'Die Wohnung ist ___ Quadratmeter groß und liegt im ___ Stock.', ['72', 'zweiten/2.'], null, { audio: 'Die Wohnung ist 72 Quadratmeter groß und liegt im zweiten Stock, leider ohne Aufzug.' }),
      I('listen_type', 'Wie hoch ist die Kaltmiete? (Zahl)', ['890', '890 Euro', '890 €'], { audio: 'Die Kaltmiete beträgt 890 Euro, die Nebenkosten etwa 210 Euro.' }),
      I('dictation', 'Schreiben Sie den Satz.', ['Bitte bringen Sie eine Mieterselbstauskunft mit.'], { audio: 'Bitte bringen Sie eine Mieterselbstauskunft mit.' }),
    ],
  },
  7: {
    i: 'Documents for renting: Schufa, Mieterselbstauskunft, Kaution. // Kiralama belgeleri: Schufa, kiracı beyanı, depozito. // Dokumenti za iznajmljivanje: Schufa, samoprocjena stanara, depozit.',
    v: [
      n('Schufa-Auskunft', 'f', 'die Schufa-Auskünfte', 'credit report (Schufa) // Schufa kredi raporu // izvještaj o kreditnoj sposobnosti (Schufa)', { n: 'Schufa = German credit bureau. You can get one free report per year. // Schufa = Alman kredi kuruluşu. Yılda bir rapor ücretsizdir. // Schufa = njemački kreditni biro. Jedan izvještaj godišnje je besplatan.' }),
      n('Mieterselbstauskunft', 'f', 'die Mieterselbstauskünfte', 'tenant self-disclosure form // kiracı beyan formu // obrazac samoprocjene stanara'),
      n('Gehaltsnachweis', 'm', 'die Gehaltsnachweise', 'proof of income|payslip // maaş belgesi // potvrda o plati'),
      n('Mietschuldenfreiheitsbescheinigung', 'f', 'die Mietschuldenfreiheitsbescheinigungen', 'certificate of no rent arrears // kira borcu olmadığına dair belge // potvrda da nema dugova za kiriju'),
      n('Mietvertrag', 'm', 'die Mietverträge', 'tenancy agreement|lease // kira sözleşmesi // ugovor o najmu'),
      vb('unterschreiben', 'unterschreibt|unterschrieb|hat unterschrieben', 'to sign // imzalamak // potpisati'),
      n('Unterlagen', 'f', '(nur Plural)', 'documents|papers // belgeler // dokumenti|papiri', { id: 'unterlagen' }),
      n('Bürgschaft', 'f', 'die Bürgschaften', 'guarantee (by a guarantor) // kefalet // jamstvo|garancija'),
    ],
    r: 'kaution vermieter gehalt',
    s: [
      s('Für die Bewerbung brauche ich eine aktuelle Schufa-Auskunft.', 'For the application I need a current credit report. // Başvuru için güncel bir Schufa raporuna ihtiyacım var. // Za prijavu mi treba aktuelni Schufa izvještaj.', 'Schufa-Auskunft'),
      s('Bitte schicken Sie uns Ihre Gehaltsnachweise der letzten drei Monate.', 'Please send us your payslips for the last three months. // Lütfen son üç ayın maaş belgelerini bize gönderin. // Molimo pošaljite nam potvrde o plati za posljednja tri mjeseca.', 'Gehaltsnachweise'),
      s('Lesen Sie den Mietvertrag genau, bevor Sie unterschreiben.', 'Read the tenancy agreement carefully before you sign. // İmzalamadan önce kira sözleşmesini dikkatle okuyun. // Pažljivo pročitajte ugovor o najmu prije nego što potpišete.', 'unterschreiben'),
      s('Weil sie Studentin ist, übernehmen ihre Eltern die Bürgschaft.', 'Because she is a student, her parents act as guarantors. // Öğrenci olduğu için ailesi kefil oluyor. // Pošto je studentica, roditelji preuzimaju jamstvo.', 'Bürgschaft'),
    ],
    x: [
      M('definition_matching', [['Schufa-Auskunft', 'zeigt, ob man Schulden hat'], ['Gehaltsnachweis', 'zeigt, wie viel man verdient'], ['Mieterselbstauskunft', 'Formular mit Informationen über den Mieter'], ['Bürgschaft', 'eine andere Person zahlt, wenn man nicht zahlen kann']]),
      C('vocabulary_in_context', 'Bevor Sie einziehen, müssen Sie den ___ unterschreiben.', ['Mietvertrag', 'Gehaltsnachweis', 'Makler'], 0),
      I('vocabulary_recall', 'German for "to sign": // "imzalamak" Almancada: // "potpisati" na njemačkom:', ['unterschreiben']),
      C('scenario_decision', 'Sie verdienen noch kein Geld (Studium). Der Vermieter möchte Sicherheit. Was bieten Sie an?', ['eine Bürgschaft von den Eltern', 'eine Absage', 'eine Einbauküche'], 0),
    ],
  },
  8: {
    i: 'Applying for a flat: an email introducing yourself to a landlord. // Daire başvurusu: ev sahibine kendinizi tanıtan bir e-posta. // Prijava za stan: e-mail u kojem se predstavljate stanodavcu.',
    r: 'unterlagen besichtigung mieterselbstauskunft schufa-auskunft gehaltsnachweis',
    x: [
      W('formal_email', 'Write an email (100–130 words) replying to an ad for a 2-room flat. Introduce yourself (job, situation), say why you are interested, mention your documents and ask for a viewing. Use at least two relative clauses. // 2 odalı bir daire ilanına cevap olarak bir e-posta yazın (100–130 sözcük). Kendinizi tanıtın, neden ilgilendiğinizi söyleyin, belgelerinizden bahsedin ve gezi randevusu isteyin. En az iki ilgi cümlesi kullanın. // Napišite e-mail (100–130 riječi) kao odgovor na oglas za dvosoban stan. Predstavite se, recite zašto ste zainteresovani, spomenite dokumente i tražite termin za razgledanje. Koristite najmanje dvije relativne rečenice.', 100, 130, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Ihre Anzeige – 2-Zimmer-Wohnung in der Goethestraße\n\nSehr geehrte Frau Krüger,\n\nmit großem Interesse habe ich Ihre Anzeige gelesen. Mein Name ist Amra Hodžić, ich bin 31 Jahre alt und arbeite seit drei Jahren als Krankenpflegerin im Klinikum München-Schwabing. Ich suche eine ruhige Wohnung, die in der Nähe meiner Arbeit liegt. Ihre Wohnung, die einen Balkon und eine Einbauküche hat, passt deshalb perfekt zu mir.\n\nIch bin Nichtraucherin, habe keine Haustiere und lebe allein. Alle Unterlagen, die Sie brauchen – Gehaltsnachweise, Schufa-Auskunft und Mieterselbstauskunft –, kann ich Ihnen sofort schicken.\n\nÜber einen Besichtigungstermin würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nAmra Hodžić',
        ['subject line, formal greeting and closing // konu satırı, resmî selamlama ve kapanış // naslov, formalni pozdrav i završetak', 'short self-introduction // kısa tanıtım // kratko predstavljanje', 'two relative clauses // iki ilgi cümlesi // dvije relativne rečenice', 'request for a viewing // gezi randevusu isteği // molba za razgledanje']),
      O('sentence_ordering', 'Bringen Sie die Teile der E-Mail in die richtige Reihenfolge.', 'Sehr geehrter Herr Brandt, || mit großem Interesse habe ich Ihre Anzeige gelesen. || Ich bin 28 Jahre alt und arbeite als Ingenieur. || Gern schicke ich Ihnen meine Unterlagen. || Über einen Besichtigungstermin würde ich mich freuen. || Mit freundlichen Grüßen'),
      C('correct_sentence_selection', 'Which closing is appropriate for this email? // Bu e-posta için hangi kapanış uygun? // Koji završetak odgovara ovom e-mailu?', ['Mit freundlichen Grüßen', 'Liebe Grüße und Küsse', 'Tschüss!'], 0),
    ],
  },
  9: {
    i: 'Describe your dream flat using relative clauses. // İlgi cümleleriyle hayalinizdeki daireyi anlatın. // Opišite stan iz snova koristeći relativne rečenice.',
    v: [n('Traumwohnung', 'f', 'die Traumwohnungen', 'dream flat // hayalimdeki daire // stan iz snova'), n('Dachterrasse', 'f', 'die Dachterrassen', 'roof terrace // çatı terası // krovna terasa'), w('gemütlich', 'adjective', 'cosy // rahat|sıcak // ugodan|udoban')],
    r: 'altbau neubau hell ruhig balkon zentral-gelegen',
    x: [
      P('presentation', { q: 'Beschreiben Sie Ihre Traumwohnung (1–2 Minuten). Wo liegt sie? Wie viele Zimmer hat sie? Was ist besonders? Benutzen Sie mindestens drei Relativsätze.', model: 'Meine Traumwohnung ist eine Altbauwohnung, die mitten in der Stadt liegt. Sie hat drei Zimmer, die alle hohe Decken haben. Das Wohnzimmer, das sehr hell ist, hat einen großen Balkon. Die Küche ist der Raum, in dem ich am meisten Zeit verbringe – deshalb muss sie groß sein. Und auf dem Dach gibt es eine Terrasse, auf der ich im Sommer mit Freunden grillen kann.' }),
      P('answer_spoken_question', { q: 'Was ist für Sie wichtiger: eine zentrale Lage oder eine große Wohnung?', model: 'Für mich ist eine zentrale Lage wichtiger, weil ich nicht gern lange pendle. Lieber wohne ich in einer kleinen Wohnung, die nah an der Arbeit ist.' }),
      I('sentence_transformation', 'Relativsatz: Ich möchte eine Küche. In der Küche kann man zusammen essen.', ['Ich möchte eine Küche, in der man zusammen essen kann.']),
    ],
  },
  10: {
    i: 'Review: flat hunting and relative clauses. // Tekrar: ev arama ve ilgi cümleleri. // Ponavljanje: traženje stana i relativne rečenice.',
    r: 'kaltmiete warmmiete kaution makler provisionsfrei einbaukueche besichtigung zusage absage mietvertrag unterschreiben',
    x: [
      Z('multiple_blanks', 'Der Makler, ___ uns die Wohnung gezeigt hat, war nett. Die Wohnung, ___ wir gesehen haben, ist leider zu teuer. Die Leute, mit ___ wir gesprochen haben, suchen auch schon lange.', [['der', ['der', 'den', 'dem']], ['die', ['die', 'der', 'das']], ['denen', ['denen', 'den', 'die']]]),
      M('word_matching', [['die Kaution', 'deposit // depozito // depozit'], ['die Zusage', 'acceptance // olumlu cevap // potvrda'], ['der Mietvertrag', 'lease // kira sözleşmesi // ugovor o najmu'], ['provisionsfrei', 'no agent fee // komisyonsuz // bez provizije']]),
      C('case_selection', 'Das ist die Nachbarin, ___ ich meinen Schlüssel gegeben habe.', ['der', 'die', 'denen'], 0),
      I('sentence_transformation', 'Verbinden Sie: Der Vermieter hat angerufen. Ich habe ihm eine Mail geschrieben.', ['Der Vermieter, dem ich eine Mail geschrieben habe, hat angerufen.']),
      C('scenario_decision', 'Sie haben eine Besichtigung am Freitag, aber Sie haben keine Zeit. Was tun Sie?', ['Ich rufe an und bitte um einen anderen Termin.', 'Ich gehe einfach nicht hin.', 'Ich schicke eine Absage ohne Grund.'], 0),
    ],
  },
};
