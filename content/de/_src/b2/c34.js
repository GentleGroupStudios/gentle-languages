const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Conflict vocabulary: argument, accusation, misunderstanding. // Çatışma sözcükleri: tartışma, suçlama, yanlış anlama. // Vokabular sukoba: svađa, prigovor, nesporazum.",
    v: [
      n('Streit', 'm', 'die Streitigkeiten', "argument, dispute // kavga, anlaşmazlık // svađa|spor"),
      n('Vorwurf', 'm', 'die Vorwürfe', "accusation, reproach // suçlama, sitem // prigovor|prijekor"),
      vb('eskalieren', 'eskaliert|eskalierte|ist eskaliert', "to escalate // tırmanmak // eskalirati"),
      vb('kränken', 'kränkt|kränkte|hat gekränkt', "to hurt (feelings), to offend // gücendirmek, kırmak // uvrijediti|povrijediti"),
      w('nachtragend', 'adjective', "resentful, unforgiving // kin tutan // zlopamtilo|osvetoljubiv"),
      vb('sich versöhnen', 'versöhnt sich|versöhnte sich|hat sich versöhnt', "to make up, to reconcile // barışmak // pomiriti se"),
      n('Spannung', 'f', 'die Spannungen', "tension // gerginlik // napetost"),
      n('Krach', 'm', '(kein Plural)', "row, trouble (colloquial) // kavga, tartışma (günlük dil) // svađa|frka (kolokvijalno)"),
      n('Sachebene', 'f', '(kein Plural)', "factual level // nesnel düzey // sadržajni nivo"),
      n('Beziehungsebene', 'f', '(kein Plural)', "relationship level // ilişki düzeyi // nivo odnosa"),
    ],
    r: 'konflikt missverstaendnis kompromiss loesung entschuldigung einlenken',
    s: [
      s('Der Streit ist eskaliert, weil niemand zuhören wollte.', "The argument escalated because nobody wanted to listen. // Kimse dinlemek istemediği için tartışma tırmandı. // Svađa je eskalirala jer niko nije htio slušati.", 'eskaliert'),
      s('Oft geht es nur scheinbar um die Sache – in Wirklichkeit liegt das Problem auf der Beziehungsebene.', "Often it only seems to be about the issue – in reality the problem lies at the relationship level. // Çoğu zaman mesele sadece görünüşte konu ile ilgilidir – gerçekte sorun ilişki düzeyindedir. // Često se samo naizgled radi o stvari – u stvarnosti je problem na nivou odnosa.", 'Beziehungsebene'),
    ],
    x: [
      M('definition_matching', [['der Vorwurf', 'man sagt jemandem, dass er etwas falsch gemacht hat'], ['nachtragend', 'vergisst nicht, wenn jemand einen verletzt hat'], ['sich versöhnen', 'nach einem Streit wieder Frieden schließen'], ['eskalieren', 'immer schlimmer werden']]),
      O('sentence_ordering', 'Ordnen Sie den typischen Verlauf eines Konflikts.', 'Ein Missverständnis entsteht. || Es gibt erste Vorwürfe. || Die Spannung wächst. || Der Streit eskaliert. || Man spricht sich aus und versöhnt sich.', { unit: 'sentence' }),
      C('vocabulary_in_context', 'Ihre Bemerkung über mein Kleid hat mich ziemlich ___.', ['gekränkt', 'versöhnt', 'eskaliert'], 0),
      K('word_categorization', [['Konflikt verschärfen', ['Vorwürfe machen', 'laut werden', 'nachtragend sein']], ['Konflikt lösen', ['zuhören', 'sich entschuldigen', 'einen Kompromiss suchen']]]),
    ],
  },
  2: {
    i: "Trouble in the team: a conflict at work. // Ekipte kavga: işte bir çatışma. // Frka u timu: sukob na poslu.",
    v: [
      n('Arbeitsteilung', 'f', '(kein Plural)', "division of labour // iş bölümü // podjela posla"),
      w('übergangen', 'adjective', "passed over, ignored // atlanmış, hiçe sayılmış // zaobiđen|ignorisan"),
      vb('sich aussprechen', 'spricht sich aus|sprach sich aus|hat sich ausgesprochen', "to talk things out // açıkça konuşmak, dertleşmek // otvoreno porazgovarati"),
      w('unfair', 'adjective', "unfair // haksız // nepošten|nepravedan"),
    ],
    r: 'streit vorwurf spannung krach',
    d: dl("Krach im Team // Ekipte kavga // Frka u timu", "In an office. Kemal and Sabine work on the same project; there has been tension for weeks. // Bir ofiste. Kemal ve Sabine aynı projede çalışıyor; haftalardır gerginlik var. // U kancelariji. Kemal i Sabine rade na istom projektu; sedmicama postoji napetost.", [
      ['Sabine', 'Kemal, hast du die Präsentation für den Kunden schon wieder ohne mich verschickt?', "Kemal, did you send the presentation to the client without me again? // Kemal, sunumu müşteriye yine bensiz mi gönderdin? // Kemale, jesi li opet poslao prezentaciju klijentu bez mene?"],
      ['Kemal', 'Ja, die Frist war heute um zwölf. Du warst in einem Meeting, und ich wollte nicht riskieren, dass wir zu spät sind.', "Yes, the deadline was today at twelve. You were in a meeting, and I didn't want to risk us being late. // Evet, son tarih bugün saat on ikiydi. Sen toplantıdaydın, ben de geç kalma riskine girmek istemedim. // Da, rok je bio danas u dvanaest. Ti si bila na sastanku, a ja nisam htio rizikovati da zakasnimo."],
      ['Sabine', 'Das ist jetzt schon das dritte Mal. Ich fühle mich ehrlich gesagt übergangen. Zwei Folien waren von mir, und mein Name steht nicht mal drauf.', "That's the third time now. To be honest, I feel passed over. Two slides were mine, and my name isn't even on it. // Bu artık üçüncü kez. Açıkçası kendimi hiçe sayılmış hissediyorum. İki slayt benimdi ve adım üzerinde bile yok. // Ovo je već treći put. Iskreno, osjećam se zaobiđeno. Dva slajda su bila moja, a moje ime nije ni navedeno."],
      ['Kemal', 'Moment, das ist jetzt unfair. Ich mache die ganze Abstimmung mit dem Kunden, während du …', "Hang on, that's unfair. I do all the coordination with the client while you …  // Dur bir dakika, bu haksızlık. Müşteriyle bütün koordinasyonu ben yapıyorum, sen ise … // Čekaj, to sad nije fer. Ja radim svu koordinaciju s klijentom, dok ti …"],
      ['Sabine', 'Siehst du, genau das meine ich. Du hältst meine Arbeit offenbar für weniger wichtig.', "You see, that's exactly what I mean. You apparently consider my work less important. // Bak, tam da bunu kastediyorum. Belli ki benim işimi daha az önemli buluyorsun. // Vidiš, upravo to mislim. Očito smatraš da je moj posao manje važan."],
      ['Kemal', '(atmet durch) Okay. Ich glaube, wir reden gerade aneinander vorbei. Wollen wir uns heute Nachmittag mal in Ruhe aussprechen? Vielleicht müssen wir die Arbeitsteilung klarer regeln.', "(takes a deep breath) Okay. I think we're talking past each other right now. Shall we talk it out calmly this afternoon? Maybe we need to define the division of labour more clearly. // (derin nefes alır) Tamam. Sanırım şu an birbirimizi anlamadan konuşuyoruz. Bu öğleden sonra sakin sakin konuşalım mı? Belki iş bölümünü daha net belirlememiz gerekiyor. // (duboko udahne) Dobro. Mislim da sad pričamo jedno pored drugog. Hoćemo li danas poslijepodne mirno porazgovarati? Možda moramo jasnije urediti podjelu posla."],
      ['Sabine', 'Einverstanden. Und ich bin froh, dass du das vorschlägst.', "Agreed. And I'm glad you're suggesting it. // Tamam. Bunu önermene de sevindim. // Dogovoreno. I drago mi je što to predlažeš."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Sabine verärgert?', ['Kemal hat die Präsentation zum dritten Mal ohne sie verschickt und ihren Namen weggelassen.', 'Kemal war zu spät.', 'Der Kunde war unzufrieden.'], 0),
      C('speaker_intention', 'Was bedeutet „Wir reden aneinander vorbei“?', ['Sie verstehen sich nicht, weil sie über Verschiedenes sprechen.', 'Sie sprechen zu leise.', 'Sie sprechen verschiedene Sprachen.'], 0),
      C('dialogue_comprehension', 'Auf welcher Ebene liegt das eigentliche Problem?', ['auf der Beziehungsebene: Sabine fühlt sich nicht wertgeschätzt', 'nur auf der Sachebene: die Frist', 'beim Kunden'], 0),
      Z('listen_complete', 'Ich fühle mich ehrlich gesagt ___.', [['übergangen', ['übergangen', 'überzeugt', 'übergesetzt']]]),
      C('true_false', 'Am Ende verabreden sich die beiden zu einem Gespräch.', ['richtig', 'falsch'], 0),
    ],
  },
  3: {
    i: "Adjectives with prepositions: stolz auf, zufrieden mit, abhängig von. // Edat alan sıfatlar. // Pridjevi s prijedlozima.",
    g: ['de-g-adjectives-with-prepositions', "Learn adjective + preposition + case as one unit: stolz auf + Akk., zufrieden mit + Dat., abhängig von + Dat., verantwortlich für + Akk. // Sıfat + edat + hâli tek birim olarak öğrenin. // Učite pridjev + prijedlog + padež kao cjelinu.",
      [['Mit der Lösung bin ich nur teilweise zufrieden.', "I'm only partly satisfied with the solution. // Çözümden sadece kısmen memnunum. // Rješenjem sam samo djelimično zadovoljan."]]],
    v: [
      w('stolz', 'adjective', "proud // gururlu // ponosan"),
      w('sauer', 'adjective', "angry, annoyed (colloquial) // kızgın (günlük dil) // ljut (kolokvijalno)", { id: 'sauer-wuetend' }),
      w('abhängig', 'adjective', "dependent // bağımlı // zavisan|ovisan"),
      w('neugierig', 'adjective', "curious // meraklı // radoznao"),
    ],
    r: 'zufrieden verantwortlich enttaeuscht ueberzeugt einverstanden',
    s: [
      s('Bist du immer noch sauer auf mich?', "Are you still angry with me? // Hâlâ bana kızgın mısın? // Jesi li još uvijek ljut na mene?", 'sauer auf'),
    ],
    x: [
      K('word_categorization', [['+ auf', ['stolz', 'sauer', 'neugierig']], ['+ mit', ['zufrieden', 'einverstanden']], ['+ von', ['abhängig', 'enttäuscht', 'überzeugt']], ['+ für', ['verantwortlich', 'dankbar']]]),
      Z('multiple_blanks', 'Ich bin stolz ___ mein Team, aber nicht zufrieden ___ dem Ergebnis.', [['auf', ['auf', 'von', 'mit']], ['mit', ['mit', 'auf', 'über']]]),
      C('case_selection', 'Er ist verantwortlich für ___ Budget.', ['das', 'dem', 'des'], 0),
      C('case_selection', 'Wir sind abhängig von ___ Entscheidung der Chefin.', ['der', 'die', 'den'], 0),
      I('sentence_transformation', 'Fragen Sie nach der Sache: Ich bin stolz auf meinen Abschluss. → ___ bist du stolz?', ['Worauf bist du stolz?', 'Worauf']),
      I('sentence_transformation', 'Fragen Sie nach der Person: Ich bin sauer auf meinen Bruder. → ___ bist du sauer?', ['Auf wen bist du sauer?', 'Auf wen']),
    ],
  },
  4: {
    i: "Nonviolent communication: a method in four steps. // Şiddetsiz iletişim: dört adımlı bir yöntem. // Nenasilna komunikacija: metoda u četiri koraka.",
    v: [
      n('Gewaltfreie Kommunikation', 'f', '(kein Plural)', "nonviolent communication // şiddetsiz iletişim // nenasilna komunikacija"),
      n('Beobachtung', 'f', 'die Beobachtungen', "observation // gözlem // posmatranje|zapažanje"),
      vb('bewerten', 'bewertet|bewertete|hat bewertet', "to evaluate, to judge // değerlendirmek, yargılamak // ocjenjivati|vrednovati"),
      w('wertschätzend', 'adjective', "appreciative, respectful // takdir eden, saygılı // uvažavajući"),
    ],
    r: 'anliegen beduerfnis gefuehl bitte vorwurf',
    rd: rd('Gewaltfreie Kommunikation', 'professional', `
In vielen Konfliktratgebern und Kommunikationstrainings begegnet man der „Gewaltfreien Kommunikation“. Das Modell wurde von dem US-amerikanischen Psychologen Marshall B. Rosenberg entwickelt. „Gewalt“ meint dabei nicht nur körperliche Gewalt, sondern auch Sprache, die verletzt, beschuldigt oder abwertet.

Kern des Modells sind vier Schritte. Erstens: die Beobachtung. Man beschreibt, was konkret passiert ist, ohne es zu bewerten. Statt „Du bist immer unzuverlässig“ sagt man etwa: „Du bist heute zum dritten Mal in dieser Woche nach neun Uhr gekommen.“

Zweitens: das Gefühl. Man sagt, wie es einem damit geht – „Ich bin verunsichert“ oder „Ich bin enttäuscht“ –, ohne dem anderen die Schuld für das Gefühl zuzuschieben.

Drittens: das Bedürfnis. Hinter jedem Gefühl steht laut Rosenberg ein Bedürfnis, zum Beispiel nach Verlässlichkeit, Anerkennung oder Ruhe. „Mir ist Verlässlichkeit wichtig, weil ich die Kunden pünktlich bedienen möchte.“

Viertens: die Bitte. Man formuliert eine konkrete, erfüllbare Bitte – keine Forderung: „Wärst du bereit, mir Bescheid zu geben, wenn du später kommst?“

Kritiker wenden ein, dass die Methode im Alltag künstlich klingen könne und Machtunterschiede, etwa zwischen Chef und Mitarbeitenden, nicht auflöse. Befürworter betonen dagegen, dass es nicht um starre Formeln gehe, sondern um eine wertschätzende Haltung: Wer Beobachtung und Bewertung trennt, macht Gespräche oft sachlicher – und Konflikte lösbarer.`,
      [['beschuldigen', "to blame // suçlamak // okriviti"], ['abwerten', "to devalue, to belittle // küçümsemek // omalovažiti"], ['zuschieben', "to shift (blame) onto // (suçu) birine atmak // prebaciti (krivicu)"], ['erfüllbar', "achievable, feasible // yerine getirilebilir // ostvarljiv"], ['starr', "rigid // katı // krut"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['ein Kommunikationsmodell in vier Schritten mit Kritik und Befürwortung', 'die Biografie eines Psychologen', 'Regeln für Verträge'], 0),
        q('specific_information', 'Was sind die vier Schritte?', ['Beobachtung, Gefühl, Bedürfnis, Bitte', 'Vorwurf, Streit, Strafe, Versöhnung', 'Frage, Antwort, Lob, Kritik'], 0),
        q('mc_comprehension', 'Welcher Satz ist eine Beobachtung ohne Bewertung?', ['„Du bist heute zum dritten Mal nach neun Uhr gekommen.“', '„Du bist immer unzuverlässig.“', '„Du bist faul.“'], 0),
        TF('Laut Text kritisieren manche, dass die Methode Machtunterschiede nicht auflöst.', true),
        q('contextual_vocabulary', 'Was ist eine „erfüllbare Bitte“?', ['eine Bitte, die man realistischerweise erfüllen kann', 'ein Befehl', 'ein Wunsch, den niemand erfüllen kann'], 0),
      ]),
    x: [
      K('word_categorization', [['Beobachtung', ['Du hast mich zweimal unterbrochen.', 'Die Küche ist seit Montag nicht geputzt.']], ['Bewertung', ['Du bist respektlos.', 'Du bist so schlampig.']]]),
      O('sentence_ordering', 'Ordnen Sie eine Aussage nach den vier Schritten.', 'Du hast die Rechnung gestern nicht weitergeleitet. || Ich bin deshalb gestresst. || Mir ist wichtig, dass wir Fristen einhalten. || Könntest du mir Rechnungen künftig gleich am selben Tag schicken?', { unit: 'sentence' }),
    ],
  },
  5: {
    i: "Ich bin froh darüber, dass … : adjectives with prepositions + clause. // Edat alan sıfat + yan cümle. // Pridjevi s prijedlozima + rečenica.",
    g: ['de-g-adjectives-with-prepositions', "With a dass-clause or infinitive, use da(r) + preposition: froh darüber, dass …; stolz darauf, … zu …; davon überzeugt, dass … // dass-cümlesi veya mastarla da(r) + edat kullanın. // Uz dass-rečenicu ili infinitiv koristite da(r) + prijedlog.",
      [['Ich bin froh darüber, dass wir endlich offen miteinander reden.', "I'm glad that we're finally talking openly with each other. // Sonunda birbirimizle açıkça konuştuğumuza seviniyorum. // Drago mi je što napokon otvoreno razgovaramo."]]],
    v: [
      w('froh', 'adjective', "glad // memnun, sevinçli // radostan|sretan"),
      w('bereit', 'adjective', "ready, willing // hazır, istekli // spreman"),
      w('gespannt', 'adjective', "eager to see, curious // merakla bekleyen // napet|radoznao (šta će biti)"),
    ],
    r: 'stolz neugierig ueberzeugt',
    s: [
      s('Wir sind sehr gespannt darauf, wie die Mediation verläuft.', "We're very curious to see how the mediation goes. // Arabuluculuğun nasıl geçeceğini merakla bekliyoruz. // Vrlo smo radoznali kako će proteći medijacija.", 'gespannt darauf'),
    ],
    x: [
      Z('fill_blank', 'Ich bin ___ überzeugt, dass wir eine Lösung finden.', [['davon', ['davon', 'darauf', 'darüber']]]),
      Z('fill_blank', 'Sie ist stolz ___, die Prüfung bestanden zu haben.', [['darauf', ['darauf', 'davon', 'damit']]]),
      Z('fill_blank', 'Bist du ___ bereit, dich zu entschuldigen?', [['dazu', ['dazu', 'dafür', 'daran']]]),
      I('sentence_transformation', 'Verbinden Sie: Ich bin froh. Der Streit ist vorbei. (froh darüber, dass)', ['Ich bin froh darüber, dass der Streit vorbei ist.', 'Ich bin froh, dass der Streit vorbei ist.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er ist nicht damit einverstanden, dass wir früher gehen.', 'Er ist nicht mit einverstanden, dass wir früher gehen.', 'Er ist nicht damit einverstanden, dass wir gehen früher.'], 0),
    ],
  },
  6: {
    i: "In mediation: listening to a session between neighbours (fictional case). // Arabuluculukta: komşular arasında bir oturum (kurgusal vaka). // U medijaciji: slušanje sesije između komšija (izmišljen slučaj).",
    v: [
      n('Mediation', 'f', 'die Mediationen', "mediation // arabuluculuk // medijacija"),
      n('Mediatorin', 'f', 'die Mediatorinnen', "(female) mediator // (kadın) arabulucu // medijatorica"),
      w('allparteilich', 'adjective', "impartial (supporting all sides equally) // tüm taraflara eşit mesafede // nepristrasan prema svim stranama"),
      w('vertraulich', 'adjective', "confidential // gizli // povjerljiv"),
    ],
    r: 'vereinbarung konflikt kompromiss loesung',
    d: dl("In der Mediation // Arabuluculukta // U medijaciji", "Two neighbours, Mr Hofer and Ms Delić, have been arguing about noise for months. Their housing cooperative has suggested a mediation. Fictional case. // İki komşu, Bay Hofer ve Bayan Delić, aylardır gürültü yüzünden tartışıyor. Konut kooperatifleri arabuluculuk önerdi. Kurgusal vaka. // Dvoje komšija, gospodin Hofer i gospođa Delić, mjesecima se svađaju zbog buke. Njihova stambena zadruga predložila je medijaciju. Izmišljen slučaj.", [
      ['Mediatorin', 'Schön, dass Sie beide gekommen sind. Ich bin allparteilich – ich entscheide nichts, sondern helfe Ihnen, selbst eine Lösung zu finden. Alles, was hier gesagt wird, bleibt vertraulich. Herr Hofer, möchten Sie beginnen?', "Good that you've both come. I'm impartial – I don't decide anything, but help you find a solution yourselves. Everything said here stays confidential. Mr Hofer, would you like to begin? // İkinizin de gelmesi güzel. Ben tüm taraflara eşit mesafedeyim – hiçbir şeye karar vermem, çözümü kendinizin bulmasına yardım ederim. Burada söylenen her şey gizli kalır. Bay Hofer, başlamak ister misiniz? // Lijepo je što ste oboje došli. Ja sam nepristrasna – ništa ne odlučujem, nego vam pomažem da sami nađete rješenje. Sve što se ovdje kaže ostaje povjerljivo. Gospodine Hofer, želite li početi?"],
      ['Herr Hofer', 'Ich arbeite im Schichtdienst und muss tagsüber schlafen. Seit Frau Delić eingezogen ist, höre ich jeden Vormittag Musik und Kinderlärm. Ich bin einfach erschöpft.', "I work shifts and have to sleep during the day. Since Ms Delić moved in, I hear music and children's noise every morning. I'm simply exhausted. // Vardiyalı çalışıyorum ve gündüz uyumam gerekiyor. Bayan Delić taşındığından beri her sabah müzik ve çocuk gürültüsü duyuyorum. Gerçekten bitkinim. // Radim u smjenama i moram spavati danju. Otkad se gospođa Delić uselila, svako prijepodne čujem muziku i dječiju buku. Jednostavno sam iscrpljen."],
      ['Mediatorin', 'Sie brauchen also tagsüber Ruhe, um sich von der Nachtschicht zu erholen. Frau Delić, wie sehen Sie die Situation?', "So you need peace during the day to recover from the night shift. Ms Delić, how do you see the situation? // Yani gece vardiyasından sonra dinlenmek için gündüz sessizliğe ihtiyacınız var. Bayan Delić, siz durumu nasıl görüyorsunuz? // Dakle, danju vam treba mir da se oporavite od noćne smjene. Gospođo Delić, kako vi vidite situaciju?"],
      ['Frau Delić', 'Ehrlich gesagt wusste ich gar nicht, dass er nachts arbeitet. Er hat nur Zettel an die Tür geklebt, das fand ich ziemlich unfreundlich. Meine Kinder sind drei und fünf – ganz leise geht das nicht.', "To be honest, I didn't even know he works nights. He only stuck notes on the door; I found that pretty unfriendly. My children are three and five – it can't be completely quiet. // Açıkçası gece çalıştığını bilmiyordum bile. Sadece kapıya not yapıştırdı, bunu oldukça kaba buldum. Çocuklarım üç ve beş yaşında – tamamen sessiz olması mümkün değil. // Iskreno, nisam ni znala da radi noću. Samo je lijepio cedulje na vrata, što mi je bilo prilično neljubazno. Moja djeca imaju tri i pet godina – potpuno tiho ne može."],
      ['Mediatorin', 'Ihnen ist also ein freundlicher Umgang wichtig, und Sie möchten, dass Ihre Kinder sich zu Hause frei bewegen können. Gibt es Zeiten, die für Sie beide passen könnten?', "So friendly interaction is important to you, and you want your children to be able to move freely at home. Are there times that could suit you both? // Yani sizin için nazik bir iletişim önemli ve çocuklarınızın evde rahat hareket edebilmesini istiyorsunuz. İkinize de uyabilecek saatler var mı? // Dakle, vama je važan ljubazan odnos i želite da se vaša djeca kod kuće slobodno kreću. Postoje li termini koji bi vam oboma mogli odgovarati?"],
      ['Herr Hofer', 'Wenn es von acht bis eins ruhig wäre, wäre mir schon sehr geholfen. Und … es tut mir leid wegen der Zettel. Ich war einfach am Ende.', "If it were quiet from eight to one, that would already help me a lot. And … I'm sorry about the notes. I was simply at the end of my tether. // Sekizden bire kadar sessiz olsa bana çok yardımı olurdu. Ve … notlar için özür dilerim. Gerçekten tükenmiştim. // Kad bi od osam do jedan bilo tiho, već bi mi mnogo pomoglo. I … žao mi je zbog cedulja. Jednostavno sam bio na izmaku snaga."],
      ['Frau Delić', 'Vormittags sind die Kinder ohnehin meist im Kindergarten. Am Wochenende wird es schwieriger, aber da könnten wir vielleicht auf den Spielplatz ausweichen.', "In the mornings the children are mostly at kindergarten anyway. At the weekend it'll be harder, but we could perhaps go to the playground instead. // Sabahları çocuklar zaten çoğunlukla anaokulunda. Hafta sonu daha zor olur ama belki oyun parkına gidebiliriz. // Prijepodne su djeca ionako uglavnom u vrtiću. Vikendom će biti teže, ali bismo mogli možda otići na igralište."],
      ['Mediatorin', 'Das klingt nach einem guten Anfang. Ich schlage vor, wir halten das in einer schriftlichen Vereinbarung fest.', "That sounds like a good start. I suggest we record this in a written agreement. // Bu iyi bir başlangıç gibi görünüyor. Bunu yazılı bir anlaşmaya geçirmemizi öneriyorum. // To zvuči kao dobar početak. Predlažem da to zabilježimo u pismenom sporazumu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Rolle hat die Mediatorin?', ['Sie ist allparteilich und hilft den beiden, selbst eine Lösung zu finden.', 'Sie entscheidet, wer recht hat.', 'Sie vertritt Herrn Hofer.'], 0),
      C('dialogue_comprehension', 'Was wusste Frau Delić vorher nicht?', ['dass Herr Hofer nachts arbeitet', 'dass sie Kinder hat', 'dass es eine Hausordnung gibt'], 0),
      C('speaker_intention', 'Warum wiederholt die Mediatorin die Aussagen mit eigenen Worten?', ['um zu zeigen, dass sie zugehört hat, und die Bedürfnisse sichtbar zu machen', 'weil sie schlecht hört', 'um die beiden zu kritisieren'], 0),
      M('listen_match', [['Herr Hofer braucht …', '… tagsüber Ruhe zum Schlafen.'], ['Frau Delić wünscht sich …', '… einen freundlichen Umgang.'], ['Die Lösung:', 'ruhige Zeit von acht bis eins, am Wochenende Spielplatz']]),
      Z('listen_complete', 'Alles, was hier gesagt wird, bleibt ___.', [['vertraulich', ['vertraulich', 'verantwortlich', 'vertraut']]]),
    ],
  },
  7: {
    i: "I-messages instead of you-messages. // 'Sen' mesajları yerine 'ben' mesajları. // Ja-poruke umjesto ti-poruka.",
    v: [
      n('Ich-Botschaft', 'f', 'die Ich-Botschaften', "I-message // ben mesajı // ja-poruka"),
      n('Du-Botschaft', 'f', 'die Du-Botschaften', "you-message // sen mesajı // ti-poruka"),
      w('verallgemeinernd', 'adjective', "generalizing // genelleyici // uopštavajući"),
      vb('beschuldigen', 'beschuldigt|beschuldigte|hat beschuldigt', "to blame, to accuse // suçlamak // okriviti"),
      w('verletzend', 'adjective', "hurtful // incitici // uvredljiv|povređujući"),
    ],
    r: 'vorwurf gefuehl beduerfnis',
    s: [
      s('Statt „Du hörst mir nie zu!“ kann man sagen: „Ich fühle mich nicht gehört, wenn du beim Reden aufs Handy schaust.“', "Instead of 'You never listen to me!' you can say: 'I don't feel heard when you look at your phone while I'm talking.' // 'Beni hiç dinlemiyorsun!' yerine şöyle denebilir: 'Konuşurken telefonuna baktığında dinlenmediğimi hissediyorum.' // Umjesto 'Nikad me ne slušaš!' može se reći: 'Ne osjećam se saslušano kad dok pričam gledaš u mobitel.'", 'Ich fühle mich'),
      s('Wörter wie „immer“ und „nie“ wirken oft verallgemeinernd und verletzend.', "Words like 'always' and 'never' often sound generalizing and hurtful. // 'Her zaman' ve 'asla' gibi sözcükler çoğu zaman genelleyici ve incitici gelir. // Riječi poput 'uvijek' i 'nikad' često djeluju uopštavajuće i povređujuće.", 'verallgemeinernd'),
    ],
    x: [
      K('word_categorization', [['Ich-Botschaft', ['Ich bin enttäuscht, weil …', 'Mir ist wichtig, dass …', 'Ich wünsche mir …']], ['Du-Botschaft', ['Du bist so egoistisch!', 'Du machst nie etwas!', 'Immer musst du …']]]),
      I('sentence_transformation', 'Formulieren Sie als Ich-Botschaft: Du kommst immer zu spät!', ['Ich ärgere mich, wenn du zu spät kommst.', 'Ich bin verärgert, wenn du zu spät kommst.', 'Ich bin enttäuscht, wenn du zu spät kommst.', 'Ich fühle mich nicht respektiert, wenn du zu spät kommst.']),
      C('appropriate_response', 'Ihr Mitbewohner lässt oft Geschirr stehen. Welche Aussage ist eine Ich-Botschaft?', ['Ich ärgere mich, wenn abends noch Geschirr in der Spüle steht.', 'Du bist total unordentlich!', 'Nie räumst du auf!'], 0),
      M('definition_matching', [['die Ich-Botschaft', 'beschreibt eigene Gefühle und Wünsche'], ['die Du-Botschaft', 'macht dem anderen einen Vorwurf'], ['verallgemeinernd', 'mit „immer“ oder „nie“'], ['beschuldigen', 'jemandem die Schuld geben']]),
    ],
  },
  8: {
    i: "Role play: mediating between two colleagues. // Canlandırma: iki iş arkadaşı arasında arabuluculuk. // Igra uloga: posredovanje između dvoje kolega.",
    g: ['de-g-adjectives-with-prepositions', "When mediating, name feelings and needs with adjective + preposition: Sie sind enttäuscht von …, Sie sind verantwortlich für …, Sind Sie damit einverstanden, dass …? // Arabuluculukta duyguları ve ihtiyaçları sıfat + edatla adlandırın. // Pri posredovanju imenujte osjećaje i potrebe pridjevom + prijedlogom.",
      [['Wären Sie beide damit einverstanden, dass wir die Aufgaben neu verteilen?', "Would you both agree to us redistributing the tasks? // Görevleri yeniden dağıtmamıza ikiniz de razı olur musunuz? // Biste li se oboje složili da ponovo raspodijelimo zadatke?"]]],
    v: [
      vb('schlichten', 'schlichtet|schlichtete|hat geschlichtet', "to settle (a dispute), to mediate // arabuluculuk etmek, yatıştırmak // izmiriti|riješiti (spor)"),
      w('unparteiisch', 'adjective', "impartial // tarafsız // nepristrasan"),
    ],
    r: 'mediation allparteilich ich-botschaft einverstanden verantwortlich enttaeuscht',
    x: [
      R('roleplay', "You are team leader. Two colleagues argue: Mira says Tom never answers her emails; Tom says Mira sends too many emails with unclear requests. Mediate: stay impartial, summarise both sides, ask about needs, propose a rule. // Ekip liderisiniz. İki iş arkadaşı tartışıyor. Tarafsız kalın, iki tarafı özetleyin, ihtiyaçları sorun, bir kural önerin. // Vi ste vođa tima. Dvoje kolega se svađaju. Ostanite nepristrasni, sažmite obje strane, pitajte za potrebe, predložite pravilo.", [
        ['Mira', 'Tom antwortet einfach nie auf meine Mails! Ich bin total abhängig von seinen Zahlen.', "Tom simply never answers my emails! I'm totally dependent on his figures. // Tom e-postalarıma asla cevap vermiyor! Onun rakamlarına tamamen bağımlıyım. // Tom jednostavno nikad ne odgovara na moje mailove! Potpuno sam zavisna od njegovih brojki."],
        ['Tom', 'Weil ich jeden Tag zwanzig Mails von ihr bekomme, und meistens verstehe ich nicht, was sie eigentlich will.', "Because I get twenty emails from her every day, and mostly I don't understand what she actually wants. // Çünkü her gün ondan yirmi e-posta alıyorum ve çoğunlukla aslında ne istediğini anlamıyorum. // Zato što svaki dan dobijem dvadeset mailova od nje, a uglavnom ne razumijem šta zapravo hoće."],
        { learner: true, speaker: 'Sie', t: 'Ich höre, dass Sie, Mira, auf Toms Zahlen angewiesen sind und sich schnelle Antworten wünschen. Und Sie, Tom, sind von der Menge der Mails überfordert.' },
        ['Mira', 'Ja, genau.', "Yes, exactly. // Evet, aynen. // Da, tačno."],
        { learner: true, speaker: 'Sie', t: 'Wären Sie beide damit einverstanden, dass Mira Anfragen einmal täglich bündelt und Tom innerhalb von 24 Stunden antwortet?' },
        ['Tom', 'Damit kann ich leben.', "I can live with that. // Buna razıyım. // S tim mogu živjeti."],
      ]),
      P('spoken_dialogue', { q: 'Fassen Sie als Schlichter oder Schlichterin in drei bis vier Sätzen zusammen, was Mira und Tom brauchen und worauf sie sich geeinigt haben.', model: 'Mira ist für ihre Berichte von Toms Zahlen abhängig und braucht schnelle Antworten. Tom ist mit der Menge an Mails unzufrieden und braucht klare Anfragen. Beide sind damit einverstanden, dass Mira ihre Fragen einmal am Tag sammelt und Tom innerhalb von 24 Stunden antwortet. In zwei Wochen sprechen wir noch einmal darüber, ob das funktioniert.' }, { hint: 'X ist abhängig von … / Y ist unzufrieden mit … / Beide sind damit einverstanden, dass … // X … bağımlı / Y … memnun değil / İkisi de … razı // X zavisi od … / Y nije zadovoljan … / Oboje se slažu da …' }),
    ],
  },
  9: {
    i: "A clarifying message after a conflict. // Bir çatışmadan sonra açıklayıcı bir mesaj. // Pojašnjavajuća poruka nakon sukoba.",
    g: ['de-g-adjectives-with-prepositions', "In a clarifying message, adjectives with prepositions help to express feelings precisely: Ich bin traurig darüber, dass … ; Ich bin dir dankbar für … ; Ich bin bereit dazu, … // Açıklayıcı bir mesajda edat alan sıfatlar duyguları kesin ifade eder. // U pojašnjavajućoj poruci pridjevi s prijedlozima precizno izražavaju osjećaje.",
      [['Ich bin dir dankbar dafür, dass du mir gestern zugehört hast.', "I'm grateful to you for listening to me yesterday. // Dün beni dinlediğin için sana minnettarım. // Zahvalan sam ti što si me jučer saslušao."]]],
    v: [w('klärend', 'adjective', "clarifying // açıklayıcı // pojašnjavajući"), vb('nachwirken', 'wirkt nach|wirkte nach|hat nachgewirkt', "to linger, to have an after-effect // etkisi sürmek // djelovati i poslije|odzvanjati")],
    r: 'ich-botschaft vorwurf missverstaendnis entschuldigung sich-aussprechen froh bereit dankbar',
    x: [
      W('informal_email', "After a heated argument with a friend (e.g. about a forgotten birthday or a cancelled trip), write a clarifying message (130–170 words): refer to the situation, use I-messages to describe your feelings and needs, acknowledge your own share, make a concrete suggestion. Use at least four adjectives with prepositions (froh über, traurig über, enttäuscht von, dankbar für, bereit zu …). // Bir arkadaşınızla şiddetli bir tartışmadan sonra açıklayıcı bir mesaj yazın (130–170 sözcük). // Nakon žestoke svađe s prijateljem napišite pojašnjavajuću poruku (130–170 riječi).", 130, 170, ['task', 'grammar', 'vocabulary', 'coherence'],
        'Liebe Nermina,\n\nunser Streit am Samstag wirkt bei mir immer noch nach, und ich möchte die Sache gern klären.\n\nIch war wirklich enttäuscht davon, dass du unseren Ausflug am Freitagabend so kurzfristig abgesagt hast. Ich hatte mich sehr darauf gefreut und schon alles organisiert. Mir ist Verlässlichkeit unter Freundinnen einfach wichtig.\n\nGleichzeitig bin ich nicht stolz darauf, wie ich reagiert habe. Ich bin laut geworden und habe gesagt, dass du „immer“ absagst – das war unfair, und es tut mir leid. Ich wusste ja nicht, dass es dir an dem Tag so schlecht ging.\n\nIch bin froh darüber, dass wir schon so lange befreundet sind, und dankbar für viele schöne Momente. Deshalb bin ich bereit dazu, neu anzufangen: Wollen wir den Ausflug am übernächsten Wochenende nachholen? Und wenn etwas dazwischenkommt, sagen wir uns einfach früher Bescheid.\n\nIch freue mich auf deine Antwort.\nDeine Amra',
        ["refer to the situation // duruma değinin // osvrnite se na situaciju", "I-messages // ben mesajları // ja-poruke", "own share acknowledged // kendi payınızı kabul edin // priznajte svoj dio", "concrete suggestion // somut öneri // konkretan prijedlog", "four adjectives with prepositions // edat alan dört sıfat // četiri pridjeva s prijedlogom"]),
    ],
  },
  10: {
    i: "Review: resolving conflicts; adjectives and verbs with prepositions. // Tekrar: çatışma çözümü; edat alan sıfatlar ve fiiller. // Ponavljanje: rješavanje sukoba; pridjevi i glagoli s prijedlozima.",
    g: ['de-g-verbs-with-prepositions', "Verbs also have fixed prepositions: sich ärgern über + Akk., sich beschweren über + Akk., sich entschuldigen bei (person) / für (thing), sich einigen auf + Akk. Questions: Worüber …? Bei wem …? // Fiillerin de sabit edatları vardır. // I glagoli imaju stalne prijedloge.",
      [['Ich möchte mich bei dir für meine Worte entschuldigen.', "I'd like to apologize to you for my words. // Sözlerim için senden özür dilemek istiyorum. // Želim ti se izviniti za svoje riječi."]]],
    r: 'streit vorwurf eskalieren kraenken nachtragend sich-versoehnen spannung sachebene beziehungsebene uebergangen sich-aussprechen stolz sauer-wuetend abhaengig neugierig beobachtung bewerten wertschaetzend froh bereit gespannt mediation mediatorin allparteilich vertraulich ich-botschaft du-botschaft verallgemeinernd verletzend schlichten unparteiisch',
    x: [
      Z('multiple_blanks', 'Ich ärgere mich ___ den Lärm, aber ich bin bereit ___ einem Kompromiss.', [['über', ['über', 'auf', 'mit']], ['zu', ['zu', 'für', 'an']]]),
      Z('multiple_blanks', 'Ich möchte mich ___ dir ___ meine Worte entschuldigen.', [['bei', ['bei', 'mit', 'an']], ['für', ['für', 'über', 'von']]]),
      M('word_matching', [['stolz', 'auf + Akk.'], ['zufrieden', 'mit + Dat.'], ['sich beschweren', 'über + Akk.'], ['sich einigen', 'auf + Akk.']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Worüber hast du dich so geärgert?', 'Über was für hast du dich so geärgert?', 'Wovon hast du dich so geärgert?'], 0),
      I('sentence_transformation', 'Formulieren Sie als Ich-Botschaft: Du unterbrichst mich ständig!', ['Ich fühle mich nicht ernst genommen, wenn du mich unterbrichst.', 'Ich ärgere mich, wenn du mich unterbrichst.', 'Ich fühle mich nicht gehört, wenn du mich unterbrichst.', 'Ich bin frustriert, wenn du mich unterbrichst.']),
      C('scenario_decision', 'Zwei Kolleginnen streiten seit Wochen. Was ist ein sinnvoller erster Schritt?', ['ein ruhiges Gespräch anbieten, in dem beide ihre Sicht schildern können', 'sofort der Chefin melden, wer schuld ist', 'den Konflikt ignorieren'], 0),
    ],
  },
};
