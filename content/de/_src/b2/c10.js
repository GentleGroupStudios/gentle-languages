const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Social issues: class, inequality, prosperity. // Toplumsal konular: tabaka, eşitsizlik, refah. // Društvena pitanja: sloj, nejednakost, blagostanje.",
    v: [
      n('Gesellschaft', 'f', 'die Gesellschaften', "society // toplum // društvo", { id: 'gesellschaft-society' }),
      n('Schicht', 'f', 'die Schichten', "(social) class, stratum // (toplumsal) tabaka // (društveni) sloj", { id: 'schicht-class' }),
      n('Ungleichheit', 'f', 'die Ungleichheiten', "inequality // eşitsizlik // nejednakost"),
      n('Wohlstand', 'm', '(kein Plural)', "prosperity // refah // blagostanje"),
      n('Armut', 'f', '(kein Plural)', "poverty // yoksulluk // siromaštvo"),
      n('Einkommen', 'n', 'die Einkommen', "income // gelir // prihod|primanja"),
      n('Vermögen', 'n', 'die Vermögen', "wealth, assets // servet, varlık // imovina"),
      n('Chancengleichheit', 'f', '(kein Plural)', "equal opportunities // fırsat eşitliği // jednakost šansi"),
      w('benachteiligt', 'adjective', "disadvantaged // dezavantajlı // zapostavljen|u nepovoljnom položaju"),
      n('Zusammenhalt', 'm', '(kein Plural)', "cohesion, solidarity // dayanışma, birlik // kohezija|zajedništvo"),
    ],
    r: 'herkunft bildung',
    s: [
      s('Die Ungleichheit bei den Vermögen ist größer als bei den Einkommen.', "Inequality in wealth is greater than in income. // Servetteki eşitsizlik gelirdekinden daha büyük. // Nejednakost u imovini veća je nego u prihodima.", 'Ungleichheit'),
      s('Kinder aus benachteiligten Familien brauchen mehr Unterstützung.', "Children from disadvantaged families need more support. // Dezavantajlı ailelerden gelen çocukların daha fazla desteğe ihtiyacı var. // Djeci iz porodica u nepovoljnom položaju treba više podrške.", 'benachteiligten'),
      s('Ohne Zusammenhalt funktioniert keine Gesellschaft.', "No society works without cohesion. // Dayanışma olmadan hiçbir toplum işlemez. // Nijedno društvo ne funkcioniše bez zajedništva.", 'Zusammenhalt'),
    ],
    x: [
      C('antonym_selection', 'Was ist das Gegenteil von „Armut“?', ['Wohlstand', 'Schicht', 'Zusammenhalt'], 0),
      M('definition_matching', [['das Einkommen', 'das Geld, das man regelmäßig verdient oder bekommt'], ['das Vermögen', 'alles, was man besitzt: Ersparnisse, Immobilien usw.'], ['die Chancengleichheit', 'Alle haben die gleichen Möglichkeiten, unabhängig von der Herkunft.'], ['benachteiligt', 'schlechter gestellt als andere']]),
      C('vocabulary_in_context', 'In vielen Ländern hängt der Schulerfolg stark von der sozialen ___ der Eltern ab.', ['Schicht', 'Armut', 'Gesellschaft'], 0),
      I('vocabulary_recall', "Write the German word: equal opportunities // Almanca sözcüğü yazın: fırsat eşitliği // Napišite njemačku riječ: jednakost šansi", ['Chancengleichheit', 'die Chancengleichheit']),
    ],
  },
  2: {
    i: "Family today: changing family structures. // Günümüzde aile: değişen aile yapıları. // Porodica danas: mijenjanje porodičnih struktura.",
    v: [w('alleinerziehend', 'adjective', "single (parent) // tek ebeveyn // samohrani"), n('Lebensform', 'f', 'die Lebensformen', "way of life, living arrangement // yaşam biçimi // oblik života"), n('Rollenbild', 'n', 'die Rollenbilder', "(gender) role image|conception of roles // rol anlayışı|rol algısı // predstava o ulogama"), vb('sich wandeln', 'wandelt sich|wandelte sich|hat sich gewandelt', "to change, to transform // değişmek, dönüşmek // mijenjati se")],
    r: 'familie patchworkfamilie gesellschaft-society',
    rd: rd('Familie heute – vielfältiger als je zuvor', 'article', `
Vater, Mutter, zwei Kinder, ein Haus am Stadtrand: Dieses Bild prägte lange die Vorstellung von „der Familie“. Wer heute durch eine deutsche Großstadt geht, sieht eine viel größere Vielfalt an Lebensformen.

Es gibt Alleinerziehende, die Beruf und Kinder ohne Partner organisieren, Patchworkfamilien, in denen Kinder aus verschiedenen Beziehungen zusammenleben, gleichgeschlechtliche Paare mit Kindern und Paare, die bewusst kinderlos bleiben. Auch das Zusammenleben mehrerer Generationen, das in vielen Ländern selbstverständlich ist, erlebt in neuen Formen wie Mehrgenerationenhäusern eine Renaissance.

Gewandelt haben sich auch die Rollenbilder. Dass beide Eltern berufstätig sind, ist inzwischen in vielen Familien normal. Wer genauer hinsieht, erkennt aber, dass Hausarbeit und Kinderbetreuung oft immer noch ungleich verteilt sind: Frauen arbeiten häufiger in Teilzeit und übernehmen mehr unbezahlte Sorgearbeit, was sich später auch bei der Rente bemerkbar macht.

Was bedeutet Familie also heute? Viele Soziologinnen und Soziologen definieren sie nicht mehr über die Form, sondern über die Funktion: Familie ist dort, wo Menschen dauerhaft Verantwortung füreinander übernehmen.`,
      [['prägen', "to shape // biçimlendirmek // oblikovati"], ['die Vielfalt', "diversity // çeşitlilik // raznolikost"], ['gleichgeschlechtlich', "same-sex // eşcinsel // istospolni"], ['die Sorgearbeit', "care work // bakım emeği // rad njege i brige"], ['sich bemerkbar machen', "to become noticeable // kendini göstermek // postati primjetan"], ['dauerhaft', "permanently, lasting // kalıcı olarak // trajno"]],
      [
        q('main_idea', 'Was ist die zentrale Aussage?', ['Familienformen sind vielfältiger geworden; Familie wird eher über Verantwortung definiert.', 'Die klassische Familie gibt es nicht mehr.', 'Alle Familien leben heute in Mehrgenerationenhäusern.'], 0),
        q('mc_comprehension', 'Was hat sich trotz neuer Rollenbilder kaum geändert?', ['Hausarbeit und Kinderbetreuung sind oft ungleich verteilt.', 'Beide Eltern arbeiten.', 'Es gibt mehr Patchworkfamilien.'], 0),
        TF('Unbezahlte Sorgearbeit kann Auswirkungen auf die spätere Rente haben.', true),
        q('specific_information', 'Wie definieren viele Soziologen Familie heute?', ['über die Funktion: dauerhafte Verantwortung füreinander', 'über die Zahl der Kinder', 'über einen gemeinsamen Nachnamen'], 0),
        q('contextual_vocabulary', 'Was bedeutet „eine Renaissance erleben“?', ['wieder beliebt werden', 'verschwinden', 'teurer werden'], 0),
      ]),
    x: [
      I('complete_sentence', 'Ergänzen Sie mit einem Relativsatz: Familie ist dort, wo …', ['Menschen Verantwortung füreinander übernehmen.', 'Menschen füreinander da sind.', 'man sich gegenseitig unterstützt.'], { hint: "Verb at the end. // Fiil sonda. // Glagol na kraju." }),
      W('open_question', "How has the family changed in your country in the last 30 years? (70–90 words) // Son 30 yılda ülkenizde aile nasıl değişti? (70–90 sözcük) // Kako se porodica promijenila u vašoj zemlji u posljednjih 30 godina? (70–90 riječi)", 70, 90, ['coherence', 'vocabulary', 'grammar'],
        'In Bosnien leben viele Familien noch mit mehreren Generationen zusammen oder zumindest sehr nah beieinander. Großeltern kümmern sich oft um die Enkel, was für berufstätige Eltern eine große Hilfe ist. Trotzdem hat sich viel verändert: Junge Menschen heiraten später, haben weniger Kinder, und viele sind ins Ausland gegangen. Dadurch leben manche ältere Menschen heute allein, was früher selten war.', []),
    ],
  },
  3: {
    i: "Generalizing relative clauses: Wer viel arbeitet, (der) braucht Erholung. // Genelleyici ilgi cümleleri. // Uopštavajuće odnosne rečenice.",
    g: ['de-g-relative-clauses-advanced', "wer = whoever, was = whatever. The main clause can take up the relative clause with der/den/dem in the case it needs: Wer Hilfe braucht, dem helfen wir. If both have the same case (wer … der), der can be omitted. // wer = kim … ise, was = ne … ise. Ana cümle ilgi cümlesini ihtiyaç duyduğu hâlde der/den/dem ile tekrar alabilir: Wer Hilfe braucht, dem helfen wir. Hâller aynıysa (wer … der) der atılabilir. // wer = ko god, was = šta god. Glavna rečenica može preuzeti odnosnu s der/den/dem u potrebnom padežu: Wer Hilfe braucht, dem helfen wir. Ako je padež isti (wer … der), der se može izostaviti.",
      [['Wer sich engagiert, (der) lernt viele Menschen kennen.', "Whoever gets involved gets to know a lot of people. // Gönüllü çalışan birçok insan tanır. // Ko se angažuje, upozna mnogo ljudi."], ['Wem die Stadt gehört, der bestimmt die Regeln.', "Whoever owns the city makes the rules. // Şehir kimin ise kuralları o koyar. // Kome pripada grad, taj određuje pravila."]]],
    v: [w('wer', 'pronoun', "whoever (relative) // kim … ise (ilgi zamiri) // ko god (odnosna zamjenica)", { id: 'wer-relative' })],
    s: [
      s('Wer in Armut aufwächst, hat oft schlechtere Bildungschancen.', "Whoever grows up in poverty often has poorer educational opportunities. // Yoksulluk içinde büyüyenlerin eğitim şansları çoğu zaman daha kötüdür. // Ko odraste u siromaštvu, često ima lošije šanse za obrazovanje.", 'Wer'),
      s('Wen das Thema interessiert, der sollte die Studie lesen.', "Anyone interested in the topic should read the study. // Konu kimin ilgisini çekiyorsa çalışmayı okumalı. // Koga tema zanima, trebao bi pročitati studiju.", 'Wen'),
    ],
    x: [
      C('case_selection', 'Wer die Wahrheit sagt, ___ glaubt man.', ['dem', 'der', 'den'], 0),
      C('case_selection', '___ das nicht gefällt, der kann sich beschweren.', ['Wem', 'Wer', 'Wen'], 0),
      I('sentence_transformation', 'Formulieren Sie mit „Wer …“: Alle Menschen, die arbeiten, zahlen Sozialabgaben.', ['Wer arbeitet, zahlt Sozialabgaben.', 'Wer arbeitet, der zahlt Sozialabgaben.']),
      M('word_matching', [['Wer A sagt,', 'muss auch B sagen.'], ['Wer zuletzt lacht,', 'lacht am besten.'], ['Wer nicht wagt,', 'der nicht gewinnt.'], ['Wer anderen eine Grube gräbt,', 'fällt selbst hinein.']], { ins: "Match the halves of these proverbs. // Bu atasözlerinin yarılarını eşleştirin. // Spojite polovine ovih poslovica." }),
    ],
  },
  4: {
    i: "was and wo(r) + preposition as relative pronouns: Das ist etwas, worüber man selten spricht. // İlgi zamiri olarak was ve wo(r) + edat. // was i wo(r) + prijedlog kao odnosne zamjenice.",
    g: ['de-g-relative-clauses-advanced', "After alles, nichts, etwas, vieles, das Beste and to refer to a whole clause, use was. If the verb needs a preposition, use wo(r) + preposition: etwas, worüber man spricht; vieles, wofür ich dankbar bin. For people: preposition + der/die/das. // alles, nichts, etwas, vieles, das Beste'den sonra ve bütün bir cümleye gönderme için was. Fiil edat istiyorsa wo(r) + edat: etwas, worüber man spricht. Kişiler için edat + der/die/das. // Iza alles, nichts, etwas, vieles, das Beste i za cijelu rečenicu koristi se was. Ako glagol traži prijedlog: wo(r) + prijedlog: etwas, worüber man spricht. Za osobe: prijedlog + der/die/das.",
      [['Einsamkeit ist ein Problem, worüber viele nicht offen reden.', "Loneliness is a problem many people don't talk about openly. // Yalnızlık birçok kişinin açıkça konuşmadığı bir sorun. // Usamljenost je problem o kojem mnogi ne govore otvoreno."]]],
    v: [n('Einsamkeit', 'f', '(kein Plural)', "loneliness // yalnızlık // usamljenost"), n('Tabu', 'n', 'die Tabus', "taboo // tabu // tabu")],
    s: [
      s('Geld ist etwas, worüber in vielen Familien nicht gesprochen wird.', "Money is something that isn't talked about in many families. // Para birçok ailede konuşulmayan bir şeydir. // Novac je nešto o čemu se u mnogim porodicama ne govori.", 'worüber'),
      s('Die Miete ist um 30 Prozent gestiegen, was viele Mieter in Not bringt.', "The rent has risen by 30 per cent, which is putting many tenants in difficulty. // Kira yüzde 30 arttı, bu da birçok kiracıyı zor durumda bırakıyor. // Kirija je porasla za 30 posto, što mnoge stanare dovodi u nevolju.", 'was'),
    ],
    x: [
      Z('multiple_blanks', 'Es gibt vieles, ___ man sich in einer Gesellschaft einigen muss. Das Wichtigste, ___ ich gelernt habe: zuhören. Meine Nachbarin, ___ ich oft spreche, sieht das genauso.', [['worauf', ['worauf', 'auf was', 'auf das']], ['was', ['was', 'das', 'wo']], ['mit der', ['mit der', 'womit', 'mit was']]]),
      I('sentence_transformation', 'Verbinden Sie mit wo(r)-: Das ist ein Thema. Ich interessiere mich sehr dafür.', ['Das ist ein Thema, wofür ich mich sehr interessiere.', 'Das ist ein Thema, für das ich mich sehr interessiere.']),
      I('grammar_correction', 'Korrigieren Sie: Das ist nichts, das mich überrascht.', ['Das ist nichts, was mich überrascht.']),
      K('word_categorization', [['was', ['alles, ___ ich weiß', 'nichts, ___ hilft', 'das Beste, ___ passiert ist']], ['das', ['das Buch, ___ ich lese', 'das Problem, ___ uns beschäftigt']]]),
    ],
  },
  5: {
    i: "Poverty in a rich country: a (fictional) radio report on inequality. // Zengin bir ülkede yoksulluk: eşitsizlik hakkında (kurgusal) bir radyo haberi. // Siromaštvo u bogatoj zemlji: (izmišljeni) radijski izvještaj o nejednakosti.",
    v: [n('Tafel', 'f', 'die Tafeln', "food bank // gıda bankası // banka hrane", { id: 'tafel-foodbank', n: "Die Tafeln = charitable food banks in Germany. // Almanya'daki hayır amaçlı gıda bankaları. // Dobrotvorne banke hrane u Njemačkoj." }), w('bedürftig', 'adjective', "in need, needy // muhtaç // potrebit"), vb('sich schämen', 'schämt sich|schämte sich|hat sich geschämt', "to be ashamed // utanmak // stidjeti se")],
    r: 'armut ungleichheit einkommen alleinerziehend',
    d: dl("Armut im reichen Land // Zengin ülkede yoksulluk // Siromaštvo u bogatoj zemlji", "A (fictional) radio report from a food bank in Cologne. The names are invented. // Köln'deki bir gıda bankasından (kurgusal) bir radyo haberi. İsimler uydurmadır. // (Izmišljeni) radijski izvještaj iz banke hrane u Kölnu. Imena su izmišljena.", [
      ['Reporterin', 'Dienstagmittag, vor der Ausgabestelle der Tafel in Köln-Kalk. Etwa fünfzig Menschen warten. Unter ihnen ist Sabine, 41, alleinerziehend, zwei Kinder.', "Tuesday lunchtime, outside the food bank distribution point in Cologne-Kalk. About fifty people are waiting. Among them is Sabine, 41, a single mother of two. // Salı öğlen, Köln-Kalk'taki gıda bankasının dağıtım noktasının önü. Yaklaşık elli kişi bekliyor. Aralarında 41 yaşındaki, iki çocuklu, tek başına çocuk büyüten Sabine var. // Utorak u podne, ispred punkta za podjelu banke hrane u Köln-Kalku. Čeka pedesetak ljudi. Među njima je Sabine, 41, samohrana majka dvoje djece."],
      ['Sabine', 'Ich arbeite halbtags im Supermarkt. Aber was ich verdiene, reicht nach der Miete einfach nicht. Am Anfang habe ich mich geschämt, hierherzukommen.', "I work half days in a supermarket. But what I earn simply isn't enough after the rent. At first I was ashamed to come here. // Yarım gün süpermarkette çalışıyorum. Ama kazandığım kiradan sonra yetmiyor. Başta buraya gelmeye utanıyordum. // Radim pola radnog vremena u supermarketu. Ali ono što zaradim jednostavno nije dovoljno poslije kirije. U početku sam se stidjela dolaziti ovamo."],
      ['Reporterin', 'Sabine ist kein Einzelfall. Die Leiterin der Ausgabestelle, Frau Yıldız, beobachtet seit Jahren, dass sich die Gruppe der Bedürftigen verändert.', "Sabine is not an isolated case. The head of the distribution point, Ms Yıldız, has been observing for years that the group of people in need is changing. // Sabine tek örnek değil. Dağıtım noktasının sorumlusu Yıldız Hanım, yıllardır muhtaçlar grubunun değiştiğini gözlemliyor. // Sabine nije usamljen slučaj. Voditeljica punkta, gospođa Yıldız, godinama primjećuje da se grupa potrebitih mijenja."],
      ['Frau Yıldız', 'Früher kamen vor allem Menschen ohne Arbeit. Heute kommen auch viele, die arbeiten, Rentnerinnen mit kleiner Rente und Studierende. Wer wenig hat, den treffen steigende Preise am härtesten.', "In the past it was mainly people without work. Today many come who are working, women pensioners with small pensions, and students. Whoever has little is hit hardest by rising prices. // Eskiden çoğunlukla işsizler gelirdi. Bugün çalışan birçok kişi, küçük emekli maaşı alan kadınlar ve öğrenciler de geliyor. Az şeyi olanı artan fiyatlar en çok vurur. // Ranije su dolazili uglavnom ljudi bez posla. Danas dolaze i mnogi koji rade, penzionerke s malom penzijom i studenti. Ko ima malo, njega rastuće cijene najteže pogađaju."],
      ['Reporterin', 'Was wünschen Sie sich von der Politik?', "What would you like from politicians? // Siyasetten ne bekliyorsunuz? // Šta biste željeli od politike?"],
      ['Frau Yıldız', 'Dass man uns irgendwann nicht mehr braucht. Die Tafeln sind eine Hilfe, aber sie dürfen den Sozialstaat nicht ersetzen. Das ist etwas, worauf wir immer wieder hinweisen.', "That one day we're no longer needed. The food banks are a help, but they must not replace the welfare state. That's something we point out again and again. // Bir gün artık bize ihtiyaç kalmamasını. Gıda bankaları bir yardım ama sosyal devletin yerini almamalı. Bu, sürekli dikkat çektiğimiz bir şey. // Da nas jednog dana više ne trebaju. Banke hrane su pomoć, ali ne smiju zamijeniti socijalnu državu. To je nešto na šta stalno ukazujemo."],
    ]),
    x: [
      C('extended_listening', 'Warum kommt Sabine zur Tafel, obwohl sie arbeitet?', ['Ihr Lohn reicht nach der Miete nicht.', 'Sie hat ihren Job verloren.', 'Sie arbeitet ehrenamtlich bei der Tafel.'], 0),
      C('extended_listening', 'Wie hat sich die Gruppe der Bedürftigen laut Frau Yıldız verändert?', ['Heute kommen auch Berufstätige, Rentnerinnen und Studierende.', 'Heute kommen nur noch Arbeitslose.', 'Es kommen immer weniger Menschen.'], 0),
      C('speaker_intention', 'Was meint Frau Yıldız mit „Dass man uns irgendwann nicht mehr braucht“?', ['Sie wünscht sich, dass Armut so bekämpft wird, dass Tafeln überflüssig werden.', 'Sie möchte die Tafel schließen, weil sie müde ist.', 'Sie glaubt, dass niemand mehr kommt.'], 0),
      Z('listen_complete', 'Wer wenig hat, ___ treffen steigende Preise am härtesten.', ['den'], null, { audio: 'Wer wenig hat, den treffen steigende Preise am härtesten.' }),
    ],
  },
  6: {
    i: "What matters to us? Discussing personal and social values. // Bizim için önemli olan ne? Kişisel ve toplumsal değerleri tartışmak. // Šta nam je važno? Razgovor o ličnim i društvenim vrijednostima.",
    v: [n('Wert', 'm', 'die Werte', "value (moral) // değer // vrijednost", { id: 'wert-value' }), n('Solidarität', 'f', '(kein Plural)', "solidarity // dayanışma // solidarnost"), n('Toleranz', 'f', '(kein Plural)', "tolerance // hoşgörü // tolerancija"), n('Gerechtigkeit', 'f', '(kein Plural)', "justice, fairness // adalet // pravednost|pravda")],
    r: 'zusammenhalt gesellschaft-society',
    d: dl("Was ist uns wichtig? // Bizim için önemli olan ne? // Šta nam je važno?", "At a family dinner at the Beckers' (Lena's host family), three generations talk about values. // Becker ailesinde (Lena'nın ev sahibi ailesi) bir akşam yemeğinde üç kuşak değerler hakkında konuşuyor. // Na porodičnoj večeri kod Beckerovih (Lenina porodica domaćina) tri generacije razgovaraju o vrijednostima.", [
      ['Opa Becker', 'Zu meiner Zeit war das Wichtigste, was man haben konnte, eine sichere Stelle. Wer fleißig war, der kam auch voran.', "In my day the most important thing you could have was a secure job. Whoever worked hard got ahead. // Benim zamanımda sahip olunabilecek en önemli şey güvenli bir işti. Çalışkan olan ilerlerdi de. // U moje vrijeme najvažnije što si mogao imati bio je siguran posao. Ko je bio vrijedan, taj je i napredovao."],
      ['Frau Becker', 'Das gilt heute nicht mehr so einfach, Papa. Viele arbeiten hart und kommen trotzdem kaum über die Runden.', "That's not so simply true any more, Dad. Many people work hard and still barely make ends meet. // Bu artık o kadar basit değil baba. Birçok kişi çok çalışıyor ve yine de zor geçiniyor. // To više ne važi tako jednostavno, tata. Mnogi rade naporno, a ipak jedva spajaju kraj s krajem."],
      ['Lena', 'Für mich ist Gerechtigkeit am wichtigsten. Es kann nicht sein, dass die Herkunft so stark bestimmt, was aus einem Kind wird.', "For me justice is the most important thing. It can't be right that background determines so strongly what becomes of a child. // Benim için en önemlisi adalet. Kökenin bir çocuğun geleceğini bu kadar belirlemesi olacak şey değil. // Za mene je pravednost najvažnija. Ne može biti da porijeklo toliko određuje šta će biti od djeteta."],
      ['Opa Becker', 'Und Solidarität? Wir haben damals nach dem Krieg alles gemeinsam aufgebaut. Das vermisse ich manchmal.', "And solidarity? Back then after the war we built everything up together. I sometimes miss that. // Peki dayanışma? Savaştan sonra her şeyi birlikte inşa ettik. Bunu bazen özlüyorum. // A solidarnost? Mi smo tada poslije rata sve zajedno izgradili. To mi ponekad nedostaje."],
      ['Lena', 'Die gibt es doch noch, Opa – nur anders. Denk an die vielen Leute, die sich bei der Tafel oder in der Nachbarschaftshilfe engagieren.', "It still exists, Grandpa – just differently. Think of all the people who volunteer at the food bank or in neighbourhood help. // Hâlâ var dede – sadece farklı. Gıda bankasında ya da mahalle yardımlaşmasında gönüllü çalışan onca insanı düşün. // Još postoji, djede – samo drugačije. Sjeti se svih ljudi koji volontiraju u banci hrane ili u komšijskoj pomoći."],
      ['Frau Becker', 'Vielleicht ist das etwas, worin wir uns alle einig sind: Ohne Zusammenhalt geht es nicht.', "Maybe that's something we all agree on: it doesn't work without solidarity. // Belki hepimizin üzerinde anlaştığı bir şey bu: Birlik olmadan olmaz. // Možda je to nešto oko čega se svi slažemo: bez zajedništva ne ide."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was war für Opa Becker früher am wichtigsten?', ['eine sichere Stelle', 'Reisen', 'Gerechtigkeit'], 0),
      C('dialogue_comprehension', 'Worin sind sich am Ende alle einig?', ['Zusammenhalt ist notwendig.', 'Früher war alles besser.', 'Herkunft spielt keine Rolle.'], 0),
      C('speaker_intention', 'Wie reagiert Lena auf Opas Aussage über Solidarität?', ['Sie widerspricht freundlich und nennt Beispiele.', 'Sie stimmt ihm voll zu.', 'Sie ignoriert ihn.'], 0),
      P('answer_spoken_question', { q: 'Welcher Wert ist für Sie persönlich am wichtigsten, und warum?', model: 'Für mich ist Toleranz am wichtigsten. Ich lebe in einer Stadt, in der Menschen aus vielen Ländern zusammenleben. Wer tolerant ist, der kann von anderen lernen, statt Angst vor ihnen zu haben.' }),
    ],
  },
  7: {
    i: "The welfare state: social security systems. // Sosyal devlet: sosyal güvenlik sistemleri. // Socijalna država: sistemi socijalne sigurnosti.",
    v: [
      n('Sozialstaat', 'm', 'die Sozialstaaten', "welfare state // sosyal devlet // socijalna država"),
      n('Sozialversicherung', 'f', 'die Sozialversicherungen', "social insurance // sosyal sigorta // socijalno osiguranje"),
      n('Rentenversicherung', 'f', 'die Rentenversicherungen', "pension insurance // emeklilik sigortası // penzijsko osiguranje"),
      n('Arbeitslosenversicherung', 'f', 'die Arbeitslosenversicherungen', "unemployment insurance // işsizlik sigortası // osiguranje za slučaj nezaposlenosti"),
      n('Pflegeversicherung', 'f', 'die Pflegeversicherungen', "long-term care insurance // bakım sigortası // osiguranje za njegu"),
      n('Beitrag', 'm', 'die Beiträge', "contribution // prim, katkı payı // doprinos", { id: 'beitrag-contribution' }),
      n('Kindergeld', 'n', '(kein Plural)', "child benefit // çocuk parası // dječiji doplatak"),
      n('Generationenvertrag', 'm', '(kein Plural)', "intergenerational contract // kuşaklar arası sözleşme // međugeneracijski ugovor", { n: "Today's workers pay for today's pensioners. // Bugünün çalışanları bugünün emeklilerini öder. // Današnji zaposleni plaćaju za današnje penzionere." }),
    ],
    r: 'rente krankenversicherung',
    s: [
      s('Die meisten Beiträge zur Sozialversicherung teilen sich Arbeitgeber und Beschäftigte.', "Employers and employees share most social insurance contributions. // Sosyal sigorta primlerinin çoğunu işverenler ve çalışanlar paylaşır. // Većinu doprinosa za socijalno osiguranje dijele poslodavci i zaposleni.", 'Beiträge'),
      s('Der Generationenvertrag gerät unter Druck, weil es immer mehr Ältere gibt.', "The intergenerational contract is coming under pressure because there are more and more older people. // Yaşlıların sayısı giderek arttığı için kuşaklar arası sözleşme baskı altına giriyor. // Međugeneracijski ugovor dolazi pod pritisak jer je sve više starijih.", 'Generationenvertrag'),
    ],
    x: [
      K('word_categorization', [['Sozialversicherung (Säulen)', ['Krankenversicherung', 'Rentenversicherung', 'Arbeitslosenversicherung', 'Pflegeversicherung', 'Unfallversicherung']], ['staatliche Leistung für Familien', ['Kindergeld', 'Elterngeld']]]),
      M('definition_matching', [['die Pflegeversicherung', 'zahlt, wenn jemand dauerhaft Hilfe im Alltag braucht'], ['die Arbeitslosenversicherung', 'zahlt eine Zeit lang, wenn man den Job verliert'], ['die Rentenversicherung', 'zahlt im Alter'], ['der Generationenvertrag', 'Die Jüngeren finanzieren die Renten der Älteren.']]),
      C('vocabulary_in_context', 'Vom Bruttolohn werden jeden Monat ___ zur Sozialversicherung abgezogen.', ['Beiträge', 'Kindergeld', 'Renten'], 0),
    ],
  },
  8: {
    i: "The social market economy: a core concept of German society. // Sosyal piyasa ekonomisi: Alman toplumunun temel kavramlarından biri. // Socijalna tržišna ekonomija: ključni pojam njemačkog društva.",
    v: [n('Marktwirtschaft', 'f', 'die Marktwirtschaften', "market economy // piyasa ekonomisi // tržišna ekonomija"), n('Ausgleich', 'm', 'die Ausgleiche', "balance, compensation // denge, telafi // ravnoteža|izravnanje"), n('Sozialpartner', 'm', 'die Sozialpartner', "social partners (employers & unions) // sosyal taraflar // socijalni partneri"), n('Gewerkschaft', 'f', 'die Gewerkschaften', "trade union // sendika // sindikat")],
    r: 'sozialstaat wohlstand wettbewerb',
    rd: rd('Die soziale Marktwirtschaft', 'culture', `
Nach dem Zweiten Weltkrieg suchte Westdeutschland ein Wirtschaftsmodell, das Freiheit und sozialen Ausgleich verbinden sollte. Das Ergebnis nennt man „soziale Marktwirtschaft“. Der Begriff geht auf den Ökonomen Alfred Müller-Armack zurück; politisch verbunden ist er vor allem mit Ludwig Erhard, dem ersten Wirtschaftsminister und späteren Bundeskanzler.

Die Grundidee: Der Markt soll frei sein, Unternehmen konkurrieren miteinander, Preise bilden sich durch Angebot und Nachfrage. Der Staat greift aber ein, wo der Markt allein zu ungerechten Ergebnissen führt. Er sorgt für Wettbewerb, etwa indem er Monopole verhindert, und er sichert Menschen gegen große Lebensrisiken ab – Krankheit, Arbeitslosigkeit, Alter.

Ein wichtiges Element ist die Rolle der Sozialpartner: Gewerkschaften und Arbeitgeberverbände handeln in vielen Branchen Löhne und Arbeitsbedingungen in Tarifverträgen selbst aus, ohne dass der Staat die Löhne festlegt. In größeren Unternehmen haben Beschäftigte außerdem Mitbestimmungsrechte.

Wie „sozial“ die Marktwirtschaft heute noch ist, darüber wird heftig gestritten. Die einen kritisieren, der Staat greife zu stark ein und bremse Unternehmen. Die anderen meinen, die wachsende Ungleichheit zeige, dass das Versprechen von „Wohlstand für alle“ – so der Titel eines Buches von Erhard – nicht mehr eingelöst werde.`,
      [['zurückgehen auf', "to go back to, to originate from // -e dayanmak // potjecati od"], ['eingreifen', "to intervene // müdahale etmek // intervenisati"], ['absichern', "to safeguard, to protect // güvence altına almak // osigurati"], ['aushandeln', "to negotiate // pazarlıkla belirlemek // ispregovarati"], ['die Mitbestimmung', "co-determination // ortak karar hakkı // suodlučivanje"], ['einlösen', "to fulfil (a promise) // yerine getirmek // ispuniti (obećanje)"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['Grundideen und Debatten rund um die soziale Marktwirtschaft', 'die Biografie von Ludwig Erhard', 'den Aufbau der Gewerkschaften nach 1990'], 0),
        q('mc_comprehension', 'Wann greift der Staat laut dem Modell ein?', ['wenn der Markt allein zu ungerechten Ergebnissen führt', 'bei jedem Preis', 'nie'], 0),
        q('specific_information', 'Wer handelt in vielen Branchen die Löhne aus?', ['Gewerkschaften und Arbeitgeberverbände', 'der Bundeskanzler', 'die Zentralbank'], 0),
        TF('Über die soziale Marktwirtschaft gibt es heute keinen Streit mehr.', false),
      ]),
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „was“: Die Ungleichheit wächst. Viele kritisieren das.', ['Die Ungleichheit wächst, was viele kritisieren.']),
      W('open_question', "What do you think: is 'prosperity for all' still realistic today? Give reasons (70–90 words) and use at least one relative clause with was or wo(r)-. // Sizce 'herkes için refah' bugün hâlâ gerçekçi mi? Gerekçelendirin (70–90 sözcük) ve en az bir was ya da wo(r)- ilgi cümlesi kullanın. // Šta mislite: je li 'blagostanje za sve' danas još realno? Obrazložite (70–90 riječi) i koristite barem jednu odnosnu rečenicu s was ili wo(r)-.", 70, 90, ['coherence', 'grammar', 'vocabulary'],
        '„Wohlstand für alle“ ist ein Ziel, wofür es sich zu kämpfen lohnt. Ganz realistisch ist es heute aber nicht. Viele Menschen haben zwar mehr als früher, doch die Mieten steigen schneller als die Löhne, was besonders Familien mit kleinem Einkommen trifft. Wer kein Vermögen erbt, hat es schwer, eine Wohnung zu kaufen. Ich glaube, dass mehr in Bildung investiert werden muss, damit die Chancen gerechter verteilt sind.', []),
    ],
  },
  9: {
    i: "Argumentative essay: equal opportunities – myth or reality? // Tartışmacı deneme: fırsat eşitliği – efsane mi gerçek mi? // Argumentativni esej: jednakost šansi – mit ili stvarnost?",
    v: [n('Gegenargument', 'n', 'die Gegenargumente', "counter-argument // karşı argüman // protuargument"), w('einerseits … andererseits', 'conjunction', "on the one hand … on the other hand // bir yandan … diğer yandan // s jedne strane … s druge strane", { id: 'einerseits-andererseits' })],
    r: 'chancengleichheit benachteiligt herkunft ungleichheit wer-relative',
    x: [
      O('sentence_ordering', 'Bringen Sie die Teile eines Erörterungsaufsatzes in die richtige Reihenfolge.', 'Einleitung: Hinführung zum Thema und Fragestellung || Argumente für die These mit Beispielen || Gegenargumente und Entkräftung || Abwägung der Argumente || Schluss: eigene Meinung und Ausblick', { unit: 'sentence' }),
      W('essay', "Write an argumentative essay (180–220 words): 'Equal opportunities in education – myth or reality?' Introduction, arguments for and against with examples, your conclusion. Use at least three advanced relative clauses (wer …, was …, wo(r)- …). // Tartışmacı bir deneme yazın (180–220 sözcük): 'Eğitimde fırsat eşitliği – efsane mi gerçek mi?' Giriş, örneklerle lehte ve aleyhte argümanlar, sonucunuz. En az üç ileri ilgi cümlesi kullanın. // Napišite argumentativni esej (180–220 riječi): 'Jednakost šansi u obrazovanju – mit ili stvarnost?' Uvod, argumenti za i protiv s primjerima, zaključak. Koristite barem tri napredne odnosne rečenice.", 180, 220, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Chancengleichheit in der Bildung – Mythos oder Realität?\n\nIn demokratischen Gesellschaften gilt das Versprechen: Wer sich anstrengt, kann alles erreichen. Doch stimmt das auch für die Schule?\n\nEinerseits gibt es vieles, was für mehr Chancengleichheit spricht. Der Schulbesuch ist kostenlos, es gibt Förderprogramme, und an staatlichen Hochschulen fallen in den meisten Bundesländern keine Studiengebühren an. Viele Menschen, deren Eltern nicht studiert haben, schaffen heute einen Hochschulabschluss.\n\nAndererseits zeigen Untersuchungen immer wieder, dass der Bildungserfolg stark von der Herkunft abhängt. Wer zu Hause Bücher hat und Eltern, die bei den Hausaufgaben helfen können, hat einen Vorsprung. Kinder, die erst in der Schule Deutsch lernen, brauchen mehr Unterstützung, als die Schule oft geben kann. Das ist etwas, worüber zu wenig gesprochen wird.\n\nWägt man die Argumente ab, so ist Chancengleichheit weder ein reiner Mythos noch volle Realität. Sie ist ein Ziel, für das noch viel getan werden muss – zum Beispiel durch kleinere Klassen und mehr Ganztagsschulen. Was wir heute investieren, zahlt sich für die ganze Gesellschaft aus.',
        ["introduction with question // soruyla giriş // uvod s pitanjem", "pro and contra with examples // örneklerle lehte ve aleyhte // za i protiv s primjerima", "balanced conclusion // dengeli sonuç // uravnotežen zaključak", "3 advanced relative clauses // 3 ileri ilgi cümlesi // 3 napredne odnosne rečenice", "no invented statistics // uydurma istatistik yok // bez izmišljenih statistika"]),
    ],
  },
  10: {
    i: "Review: society and complex relative clauses. // Tekrar: toplum ve karmaşık ilgi cümleleri. // Ponavljanje: društvo i složene odnosne rečenice.",
    r: 'ungleichheit wohlstand armut einkommen vermoegen chancengleichheit zusammenhalt sozialstaat beitrag-contribution generationenvertrag gewerkschaft solidaritaet gerechtigkeit wer-relative',
    x: [
      Z('multiple_blanks', '___ Kinder hat, ___ zahlt der Staat Kindergeld. Das ist etwas, ___ viele Familien angewiesen sind. Die Erhöhung, ___ lange diskutiert wurde, kam erst spät.', [['Wer', ['Wer', 'Wem', 'Der']], ['dem', ['dem', 'der', 'den']], ['worauf', ['worauf', 'auf was', 'was']], ['die', ['die', 'was', 'worüber']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er hat die Stelle bekommen, was mich sehr freut.', 'Er hat die Stelle bekommen, das mich sehr freut.', 'Er hat die Stelle bekommen, worüber freut mich sehr.'], 0),
      I('sentence_transformation', 'Verbinden Sie: Das ist das Einzige. Ich bin mir sicher.', ['Das ist das Einzige, worin ich mir sicher bin.', 'Das ist das Einzige, dessen ich mir sicher bin.']),
      C('multiple_choice_translation', 'der Generationenvertrag', ["intergenerational contract // kuşaklar arası sözleşme // međugeneracijski ugovor", "a contract for one generation // bir kuşaklık sözleşme // ugovor za jednu generaciju", "birth certificate // doğum belgesi // izvod iz matične knjige rođenih"], 0),
      R('free_conversation', "Discuss with a partner: what should a fair society guarantee every person? Use wer … / was … at least once. // Bir partnerle tartışın: Adil bir toplum her insana neyi garanti etmeli? En az bir kez wer … / was … kullanın. // Razgovarajte s partnerom: šta bi pravedno društvo trebalo garantovati svakoj osobi? Barem jednom koristite wer … / was ….", [
        ['Partnerin', 'Was sollte eine gerechte Gesellschaft deiner Meinung nach jedem Menschen garantieren?', "In your opinion, what should a fair society guarantee every person? // Sence adil bir toplum her insana neyi garanti etmeli? // Šta bi po tvom mišljenju pravedno društvo trebalo garantovati svakom čovjeku?"],
        { learner: true, speaker: 'Sie', t: 'Gute Bildung und eine bezahlbare Wohnung. Wer keine Wohnung hat, der kann kaum ein normales Leben führen.' },
        ['Partnerin', 'Und wer soll das bezahlen?', "And who should pay for it? // Peki bunu kim ödeyecek? // A ko to treba platiti?"],
        { learner: true, speaker: 'Sie', t: 'Alle gemeinsam, aber nach ihren Möglichkeiten. Das ist das Prinzip, worauf der Sozialstaat beruht.' },
      ]),
    ],
  },
};
