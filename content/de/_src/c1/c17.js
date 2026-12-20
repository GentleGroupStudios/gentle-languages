const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Perception, illusion, memory: vocabulary for cognitive processes. // Algı, yanılsama, bellek: bilişsel süreçlerin sözcükleri. // Percepcija, obmana, pamćenje: vokabular kognitivnih procesa.",
    v: [
      n('Wahrnehmung', 'f', 'die Wahrnehmungen', "perception // algı // percepcija|opažanje"),
      n('Täuschung', 'f', 'die Täuschungen', "illusion, deception // yanılsama, aldanma // obmana|varka"),
      n('Sinnestäuschung', 'f', 'die Sinnestäuschungen', "sensory illusion // duyu yanılsaması // čulna obmana"),
      w('kognitiv', 'adjective', "cognitive // bilişsel // kognitivni"),
      n('Reiz', 'm', 'die Reize', "stimulus // uyaran // podražaj", { id: 'reiz-psychologie' }),
      n('Verzerrung', 'f', 'die Verzerrungen', "distortion, bias // çarpıtma, sapma // iskrivljenje"),
      vb('verarbeiten', 'verarbeitet|verarbeitete|hat verarbeitet', "to process // işlemek // obraditi", { id: 'verarbeiten-info' }),
      w('selektiv', 'adjective', "selective // seçici // selektivan"),
    ],
    r: 'gedaechtnis aufmerksamkeit erinnerung',
    s: [
      s('Unsere Wahrnehmung ist selektiv: Das Gehirn verarbeitet nur einen Bruchteil der Reize.', "Our perception is selective: the brain processes only a fraction of the stimuli. // Algımız seçicidir: Beyin uyaranların yalnızca bir kısmını işler. // Naša percepcija je selektivna: mozak obrađuje samo djelić podražaja.", 'Wahrnehmung'),
      s('Kognitive Verzerrungen betreffen auch Fachleute.', "Cognitive biases affect experts too. // Bilişsel sapmalar uzmanları da etkiler. // Kognitivna iskrivljenja pogađaju i stručnjake.", 'Verzerrungen'),
    ],
    x: [
      M('definition_matching', [['die Wahrnehmung', 'Aufnahme und Deutung von Sinneseindrücken'], ['die Sinnestäuschung', 'Wahrnehmung, die nicht der Wirklichkeit entspricht'], ['der Reiz', 'Signal, das auf ein Sinnesorgan wirkt'], ['selektiv', 'auswählend, nicht vollständig']]),
      K('word_categorization', [['Wahrnehmung', ['Reiz', 'Sinnestäuschung', 'sehen']], ['Gedächtnis', ['Erinnerung', 'vergessen', 'abrufen']]]),
      C('vocabulary_in_context', 'Das Gehirn muss täglich Millionen von Informationen ___.', ['verarbeiten', 'verzerren', 'verdächtigen'], 0),
    ],
  },
  2: {
    i: "Reading: the confirmation bias – why we see what we expect. // Okuma: doğrulama yanlılığı – neden beklediğimizi görürüz. // Čitanje: pristranost potvrđivanja – zašto vidimo ono što očekujemo.",
    v: [n('Bestätigungsfehler', 'm', '(kein Plural)', "confirmation bias // doğrulama yanlılığı // pristranost potvrđivanja"), n('Denkfehler', 'm', 'die Denkfehler', "error in reasoning // düşünce hatası // greška u razmišljanju"), w('ausblenden', 'verb', "to block out, ignore // görmezden gelmek // zanemariti|isključiti")],
    r: 'wahrnehmung verzerrung kognitiv voreingenommen filterblase',
    rd: rd('Der Bestätigungsfehler', 'article', `
Wer glaubt, dass Vollmondnächte besonders unruhig sind, wird sich an jede chaotische Vollmondnacht erinnern – und die ruhigen vergessen. Dieses Phänomen nennt die Psychologie Bestätigungsfehler (englisch: confirmation bias): Wir suchen, deuten und erinnern Informationen bevorzugt so, dass sie unsere bestehenden Überzeugungen bestätigen.

Ein klassisches Experiment dazu stammt von dem britischen Psychologen Peter Wason aus den 1960er-Jahren. Versuchspersonen erhielten die Zahlenfolge 2 – 4 – 6 und sollten die zugrunde liegende Regel herausfinden, indem sie eigene Zahlenfolgen vorschlugen. Die meisten vermuteten „gerade Zahlen, jeweils plus zwei“ und testeten nur Folgen wie 8 – 10 – 12, die ihre Vermutung bestätigten. Die tatsächliche Regel lautete schlicht „aufsteigende Zahlen“. Sie hätte sich leicht entdecken lassen – hätte man versucht, die eigene Hypothese zu widerlegen, etwa mit 1 – 7 – 20.

Der Bestätigungsfehler lässt sich in vielen Bereichen beobachten: bei Ärztinnen, die an einer ersten Diagnose festhalten, bei Ermittlern, die nur noch Indizien gegen einen Verdächtigen sehen, bei Anlegern, die Warnsignale ausblenden. In sozialen Medien kann er durch Algorithmen verstärkt werden, die uns vor allem Inhalte zeigen, die zu unseren Ansichten passen.

Ganz vermeiden lässt er sich nicht – er ist kein Zeichen von Dummheit, sondern eine Folge davon, dass unser Gehirn Energie spart. Es gibt jedoch Gegenstrategien: bewusst nach Gegenargumenten suchen, die eigene Meinung probeweise verteidigen lassen, Entscheidungen von Menschen mit anderer Perspektive prüfen lassen. Wissenschaftliches Arbeiten ist im Kern nichts anderes als ein organisierter Versuch, den Bestätigungsfehler zu überlisten.`,
      [['bevorzugt', "preferentially // tercihen // prvenstveno"], ['zugrunde liegend', "underlying // temelinde yatan // temeljni|osnovni"], ['das Indiz', "circumstantial evidence // ipucu, emare // indicija"], ['der Anleger', "investor // yatırımcı // investitor|ulagač"], ['überlisten', "to outwit // alt etmek, kandırmak // nadmudriti"]],
      [
        q('main_idea', 'Was ist der Bestätigungsfehler?', ['die Neigung, Informationen so zu suchen und zu deuten, dass sie die eigene Meinung bestätigen', 'ein Fehler beim Rechnen', 'eine Krankheit des Gedächtnisses'], 0),
        q('specific_information', 'Wie lautete die tatsächliche Regel im Wason-Experiment?', ['aufsteigende Zahlen', 'gerade Zahlen plus zwei', 'ungerade Zahlen'], 0),
        q('mc_comprehension', 'Wie hätten die Versuchspersonen die Regel finden können?', ['indem sie versucht hätten, ihre Hypothese zu widerlegen', 'indem sie mehr gerade Zahlen getestet hätten', 'durch Raten'], 0),
        TF('Laut Text lässt sich der Bestätigungsfehler mit genug Intelligenz vollständig vermeiden.', false),
        q('contextual_vocabulary', '„Warnsignale ausblenden“ bedeutet:', ['Warnsignale nicht beachten', 'Warnsignale ausschalten', 'Warnsignale senden'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie glauben, ein neues Medikament wirkt. Wie gehen Sie wissenschaftlich vor?', ['gezielt nach Fällen suchen, in denen es nicht wirkt, und mit einer Kontrollgruppe vergleichen', 'nur Patienten befragen, denen es geholfen hat', 'die eigene Erfahrung reicht'], 0),
      I('sentence_transformation', 'Mit „sich lassen“: Der Fehler kann nicht ganz vermieden werden.', ['Der Fehler lässt sich nicht ganz vermeiden.']),
    ],
  },
  3: {
    i: "sich lassen + infinitive: Diese Täuschung lässt sich leicht erklären. // sich lassen + mastar. // sich lassen + infinitiv.",
    g: ['de-g-sich-lassen-reflexive', "sich lassen + infinitive (no zu) = can be done. Perfekt with double infinitive: hat sich nicht klären lassen. // = yapılabilir; Perfekt'te çift mastar. // = može se uraditi; perfekt s dvostrukim infinitivom.",
      [['Die Müller-Lyer-Täuschung lässt sich auch dann nicht abschalten, wenn man sie kennt.', "The Müller-Lyer illusion cannot be switched off even when you know it. // Müller-Lyer yanılsaması bilindiğinde bile kapatılamaz. // Müller-Lyerova obmana se ne može isključiti čak ni kad je poznaješ."]]],
    v: [n('optische Täuschung', 'f', 'die optischen Täuschungen', "optical illusion // optik yanılsama // optička varka", { id: 'optische-taeuschung' }), w('nachweisen', 'verb', "to prove, demonstrate // kanıtlamak // dokazati")],
    x: [
      I('sentence_transformation', 'Mit „sich lassen“: Man kann den Effekt messen.', ['Der Effekt lässt sich messen.']),
      I('sentence_transformation', 'Im Perfekt: Das Ergebnis ließ sich nicht wiederholen.', ['Das Ergebnis hat sich nicht wiederholen lassen.']),
      Z('verb_conjugation', 'Die Ursache ___ sich bis heute nicht eindeutig nachweisen.', [['lässt', ['lässt', 'lasst', 'ließe']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Darüber lässt sich streiten.', 'Darüber lässt sich zu streiten.', 'Darüber wird sich streiten gelassen.'], 0),
    ],
  },
  4: {
    i: "Listening: how reliable is our memory? A talk on false memories (fictional lecture). // Dinleme: Belleğimiz ne kadar güvenilir? // Slušanje: koliko je pouzdano naše pamćenje?",
    v: [n('falsche Erinnerung', 'f', 'die falschen Erinnerungen', "false memory // sahte anı // lažno sjećanje", { id: 'falsche-erinnerung' }), n('Augenzeugenbericht', 'm', 'die Augenzeugenberichte', "eyewitness account // görgü tanığı ifadesi // iskaz očevica"), w('formbar', 'adjective', "malleable // biçimlendirilebilir // podložan oblikovanju")],
    r: 'gedaechtnis erinnerung',
    d: dl("Wie zuverlässig ist unser Gedächtnis? // Belleğimiz ne kadar güvenilir? // Koliko je pouzdano naše pamćenje?", "Excerpt from a fictional public lecture by a memory researcher. // Bir bellek araştırmacısının (kurgusal) halka açık konferansından bölüm. // Odlomak iz (izmišljenog) javnog predavanja istraživačice pamćenja.", [
      ['Referentin', 'Viele Menschen stellen sich das Gedächtnis wie eine Videokamera vor: Was einmal aufgenommen ist, lässt sich später unverändert abspielen. Das ist leider falsch.', "Many people imagine memory like a video camera: what has been recorded can later be played back unchanged. Unfortunately that's wrong. // Birçok insan belleği bir video kamera gibi düşünür: Bir kez kaydedilen sonradan değişmeden oynatılabilir. Ne yazık ki bu yanlış. // Mnogi zamišljaju pamćenje kao video kameru: ono što je jednom snimljeno, kasnije se može reproducirati nepromijenjeno. Nažalost, to nije tačno."],
      ['Referentin', 'Jedes Mal, wenn wir uns erinnern, rekonstruieren wir das Erlebte neu – und dabei kann sich etwas verändern. Die amerikanische Psychologin Elizabeth Loftus hat das in vielen Studien gezeigt.', "Every time we remember, we reconstruct the experience anew – and something can change in the process. The American psychologist Elizabeth Loftus has shown this in many studies. // Her hatırladığımızda yaşananı yeniden kurarız – ve bu sırada bir şey değişebilir. Amerikalı psikolog Elizabeth Loftus bunu birçok çalışmada göstermiştir. // Svaki put kad se sjećamo, iznova rekonstruišemo doživljeno – i pri tome se nešto može promijeniti. Američka psihologinja Elizabeth Loftus to je pokazala u mnogim studijama."],
      ['Referentin', 'In einem bekannten Versuch sahen Versuchspersonen den Film eines Autounfalls. Wer anschließend gefragt wurde, wie schnell die Autos waren, als sie „ineinanderkrachten“, schätzte die Geschwindigkeit höher ein als jemand, bei dem es hieß, sie seien „aufeinandergestoßen“. Ein einziges Wort hatte die Erinnerung verändert.', "In a well-known experiment, participants watched a film of a car accident. Those who were then asked how fast the cars were going when they 'smashed into' each other estimated the speed higher than those asked when they 'hit' each other. A single word had changed the memory. // Bilinen bir deneyde katılımcılar bir trafik kazası filmi izledi. Ardından arabaların 'birbirine çarparak parçalandığında' ne kadar hızlı gittikleri sorulanlar, 'çarpıştıklarında' diye sorulanlardan daha yüksek hız tahmin etti. Tek bir sözcük anıyı değiştirmişti. // U poznatom eksperimentu ispitanici su gledali film saobraćajne nesreće. Oni koje su potom pitali koliko su brzo auta išla kad su se 'zabila' jedno u drugo procijenili su veću brzinu od onih koje su pitali kad su se 'sudarila'. Jedna jedina riječ promijenila je sjećanje."],
      ['Zuhörer', 'Was bedeutet das für Augenzeugen vor Gericht?', "What does that mean for eyewitnesses in court? // Bu, mahkemedeki görgü tanıkları için ne anlama geliyor? // Šta to znači za očevice na sudu?"],
      ['Referentin', 'Eine ganze Menge. Augenzeugenberichte sind wertvoll, aber formbar. Deshalb sollten Befragungen möglichst neutral formuliert und früh dokumentiert werden. Selbstsicherheit allein sagt wenig über die Richtigkeit einer Erinnerung aus.', "A great deal. Eyewitness accounts are valuable but malleable. That's why interviews should be phrased as neutrally as possible and documented early. Confidence alone says little about the accuracy of a memory. // Çok şey. Görgü tanığı ifadeleri değerlidir ama şekillendirilebilir. Bu yüzden sorgular olabildiğince tarafsız sorulmalı ve erken belgelenmelidir. Kendinden emin olmak tek başına bir anının doğruluğu hakkında pek bir şey söylemez. // Mnogo toga. Iskazi očevidaca su vrijedni, ali podložni oblikovanju. Zato saslušanja treba formulisati što neutralnije i rano dokumentovati. Samouvjerenost sama po sebi malo govori o tačnosti sjećanja."],
    ]),
    x: [
      C('extended_listening', 'Warum ist der Vergleich mit einer Videokamera falsch?', ['Erinnerungen werden bei jedem Abruf neu rekonstruiert und können sich verändern.', 'Videokameras sind zu teuer.', 'Das Gedächtnis speichert mehr als eine Kamera.'], 0),
      C('extended_listening', 'Was zeigte der Versuch mit dem Autounfall?', ['Ein einzelnes Wort in der Frage beeinflusste die geschätzte Geschwindigkeit.', 'Autos fahren zu schnell.', 'Niemand erinnerte sich an den Film.'], 0),
      C('speaker_intention', 'Was will die Referentin mit „Selbstsicherheit allein sagt wenig über die Richtigkeit“ betonen?', ['Auch sehr sichere Zeugen können sich irren.', 'Zeugen sollen selbstsicherer sein.', 'Gerichte sollen keine Zeugen mehr hören.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Augenzeugenberichte sind wertvoll, aber formbar.'], { audio: 'Augenzeugenberichte sind wertvoll, aber formbar.' }),
    ],
  },
  5: {
    i: "Middle constructions: Der Text liest sich gut. Die Tür öffnet sich. // Orta çatı yapıları. // Medijalne konstrukcije.",
    g: ['de-g-sich-lassen-reflexive', "sich + verb + adverb describes a property: Das Buch liest sich leicht. Without adverb, often a spontaneous event: Die Tür öffnet sich. // Bir özelliği anlatır. // Opisuje osobinu.",
      [['Der Bericht liest sich wie ein Krimi.', "The report reads like a crime novel. // Rapor bir polisiye roman gibi okunuyor. // Izvještaj se čita kao krimić."]]],
    v: [w('sich gut lesen', 'phrase', "to read well, be easy to read // rahat okunmak // lako se čitati", { id: 'sich-gut-lesen' }), w('sich von selbst erledigen', 'phrase', "to resolve itself // kendiliğinden halledilmek // riješiti se samo od sebe", { id: 'sich-von-selbst-erledigen' })],
    x: [
      K('word_categorization', [['Medialkonstruktion (Eigenschaft)', ['Das Buch liest sich leicht.', 'Der Stoff wäscht sich gut.', 'Das Auto fährt sich angenehm.']], ['echtes Reflexiv (Handlung an sich selbst)', ['Er wäscht sich.', 'Sie zieht sich an.']]]),
      I('sentence_transformation', 'Medialkonstruktion: Man kann diesen Text leicht übersetzen.', ['Dieser Text übersetzt sich leicht.', 'Der Text übersetzt sich leicht.']),
      C('correct_sentence_selection', 'Welche Bedeutung hat „Das Problem hat sich erledigt“?', ['Das Problem besteht nicht mehr.', 'Jemand hat das Problem gemeldet.', 'Das Problem ist größer geworden.'], 0),
      I('sentence_transformation', 'Mit „sein + zu“: Der Effekt lässt sich leicht beobachten.', ['Der Effekt ist leicht zu beobachten.']),
    ],
  },
  6: {
    i: "Dialogue: Do you see that too? Discussing an optical illusion. // Diyalog: Sen de görüyor musun? // Dijalog: Vidiš li i ti to?",
    v: [n('Kippbild', 'n', 'die Kippbilder', "ambiguous figure (e.g. duck–rabbit) // iki anlamlı resim // dvosmislena slika"), w('auf Anhieb', 'phrase', "straight away, at first go // ilk bakışta, hemen // odmah|iz prve", { id: 'auf-anhieb' })],
    r: 'optische-taeuschung wahrnehmung selektiv',
    d: dl("Siehst du das auch? // Sen de görüyor musun? // Vidiš li i ti to?", "Two colleagues look at an ambiguous figure on a poster in a museum. // İki iş arkadaşı bir müzede iki anlamlı bir resme bakıyor. // Dvoje kolega gledaju dvosmislenu sliku na plakatu u muzeju.", [
      ['Sara', 'Schau mal – siehst du die Ente?', "Look – do you see the duck? // Bak – ördeği görüyor musun? // Pogledaj – vidiš li patku?"],
      ['Deniz', 'Ente? Das ist doch ein Hase! Die Ohren zeigen nach links.', "Duck? It's a rabbit! The ears point to the left. // Ördek mi? Bu bir tavşan! Kulakları sola bakıyor. // Patka? Pa to je zec! Uši su okrenute lijevo."],
      ['Sara', 'Das sind keine Ohren, das ist der Schnabel. … Oh. Jetzt sehe ich den Hasen auch. Aber nie beide gleichzeitig.', "Those aren't ears, that's the beak. … Oh. Now I see the rabbit too. But never both at the same time. // Onlar kulak değil, gaga. … Ah. Şimdi tavşanı da görüyorum. Ama asla ikisini aynı anda değil. // To nisu uši, to je kljun. … Oh. Sad i ja vidim zeca. Ali nikad oboje istovremeno."],
      ['Deniz', 'Hier steht, das lässt sich auch gar nicht. Das Gehirn entscheidet sich immer für eine Deutung. Und was man auf Anhieb sieht, hängt angeblich sogar davon ab, ob man vorher an Ostern gedacht hat.', "It says here that's not possible at all. The brain always decides on one interpretation. And what you see first supposedly even depends on whether you were thinking about Easter beforehand. // Burada yazıyor, bu zaten mümkün değilmiş. Beyin her zaman bir yorumu seçiyor. Ve ilk bakışta ne gördüğün güya önceden Paskalya'yı düşünüp düşünmediğine bile bağlıymış. // Ovdje piše da to uopšte nije moguće. Mozak se uvijek odluči za jedno tumačenje. A ono što vidiš na prvu navodno čak zavisi od toga jesi li prije mislio na Uskrs."],
      ['Sara', 'Typisch: Wir glauben, wir sehen einfach, was da ist. Dabei deuten wir ständig.', "Typical: we think we simply see what's there. But we're constantly interpreting. // Tipik: Orada olanı gördüğümüzü sanıyoruz. Oysa sürekli yorumluyoruz. // Tipično: mislimo da jednostavno vidimo ono što postoji. A zapravo stalno tumačimo."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was stellen Sara und Deniz fest?', ['Man kann beide Figuren sehen, aber nie gleichzeitig.', 'Das Bild zeigt nur eine Ente.', 'Das Bild ist kaputt.'], 0),
      C('speaker_intention', 'Was meint Sara mit „Dabei deuten wir ständig“?', ['Wahrnehmung ist immer auch Interpretation.', 'Sie will das Bild kaufen.', 'Sie zeigt ständig auf Dinge.'], 0),
      P('describe_image', { q: 'Beschreiben Sie eine optische Täuschung oder ein Kippbild, das Sie kennen (z. B. Ente/Hase, Müller-Lyer-Linien). Was sieht man, und wie lässt sich der Effekt erklären?', model: 'Bei der Müller-Lyer-Täuschung sieht man zwei gleich lange Linien. Die eine hat Pfeilspitzen nach außen, die andere nach innen. Obwohl beide genau gleich lang sind, wirkt die Linie mit den nach außen geöffneten Enden länger. Das lässt sich vermutlich damit erklären, dass unser Gehirn die Enden wie Ecken eines Raumes interpretiert und daraus auf Entfernung schließt. Spannend ist, dass die Täuschung bleibt, auch wenn man sie kennt.' }),
    ],
  },
  7: {
    i: "Attention and distraction: concentration in a digital world. // Dikkat ve dikkat dağınıklığı: dijital dünyada konsantrasyon. // Pažnja i ometanje: koncentracija u digitalnom svijetu.",
    v: [
      n('Ablenkung', 'f', 'die Ablenkungen', "distraction // dikkat dağıtıcı şey // ometanje"),
      n('Konzentrationsfähigkeit', 'f', '(kein Plural)', "ability to concentrate // odaklanma yeteneği // sposobnost koncentracije"),
      n('Aufmerksamkeitsspanne', 'f', 'die Aufmerksamkeitsspannen', "attention span // dikkat süresi // raspon pažnje"),
      w('abschweifen', 'verb', "to digress, wander (thoughts) // dalıp gitmek // odlutati (mislima)"),
      n('Unaufmerksamkeitsblindheit', 'f', '(kein Plural)', "inattentional blindness // dikkatsizlik körlüğü // sljepilo nepažnje"),
      w('reizüberflutet', 'adjective', "overstimulated // aşırı uyarılmış // preplavljen podražajima"),
    ],
    r: 'aufmerksamkeit multitasking reiz-psychologie',
    s: [
      s('Wer ständig aufs Handy schaut, wechselt nicht zwischen Aufgaben, sondern bezahlt jedes Mal einen Umschaltpreis.', "Anyone who constantly checks their phone isn't switching between tasks but paying a switching cost every time. // Sürekli telefona bakan biri görevler arasında geçiş yapmıyor, her seferinde bir geçiş bedeli ödüyor. // Ko stalno gleda u mobitel, ne prelazi samo između zadataka, nego svaki put plaća cijenu prebacivanja.", 'Umschaltpreis'),
      s('In einem bekannten Experiment übersah etwa die Hälfte der Zuschauer einen Menschen im Gorillakostüm – ein Fall von Unaufmerksamkeitsblindheit.', "In a well-known experiment about half the viewers missed a person in a gorilla costume – a case of inattentional blindness. // Bilinen bir deneyde izleyicilerin yaklaşık yarısı goril kostümlü birini fark etmedi – dikkatsizlik körlüğü örneği. // U poznatom eksperimentu otprilike polovina gledalaca nije primijetila osobu u kostimu gorile – slučaj sljepila nepažnje.", 'Unaufmerksamkeitsblindheit'),
    ],
    x: [
      M('definition_matching', [['die Ablenkung', 'etwas, das die Konzentration stört'], ['abschweifen', 'mit den Gedanken woandershin wandern'], ['reizüberflutet', 'von zu vielen Eindrücken überfordert'], ['die Unaufmerksamkeitsblindheit', 'Auffälliges übersehen, weil man auf etwas anderes achtet']]),
      C('vocabulary_in_context', 'Nach drei Stunden Großraumbüro fühle ich mich völlig ___.', ['reizüberflutet', 'selektiv', 'formbar'], 0),
      W('short_message', "Write a short message (50–70 words) to colleagues proposing a 'focus hour' without emails and chats. Use at least one sich-lassen construction. // İş arkadaşlarınıza e-postasız ve sohbetsiz bir 'odak saati' öneren kısa bir mesaj yazın (50–70 sözcük). // Napišite kratku poruku (50–70 riječi) kolegama s prijedlogom 'sata fokusa'.", 50, 70, ['task', 'formality', 'grammar'],
        'Liebe Kolleginnen und Kollegen,\n\nich schlage vor, dass wir ab Montag täglich von 9 bis 10 Uhr eine „Fokusstunde“ einführen: keine Mails, keine Chats, keine spontanen Meetings. Viele Aufgaben lassen sich konzentriert viel schneller erledigen, und Ablenkungen kosten uns jedes Mal Zeit. Dringende Fälle lassen sich natürlich weiterhin telefonisch klären. Wollen wir es vier Wochen testen?\n\nViele Grüße\nAylin',
        ["concrete proposal // somut öneri // konkretan prijedlog", "sich-lassen construction // sich lassen yapısı // konstrukcija sich lassen"]),
    ],
  },
  8: {
    i: "Culture: Freud, Adler, Frankl – psychology from Vienna. // Kültür: Freud, Adler, Frankl – Viyana'dan psikoloji. // Kultura: Freud, Adler, Frankl – psihologija iz Beča.",
    c: "Vienna is often called the birthplace of psychotherapy; the Sigmund Freud Museum is in his former flat at Berggasse 19. // Viyana sıklıkla psikoterapinin doğum yeri olarak anılır. // Beč se često naziva rodnim mjestom psihoterapije.",
    v: [n('Psychoanalyse', 'f', '(kein Plural)', "psychoanalysis // psikanaliz // psihoanaliza"), w('unbewusst', 'adjective', "unconscious // bilinçdışı // nesvjestan"), n('Minderwertigkeitsgefühl', 'n', 'die Minderwertigkeitsgefühle', "feeling of inferiority // aşağılık duygusu // osjećaj manje vrijednosti"), n('Sinnsuche', 'f', '(kein Plural)', "search for meaning // anlam arayışı // potraga za smislom")],
    rd: rd('Freud, Adler, Frankl – Psychologie aus Wien', 'culture', `
Kaum eine Stadt hat die Psychologie so geprägt wie Wien. Hier entwickelten gleich drei Ärzte Schulen der Psychotherapie, die bis heute als „Wiener Schulen“ bezeichnet werden.

Sigmund Freud (1856–1939) begründete die Psychoanalyse. Seine zentrale These lautete, dass ein großer Teil unseres Seelenlebens unbewusst abläuft und dass verdrängte Wünsche und Konflikte sich in Träumen, Versprechern und Symptomen zeigen. Begriffe wie „das Unbewusste“, „Verdrängung“ oder „Freud’scher Versprecher“ sind in die Alltagssprache eingegangen. Nach dem „Anschluss“ Österreichs 1938 emigrierte Freud, der jüdischer Herkunft war, nach London, wo er ein Jahr später starb. Viele seiner Annahmen gelten heute als empirisch schwer überprüfbar; seine kulturelle Wirkung ist dennoch enorm.

Alfred Adler (1870–1937), zunächst ein Weggefährte Freuds, trennte sich von ihm und gründete die Individualpsychologie. Für Adler stand nicht die Sexualität im Mittelpunkt, sondern das Streben des Menschen, Minderwertigkeitsgefühle zu überwinden und einen Platz in der Gemeinschaft zu finden.

Viktor Frankl (1905–1997) entwickelte die Logotherapie, deren Kerngedanke die Suche nach Sinn ist. Frankl überlebte mehrere Konzentrationslager; seine Erfahrungen verarbeitete er in dem 1946 erschienenen Buch „… trotzdem Ja zum Leben sagen“. Seine Überzeugung: Auch unter den schlimmsten Umständen lässt sich dem Leben ein Sinn abgewinnen.

Die drei Ansätze unterscheiden sich stark – doch alle drei fragen danach, was Menschen jenseits des bloß Beobachtbaren antreibt.`,
      [['verdrängen', "to repress // bastırmak // potisnuti"], ['der Versprecher', "slip of the tongue // dil sürçmesi // lapsus"], ['der Weggefährte', "companion, associate // yol arkadaşı // saputnik|saradnik"], ['einem Leben Sinn abgewinnen', "to find meaning in life // hayata anlam katmak // pronaći smisao u životu"]],
      [
        q('main_idea', 'Was verbindet die drei vorgestellten Psychologen?', ['Alle drei begründeten in Wien eigene Schulen der Psychotherapie.', 'Sie arbeiteten im selben Krankenhaus.', 'Sie vertraten dieselbe Theorie.'], 0),
        q('specific_information', 'Was steht im Zentrum der Logotherapie?', ['die Suche nach Sinn', 'die Sexualität', 'Träume'], 0),
        q('mc_comprehension', 'Wie bewertet der Text Freuds Theorien?', ['empirisch schwer überprüfbar, kulturell aber sehr wirkungsvoll', 'vollständig widerlegt und vergessen', 'naturwissenschaftlich bewiesen'], 0),
        TF('Adler blieb sein Leben lang ein enger Mitarbeiter Freuds.', false),
      ]),
    x: [
      M('word_matching', [['Sigmund Freud', 'Psychoanalyse'], ['Alfred Adler', 'Individualpsychologie'], ['Viktor Frankl', 'Logotherapie']]),
      C('vocabulary_in_context', 'Ein ___ Versprecher verrät angeblich, was man wirklich denkt.', ['Freud’scher', 'Adler’scher', 'Frankl’scher'], 0),
    ],
  },
  9: {
    i: "Writing: explaining a psychological phenomenon in popular-science style. // Yazma: psikolojik bir olguyu popüler bilim üslubuyla açıklamak. // Pisanje: objašnjenje psihološkog fenomena u stilu popularne nauke.",
    g: ['de-g-sich-lassen-reflexive', "Popular science: sich lassen + infinitive, sein + zu, man, -bar adjectives keep the text objective and varied. // Popüler bilim: nesnel ve çeşitli yapılar. // Popularna nauka: objektivne i raznolike konstrukcije.",
      [['Der Effekt lässt sich im Alltag leicht beobachten.', "The effect can easily be observed in everyday life. // Etki gündelik hayatta kolayca gözlemlenebilir. // Efekat se lako može uočiti u svakodnevici."]]],
    v: [w('anschaulich machen', 'phrase', "to illustrate, make clear // somutlaştırmak // slikovito prikazati", { id: 'anschaulich-machen' }), n('Phänomen', 'n', 'die Phänomene', "phenomenon // olgu, fenomen // fenomen")],
    r: 'bestaetigungsfehler falsche-erinnerung unaufmerksamkeitsblindheit verzerrung kognitiv',
    x: [
      W('description', "Write a popular-science explanation (180–230 words) of ONE phenomenon: confirmation bias, false memories, inattentional blindness or an optical illusion. Structure: everyday hook – explanation – experiment/example – consequences – tip. Use at least three passive alternatives (sich lassen, sein + zu, -bar, middle construction). // Bir olgunun popüler bilim açıklamasını yazın (180–230 sözcük). En az üç edilgen alternatifi kullanın. // Napišite popularno-naučno objašnjenje (180–230 riječi) jednog fenomena. Barem tri alternative pasivu.", 180, 230, ['structure', 'clarity', 'grammar', 'vocabulary', 'task'],
        'Warum wir den Gorilla übersehen\n\nSie suchen Ihren Schlüssel und finden ihn später genau dort, wo Sie dreimal nachgesehen haben? Das ist kein Zeichen von Zerstreutheit, sondern ein gut erforschtes Phänomen: Unaufmerksamkeitsblindheit.\n\nUnser Gehirn kann nicht alle Reize gleichzeitig verarbeiten. Es wählt aus, worauf wir achten – und blendet den Rest aus. Wie stark dieser Filter wirkt, lässt sich mit einem bekannten Experiment zeigen: Versuchspersonen sollten in einem Video zählen, wie oft sich Basketballspieler den Ball zuspielen. Mitten im Video lief eine Person im Gorillakostüm durchs Bild. Etwa die Hälfte der Zuschauer bemerkte sie nicht.\n\nDas Ergebnis ist auf den ersten Blick kaum zu glauben, aber gut belegt. Im Alltag kann es gefährlich werden: Wer beim Autofahren telefoniert, übersieht leichter einen Radfahrer, obwohl er „eigentlich“ auf die Straße schaut. Der Effekt ist also nicht nur ein lustiger Laborbefund, sondern sicherheitsrelevant.\n\nGanz vermeiden lässt sich Unaufmerksamkeitsblindheit nicht – sie ist der Preis dafür, dass wir uns überhaupt konzentrieren können. Sie ist aber beeinflussbar: Wer weiß, dass seine Aufmerksamkeit begrenzt ist, legt das Handy beim Fahren weg und schaut beim Schlüsselsuchen lieber zweimal hin.',
        ["everyday hook // gündelik giriş // svakodnevni uvod", "experiment described // deney anlatıldı // opisan eksperiment", "three passive alternatives // üç edilgen alternatifi // tri alternative pasivu", "practical tip // pratik öneri // praktičan savjet"]),
    ],
  },
  10: {
    i: "Review: perception, memory and passive alternatives. // Tekrar: algı, bellek ve edilgen alternatifleri. // Ponavljanje: percepcija, pamćenje i alternative pasivu.",
    g: ['de-g-passive-alternatives', "Alternatives to the werden-passive: sich lassen + Inf., sein + zu + Inf., -bar/-lich adjectives, man, bekommen + Partizip II. // werden-edilgenine alternatifler. // Alternative pasivu s werden.",
      [['Die Daten sind nicht vergleichbar. – Die Daten lassen sich nicht vergleichen.', "The data are not comparable. – The data cannot be compared. // Veriler karşılaştırılabilir değil. // Podaci nisu uporedivi."]]],
    r: 'wahrnehmung taeuschung kognitiv verzerrung selektiv bestaetigungsfehler denkfehler ausblenden optische-taeuschung falsche-erinnerung formbar ablenkung abschweifen reizueberflutet psychoanalyse unbewusst',
    x: [
      I('sentence_transformation', 'Mit „sich lassen“: Die Ergebnisse können nicht verallgemeinert werden.', ['Die Ergebnisse lassen sich nicht verallgemeinern.']),
      I('sentence_transformation', 'Mit „sein + zu“: Die Wirkung kann kaum gemessen werden.', ['Die Wirkung ist kaum zu messen.']),
      I('sentence_transformation', 'Mit Adjektiv auf -bar: Das Experiment kann wiederholt werden.', ['Das Experiment ist wiederholbar.']),
      C('correct_sentence_selection', 'Welcher Satz ist eine Medialkonstruktion?', ['Das Buch verkauft sich gut.', 'Das Buch wird gut verkauft.', 'Man verkauft das Buch gut.'], 0),
      C('antonym_selection', 'Was ist das Gegenteil von „bewusst“?', ['unbewusst', 'selektiv', 'kognitiv'], 0),
    ],
  },
};
