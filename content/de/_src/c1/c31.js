const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Types of arguments: facts, authority, analogy. // Argüman türleri. // Vrste argumenata.",
    v: [
      n('Faktenargument', 'n', 'die Faktenargumente', "argument from facts // olgusal argüman // činjenični argument"),
      n('Autoritätsargument', 'n', 'die Autoritätsargumente', "argument from authority // otorite argümanı // argument autoriteta"),
      n('Analogieargument', 'n', 'die Analogieargumente', "argument by analogy // benzetme argümanı // argument analogije"),
      n('Erfahrungsargument', 'n', 'die Erfahrungsargumente', "argument from experience // deneyim argümanı // iskustveni argument"),
      w('normativ', 'adjective', "normative, value-based // normatif // normativan"),
      n('Scheinargument', 'n', 'die Scheinargumente', "spurious argument // sahte argüman // prividni argument"),
      w('ausschlaggebend', 'adjective', "decisive // belirleyici // presudan"),
    ],
    r: 'gegenargument stichhaltig',
    s: [
      s('Ein Autoritätsargument ist nur so stark wie die Fachkompetenz der zitierten Person.', "An argument from authority is only as strong as the expertise of the person quoted. // Otorite argümanı, alıntılanan kişinin uzmanlığı kadar güçlüdür. // Argument autoriteta jak je samo onoliko koliko je stručna citirana osoba.", 'Autoritätsargument'),
      s('Ausschlaggebend für die Entscheidung waren am Ende die Kosten.', "In the end the costs were decisive for the decision. // Sonunda kararda belirleyici olan maliyetlerdi. // Na kraju su za odluku presudni bili troškovi.", 'Ausschlaggebend'),
    ],
    x: [
      K('word_categorization', [['Faktenargument', ['Laut Statistik sank die Zahl der Unfälle um 12 Prozent.']], ['Autoritätsargument', ['Die Weltgesundheitsorganisation empfiehlt …']], ['Analogieargument', ['Was beim Rauchverbot funktioniert hat, wird auch hier funktionieren.']], ['Erfahrungsargument', ['In meiner Firma haben wir das ausprobiert und …']], ['normatives Argument', ['Jeder Mensch hat ein Recht auf …']]]),
      C('scenario_decision', '„Ein berühmter Schauspieler sagt, dieses Nahrungsergänzungsmittel wirkt.“ Wie bewerten Sie das Argument?', ['als schwaches Autoritätsargument – er ist kein Experte', 'als starkes Faktenargument', 'als normatives Argument'], 0),
      M('definition_matching', [['ausschlaggebend', 'entscheidend'], ['das Scheinargument', 'Argument, das nur überzeugend wirkt'], ['normativ', 'auf Werten und Normen beruhend'], ['das Analogieargument', 'Schluss aus einem vergleichbaren Fall']]),
    ],
  },
  2: {
    i: "Reading: an essay on the four-day week. // Okuma: dört günlük çalışma haftası üzerine bir deneme. // Čitanje: esej o četverodnevnoj radnoj sedmici.",
    g: ['de-g-argumentation-advanced', "Essays structure arguments with zum einen … zum anderen, concede with zwar … aber and refute with dem ist entgegenzuhalten. // Denemeler argümanları yapılandırır, kabul eder ve çürütür. // Eseji strukturiraju, priznaju i pobijaju.",
      [['Zwar klingt die Idee verlockend, doch sie passt nicht zu jeder Branche.', "The idea may sound tempting, but it doesn't suit every industry. // Fikir cazip görünse de her sektöre uymuyor. // Ideja doduše zvuči primamljivo, ali ne odgovara svakoj branši."]]],
    v: [vb('verdichten', 'verdichtet|verdichtete|hat verdichtet', "to compress, intensify (work) // yoğunlaştırmak // zgusnuti|intenzivirati"), w('verlockend', 'adjective', "tempting // cazip // primamljiv"), n('Branche', 'f', 'die Branchen', "industry, sector // sektör // branša", { id: 'branche' })],
    r: 'viertagewoche produktivitaet abwaegen',
    rd: rd('Ein Essay zur Viertagewoche', 'essay', `
Fiktives Beispiel – ein Essay zur Diskussion

Vier Tage arbeiten, drei Tage frei – und das bei vollem Lohn. Was vor wenigen Jahren noch wie eine Utopie klang, wird heute ernsthaft diskutiert. In mehreren Ländern, darunter Großbritannien und Deutschland, haben Unternehmen in Pilotprojekten Modelle mit verkürzter Arbeitszeit getestet. Ist die Viertagewoche also das Arbeitsmodell der Zukunft?

Für die Viertagewoche spricht zum einen die Gesundheit der Beschäftigten. Ein zusätzlicher freier Tag gibt Raum für Erholung, Familie und Ehrenamt; Befürworter verweisen auf Berichte aus Pilotprojekten, in denen Beschäftigte weniger Stress angaben. Zum anderen kann das Modell für Arbeitgeber attraktiv sein: In Zeiten des Fachkräftemangels ist eine kürzere Woche ein starkes Argument im Wettbewerb um Personal. Nicht zuletzt zeigt die Erfahrung mancher Firmen, dass sich Arbeit verdichten lässt – etwa durch kürzere Meetings und weniger Unterbrechungen.

Man könnte einwenden, dass diese Ergebnisse kaum verallgemeinerbar sind. Tatsächlich nahmen an den Pilotprojekten vor allem Unternehmen teil, die ohnehin von dem Modell überzeugt waren. Zudem lässt sich in vielen Branchen die Arbeit nicht einfach verdichten: Eine Pflegekraft kann einen Patienten nicht in vier statt fünf Tagen betreuen, ein Bus fährt nicht schneller, weil die Fahrerin weniger arbeitet. Hier bedeutet die Viertagewoche schlicht mehr Personal – das es oft gar nicht gibt.

Dem ist allerdings entgegenzuhalten, dass niemand eine einheitliche Lösung für alle fordert. Die Viertagewoche muss nicht überall gleich aussehen; in manchen Bereichen könnten flexible Schichtmodelle ähnliche Effekte haben.

Von daher scheint mir eine differenzierte Antwort angemessen: Die Viertagewoche ist kein Allheilmittel, wohl aber ein Modell, das dort, wo sich Arbeit verdichten lässt, ernsthaft geprüft werden sollte – es sei denn, man nimmt in Kauf, im Wettbewerb um Fachkräfte zurückzufallen.`,
      [['das Ehrenamt', "volunteer work // gönüllü iş // volonterski rad"], ['der Fachkräftemangel', "shortage of skilled workers // nitelikli işgücü açığı // nedostatak stručne radne snage"], ['das Allheilmittel', "panacea // her derde deva // univerzalni lijek"], ['in Kauf nehmen', "to accept (a disadvantage) // göze almak // prihvatiti (nedostatak)"]],
      [
        q('main_idea', 'Welche Position vertritt der Essay?', ['Die Viertagewoche ist kein Allheilmittel, sollte aber dort geprüft werden, wo Arbeit verdichtet werden kann.', 'Die Viertagewoche sollte sofort überall eingeführt werden.', 'Die Viertagewoche ist völlig unrealistisch.'], 0),
        q('specific_information', 'Warum sind die Ergebnisse der Pilotprojekte laut Essay kaum verallgemeinerbar?', ['Vor allem überzeugte Unternehmen nahmen teil.', 'Es gab zu viele Teilnehmende.', 'Die Projekte dauerten zu lange.'], 0),
        q('mc_comprehension', 'Welche Funktion hat der Absatz, der mit „Man könnte einwenden“ beginnt?', ['Er nimmt Gegenargumente auf.', 'Er fasst zusammen.', 'Er stellt die These auf.'], 0),
        q('contextual_vocabulary', '„Arbeit verdichten“ bedeutet im Text:', ['dieselbe Arbeit in weniger Zeit erledigen', 'mehr Arbeit erfinden', 'Arbeit abgeben'], 0),
      ]),
    x: [
      M('match_headings', [['Einleitung mit Leitfrage', 'Ist die Viertagewoche also das Arbeitsmodell der Zukunft?'], ['Pro-Argumente', 'Für die Viertagewoche spricht zum einen …'], ['Gegenargumente', 'Man könnte einwenden …'], ['Fazit', 'Von daher scheint mir eine differenzierte Antwort angemessen.']]),
    ],
  },
  3: {
    i: "Structuring several arguments: zum einen … zum anderen, nicht zuletzt. // Birden fazla argümanı yapılandırmak. // Strukturiranje više argumenata.",
    g: ['de-g-argumentation-advanced', "zum einen … zum anderen (parallel reasons), hinzu kommt, nicht zuletzt (last and weighty), von daher (conclusion). // paralel gerekçeler, ek, son ve ağır, sonuç. // paralelni razlozi, dodatak, posljednji i važan, zaključak.",
      [['Hinzu kommt, dass die Mieten steigen – und nicht zuletzt fehlen Kita-Plätze.', "In addition, rents are rising – and last but not least, there aren't enough nursery places. // Buna kiraların artması ekleniyor – ve son olarak kreş yeri eksik. // Uz to, stanarine rastu – i ne manje važno, nedostaje mjesta u vrtićima."]]],
    v: [w('nicht zuletzt', 'phrase', "last but not least, not least // son olarak ama önemli // ne manje važno|ne na posljednjem mjestu"), w('hinzu kommt', 'phrase', "in addition, added to this // buna ek olarak // uz to dolazi", { id: 'hinzu-kommt' }), w('von daher', 'phrase', "therefore, so (spoken) // bu yüzden // stoga|zato")],
    x: [
      Z('multiple_blanks', 'Zum einen sind die Wege kürzer, zum ___ sparen wir Miete. ___ zuletzt ist es gut für die Umwelt.', [['anderen', ['anderen', 'zweiten', 'Schluss']], ['Nicht', ['Nicht', 'Zum', 'Hinzu']]]),
      I('sentence_transformation', 'Mit „zum einen … zum anderen“: Das Projekt ist teuer und es dauert zu lange.', ['Zum einen ist das Projekt teuer, zum anderen dauert es zu lange.']),
      C('correct_sentence_selection', 'Welcher Satz verwendet die Konnektoren richtig?', ['Einerseits ist das Auto bequem, andererseits verursacht es Staus.', 'Zum einen ist das Auto bequem, zum anderen ist es unbequem.', 'Nicht zuletzt ist das Auto zum anderen bequem.'], 0),
    ],
  },
  4: {
    i: "Listening: a university debating club (fictional). // Dinleme: üniversite münazara kulübü. // Slušanje: univerzitetski debatni klub.",
    v: [n('Debattierclub', 'm', 'die Debattierclubs', "debating society // münazara kulübü // debatni klub"), n('Strohmann', 'm', 'die Strohmänner', "straw man (argument) // korkuluk safsatası // slamnati čovjek (argument)", { id: 'strohmann-argument' }), w('zu kurz greifen', 'phrase', "to fall short, be too simplistic // yetersiz kalmak // biti prekratkog dometa")],
    r: 'gegenargument entkraeften',
    d: dl("Debattierclub // Münazara kulübü // Debatni klub", "Fictional debate on the motion 'Social media platforms should require users to verify their real name.' // Kurgusal münazara: 'Sosyal medya platformları kullanıcılardan gerçek isim doğrulaması istemeli.' // Izmišljena debata: 'Platforme društvenih mreža trebale bi zahtijevati provjeru stvarnog imena.'", [
      ['Jurorin', 'Das Thema lautet: Soziale Netzwerke sollen eine Klarnamenpflicht einführen. Die Regierung beginnt.', "The motion is: social networks should introduce a real-name requirement. The government side begins. // Konu: Sosyal ağlar gerçek isim zorunluluğu getirmeli. Hükümet tarafı başlıyor. // Tema glasi: društvene mreže trebaju uvesti obavezu stvarnog imena. Vlada počinje."],
      ['Ben (Regierung)', 'Hass im Netz ist ein ernstes Problem. Zum einen fühlen sich Täter durch Anonymität geschützt, zum anderen können Opfer sich kaum wehren. Wer seinen Namen nennen muss, überlegt sich zweimal, was er schreibt.', "Hate online is a serious problem. For one thing, perpetrators feel protected by anonymity; for another, victims can hardly defend themselves. Anyone who has to give their name thinks twice about what they write. // İnternette nefret ciddi bir sorun. Bir yandan failler anonimlikle korunduklarını hissediyor, öte yandan mağdurlar kendilerini pek savunamıyor. Adını vermek zorunda olan, ne yazdığını iki kez düşünür. // Mržnja na internetu je ozbiljan problem. S jedne strane počinioci se osjećaju zaštićeno anonimnošću, s druge žrtve se jedva mogu braniti. Ko mora navesti ime, dvaput razmisli šta piše."],
      ['Sara (Opposition)', 'Dieses Argument greift zu kurz. Viele Beleidigungen werden schon heute unter vollem Namen verfasst. Und nicht zuletzt brauchen gerade Menschen Anonymität, die verfolgt werden – Whistleblower, Oppositionelle, Opfer häuslicher Gewalt.', "This argument falls short. Many insults are already written under full names today. And not least, people who are persecuted need anonymity – whistleblowers, dissidents, victims of domestic violence. // Bu argüman yetersiz. Birçok hakaret bugün zaten tam isimle yazılıyor. Ve en önemlisi, zulme uğrayan insanların anonimliğe ihtiyacı var – muhbirler, muhalifler, aile içi şiddet mağdurları. // Ovaj argument je prekratkog dometa. Mnoge uvrede već danas se pišu punim imenom. I ne manje važno, upravo progonjeni ljudi trebaju anonimnost – zviždači, opozicionari, žrtve nasilja u porodici."],
      ['Ben (Regierung)', 'Niemand will, dass der Name öffentlich angezeigt wird. Die Plattform soll ihn nur kennen.', "Nobody wants the name to be displayed publicly. The platform should only know it. // Kimse ismin herkese gösterilmesini istemiyor. Sadece platform bilmeli. // Niko ne želi da se ime javno prikazuje. Samo platforma treba da ga zna."],
      ['Sara (Opposition)', 'Dann aber vertrauen wir privaten Konzernen hochsensible Daten an – von daher löst Ihr Vorschlag ein Problem, indem er ein neues schafft.', "But then we entrust highly sensitive data to private corporations – so your proposal solves one problem by creating a new one. // Ama o zaman son derece hassas verileri özel şirketlere emanet ediyoruz – yani öneriniz bir sorunu yenisini yaratarak çözüyor. // Ali onda privatnim koncernima povjeravamo vrlo osjetljive podatke – stoga vaš prijedlog rješava jedan problem stvarajući novi."],
    ]),
    x: [
      C('extended_listening', 'Welche zwei Gründe nennt Ben für die Klarnamenpflicht?', ['Täter fühlen sich durch Anonymität geschützt, Opfer können sich kaum wehren.', 'Es spart Kosten und Zeit.', 'Es ist international üblich.'], 0),
      C('extended_listening', 'Wie reagiert Ben auf Saras Einwand?', ['Er präzisiert: Der Name soll nur der Plattform bekannt sein.', 'Er gibt auf.', 'Er wechselt das Thema.'], 0),
      C('speaker_intention', 'Was macht Sara mit ihrem letzten Satz?', ['Sie zeigt, dass Bens Lösung ein neues Problem erzeugt.', 'Sie stimmt Ben zu.', 'Sie greift Ben persönlich an.'], 0),
      P('answer_spoken_question', { q: 'Welches Team hat Sie mehr überzeugt und warum? Bewerten Sie die Stärke der Argumente.', model: 'Mich hat die Opposition etwas mehr überzeugt. Bens Argument, Anonymität senke die Hemmschwelle, ist plausibel, aber Sara entkräftet es teilweise mit dem Hinweis, dass viele Beleidigungen ohnehin unter Klarnamen geschrieben werden. Besonders stark fand ich ihr normatives Argument, dass verfolgte Menschen auf Anonymität angewiesen sind. Bens Präzisierung war gut, doch Saras Einwand zum Datenschutz hat er nicht mehr beantwortet.' }),
    ],
  },
  5: {
    i: "Anticipating objections: Man könnte einwenden … Dem ist entgegenzuhalten … // İtirazları öngörmek. // Predviđanje prigovora.",
    g: ['de-g-argumentation-advanced', "Raise the objection yourself, then refute it: Man könnte einwenden, dass … Dem ist entgegenzuhalten, dass … / Dieses Argument überzeugt nur bedingt, denn … // İtirazı kendin dile getir, sonra çürüt. // Sam iznesi prigovor, pa ga pobij.",
      [['Kritiker wenden ein, das Verbot sei schwer zu kontrollieren. Dem ist entgegenzuhalten, dass schon die Norm das Verhalten ändert.', "Critics object that the ban is hard to enforce. Against this, the norm itself changes behaviour. // Eleştirmenler yasağın denetlenmesinin zor olduğunu ileri sürüyor. Buna karşı, normun kendisi davranışı değiştiriyor. // Kritičari prigovaraju da je zabranu teško kontrolisati. Tome treba suprotstaviti da već sama norma mijenja ponašanje."]]],
    v: [w('dem ist entgegenzuhalten', 'phrase', "against this it must be said // buna karşı şunu söylemek gerekir // tome treba suprotstaviti", { id: 'dem-ist-entgegenzuhalten' }), vb('einwenden', 'wendet ein|wandte ein|hat eingewandt', "to object // itiraz etmek // prigovoriti"), w('nur bedingt', 'phrase', "only to a limited extent // ancak kısmen // samo uslovno|djelimično", { id: 'nur-bedingt' })],
    r: 'einwand einraeumen zugestehen widerlegen',
    x: [
      I('sentence_transformation', 'Formulieren Sie einen vorweggenommenen Einwand mit „Man könnte einwenden“: Gegner sagen, das Projekt sei zu teuer.', ['Man könnte einwenden, dass das Projekt zu teuer ist.', 'Man könnte einwenden, das Projekt sei zu teuer.']),
      Z('multiple_blanks', 'Zwar ist das Argument nicht falsch, es überzeugt aber nur ___. Dem ist ___, dass die Daten veraltet sind.', [['bedingt', ['bedingt', 'beding', 'bedingungslos']], ['entgegenzuhalten', ['entgegenzuhalten', 'entgegenhalten', 'entgegengehalten']]]),
      O('sentence_ordering', 'Ordnen Sie.', 'Ein Tempolimit auf Autobahnen würde Leben retten. || Man könnte einwenden, dass die meisten Unfälle auf Landstraßen passieren. || Dem ist entgegenzuhalten, dass schwere Unfälle bei hohem Tempo besonders tödlich sind. || Von daher ist ein Tempolimit sinnvoll.'),
    ],
  },
  6: {
    i: "Dialogue: the strongest counterargument – steelmanning. // Diyalog: en güçlü karşı argüman. // Dijalog: najjači protuargument.",
    v: [w('jemandem recht geben', 'phrase', "to agree with someone // birine hak vermek // dati nekome za pravo", { id: 'jemandem-recht-geben' }), w('auf den Punkt gebracht', 'phrase', "in a nutshell // özetle // ukratko rečeno", { id: 'auf-den-punkt-gebracht' }), vb('wiedergeben', 'gibt wieder|gab wieder|hat wiedergegeben', "to restate, reproduce // aktarmak // prenijeti|ponoviti", { id: 'wiedergeben-position' })],
    r: 'strohmann-argument',
    d: dl("Das stärkste Gegenargument // En güçlü karşı argüman // Najjači protuargument", "Two flatmates, Nele and Kerem, discuss whether to give up their car; Nele practises restating Kerem's view fairly before answering. // Ev arkadaşları Nele ve Kerem arabalarını bırakıp bırakmamayı tartışıyor. // Cimeri Nele i Kerem raspravljaju trebaju li se odreći auta.", [
      ['Kerem', 'Ich will das Auto nicht abschaffen. Punkt.', "I don't want to get rid of the car. Full stop. // Arabayı elden çıkarmak istemiyorum. Nokta. // Ne želim se riješiti auta. Tačka."],
      ['Nele', 'Okay, lass mich mal versuchen, deine Position so stark wie möglich wiederzugeben, bevor ich widerspreche. Du sagst: Ohne Auto sind wir am Wochenende aufgeschmissen, weil die Busse aufs Land kaum fahren, und für deine Mutter im Pflegeheim brauchst du Flexibilität. Richtig?', "OK, let me try to restate your position as strongly as possible before I disagree. You're saying: without a car we're stuck at weekends because buses to the countryside hardly run, and you need flexibility for your mother in the care home. Right? // Tamam, itiraz etmeden önce görüşünü olabildiğince güçlü aktarmaya çalışayım. Diyorsun ki: Arabasız hafta sonları çaresiz kalırız çünkü kırsala otobüs neredeyse yok, ve bakımevindeki annen için esnekliğe ihtiyacın var. Doğru mu? // Dobro, dozvoli da tvoj stav prenesem što jače mogu prije nego što se usprotivim. Kažeš: bez auta smo vikendom u nebranom grožđu jer autobusi na selo jedva voze, a za majku u domu treba ti fleksibilnost. Tačno?"],
      ['Kerem', 'Ja … genau so. Besser hätte ich es nicht sagen können.', "Yes … exactly. I couldn't have put it better. // Evet … aynen öyle. Daha iyi söyleyemezdim. // Da … upravo tako. Bolje ne bih mogao reći."],
      ['Nele', 'Gut. Da gebe ich dir in einem Punkt recht: Die Besuche bei deiner Mutter sind wichtig. Aber auf den Punkt gebracht: Wir fahren das Auto zweimal im Monat und zahlen jeden Monat Versicherung, Steuer und Parkplatz. Mit Carsharing hättest du die Flexibilität und wir sparen trotzdem.', "Good. I agree with you on one point: visits to your mother are important. But in a nutshell: we drive the car twice a month and pay insurance, tax and parking every month. With car sharing you'd have the flexibility and we'd still save. // Güzel. Bir noktada sana hak veriyorum: Annenin ziyaretleri önemli. Ama özetle: Arabayı ayda iki kez kullanıyoruz ve her ay sigorta, vergi ve otopark ödüyoruz. Araç paylaşımıyla esnekliğin olur ve yine de tasarruf ederiz. // Dobro. U jednoj tački ti dajem za pravo: posjete majci su važne. Ali ukratko: auto vozimo dvaput mjesečno, a svaki mjesec plaćamo osiguranje, porez i parking. S car-sharingom bi imao fleksibilnost, a ipak bismo uštedjeli."],
      ['Kerem', 'Hm. Und wenn am Sonntag kein Auto frei ist?', "Hm. And if there's no car available on Sunday? // Hım. Peki pazar günü boş araba olmazsa? // Hm. A ako u nedjelju nema slobodnog auta?"],
      ['Nele', 'Berechtigter Einwand. Lass es uns drei Monate testen – das Auto verkaufen wir erst danach.', "Fair objection. Let's test it for three months – we'll only sell the car afterwards. // Haklı bir itiraz. Üç ay deneyelim – arabayı ancak ondan sonra satarız. // Opravdan prigovor. Hajde da testiramo tri mjeseca – auto prodajemo tek nakon toga."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was macht Nele, bevor sie widerspricht?', ['Sie gibt Kerems Position möglichst fair und stark wieder.', 'Sie wirft ihm Egoismus vor.', 'Sie wechselt das Thema.'], 0),
      C('speaker_intention', 'Warum schlägt Nele am Ende einen Test vor?', ['Sie nimmt Kerems Einwand ernst und sucht einen Kompromiss.', 'Sie will das Gespräch beenden.', 'Sie hat ihre Meinung geändert.'], 0),
      W('open_question', "Choose a position you disagree with (e.g. on school uniforms, nuclear power, homework). Restate it in its strongest form (steelman) in 60–80 words, then add one sentence with your counterargument. // Katılmadığınız bir görüşü en güçlü biçimiyle yeniden ifade edin (60–80 sözcük). // Preformulišite stav s kojim se ne slažete u najjačem obliku (60–80 riječi).", 60, 80, ['clarity', 'coherence', 'task'],
        'Befürworter von Schuluniformen argumentieren: Einheitliche Kleidung nimmt den Druck, mit teuren Marken mitzuhalten, und verringert damit sichtbare soziale Unterschiede. Zudem stärkt sie das Gemeinschaftsgefühl und spart Familien morgens Zeit und auf Dauer auch Geld. Nicht zuletzt lenkt sie den Fokus auf das Lernen statt auf das Aussehen. – Dem ist meines Erachtens entgegenzuhalten, dass soziale Unterschiede sich dann eben über Handys, Schuhe oder Freizeit zeigen.',
        ["fair restatement // adil aktarım // fer prenošenje", "strongest version // en güçlü hali // najjača verzija", "one counterargument // bir karşı argüman // jedan protuargument"]),
    ],
  },
  7: {
    i: "Evidence and support: belegen, untermauern, stützen. // Kanıt ve destek. // Dokazi i potkrepa.",
    v: [
      vb('stützen', 'stützt|stützte|hat gestützt', "to support (a claim) // desteklemek // poduprijeti", { id: 'stuetzen-argument' }),
      n('Beleg', 'm', 'die Belege', "evidence, proof // kanıt, belge // dokaz|potvrda"),
      w('anführen', 'verb', "to cite, put forward // ileri sürmek, göstermek // navesti"),
      w('sich berufen auf', 'phrase', "to refer to, invoke // dayanmak, atıfta bulunmak // pozivati se na", { id: 'sich-berufen-auf' }),
      w('nachweislich', 'adverb', "demonstrably // kanıtlanmış biçimde // dokazano"),
      w('aus der Luft gegriffen', 'phrase', "made up, unfounded // uydurma // izmišljen|iz malog prsta"),
    ],
    r: 'belegen untermauern stichhaltig',
    s: [
      s('Für diese Behauptung führt der Autor keinen einzigen Beleg an.', "The author does not cite a single piece of evidence for this claim. // Yazar bu iddia için tek bir kanıt göstermiyor. // Za ovu tvrdnju autor ne navodi nijedan dokaz.", 'Beleg'),
      s('Die Zahl ist nicht aus der Luft gegriffen – sie stammt aus dem Bericht des Statistischen Bundesamts.', "The figure is not made up – it comes from the Federal Statistical Office's report. // Rakam uydurma değil – Federal İstatistik Dairesi'nin raporundan geliyor. // Broj nije izmišljen – potiče iz izvještaja Saveznog zavoda za statistiku.", 'aus der Luft gegriffen'),
    ],
    x: [
      M('word_matching', [['eine These', 'mit Daten stützen'], ['einen Beleg', 'anführen'], ['sich auf eine Studie', 'berufen'], ['eine Behauptung', 'widerlegen']]),
      C('vocabulary_in_context', 'Die Ministerin ___ sich in ihrer Rede auf eine aktuelle Umfrage.', ['berief', 'stützte', 'führte'], 0),
      I('complete_sentence', "Complete: 'Diese Behauptung ist nicht belegt, sie ist aus der Luft …' // Tamamlayın. // Dopunite.", ['gegriffen']),
    ],
  },
  8: {
    i: "Speaking: a fully argued oral statement. // Konuşma: gerekçeli sözlü açıklama. // Govor: potpuno argumentovana usmena izjava.",
    g: ['de-g-argumentation-advanced', "An oral statement: position – two arguments with evidence – objection – refutation – conclusion. // Görüş – iki argüman – itiraz – çürütme – sonuç. // Stav – dva argumenta – prigovor – pobijanje – zaključak.",
      [['Meine Position ist klar: Ich bin dafür – und zwar aus zwei Gründen.', "My position is clear: I'm in favour – for two reasons. // Görüşüm açık: Destekliyorum – iki nedenle. // Moj stav je jasan: za sam – i to iz dva razloga."]]],
    v: [w('und zwar', 'phrase', "namely, and that is // yani, şöyle ki // i to", { id: 'und-zwar' })],
    r: 'zum-einen hinzu-kommt nicht-zuletzt dem-ist-entgegenzuhalten von-daher',
    x: [
      P('presentation', { q: 'Nehmen Sie in ca. 2 Minuten Stellung: „Sollte das Wahlalter bei Bundestagswahlen auf 16 gesenkt werden?“ Struktur: Position – zwei Argumente – ein vorweggenommener Einwand mit Widerlegung – Fazit.', model: 'Ich spreche mich dafür aus, das Wahlalter auf 16 zu senken, und zwar aus zwei Gründen. Zum einen betreffen politische Entscheidungen – etwa zu Klima, Rente oder Bildung – junge Menschen besonders lange. Zum anderen gibt es bereits Erfahrungen: In einigen Bundesländern dürfen 16-Jährige bei Kommunal- oder Landtagswahlen wählen, und bei der Europawahl 2024 durften sie in Deutschland ebenfalls teilnehmen. Man könnte einwenden, dass Jugendliche noch nicht reif genug seien. Dem ist entgegenzuhalten, dass auch bei Erwachsenen niemand die Reife prüft – und dass politische Bildung in der Schule gerade dann wirkt, wenn man das Gelernte bald anwenden kann. Von daher halte ich eine Senkung für richtig, sofern sie mit mehr politischer Bildung verbunden wird.' }),
      R('free_conversation', "After your statement, a critic asks follow-up questions. Defend your position. // Açıklamanızdan sonra bir eleştirmen sorular soruyor. // Nakon izjave kritičar postavlja pitanja.", [
        ['Kritiker', 'Aber 16-Jährige lassen sich doch viel leichter von Social Media beeinflussen.', "But 16-year-olds are much more easily influenced by social media. // Ama 16 yaşındakiler sosyal medyadan çok daha kolay etkilenir. // Ali šesnaestogodišnjaci se mnogo lakše daju uticati društvenim mrežama."],
        LT(['Das mag teilweise stimmen, aber Desinformation betrifft alle Altersgruppen. Belege dafür, dass gerade Jugendliche anfälliger sind, sind meines Wissens nicht eindeutig.', 'Das ist Unsinn.', 'Stimmt, dann eben nicht.'], 0),
      ]),
    ],
  },
  9: {
    i: "Writing: an argumentative essay at C1 level. // Yazma: C1 düzeyinde bir tartışma yazısı. // Pisanje: argumentativni esej na nivou C1.",
    g: ['de-g-argumentation-advanced', "A C1 Erörterung weighs arguments and reaches a differentiated conclusion – often with conditions (sofern, es sei denn). // C1 Erörterung argümanları tartar ve farklılaştırılmış bir sonuca varır. // C1 Erörterung vaga argumente i dolazi do diferenciranog zaključka.",
      [['Ein generelles Verbot halte ich daher für überzogen, es sei denn, freiwillige Maßnahmen bleiben wirkungslos.', "I therefore consider a general ban excessive, unless voluntary measures remain ineffective. // Bu nedenle genel bir yasağı aşırı buluyorum, gönüllü önlemler etkisiz kalmadıkça. // Opću zabranu stoga smatram pretjeranom, osim ako dobrovoljne mjere ostanu bez učinka."]]],
    v: [w('überzogen', 'adjective', "excessive, over the top // aşırı // pretjeran"), w('differenziert', 'adjective', "nuanced // farklılaştırılmış, nüanslı // diferenciran|nijansiran", { id: 'differenziert' })],
    r: 'eroerterung abwaegen ausschlaggebend beleg anfuehren',
    x: [
      W('essay', "Write an Erörterung (250–300 words): 'Should smartphones be banned in schools?' Introduction with guiding question, at least two pro and two contra arguments with evidence or examples, an anticipated objection with refutation, a differentiated conclusion with a condition. // Bir Erörterung yazın (250–300 sözcük): 'Okullarda akıllı telefonlar yasaklanmalı mı?' // Napišite Erörterung (250–300 riječi): 'Treba li zabraniti pametne telefone u školama?'", 250, 300, ['structure', 'coherence', 'vocabulary', 'grammar'],
        'Kaum ein Gegenstand prägt den Schulalltag so sehr wie das Smartphone. Mehrere europäische Länder haben die Nutzung in Schulen eingeschränkt. Sollte auch hierzulande ein generelles Verbot gelten?\n\nFür ein Verbot spricht zum einen die Konzentration: Wer ständig Nachrichten erhält, wird im Unterricht immer wieder abgelenkt. Zum anderen könnte ein Verbot die Pausen verändern – statt auf Bildschirme zu schauen, würden Kinder womöglich wieder mehr miteinander sprechen oder sich bewegen. Nicht zuletzt ließe sich Cybermobbing während der Schulzeit eindämmen.\n\nGegen ein Verbot lässt sich anführen, dass Smartphones auch Lernwerkzeuge sind: Wörterbücher, Lern-Apps oder Recherchen sind damit schnell zugänglich. Hinzu kommt, dass die Schule den verantwortungsvollen Umgang mit digitalen Medien vermitteln soll – das gelingt kaum, wenn die Geräte völlig verbannt werden.\n\nMan könnte einwenden, dass Schülerinnen und Schüler diesen Umgang ohnehin zu Hause lernen. Dem ist entgegenzuhalten, dass nicht alle Familien dafür gleiche Voraussetzungen haben; gerade hier kann die Schule ausgleichend wirken.\n\nAbwägend komme ich zu folgendem Schluss: Ein striktes Verbot ohne Ausnahmen halte ich für überzogen. Sinnvoller erscheint mir eine klare Regel – im Unterricht nur auf Anweisung der Lehrkraft, in den Pausen für jüngere Jahrgänge gar nicht –, es sei denn, eine Schule stellt fest, dass sich diese Regel nicht durchsetzen lässt. Dann wäre ein strengeres Verbot gerechtfertigt.',
        ["guiding question // yol gösterici soru // vodeće pitanje", "2 pro + 2 contra // 2 lehte + 2 aleyhte // 2 za + 2 protiv", "objection + refutation // itiraz + çürütme // prigovor + pobijanje", "conclusion with condition // koşullu sonuç // zaključak s uslovom"]),
    ],
  },
  10: {
    i: "Review: argumentation I. // Tekrar: tartışma I. // Ponavljanje: argumentacija I.",
    g: ['de-g-argumentation-connectors', "Basic argument connectors: deshalb, deswegen, außerdem, trotzdem, zwar … aber, einerseits … andererseits. // Temel bağlaçlar. // Osnovni konektori.",
      [['Zwar ist die Wohnung klein, aber sie liegt zentral.', "The flat may be small, but it's central. // Daire küçük ama merkezi. // Stan je doduše mali, ali je centralno smješten."]]],
    r: 'faktenargument autoritaetsargument analogieargument erfahrungsargument normativ scheinargument ausschlaggebend verdichten verlockend nicht-zuletzt hinzu-kommt von-daher dem-ist-entgegenzuhalten einwenden nur-bedingt beleg anfuehren nachweislich aus-der-luft-gegriffen ueberzogen',
    x: [
      K('word_categorization', [['Argumente reihen', ['zum einen … zum anderen', 'hinzu kommt', 'nicht zuletzt']], ['Gegenargument aufnehmen', ['man könnte einwenden', 'Kritiker wenden ein']], ['widerlegen', ['dem ist entgegenzuhalten', 'dieses Argument greift zu kurz']], ['folgern', ['von daher', 'folglich', 'daraus folgt']]]),
      I('sentence_transformation', 'Mit „es sei denn“: Wir sagen zu, wenn die Kosten nicht über 5000 Euro steigen.', ['Wir sagen zu, es sei denn, die Kosten steigen über 5000 Euro.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Dem ist entgegenzuhalten, dass die Zahlen veraltet sind.', 'Das ist entgegenzuhalten, dass die Zahlen veraltet sind.', 'Dem ist entgegenhalten, dass die Zahlen veraltet sind.'], 0),
      M('definition_matching', [['aus der Luft gegriffen', 'ohne Grundlage erfunden'], ['nachweislich', 'mit Belegen bewiesen'], ['überzogen', 'übertrieben, zu stark'], ['nur bedingt', 'nur teilweise, eingeschränkt']]),
    ],
  },
};
