const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Qualifying statements: words that make an opinion less absolute. // İfadeleri sınırlamak: bir görüşü daha az kesin yapan sözcükler. // Ograđivanje izjava: riječi koje mišljenje čine manje apsolutnim.",
    v: [
      w('gewissermaßen', 'adverb', "to a certain extent, so to speak // bir bakıma // u određenoj mjeri|takoreći"),
      w('im Grunde', 'phrase', "basically, essentially // aslında, esasen // u osnovi"),
      w('tendenziell', 'adverb', "tendentially, on the whole // genel eğilim olarak // uglavnom|generalno uzevši", { n: "Not 'tendentious' (= tendenziös). // 'Taraflı' anlamına gelmez (= tendenziös). // Ne znači 'pristrasan' (= tendenziös)." }),
      w('bedingt', 'adverb', "to a limited extent // kısmen, sınırlı ölçüde // uslovno|djelimično", { id: 'bedingt-eingeschraenkt' }),
      w('differenziert', 'adjective', "nuanced, differentiated // ayrıntılı, farklı yönleri gözeten // nijansiran|diferenciran"),
      n('Verallgemeinerung', 'f', 'die Verallgemeinerungen', "generalization // genelleme // generalizacija|uopštavanje"),
      n('Grauzone', 'f', 'die Grauzonen', "grey area // gri alan // siva zona"),
      w('zwiespältig', 'adjective', "ambivalent, mixed // çelişkili, karışık // ambivalentan|podvojen"),
      w('eindeutig', 'adjective', "clear, unambiguous // açık, kesin // jednoznačan|jasan"),
      n('Nuance', 'f', 'die Nuancen', "nuance // nüans, ince fark // nijansa"),
    ],
    r: 'pauschal relativieren abwaegen einerseits',
    s: [
      s('Das stimmt bedingt – im Grunde hängt es von der Situation ab.', "That's true to a limited extent – basically it depends on the situation. // Bu kısmen doğru – aslında duruma bağlı. // To je djelimično tačno – u osnovi zavisi od situacije.", 'bedingt'),
      s('Tendenziell nutzen jüngere Menschen häufiger das Fahrrad, aber das ist eine Verallgemeinerung.', "On the whole, younger people use bicycles more often, but that's a generalization. // Genel eğilim olarak gençler daha sık bisiklet kullanıyor ama bu bir genelleme. // Mlađi ljudi uglavnom češće koriste bicikl, ali to je generalizacija.", 'Tendenziell'),
    ],
    x: [
      M('definition_matching', [['tendenziell', 'in der Tendenz, meistens, aber nicht immer'], ['zwiespältig', 'mit positiven und negativen Gefühlen'], ['die Grauzone', 'ein Bereich, der nicht klar geregelt ist'], ['eindeutig', 'ganz klar, ohne Zweifel']]),
      C('antonym_selection', 'Was ist das Gegenteil von „differenziert“?', ['pauschal', 'tendenziell', 'gewissermaßen'], 0),
      K('word_categorization', [['absolut', ['immer', 'eindeutig', 'auf jeden Fall']], ['relativierend', ['tendenziell', 'bedingt', 'gewissermaßen']]]),
      C('vocabulary_in_context', 'Meine Gefühle zu dem Umzug sind ___: Ich freue mich, aber ich bin auch traurig.', ['zwiespältig', 'eindeutig', 'pauschal'], 0),
    ],
  },
  2: {
    i: "Softening opinions with Konjunktiv II: Ich würde eher sagen … Es wäre zu überlegen … // Konjunktiv II ile görüşleri yumuşatmak. // Ublažavanje mišljenja konjunktivom II.",
    g: ['de-g-konjunktiv-ii-hedging', "Use würde + sagen/meinen/vorschlagen and wäre/hätte/könnte/dürfte to make statements tentative: Ich würde eher sagen … Es wäre zu überlegen, ob … Das dürfte schwierig werden. // würde + sagen/meinen ve wäre/hätte/könnte/dürfte ile ifadeleri temkinli yapın. // Sa würde + sagen/meinen i wäre/hätte/könnte/dürfte izjave činite opreznijim.",
      [['Man könnte meinen, dass das Problem gelöst ist – aber ich würde eher sagen, es hat sich nur verschoben.', "One might think the problem is solved – but I'd rather say it has only shifted. // Sorunun çözüldüğü düşünülebilir – ama ben daha çok sadece yer değiştirdiğini söylerdim. // Moglo bi se pomisliti da je problem riješen – ali prije bih rekao da se samo pomjerio."]]],
    v: [
      w('denkbar', 'adjective', "conceivable // düşünülebilir // zamisliv|moguć"),
      vb('vorschlagen', 'schlägt vor|schlug vor|hat vorgeschlagen', "to suggest // önermek // predložiti", { id: 'vorschlagen-diplomatisch' }),
    ],
    r: 'tendenziell im-grunde',
    s: [
      s('Es wäre denkbar, die Sitzung auf nächste Woche zu verlegen.', "It would be conceivable to move the meeting to next week. // Toplantıyı gelecek haftaya almak düşünülebilir. // Bilo bi moguće sastanak prebaciti na sljedeću sedmicu.", 'wäre denkbar'),
    ],
    x: [
      I('sentence_transformation', 'Formulieren Sie vorsichtiger mit „Es wäre zu überlegen, ob …“: Wir sollten mehr Personal einstellen.', ['Es wäre zu überlegen, ob wir mehr Personal einstellen.', 'Es wäre zu überlegen, ob wir mehr Personal einstellen sollten.']),
      I('sentence_transformation', 'Formulieren Sie vorsichtiger mit „Das dürfte …“: Das wird teuer.', ['Das dürfte teuer werden.']),
      Z('multiple_blanks', 'Ich ___ eher sagen, dass es ___ sinnvoller ___, früher anzufangen.', [['würde', ['würde', 'wäre', 'hätte']], ['vielleicht', ['vielleicht', 'eindeutig', 'nie']], ['wäre', ['wäre', 'würde', 'ist']]]),
      C('correct_sentence_selection', 'Welcher Satz ist grammatisch korrekt?', ['Man könnte meinen, dass die Lösung einfach ist.', 'Man könnte meinen, dass die Lösung ist einfach.', 'Man würde könnte meinen, dass die Lösung einfach ist.'], 0),
      O('word_ordering', 'Bilden Sie einen diplomatischen Satz.', 'Ich || hätte || da || gewisse || Bedenken'),
    ],
  },
  3: {
    i: "Giving feedback to a colleague constructively and diplomatically. // Bir iş arkadaşına yapıcı ve diplomatik geri bildirim vermek. // Davanje konstruktivne i diplomatske povratne informacije kolegi.",
    g: ['de-g-konjunktiv-ii-hedging', "Feedback sandwich: start with something positive, then hedge the criticism (Ich würde vielleicht … Es wäre gut, wenn …), end with encouragement. // Önce olumlu bir şey, sonra yumuşatılmış eleştiri, sonunda cesaretlendirme. // Prvo nešto pozitivno, pa ublažena kritika, na kraju ohrabrenje.",
      [['Es wäre vielleicht hilfreich, wenn du die Zahlen auf einer Folie zusammenfasst.', "It might be helpful if you summarized the figures on one slide. // Rakamları tek bir slaytta özetlersen belki faydalı olur. // Možda bi bilo korisno da brojke sažmeš na jednom slajdu."]]],
    v: [
      w('konstruktiv', 'adjective', "constructive // yapıcı // konstruktivan"),
      n('Verbesserungsvorschlag', 'm', 'die Verbesserungsvorschläge', "suggestion for improvement // iyileştirme önerisi // prijedlog za poboljšanje"),
      vb('ansprechen', 'spricht an|sprach an|hat angesprochen', "to address, to raise (a topic) // (bir konuyu) açmak // pokrenuti (temu)|spomenuti", { id: 'ansprechen-thema' }),
    ],
    r: 'rueckmeldung kritik',
    d: dl("Feedback geben // Geri bildirim vermek // Davanje povratne informacije", "Selma has just given a presentation to a client. Her colleague Daniel, who has more experience, gives her feedback afterwards. // Selma bir müşteriye sunum yaptı. Daha deneyimli iş arkadaşı Daniel ona geri bildirim veriyor. // Selma je upravo održala prezentaciju klijentu. Njen iskusniji kolega Daniel joj daje povratnu informaciju.", [
      ['Selma', 'Und, wie fandest du es? Sei ruhig ehrlich.', "So, what did you think? Feel free to be honest. // Eee, nasıl buldun? Dürüst olabilirsin. // I, kako ti se činilo? Slobodno budi iskren."],
      ['Daniel', 'Also, insgesamt fand ich es gelungen. Deine Einleitung war richtig stark, da hattest du die Leute sofort.', "Well, overall I thought it went well. Your introduction was really strong – you had people right away. // Genel olarak başarılı buldum. Girişin gerçekten güçlüydü, insanları hemen yakaladın. // Pa, sve u svemu, mislim da je uspjelo. Uvod ti je bio baš jak, odmah si pridobila ljude."],
      ['Selma', 'Danke. Aber?', "Thanks. But? // Teşekkürler. Ama? // Hvala. Ali?"],
      ['Daniel', 'Na ja, ein Punkt wäre vielleicht die Länge. Im Mittelteil waren es ziemlich viele Zahlen auf einmal. Ich hatte den Eindruck, dass der Kunde da etwas abgeschaltet hat.', "Well, one point might be the length. In the middle part there were quite a lot of figures at once. I had the impression that the client switched off a bit there. // Şey, bir nokta belki uzunluk olabilir. Orta bölümde bir seferde epey çok rakam vardı. Müşterinin orada biraz koptuğu izlenimini edindim. // Pa, jedna stvar bi možda bila dužina. U srednjem dijelu je bilo dosta brojki odjednom. Imao sam utisak da se klijent tu malo isključio."],
      ['Selma', 'Hm, stimmt, das habe ich auch gemerkt. Was würdest du vorschlagen?', "Hm, true, I noticed that too. What would you suggest? // Hmm, doğru, ben de fark ettim. Ne önerirdin? // Hm, tačno, i ja sam to primijetila. Šta bi ti predložio?"],
      ['Daniel', 'Ich würde die wichtigsten drei Zahlen auf eine Folie packen und den Rest in den Anhang. Dann bleibt mehr Zeit für Fragen.', "I'd put the three most important figures on one slide and the rest in the appendix. Then there's more time for questions. // En önemli üç rakamı bir slayta koyar, gerisini eke koyardım. O zaman sorulara daha çok zaman kalır. // Ja bih tri najvažnije brojke stavio na jedan slajd, a ostatak u prilog. Onda ostaje više vremena za pitanja."],
      ['Selma', 'Gute Idee. Sonst noch etwas?', "Good idea. Anything else? // İyi fikir. Başka bir şey? // Dobra ideja. Još nešto?"],
      ['Daniel', 'Nur eine Kleinigkeit: Du könntest etwas öfter Blickkontakt mit dem Publikum suchen. Aber ehrlich, für deine erste Kundenpräsentation war das richtig gut.', "Just a small thing: you could look for eye contact with the audience a bit more often. But honestly, for your first client presentation that was really good. // Küçük bir şey: Dinleyicilerle biraz daha sık göz teması kurabilirsin. Ama açıkçası ilk müşteri sunumun için gerçekten iyiydi. // Samo sitnica: mogla bi malo češće tražiti kontakt očima s publikom. Ali iskreno, za tvoju prvu prezentaciju klijentu bilo je baš dobro."],
    ]),
    x: [
      O('sentence_ordering', 'In welcher Reihenfolge gibt Daniel Feedback?', 'etwas Positives nennen || einen Kritikpunkt vorsichtig ansprechen || einen konkreten Verbesserungsvorschlag machen || eine Kleinigkeit ergänzen || ermutigend abschließen', { unit: 'sentence' }),
      C('dialogue_comprehension', 'Was kritisiert Daniel hauptsächlich?', ['zu viele Zahlen auf einmal im Mittelteil', 'die Einleitung', 'Selmas Kleidung'], 0),
      C('speaker_intention', 'Warum sagt Daniel „ein Punkt wäre vielleicht die Länge“ und nicht „Es war zu lang“?', ['Er will die Kritik höflich und vorsichtig formulieren.', 'Er ist sich nicht sicher, wie lang es war.', 'Er hat nicht zugehört.'], 0),
      I('listen_type', 'Was schlägt Daniel vor? Ergänzen Sie: „Ich würde die wichtigsten drei Zahlen auf eine ___ packen.“', ['Folie']),
      P('spoken_dialogue', { q: 'Ein Kollege fragt Sie nach Feedback zu seinem Bericht. Er ist gut strukturiert, aber hat viele Tippfehler. Geben Sie konstruktives Feedback.', model: 'Insgesamt finde ich den Bericht sehr gut strukturiert, man findet sich sofort zurecht. Ein Punkt wäre vielleicht die Rechtschreibung: Es sind noch ein paar Tippfehler drin. Ich würde ihn vor dem Abschicken noch einmal Korrektur lesen lassen. Aber inhaltlich ist er wirklich überzeugend.' }, { hint: 'positive point – hedged criticism – suggestion – encouragement // olumlu nokta – yumuşatılmış eleştiri – öneri – cesaretlendirme // pozitivna stvar – ublažena kritika – prijedlog – ohrabrenje' }),
    ],
  },
  4: {
    i: "Neither black nor white: a nuanced commentary (model text). // Ne siyah ne beyaz: dengeli bir yorum yazısı (örnek metin). // Ni crno ni bijelo: nijansiran komentar (model tekst).",
    v: [
      w('vorschnell', 'adjective', "hasty, premature // aceleci // ishitren"),
      n('Zwischenton', 'm', 'die Zwischentöne', "nuance, shade (lit. intermediate tone) // ara ton, nüans // međuton|nijansa"),
      vb('zuspitzen', 'spitzt zu|spitzte zu|hat zugespitzt', "to exaggerate, to sharpen (a debate) // sivriltmek, keskinleştirmek // zaoštriti"),
      w('vielschichtig', 'adjective', "complex, multi-layered // çok katmanlı // višeslojan"),
    ],
    r: 'differenziert pauschal verallgemeinerung grauzone',
    rd: rd('Weder schwarz noch weiß', 'essay', `
Ein Kommentar aus einem Lernmagazin – die Autorin und ihre Meinung sind fiktiv.

Wer heute eine öffentliche Debatte verfolgt, könnte meinen, es gebe nur noch zwei Lager: dafür oder dagegen, richtig oder falsch. Ob es um Homeoffice, Tempolimits oder Ernährung geht – Diskussionen werden gern zugespitzt, und wer Zwischentöne anbringt, gilt schnell als unentschlossen.

Dabei sind die meisten gesellschaftlichen Fragen vielschichtig. Nehmen wir das Homeoffice: Für viele Beschäftigte bedeutet es mehr Freiheit und weniger Pendelzeit. Gleichzeitig fehlt manchen der Austausch mit Kolleginnen und Kollegen, und Berufseinsteiger lernen tendenziell weniger, wenn sie nicht neben erfahrenen Leuten sitzen. Die ehrliche Antwort auf die Frage „Ist Homeoffice gut?“ lautet also: Es kommt darauf an – für wen, in welchem Beruf, in welchem Umfang.

Nun könnte man einwenden, dass „Es kommt darauf an“ eine bequeme Ausrede sei, um sich nicht festzulegen. Da würde ich teilweise zustimmen: Wer jede Frage relativiert, trägt zur Debatte wenig bei. Differenziert zu denken heißt aber nicht, keine Meinung zu haben. Es heißt, die eigene Position zu begründen und zugleich anzuerkennen, wo sie an Grenzen stößt.

Vielleicht wäre schon viel gewonnen, wenn wir in Diskussionen öfter fragen würden: „Unter welchen Bedingungen hast du recht?“ statt „Warum liegst du falsch?“. Das würde nicht jeden Streit beenden – aber es könnte vorschnelle Urteile seltener machen.`,
      [['das Lager', "camp (side in a debate) // kamp, taraf // tabor"], ['anbringen', "to put forward, to mention // dile getirmek // iznijeti"], ['sich festlegen', "to commit oneself // kesin karar vermek // opredijeliti se"], ['an Grenzen stoßen', "to reach limits // sınırlara dayanmak // doći do granica"], ['das Urteil', "judgement // yargı // sud|presuda"]],
      [
        q('main_idea', 'Was ist die zentrale These der Autorin?', ['Viele Fragen sind vielschichtig; man sollte differenziert, aber trotzdem mit eigener Position diskutieren.', 'Homeoffice ist schlecht.', 'Man sollte nie eine Meinung haben.'], 0),
        q('specific_information', 'Welchen Nachteil des Homeoffice nennt die Autorin?', ['Berufseinsteiger lernen tendenziell weniger.', 'Homeoffice ist zu teuer.', 'Man arbeitet zu viel.'], 0),
        q('mc_comprehension', 'Wie reagiert die Autorin auf den Einwand, „Es kommt darauf an“ sei eine Ausrede?', ['Sie stimmt teilweise zu, betont aber, dass Differenzieren nicht Meinungslosigkeit bedeutet.', 'Sie lehnt ihn vollständig ab.', 'Sie ignoriert ihn.'], 0),
        TF('Die Autorin schlägt vor, öfter zu fragen: „Warum liegst du falsch?“', false),
        q('contextual_vocabulary', '„Zwischentöne anbringen“ bedeutet hier:', ['auf Nuancen und Abstufungen hinweisen', 'leise sprechen', 'Musik machen'], 0),
      ]),
    x: [
      C('main_idea', 'Welche Überschrift passt auch zum Text?', ['Mehr Mut zum „Es kommt darauf an“ – mit Begründung', 'Homeoffice abschaffen!', 'Warum Streit immer schlecht ist'], 0),
    ],
  },
  5: {
    i: "Partial agreement: agreeing and disagreeing at the same time. // Kısmi onay: aynı anda hem katılmak hem karşı çıkmak. // Djelimično slaganje: istovremeno slaganje i neslaganje.",
    g: ['de-g-konjunktiv-ii-hedging', "Partial agreement = concession + counterargument: Da würde ich Ihnen teilweise zustimmen, allerdings … / Das ist sicher richtig, nur würde ich zu bedenken geben, dass … // Kısmi onay = kabul + karşı argüman. // Djelimično slaganje = priznanje + protuargument.",
      [['Das ist sicher richtig, nur würde ich zu bedenken geben, dass nicht alle ein Auto haben.', "That's certainly true, but I would point out that not everyone has a car. // Bu kesinlikle doğru, yalnız herkesin arabası olmadığını hatırlatırdım. // To je sigurno tačno, samo bih napomenuo da nemaju svi auto."]]],
    v: [
      w('zu bedenken geben', 'phrase', "to point out (for consideration) // dikkate sunmak // napomenuti|skrenuti pažnju"),
      w('im Prinzip', 'phrase', "in principle // prensipte // u principu"),
      w('nachvollziehbar', 'adjective', "understandable, comprehensible // anlaşılır // razumljiv|shvatljiv"),
    ],
    r: 'zustimmen einraeumen einwand',
    s: [
      s('Ihr Argument ist nachvollziehbar, allerdings würde ich die Kosten anders bewerten.', "Your argument is understandable, but I would assess the costs differently. // Argümanınız anlaşılır, ancak maliyetleri farklı değerlendirirdim. // Vaš argument je razumljiv, ali troškove bih drugačije ocijenio.", 'nachvollziehbar'),
    ],
    x: [
      M('word_matching', [['Da würde ich Ihnen teilweise zustimmen, …', '… allerdings sehe ich ein Problem bei der Umsetzung.'], ['Im Prinzip haben Sie recht, …', '… nur gilt das nicht für kleine Firmen.'], ['Das ist nachvollziehbar, …', '… trotzdem würde ich anders entscheiden.']]),
      I('sentence_transformation', 'Reagieren Sie mit teilweiser Zustimmung: „Autos sollten aus der Innenstadt verbannt werden.“ (Beginnen Sie mit „Im Prinzip …“)', ['Im Prinzip haben Sie recht, allerdings brauchen manche Menschen das Auto.', 'Im Prinzip stimme ich zu, allerdings brauchen manche Menschen das Auto.', 'Im Prinzip ja, allerdings brauchen manche Menschen das Auto.']),
      C('appropriate_response', 'Jemand sagt: „Alle sollten vier Tage pro Woche arbeiten.“ Welche Antwort drückt teilweise Zustimmung aus?', ['Da würde ich teilweise zustimmen, allerdings ist das nicht in jedem Beruf möglich.', 'Genau, ohne Ausnahme!', 'Das ist völliger Unsinn.'], 0),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ich würde zu bedenken geben, dass das Zeit kostet.', 'Ich würde zu bedenken geben, dass das kostet Zeit.', 'Ich würde geben zu bedenken, dass das Zeit kostet.'], 0),
    ],
  },
  6: {
    i: "Reading between the lines: a radio interview with a diplomatic mayor (fictional). // Satır aralarını okumak: diplomatik bir belediye başkanıyla radyo röportajı (kurgusal). // Čitanje između redova: radio-intervju s diplomatskim gradonačelnikom (izmišljeno).",
    v: [
      w('zwischen den Zeilen', 'phrase', "between the lines // satır aralarında // između redova"),
      vb('ausweichen', 'weicht aus|wich aus|ist ausgewichen', "to evade, to dodge // kaçamak cevap vermek, kaçınmak // izbjeći|izmaknuti se"),
      n('Andeutung', 'f', 'die Andeutungen', "hint, insinuation // ima, ipucu // nagovještaj|aluzija"),
      w('ausweichend', 'adjective', "evasive // kaçamak // izbjegavajući"),
    ],
    r: 'diplomatisch kommentar',
    d: dl("Zwischen den Zeilen // Satır aralarında // Između redova", "Radio interview with the mayor of the fictional town Lindenau about a new swimming pool. All persons and plans are fictional. // Kurgusal Lindenau kasabasının belediye başkanıyla yeni bir yüzme havuzu hakkında radyo röportajı. Tüm kişiler ve planlar kurgusaldır. // Radio-intervju s gradonačelnicom izmišljenog grada Lindenaua o novom bazenu. Sve osobe i planovi su izmišljeni.", [
      ['Moderator', 'Frau Bürgermeisterin, viele Bürger fragen sich: Wird das neue Hallenbad wie geplant nächstes Jahr eröffnet?', "Madam Mayor, many citizens are wondering: will the new indoor pool open next year as planned? // Sayın Belediye Başkanı, birçok vatandaş merak ediyor: Yeni kapalı yüzme havuzu planlandığı gibi gelecek yıl açılacak mı? // Gospođo gradonačelnice, mnogi građani se pitaju: hoće li novi zatvoreni bazen biti otvoren sljedeće godine kako je planirano?"],
      ['Bürgermeisterin', 'Wir arbeiten mit Hochdruck daran. Ich würde sagen, wir sind auf einem guten Weg, auch wenn es hier und da noch Herausforderungen gibt.', "We're working flat out on it. I'd say we're on a good track, even if there are still challenges here and there. // Bunun üzerinde yoğun şekilde çalışıyoruz. İyi bir yolda olduğumuzu söylerdim, yer yer hâlâ zorluklar olsa da. // Radimo na tome punom parom. Rekla bih da smo na dobrom putu, iako tu i tamo još ima izazova."],
      ['Moderator', 'Das klingt nicht nach einem klaren Ja.', "That doesn't sound like a clear yes. // Bu net bir evet gibi gelmiyor. // To ne zvuči kao jasno da."],
      ['Bürgermeisterin', 'Nun, es wäre unseriös, Ihnen heute einen genauen Termin zu nennen. Die Baupreise haben sich bekanntlich verändert, und wir müssen verantwortungsvoll mit Steuergeld umgehen.', "Well, it would be unprofessional to give you an exact date today. Construction prices have, as is well known, changed, and we have to handle taxpayers' money responsibly. // Şey, bugün size kesin bir tarih vermek ciddiyetsizlik olurdu. Bilindiği gibi inşaat fiyatları değişti ve vergi parasını sorumlu şekilde kullanmalıyız. // Pa, bilo bi neozbiljno da Vam danas kažem tačan datum. Cijene gradnje su se, kao što je poznato, promijenile, i moramo odgovorno postupati s novcem poreznih obveznika."],
      ['Moderator', 'Heißt das, es wird teurer?', "Does that mean it will be more expensive? // Bu daha pahalı olacak demek mi? // Znači li to da će biti skuplje?"],
      ['Bürgermeisterin', 'Ich würde es so formulieren: Wir prüfen derzeit verschiedene Varianten. Es wäre denkbar, zunächst nur einen Teil des Bades zu eröffnen.', "I'd put it this way: we are currently examining various options. It would be conceivable to open only part of the pool at first. // Şöyle ifade ederdim: Şu anda farklı seçenekleri inceliyoruz. Önce havuzun yalnızca bir kısmını açmak düşünülebilir. // Ja bih to ovako formulisala: trenutno ispitujemo različite varijante. Bilo bi moguće najprije otvoriti samo dio bazena."],
      ['Moderator', 'Also: Verzögerung und Mehrkosten.', "So: delay and additional costs. // Yani: gecikme ve ek maliyet. // Dakle: kašnjenje i dodatni troškovi."],
      ['Bürgermeisterin', 'Das sind Ihre Worte. Ich bin zuversichtlich, dass die Bürgerinnen und Bürger am Ende ein schönes Bad bekommen.', "Those are your words. I'm confident that in the end the citizens will get a nice pool. // Bunlar sizin sözleriniz. Sonunda vatandaşların güzel bir havuza kavuşacağından eminim. // To su Vaše riječi. Uvjerena sam da će građani na kraju dobiti lijep bazen."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was kann man zwischen den Zeilen verstehen?', ['Das Bad wird wahrscheinlich später fertig und teurer.', 'Das Bad wird pünktlich eröffnet.', 'Das Bad wird nicht gebaut.'], 0),
      C('speaker_intention', 'Was bezweckt die Bürgermeisterin mit „Das sind Ihre Worte“?', ['Sie widerspricht nicht direkt, will die Aussage aber nicht selbst bestätigen.', 'Sie lobt den Moderator.', 'Sie gibt einen Fehler zu.'], 0),
      M('word_matching', [['„Wir sind auf einem guten Weg.“', 'Es ist noch nicht fertig.'], ['„Es gibt noch Herausforderungen.“', 'Es gibt Probleme.'], ['„Wir prüfen verschiedene Varianten.“', 'Der ursprüngliche Plan funktioniert so nicht.']]),
      Z('listen_complete', 'Es wäre ___, zunächst nur einen Teil des Bades zu eröffnen.', [['denkbar', ['denkbar', 'dankbar', 'deutlich']]]),
      C('true_false', 'Die Bürgermeisterin nennt einen genauen Eröffnungstermin.', ['richtig', 'falsch'], 1),
    ],
  },
  7: {
    i: "Expressing reservations and doubts politely. // Çekinceleri ve şüpheleri kibarca ifade etmek. // Uljudno izražavanje rezervi i sumnji.",
    v: [
      n('Bedenken', undefined, 'die Bedenken', "reservations, concerns // çekinceler, kaygılar // rezerve|sumnje", { n: "Usually plural: Bedenken haben/äußern. // Genellikle çoğul. // Obično u množini." }),
      vb('äußern', 'äußert|äußerte|hat geäußert', "to express, to voice // dile getirmek // izraziti|iznijeti"),
      n('Vorbehalt', 'm', 'die Vorbehalte', "reservation // çekince // ograda|rezerva"),
      w('skeptisch', 'adjective', "sceptical // kuşkucu // skeptičan"),
      vb('bezweifeln', 'bezweifelt|bezweifelte|hat bezweifelt', "to doubt // kuşku duymak // sumnjati u"),
      w('fraglich', 'adjective', "questionable, doubtful // şüpheli, belirsiz // upitan|neizvjestan"),
      w('heikel', 'adjective', "delicate, tricky // hassas, nazik // delikatan|škakljiv"),
    ],
    r: 'einwand zwiespaeltig',
    s: [
      s('Ich hätte da gewisse Bedenken, was den Zeitplan betrifft.', "I would have certain reservations as far as the schedule is concerned. // Zaman planı konusunda bazı çekincelerim olurdu. // Imao bih određene rezerve što se tiče rasporeda.", 'Bedenken'),
      s('Ob das Budget reicht, ist fraglich.', "Whether the budget is enough is questionable. // Bütçenin yetip yetmeyeceği şüpheli. // Upitno je da li budžet dovoljan.", 'fraglich'),
    ],
    x: [
      K('word_categorization', [['Zweifel äußern', ['Ich bezweifle, dass …', 'Ob das klappt, ist fraglich.', 'Ich bin da eher skeptisch.']], ['zustimmen', ['Da bin ich ganz Ihrer Meinung.', 'Das sehe ich genauso.', 'Völlig richtig.']]]),
      C('vocabulary_in_context', 'Das ist ein ___ Thema – wir sollten vorsichtig darüber sprechen.', ['heikles', 'eindeutiges', 'skeptisches'], 0),
      Z('fill_blank', 'Viele Anwohner haben ___ gegen das neue Projekt geäußert.', [['Bedenken', ['Bedenken', 'Bedenkung', 'Bedacht']]]),
      I('vocabulary_recall', 'Ein Verb: an etwas zweifeln = etwas ___', ['bezweifeln']),
      C('synonym_selection', 'Welches Wort bedeutet ungefähr dasselbe wie „Vorbehalt“?', ['Bedenken', 'Andeutung', 'Grauzone'], 0),
    ],
  },
  8: {
    i: "How direct can criticism be? Directness and diplomacy in different contexts. // Eleştiri ne kadar doğrudan olabilir? Farklı bağlamlarda doğrudanlık ve diplomasi. // Koliko kritika smije biti direktna? Direktnost i diplomatija u različitim kontekstima.",
    v: [
      n('Direktheit', 'f', '(kein Plural)', "directness // açık sözlülük // direktnost"),
      n('Taktgefühl', 'n', '(kein Plural)', "tact // incelik // takt"),
      w('sachlich', 'adjective', "objective, matter-of-fact // nesnel, konuya odaklı // objektivan|stvaran"),
      vb('übel nehmen', 'nimmt übel|nahm übel|hat übel genommen', "to take offence at // gücenmek, alınmak // zamjeriti"),
    ],
    r: 'direkt hoeflich unhoeflich missverstaendnis klischee vorurteil',
    rd: rd('Wie direkt darf Kritik sein?', 'culture', `
In Ratgebern zur interkulturellen Kommunikation liest man oft, dass im deutschsprachigen Raum Kritik vergleichsweise direkt geäußert werde. Ein Satz wie „Das funktioniert so nicht“ werde in einer Besprechung als sachliche Aussage verstanden, nicht als persönlicher Angriff. Solche Beschreibungen sind allerdings Verallgemeinerungen: Wie direkt jemand spricht, hängt auch von der Person, der Branche, dem Alter und der Situation ab.

Was in solchen Ratgebern häufig betont wird, ist die Trennung zwischen Sache und Person. Wer sagt „Ihr Bericht hat drei Fehler“, kritisiert den Bericht – nicht den Menschen. Viele Menschen aus anderen Kommunikationskulturen empfinden diese Direktheit zunächst als unhöflich. Umgekehrt kann es passieren, dass sehr vorsichtig formulierte Kritik gar nicht als Kritik erkannt wird.

Gleichzeitig gibt es auch im Deutschen zahlreiche Mittel, um Taktgefühl zu zeigen: den Konjunktiv II („Wäre es möglich, …?“), Abschwächungen wie „vielleicht“ oder „etwas“ und Formulierungen wie „Mir ist aufgefallen, dass …“. Besonders gegenüber Vorgesetzten, Kunden oder in emotionalen Situationen wählen viele Menschen eher indirekte Formen.

Für Lernende heißt das: Weder die Regel „Deutsche sind immer direkt“ noch das Gegenteil hilft weiter. Hilfreicher ist es, genau zuzuhören, wie Kolleginnen und Kollegen miteinander sprechen, und im Zweifel nachzufragen: „Habe ich Sie richtig verstanden, dass …?“ Und wenn einmal jemand etwas übel nimmt, lässt sich ein Missverständnis meist mit einem offenen Gespräch klären.`,
      [['der Ratgeber', "guidebook, advice book // rehber kitap // priručnik|savjetnik"], ['der Angriff', "attack // saldırı // napad"], ['die Branche', "industry, sector // sektör // branša"], ['die Abschwächung', "softening // yumuşatma // ublažavanje"], ['im Zweifel', "if in doubt // şüphe halinde // u slučaju sumnje"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Pauschale Regeln helfen wenig; man sollte genau beobachten und im Zweifel nachfragen.', 'Alle Deutschen sind unhöflich.', 'Im Deutschen gibt es keine höflichen Formen.'], 0),
        q('specific_information', 'Was wird laut Ratgebern häufig betont?', ['die Trennung zwischen Sache und Person', 'dass man nie kritisieren sollte', 'dass man immer den Konjunktiv benutzen muss'], 0),
        q('mc_comprehension', 'Welches Problem kann bei sehr vorsichtiger Kritik entstehen?', ['Sie wird eventuell gar nicht als Kritik erkannt.', 'Sie ist grammatisch falsch.', 'Sie dauert zu lange.'], 0),
        TF('Laut Text hängt Direktheit nur von der Nationalität ab.', false),
        q('contextual_vocabulary', 'Was bedeutet „jemandem etwas übel nehmen“?', ['wegen etwas gekränkt oder verärgert sein', 'jemandem etwas wegnehmen', 'jemanden krank machen'], 0),
      ]),
    x: [
      C('scenario_decision', 'Ihre Teamleiterin hat in einer Präsentation eine falsche Zahl genannt. Was tun Sie am ehesten?', ['Nach dem Meeting sagen: „Mir ist aufgefallen, dass die Zahl auf Folie 4 vielleicht nicht ganz stimmt.“', 'Laut vor allen rufen: „Das ist falsch!“', 'Nichts sagen und sich ärgern.'], 0),
      P('answer_spoken_question', { q: 'Wie direkt wird in Ihrer Muttersprache oder Ihrem Umfeld Kritik geäußert? Nennen Sie ein Beispiel und vermeiden Sie Verallgemeinerungen.', model: 'In meinem Umfeld wird Kritik eher indirekt geäußert, vor allem gegenüber älteren Menschen. Man sagt zum Beispiel nicht „Das ist falsch“, sondern eher „Vielleicht könnte man es auch anders machen“. Aber das hängt natürlich stark von der Person ab.' }, { hint: 'In meinem Umfeld … / Das hängt aber von … ab. // Benim çevremde … / Bu … bağlıdır. // U mom okruženju … / To ipak zavisi od …' }),
    ],
  },
  9: {
    i: "A delicate email: rejecting a request and criticizing diplomatically. // Hassas bir e-posta: bir talebi reddetmek ve diplomatik şekilde eleştirmek. // Delikatan e-mail: odbijanje zahtjeva i diplomatska kritika.",
    g: ['de-g-konjunktiv-ii-hedging', "In delicate emails, hedge both criticism and refusal: Leider wäre es uns nicht möglich … Ich hätte mir gewünscht, dass … Könnten wir vielleicht …? // Hassas e-postalarda hem eleştiriyi hem reddi yumuşatın. // U delikatnim e-mailovima ublažite i kritiku i odbijanje.",
      [['Ich hätte mir gewünscht, dass wir früher informiert worden wären.', "I would have wished that we had been informed earlier. // Daha önce bilgilendirilmiş olmayı isterdim. // Volio bih da smo ranije bili obaviješteni."]]],
    v: [
      vb('nachvollziehen', 'vollzieht nach|vollzog nach|hat nachvollzogen', "to understand, to follow (reasoning) // anlamak, takip etmek // shvatiti|razumjeti"),
      n('Anliegen', 'n', 'die Anliegen', "concern, request // talep, istek // molba|zahtjev"),
    ],
    r: 'bedenken heikel vorbehalt nachvollziehbar',
    x: [
      W('formal_email', "Your client asks you to deliver a project two weeks earlier than agreed, at no extra cost. Write a diplomatic email (130–170 words): thank them, show understanding, explain politely why that is not possible, express a reservation about quality, propose an alternative (e.g. partial delivery or extra resources at a cost). Use at least four hedged Konjunktiv II forms. // Müşteriniz projeyi ek ücret olmadan iki hafta erken istiyor. Diplomatik bir e-posta yazın (130–170 sözcük). // Klijent traži da projekat isporučite dvije sedmice ranije bez dodatnih troškova. Napišite diplomatski e-mail (130–170 riječi).", 130, 170, ['task', 'formality', 'grammar', 'coherence'],
        'Betreff: Ihr Anliegen zur früheren Lieferung\n\nSehr geehrte Frau Hartmann,\n\nvielen Dank für Ihre Nachricht und Ihr Vertrauen in unsere Arbeit. Ich kann gut nachvollziehen, dass Ihnen eine frühere Lieferung sehr helfen würde.\n\nNach Rücksprache mit meinem Team muss ich Ihnen jedoch mitteilen, dass eine Fertigstellung zwei Wochen vor dem vereinbarten Termin leider kaum möglich wäre. Ich hätte zudem Bedenken, ob wir unter diesem Zeitdruck die gewohnte Qualität sicherstellen könnten – und das wäre sicher auch nicht in Ihrem Interesse.\n\nEs wäre aber denkbar, Ihnen die ersten beiden Module bereits früher zu liefern, sodass Sie mit diesen arbeiten können. Alternativ könnten wir zusätzliche Mitarbeitende einsetzen; dafür würden allerdings Mehrkosten entstehen, die ich Ihnen gern in einem Angebot aufschlüsseln würde.\n\nWären Sie zu einem kurzen Telefonat in dieser Woche bereit?\n\nMit freundlichen Grüßen\nAmir Kovač',
        ["thanks and understanding // teşekkür ve anlayış // zahvala i razumijevanje", "polite refusal with reason // gerekçeli kibar ret // ljubazno odbijanje s razlogom", "reservation about quality // kalite konusunda çekince // rezerva u vezi s kvalitetom", "alternative proposal // alternatif öneri // alternativni prijedlog", "four Konjunktiv II forms // dört Konjunktiv II biçimi // četiri oblika konjunktiva II", "formal greeting and closing // resmî hitap ve kapanış // formalni pozdrav i završetak"]),
      C('correct_sentence_selection', 'Welcher Satz ist für eine Absage an einen Kunden am passendsten?', ['Leider wäre uns das in dieser kurzen Zeit nicht möglich.', 'Das geht nicht, das wissen Sie doch.', 'Vergessen Sie es.'], 0),
    ],
  },
  10: {
    i: "Review: hedging, partial agreement and diplomatic language. // Tekrar: yumuşatma, kısmi onay ve diplomatik dil. // Ponavljanje: ublažavanje, djelimično slaganje i diplomatski jezik.",
    g: ['de-g-konjunktiv-ii-present', "Konjunktiv II present: würde + infinitive for most verbs; own forms for sein, haben, modal verbs and some frequent verbs: wäre, hätte, könnte, müsste, dürfte, wüsste, käme. // Konjunktiv II şimdiki zaman: çoğu fiil için würde + mastar; sein, haben, modal fiiller için özel biçimler. // Konjunktiv II prezent: würde + infinitiv za većinu glagola; posebni oblici za sein, haben, modalne glagole.",
      [['Wüssten Sie, wann die Entscheidung fällt?', "Would you know when the decision will be made? // Kararın ne zaman verileceğini biliyor musunuz acaba? // Da li biste znali kad će odluka pasti?"]]],
    r: 'gewissermassen im-grunde tendenziell bedingt-eingeschraenkt differenziert verallgemeinerung zwiespaeltig eindeutig denkbar konstruktiv verbesserungsvorschlag vielschichtig zuspitzen nachvollziehbar zwischen-den-zeilen ausweichen andeutung bedenken aeussern vorbehalt skeptisch bezweifeln fraglich heikel taktgefuehl sachlich anliegen',
    x: [
      I('sentence_transformation', 'Formulieren Sie diplomatisch: Ihr Plan ist schlecht.', ['Ich hätte bei Ihrem Plan gewisse Bedenken.', 'Ich hätte da gewisse Bedenken.', 'Ich würde sagen, dass Ihr Plan noch nicht ganz ausgereift ist.']),
      Z('multiple_blanks', 'Es ___ zu überlegen, ob wir das Budget erhöhen. Das ___ allerdings schwierig werden.', [['wäre', ['wäre', 'würde', 'hätte']], ['dürfte', ['dürfte', 'wäre', 'hätte']]]),
      M('word_matching', [['tendenziell', 'in der Tendenz'], ['heikel', 'schwierig und sensibel'], ['ausweichend', 'ohne klare Antwort'], ['vielschichtig', 'mit vielen Aspekten']]),
      C('appropriate_response', 'Ihre Chefin fragt: „Was halten Sie von meinem Vorschlag?“ Sie sind nicht überzeugt. Welche Antwort ist am diplomatischsten?', ['Im Prinzip finde ich ihn interessant, ich hätte allerdings Bedenken bei den Kosten.', 'Gar nichts.', 'Der ist schlecht, ehrlich gesagt.'], 0),
      O('sentence_ordering', 'Ordnen Sie die Teile einer diplomatischen Kritik.', 'Vielen Dank für den Entwurf. || Die Struktur gefällt mir sehr gut. || Mir ist allerdings aufgefallen, dass die Quellen fehlen. || Könnten Sie diese vielleicht noch ergänzen?', { unit: 'sentence' }),
      R('guided_conversation', "In a team meeting a colleague proposes moving all meetings to 7.30 a.m. You have reservations (childcare). Respond diplomatically and suggest an alternative. // Ekip toplantısında bir iş arkadaşı tüm toplantıları sabah 7.30'a almayı öneriyor. Çekincelerinizi diplomatik şekilde dile getirin ve alternatif önerin. // Na sastanku tima kolega predlaže da se svi sastanci pomjere na 7.30. Diplomatski izrazite rezerve i predložite alternativu.", [
        ['Kollege', 'Ich schlage vor, dass wir uns ab jetzt immer um halb acht treffen. Dann ist der Kopf noch frei.', "I suggest that from now on we always meet at half past seven. Then our heads are still clear. // Bundan sonra hep yedi buçukta toplanmamızı öneriyorum. O zaman kafamız hâlâ temiz olur. // Predlažem da se od sada uvijek sastajemo u pola osam. Tada je glava još bistra."],
        { learner: true, speaker: 'Sie', t: 'Das ist nachvollziehbar, allerdings hätte ich da gewisse Bedenken: Ich bringe morgens meine Kinder in die Kita.' },
        ['Kollege', 'Hm, daran habe ich nicht gedacht. Was wäre denn eine Alternative?', "Hm, I didn't think of that. What would be an alternative, then? // Hmm, bunu düşünmemiştim. O zaman alternatif ne olurdu? // Hm, nisam se toga sjetio. Šta bi onda bila alternativa?"],
        { learner: true, speaker: 'Sie', t: 'Es wäre denkbar, die Besprechung auf neun Uhr zu legen. Dann könnten alle teilnehmen.' },
      ]),
    ],
  },
};
