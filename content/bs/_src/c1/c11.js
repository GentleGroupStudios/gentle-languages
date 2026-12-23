// C1 c11 Finansije – Finance: statistics language and nominal style. All figures are invented unless stated otherwise.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Financial vocabulary: inflation, interest rate, purchasing power, principal, recession. // Finanzwortschatz. // Finans kelimeleri.',
    r: 'kamata kredit rata budzet valuta konvertibilna-marka',
    v: [
      n('inflacija', 'f', null, 'inflation // die Inflation // enflasyon'),
      n('kamatna stopa', 'f', 'kamatne stope', 'interest rate // der Zinssatz // faiz oranı'),
      n('kupovna moć', 'f', null, 'purchasing power // die Kaufkraft // satın alma gücü'),
      n('glavnica', 'f', null, 'principal (of a loan) // der Kapitalbetrag|die Hauptsumme // anapara'),
      n('recesija', 'f', 'recesije', 'recession // die Rezession // durgunluk|resesyon'),
      n('štednja', 'f', null, 'saving(s)|austerity // das Sparen|die Ersparnisse // tasarruf'),
      n('dionica', 'f', 'dionice', 'share|stock // die Aktie // hisse senedi', { n: 'Also akcija (Serbian usage). // Auch akcija. // akcija da denir.' }),
      n('obveznica', 'f', 'obveznice', 'bond // die Anleihe // tahvil'),
      n('deficit', 'm', 'deficiti', 'deficit // das Defizit // açık'),
      n('bruto domaći proizvod', 'm', null, 'gross domestic product (GDP) // das Bruttoinlandsprodukt // gayrisafi yurt içi hasıla', { n: 'Abbreviation: BDP. // Abkürzung BDP. // Kısaltma: BDP.' }),
    ],
    s: [
      s('Kada inflacija raste brže od plata, kupovna moć građana opada.', 'When inflation rises faster than wages, citizens’ purchasing power falls. // Wenn die Inflation schneller steigt als die Löhne, sinkt die Kaufkraft. // Enflasyon maaşlardan hızlı artınca vatandaşların satın alma gücü düşer.', 'kupovna moć'),
      s('Rata kredita sastoji se od dijela glavnice i kamate.', 'A loan instalment consists of part of the principal and interest. // Eine Kreditrate besteht aus Tilgung und Zinsen. // Kredi taksiti anaparanın bir kısmı ve faizden oluşur.', 'glavnice'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['inflacija', 'opći rast cijena kroz vrijeme'], ['glavnica', 'iznos koji je pozajmljen, bez kamate'], ['recesija', 'period pada ekonomske aktivnosti'], ['obveznica', 'dužnički papir koji izdaje država ili firma']], { i: I3.def }),
      K('word_categorization', [['investments // Anlagen // yatırımlar', ['dionica', 'obveznica', 'štednja']], ['macroeconomics // Makroökonomie // makroekonomi', ['inflacija', 'recesija', 'bruto domaći proizvod', 'deficit']]]),
      C('vocabulary_in_context', 'Centralna banka može podići ___ da bi smanjila inflaciju.', ['kamatnu stopu', 'glavnicu', 'dionicu'], 0, { x: 'General principle; in BiH the currency board limits this tool. // Allgemeines Prinzip; in BiH begrenzt das Currency Board dieses Mittel. // Genel ilke; BiH’de para kurulu bu aracı sınırlar.' }),
      C('antonym_selection', 'deficit ↔ ?', ['suficit', 'kamata', 'štednja'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an explainer: why do prices rise, and what is special about the convertible mark? // Lies einen Erklärtext über Inflation und die Konvertible Mark. // Okuyun: fiyatlar neden artar, konvertibl markın özelliği ne?',
    r: 'fiksni-kurs',
    v: [
      n('valutni odbor', 'm', null, 'currency board // das Currency Board|der Währungsrat // para kurulu'),
      v('uvozna inflacija', 'phrase', 'imported inflation // die importierte Inflation // ithal enflasyon'),
    ],
    rd: rd2('Zašto sve poskupljuje?', 'article',
      'Kada u prodavnici primijetimo da isti proizvod košta više nego prije godinu dana, govorimo o inflaciji – općem rastu cijena kroz vrijeme. Inflacija sama po sebi nije nužno loša: umjeren i stabilan rast cijena smatra se normalnim dijelom zdrave ekonomije. Problem nastaje kada cijene rastu brže od plata i penzija, jer tada građanima pada kupovna moć.\n\nUzroci inflacije su različiti. Ponekad raste potražnja, a ponuda ne može pratiti. Ponekad poskupe energija i sirovine, pa proizvođači više troškove prenesu na kupce. Za male, otvorene ekonomije koje mnogo uvoze, važna je i tzv. uvozna inflacija: kada poskupi roba u zemljama iz kojih se uvozi, poskupi i kod kuće.\n\nBosna i Hercegovina ima posebno uređen monetarni sistem. Konvertibilna marka (KM) uvedena je 1998. godine i vezana je za euro po fiksnom kursu, a Centralna banka BiH radi po principu valutnog odbora. To znači da ne može slobodno štampati novac niti samostalno voditi kamatnu politiku kao mnoge druge centralne banke. Takav sistem donosi stabilnost i povjerenje u valutu, ali i manje alata za borbu protiv inflacije.\n\nZato se o poskupljenjima kod nas najčešće raspravlja kroz pitanja plata, socijalnih davanja i konkurencije na tržištu, a manje kroz kamatne stope.',
      [['potražnja', 'demand // die Nachfrage // talep'], ['ponuda', 'supply // das Angebot // arz'], ['sirovina', 'raw material // der Rohstoff // hammadde'], ['prenijeti na', 'to pass on to // weitergeben an // yansıtmak'], ['socijalna davanja', 'social benefits // die Sozialleistungen // sosyal yardımlar']],
      [
        qi('Šta je glavni cilj teksta?', ['objasniti uzroke inflacije i posebnost monetarnog sistema BiH', 'reklamirati jednu banku', 'dati savjete za kupovinu'], 0),
        qs('Za koju valutu je vezana konvertibilna marka?', ['za euro', 'za dolar', 'za švicarski franak'], 0),
        qm('Šta znači da Centralna banka radi kao valutni odbor?', ['ne može slobodno štampati novac ni samostalno voditi kamatnu politiku', 'određuje cijene u prodavnicama', 'daje kredite građanima'], 0),
        qt('Prema tekstu, svaka inflacija je štetna.', 1),
        qv('„Uvozna inflacija“ nastaje kada …', ['poskupi roba u zemljama iz kojih se uvozi', 'država zabrani uvoz', 'građani više štede'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the paragraphs’ topics. // Ordne die Themen. // Konuları sıralayın.', 'definicija inflacije || uzroci inflacije || monetarni sistem BiH || posljedica za javnu raspravu'),
      C('main_idea', 'What is the main trade-off of the currency board, according to the text? // Hauptabwägung? // Temel ödünleşim ne?', ['stability and trust vs. fewer tools against inflation // Stabilität vs. weniger Instrumente // istikrar ve güven – daha az araç', 'high growth vs. low taxes // hohes Wachstum vs. niedrige Steuern // yüksek büyüme – düşük vergi', 'more exports vs. more imports // mehr Export vs. Import // daha çok ihracat – ithalat'], 0),
      C('contextual_vocabulary', '„Troškove prenesu na kupce“ znači da …', ['kupci plaćaju više cijene', 'kupci dobiju popust', 'troškovi nestanu'], 0),
    ],
  },
  3: {
    i: 'The language of trends: porast, pad, stagnacija, udvostručiti se, za … procenata. // Die Sprache der Trends. // Eğilim dili.',
    r: 'udvostruciti-se prepoloviti-se procenat znatno',
    v: [
      n('porast', 'm', null, 'increase|rise // der Anstieg // artış'),
      n('pad', 'm', null, 'fall|decline|drop // der Rückgang|der Fall // düşüş', { id: 'pad-decline' }),
      n('stagnacija', 'f', null, 'stagnation // die Stagnation // durgunluk'),
      n('procentni poen', 'm', 'procentni poeni', 'percentage point // der Prozentpunkt // yüzde puan'),
      vb('dostići', 'dostignem,dostignu,dostigao', 'to reach (a level) // erreichen // ulaşmak', { id: 'dostici-c1' }),
    ],
    s: [
      s('Nezaposlenost je pala za dva procentna poena i dostigla najniži nivo u posljednjih deset godina.', 'Unemployment fell by two percentage points and reached its lowest level in the last ten years. // Die Arbeitslosigkeit sank um zwei Prozentpunkte und erreichte den tiefsten Stand seit zehn Jahren. // İşsizlik iki yüzde puan düştü ve son on yılın en düşük seviyesine ulaştı.', 'procentna poena', { no: true }),
      s('Nakon naglog porasta uslijedio je period stagnacije.', 'A sharp rise was followed by a period of stagnation. // Auf einen starken Anstieg folgte eine Stagnation. // Ani bir artışı bir durgunluk dönemi izledi.', 'porasta'),
    ],
    g: gn('bs-g-statistics-language', 'Describing trends: nouns porast/rast (+ gen.), pad, smanjenje, povećanje, stagnacija, oscilacije; verbs rasti/porasti, pasti/opasti, povećati se/smanjiti se, udvostručiti se, prepoloviti se, stagnirati, dostići vrhunac. Prepositions: za (difference: porastao je za 5 %), na (new level: porastao je na 15 %), s … na (from … to), u odnosu na (compared with). Percent vs. percentage point: from 10 % to 12 % = porast za dva procentna poena (= za 20 %). Adverbs of degree: blago, umjereno, naglo, znatno, drastično. // Trends: porast, pad, stagnacija; rasti, pasti, udvostručiti se; za (Differenz), na (neuer Stand), s … na, u odnosu na. Prozent vs. Prozentpunkt. Gradadverbien: blago, naglo, znatno. // Eğilimler: porast, pad, stagnacija; rasti, pasti, udvostručiti se; za (fark), na (yeni düzey), s … na, u odnosu na. Yüzde – yüzde puan. Derece zarfları: blago, naglo, znatno.',
      [['Cijene su porasle s 2 na 6 posto, dakle za četiri procentna poena.', 'Prices rose from 2 to 6 per cent, i.e. by four percentage points. // Die Preise stiegen von 2 auf 6 Prozent, also um vier Prozentpunkte. // Fiyatlar yüzde 2’den 6’ya, yani dört yüzde puan arttı.']]),
    xa: 'o1 t0',
    x: [
      Z('multiple_blanks', 'Plate su porasle ___ 8 %, a inflacija ___ 6 %, pa je realni rast bio skroman.', ['za :: za,na,od', 'na :: na,za,s'], 'Wages rose by 8 %, and inflation to 6 %, so real growth was modest. // Die Löhne stiegen um 8 %, die Inflation auf 6 % … // Maaşlar %8 arttı, enflasyon %6’ya çıktı …'),
      C('correct_sentence_selection', 'From 10 % to 15 %: which is correct? // Von 10 % auf 15 %: was stimmt? // %10’dan %15’e: hangisi doğru?', ['porast za pet procentnih poena', 'porast za pet procenata', 'pad za pet procentnih poena'], 0),
      I('sentence_transformation', 'Nominal style: “Izvoz je naglo porastao.” → Zabilježen je … // Nominalstil: // İsim üslubu:', 'Zabilježen je nagli porast izvoza.'),
      M('word_matching', [['udvostručiti se', 'porasti za 100 %'], ['prepoloviti se', 'pasti za 50 %'], ['stagnirati', 'ostati na istom nivou'], ['dostići vrhunac', 'doći do najvišeg nivoa']], { i: 'Match the verb with its meaning. // Ordne zu. // Eşleştirin.' }),
    ],
  },
  4: {
    i: 'Listen to an invented stock-market report. // Hör einen erfundenen Börsenbericht. // Uydurma bir borsa raporu dinleyin.',
    v: [
      n('berza', 'f', 'berze', 'stock exchange // die Börse // borsa', { n: 'Croatian: burza. // Kroatisch: burza. // Hırvatçada burza.' }),
      n('promet', 'm', null, 'turnover|trading volume // der Umsatz // işlem hacmi', { id: 'promet-finance' }),
      n('indeks', 'm', 'indeksi', 'index (stock market) // der Index // endeks', { id: 'indeks-berza' }),
      n('dividenda', 'f', 'dividende', 'dividend // die Dividende // temettü'),
    ],
    s: [
      s('Promet na berzi bio je skroman, a indeks je završio dan blagim padom.', 'Trading on the stock exchange was modest, and the index closed the day with a slight fall. // Der Börsenumsatz war gering, der Index schloss leicht im Minus. // Borsada işlem hacmi düşüktü, endeks günü hafif düşüşle kapattı.', 'Promet'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why did the bank shares rise? // Warum stiegen die Bankaktien? // Banka hisseleri neden yükseldi?', ['the bank announced a dividend // die Bank kündigte eine Dividende an // banka temettü açıkladı', 'the bank was sold // die Bank wurde verkauft // banka satıldı', 'interest rates fell // die Zinsen sanken // faizler düştü'], 0, { i: LISTEN, a: 'Ovo je izmišljen izvještaj s berze. Dobar dan. Na današnjem trgovanju ostvaren je promet od oko dva miliona maraka, što je nešto ispod prosjeka. Glavni indeks završio je dan blagim padom od 0,3 posto. Najveći rast zabilježile su dionice jedne izmišljene banke, čija je cijena porasla za gotovo četiri posto, nakon što je uprava najavila isplatu dividende. S druge strane, dionice jedne energetske kompanije pale su za oko dva posto. Analitičari ocjenjuju da se tržište nalazi u fazi stagnacije.' }),
      M('listen_match', [['promet', 'oko dva miliona KM'], ['glavni indeks', 'pad od 0,3 %'], ['dionice banke', 'rast od gotovo 4 %'], ['energetska kompanija', 'pad od oko 2 %']], { i: LISTEN, a: 'Promet od oko dva miliona maraka. Glavni indeks pao je za 0,3 posto. Dionice banke porasle su za gotovo četiri posto. Dionice energetske kompanije pale su za oko dva posto.' }),
      C('speaker_intention', 'How do the analysts describe the market? // Wie beurteilen die Analysten den Markt? // Analistler piyasayı nasıl değerlendiriyor?', ['as stagnating // als stagnierend // durgun', 'as booming // als boomend // patlama yaşayan', 'as collapsing // als zusammenbrechend // çöken'], 0, { a: 'Analitičari ocjenjuju da se tržište nalazi u fazi stagnacije.' }),
    ],
  },
  5: {
    i: 'Approximation and precision: oko, gotovo, nešto više od, znatno, neznatno, tek. // Annäherung und Genauigkeit. // Yaklaşık ve kesin ifadeler.',
    v: [
      v('nešto više od', 'phrase', 'slightly more than // etwas mehr als // … biraz fazlası'),
      v('neznatno', 'adverb', 'slightly|insignificantly // geringfügig // önemsiz ölçüde'),
      v('gotovo', 'adverb', 'almost|nearly // fast|beinahe // neredeyse', { id: 'gotovo-almost' }),
    ],
    s: [
      s('Cijena hljeba neznatno je porasla, ali cijena struje gotovo se udvostručila.', 'The price of bread rose slightly, but the price of electricity almost doubled. // Der Brotpreis stieg geringfügig, der Strompreis verdoppelte sich fast. // Ekmek fiyatı biraz arttı ama elektrik fiyatı neredeyse iki katına çıktı.', 'neznatno'),
      s('Anketu je popunilo nešto više od polovine ispitanika.', 'Slightly more than half of the respondents filled in the survey. // Etwas mehr als die Hälfte der Befragten füllte die Umfrage aus. // Katılımcıların yarısından biraz fazlası anketi doldurdu.', 'nešto više od'),
    ],
    g: gn('bs-g-statistics-language', 'Graduating numbers: oko / otprilike / približno (about), gotovo / skoro (almost), nešto više/manje od (slightly more/less than), tek / samo (only), čak (as many as – surprise), više od polovine, svaki treći (one in three), većina / manjina. Degree adverbs: neznatno < blago < umjereno < znatno < drastično. Genitive after numbers and quantities: pet posto ispitanika, većina građana, oko hiljadu ljudi. Verb agreement with većina/polovina is usually singular: Većina je glasala … // Ungefähre Angaben: oko, gotovo, nešto više od, tek, čak, svaki treći; Gradadverbien neznatno < blago < znatno < drastično; Genitiv nach Mengen; većina meist mit Singular. // Yaklaşık ifadeler: oko, gotovo, nešto više od, tek, čak, svaki treći; derece zarfları neznatno < blago < znatno < drastično; miktarlardan sonra -in hâli; većina genellikle tekil fiille.',
      [['Čak svaki treći mladi čovjek razmišlja o odlasku.', 'As many as one young person in three is thinking of leaving. // Sogar jeder dritte junge Mensch denkt ans Weggehen. // Her üç gençten biri gitmeyi düşünüyor.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order from weakest to strongest. // Von schwach nach stark ordnen. // Zayıftan güçlüye sıralayın.', 'neznatno || blago || umjereno || znatno || drastično', { x: 'Single words, ordered by intensity. // Einzelwörter nach Intensität. // Yoğunluğa göre sözcükler.' }),
      C('correct_sentence_selection', 'Which sentence expresses surprise at a large number? // Welcher Satz drückt Erstaunen aus? // Hangi cümle büyük sayıya şaşkınlık bildiriyor?', ['Na koncert je došlo čak deset hiljada ljudi.', 'Na koncert je došlo tek deset ljudi.', 'Na koncert je došlo oko sto ljudi.'], 0),
      C('correct_sentence_selection', 'Which agreement is standard? // Welche Kongruenz ist standardsprachlich? // Hangi uyum standart?', ['Većina građana je glasala za prijedlog.', 'Većina građana smo glasali za prijedlog.', 'Većina građana su glasala za prijedlog.'], 0, { x: 'većina + singular verb (neuter/feminine agreement). // Singular. // Tekil fiil.' }),
      I('complete_sentence', 'Complete with an approximation word: “Na sastanku je bilo ___ pedeset ljudi, ne znam tačno.” // Ergänze ein Wort für „ungefähr“. // “Yaklaşık” anlamında bir sözcük ekleyin.', 'oko|otprilike|približno'),
    ],
  },
  6: {
    i: 'At the bank: negotiating a loan (invented). // In der Bank: über einen Kredit verhandeln (erfunden). // Bankada kredi görüşmesi (uydurma).',
    v: [
      n('efektivna kamatna stopa', 'f', null, 'effective interest rate (APR) // der effektive Jahreszins // efektif faiz oranı'),
      n('jemac', 'm', 'jemci', 'guarantor // der Bürge // kefil', { n: 'Also žirant (colloquial). // Umgangssprachlich žirant. // Halk dilinde žirant.' }),
      v('prijevremena otplata', 'phrase', 'early repayment // die vorzeitige Tilgung // erken ödeme'),
    ],
    d: dl('Kredit // Der Kredit // Kredi', 'Tarik asks a bank advisor about a housing loan; bank and numbers are invented. // Tarik fragt nach einem Wohnungskredit; Bank und Zahlen erfunden. // Tarik konut kredisi soruyor; banka ve rakamlar uydurma.', [
      ['Tarik', 'Dobar dan. Zanima me stambeni kredit. Koja je kamatna stopa?', 'Good afternoon. I’m interested in a housing loan. What is the interest rate? // Guten Tag. Mich interessiert ein Wohnungskredit. Wie hoch ist der Zinssatz? // İyi günler. Konut kredisiyle ilgileniyorum. Faiz oranı ne?'],
      ['Savjetnica', 'Nominalna je četiri posto, ali gledajte efektivnu kamatnu stopu, jer ona uključuje i naknade i osiguranje. Kod nas je ona nešto viša od pet posto.', 'The nominal rate is four per cent, but look at the effective rate, because it includes fees and insurance. With us it’s slightly above five per cent. // Nominal vier Prozent, aber achten Sie auf den effektiven Zins inklusive Gebühren und Versicherung – etwas über fünf Prozent. // Nominal yüzde dört ama efektif faize bakın, çünkü ücretleri ve sigortayı da içerir. Bizde yüzde beşin biraz üzerinde.'],
      ['Tarik', 'Je li kamata fiksna ili promjenjiva?', 'Is the interest fixed or variable? // Ist der Zins fest oder variabel? // Faiz sabit mi değişken mi?'],
      ['Savjetnica', 'Prvih pet godina fiksna, poslije promjenjiva. I trebat će vam jemac ili hipoteka na stan.', 'Fixed for the first five years, variable after that. And you’ll need a guarantor or a mortgage on the flat. // Die ersten fünf Jahre fest, danach variabel. Und Sie brauchen einen Bürgen oder eine Hypothek. // İlk beş yıl sabit, sonra değişken. Ayrıca bir kefile ya da daire üzerinde ipoteğe ihtiyacınız olacak.'],
      ['Tarik', 'A ako želim ranije vratiti kredit? Ima li naknade za prijevremenu otplatu?', 'And if I want to repay the loan earlier? Is there a fee for early repayment? // Und wenn ich früher zurückzahlen will? Gibt es eine Gebühr? // Peki krediyi erken ödemek istersem? Erken ödeme ücreti var mı?'],
      ['Savjetnica', 'Ima, mala, ali sve piše u ugovoru. Savjetujem vam da ga pročitate kod kuće, na miru, prije potpisivanja.', 'There is, a small one, but it’s all in the contract. I advise you to read it at home, calmly, before signing. // Ja, eine kleine, aber alles steht im Vertrag. Lesen Sie ihn in Ruhe zu Hause. // Var, küçük bir ücret ama hepsi sözleşmede yazıyor. İmzalamadan önce evde sakin kafayla okumanızı öneririm.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why should Tarik look at the effective rate? // Warum den effektiven Zins beachten? // Tarik neden efektif faize bakmalı?', ['it includes fees and insurance // er enthält Gebühren und Versicherung // ücretleri ve sigortayı içerir', 'it is always lower // er ist immer niedriger // her zaman daha düşüktür', 'it is the only legal rate // einzig legal // tek yasal oran'], 0),
      C('dialogue_comprehension', 'What happens after five years? // Was passiert nach fünf Jahren? // Beş yıl sonra ne olur?', ['the rate becomes variable // der Zins wird variabel // faiz değişken olur', 'the loan ends // der Kredit endet // kredi biter', 'the rate drops to zero // der Zins fällt auf null // faiz sıfıra düşer'], 0),
      R('guided_conversation', 'Ask a bank advisor three precise questions about a loan (effective rate, fixed/variable, early repayment) and react to one answer. // Stell drei präzise Fragen zum Kredit. // Kredi hakkında üç kesin soru sorun.', [
        ['Savjetnik', 'Izvolite, kako vam mogu pomoći?', 'Go ahead, how can I help you? // Bitte, wie kann ich helfen? // Buyurun, nasıl yardımcı olabilirim?'],
        ['Ti', '…', { o: ['Zanima me kolika je efektivna kamatna stopa i da li je kamata fiksna.', 'Dajte mi pare.', 'Koliko košta banka?'], c: 0 }],
        ['Savjetnik', 'Efektivna je oko šest posto, a kamata je promjenjiva.', 'The effective rate is about six per cent, and the interest is variable. // Effektiv etwa sechs Prozent, variabel. // Efektif faiz yaklaşık yüzde altı ve değişken.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: remittances (doznake) and the diaspora economy. // Kultur: Rücküberweisungen und die Diaspora-Wirtschaft. // Kültür: havaleler ve diaspora ekonomisi.',
    r: 'doznake dijaspora',
    v: [
      n('platni bilans', 'm', null, 'balance of payments // die Zahlungsbilanz // ödemeler dengesi'),
      v('slati novac kući', 'phrase', 'to send money home // Geld nach Hause schicken // eve para göndermek'),
    ],
    c: 'Remittances – money sent home by people working abroad – are an important source of income for many households in Bosnia and Herzegovina and in the region. International institutions such as the World Bank regularly list the country among those where remittances are large relative to the size of the economy; exact shares change from year to year and should be checked in current data. A large diaspora lives in countries such as Germany, Austria, Switzerland, Sweden, Slovenia, Croatia, Serbia, Türkiye, the USA and Australia. Many families also receive help “in kind” (clothes, goods brought in summer), and the summer return of the diaspora (often jokingly called “dijaspora sezona”) is visible in traffic, weddings and local businesses. Economists debate whether remittances mainly support consumption or can also be channelled into investment. (Facts to be checked by a reviewer.) // Rücküberweisungen aus dem Ausland sind für viele Haushalte in BiH und der Region eine wichtige Einkommensquelle. Internationale Institutionen wie die Weltbank zählen das Land regelmäßig zu denen, in denen sie im Verhältnis zur Wirtschaftsleistung groß sind; genaue Anteile ändern sich und sind in aktuellen Daten zu prüfen. Eine große Diaspora lebt u. a. in Deutschland, Österreich, der Schweiz, Schweden, Slowenien, Kroatien, Serbien, der Türkei, den USA und Australien. Viele Familien erhalten auch Sachhilfe; die sommerliche Rückkehr der Diaspora ist im Verkehr, bei Hochzeiten und im lokalen Geschäft sichtbar. Ökonomen diskutieren, ob die Gelder vor allem Konsum stützen oder in Investitionen gelenkt werden können. (Noch zu prüfen.) // Yurt dışında çalışanların gönderdiği havaleler, Bosna-Hersek’te ve bölgede birçok hane için önemli bir gelir kaynağıdır. Dünya Bankası gibi uluslararası kurumlar ülkeyi, havalelerin ekonominin büyüklüğüne göre yüksek olduğu ülkeler arasında sayar; kesin oranlar yıldan yıla değişir ve güncel verilerden kontrol edilmelidir. Büyük bir diaspora Almanya, Avusturya, İsviçre, İsveç, Slovenya, Hırvatistan, Sırbistan, Türkiye, ABD ve Avustralya gibi ülkelerde yaşar. Pek çok aile ayni yardım da alır; diasporanın yaz dönüşü trafikte, düğünlerde ve yerel işletmelerde görülür. Ekonomistler havalelerin çoğunlukla tüketimi mi desteklediğini yoksa yatırıma da yönlendirilebileceğini tartışıyor. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Mnoge porodice žive od novca koji im rodbina šalje kući iz inostranstva.', 'Many families live on money their relatives send home from abroad. // Viele Familien leben von Geld, das Verwandte aus dem Ausland schicken. // Birçok aile akrabalarının yurt dışından gönderdiği parayla geçiniyor.', 'šalje kući'),
    ],
    xa: 'r0 t0',
    x: [
      C('true_false', 'The note gives an exact current share of remittances in GDP. // Der Text nennt einen genauen Anteil. // Not kesin bir oran veriyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('specific_information', 'What do economists debate, according to the note? // Was diskutieren Ökonomen? // Ekonomistler neyi tartışıyor?', ['whether remittances support consumption or investment // ob Konsum oder Investition // tüketimi mi yatırımı mı desteklediğini', 'whether the diaspora exists // ob es die Diaspora gibt // diasporanın var olup olmadığını', 'the price of petrol // den Benzinpreis // benzin fiyatını'], 0),
      W('open_question', 'Suggest one way remittances could support local investment (60–90 words). Hedge your claims. // Schlage vor, wie Rücküberweisungen Investitionen fördern könnten (60–90 Wörter). // Havalelerin yerel yatırımı nasıl destekleyebileceğini önerin (60–90 kelime).', 60, 90, 'Jedna mogućnost bila bi da općine u saradnji s bankama ponude dijaspori posebne štedne ili investicione programe za lokalne projekte, na primjer za male firme ili obnovu infrastrukture. Ukoliko bi takvi programi bili transparentni i sigurni, dio novca koji se sada troši na potrošnju mogao bi se usmjeriti u razvoj. Naravno, uspjeh bi zavisio od povjerenja u institucije.', ck3('nuance', 'facts', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a short report (220–280 words) describing invented data in a table. // Schreib einen kurzen Bericht über erfundene Daten. // Uydurma verileri anlatan kısa bir rapor yazın.',
    v: [
      v('kao što se vidi iz tabele', 'phrase', 'as can be seen from the table // wie aus der Tabelle ersichtlich // tablodan görüldüğü gibi', { reg: 'formal' }),
      v('u posmatranom periodu', 'phrase', 'in the period under review // im Beobachtungszeitraum // incelenen dönemde', { reg: 'formal' }),
    ],
    s: [
      s('Kao što se vidi iz tabele, potrošnja domaćinstava u posmatranom periodu blago raste.', 'As can be seen from the table, household spending rises slightly in the period under review. // Wie aus der Tabelle ersichtlich, steigen die Haushaltsausgaben im Beobachtungszeitraum leicht. // Tablodan görüldüğü gibi incelenen dönemde hane harcamaları hafifçe artıyor.', 'Kao što se vidi iz tabele'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a report (220–280 words) on the invented data below: introduction (what the data show), main trends with precise trend vocabulary, comparison, possible explanations (hedged), conclusion. State that the data are invented. // Schreib einen Bericht (220–280 Wörter) über die erfundenen Daten. // Aşağıdaki uydurma veriler hakkında rapor yazın (220–280 kelime).', 220, 280,
        'Izvještaj o mjesečnoj potrošnji domaćinstava (izmišljeni podaci)\n\nU izvještaju se analizira prosječna mjesečna potrošnja domaćinstava u jednom izmišljenom gradu u periodu od 2022. do 2025. godine. Podaci su izmišljeni i služe samo kao primjer.\n\nKao što se vidi iz tabele, ukupna potrošnja u posmatranom periodu porasla je sa 1.500 na 1.800 KM, odnosno za 20 posto. Najveći porast zabilježen je kod troškova hrane, koji su se povećali sa 500 na 650 KM. Troškovi stanovanja i energije rasli su umjereno, s 400 na 460 KM.\n\nS druge strane, izdaci za kulturu i slobodno vrijeme blago su pali, sa 120 na 100 KM, dok su troškovi prevoza ostali gotovo nepromijenjeni.\n\nČini se da je rast potrošnje uglavnom posljedica poskupljenja osnovnih proizvoda, a ne povećanja životnog standarda. Na to upućuje i činjenica da su domaćinstva smanjila potrošnju na stvari koje nisu neophodne. Ipak, bez podataka o platama u istom periodu teško je donijeti pouzdan zaključak.\n\nZaključno, podaci ukazuju na to da domaćinstva sve veći dio budžeta troše na osnovne potrebe. Za preciznije tumačenje bilo bi potrebno uporediti ove podatke s kretanjem plata i inflacije.',
        ck3('Trend vocabulary (porast za/na, blago, umjereno); hedged explanations. // Trendwortschatz; vorsichtige Erklärungen. // Eğilim dili; ihtiyatlı açıklamalar.', 'facts', 'fic', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'], src: 'Prosječna mjesečna potrošnja domaćinstva (KM), izmišljeni podaci: 2022 – ukupno 1.500 (hrana 500, stanovanje i energija 400, prevoz 200, kultura 120); 2025 – ukupno 1.800 (hrana 650, stanovanje i energija 460, prevoz 205, kultura 100).' }),
    ],
  },
  9: {
    i: 'Present data orally: describe a chart and draw careful conclusions. // Daten mündlich präsentieren. // Verileri sözlü sunun.',
    v: [
      v('na ovom grafikonu', 'phrase', 'in this chart // in diesem Diagramm // bu grafikte'),
      v('upada u oči', 'phrase', 'what stands out|is striking // es fällt auf // göze çarpan'),
    ],
    s: [
      s('Na ovom grafikonu najviše upada u oči nagli pad u drugom kvartalu.', 'In this chart the most striking thing is the sharp fall in the second quarter. // In diesem Diagramm fällt der starke Rückgang im zweiten Quartal am meisten auf. // Bu grafikte en çok göze çarpan şey ikinci çeyrekteki ani düşüş.', 'upada u oči'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present the invented data from lesson 8 in 90 seconds as if showing a chart: what the chart shows, what stands out (upada u oči), two trends, one careful conclusion, one limitation. // Präsentiere die erfundenen Daten in 90 Sekunden. // Uydurma verileri 90 saniyede sunun.', m: 'Na ovom grafikonu vidite prosječnu mjesečnu potrošnju domaćinstava u jednom izmišljenom gradu između 2022. i 2025. godine. Najviše upada u oči rast troškova hrane, koji su porasli za trideset posto. Drugi trend je blagi pad izdataka za kulturu. Ukupna potrošnja porasla je za petinu. Na osnovu toga moglo bi se zaključiti da domaćinstva sve više troše na osnovne potrebe. Ipak, treba biti oprezan: nemamo podatke o platama, pa ne znamo da li ljudi žive bolje ili lošije.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Someone asks: “Znači li to da ljudi žive lošije?” A careful answer? // Vorsichtige Antwort? // İhtiyatlı cevap?', ['Moguće je, ali bez podataka o platama to ne možemo sa sigurnošću tvrditi.', 'Da, svi žive lošije.', 'Ne, svi žive bolje.'], 0),
    ],
  },
  10: {
    i: 'Review: finance vocabulary, trend language, approximation. // Wiederholung: Finanzen, Trends, Annäherung. // Tekrar: finans, eğilim dili, yaklaşık ifadeler.',
    r: '*', xm: 6,
    s: [
      s('U posmatranom periodu kamatne stope su stagnirale, a inflacija je blago opala.', 'In the period under review interest rates stagnated and inflation fell slightly. // Im Beobachtungszeitraum stagnierten die Zinsen, die Inflation sank leicht. // İncelenen dönemde faiz oranları durgun kaldı, enflasyon hafifçe düştü.', 'stagnirale'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Iznos koji ste pozajmili, bez kamate, zove se ___.', ['glavnica', 'dividenda', 'obveznica'], 0),
      Z('fill_blank', 'Nezaposlenost je pala s 18 ___ 15 posto.', ['na :: na,za,od'], 'Unemployment fell from 18 to 15 per cent. // Die Arbeitslosigkeit sank von 18 auf 15 Prozent. // İşsizlik yüzde 18’den 15’e düştü.'),
      C('correct_sentence_selection', 'From 4 % to 6 %: which is correct? // Von 4 % auf 6 %: was stimmt? // %4’ten %6’ya: hangisi doğru?', ['porast za dva procentna poena, odnosno za 50 %', 'porast za dva posto', 'pad za 50 %'], 0),
      I('translate_sentence', 'Translate: “Prices almost doubled.” // Übersetze: „Die Preise haben sich fast verdoppelt.“ // Çevirin: “Fiyatlar neredeyse iki katına çıktı.”', 'Cijene su se gotovo udvostručile.|Cijene su se skoro udvostručile.'),
      C('synonym_selection', 'otprilike = ?', ['približno', 'tačno', 'čak'], 0, { i: I3.syn }),
    ],
  },
};
