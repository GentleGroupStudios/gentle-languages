const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Punishment, probation, rehabilitation: the vocabulary of criminal justice. // Ceza, denetimli serbestlik, topluma kazandırma. // Kazna, uslovna, resocijalizacija.",
    v: [
      n('Strafe', 'f', 'die Strafen', "punishment, sentence // ceza // kazna"),
      n('Freiheitsstrafe', 'f', 'die Freiheitsstrafen', "prison sentence // hapis cezası // kazna zatvora"),
      n('Geldstrafe', 'f', 'die Geldstrafen', "fine // para cezası // novčana kazna"),
      n('Bewährung', 'f', '(kein Plural)', "probation, suspended sentence // denetimli serbestlik, ertelenmiş ceza // uslovna kazna"),
      n('Resozialisierung', 'f', '(kein Plural)', "rehabilitation (of offenders) // topluma yeniden kazandırma // resocijalizacija"),
      n('Strafvollzug', 'm', '(kein Plural)', "penal system, execution of sentences // ceza infazı // izvršenje kazni"),
      n('Rückfallquote', 'f', 'die Rückfallquoten', "reoffending rate // suç tekrarı oranı // stopa povrata"),
      n('Täter-Opfer-Ausgleich', 'm', '(kein Plural)', "victim-offender mediation // fail-mağdur uzlaştırması // medijacija između počinioca i žrtve"),
    ],
    r: 'praevention',
    s: [
      s('Er wurde zu einer Freiheitsstrafe von einem Jahr auf Bewährung verurteilt.', "He was given a one-year suspended prison sentence. // Bir yıl ertelenmiş hapis cezasına çarptırıldı. // Osuđen je na godinu dana zatvora uslovno.", 'Bewährung'),
      s('Ziel des Strafvollzugs ist vor allem die Resozialisierung.', "The main aim of the penal system is rehabilitation. // Ceza infazının asıl amacı topluma yeniden kazandırmadır. // Glavni cilj izvršenja kazni je resocijalizacija.", 'Resozialisierung'),
    ],
    x: [
      M('definition_matching', [['die Bewährung', 'Strafe wird ausgesetzt, wenn der Täter sich an Auflagen hält'], ['die Resozialisierung', 'Wiedereingliederung von Straftätern in die Gesellschaft'], ['die Rückfallquote', 'Anteil der Täter, die erneut straffällig werden'], ['der Täter-Opfer-Ausgleich', 'Vermittlung zwischen Täter und Opfer zur Wiedergutmachung']]),
      K('word_categorization', [['Sanktionen', ['Geldstrafe', 'Freiheitsstrafe', 'Bewährung']], ['Ziele', ['Resozialisierung', 'Abschreckung', 'Schutz der Gesellschaft']]]),
      C('vocabulary_in_context', 'Die ___ ist bei Jugendlichen, die eine Ausbildung im Gefängnis machen, offenbar geringer.', ['Rückfallquote', 'Geldstrafe', 'Bewährung'], 0),
    ],
  },
  2: {
    i: "Reading: why do we punish? Theories of punishment. // Okuma: Neden cezalandırırız? Ceza kuramları. // Čitanje: zašto kažnjavamo? Teorije kazne.",
    v: [n('Vergeltung', 'f', '(kein Plural)', "retribution // misilleme, karşılık // odmazda|retribucija"), n('Abschreckung', 'f', '(kein Plural)', "deterrence // caydırıcılık // odvraćanje|zastrašivanje"), n('Generalprävention', 'f', '(kein Plural)', "general deterrence // genel önleme // generalna prevencija"), n('Spezialprävention', 'f', '(kein Plural)', "specific (individual) prevention // özel önleme // specijalna prevencija")],
    r: 'strafe resozialisierung',
    rd: rd('Wozu strafen wir?', 'academic', `
Dass Straftaten bestraft werden, erscheint selbstverständlich. Wozu genau aber? Die Rechtsphilosophie unterscheidet traditionell zwei Gruppen von Antworten.

Die sogenannten absoluten Straftheorien blicken zurück auf die Tat. Strafe ist hier Vergeltung: Wer Unrecht getan hat, verdient eine Strafe, die der Schwere seiner Schuld entspricht – unabhängig davon, ob sie in Zukunft etwas bewirkt. Prominente Vertreter dieser Sicht sind Immanuel Kant und Georg Wilhelm Friedrich Hegel. Die Stärke dieser Auffassung liegt insofern auf der Hand, als sie die Strafe an die Schuld bindet: Niemand darf härter bestraft werden, als er es verdient.

Die relativen Straftheorien blicken dagegen nach vorn. Strafe soll künftige Taten verhindern. Bei der Generalprävention geht es um die Allgemeinheit: Die Strafe soll andere abschrecken und das Vertrauen in die Geltung des Rechts stärken. Die Spezialprävention richtet sich auf den einzelnen Täter: Er soll abgeschreckt, die Gesellschaft vor ihm geschützt oder er selbst resozialisiert werden.

Das deutsche Recht verbindet diese Ansätze; man spricht von „Vereinigungstheorien“. Grundlage der Strafzumessung ist die Schuld des Täters, zugleich sollen präventive Gesichtspunkte berücksichtigt werden. Für den Strafvollzug gilt die Resozialisierung als zentrales Ziel.

In der öffentlichen Debatte prallen die Sichtweisen oft aufeinander. Nach spektakulären Verbrechen wird schnell eine härtere Bestrafung gefordert. Kriminologen weisen dagegen darauf hin, dass die Wahrscheinlichkeit, erwischt zu werden, stärker abschreckt als die Höhe der Strafe. Ob eine Gesellschaft eher vergelten oder eher vorbeugen will, ist letztlich auch eine Frage ihrer Werte.`,
      [['auf der Hand liegen', "to be obvious // apaçık olmak // biti očito"], ['die Strafzumessung', "sentencing // cezanın belirlenmesi // odmjeravanje kazne"], ['aufeinanderprallen', "to clash // çatışmak // sudariti se"], ['vorbeugen', "to prevent // önlemek // spriječiti"]],
      [
        q('main_idea', 'Was stellt der Text gegenüber?', ['rückblickende (absolute) und vorausblickende (relative) Begründungen der Strafe', 'deutsches und österreichisches Strafrecht', 'Geldstrafen und Freiheitsstrafen'], 0),
        q('specific_information', 'Worauf richtet sich die Spezialprävention?', ['auf den einzelnen Täter', 'auf die Allgemeinheit', 'auf das Opfer'], 0),
        q('mc_comprehension', 'Was schreckt laut Kriminologen stärker ab?', ['die Wahrscheinlichkeit, erwischt zu werden', 'die Höhe der Strafe', 'öffentliche Debatten'], 0),
        TF('Laut Text verbindet das deutsche Recht verschiedene Straftheorien.', true),
        q('contextual_vocabulary', '„Die Stärke liegt insofern auf der Hand, als sie die Strafe an die Schuld bindet“ bedeutet:', ['Die Stärke ist offensichtlich, und zwar in dem Punkt, dass die Strafe von der Schuld abhängt.', 'Die Strafe liegt in der Hand des Richters.', 'Die Theorie hat keine Stärke.'], 0),
      ]),
    x: [
      K('word_categorization', [['absolute Theorie (Blick zurück)', ['Vergeltung', 'gerechter Ausgleich für Schuld']], ['relative Theorie (Blick nach vorn)', ['Abschreckung', 'Resozialisierung', 'Schutz der Gesellschaft']]]),
    ],
  },
  3: {
    i: "Formal correlates: Das Urteil ist insofern bemerkenswert, als …; dahingehend, dass … // Resmî bağlantı öğeleri. // Formalni korelati.",
    g: ['de-g-correlates-advanced', "insofern … als (in so far as), dahingehend, dass (to the effect that), sich dessen bewusst sein, dass; derart …, dass. // insofern … als; dahingehend, dass. // insofern … als; dahingehend, dass.",
      [['Das Gericht entschied dahingehend, dass die Klägerin Anspruch auf Schadensersatz hat.', "The court ruled to the effect that the claimant is entitled to damages. // Mahkeme davacının tazminat hakkı olduğu yönünde karar verdi. // Sud je odlučio u tom smislu da tužiteljica ima pravo na naknadu štete."]]],
    v: [w('insofern … als', 'conjunction', "in so far as, in that // ... bakımından // utoliko … što", { id: 'insofern-als' }), w('dahingehend', 'adverb', "to the effect (that) // ... yönünde // u tom smislu"), w('derart', 'adverb', "to such an extent, so // o derece // toliko|u tolikoj mjeri")],
    x: [
      I('sentence_transformation', 'Mit „insofern … als“: Das Urteil ist wichtig, weil es zum ersten Mal digitale Beweise zulässt.', ['Das Urteil ist insofern wichtig, als es zum ersten Mal digitale Beweise zulässt.']),
      Z('multiple_blanks', 'Er war sich ___ bewusst, dass er gegen das Gesetz verstieß. Die Verhandlung zog sich ___ in die Länge, dass Zeugen ihre Aussagen vergaßen.', [['dessen', ['dessen', 'das', 'deren']], ['derart', ['derart', 'insofern', 'dahingehend']]]),
      I('sentence_transformation', 'Mit „dahingehend“: Das Gesetz wurde geändert. Jetzt müssen Opfer früher informiert werden.', ['Das Gesetz wurde dahingehend geändert, dass Opfer früher informiert werden müssen.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ungeachtet dessen, dass er gestanden hatte, blieb das Gericht skeptisch.', 'Ungeachtet das, dass er gestanden hatte, blieb das Gericht skeptisch.', 'Ungeachtet dessen er gestanden hatte, blieb das Gericht skeptisch.'], 0),
    ],
  },
  4: {
    i: "Listening: a court case – arguments of prosecution and defence (fictional trial). // Dinleme: bir dava – iddia ve savunma (kurgusal). // Slušanje: sudski postupak – tužilaštvo i odbrana (izmišljeno).",
    v: [n('Staatsanwältin', 'f', 'die Staatsanwältinnen', "public prosecutor (female) // savcı (kadın) // tužiteljica"), n('Verteidiger', 'm', 'die Verteidiger', "defence lawyer // savunma avukatı // branilac"), n('Plädoyer', 'n', 'die Plädoyers', "closing argument // son savunma, mütalaa // završna riječ"), n('Freispruch', 'm', 'die Freisprüche', "acquittal // beraat // oslobađajuća presuda"), w('im Zweifel für den Angeklagten', 'phrase', "in dubio pro reo (benefit of the doubt) // şüpheden sanık yararlanır // u sumnji u korist optuženog", { id: 'im-zweifel-fuer-den-angeklagten' })],
    r: 'beweis bewaehrung freiheitsstrafe',
    d: dl("Ein Prozess // Bir dava // Sudski postupak", "Closing arguments in a fictional trial: a young man is accused of having caused a cycling accident and left the scene. Names and facts are invented. // Kurgusal bir davada son sözler: genç bir adam bisiklet kazasına neden olup olay yerinden ayrılmakla suçlanıyor. // Završne riječi u izmišljenom postupku: mladić je optužen da je izazvao biciklističku nesreću i pobjegao.", [
      ['Staatsanwältin', 'Hohes Gericht, die Beweisaufnahme hat ergeben, dass der Angeklagte die Radfahrerin angefahren und sich anschließend vom Unfallort entfernt hat. Zwei Zeugen haben ihn erkannt. Wir beantragen eine Freiheitsstrafe von acht Monaten, ausgesetzt zur Bewährung.', "Your Honour, the taking of evidence has shown that the defendant hit the cyclist and then left the scene of the accident. Two witnesses recognised him. We request a prison sentence of eight months, suspended on probation. // Sayın mahkeme, delillerin incelenmesi sanığın bisikletli kadına çarptığını ve ardından olay yerinden uzaklaştığını göstermiştir. İki tanık onu tanıdı. Sekiz ay hapis cezası, denetimli serbestlik koşuluyla ertelenmesini talep ediyoruz. // Visoki sude, izvođenje dokaza pokazalo je da je optuženi udario biciklistkinju i zatim napustio mjesto nesreće. Dva svjedoka su ga prepoznala. Predlažemo kaznu zatvora od osam mjeseci, uslovno."],
      ['Verteidiger', 'Die Staatsanwaltschaft stützt sich insofern auf eine dünne Grundlage, als beide Zeugen den Fahrer nur von hinten und bei Dämmerung gesehen haben. Einer hat selbst eingeräumt, er sei sich nicht sicher.', "The prosecution relies on a thin basis in that both witnesses saw the driver only from behind and at dusk. One of them admitted himself that he wasn't sure. // Savcılık, her iki tanığın da sürücüyü yalnızca arkadan ve alacakaranlıkta görmüş olması bakımından zayıf bir temele dayanıyor. Biri emin olmadığını kendisi kabul etti. // Tužilaštvo se oslanja na tanku osnovu utoliko što su oba svjedoka vozača vidjela samo s leđa i u sumrak. Jedan je i sam priznao da nije siguran."],
      ['Verteidiger', 'Hinzu kommt: Das Auto meines Mandanten weist keinerlei Schäden auf. Es bleiben erhebliche Zweifel. Und im Zweifel gilt: für den Angeklagten. Ich beantrage Freispruch.', "In addition: my client's car shows no damage whatsoever. Considerable doubts remain. And in case of doubt: in favour of the defendant. I request an acquittal. // Buna ek olarak: Müvekkilimin aracında hiçbir hasar yok. Ciddi şüpheler sürüyor. Şüpheli durumda kural şudur: sanık lehine. Beraatini talep ediyorum. // Uz to: automobil mog klijenta nema nikakvih oštećenja. Ostaju znatne sumnje. A u sumnji vrijedi: u korist optuženog. Predlažem oslobađajuću presudu."],
      ['Richterin', 'Der Angeklagte hat das letzte Wort.', "The defendant has the last word. // Son söz sanığındır. // Optuženi ima posljednju riječ."],
      ['Angeklagter', 'Ich war es nicht. Es tut mir leid für die Frau, aber ich war an dem Abend gar nicht in der Stadt.', "It wasn't me. I'm sorry for the woman, but I wasn't even in town that evening. // Ben değildim. Kadın için üzgünüm ama o akşam şehirde bile değildim. // Nisam bio ja. Žao mi je žene, ali te večeri uopšte nisam bio u gradu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was beantragt die Staatsanwältin?', ['acht Monate Freiheitsstrafe auf Bewährung', 'Freispruch', 'eine Geldstrafe'], 0),
      C('dialogue_comprehension', 'Welche Argumente bringt der Verteidiger?', ['Die Zeugen haben den Fahrer nur von hinten bei Dämmerung gesehen, und das Auto hat keine Schäden.', 'Der Angeklagte hat gestanden.', 'Die Radfahrerin war schuld.'], 0),
      C('speaker_intention', 'Warum verwendet der Verteidiger „im Zweifel für den Angeklagten“?', ['Er erinnert an den Grundsatz, dass bei Zweifeln nicht verurteilt werden darf.', 'Er gibt zu, dass sein Mandant schuldig ist.', 'Er bittet um eine mildere Strafe.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Ich beantrage Freispruch.'], { audio: 'Ich beantrage Freispruch.' }),
    ],
  },
  5: {
    i: "Obligatory and optional es: Ich halte es für richtig, dass … / Dass …, halte ich für richtig. // Zorunlu ve isteğe bağlı es. // Obavezni i fakultativni es.",
    g: ['de-g-correlates-advanced', "es is required after many verbs when the clause follows (für richtig halten, schwerfallen, ablehnen) and disappears when the clause comes first. // es zorunluluğu ve düşmesi. // obaveznost i nestajanje es.",
      [['Es wird oft vergessen, dass auch Opfer Rechte im Verfahren haben.', "It is often forgotten that victims also have rights in the proceedings. // Mağdurların da yargılamada hakları olduğu sık sık unutulur. // Često se zaboravlja da i žrtve imaju prava u postupku."]]],
    v: [w('für richtig halten', 'phrase', "to consider right // doğru bulmak // smatrati ispravnim", { id: 'fuer-richtig-halten' }), w('dem Umstand geschuldet sein', 'phrase', "to be due to the fact // ... durumundan kaynaklanmak // biti posljedica činjenice", { id: 'dem-umstand-geschuldet' })],
    x: [
      I('sentence_transformation', 'Beginnen Sie mit dem dass-Satz: Es ist bedauerlich, dass das Verfahren eingestellt wurde.', ['Dass das Verfahren eingestellt wurde, ist bedauerlich.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ich finde es unfair, dass sie keinen Anwalt bekommen hat.', 'Ich finde unfair es, dass sie keinen Anwalt bekommen hat.', 'Dass sie keinen Anwalt bekommen hat, finde ich es unfair.'], 0),
      K('word_categorization', [['mit „es“ (Nebensatz folgt)', ['Ich halte es für falsch, dass …', 'Es fällt mir schwer, …', 'Er lehnt es ab, …']], ['ohne „es“', ['Ich glaube, dass …', 'Sie sagt, dass …', 'Dass …, halte ich für falsch.']]]),
      I('grammar_correction', 'Korrigieren Sie: Ich glaube es, dass das Urteil gerecht ist.', ['Ich glaube, dass das Urteil gerecht ist.']),
    ],
  },
  6: {
    i: "Dialogue: Is the boss allowed to do that? Data protection at work. // Diyalog: Patron bunu yapabilir mi? İş yerinde veri koruma. // Dijalog: Smije li šef to? Zaštita podataka na poslu.",
    v: [n('Einwilligung', 'f', 'die Einwilligungen', "consent // rıza, onay // pristanak"), w('Beschäftigtendaten', 'noun', "employee data (plural) // çalışan verileri // podaci zaposlenih", { id: 'beschaeftigtendaten' }), n('Datenschutzbeauftragte', 'f', 'die Datenschutzbeauftragten', "data protection officer (female) // veri koruma görevlisi // službenica za zaštitu podataka"), w('zweckgebunden', 'adjective', "purpose-bound // amaca bağlı // namjenski")],
    r: 'datenschutz ueberwachung betriebsrat',
    d: dl("Darf der Chef das? // Patron bunu yapabilir mi? // Smije li šef to?", "Two colleagues discuss a new tracking software at their (fictional) company. This is not legal advice. // İki iş arkadaşı (kurgusal) şirketlerindeki yeni takip yazılımını konuşuyor. Bu hukuki tavsiye değildir. // Dvoje kolega razgovaraju o novom softveru za praćenje u (izmišljenoj) firmi. Ovo nije pravni savjet.", [
      ['Lea', 'Hast du die Mail gesehen? Ab nächstem Monat soll eine Software erfassen, wie lange wir an welchen Programmen arbeiten. Darf der Chef das überhaupt?', "Have you seen the email? From next month software is supposed to record how long we work in which programs. Is the boss even allowed to do that? // E-postayı gördün mü? Gelecek aydan itibaren bir yazılım hangi programda ne kadar çalıştığımızı kaydedecekmiş. Patron bunu yapabilir mi ki? // Jesi li vidio mejl? Od sljedećeg mjeseca softver će bilježiti koliko dugo radimo u kojim programima. Smije li šef to uopšte?"],
      ['Kai', 'Ganz so einfach ist das nicht. Beschäftigtendaten dürfen nur zweckgebunden verarbeitet werden, und eine dauerhafte Leistungskontrolle ist in der Regel problematisch. Wenn es einen Betriebsrat gibt, muss er bei so etwas mitbestimmen.', "It's not that simple. Employee data may only be processed for specific purposes, and permanent performance monitoring is usually problematic. If there is a works council, it has to co-determine something like this. // O kadar basit değil. Çalışan verileri yalnızca belirli bir amaca bağlı olarak işlenebilir ve sürekli performans denetimi genellikle sorunludur. İşçi temsilciliği varsa böyle bir konuda söz hakkı vardır. // Nije baš tako jednostavno. Podaci zaposlenih smiju se obrađivati samo namjenski, a stalna kontrola učinka je u pravilu problematična. Ako postoji radničko vijeće, ono mora suodlučivati o tome."],
      ['Lea', 'Und wenn wir einfach eine Einwilligung unterschreiben sollen?', "And what if we're simply asked to sign a consent form? // Peki ya bizden sadece bir rıza beyanı imzalamamız istenirse? // A ako samo trebamo potpisati pristanak?"],
      ['Kai', 'Im Arbeitsverhältnis ist eine Einwilligung insofern heikel, als man ja abhängig ist. Freiwillig ist sie nur, wenn man ohne Nachteile Nein sagen kann. Ich würde erst mal die Datenschutzbeauftragte fragen.', "In an employment relationship consent is tricky in that you are dependent. It's only voluntary if you can say no without disadvantages. I'd ask the data protection officer first. // İş ilişkisinde rıza, bağımlı olunduğu için hassastır. Ancak dezavantaj yaşamadan hayır diyebiliyorsan gönüllüdür. Ben önce veri koruma görevlisine sorardım. // U radnom odnosu pristanak je škakljiv utoliko što si zavisan. Dobrovoljan je samo ako možeš reći ne bez posljedica. Ja bih prvo pitao službenicu za zaštitu podataka."],
      ['Lea', 'Gute Idee. Ich halte es nämlich für wichtig, dass wir das klären, bevor die Software läuft.', "Good idea. I think it's important that we clarify this before the software is running. // İyi fikir. Yazılım çalışmaya başlamadan bunu netleştirmemizi önemli buluyorum. // Dobra ideja. Smatram važnim da to razjasnimo prije nego što softver počne raditi."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist eine Einwilligung im Arbeitsverhältnis laut Kai heikel?', ['Beschäftigte sind abhängig und können oft nicht ohne Nachteile Nein sagen.', 'Weil man nichts unterschreiben darf.', 'Weil der Chef nicht lesen kann.'], 0),
      C('dialogue_comprehension', 'Wen will Kai zuerst fragen?', ['die Datenschutzbeauftragte', 'die Polizei', 'die Presse'], 0),
      W('formal_email', "Write a formal email (100–140 words) to the (fictional) data protection officer asking about the planned tracking software: what is recorded, for what purpose, how long data are stored, whether the works council was involved. Use at least two correlate constructions. // (Kurgusal) veri koruma görevlisine planlanan takip yazılımı hakkında resmî bir e-posta yazın (100–140 sözcük). // Napišite formalni mejl (100–140 riječi) službenici za zaštitu podataka.", 100, 140, ['formality', 'structure', 'grammar', 'task'],
        'Sehr geehrte Frau Dr. Wagner,\n\nwir haben erfahren, dass ab dem nächsten Monat eine Software eingeführt werden soll, die die Nutzung einzelner Programme erfasst. Ich halte es für wichtig, dass wir vorab einige Fragen klären.\n\nKönnten Sie mir bitte mitteilen, welche Daten genau erfasst werden und zu welchem Zweck dies geschieht? Mich interessiert außerdem, wie lange die Daten gespeichert werden und wer Zugriff darauf hat. Wurde der Betriebsrat in die Entscheidung einbezogen?\n\nDie Frage ist insofern dringend, als die Einführung bereits in wenigen Wochen geplant ist. Für eine kurze Rückmeldung wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\nLea Hoffmann',
        ["four questions // dört soru // četiri pitanja", "formal register // resmî üslup // formalni registar", "two correlates // iki bağlantı öğesi // dva korelata"]),
    ],
  },
  7: {
    i: "Human dignity and human rights: talking about human rights. // İnsan onuru ve insan hakları. // Ljudsko dostojanstvo i ljudska prava.",
    v: [
      n('Folterverbot', 'n', '(kein Plural)', "prohibition of torture // işkence yasağı // zabrana mučenja"),
      w('unveräußerlich', 'adjective', "inalienable // devredilemez // neotuđiv"),
      n('Diskriminierungsverbot', 'n', '(kein Plural)', "prohibition of discrimination // ayrımcılık yasağı // zabrana diskriminacije"),
      n('Rechtsweg', 'm', 'die Rechtswege', "legal recourse // yargı yolu // pravni put"),
      w('einklagbar', 'adjective', "enforceable in court // dava yoluyla talep edilebilir // utuživ"),
      n('Allgemeine Erklärung der Menschenrechte', 'f', '(kein Plural)', "Universal Declaration of Human Rights // İnsan Hakları Evrensel Beyannamesi // Univerzalna deklaracija o ljudskim pravima", { id: 'allgemeine-erklaerung-der-menschenrechte' }),
    ],
    r: 'menschenrechte menschenwuerde',
    s: [
      s('Die Allgemeine Erklärung der Menschenrechte wurde am 10. Dezember 1948 von der UN-Generalversammlung verabschiedet.', "The Universal Declaration of Human Rights was adopted by the UN General Assembly on 10 December 1948. // İnsan Hakları Evrensel Beyannamesi 10 Aralık 1948'de BM Genel Kurulu tarafından kabul edildi. // Univerzalnu deklaraciju o ljudskim pravima usvojila je Generalna skupština UN-a 10. decembra 1948.", 'Allgemeine Erklärung'),
      s('Menschenrechte gelten als unveräußerlich – niemand kann auf sie verzichten oder sie verkaufen.', "Human rights are considered inalienable – no one can renounce or sell them. // İnsan hakları devredilemez kabul edilir – kimse onlardan vazgeçemez ya da onları satamaz. // Ljudska prava smatraju se neotuđivim – niko ih se ne može odreći niti ih prodati.", 'unveräußerlich'),
    ],
    x: [
      M('definition_matching', [['unveräußerlich', 'kann nicht weggegeben oder verkauft werden'], ['einklagbar', 'kann vor Gericht durchgesetzt werden'], ['der Rechtsweg', 'Möglichkeit, ein Gericht anzurufen'], ['das Folterverbot', 'absolutes Verbot, Menschen zu quälen']]),
      C('vocabulary_in_context', 'Die Europäische Menschenrechtskonvention ist insofern besonders, als ihre Rechte vor einem Gericht ___ sind.', ['einklagbar', 'unveräußerlich', 'verfassungswidrig'], 0),
      P('answer_spoken_question', { q: 'Welches Menschenrecht halten Sie für besonders wichtig – und warum? Nutzen Sie eine Konstruktion mit „insofern … als“ oder „es … dass“.', model: 'Ich halte die Meinungsfreiheit für besonders wichtig. Sie ist insofern grundlegend, als ohne sie viele andere Rechte gar nicht eingefordert werden können: Wer Unrecht nicht benennen darf, kann sich auch nicht dagegen wehren. Trotzdem finde ich es richtig, dass sie Grenzen hat, etwa beim Schutz vor Verleumdung.' }),
    ],
  },
  8: {
    i: "Culture: lay judges in court – citizen participation in justice. // Kültür: mahkemede meslekten olmayan hâkimler. // Kultura: porotnici na sudu.",
    c: "Austria also has lay judges (Schöffen) and juries (Geschworene) for certain serious crimes; Germany has no jury system in the Anglo-American sense. // Avusturya'da da Schöffen ve belirli ağır suçlar için jüri vardır. // I Austrija ima porotnike, a za određena teška djela i porotu.",
    v: [n('Schöffin', 'f', 'die Schöffinnen', "lay judge (female) // meslekten olmayan hâkim (kadın) // porotnica|sutkinja porotnica"), n('Laienrichter', 'm', 'die Laienrichter', "lay judge // halk hâkimi // sudija porotnik"), n('Berufsrichter', 'm', 'die Berufsrichter', "professional judge // meslek hâkimi // profesionalni sudija"), n('Amtszeit', 'f', 'die Amtszeiten', "term of office // görev süresi // mandat")],
    rd: rd('Schöffen am Gericht', 'culture', `
In deutschen Strafprozessen urteilen nicht nur ausgebildete Juristinnen und Juristen. An vielen Verfahren nehmen auch Schöffinnen und Schöffen teil – Bürgerinnen und Bürger ohne juristische Ausbildung, die als ehrenamtliche Richter mitentscheiden. Bundesweit sind es mehrere Zehntausend.

Schöffen wirken etwa an Amtsgerichten im sogenannten Schöffengericht und an den großen Strafkammern der Landgerichte mit. Sie haben im Prozess grundsätzlich dasselbe Stimmrecht wie die Berufsrichter: Über Schuld und Strafe wird gemeinsam beraten und abgestimmt. Da für eine Verurteilung eine Zweidrittelmehrheit nötig ist, können die Schöffen in bestimmten Besetzungen eine Verurteilung sogar verhindern.

Gewählt werden Schöffen für eine Amtszeit von fünf Jahren. Bewerben können sich deutsche Staatsangehörige, die zu Beginn der Amtszeit mindestens 25 und höchstens 69 Jahre alt sind; bestimmte Berufsgruppen sind ausgeschlossen. Das Amt ist eine staatsbürgerliche Pflicht: Wer gewählt wird, kann es nur aus wichtigen Gründen ablehnen.

Die Idee dahinter: Die Rechtsprechung soll nicht allein Fachleuten überlassen bleiben, sondern auch das Rechtsempfinden der Bevölkerung einbeziehen und für Laien nachvollziehbar sein. Kritiker geben zu bedenken, dass Schöffen die Akten oft nicht kennen und sich stark an den Berufsrichtern orientieren. Befürworter halten dagegen, dass gerade ihr unverstellter Blick dazu beiträgt, dass Urteile verständlich begründet werden müssen.`,
      [['die Strafkammer', "criminal division (of a court) // ceza dairesi // krivično vijeće"], ['die Besetzung', "composition (of a court) // heyet yapısı // sastav"], ['das Rechtsempfinden', "sense of justice // adalet duygusu // osjećaj za pravdu"], ['unverstellt', "unbiased, undistorted // önyargısız // neiskrivljen"]],
      [
        q('main_idea', 'Was erklärt der Text?', ['die Rolle, Wahl und Bedeutung von Schöffen in deutschen Strafprozessen', 'die Ausbildung von Berufsrichtern', 'das amerikanische Jury-System'], 0),
        q('specific_information', 'Für wie lange werden Schöffen gewählt?', ['für fünf Jahre', 'für ein Jahr', 'auf Lebenszeit'], 0),
        q('mc_comprehension', 'Was kritisieren manche am Schöffenamt?', ['Schöffen kennen die Akten oft nicht und orientieren sich stark an den Berufsrichtern.', 'Schöffen sind zu streng.', 'Schöffen werden zu gut bezahlt.'], 0),
        TF('Laut Text kann jeder gewählte Schöffe das Amt ohne Begründung ablehnen.', false),
      ]),
    x: [
      W('open_question', "Would you like to be a lay judge? Answer in 70–100 words and give reasons. Use at least one correlate (es … dass, insofern … als). // Meslekten olmayan hâkim olmak ister miydiniz? 70–100 sözcük. // Biste li htjeli biti porotnik? 70–100 riječi.", 70, 100, ['task', 'grammar', 'coherence'],
        'Ich könnte mir gut vorstellen, Schöffin zu werden. Ich finde es wichtig, dass Bürgerinnen und Bürger an der Rechtsprechung beteiligt sind, weil Urteile dadurch nachvollziehbarer werden. Gleichzeitig hätte ich Respekt vor der Verantwortung: Das Amt ist insofern schwierig, als man über das Leben eines Menschen mitentscheidet. Ich würde mich deshalb gut vorbereiten und bei Unklarheiten nachfragen. Abschrecken würde mich eher der Zeitaufwand neben dem Beruf.',
        ["clear answer with reasons // gerekçeli net yanıt // jasan odgovor s razlozima", "correlate used // bağlantı öğesi kullanıldı // korišten korelat"]),
    ],
  },
  9: {
    i: "Writing: a legal-ethical essay on a controversy. // Yazma: hukuki-etik bir deneme. // Pisanje: pravno-etički esej.",
    g: ['de-g-correlates-advanced', "Essays on legal controversies use correlates to structure arguments: Es lässt sich nicht bestreiten, dass …; Das Argument greift insofern zu kurz, als … // Denemelerde bağlantı öğeleri argümanları yapılandırır. // Korelati strukturiraju argumente.",
      [['Das Argument greift insofern zu kurz, als es die Opfer völlig ausblendet.', "The argument falls short in that it completely ignores the victims. // Argüman, mağdurları tamamen görmezden gelmesi bakımından yetersiz kalıyor. // Argument je nedovoljan utoliko što potpuno zanemaruje žrtve."]]],
    v: [w('zu kurz greifen', 'phrase', "to fall short, be too simplistic // yetersiz kalmak // biti nedovoljan|prekratko zahvatiti", { id: 'zu-kurz-greifen' }), w('es lässt sich nicht bestreiten, dass', 'phrase', "it cannot be denied that // ... inkâr edilemez // ne može se poreći da", { id: 'es-laesst-sich-nicht-bestreiten' })],
    r: 'vergeltung abschreckung resozialisierung insofern-als dahingehend rueckfallquote',
    x: [
      W('essay', "Write an essay (230–280 words): 'Sollten Strafen für Jugendliche härter werden?' Present the arguments (deterrence, retribution, rehabilitation, reoffending), weigh them and conclude. Use at least four correlate constructions (es … dass, insofern … als, dahingehend, dessen, derart … dass). // 'Gençler için cezalar ağırlaştırılmalı mı?' konulu deneme (230–280 sözcük). En az dört bağlantı öğesi. // Esej (230–280 riječi): 'Treba li pooštriti kazne za maloljetnike?' Barem četiri korelata.", 230, 280, ['structure', 'coherence', 'grammar', 'vocabulary', 'task'],
        'Sollten Strafen für Jugendliche härter werden?\n\nNach Gewalttaten von Jugendlichen wird regelmäßig gefordert, das Jugendstrafrecht zu verschärfen. Es lässt sich nicht bestreiten, dass solche Taten Angst auslösen und die Opfer schwer belasten. Ob härtere Strafen jedoch die richtige Antwort sind, ist fraglich.\n\nBefürworter argumentieren vor allem mit Abschreckung und Gerechtigkeit: Wer schweres Unrecht begeht, solle unabhängig vom Alter angemessen bestraft werden. Zudem würde ein milderes Strafmaß den Opfern signalisieren, ihr Leid zähle weniger.\n\nDieses Argument greift allerdings insofern zu kurz, als es die besondere Situation Jugendlicher ausblendet. Ihre Persönlichkeit ist noch in Entwicklung; sie sind daher in besonderem Maße beeinflussbar – im Guten wie im Schlechten. Kriminologen weisen zudem darauf hin, dass die Wahrscheinlichkeit, erwischt zu werden, stärker abschreckt als die Höhe der Strafe. Lange Haftstrafen können Jugendliche derart prägen, dass sie nach der Entlassung eher wieder straffällig werden.\n\nDas Jugendstrafrecht ist deshalb dahingehend angelegt, dass Erziehung und Resozialisierung im Vordergrund stehen. Das bedeutet nicht, Taten folgenlos zu lassen: Schnelle Verfahren, Täter-Opfer-Ausgleich und verbindliche Auflagen können sehr spürbar sein.\n\nIch bin mir dessen bewusst, dass diese Position nach schweren Taten unpopulär sein kann. Dennoch halte ich es für überzeugender, auf schnelle, konsequente und erzieherische Reaktionen zu setzen statt auf längere Strafen. Am Ende dient es auch den künftigen potenziellen Opfern, wenn junge Täter nicht wieder straffällig werden.',
        ["arguments for and against // lehte ve aleyhte argümanlar // argumenti za i protiv", "weighing // tartma // odvagivanje", "four correlates // dört bağlantı öğesi // četiri korelata", "clear conclusion // net sonuç // jasan zaključak"]),
    ],
  },
  10: {
    i: "Review: law and society II and correlates. // Tekrar: hukuk ve toplum II ve bağlantı öğeleri. // Ponavljanje: pravo i društvo II i korelati.",
    g: ['de-g-correlates-darauf-dass', "Prepositional correlates: darauf, dass …; daran, dass …; davon, dass … announce a clause after verbs with prepositions. // Edatlı bağlantı öğeleri. // Prijedložni korelati.",
      [['Es kommt darauf an, ob das Gericht die Zeugen für glaubwürdig hält.', "It depends on whether the court considers the witnesses credible. // Mahkemenin tanıkları güvenilir bulup bulmadığına bağlı. // Zavisi od toga smatra li sud svjedoke vjerodostojnim."]]],
    r: 'bewaehrung resozialisierung strafvollzug rueckfallquote vergeltung abschreckung insofern-als dahingehend derart plaedoyer freispruch einwilligung zweckgebunden unveraeusserlich einklagbar schoeffin',
    x: [
      Z('multiple_blanks', 'Das liegt ___, dass die Beweise nicht ausreichen. Wir bestehen ___, dass die Akte offengelegt wird.', [['daran', ['daran', 'darauf', 'davon']], ['darauf', ['darauf', 'daran', 'dafür']]]),
      I('sentence_transformation', 'Mit „insofern … als“: Der Fall ist ungewöhnlich, weil die Täterin selbst Richterin war.', ['Der Fall ist insofern ungewöhnlich, als die Täterin selbst Richterin war.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Dass der Prozess so lange dauerte, halte ich für unzumutbar.', 'Dass der Prozess so lange dauerte, halte ich es für unzumutbar.', 'Ich halte für unzumutbar es, dass der Prozess so lange dauerte.'], 0),
      M('definition_matching', [['der Freispruch', 'Urteil: nicht schuldig'], ['das Plädoyer', 'Schlussvortrag im Prozess'], ['die Schöffin', 'ehrenamtliche Richterin'], ['zweckgebunden', 'nur für einen bestimmten Zweck']]),
      C('multiple_choice_translation', "probation, suspended sentence // ertelenmiş ceza // uslovna kazna", ['die Bewährung', 'die Bewerbung', 'die Bewahrung'], 0),
    ],
  },
};
