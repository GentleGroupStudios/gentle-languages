const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Quotation, reference, bibliography: the vocabulary of citing. // Alıntı, kaynak, kaynakça: alıntılamanın sözcükleri. // Citat, referenca, popis literature: vokabular citiranja.",
    v: [
      n('Literaturverzeichnis', 'n', 'die Literaturverzeichnisse', "bibliography, list of references // kaynakça // popis literature|bibliografija"),
      n('Fußnote', 'f', 'die Fußnoten', "footnote // dipnot // fusnota"),
      n('Paraphrase', 'f', 'die Paraphrasen', "paraphrase // başka sözcüklerle anlatım // parafraza"),
      n('Sekundärliteratur', 'f', '(kein Plural)', "secondary literature // ikincil kaynaklar // sekundarna literatura"),
      n('Primärquelle', 'f', 'die Primärquellen', "primary source // birincil kaynak // primarni izvor"),
      n('Seitenangabe', 'f', 'die Seitenangaben', "page reference // sayfa numarası belirtme // navod stranice"),
      n('Zitierweise', 'f', 'die Zitierweisen', "citation style // alıntılama biçimi // način citiranja"),
      w('sinngemäß', 'adjective', "in substance, paraphrased // anlamca, özüne uygun // po smislu|parafrazirano"),
      n('Herausgeberin', 'f', 'die Herausgeberinnen', "editor (of a volume) // editör (derleme) // urednica (zbornika)", { n: "masc.: der Herausgeber (Hrsg.) // eril: der Herausgeber (Hrsg.) // muški rod: der Herausgeber (Hrsg.)" }),
      n('Sammelband', 'm', 'die Sammelbände', "edited volume, anthology // derleme kitap // zbornik"),
    ],
    r: 'zitat beleg quelle',
    s: [
      s('Auch sinngemäße Übernahmen müssen mit einer Seitenangabe belegt werden.', "Paraphrased borrowings must also be referenced with a page number. // Anlamca yapılan aktarımlar da sayfa numarasıyla belgelenmelidir. // I preuzimanja po smislu moraju se potkrijepiti navodom stranice.", 'sinngemäße'),
      s('Der Aufsatz erschien in einem Sammelband, den zwei Historikerinnen herausgegeben haben.', "The essay appeared in an edited volume published by two historians. // Makale iki tarihçinin yayımladığı bir derlemede çıktı. // Članak je objavljen u zborniku koji su uredile dvije historičarke.", 'Sammelband'),
    ],
    x: [
      K('word_categorization', [['direktes Zitat', ['Anführungszeichen', 'wörtliche Übernahme', 'Auslassung mit […]']], ['indirektes Zitat', ['Paraphrase', 'sinngemäße Wiedergabe', 'Konjunktiv I']]]),
      M('definition_matching', [['die Primärquelle', 'Originaldokument, z. B. ein Brief oder ein Gesetz'], ['die Sekundärliteratur', 'wissenschaftliche Texte über ein Thema'], ['der Sammelband', 'Buch mit Aufsätzen mehrerer Autorinnen und Autoren'], ['die Fußnote', 'Anmerkung am Ende der Seite']]),
      C('vocabulary_in_context', 'In den Geisteswissenschaften stehen Quellenangaben oft in einer ___ am Seitenende.', ['Fußnote', 'Fußleiste', 'Randnotiz'], 0),
      I('write_word', "Write the German word: bibliography // Almanca sözcüğü yazın: kaynakça // Napišite njemačku riječ: popis literature", ['Literaturverzeichnis', 'das Literaturverzeichnis']),
    ],
  },
  2: {
    i: "Konjunktiv I in all tenses: die Studie habe gezeigt / werde zeigen. // Tüm zamanlarda Konjunktiv I: die Studie habe gezeigt / werde zeigen. // Konjunktiv I u svim vremenima: die Studie habe gezeigt / werde zeigen.",
    g: ['de-g-indirect-speech-advanced', "Simultaneous: zeige; earlier: habe gezeigt / sei gewesen; later: werde zeigen. Where Konjunktiv I = indicative, use Konjunktiv II (hätten, wären, würden). // Eşzamanlı: zeige; önce: habe gezeigt; sonra: werde zeigen. Biçim bildirme kipiyle aynıysa Konjunktiv II. // Istovremeno: zeige; ranije: habe gezeigt; kasnije: werde zeigen. Ako je oblik isti kao indikativ, Konjunktiv II.",
      [['Die Autoren behaupten, ihre Studie habe einen klaren Zusammenhang gezeigt.', "The authors claim their study showed a clear connection. // Yazarlar çalışmalarının açık bir bağlantı gösterdiğini iddia ediyor. // Autori tvrde da je njihova studija pokazala jasnu vezu."], ['Sie kündigte an, die Ergebnisse würden im Herbst veröffentlicht.', "She announced that the results would be published in the autumn. // Sonuçların sonbaharda yayımlanacağını duyurdu. // Najavila je da će rezultati biti objavljeni na jesen."]]],
    v: [vb('behaupten', 'behauptet|behauptete|hat behauptet', "to claim, assert // iddia etmek // tvrditi", { id: 'behaupten-c1' })],
    s: [s('Der Verfasser räumt ein, die Datenlage sei dünn.', "The author concedes that the data are thin. // Yazar veri durumunun zayıf olduğunu kabul ediyor. // Autor priznaje da su podaci oskudni.", 'sei')],
    x: [
      C('tense_selection', 'Original: „Die Methode hat sich bewährt.“ → Die Autorin meint, die Methode ___ sich bewährt.', ['habe', 'hat', 'hätte gehabt'], 0),
      C('tense_selection', 'Original: „Wir werden die Studie fortsetzen.“ → Die Forschenden kündigten an, sie ___ die Studie fortsetzen.', ['würden', 'werden', 'wurden'], 0),
      Z('verb_conjugation', 'Der Bericht stellt fest, die Kosten ___ seit 2020 stark gestiegen. Die Regierung ___ zu spät reagiert.', [['seien', ['seien', 'sind', 'wären gewesen']], ['habe', ['habe', 'hat', 'hätte']]]),
      I('sentence_transformation', 'Indirekte Rede: Sie schrieb: „Ich war von den Ergebnissen überrascht.“', ['Sie schrieb, sie sei von den Ergebnissen überrascht gewesen.']),
      I('grammar_correction', 'Korrigieren Sie: Die Forscher sagen, sie haben neue Daten.', ['Die Forscher sagen, sie hätten neue Daten.']),
    ],
  },
  3: {
    i: "Reading: a 'state of research' section that reports several (fictional) studies. // Okuma: birkaç (kurgusal) çalışmayı aktaran bir 'araştırma durumu' bölümü. // Čitanje: dio 'stanje istraživanja' koji prenosi nekoliko (izmišljenih) studija.",
    g: ['de-g-indirect-speech-advanced', "A state of research reports many voices. Konjunktiv I keeps the author's own view apart from that of others. // Araştırma durumu birçok sesi aktarır; Konjunktiv I yazarın görüşünü başkalarınınkinden ayırır. // Stanje istraživanja prenosi mnoge glasove; Konjunktiv I odvaja autorov stav od tuđih.",
      [['Meier (2019) zufolge sei der Effekt gering; Nowak (2021) widerspricht dem.', "According to Meier (2019) the effect is small; Nowak (2021) contradicts this. // Meier'e (2019) göre etki küçüktür; Nowak (2021) buna karşı çıkıyor. // Prema Meieru (2019) učinak je malen; Nowak (2021) tome proturječi."]]],
    v: [n('Befund', 'm', 'die Befunde', "finding (of research) // bulgu // nalaz", { id: 'befund-forschung' }), vb('widersprechen', 'widerspricht|widersprach|hat widersprochen', "to contradict (+ dat.) // karşı çıkmak, çelişmek // proturječiti|osporiti", { id: 'widersprechen-c1' }), w('uneinheitlich', 'adjective', "inconsistent, mixed // tutarsız, farklı farklı // neujednačen")],
    r: 'forschungsstand zitierweise',
    rd: rd('Forschungsstand: Macht Homeoffice produktiver? (fiktive Studien)', 'academic', `
Hinweis: Alle in diesem Abschnitt genannten Studien und Autorennamen sind erfunden und dienen nur als Übungsbeispiel.

Die Frage, ob Arbeit von zu Hause die Produktivität steigert, wird in der Forschung kontrovers diskutiert. Die Befundlage ist uneinheitlich.

Lorenz und Pätzold (2020) gelangen auf Grundlage einer Befragung von rund 1.200 Beschäftigten zu dem Ergebnis, die Produktivität sei im Homeoffice gestiegen. Die Befragten gaben an, sie würden seltener unterbrochen und könnten sich besser konzentrieren. Allerdings räumen die Autoren selbst ein, ihre Daten beruhten ausschließlich auf Selbsteinschätzungen.

Genau hier setzt die Kritik von Ahmeti (2022) an. Selbstauskünfte, so Ahmeti, seien für die Messung von Produktivität wenig geeignet, da Menschen ihre eigene Leistung systematisch überschätzten. In ihrer Untersuchung, die auf objektiven Leistungsdaten eines Callcenters basiert, habe sich kein signifikanter Unterschied zwischen Büro- und Heimarbeit gezeigt.

Wiegand (2023) wiederum gibt zu bedenken, dass beide Studien einen wichtigen Faktor vernachlässigten: die Art der Tätigkeit. Für konzentrierte Einzelarbeit möge das Homeoffice Vorteile bieten; kreative Teamprozesse litten jedoch unter fehlenden spontanen Begegnungen.

Insgesamt lässt sich festhalten, dass pauschale Aussagen kaum möglich sind. Offen bleibt vor allem, wie sich Homeoffice langfristig auf Zusammenarbeit und Innovation auswirkt.`,
      [['gelangen zu', "to arrive at (a result) // (bir sonuca) varmak // doći do"], ['die Selbsteinschätzung', "self-assessment // öz değerlendirme // samoprocjena"], ['die Selbstauskunft', "self-report // kişinin kendi beyanı // samoiskaz"], ['zu bedenken geben', "to point out (as a concern) // dikkate sunmak // skrenuti pažnju na"], ['pauschal', "sweeping, general // genelleyici // paušalan|uopšten"]],
      [
        q('main_idea', 'Was ist die Kernaussage des Abschnitts?', ['Die Studien kommen zu unterschiedlichen Ergebnissen; pauschale Aussagen sind kaum möglich.', 'Homeoffice steigert eindeutig die Produktivität.', 'Homeoffice schadet immer der Teamarbeit.'], 0),
        q('specific_information', 'Was kritisiert Ahmeti an der Studie von Lorenz und Pätzold?', ['Sie beruht nur auf Selbsteinschätzungen.', 'Die Stichprobe war zu klein.', 'Sie wurde nicht veröffentlicht.'], 0),
        q('mc_comprehension', 'Welchen Faktor bringt Wiegand ins Spiel?', ['die Art der Tätigkeit', 'das Alter der Beschäftigten', 'die Größe der Wohnung'], 0),
        TF('Ahmeti hat einen signifikanten Unterschied zwischen Büro- und Heimarbeit gefunden.', false),
        q('contextual_vocabulary', 'Warum steht „seien“ in „Selbstauskünfte … seien wenig geeignet“?', ['Es gibt die Meinung von Ahmeti wieder, nicht die der Verfasserin.', 'Es drückt einen Wunsch aus.', 'Es ist ein Fehler.'], 0),
      ]),
    x: [
      M('word_matching', [['Lorenz/Pätzold', 'Produktivität sei gestiegen'], ['Ahmeti', 'kein signifikanter Unterschied'], ['Wiegand', 'es komme auf die Art der Tätigkeit an']]),
    ],
  },
  4: {
    i: "Writing: paraphrasing correctly – rewording, reporting, referencing. // Yazma: doğru biçimde başka sözcüklerle anlatmak. // Pisanje: ispravno parafraziranje.",
    v: [vb('umformulieren', 'formuliert um|formulierte um|hat umformuliert', "to rephrase // yeniden ifade etmek // preformulisati"), w('in eigenen Worten', 'phrase', "in one's own words // kendi sözcükleriyle // svojim riječima")],
    r: 'paraphrase sinngemaess seitenangabe',
    x: [
      C('scenario_decision', 'Original (fiktiv): „Die Digitalisierung verändert nicht nur die Arbeitsmittel, sondern auch das Selbstverständnis vieler Berufe.“ Welche Paraphrase ist gelungen?', ['Nach Krämer (2021, S. 14) wandle die Digitalisierung neben den Werkzeugen auch das berufliche Selbstbild.', 'Die Digitalisierung verändert nicht nur die Arbeitsmittel, sondern auch das Selbstverständnis vieler Berufe.', 'Die Digitalisierung ist schlecht für viele Berufe.'], 0),
      W('summarization', "Paraphrase the (fictional) source in 2–3 German sentences: change the structure and vocabulary, use Konjunktiv I or 'zufolge', and add an author–year–page reference. // (Kurgusal) kaynağı 2–3 Almanca cümleyle başka sözcüklerle anlatın: yapıyı ve sözcükleri değiştirin, Konjunktiv I ya da 'zufolge' kullanın, yazar–yıl–sayfa belirtin. // Parafrazirajte (izmišljeni) izvor u 2–3 njemačke rečenice: promijenite strukturu i riječi, koristite Konjunktiv I ili 'zufolge' i navedite autora, godinu i stranicu.", 30, 70, ['task', 'vocabulary', 'grammar'],
        'Hoffmann (2022, S. 37) zufolge sei es für den Lernerfolg weniger entscheidend, wie lange Kinder lernten, als vielmehr, wie häufig sie das Gelernte wiederholten. Kurze, regelmäßige Lerneinheiten seien daher langen, seltenen Sitzungen vorzuziehen.',
        ["new sentence structure // yeni cümle yapısı // nova struktura rečenice", "reporting form (Konjunktiv I / zufolge) // aktarım biçimi // oblik prenošenja", "reference with page // sayfalı kaynak // referenca sa stranicom"],
        { source: 'Fiktive Quelle – Hoffmann (2022), S. 37: „Nicht die Dauer des Lernens entscheidet über den Erfolg, sondern die Häufigkeit der Wiederholung. Wer täglich zwanzig Minuten übt, lernt nachhaltiger als jemand, der einmal pro Woche drei Stunden investiert.“' }),
      I('sentence_transformation', 'Mit „zufolge“: Laut Hoffmann ist Wiederholung entscheidend.', ['Hoffmann zufolge ist Wiederholung entscheidend.', 'Hoffmann zufolge sei Wiederholung entscheidend.']),
    ],
  },
  5: {
    i: "Reported questions and requests: Er fragte, ob …; sie forderte, man solle … // Aktarılan sorular ve ricalar: Er fragte, ob …; sie forderte, man solle … // Prenesena pitanja i zahtjevi: Er fragte, ob …; sie forderte, man solle …",
    g: ['de-g-indirect-speech-advanced', "Yes/no question → ob + Konjunktiv I; W-question keeps the question word; command → solle; polite request → möge. // Evet/hayır sorusu → ob; soru sözcüğü korunur; emir → solle; kibar rica → möge. // Da/ne pitanje → ob; upitna riječ ostaje; naredba → solle; učtiva molba → möge.",
      [['Die Gutachterin wollte wissen, weshalb keine Kontrollgruppe gebildet worden sei.', "The reviewer wanted to know why no control group had been formed. // Hakem neden bir kontrol grubu oluşturulmadığını bilmek istedi. // Recenzentica je htjela znati zašto nije formirana kontrolna grupa."]]],
    v: [vb('auffordern', 'fordert auf|forderte auf|hat aufgefordert', "to call upon, request // çağrıda bulunmak, istemek // pozvati|zatražiti"), n('Gutachterin', 'f', 'die Gutachterinnen', "reviewer, expert assessor // hakem, bilirkişi // recenzentica|vještakinja")],
    s: [s('Der Vorsitzende bat, man möge sich kurz fassen.', "The chair asked people to be brief. // Başkan kısa konuşulmasını rica etti. // Predsjedavajući je zamolio da se govori kratko.", 'möge')],
    x: [
      I('sentence_transformation', 'Indirekt: Die Studentin fragte: „Darf ich Wikipedia zitieren?“', ['Die Studentin fragte, ob sie Wikipedia zitieren dürfe.']),
      I('sentence_transformation', 'Indirekt: Der Gutachter forderte: „Begründen Sie die Auswahl der Stichprobe!“', ['Der Gutachter forderte, man solle die Auswahl der Stichprobe begründen.', 'Der Gutachter forderte, sie solle die Auswahl der Stichprobe begründen.', 'Der Gutachter forderte, er solle die Auswahl der Stichprobe begründen.', 'Der Gutachter forderte, die Autoren sollten die Auswahl der Stichprobe begründen.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Sie wollte wissen, wann die Frist ende.', 'Sie wollte wissen, wann endet die Frist.', 'Sie wollte wissen, ob wann die Frist ende.'], 0),
      Z('fill_blank', 'Die Professorin bat die Studierenden, sie ___ ihre Arbeiten bis Freitag hochladen.', [['mögen', ['mögen', 'möge', 'mochten']]]),
    ],
  },
  6: {
    i: "Verbs for reporting positions: einräumen, bemängeln, postulieren … // Görüş aktaran fiiller: einräumen, bemängeln, postulieren … // Glagoli za prenošenje stavova: einräumen, bemängeln, postulieren …",
    v: [
      vb('einräumen', 'räumt ein|räumte ein|hat eingeräumt', "to concede, admit // kabul etmek // priznati|dopustiti", { id: 'einraeumen-zugeben' }),
      vb('bemängeln', 'bemängelt|bemängelte|hat bemängelt', "to criticise, find fault with // kusur bulmak, eleştirmek // zamjeriti|kritikovati"),
      vb('postulieren', 'postuliert|postulierte|hat postuliert', "to postulate // ileri sürmek // postulirati", { reg: 'formal' }),
      vb('konstatieren', 'konstatiert|konstatierte|hat konstatiert', "to state, note // tespit etmek // konstatovati"),
      vb('monieren', 'moniert|monierte|hat moniert', "to object to, complain // itiraz etmek, şikâyet etmek // prigovoriti", { reg: 'formal' }),
      vb('anzweifeln', 'zweifelt an|zweifelte an|hat angezweifelt', "to question, doubt // kuşkuyla karşılamak // dovesti u pitanje"),
      vb('untermauern', 'untermauert|untermauerte|hat untermauert', "to underpin, back up // desteklemek, temellendirmek // potkrijepiti"),
      vb('relativieren', 'relativiert|relativierte|hat relativiert', "to qualify, put into perspective // göreceleştirmek // relativizovati"),
    ],
    s: [
      s('Die Rezensentin bemängelt, dass zentrale Begriffe nicht definiert werden.', "The reviewer criticises that key terms are not defined. // Eleştirmen temel kavramların tanımlanmamasını eleştiriyor. // Recenzentica zamjera što ključni pojmovi nisu definisani.", 'bemängelt'),
      s('Spätere Untersuchungen relativierten den zunächst gemessenen Effekt.', "Later studies qualified the effect initially measured. // Sonraki incelemeler başta ölçülen etkiyi göreceleştirdi. // Kasnija istraživanja relativizovala su prvobitno izmjereni učinak.", 'relativierten'),
    ],
    x: [
      K('word_categorization', [['Zustimmung / Zugeständnis', ['einräumen', 'bestätigen', 'untermauern']], ['Kritik / Zweifel', ['bemängeln', 'monieren', 'anzweifeln']], ['neutral feststellen', ['konstatieren', 'festhalten', 'darlegen']]]),
      C('synonym_selection', 'Welches Verb passt am besten zu „zugeben, dass der Gegner in einem Punkt recht hat“?', ['einräumen', 'postulieren', 'monieren'], 0),
      Z('multiple_blanks', 'Müller ___, die Stichprobe sei zu klein. Er ___ jedoch ein, dass die Methode innovativ sei. Seine Kritik ___ er mit drei Beispielen.', [['bemängelt', ['bemängelt', 'räumt', 'postuliert']], ['räumt', ['räumt', 'gibt', 'stellt']], ['untermauert', ['untermauert', 'unterhält', 'untergräbt']]]),
      C('antonym_selection', 'Gegenteil von „eine These untermauern“:', ['eine These entkräften', 'eine These aufstellen', 'eine These belegen'], 0),
    ],
  },
  7: {
    i: "Listening: a short conference talk and a question from the audience (fictional). // Dinleme: kısa bir konferans konuşması ve dinleyiciden bir soru (kurgusal). // Slušanje: kratko izlaganje na konferenciji i pitanje iz publike (izmišljeno).",
    v: [n('Tagung', 'f', 'die Tagungen', "conference (academic) // (akademik) toplantı, konferans // naučni skup|konferencija"), n('Vortragende', 'f', 'die Vortragenden', "speaker, presenter // konuşmacı // izlagač|izlagačica", { n: "nominalised participle: der/die Vortragende // isimleşmiş ortaç // poimeničeni particip" }), n('Wortmeldung', 'f', 'die Wortmeldungen', "request to speak, contribution // söz alma // javljanje za riječ")],
    r: 'behaupten-c1 einraeumen-zugeben',
    d: dl("Ein Tagungsvortrag // Bir konferans konuşması // Izlaganje na konferenciji", "Dr. Selma Hodžić presents a (fictional) study on multilingual children at a conference; afterwards someone asks a question. // Dr. Selma Hodžić bir konferansta çok dilli çocuklar üzerine (kurgusal) bir çalışma sunuyor; ardından biri soru soruyor. // Dr. Selma Hodžić na konferenciji predstavlja (izmišljenu) studiju o višejezičnoj djeci; nakon toga neko postavlja pitanje.", [
      ['Dr. Hodžić', 'Meine Damen und Herren, in unserem Projekt haben wir untersucht, wie mehrsprachige Grundschulkinder zwischen ihren Sprachen wechseln. Lange galt dieses Wechseln als Zeichen mangelnder Sprachbeherrschung.', "Ladies and gentlemen, in our project we examined how multilingual primary-school children switch between their languages. For a long time this switching was seen as a sign of poor language command. // Hanımlar beyler, projemizde çok dilli ilkokul çocuklarının dilleri arasında nasıl geçiş yaptığını inceledik. Uzun süre bu geçiş dil hâkimiyetinin yetersizliği olarak görüldü. // Dame i gospodo, u našem projektu istraživali smo kako višejezična djeca u osnovnoj školi prelaze s jednog jezika na drugi. Dugo se to smatralo znakom slabog vladanja jezikom."],
      ['Dr. Hodžić', 'Unsere Aufnahmen zeigen jedoch ein anderes Bild: Die Kinder wechseln gezielt, etwa um einen Witz zu verstärken oder um jemanden einzubeziehen. Das spricht eher für eine besondere Kompetenz als für ein Defizit.', "Our recordings, however, show a different picture: the children switch deliberately, for example to make a joke funnier or to include someone. This points to a special competence rather than a deficit. // Ancak kayıtlarımız farklı bir tablo gösteriyor: Çocuklar bilinçli olarak geçiş yapıyor, örneğin bir şakayı güçlendirmek ya da birini dahil etmek için. Bu bir eksiklikten çok özel bir yeterliliğe işaret ediyor. // Naši snimci, međutim, pokazuju drugačiju sliku: djeca mijenjaju jezik ciljano, recimo da pojačaju šalu ili da nekoga uključe. To više govori o posebnoj kompetenciji nego o nedostatku."],
      ['Moderator', 'Vielen Dank. Wir haben Zeit für eine Wortmeldung. Bitte.', "Thank you very much. We have time for one question. Please. // Çok teşekkürler. Bir soru için zamanımız var. Buyurun. // Hvala lijepa. Imamo vremena za jedno javljanje. Izvolite."],
      ['Zuhörer', 'Danke für den spannenden Vortrag. Sie sprechen von einer Kompetenz – aber wie viele Kinder haben Sie denn beobachtet? Lässt sich das verallgemeinern?', "Thank you for the exciting talk. You speak of a competence – but how many children did you observe? Can this be generalised? // İlginç konuşma için teşekkürler. Bir yeterlilikten söz ediyorsunuz – ama kaç çocuğu gözlemlediniz? Bu genellenebilir mi? // Hvala na zanimljivom izlaganju. Govorite o kompetenciji – ali koliko ste djece posmatrali? Može li se to generalizovati?"],
      ['Dr. Hodžić', 'Eine berechtigte Frage. Es waren 24 Kinder an zwei Schulen. Verallgemeinern lässt sich das nicht ohne Weiteres; wir verstehen unsere Studie als Anstoß für größere Untersuchungen.', "A fair question. It was 24 children at two schools. It can't simply be generalised; we see our study as an impetus for larger studies. // Haklı bir soru. İki okulda 24 çocuktu. Bu kolayca genellenemez; çalışmamızı daha büyük araştırmalar için bir başlangıç olarak görüyoruz. // Opravdano pitanje. Bilo je to 24 djece u dvije škole. To se ne može tek tako generalizovati; našu studiju vidimo kao poticaj za veća istraživanja."],
    ]),
    x: [
      C('extended_listening', 'Wie wurde der Sprachwechsel früher bewertet?', ['als Zeichen mangelnder Sprachbeherrschung', 'als besondere Begabung', 'als Höflichkeitsform'], 0),
      C('extended_listening', 'Was räumt die Vortragende ein?', ['Die Ergebnisse lassen sich nicht ohne Weiteres verallgemeinern.', 'Die Kinder sprechen schlecht Deutsch.', 'Die Studie ist gescheitert.'], 0),
      I('sentence_transformation', 'Geben Sie die Frage des Zuhörers indirekt wieder: „Lässt sich das verallgemeinern?“', ['Der Zuhörer fragte, ob sich das verallgemeinern lasse.', 'Der Zuhörer wollte wissen, ob sich das verallgemeinern lasse.']),
      C('speaker_intention', 'Warum sagt Dr. Hodžić „Eine berechtigte Frage“?', ['Sie erkennt den Einwand an, bevor sie antwortet.', 'Sie will die Frage nicht beantworten.', 'Sie ist verärgert.'], 0),
    ],
  },
  8: {
    i: "Culture: doctoral titles and plagiarism scandals in Germany. // Kültür: Almanya'da doktora unvanları ve intihal skandalları. // Kultura: doktorske titule i plagijatorski skandali u Njemačkoj.",
    c: "The title 'Dr.' is socially prestigious in Germany and can be entered in the identity card. Several prominent politicians lost their doctorates after plagiarism was found. // Almanya'da 'Dr.' unvanı toplumsal olarak saygındır ve kimlik kartına yazdırılabilir. Birçok tanınmış siyasetçi intihal tespit edildikten sonra doktorasını kaybetti. // Titula 'Dr.' je u Njemačkoj društveno prestižna i može se upisati u ličnu kartu. Nekoliko poznatih političara izgubilo je doktorat nakon otkrivanja plagijata.",
    v: [n('Plagiat', 'n', 'die Plagiate', "plagiarism, plagiarised work // intihal // plagijat"), n('Doktorarbeit', 'f', 'die Doktorarbeiten', "doctoral thesis // doktora tezi // doktorska disertacija"), vb('aberkennen', 'erkennt ab|erkannte ab|hat aberkannt', "to revoke, strip of (a title) // (unvanı) geri almak // oduzeti (titulu)")],
    rd: rd('Ein Titel mit Gewicht', 'culture', `
In kaum einem Land genießt der Doktortitel ein so hohes Ansehen wie in Deutschland. Er darf in den Personalausweis eingetragen werden und wird im Alltag oft wie ein Teil des Namens verwendet – in Briefen, auf Klingelschildern oder in der Anrede „Frau Doktor“. In Politik und Wirtschaft gilt er manchen bis heute als Ausweis von Kompetenz.

Gerade deshalb sorgten Plagiatsfälle für große Aufmerksamkeit. Im Jahr 2011 wurde dem damaligen Verteidigungsminister Karl-Theodor zu Guttenberg der Doktorgrad von der Universität Bayreuth aberkannt, nachdem in seiner Dissertation zahlreiche nicht gekennzeichnete Übernahmen nachgewiesen worden waren; er trat kurz darauf zurück. 2013 verlor die damalige Bildungsministerin Annette Schavan ihren Titel ebenfalls und gab ihr Amt auf.

Bekannt wurden solche Fälle häufig durch ehrenamtliche Plagiatsjäger, die Doktorarbeiten im Internet gemeinsam überprüfen. Ihre Arbeit wird unterschiedlich bewertet: Die einen sehen darin einen Beitrag zur Qualitätssicherung, andere kritisieren, dass gezielt prominente Personen ins Visier genommen würden.

Die Debatte hat auch zu einer Diskussion über die Bedeutung des Titels geführt. Muss man promoviert sein, um ein Ministerium zu leiten? Und warum schreiben so viele Menschen eine Doktorarbeit, die später gar nicht in der Wissenschaft arbeiten?`,
      [['das Ansehen', "prestige, reputation // itibar // ugled"], ['der Doktorgrad', "doctoral degree // doktora derecesi // doktorski stepen"], ['nachweisen', "to prove, demonstrate // kanıtlamak // dokazati"], ['ehrenamtlich', "voluntary, unpaid // gönüllü // volonterski"], ['ins Visier nehmen', "to target // hedef almak // uzeti na nišan"]],
      [
        q('main_idea', 'Worum geht es vor allem?', ['um das Ansehen des Doktortitels und bekannte Plagiatsfälle', 'um die Geschichte der Universität Bayreuth', 'um Regeln für das Klingelschild'], 0),
        q('specific_information', 'Was geschah 2011?', ['Dem Verteidigungsminister wurde der Doktorgrad aberkannt; er trat zurück.', 'Die Bildungsministerin wurde promoviert.', 'Ein neues Gesetz gegen Plagiate trat in Kraft.'], 0),
        q('mc_comprehension', 'Wie wird die Arbeit der Plagiatsjäger bewertet?', ['unterschiedlich: als Qualitätssicherung, aber auch als gezielte Jagd auf Prominente', 'nur positiv', 'nur negativ'], 0),
        TF('Der Doktortitel darf in den Personalausweis eingetragen werden.', true),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Welche Bedeutung haben akademische Titel in Ihrem Land? Sollten Politikerinnen und Politiker einen Doktortitel haben?', model: 'In meinem Land werden Titel ebenfalls verwendet, aber im Alltag spielt der Doktortitel eine kleinere Rolle als in Deutschland. Ich finde, ein Titel sagt wenig darüber aus, ob jemand ein Ministerium gut leiten kann. Wichtiger wären Erfahrung und Integrität. Wenn jemand allerdings einen Titel trägt, muss er ihn redlich erworben haben.' }),
      C('appropriate_response', 'Auf einer Tagung sagt jemand: „Ohne Doktortitel nimmt einen hier niemand ernst.“ Wie reagieren Sie differenziert?', ['Da ist sicher etwas dran, aber ich glaube, es kommt stark auf die Branche an.', 'Das ist totaler Quatsch.', 'Ja, Titel sind das Wichtigste überhaupt.'], 0),
    ],
  },
  9: {
    i: "Writing: presenting and comparing two positions with reported speech. // Yazma: iki görüşü dolaylı anlatımla sunmak ve karşılaştırmak. // Pisanje: predstavljanje i poređenje dva stava indirektnim govorom.",
    g: ['de-g-indirect-speech-advanced', "When comparing positions, combine Konjunktiv I with connectors of contrast: Während A betont, …, hält B dagegen, … // Görüşleri karşılaştırırken Konjunktiv I'i karşıtlık bağlaçlarıyla birleştirin. // Pri poređenju stavova kombinujte Konjunktiv I s veznicima suprotnosti.",
      [['Während A betont, die Reform sei überfällig, hält B dagegen, sie komme zu früh.', "While A stresses that the reform is overdue, B counters that it comes too early. // A reformun gecikmiş olduğunu vurgularken B tam tersine erken geldiğini savunuyor. // Dok A naglašava da je reforma zakasnila, B tvrdi suprotno, da dolazi prerano."]]],
    v: [w('dagegenhalten', 'verb', "to counter, argue against // karşı çıkmak // suprotstaviti se", { f: { '3sg': 'hält dagegen', perfect: 'hat dagegengehalten' } }), n('Gegenüberstellung', 'f', 'die Gegenüberstellungen', "comparison, juxtaposition // karşılaştırma // suprotstavljanje|poređenje")],
    r: 'einraeumen-zugeben bemaengeln untermauern relativieren konstatieren',
    x: [
      W('argument', "Two (fictional) experts disagree about a ban on phones in schools. A: 'Handys lenken ab und fördern Mobbing; ein Verbot schafft Ruhe.' B: 'Schüler müssen Medienkompetenz lernen; Verbote verlagern das Problem nur.' Write a comparison (170–220 words): present both positions in reported speech (Konjunktiv I), name agreements/differences, and end with your own reasoned position (in indicative). // İki (kurgusal) uzman okullarda telefon yasağı konusunda anlaşamıyor. İki görüşü dolaylı anlatımla sunan, ortak ve farklı noktaları belirten ve kendi gerekçeli görüşünüzle biten bir karşılaştırma yazın (170–220 sözcük). // Dva (izmišljena) stručnjaka ne slažu se oko zabrane mobitela u školama. Napišite poređenje (170–220 riječi): oba stava indirektnim govorom, slaganja i razlike, te vlastiti argumentovani stav.", 170, 220, ['structure', 'coherence', 'grammar', 'vocabulary', 'task'],
        'Ob Smartphones an Schulen verboten werden sollten, ist umstritten. Die Erziehungswissenschaftlerin A (fiktiv) vertritt die Auffassung, Handys lenkten die Schülerinnen und Schüler vom Unterricht ab und förderten Mobbing. Ein Verbot schaffe daher Ruhe und ermögliche echte Begegnungen in den Pausen.\n\nDer Medienpädagoge B (fiktiv) hält dagegen, Schulen hätten den Auftrag, Medienkompetenz zu vermitteln. Ein Verbot verlagere das Problem nur in die Freizeit, wo Jugendliche dann ohne Begleitung mit dem Gerät umgingen.\n\nEinig sind sich beide darin, dass unkontrollierte Handynutzung im Unterricht schadet. Uneinig sind sie in der Frage, ob Regeln oder Verbote der bessere Weg sind.\n\nMeiner Ansicht nach greifen beide Positionen zu kurz. Ein generelles Verbot während des Unterrichts halte ich für sinnvoll, weil Konzentration eine Voraussetzung für Lernen ist. Gleichzeitig sollte die Schule das Smartphone gezielt im Unterricht einsetzen, etwa beim Prüfen von Quellen. So würde man Ruhe schaffen, ohne auf Medienerziehung zu verzichten.',
        ["both positions in Konjunktiv I // iki görüş Konjunktiv I ile // oba stava u Konjunktivu I", "connectors: während, hält dagegen, einig/uneinig // bağlaçlar // veznici", "own position clearly marked, in indicative // kendi görüşünüz açıkça, bildirme kipinde // vlastiti stav jasno označen, u indikativu"]),
      C('appropriate_response', 'Wie leiten Sie in einer Gegenüberstellung zu Ihrer eigenen Meinung über?', ['Meiner Ansicht nach greifen beide Positionen zu kurz, weil …', 'B sagt, A habe unrecht.', 'Und dann gibt es noch mich.'], 0),
    ],
  },
  10: {
    i: "Review: citing, paraphrasing and reporting positions. // Tekrar: alıntılama, başka sözcüklerle anlatma ve görüş aktarma. // Ponavljanje: citiranje, parafraziranje i prenošenje stavova.",
    g: ['de-g-konjunktiv-i-indirect-speech', "B2 basics (er sei, sie habe) plus C1: past/future forms, questions with ob, requests with solle/möge, Konjunktiv II as replacement. // B2 temelleri ve C1 eklemeleri. // Osnove B2 i dodaci na C1.",
      [['Der Autor fragt, ob man die Ergebnisse übertragen könne, und fordert, man möge weitere Daten erheben.', "The author asks whether the results can be transferred and calls for further data to be collected. // Yazar sonuçların aktarılıp aktarılamayacağını soruyor ve daha fazla veri toplanmasını istiyor. // Autor pita mogu li se rezultati prenijeti i traži da se prikupe dodatni podaci."]]],
    r: 'literaturverzeichnis fussnote paraphrase sekundaerliteratur primaerquelle sinngemaess bemaengeln postulieren monieren anzweifeln untermauern tagung plagiat aberkennen',
    x: [
      I('sentence_transformation', 'Indirekt: Die Autorin schreibt: „Wir haben die Bedeutung der Familie unterschätzt.“', ['Die Autorin schreibt, sie hätten die Bedeutung der Familie unterschätzt.', 'Die Autorin schreibt, man habe die Bedeutung der Familie unterschätzt.']),
      C('correct_sentence_selection', 'Welche Wiedergabe ist korrekt?', ['Er erklärte, die Daten würden im nächsten Jahr veröffentlicht.', 'Er erklärte, die Daten werden im nächsten Jahr veröffentlicht werden sei.', 'Er erklärte, die Daten wurden im nächsten Jahr veröffentlicht.'], 0),
      M('word_matching', [['einräumen', 'zugeben'], ['bemängeln', 'kritisieren'], ['untermauern', 'mit Belegen stützen'], ['konstatieren', 'feststellen']]),
      C('reverse_translation', "to concede // kabul etmek // priznati", ['einräumen', 'ausräumen', 'aufräumen'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Die Gutachterin wollte wissen, weshalb keine Kontrollgruppe gebildet worden sei.'], { audio: 'Die Gutachterin wollte wissen, weshalb keine Kontrollgruppe gebildet worden sei.' }),
    ],
  },
};
