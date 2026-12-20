const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Review: switching between nominal and verbal style. // Tekrar: adsal ve fiilsel üslup arasında geçiş. // Ponavljanje: prelazak između nominalnog i verbalnog stila.",
    g: ['de-g-nominal-style', "Nominal style condenses (nach Abschluss der Prüfung), verbal style explains (nachdem die Prüfung abgeschlossen ist). Choose according to text type. // Adsal üslup yoğunlaştırır, fiilsel üslup açıklar. // Nominalni stil sažima, verbalni objašnjava.",
      [['Nach eingehender Prüfung der Unterlagen wurde der Antrag genehmigt.', "After thorough examination of the documents, the application was approved. // Belgeler ayrıntılı incelendikten sonra başvuru onaylandı. // Nakon temeljnog pregleda dokumentacije zahtjev je odobren."]]],
    v: [
      n('Nominalisierung', 'f', 'die Nominalisierungen', "nominalization // adlaştırma // nominalizacija"),
      n('Verbalisierung', 'f', 'die Verbalisierungen', "verbalization (turning nouns into verbs) // fiilleştirme // verbalizacija"),
      n('Streckform', 'f', 'die Streckformen', "stretched verb form (noun + support verb) // uzatılmış fiil yapısı // proširena glagolska forma"),
    ],
    r: 'gliederung umformulieren',
    s: [
      s('Die übermäßige Nominalisierung macht den Text schwer verständlich.', "Excessive nominalization makes the text hard to understand. // Aşırı adlaştırma metni anlaşılması güç hâle getiriyor. // Pretjerana nominalizacija čini tekst teško razumljivim.", 'Nominalisierung'),
    ],
    x: [
      I('sentence_transformation', 'Verbal ausdrücken: Nach der Einführung des neuen Systems sank die Fehlerquote deutlich.', ['Nachdem das neue System eingeführt worden war, sank die Fehlerquote deutlich.', 'Nachdem das neue System eingeführt wurde, sank die Fehlerquote deutlich.', 'Nachdem man das neue System eingeführt hatte, sank die Fehlerquote deutlich.']),
      I('sentence_transformation', 'Nominal ausdrücken: Weil die Nachfrage gestiegen ist, stellt die Firma neues Personal ein.', ['Wegen der gestiegenen Nachfrage stellt die Firma neues Personal ein.', 'Aufgrund der gestiegenen Nachfrage stellt die Firma neues Personal ein.']),
      I('sentence_transformation', 'Relativsatz statt Partizipialattribut: Die von der Kommission vorgelegten Vorschläge stießen auf Kritik.', ['Die Vorschläge, die von der Kommission vorgelegt worden waren, stießen auf Kritik.', 'Die Vorschläge, die die Kommission vorgelegt hatte, stießen auf Kritik.', 'Die Vorschläge, die von der Kommission vorgelegt wurden, stießen auf Kritik.']),
      Z('multiple_blanks', 'Der Vorschlag ___ bei der Mehrheit auf Zustimmung. Nun muss die Leitung eine Entscheidung ___ und die Pläne zur Diskussion ___.', [['stieß', ['stieß', 'kam', 'brachte']], ['treffen', ['treffen', 'machen', 'nehmen']], ['stellen', ['stellen', 'setzen', 'legen']]]),
    ],
  },
  2: {
    i: "Review: reporting, hedging and degrees of certainty. // Tekrar: aktarma, temkinli ifade ve kesinlik dereceleri. // Ponavljanje: prenošenje, ograđivanje i stepeni sigurnosti.",
    g: ['de-g-indirect-speech-advanced', "Konjunktiv I marks reported speech; if it equals the indicative, use Konjunktiv II (sie hätten, nicht: sie haben). Reporting verbs (betonen, einräumen, bestreiten) add evaluation. // Konjunktiv I aktarımı gösterir; göstergeyle aynıysa Konjunktiv II kullanılır. // Konjunktiv I označava prenesen govor; ako je isti kao indikativ, koristi se Konjunktiv II.",
      [['Die Sprecherin räumte ein, man habe die Kosten unterschätzt.', "The spokeswoman admitted that costs had been underestimated. // Sözcü, maliyetlerin hafife alındığını kabul etti. // Glasnogovornica je priznala da su troškovi bili potcijenjeni."]]],
    v: [
      vb('paraphrasieren', 'paraphrasiert|paraphrasierte|hat paraphrasiert', "to paraphrase // başka sözcüklerle ifade etmek // parafrazirati"),
      n('Redemittel', 'n', 'die Redemittel', "useful phrase, expression // kalıp ifade // jezičko sredstvo|fraza"),
    ],
    r: 'sinngemaess',
    x: [
      I('sentence_transformation', 'In indirekte Rede (Konjunktiv): Der Minister sagte: „Wir haben keine andere Wahl.“', ['Der Minister sagte, sie hätten keine andere Wahl.', 'Der Minister sagte, man habe keine andere Wahl.']),
      K('word_categorization', [['hohe Sicherheit', ['zweifellos', 'mit Sicherheit', 'es steht außer Frage']], ['mittlere Sicherheit', ['vermutlich', 'dürfte', 'aller Wahrscheinlichkeit nach']], ['geringe Sicherheit', ['möglicherweise', 'könnte unter Umständen', 'es ist nicht auszuschließen']]]),
      I('grammar_correction', 'Korrigieren Sie die Redewiedergabe: Die Forscher betonen, dass die Ergebnisse vorläufig sind seien.', ['Die Forscher betonen, dass die Ergebnisse vorläufig seien.', 'Die Forscher betonen, die Ergebnisse seien vorläufig.', 'Die Forscher betonen, dass die Ergebnisse vorläufig sind.']),
      C('correct_sentence_selection', 'Welcher Satz ist für einen wissenschaftlichen Text angemessen vorsichtig formuliert?', ['Die Daten legen nahe, dass ein Zusammenhang bestehen könnte.', 'Die Daten beweisen endgültig, dass alles zusammenhängt.', 'Keine Ahnung, ob das zusammenhängt.'], 0),
    ],
  },
  3: {
    i: "Review: cohesion and argumentation across a text. // Tekrar: metinde bağdaşıklık ve tartışma. // Ponavljanje: kohezija i argumentacija u tekstu.",
    g: ['de-g-textual-cohesion', "Cohesion: connectors (folglich, demgegenüber), reference words (dieser Ansatz, Letzteres) and transitions (Damit komme ich zu …). // Bağdaşıklık: bağlaçlar, gönderme sözcükleri ve geçişler. // Kohezija: veznici, riječi upućivanja i prelazi.",
      [['Zwei Modelle stehen zur Wahl: Ersteres ist billiger, Letzteres flexibler.', "Two models are available: the former is cheaper, the latter more flexible. // Seçilebilecek iki model var: ilki daha ucuz, ikincisi daha esnek. // Na izboru su dva modela: prvi je jeftiniji, drugi fleksibilniji."]]],
    v: [
      n('Überleitung', 'f', 'die Überleitungen', "transition // geçiş // prelaz"),
      w('der rote Faden', 'phrase', "the common thread // ana fikir çizgisi, kırmızı çizgi // nit vodilja", { id: 'roter-faden' }),
    ],
    r: 'einwand gegenposition',
    s: [
      s('Ohne roten Faden verliert das Publikum schnell die Orientierung.', "Without a common thread, the audience quickly loses its bearings. // Ana çizgi olmadan dinleyiciler çabucak yönünü kaybeder. // Bez niti vodilje publika brzo gubi orijentaciju.", 'roten Faden'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Sätze zu einem zusammenhängenden Absatz.', 'Viele Städte überlegen, die Innenstadt für Autos zu sperren. || Befürworter verweisen vor allem auf die bessere Luft und mehr Platz für Fußgänger. || Demgegenüber befürchtet der Einzelhandel, Kundschaft zu verlieren. || Dieser Einwand ist ernst zu nehmen, lässt sich aber durch gute Nahverkehrsangebote zumindest abschwächen. || Insgesamt spricht daher vieles für einen schrittweisen Umbau.'),
      Z('multiple_blanks', 'Das Projekt ist teuer. ___ verspricht es langfristig Einsparungen. Die Kosten fallen sofort an, die Einsparungen ___ erst nach Jahren. ___ sollte man die Finanzierung sorgfältig planen.', [['Allerdings', ['Allerdings', 'Folglich', 'Zudem']], ['hingegen', ['hingegen', 'deshalb', 'außerdem']], ['Folglich', ['Folglich', 'Dennoch', 'Hingegen']]]),
      K('word_categorization', [['Gegensatz', ['demgegenüber', 'hingegen', 'im Gegensatz dazu']], ['Folge', ['folglich', 'infolgedessen', 'somit']], ['Ergänzung', ['darüber hinaus', 'zudem', 'hinzu kommt']]]),
    ],
  },
  4: {
    i: "Exam training: reading – skimming, scanning, detail (fictional practice text). // Sınav çalışması: okuma (kurgusal alıştırma metni). // Priprema za ispit: čitanje (izmišljeni tekst za vježbu).",
    v: [
      n('Globalverstehen', 'n', '(kein Plural)', "global comprehension, gist // genel anlama // globalno razumijevanje"),
      n('Detailverstehen', 'n', '(kein Plural)', "detailed comprehension // ayrıntılı anlama // detaljno razumijevanje"),
      w('selektives Lesen', 'phrase', "selective reading, scanning // seçici okuma // selektivno čitanje", { id: 'selektives-lesen' }),
      n('Schlüsselwort', 'n', 'die Schlüsselwörter', "key word // anahtar sözcük // ključna riječ"),
      n('Ablenker', 'm', 'die Ablenker', "distractor (in a test) // çeldirici // distraktor"),
    ],
    r: 'ueberfliegen leseverstehen kernaussage',
    rd: rd('Ein Jahr autofreies Viertel', 'news', `
Fiktives Übungsbeispiel – Bilanz nach einem Jahr: Das autofreie Lindenviertel

[A] Vor einem Jahr hat die fiktive Stadt Lindenau ein ganzes Wohnviertel für den privaten Autoverkehr gesperrt. Lieferverkehr, Rettungsdienste und Fahrzeuge von Menschen mit Behinderung dürfen weiterhin hineinfahren, alle anderen parken in zwei Quartiersgaragen am Rand. Die Entscheidung war damals heftig umstritten; im Stadtrat fiel sie mit nur einer Stimme Mehrheit.

[B] Die Bilanz der Stadtverwaltung fällt erwartungsgemäß positiv aus. Die Stickoxidwerte an der zentralen Messstelle seien um ein Viertel gesunken, heißt es im Bericht, und auf den früheren Parkstreifen sind Spielflächen, Sitzbänke und Hochbeete entstanden. Unabhängige Fachleute geben allerdings zu bedenken, dass ein einzelnes Jahr wenig aussagekräftig sei, zumal auch das Wetter die Messwerte beeinflusse.

[C] Gemischt ist das Echo im Einzelhandel. Während ein Café und ein Fahrradladen von deutlich mehr Laufkundschaft berichten, beklagt der Inhaber eines Elektrogeschäfts, dass Kunden große Geräte kaum noch transportieren könnten. Die Stadt hat inzwischen einen kostenlosen Lastenrad-Verleih eingerichtet – ob dieser das Problem tatsächlich löst, ist offen.

[D] Bemerkenswert ist, wie sich die Stimmung unter den Anwohnern gewandelt hat. Bei einer Befragung vor dem Start lehnte knapp die Hälfte das Vorhaben ab; inzwischen ist es nach Angaben der Stadt nur noch gut ein Viertel. Kritiker halten dem entgegen, dass vor allem jene geantwortet hätten, die mit dem Projekt ohnehin zufrieden seien.

[E] Ob das Modell auf andere Stadtteile übertragbar ist, bleibt umstritten. Das Lindenviertel ist gut an Bus und Bahn angebunden – in Randlagen dürfte die Ausgangslage eine völlig andere sein.`,
      [['die Quartiersgarage', "neighbourhood car park // mahalle otoparkı // kvartovska garaža"], ['die Laufkundschaft', "passing trade, walk-in customers // yoldan geçen müşteri // slučajni prolaznici kao kupci"], ['zu bedenken geben', "to point out (as a caveat) // dikkate sunmak // upozoriti na"], ['übertragbar', "transferable // aktarılabilir // prenosiv"]],
      [
        q('main_idea', 'Worum geht es im Text vor allem?', ['um eine vorläufige, gemischte Bilanz eines Verkehrsprojekts', 'um die Gründung einer Stadt', 'um die Werbung für Lastenräder'], 0),
        q('specific_information', 'Wer darf weiterhin in das Viertel fahren?', ['unter anderem Lieferverkehr und Rettungsdienste', 'alle Anwohnerinnen und Anwohner', 'niemand'], 0),
        q('mc_comprehension', 'Welchen Einwand haben Kritiker gegen die zweite Befragung?', ['Es hätten vor allem Zufriedene geantwortet.', 'Es seien zu viele Menschen befragt worden.', 'Die Befragung sei zu teuer gewesen.'], 0),
        TF('Die unabhängigen Fachleute halten die Messwerte nach einem Jahr für eindeutig belastbar.', false),
      ]),
    x: [
      M('match_headings', [['Absatz A', 'Eine knappe Entscheidung'], ['Absatz B', 'Bessere Luft – aber Vorsicht bei der Deutung'], ['Absatz C', 'Gewinner und Verlierer im Handel'], ['Absatz D', 'Wandel der öffentlichen Meinung'], ['Absatz E', 'Grenzen der Übertragbarkeit']]),
      C('missing_paragraph', 'Welcher Satz passt am besten an das Ende von Absatz C?', ['Der Inhaber des Elektrogeschäfts will die Entwicklung zunächst noch ein halbes Jahr abwarten.', 'Die Stickoxidwerte sind dort besonders hoch.', 'Lindenau liegt an einem großen Fluss.'], 0),
      C('long_reading', 'Warum ist laut Absatz E die Übertragung auf andere Stadtteile fraglich?', ['Weil Randlagen schlechter an den Nahverkehr angebunden sein dürften.', 'Weil das Projekt gescheitert ist.', 'Weil der Stadtrat es verboten hat.'], 0),
      C('vocabulary_in_context', 'Im Text heißt es: „Gemischt ist das Echo im Einzelhandel.“ Was bedeutet „Echo“ hier?', ['die Reaktion', 'der Widerhall in den Bergen', 'die Werbung'], 0),
    ],
  },
  5: {
    i: "Exam training: listening – a fictional radio interview. // Sınav çalışması: dinleme – kurgusal radyo röportajı. // Priprema za ispit: slušanje – izmišljeni radijski intervju.",
    v: [
      n('Mitschrift', 'f', 'die Mitschriften', "notes (taken while listening) // dinlerken alınan notlar // bilješke (tokom slušanja)"),
      w('stichwortartig', 'adverb', "in note form // anahtar sözcüklerle // u natuknicama"),
    ],
    r: 'hoerverstehen stichpunkt',
    d: dl("Radiointerview: Lernen im Großraumbüro // Radyo röportajı: açık ofiste öğrenme // Radijski intervju: učenje u otvorenom uredu", "Fictional practice: a radio presenter talks with a fictional work psychologist, Dr. Ruth Albers, about concentration in open-plan offices. Her statements are invented and not research results. // Kurgusal alıştırma: Bir radyo sunucusu kurgusal iş psikoloğu Dr. Ruth Albers ile açık ofislerde konsantrasyon hakkında konuşuyor. Söyledikleri uydurmadır. // Izmišljena vježba: voditelj razgovara s izmišljenom psihologinjom rada dr. Ruth Albers o koncentraciji u otvorenim uredima. Njene izjave su izmišljene.", [
      ['Moderator', 'Frau Albers, viele Menschen arbeiten heute in offenen Büros. Was beobachten Sie in Ihrer Beratungspraxis?', "Ms Albers, many people work in open offices today. What do you observe in your consulting practice? // Bayan Albers, bugün birçok insan açık ofislerde çalışıyor. Danışmanlık pratiğinizde neler gözlemliyorsunuz? // Gospođo Albers, mnogi danas rade u otvorenim uredima. Šta primjećujete u svojoj savjetodavnoj praksi?"],
      ['Dr. Albers', 'Vor allem eines: Es ist nicht der Lärm an sich, der stört, sondern verständliche Gespräche. Wenn ich jedes Wort der Kollegin am Nebentisch mitbekomme, ist meine Aufmerksamkeit ständig geteilt.', "Above all one thing: it isn't the noise as such that disturbs, but intelligible conversations. If I catch every word of the colleague at the next desk, my attention is constantly divided. // Her şeyden önce şu: Rahatsız eden gürültünün kendisi değil, anlaşılır konuşmalar. Yan masadaki meslektaşın her sözünü duyuyorsam dikkatim sürekli bölünür. // Prije svega jedno: ne smeta buka sama po sebi, nego razumljivi razgovori. Ako čujem svaku riječ kolegice za susjednim stolom, pažnja mi je stalno podijeljena."],
      ['Moderator', 'Was raten Sie Unternehmen?', "What do you advise companies? // Şirketlere ne tavsiye ediyorsunuz? // Šta savjetujete firmama?"],
      ['Dr. Albers', 'Ich plädiere für Zonen: ruhige Bereiche für konzentriertes Arbeiten, kommunikative Bereiche für Absprachen. Und ganz wichtig: klare Regeln, die das Team selbst aushandelt. Von oben verordnete Regeln werden erfahrungsgemäß kaum eingehalten.', "I argue for zones: quiet areas for focused work, communicative areas for coordination. And very important: clear rules that the team negotiates itself. In my experience, rules imposed from above are hardly ever followed. // Bölgeleri savunuyorum: odaklı çalışma için sessiz alanlar, görüşmeler için iletişim alanları. Ve çok önemli: ekibin kendisinin belirlediği açık kurallar. Tecrübeme göre yukarıdan dayatılan kurallara pek uyulmuyor. // Zalažem se za zone: mirne prostore za koncentrisan rad, komunikativne za dogovore. I vrlo važno: jasna pravila koja tim sam dogovori. Iskustvo pokazuje da se pravila nametnuta odozgo rijetko poštuju."],
      ['Moderator', 'Und Kopfhörer mit Geräuschunterdrückung?', "And noise-cancelling headphones? // Peki gürültü önleyici kulaklıklar? // A slušalice s poništavanjem buke?"],
      ['Dr. Albers', 'Die können im Einzelfall helfen. Aber wenn alle ständig Kopfhörer tragen, spricht niemand mehr miteinander – und dann stellt sich die Frage, wozu man überhaupt ein gemeinsames Büro hat.', "They can help in individual cases. But if everyone wears headphones all the time, nobody talks to each other any more – and then the question arises why you have a shared office at all. // Tek tek durumlarda yardımcı olabilirler. Ama herkes sürekli kulaklık takarsa kimse birbiriyle konuşmaz – o zaman neden ortak bir ofis olduğu sorusu ortaya çıkar. // U pojedinačnim slučajevima mogu pomoći. Ali ako svi stalno nose slušalice, niko više ne razgovara – i onda se postavlja pitanje čemu uopće zajednički ured."],
    ]),
    x: [
      C('extended_listening', 'Was stört laut Dr. Albers am meisten?', ['verständliche Gespräche in der Nähe', 'laute Maschinen', 'zu helles Licht'], 0),
      C('extended_listening', 'Warum sollen Teams die Regeln selbst aushandeln?', ['Weil verordnete Regeln erfahrungsgemäß kaum eingehalten werden.', 'Weil die Chefs keine Zeit haben.', 'Weil es gesetzlich vorgeschrieben ist.'], 0),
      C('speaker_intention', 'Wie bewertet Dr. Albers Kopfhörer mit Geräuschunterdrückung?', ['differenziert – hilfreich im Einzelfall, problematisch als Dauerlösung', 'uneingeschränkt positiv', 'als gesundheitsschädlich'], 0),
      C('identify_spoken_word', 'Welches Wort hören Sie?', ['aushandelt', 'auswählt', 'aushält'], 0, { audio: 'Klare Regeln, die das Team selbst aushandelt.' }),
      I('dictation', "Write down what you hear. // Duyduğunuzu yazın. // Zapišite šta čujete.", ['Von oben verordnete Regeln werden erfahrungsgemäß kaum eingehalten.'], { audio: 'Von oben verordnete Regeln werden erfahrungsgemäß kaum eingehalten.' }),
    ],
  },
  6: {
    i: "Review: register control across text types. // Tekrar: metin türlerinde üslup denetimi. // Ponavljanje: kontrola registra u različitim vrstama tekstova.",
    g: ['de-g-stylistic-registers', "Keep one register throughout: avoid mixing colloquial words (kriegen, total) into formal texts and stiff officialese into friendly messages. // Tek bir üslupta kalın. // Držite se jednog registra.",
      [['Wir haben Ihre Unterlagen erhalten (nicht: gekriegt) und melden uns zeitnah.', "We have received (not: got) your documents and will get back to you promptly. // Belgelerinizi aldık ve kısa süre içinde size dönüş yapacağız. // Primili smo vaše dokumente i uskoro ćemo vam se javiti."]]],
    v: [
      n('Stilbruch', 'm', 'die Stilbrüche', "break in style // üslup kopukluğu // stilski raskorak"),
      n('Anredeform', 'f', 'die Anredeformen', "form of address // hitap biçimi // oblik obraćanja"),
      n('Stilebene', 'f', 'die Stilebenen', "stylistic level, register // üslup düzeyi // stilski nivo"),
    ],
    r: 'textsorte',
    x: [
      K('word_categorization', [['formell', ['erhalten', 'zeitnah', 'beabsichtigen']], ['neutral', ['bekommen', 'bald', 'vorhaben']], ['umgangssprachlich', ['kriegen', 'gleich mal', 'abchecken']]]),
      W('text_correction', "This email to a university admissions office contains several breaks in style. Rewrite it in a consistently formal register. // Bu e-postada üslup kopuklukları var. Tutarlı resmî üslupla yeniden yazın. // Ovaj mejl sadrži stilske raskorake. Prepišite ga dosljedno formalno.", 50, 90, ['formality', 'coherence', 'grammar'],
        'Sehr geehrte Damen und Herren,\n\nich habe mich fristgerecht für den Masterstudiengang beworben, jedoch bislang keine Eingangsbestätigung erhalten. Könnten Sie mir bitte mitteilen, ob meine Unterlagen vollständig vorliegen? Für eine kurze Rückmeldung wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\nLena Hoffmann',
        ["formal greeting and closing // resmî hitap ve kapanış // formalni pozdrav i završetak", "no colloquial words // gündelik sözcük yok // bez kolokvijalnih riječi", "polite request with Konjunktiv II // Konjunktiv II ile kibar rica // učtiva molba s Konjunktivom II"],
        { source: 'Hallo zusammen,\n\nich hab mich rechtzeitig für den Master beworben, hab aber bis jetzt nix gekriegt. Könnten Sie mir bitte mitteilen, ob meine Unterlagen vollständig vorliegen? Wär super, wenn ihr euch kurz meldet.\n\nLG Lena' }),
      C('appropriate_response', 'Ein Professor schreibt: „Ihre Hausarbeit ist eingegangen. Ich melde mich nach der Korrektur.“ Welche Antwort passt?', ['Vielen Dank für die Bestätigung. Ich freue mich auf Ihre Rückmeldung.', 'Super, bis dann!', 'Hiermit nehme ich Ihre Mitteilung zur Kenntnis und verbleibe hochachtungsvoll in Erwartung Ihrer geschätzten Antwort.'], 0),
      C('synonym_selection', 'Welches Wort ist das formelle Synonym zu „rausfinden“?', ['ermitteln', 'kapieren', 'checken'], 0),
    ],
  },
  7: {
    i: "Exam training: a text based on data – chart description plus discussion (fictional data). // Sınav çalışması: veriye dayalı metin (kurgusal veriler). // Priprema za ispit: tekst na osnovu podataka (izmišljeni podaci).",
    g: ['de-g-describing-data', "Data-based essay: 1) introduce the chart, 2) describe key trends precisely, 3) link to the question, 4) weigh arguments, 5) give your own position. // Veriye dayalı deneme yapısı. // Struktura eseja na osnovu podataka.",
      [['Die Grafik leitet zu der Frage über, ob Weiterbildung verpflichtend sein sollte.', "The chart leads on to the question of whether further training should be compulsory. // Grafik, mesleki eğitimin zorunlu olup olmaması sorusuna geçiş sağlıyor. // Grafikon vodi do pitanja treba li stručno usavršavanje biti obavezno."]]],
    v: [
      n('Leitfrage', 'f', 'die Leitfragen', "guiding question // yönlendirici soru // vodeće pitanje"),
      n('Wortzahl', 'f', 'die Wortzahlen', "word count // sözcük sayısı // broj riječi"),
      n('Zeiteinteilung', 'f', 'die Zeiteinteilungen', "time management, allocation of time // zaman planlaması // raspodjela vremena"),
    ],
    r: 'gliederung fazit bearbeitungszeit abwaegen',
    s: [
      s('Achten Sie auf eine gute Zeiteinteilung, damit Ihnen für den Schluss nicht die Zeit fehlt.', "Make sure you manage your time well so that you don't run out of time for the conclusion. // Sonuç bölümü için zamanınız yetsin diye zamanınızı iyi planlayın. // Pazite na dobru raspodjelu vremena da vam ne ponestane vremena za zaključak.", 'Zeiteinteilung'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Teile eines datenbasierten Textes.', 'Einleitung: Thema und Quelle der Grafik || die wichtigsten Entwicklungen präzise beschreiben || Überleitung zur Leitfrage || Argumente dafür und dagegen abwägen || eigene Position begründen und Fazit ziehen'),
      W('essay', "Fictional chart 'Teilnahme an beruflicher Weiterbildung (in % der Beschäftigten)': 2016 – 35, 2018 – 38, 2020 – 29, 2022 – 41, 2024 – 44. Leitfrage: Sollten Arbeitgeber zu regelmäßiger Weiterbildung verpflichtet werden? Write 230–280 words: describe the chart, then discuss the question and state your position. // Kurgusal grafiği betimleyin, ardından soruyu tartışıp görüşünüzü belirtin (230–280 sözcük). // Opišite izmišljeni grafikon, zatim razmotrite pitanje i iznesite stav (230–280 riječi).", 230, 280, ['structure', 'coherence', 'vocabulary', 'task'],
        'Die Grafik (fiktive Daten) zeigt, wie viel Prozent der Beschäftigten zwischen 2016 und 2024 an beruflicher Weiterbildung teilgenommen haben. Insgesamt ist ein Aufwärtstrend zu erkennen: Der Anteil stieg von gut einem Drittel auf 44 Prozent. Auffällig ist der Einbruch im Jahr 2020 auf 29 Prozent, der vermutlich mit den damaligen Kontaktbeschränkungen zusammenhängt. Danach erholte sich der Wert rasch und erreichte zuletzt seinen Höchststand.\n\nTrotz dieses Anstiegs nimmt also mehr als die Hälfte der Beschäftigten an keiner Weiterbildung teil. Daraus ergibt sich die Frage, ob Arbeitgeber zu regelmäßigen Angeboten verpflichtet werden sollten.\n\nFür eine Pflicht spricht, dass sich Arbeitswelt und Technik rasant verändern. Wer sich nicht weiterbildet, riskiert, den Anschluss zu verlieren – das betrifft Einzelne ebenso wie Unternehmen. Zudem könnte eine Pflicht verhindern, dass vor allem ohnehin gut Qualifizierte gefördert werden.\n\nDemgegenüber lässt sich einwenden, dass gerade kleine Betriebe mit einer solchen Vorgabe finanziell und organisatorisch überfordert sein könnten. Außerdem garantiert ein verpflichtendes Angebot noch keine sinnvolle Weiterbildung; entscheidend ist die Qualität.\n\nAus meiner Sicht wäre ein Mittelweg am überzeugendsten: ein Anspruch der Beschäftigten auf Weiterbildung, der durch staatliche Förderung für kleinere Unternehmen ergänzt wird. So ließen sich Chancen gerechter verteilen, ohne Betriebe zu überlasten.',
        ["chart described with exact figures // grafik kesin rakamlarla betimlendi // grafikon opisan tačnim brojkama", "transition to the guiding question // yönlendirici soruya geçiş // prelaz na vodeće pitanje", "arguments for and against // lehte ve aleyhte argümanlar // argumenti za i protiv", "own position with justification // gerekçeli kendi görüş // vlastiti stav s obrazloženjem"]),
      C('scenario_decision', 'Sie haben 80 Minuten für den Schreibteil und zwei Aufgaben. Was ist die beste Zeiteinteilung?', ['Zeit nach Umfang und Gewichtung der Aufgaben aufteilen und am Ende einige Minuten zum Korrekturlesen einplanen', 'die erste Aufgabe so lange schreiben, bis sie perfekt ist', 'erst alles auf Konzeptpapier schreiben und dann vollständig abschreiben'], 0),
    ],
  },
  8: {
    i: "Exam training: formal letter – contrasted with an informal email. // Sınav çalışması: resmî mektup ve gayriresmî e-posta. // Priprema za ispit: formalno pismo u odnosu na neformalni mejl.",
    g: ['de-g-stylistic-registers', "Formal letter: subject line, formal greeting, reason for writing, structured request, polite closing (Mit freundlichen Grüßen). An informal email may use du, short sentences and spoken-style phrases. // Resmî mektup yapısı ve gayriresmî e-posta farkı. // Struktura formalnog pisma i razlika prema neformalnom mejlu.",
      [['Ich wende mich an Sie, da ich mit der Bearbeitung meiner Beschwerde nicht zufrieden bin.', "I am contacting you because I am not satisfied with the handling of my complaint. // Şikâyetimin ele alınış biçiminden memnun olmadığım için size başvuruyorum. // Obraćam vam se jer nisam zadovoljan obradom svoje žalbe."]]],
    v: [
      n('Schlussformel', 'f', 'die Schlussformeln', "complimentary close // kapanış ifadesi // završna formula"),
      w('sich an jemanden wenden', 'phrase', "to turn to sb., to contact sb. // birine başvurmak // obratiti se nekome", { id: 'sich-an-jemanden-wenden' }),
    ],
    r: 'betreff mit-freundlichen-gruessen anliegen',
    x: [
      Z('multiple_blanks', 'Sehr geehrte Frau Dr. Weber, ich ___ mich an Sie, weil ich an Ihrer Fachtagung teilnehmen möchte. ___ wäre ich Ihnen, wenn Sie mir das Programm zusenden könnten. Mit freundlichen ___', [['wende', ['wende', 'melde', 'schreibe']], ['Dankbar', ['Dankbar', 'Froh', 'Gern']], ['Grüßen', ['Grüßen', 'Gruß', 'Grüße']]]),
      W('formal_email', "You attended a (fictional) three-day language course that was advertised as 'small groups, max. 10 participants', but there were 18 people and two sessions were cancelled. Write a formal letter of complaint to the course provider (180–220 words): describe the problem, refer to the advertisement, state what you expect, set a reasonable deadline. // Kurgusal bir dil kursu için resmî şikâyet mektubu yazın (180–220 sözcük). // Napišite formalno pismo žalbe za izmišljeni jezički kurs (180–220 riječi).", 180, 220, ['formality', 'structure', 'task', 'grammar'],
        'Betreff: Beschwerde über den Intensivkurs vom 3. bis 5. Mai\n\nSehr geehrte Damen und Herren,\n\nvom 3. bis 5. Mai habe ich an Ihrem Intensivkurs „Präsentieren auf Deutsch“ teilgenommen. Leider entsprach der Kurs in mehreren Punkten nicht der Beschreibung in Ihrer Ausschreibung, weshalb ich mich mit dieser Beschwerde an Sie wende.\n\nIn Ihrem Angebot werben Sie ausdrücklich mit „kleinen Gruppen von höchstens zehn Teilnehmenden“. Tatsächlich bestand unsere Gruppe jedoch aus 18 Personen, sodass individuelle Rückmeldungen kaum möglich waren. Hinzu kommt, dass zwei der insgesamt neun Einheiten ersatzlos ausfielen, ohne dass wir vorab informiert wurden.\n\nDa ich den vollen Kurspreis von 390 Euro bezahlt habe, halte ich eine angemessene Entschädigung für gerechtfertigt. Ich bitte Sie daher, mir entweder einen Teil der Gebühr zu erstatten oder mir die Teilnahme an einem gleichwertigen Kurs in einer kleineren Gruppe kostenfrei zu ermöglichen.\n\nFür eine Rückmeldung bis zum 31. Mai wäre ich Ihnen dankbar. Die Teilnahmebestätigung sowie die Ausschreibung füge ich in Kopie bei.\n\nMit freundlichen Grüßen\nAmir Hadžić',
        ["subject line and formal greeting // konu satırı ve resmî hitap // predmet i formalni pozdrav", "reference to the advertisement // ilana atıf // pozivanje na oglas", "clear request and deadline // açık talep ve süre // jasan zahtjev i rok", "formal closing // resmî kapanış // formalni završetak"]),
      W('informal_email', "Now tell a friend about the same course in an informal email (70–100 words). Keep the register consistently informal. // Aynı kursu bir arkadaşınıza gayriresmî bir e-postayla anlatın (70–100 sözcük). // Ispričajte prijatelju o istom kursu u neformalnom mejlu (70–100 riječi).", 70, 100, ['formality', 'task', 'clarity'],
        'Hi Jonas,\n\nkurzes Update von meinem Präsentationskurs: Na ja, das war eher nichts. Versprochen waren kleine Gruppen, am Ende saßen wir zu achtzehnt im Raum! Feedback gab es kaum, und zwei Termine sind einfach ausgefallen – ohne Vorwarnung. Ich hab mich jetzt offiziell beschwert, mal sehen, ob was zurückkommt. Falls du dich mal für so einen Kurs interessierst: Lass lieber die Finger von dem Anbieter. Wie läuft es bei dir?\n\nLiebe Grüße\nAmir',
        ["du-form and informal greeting // du hitabı ve samimi selam // du-forma i neformalan pozdrav", "no officialese // resmî dil yok // bez birokratskog jezika"]),
      C('correct_sentence_selection', 'Welche Schlussformel passt in einen formellen Beschwerdebrief?', ['Mit freundlichen Grüßen', 'Bis bald und liebe Grüße', 'Ciao'], 0),
    ],
  },
  9: {
    i: "Exam training: speaking – short talk and controversial discussion. // Sınav çalışması: konuşma – kısa sunum ve tartışma. // Priprema za ispit: govor – kratko izlaganje i diskusija.",
    g: ['de-g-argumentation-advanced', "In discussion: acknowledge, then counter (Das ist ein berechtigter Punkt, allerdings …), ask back (Wie meinen Sie das genau?), steer (Lassen Sie uns noch auf … eingehen). // Tartışmada: kabul et, sonra karşı çık; soru sor; yönlendir. // U diskusiji: priznati pa suprotstaviti se, pitati, usmjeravati.",
      [['Das ist ein berechtigter Einwand, allerdings übersehen Sie dabei die langfristigen Kosten.', "That is a valid objection, but you are overlooking the long-term costs. // Haklı bir itiraz, ancak uzun vadeli maliyetleri gözden kaçırıyorsunuz. // To je opravdan prigovor, ali pri tome previđate dugoročne troškove."]]],
    v: [
      n('Gesprächsführung', 'f', '(kein Plural)', "conducting a conversation // konuşmayı yönetme // vođenje razgovora"),
      w('souverän', 'adjective', "confident, assured // kendinden emin // suveren|samouvjeren"),
      n('Vorbereitungszeit', 'f', 'die Vorbereitungszeiten', "preparation time // hazırlık süresi // vrijeme za pripremu"),
    ],
    r: 'nachhaken einwand ueberzeugend eingehen-auf',
    s: [
      s('Wer souverän auf Einwände reagiert, wirkt auch mit kleinen Fehlern überzeugend.', "Anyone who responds confidently to objections comes across as convincing even with small mistakes. // İtirazlara kendinden emin tepki veren, küçük hatalarla bile ikna edici görünür. // Ko suvereno reaguje na prigovore, djeluje uvjerljivo i uz male greške.", 'souverän'),
    ],
    x: [
      P('presentation', { q: 'Übungsthema (fiktiv): „Sollten Hochschulen Präsenzpflicht in Vorlesungen einführen?“ Halten Sie nach einer kurzen Vorbereitungszeit einen Vortrag von ca. drei Minuten: Einleitung, zwei Argumente dafür, zwei dagegen, eigene Position.', model: 'Ich möchte heute der Frage nachgehen, ob Hochschulen eine Anwesenheitspflicht in Vorlesungen einführen sollten. Zunächst zu den Argumenten dafür: Erstens fördert regelmäßige Anwesenheit den Austausch mit Lehrenden und Kommilitonen, was gerade für Studienanfänger wichtig ist. Zweitens strukturiert eine Pflicht den Alltag und kann verhindern, dass man den Anschluss verliert. Auf der anderen Seite sind viele Studierende berufstätig oder haben Betreuungspflichten; für sie wäre eine strenge Pflicht eine erhebliche Belastung. Hinzu kommt, dass erwachsene Menschen selbst entscheiden sollten, wie sie am besten lernen – zumal Aufzeichnungen heute vielfach verfügbar sind. Abwägend komme ich zu dem Schluss, dass eine generelle Präsenzpflicht wenig sinnvoll ist. Für Seminare mit Diskussion halte ich sie dagegen für vertretbar. Vielen Dank für Ihre Aufmerksamkeit.' }),
      R('interactive_conversation', "Practice discussion: your partner thinks compulsory attendance is essential. Respond, counter-argue and steer towards a compromise. // Ortağınız devam zorunluluğunu gerekli buluyor. Yanıt verin, karşı argüman sunun ve uzlaşmaya yönlendirin. // Partner smatra obavezno prisustvo neophodnim. Odgovorite, suprotstavite se i usmjerite ka kompromisu.", [
        ['Partnerin', 'Ohne Präsenzpflicht kommt doch niemand mehr. Das sieht man in jedem Semester.', "Without compulsory attendance nobody comes any more. You see that every semester. // Devam zorunluluğu olmadan kimse gelmez. Bunu her dönem görüyoruz. // Bez obaveznog prisustva niko više ne dolazi. To se vidi svakog semestra."],
        LT(['Das ist ein berechtigter Punkt, allerdings würde ich fragen, warum die Leute nicht kommen. Wenn die Veranstaltung keinen Mehrwert bietet, hilft auch eine Pflicht nur begrenzt.', 'Das stimmt nicht, Punkt.', 'Mir ist das egal.'], 0),
        ['Partnerin', 'Aber manche brauchen eben Druck, um dranzubleiben.', "But some people just need pressure to keep at it. // Ama bazılarının devam edebilmek için baskıya ihtiyacı var. // Ali nekima jednostavno treba pritisak da istraju."],
        LT(['Wie wäre es mit einem Mittelweg: Pflicht in den ersten beiden Semestern und in Seminaren, danach freiwillige Teilnahme mit Aufzeichnungen?', 'Dann sollen sie halt durchfallen.', 'Druck ist immer schlecht.'], 0),
      ]),
      P('repeat_word', { text: 'Anwesenheitspflicht', expected: ['Anwesenheitspflicht'] }),
      P('answer_spoken_question', { q: 'Die Prüferin fragt: „Sie haben gesagt, Erwachsene sollten selbst entscheiden. Gilt das auch für Studienanfänger?“ Antworten Sie differenziert.', model: 'Das ist eine gute Frage. Grundsätzlich bleibe ich bei meiner Meinung, aber ich gebe zu, dass Studienanfänger oft noch Orientierung brauchen. Deshalb fände ich es sinnvoll, im ersten Semester verbindliche Tutorien anzubieten, statt eine allgemeine Pflicht einzuführen.' }),
    ],
  },
  10: {
    i: "Final test C1: mixed tasks. // C1 final testi: karışık görevler. // Završni test C1: mješoviti zadaci.",
    g: ['de-g-argumentation-advanced', "Final review: combine precise vocabulary, nominal and verbal style, reported speech, cohesion and register. // Son tekrar: tüm C1 becerilerini birleştirin. // Završno ponavljanje: kombinujte sve C1 vještine.",
      [['Zusammenfassend lässt sich festhalten, dass die Vorteile die Nachteile deutlich überwiegen.', "In summary, it can be stated that the advantages clearly outweigh the disadvantages. // Özetle, avantajların dezavantajlardan açıkça ağır bastığı söylenebilir. // Ukratko, može se konstatovati da prednosti jasno nadmašuju nedostatke."]]],
    v: [
      n('Lernstand', 'm', 'die Lernstände', "current level of learning // öğrenme düzeyi // nivo naučenog"),
      n('Lückentext', 'm', 'die Lückentexte', "gap-fill text // boşluk doldurma metni // tekst s prazninama"),
    ],
    r: 'nominalisierung streckform redemittel ueberleitung roter-faden globalverstehen detailverstehen selektives-lesen schluesselwort ablenker mitschrift stichwortartig stilbruch anredeform stilebene leitfrage wortzahl zeiteinteilung schlussformel sich-an-jemanden-wenden gespraechsfuehrung souveraen vorbereitungszeit paraphrasieren',
    x: [
      Z('multiple_blanks', 'Die Studie, ___ Ergebnisse gestern vorgestellt wurden, ist umstritten. Die Autoren räumen ein, die Stichprobe ___ relativ klein. ___ halten sie ihre Schlussfolgerungen für plausibel.', [['deren', ['deren', 'dessen', 'die']], ['sei', ['sei', 'ist', 'wäre gewesen']], ['Dennoch', ['Dennoch', 'Deshalb', 'Zudem']]]),
      I('sentence_transformation', 'Nominal ausdrücken: Wenn man die Kosten berücksichtigt, ist das Angebot nicht günstig.', ['Unter Berücksichtigung der Kosten ist das Angebot nicht günstig.', 'Bei Berücksichtigung der Kosten ist das Angebot nicht günstig.']),
      I('translate_sentence', "Translate into German: 'It cannot be ruled out that the figures will have to be corrected.' // Almancaya çevirin: 'Rakamların düzeltilmesi gerekeceği göz ardı edilemez.' // Prevedite na njemački: 'Ne može se isključiti da će se brojke morati ispraviti.'", ['Es ist nicht auszuschließen, dass die Zahlen korrigiert werden müssen.', 'Es lässt sich nicht ausschließen, dass die Zahlen korrigiert werden müssen.', 'Es kann nicht ausgeschlossen werden, dass die Zahlen korrigiert werden müssen.']),
      C('case_selection', 'Unter ___ Umständen wäre eine Verschiebung des Termins denkbar?', ['welchen', 'welche', 'welcher'], 0),
      W('summarization', "Summarise in 60–80 words what you have learned in C1 and which areas you still want to practise. Use at least one connector, one hedging expression and one nominal phrase. // C1'de öğrendiklerinizi ve hâlâ çalışmak istediğiniz alanları 60–80 sözcükle özetleyin. // Sažmite u 60–80 riječi šta ste naučili na C1 i šta još želite vježbati.", 60, 80, ['coherence', 'vocabulary', 'grammar'],
        'Im Laufe des C1-Kurses habe ich gelernt, zwischen verschiedenen Stilebenen bewusst zu wechseln und Texte mithilfe von Konnektoren klar zu gliedern. Besonders hilfreich war die Arbeit an der Redewiedergabe und an vorsichtigen Formulierungen. Unsicher bin ich mir vermutlich noch bei komplexen Partizipialattributen; zudem möchte ich meine Sicherheit bei spontanen Diskussionen weiter ausbauen. Nach Abschluss des Kurses plane ich daher, regelmäßig Fachtexte zu lesen und mich mit anderen auszutauschen.',
        ["connector // bağlaç // veznik", "hedging expression // temkinli ifade // izraz ograđivanja", "nominal phrase // adsal yapı // nominalni izraz"]),
    ],
  },
};
