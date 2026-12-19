const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "School types and qualifications in Germany. // Almanya'da okul türleri ve diplomalar. // Vrste škola i kvalifikacije u Njemačkoj.",
    v: [
      n('Gesamtschule', 'f', 'die Gesamtschulen', "comprehensive school // birleşik okul // integrisana srednja škola"),
      n('Realschule', 'f', 'die Realschulen', "intermediate secondary school // ortaokul türü (Realschule) // realna škola (srednji nivo)"),
      n('Hauptschule', 'f', 'die Hauptschulen', "lower secondary school // temel ortaokul (Hauptschule) // osnovna srednja škola (Hauptschule)"),
      n('Schulabschluss', 'm', 'die Schulabschlüsse', "school-leaving qualification // okul diploması // završna školska diploma"),
      n('Mittlere Reife', 'f', '(kein Plural)', "intermediate school certificate (after year 10) // orta olgunluk diploması (10. sınıf) // srednja zrelost (nakon 10. razreda)", { id: 'mittlere-reife' }),
      n('Schulpflicht', 'f', '(kein Plural)', "compulsory schooling // zorunlu eğitim // obavezno školovanje"),
      n('Oberstufe', 'f', 'die Oberstufen', "upper school (last years before Abitur) // lise son sınıflar // viši razredi gimnazije"),
      n('Bildungsweg', 'm', 'die Bildungswege', "educational path // eğitim yolu // obrazovni put"),
      w('schulpflichtig', 'adjective', "of school age, subject to compulsory schooling // okul çağında // školski obveznik"),
      n('Kultusministerium', 'n', 'die Kultusministerien', "ministry of education (of a German state) // (eyalet) eğitim bakanlığı // ministarstvo obrazovanja (savezne pokrajine)"),
    ],
    r: 'grundschule gymnasium abitur zeugnis',
    s: [
      s('Bildung ist in Deutschland Ländersache, deshalb unterscheiden sich die Schulsysteme von Bundesland zu Bundesland.', "Education is a matter for the states in Germany, so school systems differ from state to state. // Almanya'da eğitim eyaletlerin işidir, bu yüzden okul sistemleri eyaletten eyalete farklılık gösterir. // Obrazovanje je u Njemačkoj stvar pokrajina, zato se školski sistemi razlikuju od pokrajine do pokrajine.", 'Ländersache'),
      s('Auf dem zweiten Bildungsweg kann man das Abitur auch noch als Erwachsener nachholen.', "Through 'second-chance education' you can still get your Abitur as an adult. // İkinci eğitim yoluyla Abitur'u yetişkinken de tamamlayabilirsiniz. // Drugim obrazovnim putem i kao odrasla osoba možete naknadno položiti Abitur.", 'Bildungsweg'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie einen typischen Weg zum Abitur.', 'Kindergarten || Grundschule || Gymnasium (Unterstufe und Mittelstufe) || Oberstufe || Abitur', { unit: 'sentence' }),
      M('definition_matching', [['die Mittlere Reife', 'Abschluss meist nach der 10. Klasse'], ['die Gesamtschule', 'Schule, die verschiedene Abschlüsse unter einem Dach anbietet'], ['die Schulpflicht', 'Kinder müssen zur Schule gehen.'], ['das Kultusministerium', 'Es ist in einem Bundesland für Schulen zuständig.']]),
      C('vocabulary_in_context', 'Wer nach der Schule direkt arbeiten musste, kann den Abschluss auf dem zweiten ___ nachholen.', ['Bildungsweg', 'Schulabschluss', 'Kultusministerium'], 0),
    ],
  },
  2: {
    i: "Decided at the age of ten? A critical article on early school tracking. // On yaşında karar mı? Erken okul ayrımı üzerine eleştirel bir makale. // Odlučeno s deset godina? Kritički članak o ranom razvrstavanju u škole.",
    v: [n('Übergang', 'm', 'die Übergänge', "transition // geçiş // prelaz"), n('Durchlässigkeit', 'f', '(kein Plural)', "permeability (being able to switch tracks) // geçirgenlik (okul türleri arasında geçiş) // propusnost (mogućnost prelaska)"), w('folgenreich', 'adjective', "momentous, with far-reaching consequences // sonuçları ağır // dalekosežan|sudbonosan")],
    r: 'empfehlung chancengleichheit hauptschule realschule gesamtschule',
    rd: rd('Mit zehn schon entschieden?', 'article', `
In den meisten Bundesländern endet die Grundschule nach der vierten Klasse; in Berlin und Brandenburg dauert sie in der Regel sechs Jahre. Danach steht für viele Familien eine folgenreiche Entscheidung an: Auf welche weiterführende Schule soll das Kind gehen? Die Lehrkräfte geben dazu eine Empfehlung ab, die je nach Bundesland mehr oder weniger verbindlich ist.

Kritiker halten diese frühe Aufteilung für problematisch. Mit zehn Jahren, so ihr Argument, lasse sich kaum zuverlässig vorhersagen, wie sich ein Kind entwickeln wird. Kinder, die spät aufblühen, oder solche, die zu Hause weniger Unterstützung bekommen, hätten dadurch schlechtere Chancen. Internationale Vergleichsstudien wie PISA haben wiederholt gezeigt, dass in Deutschland der Schulerfolg stark mit der sozialen Herkunft zusammenhängt.

Befürworter des gegliederten Systems halten dagegen, dass Kinder in leistungsähnlichen Gruppen gezielter gefördert werden können. Außerdem sei das System durchlässiger geworden: Wer auf der Realschule gute Noten hat, kann später in die Oberstufe wechseln und das Abitur machen. Auch über eine Berufsausbildung stehen viele Wege bis hin zum Studium offen.

Einige Bundesländer haben die Zahl der Schulformen inzwischen reduziert und Hauptschule und Realschule zusammengelegt. Ob das System dadurch gerechter wird, ist umstritten. Einig sind sich die meisten nur darin, dass keine Entscheidung mit zehn Jahren endgültig sein sollte.`,
      [['weiterführend', "secondary (school) // ortaöğretim // srednji (škola)"], ['aufblühen', "to blossom // gelişmek, açılmak // procvjetati"], ['gegliedert', "structured, tiered // kademeli, bölümlenmiş // raščlanjen|višestepeni"], ['leistungsähnlich', "of similar ability // benzer başarı düzeyinde // sličnih postignuća"], ['zusammenlegen', "to merge // birleştirmek // spojiti"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Kritik und Verteidigung der frühen Aufteilung auf verschiedene Schulformen', 'um die Ferien in verschiedenen Bundesländern', 'um Universitäten'], 0),
        q('specific_information', 'Wie lange dauert die Grundschule in Berlin in der Regel?', ['sechs Jahre', 'vier Jahre', 'zehn Jahre'], 0),
        q('mc_comprehension', 'Was haben Studien wie PISA laut Text gezeigt?', ['Der Schulerfolg hängt in Deutschland stark von der sozialen Herkunft ab.', 'Deutsche Schüler sind die besten der Welt.', 'Die Grundschule ist zu lang.'], 0),
        q('mc_comprehension', 'Welches Argument nennen die Befürworter?', ['Kinder können in ähnlichen Leistungsgruppen gezielter gefördert werden.', 'Kinder sollen so früh wie möglich arbeiten.', 'Die Empfehlung ist immer richtig.'], 0),
        TF('Laut Text kann man von der Realschule nie mehr zum Abitur wechseln.', false),
      ]),
    x: [
      W('open_question', "At what age were students divided into different school types in your country of origin? What do you think of early tracking? (60–80 words) // Menşe ülkenizde öğrenciler hangi yaşta farklı okul türlerine ayrılıyordu? Erken ayrım hakkında ne düşünüyorsunuz? (60–80 sözcük) // S koliko godina su se učenici u vašoj zemlji porijekla razvrstavali u različite vrste škola? Šta mislite o ranom razvrstavanju? (60–80 riječi)", 60, 80, ['task', 'coherence', 'grammar'],
        'In Bosnien und Herzegowina gehen alle Kinder neun Jahre gemeinsam in die Grundschule. Erst danach entscheidet man sich zum Beispiel für ein Gymnasium oder eine Berufsschule. Ich finde das sinnvoller als die frühe Aufteilung in Deutschland, weil man mit vierzehn oder fünfzehn schon besser weiß, was man kann und will. Allerdings verstehe ich auch, dass leistungsstarke Kinder in gemischten Klassen manchmal unterfordert sind.', []),
    ],
  },
  3: {
    i: "Adjectives expressing absence or abundance: -los, -reich, -voll, -frei, -arm, un-. // Yokluk ya da bolluk bildiren sıfatlar. // Pridjevi koji izražavaju odsustvo ili obilje.",
    g: ['de-g-word-formation-adjectives', "-los/-frei/-arm = without/little; -reich/-voll = with a lot; un- = negation. // -los/-frei/-arm = -sız/az; -reich/-voll = çok, dolu; un- = olumsuzluk. // -los/-frei/-arm = bez/malo; -reich/-voll = s mnogo, pun; un- = negacija.",
      [['Der erste Versuch war erfolglos, der zweite erfolgreich.', "The first attempt was unsuccessful, the second successful. // İlk deneme başarısız, ikincisi başarılıydı. // Prvi pokušaj je bio neuspješan, drugi uspješan."]]],
    v: [w('abwechslungsreich', 'adjective', "varied // çeşitli, renkli // raznolik"), w('anspruchsvoll', 'adjective', "demanding // zorlu, talepkâr // zahtjevan"), w('barrierefrei', 'adjective', "barrier-free, accessible // engelsiz // bez barijera|pristupačan")],
    s: [
      s('Der Unterricht war anspruchsvoll, aber dank der vielen Projekte nie eintönig, sondern sehr abwechslungsreich.', "The lessons were demanding, but thanks to the many projects never monotonous – rather, very varied. // Dersler zorluydu ama birçok proje sayesinde asla tekdüze değil, aksine çok çeşitliydi. // Nastava je bila zahtjevna, ali zahvaljujući mnogim projektima nikad monotona, nego vrlo raznolika.", 'abwechslungsreich'),
    ],
    x: [
      M('word_matching', [['ohne Hoffnung', 'hoffnungslos'], ['mit viel Sinn', 'sinnvoll'], ['ohne Barrieren', 'barrierefrei'], ['mit wenig Kalorien', 'kalorienarm']]),
      Z('affix_exercise', 'Die neue Schule ist barriere___, die Mensa bietet abwechslungs___ Essen, und die Beratung ist kosten___.', [['frei', ['frei', 'voll', 'reich']], ['reiches', ['reiches', 'loses', 'volles']], ['los', ['los', 'reich', 'arm']]]),
      I('write_word', 'Das Gegenteil von „erfolgreich“:', ['erfolglos']),
      C('vocabulary_in_context', 'Die Prüfung war sehr ___ – viele haben bis spät in die Nacht gelernt.', ['anspruchsvoll', 'barrierefrei', 'erfolglos'], 0),
    ],
  },
  4: {
    i: "Distinguishing suffix meanings: kindisch vs. kindlich, -ig vs. -lich. // Ek anlamlarını ayırt etmek: kindisch – kindlich, -ig – -lich. // Razlikovanje značenja sufiksa: kindisch – kindlich, -ig – -lich.",
    g: ['de-g-word-formation-adjectives', "-isch often negative for people (kindisch = childish), -lich neutral (kindlich = childlike). -ig = duration (zweistündig), -lich = repetition (zweistündlich). // -isch insanlar için çoğu zaman olumsuz, -lich nötr. -ig = süre, -lich = tekrar. // -isch kod ljudi često negativno, -lich neutralno. -ig = trajanje, -lich = ponavljanje.",
      [['Sie hat eine kindliche Freude an Experimenten.', "She takes a childlike delight in experiments. // Deneylere çocuksu bir sevinç duyuyor. // Ima dječiju radost prema eksperimentima."], ['Hör auf, dich so kindisch zu benehmen!', "Stop behaving so childishly! // Bu kadar çocukça davranmayı bırak! // Prestani se ponašati tako djetinjasto!"]]],
    v: [w('kindisch', 'adjective', "childish // çocukça // djetinjast"), w('kindlich', 'adjective', "childlike, child's // çocuksu, çocuğa özgü // dječiji|nalik djetetu"), w('halbjährlich', 'adjective', "half-yearly, every six months // altı ayda bir // polugodišnji|svakih šest mjeseci")],
    s: [
      s('Das Zeugnis gibt es halbjährlich, die Abschlussprüfung ist vierstündig.', "Reports are given every six months; the final exam lasts four hours. // Karne altı ayda bir verilir, bitirme sınavı dört saat sürer. // Svjedočanstvo se dobija svakih šest mjeseci, završni ispit traje četiri sata.", 'halbjährlich'),
    ],
    x: [
      C('correct_sentence_selection', 'Welcher Satz ist kritisch gemeint?', ['Die Diskussion im Elternrat war völlig kindisch.', 'Das Buch ist in einer kindlichen Sprache geschrieben.', 'Die kindliche Neugier ist wichtig fürs Lernen.'], 0),
      K('word_categorization', [['Dauer (-ig)', ['eine dreistündige Prüfung', 'ein zweijähriger Kurs']], ['Wiederholung (-lich)', ['dreistündlich eine Tablette', 'jährlich ein Elternabend']]]),
      Z('fill_blank', 'Der Kurs ist zwei___ und findet wöchent___ statt.', [['jährig', ['jährig', 'jährlich', 'jahrlos']], ['lich', ['lich', 'ig', 'isch']]]),
      C('synonym_selection', 'Welches Wort ist ein Synonym für „fehlerhaft“?', ['mit Fehlern', 'ohne Fehler', 'fehlerfrei'], 0),
    ],
  },
  5: {
    i: "Dual vocational training: understanding an explanation. // İkili mesleki eğitim: bir açıklamayı anlamak. // Dualno stručno obrazovanje: razumijevanje objašnjenja.",
    v: [n('Ausbildungsbetrieb', 'm', 'die Ausbildungsbetriebe', "training company // eğitim veren işletme // firma u kojoj se obavlja obuka"), n('Ausbildungsvergütung', 'f', 'die Ausbildungsvergütungen', "trainee pay // çırak ücreti // naknada za učenike na praksi"), n('Gesellenprüfung', 'f', 'die Gesellenprüfungen', "journeyman's examination // kalfalık sınavı // kalfenski ispit")],
    r: 'ausbildung berufsschule azubi',
    d: dl("Die duale Ausbildung // İkili mesleki eğitim // Dualno obrazovanje", "A careers adviser explains the dual system to a group of newly arrived young adults. // Bir kariyer danışmanı yeni gelmiş genç yetişkinlerden oluşan bir gruba ikili sistemi anlatıyor. // Savjetnica za karijeru objašnjava dualni sistem grupi novopridošlih mladih.", [
      ['Beraterin', 'Viele von Ihnen kennen aus ihrer Heimat vor allem den Weg über die Universität. In Deutschland lernt ein großer Teil der jungen Menschen einen Beruf in der dualen Ausbildung.', "Many of you know mainly the university route from your home countries. In Germany a large proportion of young people learn a trade through dual vocational training. // Birçoğunuz ülkenizden özellikle üniversite yolunu biliyorsunuz. Almanya'da gençlerin büyük bir kısmı ikili mesleki eğitimle bir meslek öğreniyor. // Mnogi od vas iz domovine poznaju uglavnom put preko univerziteta. U Njemačkoj velik dio mladih uči zanimanje kroz dualno obrazovanje."],
      ['Teilnehmer', 'Was bedeutet „dual“?', "What does 'dual' mean? // 'İkili' ne demek? // Šta znači 'dualno'?"],
      ['Beraterin', 'Dass man an zwei Orten lernt: Den größten Teil der Zeit arbeiten Sie im Ausbildungsbetrieb und lernen die Praxis. An ein bis zwei Tagen pro Woche oder in Blöcken gehen Sie in die Berufsschule und lernen die Theorie.', "That you learn in two places: most of the time you work at the training company and learn the practice. On one or two days a week, or in blocks, you go to vocational school and learn the theory. // İki yerde öğrenmeniz: Zamanın çoğunda eğitim veren işletmede çalışıp pratiği öğrenirsiniz. Haftada bir iki gün ya da bloklar halinde meslek okuluna gidip teoriyi öğrenirsiniz. // Da se uči na dva mjesta: većinu vremena radite u firmi i učite praksu. Jedan do dva dana sedmično ili u blokovima idete u stručnu školu i učite teoriju."],
      ['Teilnehmerin', 'Und bekommt man dafür Geld?', "And do you get paid for it? // Peki bunun için para alınıyor mu? // A dobija li se za to novac?"],
      ['Beraterin', 'Ja, eine Ausbildungsvergütung. Wie hoch sie ist, hängt vom Beruf und vom Betrieb ab. Je nach Beruf dauert die Ausbildung meist zwei bis dreieinhalb Jahre und endet mit einer Prüfung, im Handwerk zum Beispiel mit der Gesellenprüfung.', "Yes, trainee pay. How much depends on the trade and the company. Depending on the trade, training usually lasts two to three and a half years and ends with an exam – in the crafts, for example, with the journeyman's examination. // Evet, çırak ücreti. Ne kadar olduğu mesleğe ve işletmeye bağlı. Mesleğe göre eğitim çoğunlukla iki ila üç buçuk yıl sürer ve bir sınavla biter, zanaatlarda örneğin kalfalık sınavıyla. // Da, naknada za učenike. Koliko iznosi, zavisi od zanimanja i firme. Zavisno od zanimanja, obuka obično traje dvije do tri i po godine i završava se ispitom, u zanatstvu npr. kalfenskim ispitom."],
      ['Teilnehmer', 'Kann man danach noch studieren?', "Can you still study afterwards? // Sonrasında üniversite okunabilir mi? // Može li se poslije još studirati?"],
      ['Beraterin', 'Durchaus. Mit Berufserfahrung oder einer Meisterprüfung ist in vielen Fällen ein Studium möglich – das System ist durchlässiger, als viele glauben.', "Certainly. With work experience or a master craftsman's exam, studying is possible in many cases – the system is more flexible than many think. // Elbette. İş deneyimi ya da ustalık sınavıyla birçok durumda üniversite mümkündür – sistem pek çok kişinin sandığından daha geçirgen. // Svakako. S radnim iskustvom ili majstorskim ispitom studij je u mnogim slučajevima moguć – sistem je propusniji nego što mnogi misle."],
    ]),
    x: [
      C('extended_listening', 'Was bedeutet „dual“ in diesem Zusammenhang?', ['Man lernt im Betrieb und in der Berufsschule.', 'Man lernt zwei Berufe gleichzeitig.', 'Man hat zwei Lehrer.'], 0),
      C('extended_listening', 'Wovon hängt die Höhe der Ausbildungsvergütung ab?', ['vom Beruf und vom Betrieb', 'vom Alter der Azubis', 'von der Note im Abitur'], 0),
      C('listen_select', 'Wie lange dauert eine Ausbildung meist?', ['zwei bis dreieinhalb Jahre', 'sechs Monate', 'fünf bis sechs Jahre'], 0),
      C('dialogue_comprehension', 'Was sagt die Beraterin über ein späteres Studium?', ['Es ist mit Berufserfahrung oder Meisterprüfung oft möglich.', 'Es ist nie möglich.', 'Man muss sofort danach studieren.'], 0),
    ],
  },
  6: {
    i: "Parent-teacher meeting: discussing a child's progress. // Veli-öğretmen görüşmesi: bir çocuğun gelişimini konuşmak. // Roditeljski sastanak: razgovor o napretku djeteta.",
    v: [n('Elternsprechtag', 'm', 'die Elternsprechtage', "parents' evening, parent-teacher day // veli toplantısı günü // dan otvorenih vrata za roditelje"), w('unaufmerksam', 'adjective', "inattentive // dikkatsiz // nepažljiv"), n('Leistungsdruck', 'm', '(kein Plural)', "pressure to perform // başarı baskısı // pritisak za uspjehom")],
    r: 'note zeugnis foerderung empfehlung',
    d: dl("Elternsprechtag // Veli toplantısı // Roditeljski sastanak", "Mr Hadžić talks to his son Emir's class teacher, Frau Lorenz (year 4). // Bay Hadžić, oğlu Emir'in sınıf öğretmeni Bayan Lorenz ile konuşuyor (4. sınıf). // Gospodin Hadžić razgovara s Emirovom razrednicom, gđom Lorenz (4. razred).", [
      ['Frau Lorenz', 'Schön, dass Sie da sind, Herr Hadžić. Emir ist ein aufgeweckter Junge, in Mathe ist er einer der Besten. Im Deutschunterricht ist er allerdings oft unaufmerksam.', "Nice that you're here, Mr Hadžić. Emir is a bright boy; in maths he's one of the best. In German lessons, however, he's often inattentive. // Geldiğiniz için teşekkürler Bay Hadžić. Emir zeki bir çocuk, matematikte en iyilerden biri. Ancak Almanca derslerinde çoğu zaman dikkatsiz. // Lijepo što ste došli, gospodine Hadžić. Emir je bistar dječak, u matematici je jedan od najboljih. Na časovima njemačkog je, međutim, često nepažljiv."],
      ['Herr Hadžić', 'Das überrascht mich nicht. Zu Hause sprechen wir hauptsächlich Bosnisch. Glauben Sie, dass es für das Gymnasium reicht? Die Empfehlung ist ja bald.', "That doesn't surprise me. At home we mainly speak Bosnian. Do you think it's enough for the Gymnasium? The recommendation is coming up soon. // Bu beni şaşırtmıyor. Evde çoğunlukla Boşnakça konuşuyoruz. Sizce Gymnasium için yeterli mi? Tavsiye yakında. // To me ne iznenađuje. Kod kuće uglavnom govorimo bosanski. Mislite li da je dovoljno za gimnaziju? Preporuka je uskoro."],
      ['Frau Lorenz', 'Ehrlich gesagt bin ich noch unentschlossen. Seine Mathe-Noten sprechen dafür, beim Lesen hat er Lücken. Aber das Bosnische ist kein Nachteil – im Gegenteil. Mehrsprachige Kinder holen oft schnell auf.', "Honestly, I'm still undecided. His maths marks speak in favour, but he has gaps in reading. But Bosnian isn't a disadvantage – on the contrary. Multilingual children often catch up quickly. // Açıkçası henüz kararsızım. Matematik notları lehine, okumada eksikleri var. Ama Boşnakça bir dezavantaj değil – aksine. Çok dilli çocuklar çoğu zaman hızla açığı kapatır. // Iskreno, još nisam odlučila. Njegove ocjene iz matematike govore u prilog, ali kod čitanja ima praznine. Ali bosanski nije nedostatak – naprotiv. Višejezična djeca često brzo nadoknade."],
      ['Herr Hadžić', 'Was können wir zu Hause tun? Ich will ihn aber auch nicht unter Leistungsdruck setzen.', "What can we do at home? But I don't want to put him under pressure to perform. // Evde ne yapabiliriz? Ama onu başarı baskısı altına da sokmak istemiyorum. // Šta možemo raditi kod kuće? Ali ne želim ga ni stavljati pod pritisak."],
      ['Frau Lorenz', 'Das ist auch nicht nötig. Lesen Sie gemeinsam – gern auch auf Bosnisch, Hauptsache, er liest regelmäßig. Und die Schule bietet eine kostenlose Leseförderung an. Wir sehen uns in zwei Monaten wieder und entscheiden dann gemeinsam.', "That's not necessary either. Read together – Bosnian is fine too, the main thing is that he reads regularly. And the school offers free reading support. We'll meet again in two months and decide together then. // Buna gerek de yok. Birlikte okuyun – Boşnakça da olabilir, önemli olan düzenli okuması. Okul ayrıca ücretsiz okuma desteği sunuyor. İki ay sonra tekrar görüşür, birlikte karar veririz. // Nije ni potrebno. Čitajte zajedno – može i na bosanskom, glavno je da redovno čita. A škola nudi i besplatnu podršku za čitanje. Vidimo se ponovo za dva mjeseca i onda zajedno odlučujemo."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wo hat Emir Schwierigkeiten?', ['beim Lesen bzw. im Deutschunterricht', 'in Mathematik', 'im Sport'], 0),
      C('dialogue_comprehension', 'Was rät Frau Lorenz?', ['regelmäßig gemeinsam lesen, auch auf Bosnisch, und die Leseförderung nutzen', 'zu Hause nur noch Deutsch sprechen', 'Nachhilfe in Mathe nehmen'], 0),
      C('speaker_intention', 'Warum sagt Frau Lorenz „im Gegenteil“?', ['Sie betont, dass Mehrsprachigkeit ein Vorteil sein kann.', 'Sie widerspricht sich selbst.', 'Sie meint, Emir solle Bosnisch vergessen.'], 0),
      R('roleplay', "You are a parent at a parent-teacher meeting. Ask about your daughter's progress and how you can support her. // Bir veli toplantısındasınız. Kızınızın gelişimini ve onu nasıl destekleyebileceğinizi sorun. // Vi ste roditelj na roditeljskom sastanku. Pitajte o napretku kćerke i kako je možete podržati.", [
        ['Lehrerin', 'Lina arbeitet im Unterricht gut mit, aber ihre Hausaufgaben sind oft unvollständig.', "Lina participates well in class, but her homework is often incomplete. // Lina derste iyi katılıyor ama ödevleri çoğu zaman eksik. // Lina dobro učestvuje na času, ali joj je domaća zadaća često nepotpuna."],
        { learner: true, speaker: 'Sie', t: 'Danke für die Rückmeldung. Liegt das daran, dass sie die Aufgaben nicht versteht, oder ist sie eher unkonzentriert?' },
        ['Lehrerin', 'Ich glaube, sie unterschätzt den Umfang und fängt zu spät an.', "I think she underestimates the amount and starts too late. // Sanırım işin kapsamını hafife alıyor ve geç başlıyor. // Mislim da potcjenjuje obim i prekasno počinje."],
        { learner: true, speaker: 'Sie', t: 'Dann sollten wir zu Hause feste Zeiten einführen. Könnten Sie mir Bescheid geben, wenn es sich nicht verbessert?' },
      ]),
    ],
  },
  7: {
    i: "Educational equity: talking about access to education. // Eğitimde fırsat eşitliği: eğitime erişim hakkında konuşmak. // Obrazovna pravednost: govor o pristupu obrazovanju.",
    v: [
      n('Bildungsgerechtigkeit', 'f', '(kein Plural)', "educational equity // eğitimde adalet // obrazovna pravednost"),
      n('Herkunft', 'f', '(kein Plural)', "origin, background // köken // porijeklo"),
      w('bildungsfern', 'adjective', "educationally disadvantaged (with little formal education) // eğitimden uzak // obrazovno zapostavljen", { n: "Often criticized as stigmatizing; alternative: aus nicht-akademischen Familien. // Damgalayıcı olduğu için eleştirilir. // Često kritikovan kao stigmatizirajući." }),
      vb('benachteiligen', 'benachteiligt|benachteiligte|hat benachteiligt', "to disadvantage // dezavantajlı duruma düşürmek // dovesti u nepovoljan položaj|zakinuti"),
      n('Ganztagsschule', 'f', 'die Ganztagsschulen', "all-day school // tam gün okul // cjelodnevna škola"),
      n('Nachhilfe', 'f', '(kein Plural)', "private tutoring // özel ders // privatni časovi|instrukcije"),
      n('Stipendium', 'n', 'die Stipendien', "scholarship // burs // stipendija"),
      w('chancenlos', 'adjective', "without a chance // şansı olmayan // bez šanse"),
      n('Erstakademiker', 'm', 'die Erstakademiker', "first-generation university graduate // ailesinde ilk üniversiteli // prvi u porodici s fakultetskom diplomom", { f: 'Erstakademikerin' }),
      vb('ausgleichen', 'gleicht aus|glich aus|hat ausgeglichen', "to compensate, to even out // dengelemek // ujednačiti|nadoknaditi"),
    ],
    s: [
      s('Wer sich teure Nachhilfe nicht leisten kann, ist im Nachteil – Ganztagsschulen sollen das ausgleichen.', "Anyone who can't afford expensive tutoring is at a disadvantage – all-day schools are meant to even that out. // Pahalı özel dersi karşılayamayan dezavantajlıdır – tam gün okullar bunu dengelemeli. // Ko ne može priuštiti skupe instrukcije, u nepovoljnom je položaju – cjelodnevne škole to trebaju ujednačiti.", 'Nachhilfe'),
      s('Als Erstakademikerin musste sie sich vieles selbst erarbeiten, was andere von ihren Eltern wussten.', "As a first-generation graduate, she had to work out a lot herself that others knew from their parents. // Ailesinde ilk üniversiteli olarak, başkalarının ailesinden öğrendiği pek çok şeyi kendi başına çözmek zorunda kaldı. // Kao prva u porodici s diplomom, morala je mnogo toga sama otkriti što su drugi znali od roditelja.", 'Erstakademikerin'),
    ],
    x: [
      M('word_matching', [['ein Stipendium', 'bekommen'], ['Nachteile', 'ausgleichen'], ['Kinder', 'benachteiligen'], ['Nachhilfe', 'nehmen']]),
      C('vocabulary_in_context', 'Wenn der Schulerfolg nicht von der ___ der Eltern abhängt, spricht man von Bildungsgerechtigkeit.', ['Herkunft', 'Nachhilfe', 'Ganztagsschule'], 0),
      I('translate_sentence', "Children should not be disadvantaged because of their background. // Çocuklar kökenleri nedeniyle dezavantajlı duruma düşürülmemeli. // Djeca ne bi smjela biti zakinuta zbog svog porijekla.", ['Kinder sollten nicht wegen ihrer Herkunft benachteiligt werden.', 'Kinder dürfen nicht wegen ihrer Herkunft benachteiligt werden.', 'Kinder sollten aufgrund ihrer Herkunft nicht benachteiligt werden.']),
    ],
  },
  8: {
    i: "Germany, Austria, Switzerland: comparing education systems. // Almanya, Avusturya, İsviçre: eğitim sistemlerini karşılaştırmak. // Njemačka, Austrija, Švicarska: poređenje obrazovnih sistema.",
    v: [n('Matura', 'f', '(kein Plural)', "school-leaving exam (Austria, Switzerland) // lise bitirme sınavı (Avusturya, İsviçre) // matura"), n('Berufslehre', 'f', 'die Berufslehren', "apprenticeship (Switzerland) // çıraklık eğitimi (İsviçre) // zanatsko obrazovanje (Švicarska)"), n('Kanton', 'm', 'die Kantone', "canton // kanton // kanton")],
    r: 'abitur gymnasium ausbildung',
    rd: rd('Drei Länder, drei Systeme', 'culture', `
Deutschland, Österreich und die Schweiz haben vieles gemeinsam: Alle drei setzen stark auf die Berufsausbildung, und in allen dreien werden Kinder vergleichsweise früh auf verschiedene Schulformen verteilt. Im Detail gibt es aber Unterschiede – auch bei den Begriffen.

In Deutschland liegt die Verantwortung für die Schulen bei den sechzehn Bundesländern. Am Ende des Gymnasiums steht das Abitur. In Österreich heißt der entsprechende Abschluss Matura. Nach vier Jahren Volksschule wechseln die Kinder dort entweder in eine Mittelschule oder in die allgemeinbildende höhere Schule, also das Gymnasium.

In der Schweiz sind die Kantone für die Schulen zuständig, und auch dort heißt der Abschluss Matura. Besonders auffällig: Ein großer Teil der Jugendlichen entscheidet sich nach der obligatorischen Schulzeit nicht für das Gymnasium, sondern für eine Berufslehre. Die Berufslehre genießt in der Schweiz ein hohes Ansehen, und über die Berufsmaturität steht auch danach der Weg an eine Fachhochschule offen.

Gemeinsam ist allen drei Ländern die Debatte darüber, wie gerecht die frühe Aufteilung ist. Gemeinsam ist ihnen aber auch der Stolz auf eine Ausbildung, die Theorie und Praxis verbindet – ein Modell, für das sich inzwischen auch andere Länder interessieren.`,
      [['vergleichsweise', "comparatively // nispeten // relativno|uporedno"], ['entsprechend', "corresponding // karşılık gelen // odgovarajući"], ['allgemeinbildend', "providing general education // genel eğitim veren // opće obrazovni"], ['obligatorisch', "compulsory // zorunlu // obavezan"], ['das Ansehen', "reputation, prestige // itibar // ugled"]],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['Gemeinsamkeiten und Unterschiede der Schulsysteme in D-A-CH zu zeigen', 'das deutsche System als bestes darzustellen', 'Universitäten zu vergleichen'], 0),
        q('specific_information', 'Wie heißt der Schulabschluss des Gymnasiums in Österreich?', ['Matura', 'Abitur', 'Mittlere Reife'], 0),
        q('mc_comprehension', 'Was ist in der Schweiz besonders auffällig?', ['Ein großer Teil der Jugendlichen wählt eine Berufslehre statt des Gymnasiums.', 'Es gibt keine Schulpflicht.', 'Alle gehen aufs Gymnasium.'], 0),
        TF('In der Schweiz sind die Kantone für die Schulen zuständig.', true),
      ]),
    x: [
      M('word_matching', [['Deutschland', 'Abitur, Zuständigkeit der Bundesländer'], ['Österreich', 'Volksschule, Matura'], ['die Schweiz', 'Kantone, Berufslehre mit hohem Ansehen']]),
      C('synonym_selection', '„Die Berufslehre genießt ein hohes Ansehen.“ bedeutet:', ['Sie ist sehr angesehen.', 'Sie ist sehr teuer.', 'Sie dauert sehr lange.'], 0),
    ],
  },
  9: {
    i: "Writing a comparison of education systems with your home country. // Eğitim sistemlerini kendi ülkenizle karşılaştıran bir metin yazmak. // Pisanje poređenja obrazovnih sistema s vašom zemljom.",
    v: [n('Gemeinsamkeit', 'f', 'die Gemeinsamkeiten', "similarity, common feature // ortak nokta // zajednička osobina")],
    r: 'durchlaessigkeit bildungsgerechtigkeit anspruchsvoll abwechslungsreich chancenlos',
    x: [
      W('essay', "Compare the education system of Germany (or Austria/Switzerland) with that of your country of origin (160–190 words). Structure: introduction – similarities – differences (school types, timing of choices, vocational training) – evaluation. Use at least five adjectives formed with -los, -reich, -voll, -bar, -isch/-lich and contrast connectors. Describe only what you know; mark personal impressions as such. // Almanya'nın (ya da Avusturya/İsviçre'nin) eğitim sistemini menşe ülkenizinkiyle karşılaştırın (160–190 sözcük). // Uporedite obrazovni sistem Njemačke (ili Austrije/Švicarske) sa sistemom vaše zemlje porijekla (160–190 riječi).", 160, 190, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Schule in der Türkei und in Deutschland – ein Vergleich\n\nIch bin in der Türkei zur Schule gegangen und erlebe das deutsche System heute durch meine Kinder. Dabei fallen mir Gemeinsamkeiten und Unterschiede auf.\n\nIn beiden Ländern ist die Schule für Kinder kostenlos, und in beiden spielen Prüfungen eine wichtige Rolle. Der größte Unterschied liegt meiner Erfahrung nach im Zeitpunkt der Entscheidung. Während in Deutschland schon nach der vierten Klasse über die weiterführende Schule entschieden wird, bleiben die Kinder in der Türkei länger zusammen. Dagegen ist dort die zentrale Aufnahmeprüfung für die Universität extrem anspruchsvoll und für viele Familien mit teurer Nachhilfe verbunden.\n\nBeeindruckend finde ich in Deutschland die duale Ausbildung: Sie ist abwechslungsreich und praxisnah, und viele Betriebe bilden verantwortungsvoll aus. Problematisch finde ich dagegen, dass Kinder mit zehn Jahren oft noch nicht einschätzbar sind.\n\nInsgesamt halte ich keines der Systeme für fehlerlos. Sinnvoll wäre eine Kombination: längeres gemeinsames Lernen und eine angesehene Berufsausbildung.',
        ["introduction with own perspective // kendi bakış açısıyla giriş // uvod s vlastitom perspektivom", "similarities and differences // benzerlikler ve farklar // sličnosti i razlike", "5+ derived adjectives // 5+ türemiş sıfat // 5+ izvedenih pridjeva", "contrast connectors // karşıtlık bağlaçları // veznici suprotnosti", "evaluation // değerlendirme // ocjena"]),
    ],
  },
  10: {
    i: "Review: discussing education with rich adjective vocabulary. // Tekrar: zengin sıfat dağarcığıyla eğitimi tartışmak. // Ponavljanje: razgovor o obrazovanju s bogatim vokabularom pridjeva.",
    r: 'gesamtschule realschule hauptschule schulabschluss mittlere-reife durchlaessigkeit folgenreich anspruchsvoll abwechslungsreich barrierefrei kindisch kindlich bildungsgerechtigkeit herkunft benachteiligen stipendium matura',
    x: [
      Z('affix_exercise', 'Die Beratung ist kosten___, das Angebot ist sehr umfang___, und die Lehrkräfte sind geduld___.', [['los', ['los', 'reich', 'voll']], ['reich', ['reich', 'los', 'frei']], ['ig', ['ig', 'lich', 'isch']]]),
      C('correct_sentence_selection', 'Welche Form passt? „Die Tabletten nimmt man ___, also alle acht Stunden.“', ['achtstündlich', 'achtstündig', 'achtstündisch'], 0),
      K('word_categorization', [['positiv', ['erfolgreich', 'sinnvoll', 'abwechslungsreich']], ['negativ', ['hoffnungslos', 'kindisch', 'chancenlos']]]),
      I('write_word', 'Ein Adjektiv mit -bar: Das Ziel kann man erreichen. Es ist …', ['erreichbar']),
      P('answer_spoken_question', { q: 'Was war für Sie in der Schule besonders sinnvoll – und was halten Sie im Rückblick für sinnlos?', model: 'Besonders sinnvoll fand ich die Projektwochen, weil sie abwechslungsreich und praxisnah waren. Sinnlos fand ich dagegen, endlose Jahreszahlen auswendig zu lernen, die ich heute alle vergessen habe.' }),
    ],
  },
};
