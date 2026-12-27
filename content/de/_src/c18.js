const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Environment and climate. // Çevre ve iklim. // Okoliš i klima.',
    v: [
      n('Umwelt', 'f', '(kein Plural)', 'environment // çevre // okoliš'),
      n('Klimawandel', 'm', '(kein Plural)', 'climate change // iklim değişikliği // klimatske promjene'),
      n('Treibhausgas', 'n', 'die Treibhausgase', 'greenhouse gas // sera gazı // staklenički plin'),
      n('Abgas', 'n', 'die Abgase', 'exhaust fumes // egzoz gazı // izduvni plin'),
      n('Verschmutzung', 'f', 'die Verschmutzungen', 'pollution // kirlilik // zagađenje'),
      n('Ressource', 'f', 'die Ressourcen', 'resource // kaynak // resurs'),
      vb('schützen', 'schützt|schützte|hat geschützt', 'to protect // korumak // zaštititi'),
      vb('verschwenden', 'verschwendet|verschwendete|hat verschwendet', 'to waste // israf etmek // rasipati'),
      w('nachhaltig', 'adjective', 'sustainable // sürdürülebilir // održiv'),
      w('umweltfreundlich', 'adjective', 'environmentally friendly // çevre dostu // ekološki prihvatljiv'),
      n('Dürre', 'f', 'die Dürren', 'drought // kuraklık // suša'),
    ],
    r: 'muell wetter energie',
    s: [
      s('Der Klimawandel ist eines der größten Probleme unserer Zeit.', 'Climate change is one of the biggest problems of our time. // İklim değişikliği zamanımızın en büyük sorunlarından biri. // Klimatske promjene su jedan od najvećih problema našeg vremena.', 'Klimawandel'),
      s('Wir sollten weniger Wasser verschwenden.', 'We should waste less water. // Daha az su israf etmeliyiz. // Trebali bismo manje rasipati vodu.', 'verschwenden'),
      s('Diese Firma produziert besonders nachhaltig.', 'This company produces particularly sustainably. // Bu şirket özellikle sürdürülebilir üretim yapıyor. // Ova firma proizvodi posebno održivo.', 'nachhaltig'),
    ],
    x: [
      M('word_matching', [['der Klimawandel', 'climate change // iklim değişikliği // klimatske promjene'], ['die Dürre', 'drought // kuraklık // suša'], ['verschwenden', 'to waste // israf etmek // rasipati'], ['nachhaltig', 'sustainable // sürdürülebilir // održiv']]),
      K('word_categorization', [['gut für die Umwelt', ['Fahrrad fahren', 'Müll trennen', 'regionale Produkte kaufen']], ['schlecht für die Umwelt', ['Wasser verschwenden', 'Plastiktüten benutzen', 'Kurzstrecken fliegen']]]),
      C('vocabulary_in_context', 'Autos produzieren ___, die die Luft verschmutzen.', ['Abgase', 'Ressourcen', 'Dürren'], 0),
    ],
  },
  2: {
    i: 'Living without plastic. // Plastiksiz yaşam. // Život bez plastike.',
    v: [n('Verpackung', 'f', 'die Verpackungen', 'packaging // ambalaj // ambalaža'), n('Mehrweg', 'm', '(kein Plural)', 'reusable (system) // tekrar kullanılabilir (sistem) // povratna ambalaža')],
    r: 'umwelt nachhaltig verschwenden',
    rd: rd('Plastikfrei leben', 'story', `
Vor drei Jahren hat Familie Begić aus Salzburg ein Experiment gestartet: einen Monat ohne Plastik. „Wir dachten, das wird einfach“, erzählt Mama Alma. „Dann haben wir in den Kühlschrank geschaut. Joghurt, Käse, Wurst, Gemüse – alles war in Plastik verpackt.“

Der erste Einkauf dauerte doppelt so lange wie sonst. Im Supermarkt fanden sie kaum Gemüse ohne Verpackung. Also gingen sie auf den Bauernmarkt, wo man Obst und Gemüse lose kaufen kann. Käse und Wurst ließen sie sich an der Theke in mitgebrachte Dosen packen. Milch und Joghurt kauften sie im Mehrwegglas.

Am schwierigsten war es mit den Kindern. „Gummibärchen gibt es nur in Plastik“, lacht der zehnjährige Dino. „Das war für mich das Schlimmste.“ Die Familie hat dann selbst Fruchtgummi gemacht – mit mäßigem Erfolg.

Nach einem Monat hatte die Familie statt vier gelben Säcken nur noch einen halben. Ganz ohne Plastik leben sie heute nicht mehr, aber vieles ist geblieben: Einkaufstaschen aus Stoff, Mehrwegflaschen, feste Seife statt Duschgel. „Es geht nicht darum, perfekt zu sein“, sagt Alma. „Jedes Stück Plastik, das wir nicht kaufen, ist ein Gewinn.“

In Salzburg gibt es inzwischen auch zwei Unverpackt-Läden. Dort bringt man eigene Behälter mit und füllt Nudeln, Reis oder Waschmittel ab.`,
      [['lose', 'loose, unpackaged // açık, ambalajsız // rinfuzno, bez ambalaže'], ['die Theke', 'counter // tezgâh // pult'], ['mäßig', 'moderate, mediocre // orta derece // umjeren, osrednji'], ['der gelbe Sack', 'yellow recycling bag // sarı geri dönüşüm torbası // žuta vreća za reciklažu'], ['der Behälter', 'container // kap // posuda']],
      [
        q('main_idea', 'Worum geht es in dem Text?', ['Eine Familie versucht, einen Monat ohne Plastik zu leben.', 'Eine Familie eröffnet einen Laden.', 'Kinder machen Gummibärchen.'], 0),
        q('specific_information', 'Wo hat die Familie Obst und Gemüse gekauft?', ['auf dem Bauernmarkt', 'im Supermarkt', 'im Internet'], 0),
        TF('Die Familie lebt heute komplett ohne Plastik.', false),
        q('mc_comprehension', 'Was war für Dino am schwierigsten?', ['dass es Gummibärchen nur in Plastik gibt', 'der lange Einkauf', 'feste Seife'], 0),
        q('contextual_vocabulary', '„Jedes Stück Plastik, das wir nicht kaufen, ist ein Gewinn.“ Was bedeutet „Gewinn“ hier?', ['etwas Positives', 'ein Lottopreis', 'Geld von der Firma'], 0),
      ]),
    x: [
      W('summarization', 'Summarize the family\'s experiment in 3–4 sentences (40–60 words). // Ailenin deneyini 3–4 cümlede özetleyin (40–60 sözcük). // Sažmite eksperiment porodice u 3–4 rečenice (40–60 riječi).', 40, 60, ['grammar', 'coherence', 'task'],
        'Familie Begić hat einen Monat lang versucht, ohne Plastik zu leben. Sie haben auf dem Bauernmarkt eingekauft und eigene Dosen und Mehrweggläser benutzt. Am Ende hatten sie viel weniger Müll. Heute leben sie nicht ganz ohne Plastik, aber viele Gewohnheiten sind geblieben.', []),
      K('word_categorization', [['ohne Plastik', ['Stofftasche', 'feste Seife', 'Mehrwegglas']], ['mit Plastik', ['Gummibärchen', 'Duschgel', 'abgepackter Käse']]]),
    ],
  },
  3: {
    i: 'Assumptions: Sie wird wohl im Stau stehen. // Tahminler: Sie wird wohl im Stau stehen. // Pretpostavke: Sie wird wohl im Stau stehen.',
    g: ['de-g-futur-i-assumptions', 'Futur I (werden + infinitive) is very often used for assumptions about the present, especially with wohl, wahrscheinlich, sicher, bestimmt, vielleicht: Sie ist noch nicht da. – Sie wird wohl im Stau stehen (= She\'s probably stuck in traffic). Compare: Sie steht im Stau (fact). The time reference is NOW, not the future. // Futur I (werden + mastar) çoğu zaman şimdiki zamanla ilgili tahminler için kullanılır, özellikle wohl, wahrscheinlich, sicher, bestimmt, vielleicht ile: Sie wird wohl im Stau stehen (= Muhtemelen trafikte). Karşılaştırın: Sie steht im Stau (gerçek). Zaman ŞİMDİ\'dir, gelecek değil. // Futur I (werden + infinitiv) vrlo često izražava pretpostavke o sadašnjosti, posebno uz wohl, wahrscheinlich, sicher, bestimmt, vielleicht: Sie wird wohl im Stau stehen (= Vjerovatno je u gužvi). Uporedite: Sie steht im Stau (činjenica). Vrijeme je SADA, ne budućnost.',
      [['Das Telefon klingelt. – Das wird wohl Mama sein.', 'The phone is ringing. – That\'ll be Mum. // Telefon çalıyor. – Annemdir herhalde. // Telefon zvoni. – To će biti mama.']]],
    v: [w('wohl', 'adverb', 'probably (assumption) // herhalde // vjerovatno'), w('vermutlich', 'adverb', 'presumably // muhtemelen // vjerovatno|pretpostavljam')],
    r: 'stau wahrscheinlich bestimmt',
    s: [
      s('Sie wird wohl im Stau stehen.', 'She\'s probably stuck in traffic. // Herhalde trafiğe takılmıştır. // Vjerovatno stoji u gužvi.', 'wird wohl'),
      s('Der Fluss ist so niedrig. Es wird wohl lange nicht geregnet haben.', 'The river is so low. It probably hasn\'t rained for a long time. // Nehir çok alçak. Herhalde uzun süredir yağmur yağmamıştır. // Rijeka je tako niska. Vjerovatno dugo nije padala kiša.', 'wird wohl'),
      s('Das Licht ist an. Die Nachbarn werden schon zu Hause sein.', 'The light is on. The neighbours must be home already. // Işık açık. Komşular eve gelmiştir. // Svjetlo je upaljeno. Komšije su sigurno već kod kuće.', 'werden'),
    ],
    x: [
      C('mc_comprehension', 'Was bedeutet „Er wird wohl krank sein“?', ['Ich vermute, dass er krank ist.', 'Er wird morgen krank.', 'Ich weiß sicher, dass er krank ist.'], 0),
      I('sentence_transformation', 'Drücken Sie eine Vermutung aus: Vielleicht ist der Zug schon weg. (wohl)', ['Der Zug wird wohl schon weg sein.']),
      Z('multiple_blanks', 'Wo ist Ali? – Er ___ wohl noch in der Arbeit ___. Und die Kinder? – Die ___ bestimmt schon schlafen.', [['wird'], ['sein'], ['werden']]),
      R('guided_conversation', 'Make assumptions. // Tahminde bulunun. // Iznesite pretpostavke.', [
        ['Freund', 'Bei Familie Schneider ist seit einer Woche niemand zu Hause.', 'Nobody has been home at the Schneiders\' for a week. // Schneider ailesinde bir haftadır kimse yok. // Kod porodice Schneider već sedmicu nema nikoga.'],
        LT(['Sie werden wohl im Urlaub sein.', 'Sie sind wohl im Urlaub gewesen werden.', 'Sie werden im Urlaub.'], 0),
        ['Freund', 'Und der Briefkasten ist ganz voll.', 'And the letterbox is completely full. // Posta kutusu da tamamen dolu. // A sandučić je skroz pun.'],
        LT(['Dann wird wohl niemand die Post holen.', 'Dann holt wohl werden.', 'Egal.'], 0),
      ]),
    ],
  },
  4: {
    i: 'Predictions and promises: In 30 Jahren wird es wärmer sein. // Öngörüler ve sözler: In 30 Jahren wird es wärmer sein. // Prognoze i obećanja: In 30 Jahren wird es wärmer sein.',
    g: ['de-g-futur-i', 'Futur I is used for predictions (Experten sagen, dass es in 30 Jahren wärmer sein wird), plans and promises (Ich werde ab morgen mit dem Rad fahren – versprochen!), and serious announcements. For normal plans with a time expression, German prefers the present: Morgen fahre ich mit dem Rad. In a subordinate clause, wird goes to the end: …, dass es wärmer sein wird. // Futur I öngörüler (… dass es in 30 Jahren wärmer sein wird), planlar ve sözler (Ich werde ab morgen mit dem Rad fahren – söz!) için kullanılır. Zaman ifadesi olan normal planlarda Almanca şimdiki zamanı tercih eder: Morgen fahre ich mit dem Rad. Yan cümlede wird sona gider. // Futur I se koristi za prognoze (… dass es in 30 Jahren wärmer sein wird), planove i obećanja (Ich werde ab morgen mit dem Rad fahren – obećavam!). Za obične planove s vremenskom odrednicom njemački radije koristi prezent: Morgen fahre ich mit dem Rad. U zavisnoj rečenici wird ide na kraj.',
      [['Bis 2045 wird Deutschland klimaneutral sein – das ist zumindest das Ziel.', 'Germany will be climate neutral by 2045 – that\'s the goal at least. // Almanya 2045\'e kadar iklim nötr olacak – en azından hedef bu. // Njemačka će do 2045. biti klimatski neutralna – barem je to cilj.']]],
    v: [n('Prognose', 'f', 'die Prognosen', 'forecast // öngörü, tahmin // prognoza'), vb('steigen', 'steigt|stieg|ist gestiegen', 'to rise // yükselmek, artmak // rasti'), w('klimaneutral', 'adjective', 'climate-neutral // iklim nötr // klimatski neutralan')],
    r: 'klimawandel duerre',
    s: [
      s('Experten sagen, dass der Meeresspiegel weiter steigen wird.', 'Experts say that sea level will continue to rise. // Uzmanlar deniz seviyesinin yükselmeye devam edeceğini söylüyor. // Stručnjaci kažu da će nivo mora i dalje rasti.', 'steigen wird'),
      s('Ich verspreche dir, ich werde weniger Fleisch essen.', 'I promise you, I will eat less meat. // Sana söz veriyorum, daha az et yiyeceğim. // Obećavam ti, jest ću manje mesa.', 'werde'),
      s('Die Sommer werden immer heißer werden.', 'Summers will get hotter and hotter. // Yazlar giderek daha sıcak olacak. // Ljeta će biti sve toplija.', 'werden'),
    ],
    x: [
      K('word_categorization', [['Vermutung (jetzt)', ['Er wird wohl schlafen.', 'Das wird der Postbote sein.']], ['Prognose / Versprechen (Zukunft)', ['In 50 Jahren wird es keine Gletscher mehr geben.', 'Ich werde dich nie vergessen.']]]),
      I('sentence_transformation', 'Futur I im Nebensatz: Man glaubt: Die Preise steigen. → Man glaubt, dass …', ['Man glaubt, dass die Preise steigen werden.']),
      O('word_ordering', 'In 30 years it will be warmer in Vienna. // 30 yıl sonra Viyana\'da hava daha sıcak olacak. // Za 30 godina u Beču će biti toplije.', 'In || 30 || Jahren || wird || es || in || Wien || wärmer || sein'),
      Z('verb_conjugation', 'Wir ___ ab nächstem Jahr nur noch Ökostrom nutzen. ___ du mitmachen?', [['werden'], ['Wirst']]),
    ],
  },
  5: {
    i: 'What can we do? Discussing environmental measures. // Ne yapabiliriz? Çevre önlemlerini tartışmak. // Šta možemo učiniti? Razgovor o mjerama zaštite okoliša.',
    v: [n('Maßnahme', 'f', 'die Maßnahmen', 'measure // önlem // mjera'), n('Fahrgemeinschaft', 'f', 'die Fahrgemeinschaften', 'car pool // araç paylaşımı // zajednička vožnja')],
    r: 'umwelt nachhaltig verschwenden schuetzen',
    d: dl('Was können wir tun? // Ne yapabiliriz? // Šta možemo učiniti?', 'A works meeting about making the office greener. // Ofisi daha çevreci yapmak üzerine bir toplantı. // Sastanak o tome kako kancelariju učiniti ekološkijom.', [
      ['Frau Kern', 'Die Geschäftsleitung möchte, dass wir umweltfreundlicher werden. Welche Ideen habt ihr?', 'Management wants us to become more environmentally friendly. What ideas do you have? // Yönetim daha çevre dostu olmamızı istiyor. Ne fikirleriniz var? // Uprava želi da postanemo ekološki prihvatljiviji. Koje ideje imate?'],
      ['Burak', 'Wir könnten Fahrgemeinschaften bilden. Viele von uns kommen aus derselben Richtung und fahren trotzdem allein.', 'We could form car pools. Many of us come from the same direction and still drive alone. // Araç paylaşımı yapabiliriz. Birçoğumuz aynı yönden geliyor ama yine de tek başımıza geliyoruz. // Mogli bismo organizovati zajedničke vožnje. Mnogi od nas dolaze iz istog smjera, a ipak se voze sami.'],
      ['Jasmina', 'Gute Idee. Und in der Küche benutzen wir jeden Tag Hunderte Plastikbecher. Jeder könnte seine eigene Tasse mitbringen.', 'Good idea. And in the kitchen we use hundreds of plastic cups every day. Everyone could bring their own mug. // İyi fikir. Mutfakta da her gün yüzlerce plastik bardak kullanıyoruz. Herkes kendi fincanını getirebilir. // Dobra ideja. A u kuhinji svaki dan koristimo stotine plastičnih čaša. Svako bi mogao donijeti svoju šolju.'],
      ['Frau Kern', 'Sehr gut. Was ist mit Strom?', 'Very good. What about electricity? // Çok iyi. Elektrik ne olacak? // Vrlo dobro. A struja?'],
      ['Burak', 'Abends bleiben oft alle Bildschirme an. Wenn wir alles richtig ausschalten, werden wir bestimmt ein paar Hundert Euro im Jahr sparen.', 'In the evening all the screens often stay on. If we switch everything off properly, we\'ll surely save a few hundred euros a year. // Akşamları genellikle tüm ekranlar açık kalıyor. Her şeyi düzgün kapatırsak yılda birkaç yüz Euro tasarruf edeceğimiz kesin. // Navečer često svi ekrani ostanu upaljeni. Ako sve propisno isključimo, sigurno ćemo uštedjeti nekoliko stotina eura godišnje.'],
      ['Jasmina', 'Und das Dach! Da würden doch Solarmodule perfekt passen.', 'And the roof! Solar panels would fit perfectly there. // Bir de çatı! Oraya güneş panelleri mükemmel olur. // I krov! Tu bi solarni paneli savršeno pristajali.'],
      ['Frau Kern', 'Das wird wohl teuer sein, aber ich frage mal nach. Also: Fahrgemeinschaften, eigene Tassen, Geräte ausschalten – damit fangen wir nächste Woche an.', 'That\'ll probably be expensive, but I\'ll ask. So: car pools, own mugs, switching devices off – we\'ll start with that next week. // Bu herhalde pahalı olur ama soracağım. Yani: araç paylaşımı, kendi fincanlarımız, cihazları kapatmak – gelecek hafta bunlarla başlıyoruz. // To će vjerovatno biti skupo, ali pitat ću. Dakle: zajedničke vožnje, vlastite šolje, isključivanje uređaja – s tim počinjemo sljedeće sedmice.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Maßnahme wird NICHT sofort umgesetzt?', ['Solarmodule auf dem Dach', 'eigene Tassen', 'Fahrgemeinschaften'], 0),
      C('dialogue_comprehension', 'Was meint Frau Kern mit „Das wird wohl teuer sein“?', ['Sie vermutet, dass es viel kostet.', 'Sie weiß genau, was es kostet.', 'Sie will es nicht.'], 0),
      R('roleplay', 'Your class wants to become greener. Make suggestions. // Sınıfınız daha çevreci olmak istiyor. Önerilerde bulunun. // Vaš razred želi biti ekološkiji. Dajte prijedloge.', [
        ['Lehrerin', 'Was können wir in unserem Kursraum für die Umwelt tun?', 'What can we do for the environment in our classroom? // Sınıfımızda çevre için ne yapabiliriz? // Šta možemo učiniti za okoliš u našoj učionici?'],
        LT(['Wir könnten das Licht ausmachen, wenn wir in die Pause gehen.', 'Wir können Umwelt.', 'Nichts, das bringt sowieso nichts.'], 0),
        ['Lehrerin', 'Gute Idee! Noch etwas?', 'Good idea! Anything else? // İyi fikir! Başka? // Dobra ideja! Još nešto?'],
        LT(['Wir sollten weniger Papier drucken und mehr digital arbeiten.', 'Papier ist gut.', 'Ja, noch etwas.'], 0),
      ]),
    ],
  },
  6: {
    i: 'Interview with a climate researcher. // Bir iklim araştırmacısıyla röportaj. // Intervju s klimatologinjom.',
    v: [n('Klimaforscherin', 'f', 'die Klimaforscherinnen', 'climate researcher (female) // iklim araştırmacısı (kadın) // klimatologinja'), n('Hitzewelle', 'f', 'die Hitzewellen', 'heatwave // sıcak hava dalgası // toplotni val'), n('Gletscher', 'm', 'die Gletscher', 'glacier // buzul // glečer')],
    r: 'klimawandel prognose steigen duerre',
    d: dl('Interview mit einer Klimaforscherin // Bir iklim araştırmacısıyla röportaj // Intervju s klimatologinjom', 'A radio interview with Prof. Dr. Lea Hofer from the University of Innsbruck. // Innsbruck Üniversitesi\'nden Prof. Dr. Lea Hofer ile radyo röportajı. // Radijski intervju s prof. dr. Leom Hofer s Univerziteta u Innsbrucku.', [
      ['Moderator', 'Frau Professor Hofer, der letzte Sommer war wieder ein Rekordsommer. Werden wir uns daran gewöhnen müssen?', 'Professor Hofer, last summer was another record summer. Will we have to get used to it? // Profesör Hofer, geçen yaz yine rekor bir yazdı. Buna alışmak zorunda kalacak mıyız? // Profesorice Hofer, prošlo ljeto je opet bilo rekordno. Hoćemo li se morati na to naviknuti?'],
      ['Prof. Hofer', 'Leider ja. Hitzewellen wird es in Zukunft häufiger geben. In den Alpen ist es heute schon etwa zwei Grad wärmer als vor hundert Jahren – doppelt so viel wie im weltweiten Durchschnitt.', 'Unfortunately, yes. Heatwaves will be more frequent in future. In the Alps it\'s already about two degrees warmer than a hundred years ago – twice the global average. // Maalesef evet. Gelecekte sıcak hava dalgaları daha sık olacak. Alplerde bugün şimdiden yüz yıl öncesine göre yaklaşık iki derece daha sıcak – dünya ortalamasının iki katı. // Nažalost da. Toplotnih valova će u budućnosti biti češće. U Alpama je već sada oko dva stepena toplije nego prije sto godina – duplo više od svjetskog prosjeka.'],
      ['Moderator', 'Was bedeutet das für die Gletscher?', 'What does that mean for the glaciers? // Bu buzullar için ne anlama geliyor? // Šta to znači za glečere?'],
      ['Prof. Hofer', 'Die meisten österreichischen Gletscher werden bis 2050 wohl verschwunden sein. Das betrifft nicht nur den Tourismus, sondern auch das Trinkwasser und die Stromproduktion.', 'Most Austrian glaciers will probably have disappeared by 2050. That affects not only tourism but also drinking water and electricity production. // Avusturya buzullarının çoğu muhtemelen 2050\'ye kadar yok olmuş olacak. Bu sadece turizmi değil, içme suyunu ve elektrik üretimini de etkiliyor. // Većina austrijskih glečera vjerovatno će nestati do 2050. To ne pogađa samo turizam, nego i pitku vodu i proizvodnju struje.'],
      ['Moderator', 'Was kann jeder Einzelne tun?', 'What can each individual do? // Her birey ne yapabilir? // Šta svaki pojedinac može učiniti?'],
      ['Prof. Hofer', 'Am meisten bringen drei Dinge: weniger fliegen, weniger Fleisch essen und die Wohnung gut dämmen. Aber ehrlich gesagt: Ohne politische Entscheidungen werden wir das Problem nicht lösen.', 'Three things make the biggest difference: flying less, eating less meat and insulating your home well. But honestly: without political decisions we won\'t solve the problem. // En çok üç şey fayda sağlar: daha az uçmak, daha az et yemek ve evi iyi yalıtmak. Ama açıkçası: Siyasi kararlar olmadan sorunu çözemeyeceğiz. // Najviše donose tri stvari: manje letjeti, jesti manje mesa i dobro izolovati stan. Ali iskreno: bez političkih odluka nećemo riješiti problem.'],
    ]),
    x: [
      C('extended_listening', 'Wie viel wärmer ist es in den Alpen als vor hundert Jahren?', ['etwa zwei Grad', 'etwa ein halbes Grad', 'etwa fünf Grad'], 0),
      C('extended_listening', 'Welche drei Dinge empfiehlt Prof. Hofer?', ['weniger fliegen, weniger Fleisch, Wohnung dämmen', 'mehr Rad fahren, Müll trennen, Bio kaufen', 'Licht ausmachen, duschen statt baden, regional kaufen'], 0),
      C('speaker_intention', 'Was will Prof. Hofer mit dem letzten Satz sagen?', ['Die Politik muss auch handeln.', 'Einzelne können nichts tun.', 'Das Problem ist schon gelöst.'], 0),
      Z('listen_complete', 'Die meisten österreichischen Gletscher ___ bis 2050 wohl verschwunden ___.', [['werden'], ['sein']], null, { audio: 'Die meisten österreichischen Gletscher werden bis 2050 wohl verschwunden sein.' }),
    ],
  },
  7: {
    i: 'Energy and transport. // Enerji ve ulaşım. // Energija i saobraćaj.',
    v: [
      n('Strom', 'm', '(kein Plural)', 'electricity // elektrik // struja'),
      n('Ökostrom', 'm', '(kein Plural)', 'green electricity // yeşil elektrik // zelena struja'),
      n('Windkraft', 'f', '(kein Plural)', 'wind power // rüzgâr enerjisi // energija vjetra'),
      n('Solaranlage', 'f', 'die Solaranlagen', 'solar installation|solar panels // güneş enerjisi sistemi // solarni sistem'),
      n('Elektroauto', 'n', 'die Elektroautos', 'electric car // elektrikli araba // električni automobil'),
      n('Wärmepumpe', 'f', 'die Wärmepumpen', 'heat pump // ısı pompası // toplotna pumpa'),
      n('Verbrauch', 'm', '(kein Plural)', 'consumption // tüketim // potrošnja'),
      vb('sparen', 'spart|sparte|hat gespart', 'to save // tasarruf etmek // štedjeti'),
    ],
    r: 'energie oeffentliche-verkehrsmittel fahrrad',
    s: [
      s('Seit wir eine Wärmepumpe haben, ist unser Verbrauch deutlich gesunken.', 'Since we\'ve had a heat pump our consumption has dropped significantly. // Isı pompamız olduğundan beri tüketimimiz belirgin şekilde düştü. // Otkako imamo toplotnu pumpu, potrošnja nam je znatno pala.', 'Wärmepumpe'),
      s('Wir beziehen nur Ökostrom.', 'We only buy green electricity. // Sadece yeşil elektrik kullanıyoruz. // Koristimo samo zelenu struju.', 'Ökostrom'),
      s('Mit einer Solaranlage auf dem Dach kann man viel Geld sparen.', 'With solar panels on the roof you can save a lot of money. // Çatıda bir güneş enerjisi sistemiyle çok para tasarruf edilebilir. // Sa solarnim sistemom na krovu može se uštedjeti mnogo novca.', 'Solaranlage'),
    ],
    x: [
      M('word_matching', [['die Windkraft', 'wind power // rüzgâr enerjisi // energija vjetra'], ['die Wärmepumpe', 'heat pump // ısı pompası // toplotna pumpa'], ['der Verbrauch', 'consumption // tüketim // potrošnja'], ['der Ökostrom', 'green electricity // yeşil elektrik // zelena struja']]),
      K('word_categorization', [['erneuerbare Energie', ['Windkraft', 'Sonnenenergie', 'Wasserkraft']], ['fossile Energie', ['Kohle', 'Erdöl', 'Erdgas']]]),
      C('vocabulary_in_context', 'Ein ___ fährt ohne Benzin, aber man muss es regelmäßig aufladen.', ['Elektroauto', 'Wärmepumpe', 'Ökostrom'], 0),
    ],
  },
  8: {
    i: 'Recycling champions? Waste separation and the energy transition. // Geri dönüşüm şampiyonları mı? Çöp ayrıştırma ve enerji dönüşümü. // Šampioni reciklaže? Razdvajanje otpada i energetska tranzicija.',
    v: [n('Mülltrennung', 'f', '(kein Plural)', 'waste separation // çöp ayrıştırma // razdvajanje otpada'), n('Energiewende', 'f', '(kein Plural)', 'energy transition // enerji dönüşümü // energetska tranzicija'), n('Pfand', 'n', 'die Pfänder', 'deposit (on bottles) // depozito // kaucija (za boce)')],
    r: 'muell verpackung mehrweg',
    rd: rd('Mülltrennung und Energiewende', 'culture', `
Wer neu nach Deutschland kommt, steht oft ratlos vor vier oder fünf Mülltonnen: Gelb für Verpackungen, Blau für Papier, Braun für Bioabfall, Schwarz oder Grau für den Restmüll. Glas bringt man in Container – nach Farben getrennt: weiß, grün und braun. Und für Plastik- und Glasflaschen gibt es Pfand: Man bezahlt beim Kauf 8 bis 25 Cent extra und bekommt das Geld im Supermarkt zurück.

Deutschland gilt als Recycling-Weltmeister, und tatsächlich wird mehr als die Hälfte des Hausmülls recycelt. Kritiker weisen aber darauf hin, dass ein großer Teil des Plastikmülls exportiert oder verbrannt wird. Und pro Kopf produzieren die Deutschen mehr Verpackungsmüll als fast alle anderen in Europa.

Auch bei der Energie hat sich viel getan. Mit der „Energiewende“ hat Deutschland 2023 seine letzten Atomkraftwerke abgeschaltet. Heute stammt mehr als die Hälfte des Stroms aus erneuerbaren Quellen wie Wind und Sonne. Kohle wird aber immer noch verbrannt; der Ausstieg soll spätestens 2038 kommen.

Österreich bekommt den größten Teil seines Stroms aus Wasserkraft, und die Schweiz hat ebenfalls viele Wasserkraftwerke in den Alpen. In der Türkei und in Bosnien und Herzegowina spielt Kohle noch eine große Rolle, doch auch dort werden immer mehr Solaranlagen gebaut.`,
      [['ratlos', 'at a loss // çaresiz, ne yapacağını bilmeyen // bespomoćan'], ['der Restmüll', 'residual waste // diğer atıklar // ostali otpad'], ['hinweisen auf', 'to point out // dikkat çekmek // ukazati na'], ['das Atomkraftwerk', 'nuclear power plant // nükleer santral // nuklearna elektrana'], ['der Ausstieg', 'phase-out // aşamalı çıkış // izlazak, napuštanje']],
      [
        q('specific_information', 'In welche Tonne kommen Verpackungen?', ['in die gelbe', 'in die blaue', 'in die braune'], 0),
        TF('Deutschland hat seine Atomkraftwerke 2023 abgeschaltet.', true),
        q('mc_comprehension', 'Was kritisieren Kritiker?', ['Viel Plastikmüll wird exportiert oder verbrannt.', 'Es gibt zu wenige Mülltonnen.', 'Das Pfand ist zu niedrig.'], 0),
        q('specific_information', 'Woher bekommt Österreich den größten Teil seines Stroms?', ['aus Wasserkraft', 'aus Kohle', 'aus Atomkraft'], 0),
      ]),
    x: [
      K('word_categorization', [['gelbe Tonne', ['Joghurtbecher', 'Konservendose', 'Chipstüte']], ['blaue Tonne', ['Zeitung', 'Karton', 'Briefumschlag']], ['Biotonne', ['Kartoffelschalen', 'Kaffeesatz', 'Apfelrest']]]),
      W('open_question', 'How is waste handled in your home country? Compare with the German system (60–80 words). // Memleketinizde çöpler nasıl ayrıştırılıyor? Alman sistemiyle karşılaştırın (60–80 sözcük). // Kako se postupa s otpadom u vašoj zemlji? Uporedite s njemačkim sistemom (60–80 riječi).', 60, 80, ['grammar', 'coherence', 'task'],
        'In meiner Stadt in Bosnien gibt es meistens nur eine Mülltonne für alles. In einigen Vierteln stehen inzwischen Container für Plastik und Papier, aber viele Leute benutzen sie nicht. In Deutschland war die Mülltrennung für mich am Anfang kompliziert, aber jetzt finde ich sie sinnvoll. Ich denke, dass es auch in Bosnien in Zukunft mehr Recycling geben wird.', []),
    ],
  },
  9: {
    i: 'My environmental footprint. // Benim ekolojik ayak izim. // Moj ekološki otisak.',
    g: ['de-g-futur-i', 'Use Futur I for resolutions: Ich werde öfter mit dem Rad fahren. Ab nächstem Jahr werden wir keinen Wäschetrockner mehr benutzen. // Kararlar için Futur I kullanın: Ich werde öfter mit dem Rad fahren. // Za odluke koristite Futur I: Ich werde öfter mit dem Rad fahren.',
      [['Ich werde in Zukunft nur noch einmal im Jahr fliegen.', 'In future I will only fly once a year. // Gelecekte yılda sadece bir kez uçacağım. // Ubuduće ću letjeti samo jednom godišnje.']]],
    v: [n('Fußabdruck', 'm', 'die Fußabdrücke', 'footprint // ayak izi // otisak stopala'), vb('verzichten auf', 'verzichtet auf|verzichtete auf|hat verzichtet auf', 'to do without // -den vazgeçmek // odreći se', { id: 'verzichten-auf' })],
    r: 'strom sparen verbrauch nachhaltig',
    x: [
      P('presentation', { q: 'Present your environmental footprint for 1–2 minutes: transport, food, energy at home, shopping. Then say what you will change (Futur I). // 1–2 dakika ekolojik ayak izinizi anlatın: ulaşım, yemek, evde enerji, alışveriş. Sonra neyi değiştireceğinizi söyleyin (Futur I). // Predstavite svoj ekološki otisak 1–2 minute: prevoz, hrana, energija kod kuće, kupovina. Zatim recite šta ćete promijeniti (Futur I).', model: 'Mein ökologischer Fußabdruck ist leider nicht klein. Ich fahre jeden Tag 25 Kilometer mit dem Auto zur Arbeit, und wir fliegen jeden Sommer in die Türkei. Positiv ist, dass wir wenig Fleisch essen und unseren Müll trennen. Zu Hause haben wir schon LED-Lampen. In Zukunft werde ich zweimal pro Woche mit dem Zug zur Arbeit fahren. Außerdem werden wir im Sommer vielleicht mit dem Auto statt mit dem Flugzeug reisen – das wird zwar länger dauern, aber es wird bestimmt ein Abenteuer.' }),
      P('answer_spoken_question', { q: 'Auf was würden Sie für die Umwelt nie verzichten?', model: 'Auf mein Auto könnte ich verzichten, aber nicht auf Flüge zu meiner Familie. Die werde ich weiter besuchen.' }),
      I('sentence_transformation', 'Schreiben Sie als Vorsatz (Futur I): Ich kaufe weniger Kleidung.', ['Ich werde weniger Kleidung kaufen.']),
    ],
  },
  10: {
    i: 'Review: environment, Futur I for predictions and assumptions. // Tekrar: çevre, öngörü ve tahmin için Futur I. // Ponavljanje: okoliš, Futur I za prognoze i pretpostavke.',
    r: 'umwelt klimawandel nachhaltig umweltfreundlich verschwenden schuetzen duerre hitzewelle oekostrom waermepumpe muelltrennung pfand energiewende',
    x: [
      K('word_categorization', [['Vermutung', ['Das wird wohl der Wind sein.', 'Sie werden schon angekommen sein.', 'Er wird jetzt im Büro sein.']], ['Zukunft / Plan', ['Ich werde ab Januar vegan leben.', 'Bis 2050 wird es wärmer.', 'Wir werden das Dach dämmen.']]]),
      Z('multiple_blanks', 'Die Gletscher ___ immer kleiner werden. Tom ist nicht da – er ___ wohl krank sein. Ich verspreche: Ich ___ mehr Rad fahren.', [['werden'], ['wird'], ['werde']]),
      M('definition_matching', [['das Pfand', 'Geld, das man für leere Flaschen zurückbekommt'], ['die Dürre', 'lange Zeit ohne Regen'], ['nachhaltig', 'so, dass auch spätere Generationen gut leben können'], ['die Energiewende', 'der Weg von Kohle und Atom zu erneuerbarer Energie']]),
      W('essay', 'How will our cities look in 2050? Write a short text (100–120 words) with predictions (Futur I) about transport, energy and climate. // 2050\'de şehirlerimiz nasıl görünecek? Ulaşım, enerji ve iklim hakkında öngörüler (Futur I) içeren kısa bir metin yazın (100–120 sözcük). // Kako će izgledati naši gradovi 2050.? Napišite kratak tekst (100–120 riječi) s prognozama (Futur I) o saobraćaju, energiji i klimi.', 100, 120, ['grammar', 'coherence', 'structure', 'task'],
        'Ich glaube, dass unsere Städte im Jahr 2050 ganz anders aussehen werden. In den Zentren wird es kaum noch Autos geben. Die Menschen werden mit dem Fahrrad, mit Elektrobussen oder mit selbstfahrenden Taxis unterwegs sein. Auf fast allen Dächern werden Solaranlagen sein, und viele Häuser werden mit Wärmepumpen geheizt.\n\nGleichzeitig werden die Sommer heißer sein. Deshalb werden die Städte mehr Bäume und Parks brauchen, damit es in den Straßen nicht zu heiß wird. Vielleicht wird es auch öfter Überschwemmungen geben.\n\nIch hoffe, dass die Politik schnell genug handeln wird. Ob wir das Ziel erreichen werden, weiß heute aber niemand.',
        ['introduction // giriş // uvod', 'Futur I at least 5 times // en az 5 kez Futur I // Futur I bar 5 puta', 'transport, energy, climate // ulaşım, enerji, iklim // saobraćaj, energija, klima', 'conclusion // sonuç // zaključak']),
    ],
  },
};
