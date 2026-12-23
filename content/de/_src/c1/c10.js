const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Metaphor, euphemism, hyperbole: the terminology of rhetoric. // Metafor, örtmece, abartma: retoriğin terimleri. // Metafora, eufemizam, hiperbola: terminologija retorike.",
    v: [
      n('Metapher', 'f', 'die Metaphern', "metaphor // metafor, eğretileme // metafora"),
      n('Euphemismus', 'm', 'die Euphemismen', "euphemism // örtmece // eufemizam"),
      n('Hyperbel', 'f', 'die Hyperbeln', "hyperbole // abartma // hiperbola"),
      n('Stilmittel', 'n', 'die Stilmittel', "stylistic device // üslup aracı // stilsko sredstvo"),
      n('Konnotation', 'f', 'die Konnotationen', "connotation // yan anlam // konotacija"),
      w('abwertend', 'adjective', "pejorative, derogatory // aşağılayıcı // pogrdan|pejorativan"),
      n('Schlagwort', 'n', 'die Schlagwörter', "catchword, slogan // slogan, parola // parola|krilatica", { id: 'schlagwort-politik' }),
      n('Kampfbegriff', 'm', 'die Kampfbegriffe', "polemical term, buzzword used as a weapon // mücadele terimi // borbeni pojam"),
      n('Framing', 'n', '(kein Plural)', "framing // çerçeveleme // uokviravanje|framing"),
      n('Sprachbild', 'n', 'die Sprachbilder', "figure of speech, image // söz sanatı, imge // jezička slika"),
    ],
    r: 'ironie wortwahl',
    s: [
      s('„Flüchtlingswelle“ ist eine Metapher mit starker Konnotation: Sie erinnert an eine Naturkatastrophe.', "'Wave of refugees' is a metaphor with a strong connotation: it is reminiscent of a natural disaster. // 'Mülteci dalgası' güçlü yan anlamı olan bir metafordur: Bir doğal afeti çağrıştırır. // 'Talas izbjeglica' je metafora s jakom konotacijom: podsjeća na prirodnu katastrofu.", 'Konnotation'),
      s('Wer „Ich habe dir das schon tausendmal gesagt“ sagt, benutzt eine Hyperbel.', "Anyone who says 'I've told you a thousand times' is using hyperbole. // 'Sana bunu bin kere söyledim' diyen bir abartma kullanır. // Ko kaže 'Rekao sam ti to hiljadu puta' koristi hiperbolu.", 'Hyperbel'),
    ],
    x: [
      M('definition_matching', [['die Metapher', 'bildhafte Übertragung: „ein Meer von Lichtern“'], ['der Euphemismus', 'beschönigender Ausdruck: „freisetzen“ statt „entlassen“'], ['die Hyperbel', 'starke Übertreibung: „todmüde“'], ['die Konnotation', 'mitschwingende Bedeutung oder Wertung']]),
      K('word_categorization', [['Metapher', ['das Herz der Stadt', 'eine Flut von E-Mails']], ['Euphemismus', ['von uns gegangen', 'Preisanpassung']], ['Hyperbel', ['ich warte schon eine Ewigkeit', 'ein Berg von Arbeit']]]),
      C('vocabulary_in_context', 'Das Wort „Bürokratiemonster“ ist eindeutig ___ gemeint.', ['abwertend', 'aufwertend', 'abwesend'], 0),
    ],
  },
  2: {
    i: "Reading: words as weapons – how framing shapes political debates. // Okuma: silah olarak sözcükler – çerçevelemenin siyasi tartışmaları nasıl biçimlendirdiği. // Čitanje: riječi kao oružje – kako uokviravanje oblikuje političke rasprave.",
    v: [vb('suggerieren', 'suggeriert|suggerierte|hat suggeriert', "to suggest, imply // ima etmek, telkin etmek // sugerisati"), n('Deutungsrahmen', 'm', 'die Deutungsrahmen', "frame of interpretation // yorum çerçevesi // okvir tumačenja"), w('unterschwellig', 'adjective', "subliminal, subtle // örtük, bilinçaltı // podsvjesan|prikriven")],
    r: 'framing metapher konnotation kampfbegriff',
    rd: rd('Wörter als Waffen', 'essay', `
Ist es eine „Steuerlast“ oder ein „Steuerbeitrag“? Spricht man von „Klimawandel“ oder von „Klimakrise“? Die Wahl des Wortes scheint eine Frage des Geschmacks zu sein. Tatsächlich aber entscheidet sie oft darüber, wie wir einen Sachverhalt bewerten – noch bevor wir über Argumente nachgedacht haben.

Die Sprachwissenschaft spricht in diesem Zusammenhang von Framing. Ein Wort aktiviert einen Deutungsrahmen, also ein Bündel von Vorstellungen und Gefühlen. Wer von einer „Last“ spricht, suggeriert, dass Steuern etwas sind, das uns niederdrückt und von dem man befreit werden möchte. Wer von einem „Beitrag“ spricht, stellt dagegen die Gemeinschaft in den Vordergrund, zu der jeder etwas beisteuert. Beide Wörter beschreiben denselben Vorgang; ihre unterschwellige Botschaft ist jedoch eine andere.

Besonders wirksam sind Metaphern aus dem Bereich der Natur oder des Krieges. „Wellen“, „Fluten“ oder „Lawinen“ lassen Entwicklungen als unkontrollierbar erscheinen; „Kampf“, „Front“ und „Offensive“ machen aus politischen Gegnern Feinde. Solche Bilder sind nicht per se manipulativ – Sprache kommt ohne Metaphern kaum aus. Problematisch wird es, wenn ein Sprachbild eine bestimmte Wertung transportiert, ohne dass sie offen begründet wird.

Was folgt daraus? Ein Verbot bestimmter Wörter wäre weder möglich noch wünschenswert. Hilfreich ist vielmehr ein geschärftes Bewusstsein: Welches Bild steckt in diesem Begriff? Wer hat ihn eingeführt, und wem nützt er? Wer so fragt, lässt sich weniger leicht von Wörtern lenken – egal, aus welcher politischen Richtung sie kommen.`,
      [['niederdrücken', "to weigh down // ezmek, bastırmak // pritiskati|tištiti"], ['beisteuern', "to contribute // katkıda bulunmak // doprinijeti"], ['per se', "in itself // kendi başına // samo po sebi"], ['auskommen ohne', "to manage without // -sız idare etmek // proći bez"], ['lenken', "to steer, guide // yönlendirmek // usmjeravati"]],
      [
        q('main_idea', 'Was ist die Hauptthese des Essays?', ['Wortwahl aktiviert Deutungsrahmen und beeinflusst unsere Bewertung; man sollte sich dessen bewusst sein.', 'Bestimmte politische Wörter sollten verboten werden.', 'Metaphern sind immer manipulativ.'], 0),
        q('specific_information', 'Was suggeriert das Wort „Steuerlast“ laut Text?', ['dass Steuern etwas Bedrückendes sind, von dem man befreit werden möchte', 'dass Steuern ein Beitrag zur Gemeinschaft sind', 'dass Steuern gerecht sind'], 0),
        q('mc_comprehension', 'Welche Wirkung haben Kriegsmetaphern in der Politik?', ['Sie machen aus Gegnern Feinde.', 'Sie beruhigen die Debatte.', 'Sie machen Texte kürzer.'], 0),
        TF('Der Autor hält Metaphern grundsätzlich für manipulativ.', false),
        q('contextual_vocabulary', '„unterschwellige Botschaft“ meint eine Botschaft, die …', ['nicht offen ausgesprochen, aber mitgeteilt wird', 'besonders laut ist', 'falsch ist'], 0),
      ]),
    x: [
      W('open_question', "Choose a pair of words for the same thing (e.g. Steuerlast/Steuerbeitrag, Sparpaket/Kürzungspaket, Klimawandel/Klimakrise). In 60–90 words explain which frame each word activates. Stay neutral – do not take a political side. // Aynı şeyi anlatan bir sözcük çifti seçin ve her birinin hangi çerçeveyi etkinleştirdiğini 60–90 sözcükte açıklayın. Tarafsız kalın. // Izaberite par riječi za istu stvar i u 60–90 riječi objasnite koji okvir svaka aktivira. Ostanite neutralni.", 60, 90, ['task', 'vocabulary', 'clarity'],
        'Die Begriffe „Sparpaket“ und „Kürzungspaket“ bezeichnen dieselben Maßnahmen, aktivieren aber unterschiedliche Deutungsrahmen. „Sparen“ ist positiv besetzt: Es erinnert an vernünftiges Haushalten und Vorsorge. Wer von einem Sparpaket spricht, stellt die Maßnahmen als verantwortungsvoll dar. „Kürzen“ dagegen lenkt den Blick auf diejenigen, denen etwas weggenommen wird. Der Begriff suggeriert Verlust. Welches Wort man wählt, hängt oft davon ab, ob man die Maßnahmen verteidigen oder kritisieren möchte.',
        ["two frames explained // iki çerçeve açıklandı // objašnjena dva okvira", "neutral tone // tarafsız ton // neutralan ton"]),
    ],
  },
  3: {
    i: "Registers: versterben – sterben – den Löffel abgeben. // Dil düzeyleri: versterben – sterben – den Löffel abgeben. // Registri: versterben – sterben – den Löffel abgeben.",
    g: ['de-g-stylistic-registers', "Four levels: gehoben (versterben, speisen), neutral (sterben, essen), umgangssprachlich (draufgehen, futtern), salopp/derb (den Löffel abgeben). // Dört düzey. // Četiri nivoa.",
      [['Die Gäste werden gebeten, im Foyer zu speisen.', "Guests are kindly asked to dine in the foyer. // Konukların fuayede yemek yemeleri rica olunur. // Gosti se mole da objeduju u foajeu."]]],
    v: [w('gehoben', 'adjective', "elevated (register) // üst düzey (dil) // uzvišen (registar)"), w('salopp', 'adjective', "slangy, casual // laubali, argo // ležeran|žargonski"), vb('versterben', 'verstirbt|verstarb|ist verstorben', "to pass away // vefat etmek // preminuti", { reg: 'formal' })],
    s: [s('Er verstarb im Alter von 92 Jahren in seiner Heimatstadt.', "He passed away at the age of 92 in his hometown. // 92 yaşında memleketinde vefat etti. // Preminuo je u 92. godini u svom rodnom gradu.", 'verstarb')],
    x: [
      O('sentence_ordering', 'Ordnen Sie von gehoben nach salopp.', 'entschlafen || versterben || sterben || draufgehen || den Löffel abgeben', { unit: 'word' }),
      C('synonym_selection', 'Gehobenes Synonym für „wohnen“:', ['residieren', 'hausen', 'pennen'], 0),
      C('vocabulary_in_context', 'In einer Hotelbroschüre: „Im Restaurant können Sie in elegantem Ambiente ___.“', ['speisen', 'futtern', 'mampfen'], 0),
      K('word_categorization', [['gehoben', ['sich begeben', 'erwerben', 'erhalten']], ['umgangssprachlich', ['abhauen', 'kriegen', 'sich was holen']]]),
    ],
  },
  4: {
    i: "Listening: a (fictional) TV debate between two mayoral candidates – rhetoric under the microscope. // Dinleme: iki belediye başkanı adayı arasında (kurgusal) bir televizyon tartışması. // Slušanje: (izmišljeni) TV duel dvoje kandidata za gradonačelnika.",
    v: [n('TV-Duell', 'n', 'die TV-Duelle', "televised debate // televizyon düellosu // TV duel"), vb('kontern', 'kontert|konterte|hat gekontert', "to counter, retort // karşılık vermek // uzvratiti|kontrirati"), n('Totschlagargument', 'n', 'die Totschlagargumente', "conversation-stopper argument // tartışmayı kesen argüman // argument koji guši raspravu")],
    r: 'framing metapher hyperbel',
    d: dl("Das TV-Duell // Televizyon düellosu // TV duel", "Two (fictional) candidates for mayor debate public transport in a regional TV studio. // İki (kurgusal) belediye başkanı adayı bölgesel bir TV stüdyosunda toplu taşımayı tartışıyor. // Dvoje (izmišljenih) kandidata za gradonačelnika raspravljaju o javnom prevozu u regionalnom TV studiju.", [
      ['Moderatorin', 'Frau Arnold, Sie wollen die Ticketpreise im Nahverkehr halbieren. Wie soll das finanziert werden?', "Ms Arnold, you want to halve fares on local transport. How is that to be financed? // Arnold Hanım, toplu taşıma bilet fiyatlarını yarıya indirmek istiyorsunuz. Bu nasıl finanse edilecek? // Gospođo Arnold, želite prepoloviti cijene karata u gradskom prevozu. Kako će se to finansirati?"],
      ['Frau Arnold', 'Ganz einfach: Wir investieren in die Zukunft statt in Prestigeprojekte. Jeder Euro, der in Busse fließt, ist ein Euro für saubere Luft, für weniger Staus, für mehr Lebensqualität.', "Quite simple: we invest in the future instead of prestige projects. Every euro that flows into buses is a euro for clean air, for fewer traffic jams, for a better quality of life. // Çok basit: Gösteriş projeleri yerine geleceğe yatırım yapıyoruz. Otobüslere akan her euro temiz hava, daha az trafik ve daha yüksek yaşam kalitesi için bir eurodur. // Sasvim jednostavno: ulažemo u budućnost umjesto u prestižne projekte. Svaki euro koji ide u autobuse je euro za čist zrak, za manje gužvi, za bolji kvalitet života."],
      ['Herr Brandt', 'Das klingt schön, aber „ganz einfach“ ist hier gar nichts. Sie sagen nicht, welche Projekte Sie streichen wollen. Mit Verlaub: Das ist Politik nach dem Prinzip Wunschzettel.', "That sounds nice, but nothing here is 'quite simple'. You don't say which projects you want to cut. With respect: that's wish-list politics. // Kulağa hoş geliyor ama burada hiçbir şey 'çok basit' değil. Hangi projeleri iptal etmek istediğinizi söylemiyorsunuz. Affınıza sığınarak: Bu, dilek listesi siyaseti. // To zvuči lijepo, ali ovdje ništa nije 'sasvim jednostavno'. Ne kažete koje projekte želite ukinuti. Uz dužno poštovanje: to je politika po principu liste želja."],
      ['Frau Arnold', 'Herr Brandt, wer immer nur Bedenken trägt, hat noch nie eine Stadt nach vorn gebracht.', "Mr Brandt, those who only ever raise concerns have never moved a city forward. // Bay Brandt, sürekli kaygı dile getirenler hiçbir şehri ileri taşımamıştır. // Gospodine Brandt, ko uvijek samo izražava sumnje, nikad nije unaprijedio nijedan grad."],
      ['Herr Brandt', 'Und wer keine Zahlen nennt, wird sie spätestens nach der Wahl auch nicht finden. Ich sage Ihnen konkret: Wir bauen zuerst zwei neue Buslinien in die Randbezirke – finanziert aus der Parkraumbewirtschaftung.', "And those who don't name figures won't find them after the election either. I'll tell you concretely: we'll first build two new bus lines to the outer districts – financed from parking management. // Rakam söylemeyen seçimden sonra da onları bulamaz. Size somut söyleyeyim: Önce kenar mahallelere iki yeni otobüs hattı açacağız – park yönetiminden finanse edilecek. // A ko ne navodi brojke, neće ih naći ni nakon izbora. Kažem vam konkretno: prvo uvodimo dvije nove autobuske linije prema rubnim dijelovima – finansirane iz naplate parkinga."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was kritisiert Herr Brandt an Frau Arnolds Vorschlag?', ['Sie nennt keine konkreten Projekte, die gestrichen werden sollen.', 'Sie will die Preise erhöhen.', 'Sie lehnt Busse ab.'], 0),
      C('speaker_intention', 'Welches Stilmittel nutzt Frau Arnold in „für saubere Luft, für weniger Staus, für mehr Lebensqualität“?', ['Trikolon mit Anapher', 'Euphemismus', 'Ironie'], 0),
      C('speaker_intention', 'Was ist „Wer immer nur Bedenken trägt, hat noch nie eine Stadt nach vorn gebracht“?', ['ein Totschlagargument, das die Kritik pauschal abwertet, statt sie zu beantworten', 'eine Zahl', 'ein Kompromissangebot'], 0),
      C('dialogue_comprehension', 'Wie kontert Herr Brandt am Ende?', ['mit einem konkreten Vorschlag und einer Finanzierungsquelle', 'mit einer Beleidigung', 'mit einer rhetorischen Frage ohne Inhalt'], 0),
    ],
  },
  5: {
    i: "Shifting register: Ich hab keinen Bock → Ich verspüre wenig Neigung. // Düzey değiştirmek: Ich hab keinen Bock → Ich verspüre wenig Neigung. // Promjena registra: Ich hab keinen Bock → Ich verspüre wenig Neigung.",
    g: ['de-g-stylistic-registers', "Moving up: full forms, genitive, Präteritum, formal vocabulary; moving down: contractions, Perfekt, colloquial words. // Yukarı: tam biçimler, genitif; aşağı: kısaltmalar, Perfekt. // Gore: puni oblici, genitiv; dolje: skraćenice, Perfekt.",
      [['Kannste mir mal helfen? → Könnten Sie mir bitte behilflich sein?', "Can you give me a hand? → Could you please assist me? // Bana bir yardım eder misin? → Bana yardımcı olabilir misiniz lütfen? // Možeš mi pomoći? → Biste li mi, molim, mogli pomoći?"]]],
    v: [n('Neigung', 'f', 'die Neigungen', "inclination // eğilim, istek // sklonost|naklonost", { id: 'neigung-lust' }), vb('verspüren', 'verspürt|verspürte|hat verspürt', "to feel (a desire) // hissetmek // osjećati", { reg: 'formal' }), w('behilflich sein', 'phrase', "to be of assistance // yardımcı olmak // biti od pomoći", { reg: 'formal' })],
    x: [
      I('sentence_transformation', 'Formell: Kannst du mir mal sagen, wo das Büro ist?', ['Können Sie mir bitte sagen, wo das Büro ist?', 'Könnten Sie mir bitte sagen, wo sich das Büro befindet?', 'Könnten Sie mir bitte sagen, wo das Büro ist?']),
      I('sentence_transformation', 'Umgangssprachlich: Ich habe heute keine Zeit, weil ich arbeiten muss.', ['Ich hab heut keine Zeit, ich muss arbeiten.', 'Ich hab heute keine Zeit, weil ich arbeiten muss.', 'Hab heut keine Zeit, muss arbeiten.']),
      C('correct_sentence_selection', 'Welche Version passt in einen Bewerbungsbrief?', ['Ich würde mich freuen, Sie in einem persönlichen Gespräch kennenzulernen.', 'Wär cool, wenn wir uns mal treffen.', 'Ich verspüre große Neigung, Ihnen meine Aufwartung zu machen.'], 0),
      W('text_correction', "Rewrite the message to a lecturer in a neutral, polite register. // Bir öğretim görevlisine yazılan mesajı nötr ve kibar bir düzeyde yeniden yazın. // Prepišite poruku predavaču neutralnim, učtivim registrom.", 25, 50, ['formality', 'grammar'],
        'Sehr geehrte Frau Dr. Wolf,\nleider kann ich morgen nicht am Seminar teilnehmen, da ich krank bin. Könnten Sie mir bitte die Folien schicken? Vielen Dank im Voraus.\nMit freundlichen Grüßen\nLina Becker',
        ["formal greeting and closing // resmî hitap ve kapanış // formalni pozdrav i završetak", "no slang // argo yok // bez žargona"],
        { source: 'Hi Frau Wolf, kann morgen nicht kommen, bin krank. Schicken Sie mir die Folien? Danke, Lina' }),
    ],
  },
  6: {
    i: "Glossing over and concealing: euphemisms in business and politics. // Örtbas etmek ve perdelemek: iş dünyasında ve siyasette örtmeceler. // Uljepšavanje i prikrivanje: eufemizmi u biznisu i politici.",
    v: [
      vb('beschönigen', 'beschönigt|beschönigte|hat beschönigt', "to gloss over, whitewash // güzelleştirmek, örtbas etmek // uljepšati|prikriti"),
      n('Schönfärberei', 'f', '(kein Plural)', "whitewashing // pembe tablo çizme // uljepšavanje stvarnosti"),
      vb('freisetzen', 'setzt frei|setzte frei|hat freigesetzt', "to release; (euph.) to lay off // serbest bırakmak; (örtmece) işten çıkarmak // osloboditi; (eufem.) otpustiti", { id: 'freisetzen-personal' }),
      n('Nullwachstum', 'n', '(kein Plural)', "zero growth // sıfır büyüme // nulti rast"),
      n('Preisanpassung', 'f', 'die Preisanpassungen', "price adjustment (euph. for increase) // fiyat ayarlaması // usklađivanje cijena"),
      w('sozialverträglich', 'adjective', "socially acceptable // sosyal açıdan katlanılabilir // socijalno prihvatljiv"),
      n('Kollateralschaden', 'm', 'die Kollateralschäden', "collateral damage // yan hasar // kolateralna šteta"),
      w('unter den Teppich kehren', 'phrase', "to sweep under the carpet // halının altına süpürmek // gurnuti pod tepih"),
    ],
    s: [
      s('Im Geschäftsbericht ist von „sozialverträglichem Personalabbau“ die Rede – gemeint sind 300 Entlassungen.', "The annual report speaks of 'socially acceptable staff reductions' – what is meant is 300 redundancies. // Faaliyet raporunda 'sosyal açıdan katlanılabilir personel azaltımından' söz ediliyor – kastedilen 300 kişinin işten çıkarılması. // U godišnjem izvještaju govori se o 'socijalno prihvatljivom smanjenju osoblja' – misli se na 300 otkaza.", 'sozialverträglichem'),
      s('Die Firma spricht von einer Preisanpassung, die Kunden nennen es eine Preiserhöhung.', "The company talks of a price adjustment; the customers call it a price increase. // Şirket fiyat ayarlamasından söz ediyor, müşteriler buna zam diyor. // Firma govori o usklađivanju cijena, kupci to zovu poskupljenjem.", 'Preisanpassung'),
    ],
    x: [
      M('word_matching', [['Preisanpassung', 'Preiserhöhung'], ['Mitarbeiter freisetzen', 'Mitarbeiter entlassen'], ['negatives Wachstum', 'Schrumpfung'], ['Kollateralschaden', 'nicht beabsichtigte Opfer oder Schäden']]),
      C('synonym_selection', '„etwas unter den Teppich kehren“ bedeutet:', ['ein Problem verheimlichen', 'gründlich aufräumen', 'etwas öffentlich machen'], 0),
      C('vocabulary_in_context', 'Der Bericht ist reine ___: Die Verluste werden kaum erwähnt.', ['Schönfärberei', 'Schönheitspflege', 'Schönschrift'], 0),
      I('sentence_transformation', 'Sagen Sie es direkt (ohne Euphemismus): Wir müssen uns von 50 Mitarbeitenden trennen.', ['Wir müssen 50 Mitarbeitende entlassen.', 'Wir müssen 50 Mitarbeitenden kündigen.', 'Wir entlassen 50 Mitarbeitende.']),
    ],
  },
  7: {
    i: "Dialogue: Convince me! Two friends test rhetorical strategies on each other. // Diyalog: İkna et beni! İki arkadaş retorik stratejileri birbirleri üzerinde deniyor. // Dijalog: Uvjeri me! Dvoje prijatelja isprobava retoričke strategije jedno na drugom.",
    v: [n('Überredung', 'f', '(kein Plural)', "persuasion (by pressure), talking someone into sth. // kandırma, ikna // nagovaranje"), w('stichhaltig', 'adjective', "sound, valid (argument) // sağlam, geçerli // čvrst|valjan (argument)")],
    r: 'totschlagargument hyperbel suggerieren',
    d: dl("Überzeug mich! // İkna et beni! // Uvjeri me!", "Jonas wants his flatmate Amira to join him on a cycling holiday instead of a beach trip (fictional). // Jonas ev arkadaşı Amira'yı plaj tatili yerine bisiklet tatiline ikna etmek istiyor (kurgusal). // Jonas želi nagovoriti cimericu Amiru na biciklistički odmor umjesto na plažu (izmišljeno).", [
      ['Jonas', 'Amira, stell dir vor: Sonnenaufgang über der Donau, frische Luft, kein Stau, keine Massen. Willst du wirklich wieder zwei Wochen auf einem überfüllten Strand liegen?', "Amira, imagine: sunrise over the Danube, fresh air, no traffic jams, no crowds. Do you really want to lie on an overcrowded beach for two weeks again? // Amira, düşünsene: Tuna üzerinde gün doğumu, temiz hava, trafik yok, kalabalık yok. Gerçekten yine iki hafta tıklım tıklım bir plajda yatmak mı istiyorsun? // Amira, zamisli: izlazak sunca iznad Dunava, svjež zrak, bez gužvi, bez masa. Želiš li stvarno opet dvije sedmice ležati na prepunoj plaži?"],
      ['Amira', 'Netter Versuch. Rhetorische Frage plus Wunschbild. Aber du hast vergessen zu erwähnen, dass es jeden Tag achtzig Kilometer sind.', "Nice try. Rhetorical question plus a dream image. But you forgot to mention that it's eighty kilometres every day. // Güzel deneme. Retorik soru artı hayal tablosu. Ama her gün seksen kilometre olduğunu söylemeyi unuttun. // Lijep pokušaj. Retoričko pitanje plus slika iz snova. Ali zaboravio si spomenuti da je to svaki dan osamdeset kilometara."],
      ['Jonas', 'Achtzig Kilometer sind doch nichts! Das schafft jedes Kind.', "Eighty kilometres is nothing! Any child can manage that. // Seksen kilometre hiçbir şey! Bunu her çocuk yapar. // Osamdeset kilometara nije ništa! To može svako dijete."],
      ['Amira', 'Jetzt übertreibst du. Das ist keine Argumentation, das ist Überredung. Gib mir einen stichhaltigen Grund.', "Now you're exaggerating. That's not arguing, that's talking me into it. Give me a sound reason. // Şimdi abartıyorsun. Bu argüman değil, kandırma. Bana sağlam bir neden söyle. // Sad pretjeruješ. To nije argumentacija, to je nagovaranje. Daj mi valjan razlog."],
      ['Jonas', 'Okay, ehrlich: Wir können die Etappen kürzer machen, mit Gepäcktransport. Es ist günstiger als der Flug, und du wolltest doch mehr Sport machen.', "Okay, honestly: we can make the stages shorter, with luggage transport. It's cheaper than the flight, and you did want to do more sport. // Tamam, dürüst olayım: Etapları bagaj taşımalı ve daha kısa yapabiliriz. Uçaktan daha ucuz, hem sen daha çok spor yapmak istiyordun. // Dobro, iskreno: etape možemo skratiti, s prevozom prtljaga. Jeftinije je od leta, a ti si htjela više se baviti sportom."],
      ['Amira', 'Siehst du – das überzeugt mich schon eher. Sachargumente statt Hyperbeln.', "You see – that's more convincing. Factual arguments instead of hyperbole. // Gördün mü – bu beni daha çok ikna ediyor. Abartma yerine somut argümanlar. // Vidiš – to me već više uvjerava. Činjenični argumenti umjesto hiperbola."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was verschweigt Jonas zuerst?', ['dass man jeden Tag achtzig Kilometer fahren muss', 'dass die Reise teuer ist', 'dass es regnen wird'], 0),
      C('dialogue_comprehension', 'Welche Argumente überzeugen Amira schließlich eher?', ['kürzere Etappen, Gepäcktransport, niedrigere Kosten, mehr Sport', 'Sonnenaufgang und frische Luft', 'dass es jedes Kind schafft'], 0),
      C('speaker_intention', 'Warum sagt Amira „Das ist keine Argumentation, das ist Überredung“?', ['Jonas nutzt Übertreibung und Druck statt überprüfbarer Gründe.', 'Jonas spricht zu leise.', 'Amira will nicht verreisen.'], 0),
      R('roleplay', "Convince a colleague to switch the team meeting from Monday 8 a.m. to Tuesday 10 a.m. Use one rhetorical device, but then give at least two factual arguments. // Bir meslektaşınızı ekip toplantısını pazartesi 8'den salı 10'a almaya ikna edin. Bir retorik araç, ardından en az iki somut argüman kullanın. // Uvjerite kolegu da pomjeri timski sastanak s ponedjeljka u 8 na utorak u 10. Upotrijebite jedno retoričko sredstvo, a zatim barem dva činjenična argumenta.", [
        ['Kollege', 'Warum sollten wir das Meeting verlegen? Montag um acht war doch immer so.', "Why should we move the meeting? It's always been Monday at eight. // Toplantıyı neden taşıyalım? Hep pazartesi sekizde oldu. // Zašto da pomjerimo sastanak? Uvijek je bio u ponedjeljak u osam."],
        LT(['Ganz ehrlich: Wer ist montags um acht schon richtig wach? Im Ernst – am Dienstag liegen die Wochenzahlen vor, und die Kollegen mit Kindern müssten nicht mehr hetzen.', 'Weil ich das so will.', 'Das ist einfach besser, Punkt.'], 0),
        ['Kollege', 'Hm, die Zahlen am Dienstag wären tatsächlich ein Vorteil.', "Hm, having the figures on Tuesday would actually be an advantage. // Hmm, salı günü rakamların hazır olması gerçekten bir avantaj olurdu. // Hm, brojke u utorak bi zaista bile prednost."],
        LT(['Eben. Wir könnten es vier Wochen testen und dann gemeinsam entscheiden.', 'Also machen wir das jetzt so, egal was die anderen sagen.', 'Siehst du, ich habe immer recht.'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: the 'Non-word of the Year' and critical reflection on language. // Kültür: 'Yılın kötü sözcüğü' ve dil eleştirisi. // Kultura: 'Ne-riječ godine' i kritika jezika.",
    c: "Since 1991 a jury of language experts in Germany has chosen an 'Unwort des Jahres' – a term that, in its view, violates human dignity or democratic principles, or is euphemistic or misleading. // 1991'den beri Almanya'da dil uzmanlarından oluşan bir jüri 'Yılın kötü sözcüğünü' seçiyor. // Od 1991. žiri jezičkih stručnjaka u Njemačkoj bira 'ne-riječ godine'.",
    v: [n('Unwort', 'n', 'die Unwörter', "non-word, objectionable term // kötü sözcük, sakıncalı terim // ne-riječ|neprihvatljiv izraz"), n('Sprachkritik', 'f', '(kein Plural)', "language criticism // dil eleştirisi // kritika jezika"), w('menschenverachtend', 'adjective', "inhumane, contemptuous of human beings // insanı hor gören // nehuman|preziran prema ljudima")],
    rd: rd('Das Unwort des Jahres', 'culture', `
Jedes Jahr im Januar wird in Deutschland das „Unwort des Jahres“ bekannt gegeben. Die sprachkritische Aktion wurde 1991 von dem Sprachwissenschaftler Horst Dieter Schlosser ins Leben gerufen. Seitdem wählt eine unabhängige Jury, die überwiegend aus Sprachwissenschaftlerinnen und Sprachwissenschaftlern besteht, aus Vorschlägen der Bevölkerung einen Begriff aus dem öffentlichen Sprachgebrauch des Vorjahres aus.

Gerügt werden Wörter und Formulierungen, die nach Auffassung der Jury gegen die Menschenwürde oder gegen Prinzipien der Demokratie verstoßen, die gesellschaftliche Gruppen diskriminieren oder die euphemistisch, verschleiernd oder irreführend sind. Zu den gewählten Begriffen gehörten etwa „Lügenpresse“ (2014) oder „alternative Fakten“ (2017).

Die Aktion ist nicht unumstritten. Befürworter schätzen, dass sie eine öffentliche Debatte darüber anstößt, wie Sprache Wirklichkeit formt und wie mit Worten Menschen herabgesetzt werden können. Kritiker werfen der Jury vor, ihre Auswahl sei mitunter politisch einseitig, und halten es für problematisch, wenn eine kleine Gruppe festlegt, welche Wörter „unerwünscht“ sind. Die Jury betont ihrerseits, es gehe nicht um Verbote, sondern um Sprachbewusstsein.

Unabhängig davon, wie man zu der Aktion steht: Sie zeigt, dass die Frage nach dem richtigen Wort in Deutschland eine lange Tradition der Sprachkritik hat – und dass sich viele Menschen für diese Frage interessieren.`,
      [['ins Leben rufen', "to found, launch // hayata geçirmek // pokrenuti|osnovati"], ['rügen', "to reprimand, censure // kınamak // ukoriti"], ['verstoßen gegen', "to violate // ihlal etmek // kršiti"], ['herabsetzen', "to disparage, belittle // küçük düşürmek // omalovažavati"], ['einseitig', "one-sided // tek yanlı // jednostran"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['die Aktion „Unwort des Jahres“, ihre Kriterien und die Kritik daran', 'ein Verbot bestimmter Wörter', 'die Geschichte des Dudens'], 0),
        q('specific_information', 'Wer wählt das Unwort aus?', ['eine unabhängige Jury, überwiegend aus Sprachwissenschaftlern', 'der Bundestag', 'eine Zeitung'], 0),
        q('mc_comprehension', 'Was werfen Kritiker der Jury vor?', ['Die Auswahl sei mitunter politisch einseitig.', 'Sie wähle zu viele Wörter.', 'Sie arbeite zu langsam.'], 0),
        TF('Laut Jury geht es bei der Aktion um das Verbot von Wörtern.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Gibt es in Ihrem Land Wörter, die öffentlich als problematisch diskutiert werden? Halten Sie eine Aktion wie das „Unwort des Jahres“ für sinnvoll?', model: 'Auch in meinem Land wird über Wörter diskutiert, zum Beispiel darüber, wie Medien über bestimmte Gruppen sprechen. Eine Aktion wie das Unwort des Jahres finde ich grundsätzlich sinnvoll, weil sie zum Nachdenken anregt. Allerdings verstehe ich die Kritik: Eine kleine Jury sollte nicht den Eindruck erwecken, sie könne bestimmen, was man sagen darf.' }),
    ],
  },
  9: {
    i: "Writing: analysing a speech – structure, devices, register, effect. // Yazma: bir konuşmayı çözümlemek – yapı, araçlar, düzey, etki. // Pisanje: analiza govora – struktura, sredstva, registar, učinak.",
    g: ['de-g-stylistic-registers', "A speech analysis is written in a neutral academic register: present tense, Konjunktiv I for the speaker's claims, technical terms for devices (Trikolon, Euphemismus). // Konuşma analizi nötr akademik düzeyde yazılır. // Analiza govora piše se neutralnim akademskim registrom.",
      [['Die Rednerin bedient sich zahlreicher Metaphern aus dem Bereich der Natur.', "The speaker makes use of numerous metaphors from the domain of nature. // Konuşmacı doğa alanından çok sayıda metafor kullanıyor. // Govornica se služi brojnim metaforama iz područja prirode."]]],
    v: [n('Redeanalyse', 'f', 'die Redeanalysen', "speech analysis // konuşma analizi // analiza govora"), w('sich bedienen', 'phrase', "to make use of (+ gen.) // yararlanmak // služiti se", { reg: 'formal' })],
    r: 'stilmittel metapher euphemismus hyperbel konnotation framing trikolon anapher',
    x: [
      W('essay', "Analyse the mayor's speech from lesson 2 of chapter 9 or the TV debate from lesson 4 (fictional texts) in 180–230 words: situation and aim, structure, at least four rhetorical devices with examples and their effect, register, overall assessment. Use the academic register and Konjunktiv I where you report claims. // 9. bölüm 2. dersteki belediye başkanı konuşmasını ya da 4. dersteki TV tartışmasını 180–230 sözcükte çözümleyin. // Analizirajte govor gradonačelnice iz 9. poglavlja (lekcija 2) ili TV duel iz lekcije 4 u 180–230 riječi.", 180, 230, ['structure', 'vocabulary', 'coherence', 'grammar', 'task'],
        'Die Rede der (fiktiven) Bürgermeisterin Hanna Rauch wurde anlässlich der Wiedereröffnung der Stadtbibliothek gehalten. Ziel ist es, die Investition zu rechtfertigen und die Bibliothek als sozialen Ort aufzuwerten.\n\nDie Rede beginnt mit einer Gegenüberstellung von Vergangenheit und Gegenwart: Das frühere Gebäude wird durch eine Aufzählung von Mängeln beschrieben, das heutige durch das Trikolon „zum Lesen, zum Lernen, zum Leben“, das durch die Alliteration besonders einprägsam wirkt.\n\nIm Mittelteil greift die Rednerin die Kritik auf, man brauche im digitalen Zeitalter keine Bibliotheken mehr. Sie antwortet mit einer rhetorischen Frage, die die Zuhörenden selbst beantworten sollen, und nennt dabei drei konkrete Personengruppen. Den Höhepunkt bildet die Antithese „Nicht das Buch macht die Bibliothek aus, sondern die Menschen“.\n\nDas Register ist gehoben, aber nicht distanziert; die direkte Anrede „Liebe Bürgerinnen und Bürger“ schafft Nähe.\n\nInsgesamt handelt es sich um eine kurze, wirkungsvoll gebaute Rede. Kritisch ließe sich anmerken, dass sie auf konkrete Zahlen verzichtet und eher emotional als argumentativ überzeugt.',
        ["situation and aim // durum ve amaç // situacija i cilj", "4+ devices with quotation and effect // alıntı ve etkiyle 4+ araç // 4+ sredstva s citatom i učinkom", "academic register // akademik düzey // akademski registar", "own assessment at the end // sonda kendi değerlendirmeniz // vlastita ocjena na kraju"]),
    ],
  },
  10: {
    i: "Review: rhetoric, framing and stylistic registers. // Tekrar: retorik, çerçeveleme ve üslup düzeyleri. // Ponavljanje: retorika, uokviravanje i stilski registri.",
    g: ['de-g-stylistic-registers', "Register = vocabulary + grammar + tone. A word's level and connotation shape how a text is received. // Düzey = sözcük + dilbilgisi + ton. // Registar = leksika + gramatika + ton.",
      [['Wir bitten um Ihr Verständnis. – Sorry, geht grad nicht anders.', "We ask for your understanding. – Sorry, there's no other way right now. // Anlayışınızı rica ederiz. – Kusura bakma, şu an başka türlü olmuyor. // Molimo za razumijevanje. – Sori, trenutno ne ide drugačije."]]],
    r: 'metapher euphemismus hyperbel konnotation abwertend framing suggerieren unterschwellig gehoben salopp versterben verspueren beschoenigen schoenfaerberei preisanpassung unwort stichhaltig',
    x: [
      K('word_categorization', [['Euphemismus', ['Preisanpassung', 'Personal freisetzen', 'von uns gegangen']], ['Hyperbel', ['tausendmal gesagt', 'ein Meer von Arbeit', 'todmüde']], ['abwertender Ausdruck', ['Bürokratiemonster', 'Gutmensch', 'Schmarotzer']]]),
      I('sentence_transformation', 'Gehoben: Wir gehen jetzt essen.', ['Wir begeben uns nun zum Essen.', 'Wir begeben uns jetzt zum Speisen.', 'Wir werden nun speisen.', 'Wir begeben uns nun zu Tisch.']),
      C('multiple_choice_translation', 'etwas beschönigen', ["to gloss over something // bir şeyi güzelleştirip örtbas etmek // uljepšati nešto", "to decorate something // bir şeyi süslemek // ukrasiti nešto", "to praise something // bir şeyi övmek // pohvaliti nešto"], 0),
      Z('multiple_blanks', 'Statt von „Entlassungen“ spricht die Firma von „___“. Diese ___ soll die Folgen verschleiern.', [['Freisetzungen', ['Freisetzungen', 'Festsetzungen', 'Fortsetzungen']], ['Schönfärberei', ['Schönfärberei', 'Hyperbel', 'Laudatio']]]),
      I('translate_sentence', "That is not an argument, that is a conversation-stopper. // Bu bir argüman değil, tartışmayı kesen bir laf. // To nije argument, to je argument koji guši raspravu.", ['Das ist kein Argument, das ist ein Totschlagargument.']),
    ],
  },
};
