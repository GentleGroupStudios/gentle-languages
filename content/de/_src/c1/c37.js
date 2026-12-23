const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "The public sphere: discourse, polarisation, interpretive authority. // Kamusal alan: söylem, kutuplaşma, yorum hegemonyası. // Javna sfera: diskurs, polarizacija, interpretativna moć.",
    v: [
      n('Diskurs', 'm', 'die Diskurse', "discourse // söylem // diskurs"),
      n('Polarisierung', 'f', 'die Polarisierungen', "polarisation // kutuplaşma // polarizacija"),
      n('Deutungshoheit', 'f', '(kein Plural)', "interpretive authority // yorumlama hegemonyası // interpretativna moć|monopol tumačenja"),
      n('Öffentlichkeit', 'f', '(kein Plural)', "the public, public sphere // kamuoyu, kamusal alan // javnost"),
      n('Meinungsfreiheit', 'f', '(kein Plural)', "freedom of expression // ifade özgürlüğü // sloboda mišljenja"),
      n('Empörung', 'f', '(kein Plural)', "outrage // öfke, infial // ogorčenje"),
      n('Aufmerksamkeitsökonomie', 'f', '(kein Plural)', "attention economy // dikkat ekonomisi // ekonomija pažnje"),
    ],
    r: 'filterblase echokammer algorithmus',
    s: [
      s('In der Aufmerksamkeitsökonomie wird Empörung oft stärker belohnt als Sachlichkeit.', "In the attention economy outrage is often rewarded more than objectivity. // Dikkat ekonomisinde öfke genellikle nesnellikten daha çok ödüllendirilir. // U ekonomiji pažnje ogorčenje se često više nagrađuje nego objektivnost.", 'Aufmerksamkeitsökonomie'),
      s('Wer die Deutungshoheit über ein Ereignis gewinnt, bestimmt, wie darüber gesprochen wird.', "Whoever wins interpretive authority over an event determines how it is talked about. // Bir olay üzerinde yorumlama hegemonyasını kazanan, onun nasıl konuşulacağını belirler. // Ko osvoji monopol tumačenja nekog događaja, određuje kako se o njemu govori.", 'Deutungshoheit'),
    ],
    x: [
      M('definition_matching', [['der Diskurs', 'öffentliche Debatte über ein Thema'], ['die Polarisierung', 'Auseinanderdriften in zwei Lager'], ['die Deutungshoheit', 'Macht, die Interpretation zu bestimmen'], ['die Aufmerksamkeitsökonomie', 'Aufmerksamkeit als knappes Gut, um das konkurriert wird']]),
      C('vocabulary_in_context', 'Der Tweet löste eine Welle der ___ aus – tausende wütende Kommentare in wenigen Stunden.', ['Empörung', 'Deutungshoheit', 'Meinungsfreiheit'], 0),
      K('word_categorization', [['fördert Polarisierung', ['Empörung', 'Echokammer', 'Feindbild']], ['fördert Verständigung', ['Sachlichkeit', 'Zwischentöne', 'Perspektivwechsel']]]),
    ],
  },
  2: {
    i: "Reading: Habermas digital – the structural change of the public sphere. // Okuma: Dijital Habermas. // Čitanje: Habermas digitalno.",
    g: ['de-g-demonstratives-advanced', "Essays refer back precisely: ebendiese Frage, jene Öffentlichkeit, diejenigen, die …, Letzterer. // Denemeler kesin gönderme yapar. // Eseji precizno upućuju unazad.",
      [['Ebendiese Frage stellt sich heute unter neuen Bedingungen.', "Precisely this question arises today under new conditions. // Tam da bu soru bugün yeni koşullar altında ortaya çıkıyor. // Upravo ovo pitanje postavlja se danas pod novim uslovima."]]],
    v: [n('Kaffeehaus', 'n', 'die Kaffeehäuser', "coffee house // kahvehane // kafana|kavana"), w('deliberativ', 'adjective', "deliberative // müzakereci // deliberativan"), n('Torwächter', 'm', 'die Torwächter', "gatekeeper // kapı bekçisi // čuvar kapije|gatekeeper")],
    r: 'strukturwandel oeffentlichkeit diskurs',
    rd: rd('Habermas digital', 'academic', `
Als der Philosoph Jürgen Habermas 1962 sein Buch „Strukturwandel der Öffentlichkeit“ veröffentlichte, beschrieb er unter anderem, wie im 18. Jahrhundert eine bürgerliche Öffentlichkeit entstand. In Kaffeehäusern, Salons und Zeitschriften diskutierten Privatleute über Angelegenheiten von allgemeinem Interesse. Maßstab sollte idealerweise nicht der Rang des Sprechers sein, sondern allein die Kraft des besseren Arguments. Habermas wusste freilich, dass diese Öffentlichkeit in Wirklichkeit vielen verschlossen blieb – etwa Frauen und den Unterschichten. Gerade jene Ausschlüsse wurden später zu einem zentralen Kritikpunkt an seinem Modell.

Im 20. Jahrhundert, so Habermas, sei diese Öffentlichkeit durch kommerzielle Massenmedien verändert worden: Aus Bürgern, die räsonieren, seien zunehmend Konsumenten geworden. Zugleich übernahmen Redaktionen eine wichtige Aufgabe als Torwächter. Sie wählten aus, prüften und gewichteten, was öffentlich diskutiert wurde.

Ebendiese Funktion gerät im digitalen Zeitalter unter Druck. In einem 2022 erschienenen Buch hat sich Habermas selbst mit einem „neuen Strukturwandel“ befasst. Plattformen ermöglichen es grundsätzlich jedem, ein Publikum zu erreichen – ein enormer Gewinn an Teilhabe. Gleichzeitig fehlt häufig die Prüfung durch Redaktionen, und Algorithmen belohnen diejenigen Inhalte, die besonders viel Aufmerksamkeit erzeugen. Die Sorge lautet: Statt einer gemeinsamen Öffentlichkeit entstehen viele Teilöffentlichkeiten, die kaum noch miteinander im Gespräch sind.

Ob diese Diagnose zutrifft, ist umstritten. Kritikerinnen und Kritiker wenden ein, die Vorstellung einer einheitlichen Öffentlichkeit sei schon immer ein Ideal gewesen; Forschung zu Filterblasen deute zudem darauf hin, dass viele Menschen online durchaus auf abweichende Meinungen stoßen. Unbestritten ist jedoch, dass die Frage nach den Bedingungen einer deliberativen Demokratie – einer Demokratie, die auf öffentlicher Beratung beruht – heute so aktuell ist wie 1962.`,
      [['räsonieren', "to reason, argue (old) // akıl yürütmek, tartışmak // rezonovati|raspravljati"], ['die Teilhabe', "participation // katılım // učešće"], ['die Teilöffentlichkeit', "partial public, sub-public // alt kamusal alan // parcijalna javnost"], ['zutreffen', "to be accurate, apply // doğru olmak, geçerli olmak // biti tačan"]],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['wie sich Öffentlichkeit von den Kaffeehäusern bis zu digitalen Plattformen gewandelt hat und welche Folgen das haben könnte', 'die Geschichte des Kaffees', 'eine Biografie von Habermas'], 0),
        q('specific_information', 'Welche Funktion hatten Redaktionen laut Text?', ['Sie waren Torwächter, die auswählten, prüften und gewichteten.', 'Sie verkauften Werbung.', 'Sie zensierten alle Meinungen.'], 0),
        q('mc_comprehension', 'Welcher Einwand gegen die Diagnose wird genannt?', ['Eine einheitliche Öffentlichkeit war immer ein Ideal; viele begegnen online abweichenden Meinungen.', 'Plattformen gibt es gar nicht.', 'Habermas hat das Buch nie geschrieben.'], 0),
        TF('Laut Text war die bürgerliche Öffentlichkeit des 18. Jahrhunderts für alle Menschen offen.', false),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Phasen nach dem Text.', 'bürgerliche Öffentlichkeit in Kaffeehäusern und Salons || kommerzielle Massenmedien mit Redaktionen als Torwächtern || digitale Plattformen und Algorithmen || Debatte über einen „neuen Strukturwandel“'),
    ],
  },
  3: {
    i: "derjenige + relative clause: Diejenigen, die am lautesten schreien … // derjenige + ilgi cümlesi. // derjenige + relativna rečenica.",
    g: ['de-g-demonstratives-advanced', "derjenige announces a relative clause; decline der- like the article and -jenige like a weak adjective: denjenigen, derjenigen. // derjenige ilgi cümlesini duyurur. // derjenige najavljuje relativnu rečenicu.",
      [['Diejenigen, die am lautesten schreien, sind nicht unbedingt die Mehrheit.', "Those who shout loudest are not necessarily the majority. // En yüksek sesle bağıranlar mutlaka çoğunluk değildir. // Oni koji najglasnije viču nisu nužno većina."]]],
    v: [w('derjenige', 'pronoun', "the one (who) // … olan kişi // onaj (koji)", { id: 'derjenige' }), n('Schweigende Mehrheit', 'f', '(kein Plural)', "silent majority // sessiz çoğunluk // šutljiva većina", { id: 'schweigende-mehrheit' })],
    x: [
      Z('multiple_blanks', 'Die Plattform belohnt ___ Beiträge, die viele Reaktionen auslösen. Die Stimmen ___, die sachlich bleiben, gehen dabei oft unter.', [['diejenigen', ['diejenigen', 'denjenigen', 'derjenigen']], ['derjenigen', ['derjenigen', 'diejenigen', 'denjenigen']]]),
      I('sentence_transformation', 'Mit „derjenige“: Wer die Regeln kennt, hat einen Vorteil.', ['Derjenige, der die Regeln kennt, hat einen Vorteil.', 'Diejenigen, die die Regeln kennen, haben einen Vorteil.']),
      C('case_selection', 'Wir möchten uns bei ___ bedanken, die uns unterstützt haben.', ['denjenigen', 'diejenigen', 'derjenigen'], 0),
    ],
  },
  4: {
    i: "Listening: a divided society? A discussion on polarisation (fictional podcast). // Dinleme: Bölünmüş bir toplum mu? // Slušanje: podijeljeno društvo?",
    v: [n('Lager', 'n', 'die Lager', "camp (political) // kamp, cephe // tabor", { id: 'lager-politik' }), w('gespalten', 'adjective', "divided, split // bölünmüş // podijeljen"), n('Wahrnehmung', 'f', 'die Wahrnehmungen', "perception // algı // percepcija", { id: 'wahrnehmung' })],
    r: 'polarisierung empoerung schweigende-mehrheit',
    d: dl("Gespaltene Gesellschaft? // Bölünmüş toplum mu? // Podijeljeno društvo?", "Fictional podcast: a sociologist and a journalist discuss whether society is really as divided as it seems. // Kurgusal podcast: bir sosyolog ve bir gazeteci toplumun gerçekten göründüğü kadar bölünmüş olup olmadığını tartışıyor. // Izmišljeni podcast: sociologinja i novinar raspravljaju je li društvo zaista toliko podijeljeno.", [
      ['Moderator', 'Man hört ständig, unsere Gesellschaft sei gespalten. Frau Dr. Wendt, stimmt das?', "One constantly hears that our society is divided. Dr Wendt, is that true? // Toplumumuzun bölünmüş olduğunu sürekli duyuyoruz. Dr. Wendt, bu doğru mu? // Stalno se čuje da je naše društvo podijeljeno. Dr. Wendt, je li to tačno?"],
      ['Dr. Wendt', 'Teilweise. Bei einigen Themen gibt es tatsächlich harte Fronten. Aber mehrere Studien deuten darauf hin, dass die Mehrheit bei vielen Fragen gar nicht so weit auseinanderliegt. Laut sind vor allem diejenigen, die an den Rändern stehen.', "Partly. On some topics there are indeed hard fronts. But several studies suggest that on many issues the majority isn't that far apart. It's mainly those at the margins who are loud. // Kısmen. Bazı konularda gerçekten sert cepheler var. Ama birçok çalışma, çoğunluğun birçok konuda o kadar da uzak olmadığına işaret ediyor. Sesi çıkanlar daha çok uçlardakiler. // Djelimično. Kod nekih tema zaista postoje tvrdi frontovi. Ali nekoliko studija ukazuje na to da većina u mnogim pitanjima i nije tako daleko. Glasni su uglavnom oni na rubovima."],
      ['Herr Brandl', 'Das mag sein, aber als Journalist erlebe ich jeden Tag, wie aggressiv der Ton geworden ist. Ebendiese Aggressivität prägt doch die Wahrnehmung.', "That may be, but as a journalist I experience every day how aggressive the tone has become. Precisely this aggressiveness shapes perception. // Olabilir, ama gazeteci olarak tonun ne kadar saldırgan hale geldiğini her gün yaşıyorum. Tam da bu saldırganlık algıyı şekillendiriyor. // Moguće, ali kao novinar svaki dan doživljavam koliko je ton postao agresivan. Upravo ta agresivnost oblikuje percepciju."],
      ['Dr. Wendt', 'Genau das ist der Punkt: Die Wahrnehmung der Spaltung ist oft größer als die Spaltung selbst. Und wenn alle glauben, die anderen seien extrem, verstärkt das die Lagerbildung.', "That's exactly the point: the perception of division is often greater than the division itself. And if everyone believes the others are extreme, that strengthens the formation of camps. // İşte tam mesele bu: Bölünme algısı çoğu zaman bölünmenin kendisinden büyük. Ve herkes diğerlerinin aşırı olduğuna inanırsa, bu kamplaşmayı güçlendirir. // Upravo to je poenta: percepcija podjele često je veća od same podjele. A kad svi vjeruju da su drugi ekstremni, to jača stvaranje tabora."],
      ['Herr Brandl', 'Und welche Rolle spielen wir Medien dabei?', "And what role do we in the media play in this? // Peki biz medya bu konuda nasıl bir rol oynuyoruz? // A kakvu ulogu mi mediji igramo u tome?"],
      ['Dr. Wendt', 'Eine große. Wer immer nur die zwei extremsten Stimmen gegeneinander antreten lässt, zeichnet ein verzerrtes Bild. Die schweigende Mehrheit kommt dann schlicht nicht vor.', "A big one. If you always pit only the two most extreme voices against each other, you paint a distorted picture. The silent majority then simply doesn't appear. // Büyük bir rol. Hep yalnızca en uç iki sesi karşı karşıya getiren çarpık bir tablo çizer. Sessiz çoğunluk o zaman hiç görünmez. // Veliku. Ko uvijek suprotstavlja samo dva najekstremnija glasa, crta iskrivljenu sliku. Šutljiva većina se onda jednostavno ne pojavljuje."],
    ]),
    x: [
      C('extended_listening', 'Was ist Dr. Wendts zentrale These?', ['Die wahrgenommene Spaltung ist oft größer als die tatsächliche.', 'Die Gesellschaft ist völlig gespalten.', 'Es gibt keinerlei Konflikte.'], 0),
      C('extended_listening', 'Welche Rolle schreibt sie den Medien zu?', ['Wenn nur Extrempositionen gezeigt werden, entsteht ein verzerrtes Bild.', 'Medien haben keinen Einfluss.', 'Medien sollten nur Experten zeigen.'], 0),
      C('speaker_intention', 'Wie reagiert Herr Brandl auf Dr. Wendts erste Antwort?', ['Er räumt sie teilweise ein, betont aber seine Erfahrung mit aggressivem Ton.', 'Er stimmt völlig zu.', 'Er bricht das Gespräch ab.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Laut sind vor allem diejenigen, die an den Rändern stehen.'], { audio: 'Laut sind vor allem diejenigen, die an den Rändern stehen.' }),
    ],
  },
  5: {
    i: "Referring back with emphasis: derselbe, ebendieser, jener. // Vurgulu geri gönderme. // Naglašeno upućivanje unazad.",
    g: ['de-g-demonstratives-advanced', "derselbe = identical; der gleiche = same kind; ebendieser = precisely this; jener = that (contrast/distance); Ersterer/Letzterer. // derselbe özdeş, der gleiche aynı tür. // derselbe identičan, der gleiche iste vrste.",
      [['Kritik an Plattformen und an Medien wird oft vermischt; Letztere tragen jedoch eine andere Verantwortung als Erstere.', "Criticism of platforms and of media is often mixed up; the latter, however, bear a different responsibility from the former. // Platformlara ve medyaya yönelik eleştiriler sık karıştırılıyor; ancak sonuncusu ilkinden farklı bir sorumluluk taşıyor. // Kritika platformi i medija često se miješa; potonji ipak snose drugačiju odgovornost od prvih."]]],
    v: [w('ebendieser', 'pronoun', "precisely this // tam da bu // upravo ovaj", { id: 'ebendieser' }), w('Letzterer', 'pronoun', "the latter // sonuncusu // potonji", { id: 'letzterer' }), w('jener', 'pronoun', "that (one) (formal) // o (resmî) // onaj (formalno)", { id: 'jener' })],
    x: [
      Z('multiple_blanks', 'Beide Zeitungen gehören ___ Verlag (identisch), vertreten aber nicht ___ Meinung (gleiche Art).', [['demselben', ['demselben', 'dem gleichen', 'jenem']], ['die gleiche', ['die gleiche', 'dieselbe', 'jene']]]),
      I('sentence_transformation', 'Mit „ebendiese“ betonen: Diese Frage stellte sich schon 1962.', ['Ebendiese Frage stellte sich schon 1962.']),
      C('correct_sentence_selection', 'Welcher Satz verwendet „Letzterer“ korrekt?', ['Es sprachen ein Politiker und ein Wissenschaftler; Letzterer warnte vor voreiligen Schlüssen.', 'Letzterer sprachen ein Politiker und ein Wissenschaftler.', 'Es sprach Letzterer zuerst.'], 0),
      C('article_selection', 'In ___ Jahren (damals, lange her) gab es noch kein Internet.', ['jenen', 'diesen', 'denselben'], 0),
    ],
  },
  6: {
    i: "Dialogue: What may one say? Debating the limits of free speech. // Diyalog: Ne söylenebilir? // Dijalog: Šta se smije reći?",
    v: [n('Meinungsäußerung', 'f', 'die Meinungsäußerungen', "expression of opinion // görüş bildirme // izražavanje mišljenja"), n('Volksverhetzung', 'f', '(kein Plural)', "incitement to hatred (criminal offence) // halkı kin ve düşmanlığa tahrik // podsticanje na mržnju"), w('Widerspruch aushalten', 'phrase', "to tolerate disagreement // itiraza katlanmak // podnijeti neslaganje")],
    r: 'meinungsfreiheit zensur-begriff',
    d: dl("Was darf man sagen? // Ne söylenebilir? // Šta se smije reći?", "Students Jakob and Leyla discuss the claim 'You can't say anything any more'. // Öğrenciler Jakob ve Leyla 'Artık hiçbir şey söylenemiyor' iddiasını tartışıyor. // Studenti Jakob i Leyla raspravljaju o tvrdnji 'Više se ništa ne smije reći'.", [
      ['Jakob', 'Ehrlich gesagt habe ich das Gefühl, man kann heute gar nichts mehr sagen, ohne dass sofort eine Empörungswelle kommt.', "Honestly I feel you can't say anything any more today without an immediate storm of outrage. // Açıkçası bugün hemen bir linç kampanyası başlamadan hiçbir şey söylenemiyormuş gibi hissediyorum. // Iskreno, imam osjećaj da danas ništa ne možeš reći, a da odmah ne dođe salva kritika."],
      ['Leyla', 'Ich verstehe das Gefühl. Aber ist das wirklich ein Problem der Meinungsfreiheit? Du darfst ja sagen, was du willst – solange es nicht strafbar ist, wie Beleidigung oder Volksverhetzung. Nur haben andere eben auch das Recht, dir zu widersprechen.', "I understand the feeling. But is it really a problem of freedom of expression? You're allowed to say what you want – as long as it isn't a criminal offence like insult or incitement to hatred. It's just that others also have the right to disagree with you. // Bu hissi anlıyorum. Ama bu gerçekten ifade özgürlüğü sorunu mu? İstediğini söyleyebilirsin – hakaret ya da halkı kine tahrik gibi suç olmadığı sürece. Sadece başkalarının da sana itiraz etme hakkı var. // Razumijem taj osjećaj. Ali je li to zaista problem slobode mišljenja? Smiješ reći šta hoćeš – dok god to nije krivično djelo, kao uvreda ili podsticanje na mržnju. Samo što i drugi imaju pravo da ti proturječe."],
      ['Jakob', 'Schon. Aber wenn jemand wegen eines Witzes seinen Job verliert, ist das doch mehr als Widerspruch.', "True. But if someone loses their job because of a joke, that's more than disagreement. // Doğru. Ama biri bir şaka yüzünden işini kaybederse bu itirazdan fazlası. // Tačno. Ali ako neko zbog vica izgubi posao, to je ipak više od neslaganja."],
      ['Leyla', 'Da gebe ich dir recht, das kann unverhältnismäßig sein. Nur sind das eher Einzelfälle, über die dann sehr viel berichtet wird. Diejenigen, die sagen, man dürfe nichts mehr sagen, sagen es meistens ziemlich laut und öffentlich.', "I agree with you there, that can be disproportionate. But those are rather isolated cases that then get a lot of coverage. Those who say you can't say anything any more usually say it pretty loudly and publicly. // Bu konuda sana hak veriyorum, orantısız olabilir. Ama bunlar daha çok tekil vakalar ve hakkında çok haber yapılıyor. Artık hiçbir şey söylenemediğini söyleyenler bunu genellikle oldukça yüksek sesle ve açıkça söylüyor. // Tu ti dajem za pravo, to može biti nesrazmjerno. Samo što su to više pojedinačni slučajevi o kojima se onda mnogo izvještava. Oni koji kažu da se ništa ne smije reći, to obično govore prilično glasno i javno."],
      ['Jakob', 'Okay, guter Punkt. Vielleicht müssen wir alle lernen, Widerspruch auszuhalten – in beide Richtungen.', "OK, good point. Maybe we all have to learn to tolerate disagreement – in both directions. // Tamam, iyi nokta. Belki hepimiz itiraza katlanmayı öğrenmeliyiz – her iki yönde de. // Dobro, dobra poenta. Možda svi moramo naučiti podnijeti neslaganje – u oba smjera."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Unterscheidung macht Leyla?', ['zwischen staatlicher Einschränkung (Strafbarkeit) und Widerspruch durch andere', 'zwischen Witzen und Nachrichten', 'zwischen Jungen und Alten'], 0),
      C('dialogue_comprehension', 'Worin gibt Leyla Jakob recht?', ['Ein Jobverlust wegen eines Witzes kann unverhältnismäßig sein.', 'Man darf heute nichts mehr sagen.', 'Empörungswellen sind immer berechtigt.'], 0),
      R('free_conversation', "Discuss: 'Should platforms delete false information about health?' Give your view and react to an objection. // Tartışın: 'Platformlar sağlıkla ilgili yanlış bilgileri silmeli mi?' // Raspravite: 'Trebaju li platforme brisati lažne informacije o zdravlju?'", [
        ['Gesprächspartner', 'Ich finde, Plattformen sollten falsche Gesundheitsinfos sofort löschen.', "I think platforms should delete false health information immediately. // Bence platformlar yanlış sağlık bilgilerini hemen silmeli. // Mislim da platforme trebaju odmah brisati lažne zdravstvene informacije."],
        LT(['Bei eindeutig gefährlichen Falschinformationen stimme ich zu. Aber wer entscheidet in Grenzfällen, was „falsch“ ist? Da hätte ich lieber Warnhinweise und Faktenchecks als sofortiges Löschen.', 'Nein, Zensur ist immer falsch.', 'Ja, alles löschen, was mir nicht passt.'], 0),
      ]),
    ],
  },
  7: {
    i: "Platform regulation: moderation, hate speech, duty to delete. // Platform düzenlemesi. // Regulacija platformi.",
    v: [
      n('Hassrede', 'f', '(kein Plural)', "hate speech // nefret söylemi // govor mržnje"),
      n('Löschpflicht', 'f', 'die Löschpflichten', "obligation to delete // silme yükümlülüğü // obaveza brisanja"),
      n('Inhaltsmoderation', 'f', '(kein Plural)', "content moderation // içerik moderasyonu // moderacija sadržaja"),
      n('Overblocking', 'n', '(kein Plural)', "overblocking (deleting too much) // aşırı engelleme // pretjerano blokiranje"),
      vb('melden', 'meldet|meldete|hat gemeldet', "to report (a post) // şikâyet etmek, bildirmek // prijaviti", { id: 'melden-beitrag' }),
      w('rechtswidrig', 'adjective', "unlawful // hukuka aykırı // protivpravan"),
      n('Transparenzbericht', 'm', 'die Transparenzberichte', "transparency report // şeffaflık raporu // izvještaj o transparentnosti"),
    ],
    r: 'algorithmus desinformation',
    s: [
      s('Kritiker warnen, dass strenge Löschpflichten zu Overblocking führen können.', "Critics warn that strict obligations to delete can lead to overblocking. // Eleştirmenler katı silme yükümlülüklerinin aşırı engellemeye yol açabileceği konusunda uyarıyor. // Kritičari upozoravaju da stroge obaveze brisanja mogu dovesti do pretjeranog blokiranja.", 'Overblocking'),
      s('Nutzer können rechtswidrige Inhalte melden; die Plattform muss die Meldung prüfen.', "Users can report unlawful content; the platform must review the report. // Kullanıcılar hukuka aykırı içerikleri bildirebilir; platform bildirimi incelemek zorunda. // Korisnici mogu prijaviti protivpravan sadržaj; platforma mora razmotriti prijavu.", 'rechtswidrige'),
    ],
    x: [
      M('definition_matching', [['die Hassrede', 'Äußerungen, die Menschen wegen Merkmalen herabwürdigen'], ['das Overblocking', 'auch zulässige Inhalte werden gelöscht'], ['der Transparenzbericht', 'Veröffentlichung von Zahlen zu Meldungen und Löschungen'], ['rechtswidrig', 'gegen das Gesetz']]),
      K('word_categorization', [['Argument für strenge Regeln', ['Schutz von Betroffenen vor Hass', 'Plattformen tragen Verantwortung']], ['Argument gegen strenge Regeln', ['Gefahr des Overblockings', 'Private Firmen entscheiden über Meinungsfreiheit']]]),
      C('vocabulary_in_context', 'Ich habe den beleidigenden Kommentar bei der Plattform ___.', ['gemeldet', 'gelöscht', 'moderiert'], 0),
    ],
  },
  8: {
    i: "Culture: the NetzDG and the DSA – German and EU platform laws. // Kültür: NetzDG ve DSA. // Kultura: NetzDG i DSA.",
    c: "The EU's Digital Services Act is a regulation: it applies directly in all member states without being transposed into national law. // AB Dijital Hizmetler Yasası bir tüzüktür: doğrudan uygulanır. // DSA je uredba EU: primjenjuje se direktno.",
    v: [n('Netzwerkdurchsetzungsgesetz', 'n', '(kein Plural)', "Network Enforcement Act (NetzDG) // Ağ Uygulama Yasası // Zakon o provođenju na mrežama"), n('Verordnung', 'f', 'die Verordnungen', "regulation (EU) // tüzük // uredba", { id: 'verordnung-eu' })],
    r: 'loeschpflicht hassrede overblocking',
    rd: rd('Das NetzDG und der DSA', 'culture', `
Deutschland gehörte zu den ersten Staaten, die große Plattformen gesetzlich zum Vorgehen gegen rechtswidrige Inhalte verpflichteten. Das Netzwerkdurchsetzungsgesetz, kurz NetzDG, trat 2017 in Kraft. Es galt für soziale Netzwerke mit mehr als zwei Millionen registrierten Nutzern in Deutschland. Offensichtlich rechtswidrige Inhalte – etwa Volksverhetzung oder Bedrohungen – mussten nach einer Beschwerde in der Regel innerhalb von 24 Stunden entfernt werden; andere rechtswidrige Inhalte grundsätzlich innerhalb von sieben Tagen. Zudem mussten die Plattformen regelmäßig Transparenzberichte veröffentlichen.

Das Gesetz war von Anfang an umstritten. Befürworter sahen darin ein überfälliges Signal, dass die Regeln des Rechtsstaats auch online gelten. Kritikerinnen und Kritiker – darunter Journalistenverbände und Bürgerrechtsorganisationen – warnten dagegen vor Overblocking: Unter Zeitdruck und angesichts drohender Bußgelder würden Plattformen im Zweifel lieber zu viel als zu wenig löschen. Damit, so der Einwand, entscheiden private Unternehmen über die Grenzen der Meinungsfreiheit.

Inzwischen hat die Europäische Union mit dem Digital Services Act (DSA) einheitliche Regeln geschaffen. Als Verordnung gilt er unmittelbar in allen Mitgliedstaaten und ist seit 2024 vollständig anwendbar. Der DSA verpflichtet Plattformen unter anderem zu Meldeverfahren, zur Begründung von Löschentscheidungen und zu Beschwerdemöglichkeiten für Betroffene. Für sehr große Plattformen gelten zusätzliche Pflichten, etwa zur Bewertung systemischer Risiken. Das NetzDG wurde dadurch in weiten Teilen abgelöst.

Ob der neue Rahmen die Balance zwischen dem Schutz vor Hass und dem Schutz der Meinungsfreiheit besser trifft, wird sich erst in der Praxis zeigen. Sicher ist nur: Diejenige Frage, die schon beim NetzDG im Mittelpunkt stand – wer entscheidet, was gesagt werden darf? –, bleibt auch unter dem DSA aktuell.`,
      [['verpflichten', "to oblige // yükümlü kılmak // obavezati"], ['das Bußgeld', "fine // para cezası // novčana kazna"], ['ablösen', "to replace, supersede // yerini almak // zamijeniti"], ['überfällig', "overdue // gecikmiş // zakašnjeli|odavno potreban"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['die Entwicklung der Plattformregulierung vom deutschen NetzDG zum europäischen DSA und die Debatte darüber', 'die Geschichte von Facebook', 'eine Anleitung zum Melden von Beiträgen'], 0),
        q('specific_information', 'Innerhalb welcher Frist mussten offensichtlich rechtswidrige Inhalte nach dem NetzDG in der Regel entfernt werden?', ['24 Stunden', 'sieben Tage', 'einen Monat'], 0),
        q('mc_comprehension', 'Was war ein zentraler Kritikpunkt am NetzDG?', ['Gefahr des Overblockings und dass private Firmen über Meinungsfreiheit entscheiden', 'Es war zu mild.', 'Es galt nur für Zeitungen.'], 0),
        TF('Der DSA muss erst von jedem Mitgliedstaat in nationales Recht umgesetzt werden.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Sollten Staaten Plattformen verpflichten, Hassrede schnell zu löschen? Wägen Sie Schutz vor Hass und Meinungsfreiheit ab.', model: 'Ich halte gesetzliche Pflichten grundsätzlich für richtig, denn Hass im Netz hat reale Folgen für die Betroffenen – manche ziehen sich ganz aus der Öffentlichkeit zurück, und das schadet ebenfalls der Meinungsfreiheit. Allerdings sehe ich die Gefahr des Overblockings. Deshalb finde ich es wichtig, dass Entscheidungen begründet werden müssen und Betroffene sich beschweren können, wie es der DSA vorsieht. Am Ende sollten in strittigen Fällen Gerichte entscheiden, nicht allein die Unternehmen.' }),
    ],
  },
  9: {
    i: "Writing: an essay on today's culture of debate. // Yazma: bugünün tartışma kültürü üzerine bir deneme. // Pisanje: esej o današnjoj kulturi debate.",
    g: ['de-g-demonstratives-advanced', "Use derjenige, derselbe, ebendieser, Letzterer to structure references in an essay precisely. // Denemede gönderme için derjenige, derselbe, ebendieser, Letzterer kullanın. // Koristite derjenige, derselbe, ebendieser, Letzterer za precizne reference.",
      [['Diejenigen, die am meisten von Debatten profitieren würden, nehmen oft am wenigsten daran teil.', "Those who would benefit most from debates often take part in them least. // Tartışmalardan en çok yararlanacak olanlar genellikle onlara en az katılanlardır. // Oni koji bi najviše imali koristi od debata često u njima najmanje učestvuju."]]],
    v: [w('Perspektivwechsel', 'noun', "change of perspective // bakış açısı değişikliği // promjena perspektive", { id: 'perspektivwechsel' })],
    r: 'diskurs polarisierung derjenige ebendieser letzterer deliberativ aufmerksamkeitsoekonomie',
    x: [
      W('essay', "Write an essay (250–300 words): 'Do social media damage or strengthen public debate?' Use at least three advanced demonstratives (derjenige, derselbe, ebendieser, jener, Letzterer). // Bir deneme yazın (250–300 sözcük): 'Sosyal medya kamusal tartışmaya zarar mı veriyor, güç mü katıyor?' // Napišite esej (250–300 riječi): 'Štete li društvene mreže javnoj debati ili je jačaju?'", 250, 300, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Kaum eine Frage wird in den Medien so häufig gestellt wie diese: Zerstören soziale Netzwerke die öffentliche Debatte? Die Antwort fällt meines Erachtens weniger eindeutig aus, als es die Schlagzeilen nahelegen.\n\nEinerseits haben Plattformen den Zugang zur Öffentlichkeit erheblich erweitert. Diejenigen, die früher kaum Gehör fanden – etwa Minderheiten, Aktivistinnen in autoritären Staaten oder Menschen ohne Kontakte zu Redaktionen –, können heute ein großes Publikum erreichen. Ebendiese Teilhabe ist ein demokratischer Gewinn, den man nicht kleinreden sollte.\n\nAndererseits belohnen dieselben Plattformen, die diese Teilhabe ermöglichen, vor allem Inhalte, die starke Gefühle auslösen. In der Aufmerksamkeitsökonomie setzt sich nicht unbedingt das bessere Argument durch, sondern das lautere. Hinzu kommt, dass Falschinformationen sich schnell verbreiten können, bevor sie überprüft werden.\n\nMan könnte einwenden, dass auch klassische Medien Empörung verkaufen und dass Polarisierung schon vor dem Internet existierte. Beides ist richtig; Letzteres zeigt jedoch eher, dass soziale Medien bestehende Tendenzen verstärken, als dass sie alles erklären.\n\nFür entscheidend halte ich daher nicht die Frage, ob soziale Medien gut oder schlecht sind, sondern jene, wie sie gestaltet und reguliert werden. Transparente Algorithmen, nachvollziehbare Moderation und eine starke Medienbildung könnten dazu beitragen, dass die Chancen überwiegen. Soziale Medien schaden der Debatte also nicht zwangsläufig – aber sie stärken sie auch nicht von selbst.',
        ["three advanced demonstratives // üç ileri işaret zamiri // tri napredne pokazne zamjenice", "pro and contra // lehte ve aleyhte // za i protiv", "differentiated conclusion // farklılaştırılmış sonuç // diferenciran zaključak"]),
    ],
  },
  10: {
    i: "Review: media and the public sphere. // Tekrar: medya ve kamusal alan. // Ponavljanje: mediji i javnost.",
    g: ['de-g-demonstratives', "Basic demonstratives: dieser, der (stressed), das (for statements: Das stimmt.), so ein. // Temel işaret zamirleri. // Osnovne pokazne zamjenice.",
      [['Den kenne ich doch! – Das habe ich nicht gewusst.', "I know him! – I didn't know that. // Onu tanıyorum! – Bunu bilmiyordum. // Njega znam! – To nisam znao."]]],
    r: 'diskurs polarisierung deutungshoheit meinungsfreiheit empoerung aufmerksamkeitsoekonomie torwaechter deliberativ gespalten lager-politik hassrede loeschpflicht overblocking rechtswidrig transparenzbericht volksverhetzung ebendieser letzterer',
    x: [
      Z('multiple_blanks', 'Wir danken ___, die an der Umfrage teilgenommen haben. Beide Gruppen erhielten ___ Fragebogen (identisch).', [['denjenigen', ['denjenigen', 'diejenigen', 'derjenigen']], ['denselben', ['denselben', 'den gleichen', 'jenen']]]),
      M('definition_matching', [['der Torwächter', 'wählt aus, was veröffentlicht wird'], ['deliberativ', 'auf öffentlicher Beratung beruhend'], ['das Overblocking', 'zu viel wird gelöscht'], ['die Deutungshoheit', 'Macht über die Interpretation']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Kritik derjenigen, die betroffen sind, wird oft überhört.', 'Die Kritik diejenigen, die betroffen sind, wird oft überhört.', 'Die Kritik denjenigen, die betroffen sind, wird oft überhört.'], 0),
      I('sentence_transformation', 'Mit „Letzterer“: Es sprachen eine Juristin und ein Informatiker. Der Informatiker erklärte die Algorithmen.', ['Es sprachen eine Juristin und ein Informatiker; Letzterer erklärte die Algorithmen.']),
    ],
  },
};
