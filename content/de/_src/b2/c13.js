const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "The steps of research: hypothesis, experiment, result. // Araştırmanın adımları: hipotez, deney, sonuç. // Koraci istraživanja: hipoteza, eksperiment, rezultat.",
    v: [
      n('Versuch', 'm', 'die Versuche', "experiment; attempt // deney; deneme // eksperiment|pokus; pokušaj", { id: 'versuch-experiment' }),
      n('Ergebnis', 'n', 'die Ergebnisse', "result // sonuç // rezultat"),
      vb('messen', 'misst|maß|hat gemessen', "to measure // ölçmek // mjeriti"),
      n('Messung', 'f', 'die Messungen', "measurement // ölçüm // mjerenje"),
      vb('beobachten', 'beobachtet|beobachtete|hat beobachtet', "to observe // gözlemlemek // posmatrati"),
      n('Schlussfolgerung', 'f', 'die Schlussfolgerungen', "conclusion // çıkarım, sonuç // zaključak"),
      vb('widerlegen', 'widerlegt|widerlegte|hat widerlegt', "to refute, to disprove // çürütmek // opovrgnuti"),
      n('Probe', 'f', 'die Proben', "sample; rehearsal // numune; prova // uzorak; proba", { id: 'probe-sample' }),
      vb('auswerten', 'wertet aus|wertete aus|hat ausgewertet', "to analyse, to evaluate (data) // değerlendirmek, analiz etmek // analizirati|obraditi (podatke)"),
      n('Fachzeitschrift', 'f', 'die Fachzeitschriften', "specialist journal // bilimsel dergi // stručni časopis"),
      w('empirisch', 'adjective', "empirical // ampirik // empirijski"),
    ],
    r: 'hypothese nachweisen bestaetigen stichprobe auswertung',
    s: [
      s('Die Hypothese ließ sich in mehreren Versuchen bestätigen.', "The hypothesis was confirmed in several experiments. // Hipotez birçok deneyde doğrulanabildi. // Hipoteza se mogla potvrditi u više eksperimenata.", 'Versuchen'),
      s('Erst wenn andere Teams die Ergebnisse wiederholen können, gelten sie als gesichert.', "Only when other teams can replicate the results are they considered reliable. // Sonuçlar ancak başka ekipler onları tekrarlayabildiğinde kesin kabul edilir. // Tek kad drugi timovi mogu ponoviti rezultate, oni se smatraju pouzdanim.", 'Ergebnisse'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Schritte eines Forschungsprojekts.', 'Man stellt eine Hypothese auf. || Man plant einen Versuch. || Man misst und beobachtet. || Man wertet die Daten aus. || Man zieht Schlussfolgerungen. || Man veröffentlicht die Ergebnisse in einer Fachzeitschrift.', { unit: 'sentence' }),
      C('antonym_selection', 'Gegenteil von „eine Hypothese bestätigen“:', ['eine Hypothese widerlegen', 'eine Hypothese aufstellen', 'eine Hypothese messen'], 0),
      M('word_matching', [['eine Hypothese', 'aufstellen'], ['Daten', 'auswerten'], ['Schlussfolgerungen', 'ziehen'], ['einen Versuch', 'durchführen']]),
      C('vocabulary_in_context', 'Die Forscherin nimmt jeden Morgen eine ___ des Wassers und untersucht sie im Labor.', ['Probe', 'Schlussfolgerung', 'Fachzeitschrift'], 0),
    ],
  },
  2: {
    i: "Accidental discoveries: a popular science text about penicillin and X-rays. // Tesadüfi keşifler: penisilin ve röntgen ışınları üzerine popüler bilim metni. // Slučajna otkrića: naučnopopularni tekst o penicilinu i rendgenskim zracima.",
    v: [n('Zufallsentdeckung', 'f', 'die Zufallsentdeckungen', "accidental discovery // tesadüfi keşif // slučajno otkriće"), n('Schimmelpilz', 'm', 'die Schimmelpilze', "mould (fungus) // küf mantarı // plijesan"), w('bahnbrechend', 'adjective', "groundbreaking // çığır açan // revolucionaran|pionirski")],
    r: 'versuch-experiment beobachten ergebnis',
    rd: rd('Der glückliche Zufall – und der vorbereitete Geist', 'academic', `
Viele denken, wissenschaftliche Entdeckungen seien das Ergebnis langer, genau geplanter Versuchsreihen. Oft ist das so. Doch einige bahnbrechende Entdeckungen verdanken wir dem Zufall – und Menschen, die ihn bemerkt haben.

Das bekannteste Beispiel ist das Penicillin. 1928 stellte der schottische Bakteriologe Alexander Fleming fest, dass auf einer seiner Bakterienkulturen ein Schimmelpilz gewachsen war. Rund um den Pilz waren die Bakterien abgestorben. Fleming hätte die verunreinigte Schale einfach wegwerfen können. Stattdessen untersuchte er das Phänomen genauer. Bis aus seiner Beobachtung ein Medikament wurde, das sich in großen Mengen herstellen ließ, vergingen allerdings noch weitere Jahre – und die Arbeit anderer Forscher war nötig.

Auch die Röntgenstrahlen wurden eher zufällig entdeckt. Wilhelm Conrad Röntgen experimentierte 1895 in Würzburg mit Kathodenstrahlen und bemerkte, dass ein Schirm in der Nähe zu leuchten begann, obwohl die Röhre abgedeckt war. Er schloss daraus, dass es eine bis dahin unbekannte Strahlung geben musste, die feste Stoffe durchdringen konnte.

Was lässt sich daraus lernen? Der französische Forscher Louis Pasteur wird oft mit dem Gedanken zitiert, dass der Zufall nur den vorbereiteten Geist begünstigt. Zufall allein genügt nicht: Man muss genug wissen, um zu erkennen, dass etwas Unerwartetes wichtig sein könnte.`,
      [['verdanken', "to owe // borçlu olmak (bir şeyi birine) // dugovati|zahvaliti"], ['verunreinigt', "contaminated // kirlenmiş // kontaminiran"], ['die Schale', "dish // kap, tabak // posuda|zdjelica"], ['durchdringen', "to penetrate // içinden geçmek // prodrijeti"], ['begünstigen', "to favour // kayırmak, işine yaramak // pogodovati"]],
      [
        q('main_idea', 'Was ist die zentrale Aussage des Textes?', ['Zufallsentdeckungen gelingen nur, wenn jemand die Bedeutung des Zufalls erkennt.', 'Gute Forschung braucht keine Planung.', 'Fleming und Röntgen haben zusammengearbeitet.'], 0),
        q('specific_information', 'Was beobachtete Fleming?', ['Um einen Schimmelpilz herum waren die Bakterien abgestorben.', 'Ein Schirm leuchtete.', 'Seine Bakterien wuchsen besonders schnell.'], 0),
        TF('Flemings Beobachtung wurde sofort zu einem Medikament.', false),
        q('mc_comprehension', 'Warum schloss Röntgen auf eine neue Strahlung?', ['Der Schirm leuchtete, obwohl die Röhre abgedeckt war.', 'Seine Hand wurde warm.', 'Die Röhre explodierte.'], 0),
        q('contextual_vocabulary', 'Was bedeutet „der vorbereitete Geist“ im Text?', ['ein Mensch mit genug Wissen, um Unerwartetes einzuordnen', 'ein Gespenst im Labor', 'ein Forscher, der alles plant'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Formen Sie mit „sich lassen“ um: Das Medikament konnte in großen Mengen hergestellt werden.', ['Das Medikament ließ sich in großen Mengen herstellen.']),
      P('answer_spoken_question', { q: 'Kennen Sie eine andere Entdeckung oder Erfindung, bei der der Zufall eine Rolle spielte? Erzählen Sie kurz – oder erklären Sie, warum Zufall in der Forschung wichtig sein kann.', model: 'Ich glaube, Zufall ist wichtig, weil man in einem Versuch oft etwas sieht, was man nicht erwartet hat. Wenn man dann neugierig bleibt und genauer hinschaut, kann daraus eine neue Idee entstehen.' }),
    ],
  },
  3: {
    i: "Expressing possibility without werden: sich lassen + infinitive. // werden olmadan olasılık: sich lassen + mastar. // Izražavanje mogućnosti bez werden: sich lassen + infinitiv.",
    g: ['de-g-passive-alternatives', "sich lassen + infinitive = can be done (passive meaning). Tense is shown on lassen: Das lässt sich erklären. / Das ließ sich nicht beweisen. / Das hat sich nicht beweisen lassen. // sich lassen + mastar = yapılabilir (edilgen anlam). Zaman lassen üzerinde: Das lässt sich erklären. / Das ließ sich nicht beweisen. // sich lassen + infinitiv = može se uraditi (pasivno značenje). Vrijeme je na lassen: Das lässt sich erklären. / Das ließ sich nicht beweisen.",
      [['Das Ergebnis lässt sich leicht überprüfen.', "The result can easily be checked. // Sonuç kolayca kontrol edilebilir. // Rezultat se lako može provjeriti."]]],
    v: [vb('nachvollziehen', 'vollzieht nach|vollzog nach|hat nachvollzogen', "to follow, to understand (reasoning) // (mantığını) anlamak, takip etmek // shvatiti|pratiti (tok misli)")],
    r: 'messen widerlegen',
    s: [
      s('Seine Argumentation lässt sich kaum nachvollziehen.', "His line of argument can hardly be followed. // Onun argümantasyonu pek anlaşılamıyor. // Njegova argumentacija se teško može pratiti.", 'lässt sich'),
      s('Die Temperatur ließ sich mit den alten Geräten nicht genau messen.', "The temperature could not be measured precisely with the old devices. // Sıcaklık eski cihazlarla tam olarak ölçülemedi. // Temperatura se sa starim uređajima nije mogla tačno izmjeriti.", 'ließ sich'),
    ],
    x: [
      I('sentence_transformation', 'Formen Sie um: Die Theorie kann nicht widerlegt werden.', ['Die Theorie lässt sich nicht widerlegen.']),
      I('sentence_transformation', 'Formen Sie um (Präteritum): Der Fehler konnte schnell gefunden werden.', ['Der Fehler ließ sich schnell finden.']),
      Z('fill_blank', 'Der Effekt ___ sich nur unter Laborbedingungen beobachten.', [['lässt', ['lässt', 'wird', 'ist']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Das Problem lässt sich lösen.', 'Das Problem lässt sich gelöst.', 'Das Problem lässt gelöst werden.'], 0),
    ],
  },
  4: {
    i: "Necessity and possibility without werden: sein + zu, -bar adjectives. // werden olmadan gereklilik ve olasılık: sein + zu, -bar sıfatları. // Nužnost i mogućnost bez werden: sein + zu, pridjevi na -bar.",
    g: ['de-g-passive-alternatives', "sein + zu + infinitive = must or can be done (context decides). Adjectives in -bar = can be done: machbar, messbar, vergleichbar; negative with un-: unvermeidbar. // sein + zu + mastar = yapılmalı ya da yapılabilir (bağlam belirler). -bar sıfatları = yapılabilir: machbar, messbar; olumsuz: un-. // sein + zu + infinitiv = mora ili može se (kontekst odlučuje). Pridjevi na -bar = može se: machbar, messbar; negacija: un-.",
      [['Die Daten sind sorgfältig zu prüfen.', "The data must be checked carefully. // Veriler dikkatle kontrol edilmelidir. // Podaci se moraju pažljivo provjeriti."], ['Das ist machbar.', "That's doable. // Bu yapılabilir. // To je izvodljivo."]]],
    v: [w('machbar', 'adjective', "feasible, doable // yapılabilir // izvodljiv"), w('vergleichbar', 'adjective', "comparable // karşılaştırılabilir // uporediv"), w('messbar', 'adjective', "measurable // ölçülebilir // mjerljiv"), w('unvermeidbar', 'adjective', "unavoidable // kaçınılmaz // neizbježan")],
    s: [
      s('Laborkittel und Schutzbrille sind während des gesamten Versuchs zu tragen.', "Lab coats and safety goggles must be worn throughout the entire experiment. // Deney boyunca laboratuvar önlüğü ve koruyucu gözlük takılmalıdır. // Laboratorijski mantil i zaštitne naočale moraju se nositi tokom cijelog eksperimenta.", 'zu tragen'),
    ],
    x: [
      I('sentence_transformation', 'Formen Sie mit „sein + zu“ um: Die Ergebnisse müssen bis Freitag eingereicht werden.', ['Die Ergebnisse sind bis Freitag einzureichen.']),
      I('sentence_transformation', 'Ersetzen Sie durch ein Adjektiv auf -bar: Die Werte können nicht verglichen werden.', ['Die Werte sind nicht vergleichbar.']),
      C('mc_comprehension', '„Diese Frage ist nicht leicht zu beantworten.“ bedeutet:', ['Die Frage kann nicht leicht beantwortet werden.', 'Die Frage darf nicht beantwortet werden.', 'Die Frage wurde nicht beantwortet.'], 0),
      K('word_categorization', [['= kann … werden', ['Das ist machbar.', 'Das lässt sich ändern.', 'Der Text ist gut zu lesen.']], ['= muss … werden', ['Die Tür ist abzuschließen.', 'Die Formulare sind vollständig auszufüllen.']]]),
    ],
  },
  5: {
    i: "Science for everyone: a podcast explaining why the sky is blue. // Herkes için bilim: gökyüzünün neden mavi olduğunu anlatan bir podcast. // Nauka za sve: podcast koji objašnjava zašto je nebo plavo.",
    v: [n('Wellenlänge', 'f', 'die Wellenlängen', "wavelength // dalga boyu // talasna dužina"), vb('streuen', 'streut|streute|hat gestreut', "to scatter // saçmak // raspršiti"), n('Erdatmosphäre', 'f', '(kein Plural)', "earth's atmosphere // dünya atmosferi // Zemljina atmosfera")],
    d: dl("Wissenschaft für alle: Warum ist der Himmel blau? // Herkes için bilim: Gökyüzü neden mavi? // Nauka za sve: Zašto je nebo plavo?", "A science podcast. A physicist answers a listener's question. // Bir bilim podcast'i. Bir fizikçi bir dinleyici sorusunu yanıtlıyor. // Naučni podcast. Fizičarka odgovara na pitanje slušatelja.", [
      ['Moderator', 'Unsere Hörerin Mia, neun Jahre alt, möchte wissen: Warum ist der Himmel blau? Frau Doktor Brandt, lässt sich das einfach erklären?', "Our listener Mia, nine years old, wants to know: why is the sky blue? Dr Brandt, can that be explained simply? // Dokuz yaşındaki dinleyicimiz Mia soruyor: Gökyüzü neden mavi? Dr. Brandt, bu basitçe açıklanabilir mi? // Naša slušateljica Mia, devet godina, želi znati: zašto je nebo plavo? Dr. Brandt, može li se to jednostavno objasniti?"],
      ['Dr. Brandt', 'Ja, ich versuche es. Das Sonnenlicht sieht für uns weiß aus, aber eigentlich besteht es aus allen Farben des Regenbogens. Jede Farbe hat eine andere Wellenlänge.', "Yes, I'll try. Sunlight looks white to us, but it actually consists of all the colours of the rainbow. Each colour has a different wavelength. // Evet, deneyeyim. Güneş ışığı bize beyaz görünür ama aslında gökkuşağının tüm renklerinden oluşur. Her rengin farklı bir dalga boyu vardır. // Da, pokušat ću. Sunčeva svjetlost nam izgleda bijela, ali se zapravo sastoji od svih boja duge. Svaka boja ima drugu talasnu dužinu."],
      ['Moderator', 'Und was passiert, wenn das Licht auf die Erde trifft?', "And what happens when the light reaches the earth? // Peki ışık dünyaya ulaşınca ne oluyor? // A šta se dešava kad svjetlost dođe do Zemlje?"],
      ['Dr. Brandt', 'Es muss zuerst durch die Erdatmosphäre, also durch die Luft. Die winzigen Luftteilchen streuen das Licht in alle Richtungen – aber nicht alle Farben gleich stark. Blaues Licht mit seiner kurzen Wellenlänge wird viel stärker gestreut als rotes.', "First it has to pass through the earth's atmosphere, that is, through the air. The tiny air particles scatter the light in all directions – but not all colours equally. Blue light with its short wavelength is scattered much more strongly than red. // Önce dünya atmosferinden, yani havadan geçmesi gerekir. Minicik hava parçacıkları ışığı her yöne saçar – ama tüm renkleri eşit derecede değil. Kısa dalga boylu mavi ışık kırmızıdan çok daha güçlü saçılır. // Prvo mora proći kroz Zemljinu atmosferu, dakle kroz zrak. Sitne čestice zraka raspršuju svjetlost u svim pravcima – ali ne sve boje jednako. Plava svjetlost s kratkom talasnom dužinom raspršuje se mnogo jače od crvene."],
      ['Moderator', 'Das heißt, das blaue Licht kommt von überall am Himmel zu uns?', "So the blue light reaches us from everywhere in the sky? // Yani mavi ışık gökyüzünün her yerinden bize mi geliyor? // Znači, plava svjetlost dolazi do nas sa svih strana neba?"],
      ['Dr. Brandt', 'Genau. Und am Abend, wenn die Sonne tief steht, hat das Licht einen viel längeren Weg durch die Luft. Dann ist ein großer Teil des Blaus schon unterwegs weggestreut, und es bleiben vor allem Rot und Orange übrig. Deshalb sind Sonnenuntergänge so rot.', "Exactly. And in the evening, when the sun is low, the light has a much longer path through the air. By then much of the blue has already been scattered away, and mainly red and orange remain. That's why sunsets are so red. // Kesinlikle. Akşam güneş alçaktayken ışığın havadaki yolu çok daha uzundur. Mavinin büyük kısmı yolda saçılmış olur, geriye çoğunlukla kırmızı ve turuncu kalır. Gün batımları bu yüzden bu kadar kırmızıdır. // Tačno. A navečer, kad je Sunce nisko, svjetlost ima mnogo duži put kroz zrak. Tada je veliki dio plave već usput raspršen i ostaju uglavnom crvena i narandžasta. Zato su zalasci Sunca tako crveni."],
    ]),
    x: [
      C('extended_listening', 'Warum ist der Himmel tagsüber blau?', ['Blaues Licht wird von den Luftteilchen stärker gestreut als rotes.', 'Das Meer spiegelt sich im Himmel.', 'Die Sonne ist blau.'], 0),
      C('extended_listening', 'Warum ist der Himmel bei Sonnenuntergang rot?', ['Das Licht hat einen längeren Weg durch die Luft, und das Blau wird vorher weggestreut.', 'Die Sonne wird am Abend heißer.', 'Die Luft ist am Abend rot.'], 0),
      M('listen_match', [['Sonnenlicht', 'besteht aus allen Farben'], ['blaues Licht', 'kurze Wellenlänge, stark gestreut'], ['rotes Licht', 'wird weniger gestreut']]),
      W('summarization', "Explain in your own words (50–70 words) to a child why the sky is blue. Use simple language. // Bir çocuğa gökyüzünün neden mavi olduğunu kendi sözlerinizle açıklayın (50–70 sözcük). // Svojim riječima objasnite djetetu zašto je nebo plavo (50–70 riječi).", 50, 70, ['task', 'clarity', 'grammar'],
        'Das Licht der Sonne sieht weiß aus, aber darin stecken alle Farben. Wenn das Licht durch die Luft kommt, stoßen die Farben gegen winzige Luftteilchen. Das Blau wird dabei am meisten in alle Richtungen geschubst. Deshalb kommt von überall am Himmel blaues Licht zu deinen Augen, und der Himmel sieht blau aus.', []),
    ],
  },
  6: {
    i: "In the lab: discussing an experiment and its results (fictional students). // Laboratuvarda: bir deneyi ve sonuçlarını tartışmak (kurgusal öğrenciler). // U laboratoriji: diskusija o eksperimentu i rezultatima (izmišljeni studenti).",
    v: [n('Messfehler', 'm', 'die Messfehler', "measurement error // ölçüm hatası // greška mjerenja"), w('signifikant', 'adjective', "significant (statistically) // anlamlı (istatistiksel) // značajan (statistički)"), n('Abweichung', 'f', 'die Abweichungen', "deviation // sapma // odstupanje")],
    r: 'messung probe-sample auswerten widerlegen',
    d: dl("Im Labor // Laboratuvarda // U laboratoriji", "Two biology students, Selin and Tobias, look at the results of their experiment on plant growth. // İki biyoloji öğrencisi Selin ve Tobias, bitki büyümesi üzerine yaptıkları deneyin sonuçlarına bakıyor. // Dvoje studenata biologije, Selin i Tobias, gledaju rezultate svog eksperimenta o rastu biljaka.", [
      ['Tobias', 'Schau mal, die Pflanzen mit dem neuen Dünger sind im Schnitt nur zwei Millimeter größer. Das ist doch enttäuschend.', "Look, the plants with the new fertiliser are on average only two millimetres taller. That's disappointing. // Bak, yeni gübreli bitkiler ortalama sadece iki milimetre daha uzun. Hayal kırıklığı. // Pogledaj, biljke s novim gnojivom su u prosjeku samo dva milimetra veće. To je razočaravajuće."],
      ['Selin', 'Ist der Unterschied überhaupt signifikant? Bei nur zwölf Pflanzen pro Gruppe kann das auch ein Zufall sein.', "Is the difference even significant? With only twelve plants per group it could be chance. // Fark anlamlı mı ki? Grup başına sadece on iki bitkiyle bu tesadüf de olabilir. // Je li razlika uopće značajna? Sa samo dvanaest biljaka po grupi to može biti i slučajnost."],
      ['Tobias', 'Stimmt. Und bei Pflanze sieben gibt es eine starke Abweichung. Vielleicht ein Messfehler?', "True. And there's a big deviation for plant seven. Maybe a measurement error? // Doğru. Yedinci bitkide de büyük bir sapma var. Belki ölçüm hatası? // Tačno. A kod biljke sedam ima veliko odstupanje. Možda greška mjerenja?"],
      ['Selin', 'Möglich. Die dürfen wir aber nicht einfach rausnehmen, nur weil sie nicht passt. Das wäre unsauber. Wir müssen sie im Bericht erwähnen und begründen.', "Possibly. But we can't just remove it because it doesn't fit. That would be sloppy. We have to mention it in the report and explain it. // Olabilir. Ama sadece uymuyor diye onu çıkaramayız. Bu düzgün olmaz. Raporda belirtip gerekçelendirmeliyiz. // Moguće. Ali ne smijemo je jednostavno izbaciti samo zato što ne odgovara. To bi bilo nekorektno. Moramo je spomenuti u izvještaju i obrazložiti."],
      ['Tobias', 'Also ist unsere Hypothese widerlegt?', "So our hypothesis has been refuted? // Yani hipotezimiz çürütüldü mü? // Znači, naša hipoteza je opovrgnuta?"],
      ['Selin', 'Widerlegt würde ich nicht sagen. Sie lässt sich mit diesen Daten einfach weder bestätigen noch widerlegen. Wir bräuchten eine größere Stichprobe.', "I wouldn't say refuted. It simply can be neither confirmed nor refuted with this data. We'd need a bigger sample. // Çürütüldü demezdim. Bu verilerle ne doğrulanabilir ne de çürütülebilir. Daha büyük bir örneklem gerekirdi. // Ne bih rekla opovrgnuta. Ona se s ovim podacima jednostavno ne može ni potvrditi ni opovrgnuti. Trebao bi nam veći uzorak."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Selin vorsichtig mit dem Ergebnis?', ['Die Stichprobe ist klein, der Unterschied könnte Zufall sein.', 'Der Dünger ist zu teuer.', 'Die Pflanzen sind gestorben.'], 0),
      C('dialogue_comprehension', 'Was wollen sie mit dem Wert von Pflanze sieben machen?', ['ihn im Bericht erwähnen und begründen', 'ihn löschen', 'ihn verdoppeln'], 0),
      C('speaker_intention', 'Was drückt Selin mit „Widerlegt würde ich nicht sagen“ aus?', ['Sie korrigiert Tobias’ Schlussfolgerung vorsichtig.', 'Sie stimmt Tobias voll zu.', 'Sie will nicht mehr reden.'], 0),
      C('appropriate_response', 'Ein Kommilitone schlägt vor, „störende“ Messwerte einfach zu löschen. Was antworten Sie?', ['Das wäre unsauber – wir sollten die Abweichung dokumentieren und erklären.', 'Gute Idee, dann sieht es schöner aus.', 'Dann löschen wir am besten alle Daten.'], 0),
    ],
  },
  7: {
    i: "Describing processes step by step: heat, dissolve, filter. // Süreçleri adım adım anlatmak: ısıtmak, çözmek, süzmek. // Opisivanje procesa korak po korak: zagrijati, otopiti, filtrirati.",
    v: [
      vb('erhitzen', 'erhitzt|erhitzte|hat erhitzt', "to heat // ısıtmak // zagrijati"),
      vb('abkühlen', 'kühlt ab|kühlte ab|ist abgekühlt', "to cool down // soğumak // ohladiti se", { n: "transitive with haben: etwas abkühlen lassen / hat abgekühlt. // geçişli: haben. // prelazno: haben." }),
      vb('verdampfen', 'verdampft|verdampfte|ist verdampft', "to evaporate // buharlaşmak // ispariti"),
      vb('auflösen', 'löst auf|löste auf|hat aufgelöst', "to dissolve // çözmek, eritmek // otopiti|rastvoriti"),
      vb('filtern', 'filtert|filterte|hat gefiltert', "to filter // süzmek // filtrirati"),
      vb('hinzufügen', 'fügt hinzu|fügte hinzu|hat hinzugefügt', "to add // eklemek // dodati"),
      n('Lösung', 'f', 'die Lösungen', "solution (chemistry) // çözelti // otopina|rastvor", { id: 'loesung-chemie', n: "Also: solution to a problem. // Ayrıca: bir sorunun çözümü. // Također: rješenje problema." }),
      n('Gefäß', 'n', 'die Gefäße', "container, vessel // kap // posuda"),
      n('Rückstand', 'm', 'die Rückstände', "residue // kalıntı // talog|ostatak"),
      vb('verrühren', 'verrührt|verrührte|hat verrührt', "to stir, to mix // karıştırmak // promiješati"),
    ],
    s: [
      s('Zunächst wird das Salz in warmem Wasser aufgelöst, anschließend wird die Lösung gefiltert.', "First the salt is dissolved in warm water, then the solution is filtered. // Önce tuz ılık suda çözülür, ardından çözelti süzülür. // Najprije se so otopi u toploj vodi, a zatim se otopina filtrira.", 'aufgelöst'),
      s('Wenn das Wasser verdampft ist, bleiben im Gefäß weiße Kristalle als Rückstand.', "When the water has evaporated, white crystals remain in the container as residue. // Su buharlaşınca kapta kalıntı olarak beyaz kristaller kalır. // Kad voda ispari, u posudi ostanu bijeli kristali kao talog.", 'verdampft'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Schritte (Salz aus Salzwasser gewinnen).', 'Salz und Sand werden in Wasser verrührt. || Das Salz löst sich auf. || Die Mischung wird gefiltert, der Sand bleibt im Filter. || Die Lösung wird erhitzt, bis das Wasser verdampft. || Im Gefäß bleibt Salz zurück.', { unit: 'sentence' }),
      M('definition_matching', [['verdampfen', 'Eine Flüssigkeit wird zu Gas.'], ['filtern', 'feste Teile von einer Flüssigkeit trennen'], ['auflösen', 'Ein fester Stoff verschwindet in einer Flüssigkeit.'], ['abkühlen', 'kälter werden']]),
      Z('multiple_blanks', 'Zuerst wird das Wasser ___. Dann wird der Zucker ___. Zum Schluss lässt man alles ___.', [['erhitzt', ['erhitzt', 'hinzugefügt', 'abkühlen']], ['hinzugefügt', ['erhitzt', 'hinzugefügt', 'abkühlen']], ['abkühlen', ['erhitzt', 'hinzugefügt', 'abkühlen']]]),
    ],
  },
  8: {
    i: "Max Planck, Fraunhofer & Co.: major research institutions in Germany. // Max Planck, Fraunhofer & Co.: Almanya'daki büyük araştırma kurumları. // Max Planck, Fraunhofer & Co.: velike istraživačke institucije u Njemačkoj.",
    v: [n('Grundlagenforschung', 'f', '(kein Plural)', "basic research // temel araştırma // fundamentalno istraživanje"), w('anwendungsorientiert', 'adjective', "application-oriented // uygulama odaklı // primijenjen|orijentiran na primjenu"), n('Forschungseinrichtung', 'f', 'die Forschungseinrichtungen', "research institution // araştırma kurumu // istraživačka ustanova")],
    rd: rd('Wer forscht in Deutschland?', 'culture', `
Ein großer Teil der Forschung in Deutschland findet an Universitäten statt. Daneben gibt es jedoch große außeruniversitäre Forschungseinrichtungen, die vom Bund und den Ländern finanziert werden. Die vier bekanntesten unterscheiden sich vor allem darin, welche Art von Forschung sie betreiben.

Die Max-Planck-Gesellschaft, benannt nach dem Physiker Max Planck, widmet sich der Grundlagenforschung. Ihre Institute suchen nach neuem Wissen, ohne dass sofort ein praktischer Nutzen erkennbar sein muss – etwa in der Astrophysik, der Hirnforschung oder der Sprachwissenschaft.

Die Fraunhofer-Gesellschaft arbeitet dagegen anwendungsorientiert. Sie forscht häufig im Auftrag von Unternehmen und entwickelt neue Verfahren und Produkte. Ein bekanntes Beispiel ist das Audioformat MP3, an dessen Entwicklung ein Fraunhofer-Institut maßgeblich beteiligt war.

Die Helmholtz-Gemeinschaft betreibt große Forschungszentren und Infrastrukturen, zum Beispiel für Energie-, Gesundheits- oder Klimaforschung. Die Leibniz-Gemeinschaft schließlich vereint sehr unterschiedliche Institute, darunter auch Forschungsmuseen.

Für junge Forschende aus dem Ausland sind diese Einrichtungen attraktiv: In vielen Instituten ist Englisch die Arbeitssprache. Wer allerdings länger bleiben will, merkt schnell, dass Deutschkenntnisse den Alltag erheblich erleichtern.`,
      [['außeruniversitär', "non-university // üniversite dışı // vanuniverzitetski"], ['sich widmen', "to devote oneself // kendini adamak // posvetiti se"], ['im Auftrag', "on behalf of, commissioned by // adına, siparişiyle // po narudžbi"], ['maßgeblich', "decisively // belirleyici biçimde // presudno|značajno"], ['vereinen', "to unite // birleştirmek // ujediniti"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um große außeruniversitäre Forschungseinrichtungen und ihre Schwerpunkte', 'um die Geschichte der Universitäten', 'um Studiengebühren'], 0),
        q('specific_information', 'Welche Einrichtung konzentriert sich auf Grundlagenforschung?', ['die Max-Planck-Gesellschaft', 'die Fraunhofer-Gesellschaft', 'die Leibniz-Gemeinschaft'], 0),
        q('mc_comprehension', 'Wofür ist die Fraunhofer-Gesellschaft u. a. bekannt?', ['für ihre Beteiligung an der Entwicklung von MP3', 'für Museen', 'für Astrophysik'], 0),
        TF('Laut Text braucht man in Forschungsinstituten auf keinen Fall Deutsch.', false),
      ]),
    x: [
      K('word_categorization', [['Grundlagenforschung', ['Wie funktioniert das Gedächtnis?', 'Wie sind Galaxien entstanden?']], ['anwendungsorientierte Forschung', ['eine leichtere Autobatterie entwickeln', 'ein besseres Audioformat entwickeln']]]),
      C('synonym_selection', 'Welches Wort passt zu „maßgeblich beteiligt“?', ['entscheidend beteiligt', 'kaum beteiligt', 'zufällig beteiligt'], 0),
    ],
  },
  9: {
    i: "Writing a description of an experiment with passive alternatives. // Edilgen alternatifleriyle bir deney betimlemesi yazmak. // Pisanje opisa eksperimenta s alternativama pasivu.",
    v: [n('Versuchsaufbau', 'm', 'die Versuchsaufbauten', "experimental set-up // deney düzeneği // postavka eksperimenta"), n('Durchführung', 'f', 'die Durchführungen', "execution, procedure // uygulama, yürütme // izvođenje")],
    r: 'erhitzen aufloesen filtern loesung-chemie messbar',
    x: [
      W('description', "Describe a simple experiment (e.g. from school, or the salt-water experiment) in an impersonal scientific style (120–150 words): aim, set-up, procedure, result, conclusion. Use at least one each of: passive, sich lassen, sein + zu, an adjective in -bar. // Basit bir deneyi kişisel olmayan bilimsel bir üslupla anlatın (120–150 sözcük): amaç, düzenek, yürütme, sonuç, çıkarım. // Opišite jednostavan eksperiment bezličnim naučnim stilom (120–150 riječi): cilj, postavka, izvođenje, rezultat, zaključak.", 120, 150, ['structure', 'grammar', 'formality', 'vocabulary'],
        'Versuch: Lässt sich Salz aus Salzwasser zurückgewinnen?\n\nZiel: Es soll gezeigt werden, dass gelöstes Salz nicht verschwindet, sondern sich wieder vom Wasser trennen lässt.\n\nVersuchsaufbau: Benötigt werden ein Becherglas, ein Filter, eine Heizplatte, Wasser, Salz und Sand.\n\nDurchführung: Zunächst werden Salz und Sand in warmem Wasser verrührt. Das Salz löst sich dabei auf, der Sand nicht. Anschließend wird die Mischung gefiltert. Die Lösung wird dann erhitzt, bis das Wasser vollständig verdampft ist. Dabei ist eine Schutzbrille zu tragen.\n\nErgebnis: Im Gefäß bleibt ein weißer Rückstand zurück. Mit der Lupe sind deutlich Kristalle erkennbar.\n\nSchlussfolgerung: Das Salz war in der Lösung weiterhin vorhanden. Gelöste Stoffe lassen sich also durch Verdampfen vom Wasser trennen.',
        ["headings: Ziel, Aufbau, Durchführung, Ergebnis, Schlussfolgerung // başlıklar // naslovi", "impersonal style (no ich) // kişisel olmayan üslup // bezlični stil", "passive, sich lassen, sein + zu, -bar // edilgen, sich lassen, sein + zu, -bar // pasiv, sich lassen, sein + zu, -bar", "logical connectors (zunächst, anschließend, dabei) // bağlaçlar // veznici"]),
    ],
  },
  10: {
    i: "Review: science vocabulary and varied passive forms. // Tekrar: bilim sözcükleri ve çeşitli edilgen biçimler. // Ponavljanje: naučni vokabular i različiti pasivni oblici.",
    g: ['de-g-passive-modal', "Passive with modal verbs (muss geprüft werden) and its alternatives (ist zu prüfen, lässt sich prüfen, ist prüfbar) – choose by register and meaning. // Kiplik fiilli edilgen ve alternatifleri – üsluba ve anlama göre seçin. // Pasiv s modalnim glagolima i alternative – birajte prema registru i značenju.",
      [['Die Proben müssen gekühlt werden. = Die Proben sind zu kühlen.', "The samples must be cooled. // Numuneler soğutulmalıdır. // Uzorci se moraju hladiti."]]],
    r: 'versuch-experiment ergebnis messen schlussfolgerung widerlegen probe-sample auswerten bahnbrechend grundlagenforschung machbar vergleichbar signifikant abweichung',
    x: [
      I('sentence_transformation', 'Formen Sie um (sein + zu): Der Antrag muss vollständig ausgefüllt werden.', ['Der Antrag ist vollständig auszufüllen.']),
      I('sentence_transformation', 'Formen Sie um (sich lassen): Die Abweichung kann nicht erklärt werden.', ['Die Abweichung lässt sich nicht erklären.']),
      C('correct_sentence_selection', 'Welche Umformung hat dieselbe Bedeutung wie „Das Ziel kann erreicht werden“?', ['Das Ziel ist erreichbar.', 'Das Ziel ist zu erreichen werden.', 'Das Ziel lässt erreicht.'], 0),
      Z('affix_exercise', 'Die Ergebnisse sind nicht vergleich___. Der Fehler war unvermeid___.', [['bar', ['bar', 'lich', 'ig']], ['bar', ['bar', 'los', 'ung']]]),
      P('presentation', { text: 'Stellen Sie in ca. 1 Minute ein Forschungsthema vor, das Sie interessiert: Was wird untersucht? Wie lässt es sich untersuchen? Warum ist es wichtig?', model: 'Mich interessiert, wie Kinder zwei Sprachen gleichzeitig lernen. Untersucht wird zum Beispiel, wann sie die Sprachen trennen können. Das lässt sich mit Aufnahmen von Gesprächen in der Familie beobachten. Das Thema ist wichtig, weil viele Kinder mehrsprachig aufwachsen.' }),
    ],
  },
};
