const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Fact-checking: vocabulary for verifying information. // Doğruluk kontrolü: bilgiyi doğrulama sözcükleri. // Provjera činjenica: vokabular za provjeru informacija.",
    v: [
      n('Faktencheck', 'm', 'die Faktenchecks', "fact check // doğruluk kontrolü // provjera činjenica"),
      n('Desinformation', 'f', '(kein Plural)', "disinformation // dezenformasyon // dezinformacija"),
      n('Beleg', 'm', 'die Belege', "evidence, proof; receipt // kanıt; fiş // dokaz; potvrda", { id: 'beleg-nachweis' }),
      vb('belegen', 'belegt|belegte|hat belegt', "to prove, to substantiate // kanıtlamak // dokazati|potkrijepiti"),
      n('Impressum', 'n', 'die Impressen', "legal notice (who publishes a website) // künye // impresum"),
      n('Bilderrückwärtssuche', 'f', '(kein Plural)', "reverse image search // tersine görsel arama // obrnuta pretraga slika"),
      n('Zitat', 'n', 'die Zitate', "quotation // alıntı // citat"),
      vb('zuordnen', 'ordnet zu|ordnete zu|hat zugeordnet', "to attribute, to assign // ilişkilendirmek, atfetmek // pripisati|dodijeliti"),
      w('nachweislich', 'adverb', "demonstrably // kanıtlanabilir şekilde // dokazano"),
      vb('kursieren', 'kursiert|kursierte|hat kursiert', "to circulate // dolaşımda olmak // kružiti"),
      n('Faktenlage', 'f', '(kein Plural)', "the facts, state of evidence // mevcut veriler // činjenično stanje"),
    ],
    r: 'falschmeldung quelle urheber',
    s: [
      s('Im Netz kursiert ein Zitat, das der Ministerin nachweislich falsch zugeordnet wird.', "A quotation is circulating online that is demonstrably wrongly attributed to the minister. // İnternette bakana kanıtlanabilir şekilde yanlış atfedilen bir alıntı dolaşıyor. // Na internetu kruži citat koji se dokazano pogrešno pripisuje ministrici.", 'kursiert'),
      s('Mit einer Bilderrückwärtssuche lässt sich oft herausfinden, wann ein Foto zuerst veröffentlicht wurde.', "With a reverse image search you can often find out when a photo was first published. // Tersine görsel aramayla bir fotoğrafın ilk ne zaman yayımlandığı çoğu zaman bulunabilir. // Obrnutom pretragom slika često se može saznati kada je fotografija prvi put objavljena.", 'Bilderrückwärtssuche'),
    ],
    x: [
      M('definition_matching', [['das Impressum', 'Angabe, wer für eine Website verantwortlich ist'], ['die Desinformation', 'absichtlich verbreitete Falschinformation'], ['kursieren', 'von Person zu Person weitergegeben werden'], ['der Beleg', 'etwas, das eine Behauptung beweist']]),
      C('vocabulary_in_context', 'Ein Foto zeigt angeblich eine Überschwemmung von heute. Mit einer ___ finden Sie heraus, dass es schon fünf Jahre alt ist.', ['Bilderrückwärtssuche', 'Faktenlage', 'Impressum'], 0),
      O('sentence_ordering', 'Ordnen Sie die Schritte eines Faktenchecks.', 'Behauptung genau formulieren || Ursprung und Urheber suchen || Belege prüfen || mit seriösen Quellen vergleichen || Ergebnis festhalten', { unit: 'sentence' }),
    ],
  },
  2: {
    i: "How a false report spreads: tracing disinformation (fictional case). // Bir yalan haber nasıl yayılır: dezenformasyonun izini sürmek (kurgusal vaka). // Kako se širi lažna vijest: praćenje dezinformacije (izmišljeni slučaj).",
    v: [vb('aufgreifen', 'greift auf|griff auf|hat aufgegriffen', "to take up, to pick up (a topic) // ele almak // preuzeti|pokupiti (temu)"), n('Richtigstellung', 'f', 'die Richtigstellungen', "correction // düzeltme // ispravka"), w('glaubhaft', 'adjective', "credible // inandırıcı // vjerodostojan")],
    r: 'kursieren desinformation zitat verbreiten',
    rd: rd('Wie eine Falschmeldung entsteht', 'article', `
Der folgende Fall ist ein fiktives Beispiel, wie es so oder ähnlich immer wieder vorkommt.

Es beginnt mit einem Foto: Eine Menschenmenge drängt sich vor einem Supermarkt, die Regale im Hintergrund sind leer. Ein Nutzer postet es mit dem Satz: „Heute in unserer Stadt – die Leute hamstern, weil morgen der Strom abgeschaltet wird!“ Innerhalb weniger Stunden wird der Beitrag tausendfach geteilt. Andere Accounts greifen ihn auf und schmücken ihn aus: Mal ist von einem Blackout die Rede, mal von einem geheimen Plan der Regierung.

Warum verbreitet sich so etwas so schnell? Die Meldung spricht starke Gefühle an – Angst und Misstrauen. Sie wirkt glaubhaft, weil ein Foto dabei ist. Und sie wird von Bekannten geteilt, denen man vertraut. Kaum jemand achtet darauf, wer die Meldung ursprünglich verfasst hat.

Eine Faktencheck-Redaktion stellt schließlich fest: Das Foto ist echt, stammt aber aus einem anderen Land und ist mehrere Jahre alt. Von einer geplanten Stromabschaltung weiß der zuständige Netzbetreiber nichts. Die Richtigstellung wird veröffentlicht – doch sie erreicht nur einen Bruchteil der Menschen, die die ursprüngliche Meldung gesehen haben.

Das ist das Grundproblem: Eine Falschmeldung ist in Sekunden geteilt, ihre Widerlegung braucht Zeit und Aufmerksamkeit. Deshalb kommt es darauf an, dass möglichst viele Menschen vor dem Teilen kurz innehalten.`,
      [['hamstern', "to hoard, to stockpile // stoklamak, istiflemek // gomilati zalihe"], ['ausschmücken', "to embellish // süslemek, abartmak // ukrasiti|nakititi"], ['ursprünglich', "originally // aslen, ilk başta // prvobitno"], ['der Bruchteil', "fraction // küçük bir kısım // djelić"], ['innehalten', "to pause // durup düşünmek // zastati"]],
      [
        q('main_idea', 'Was zeigt der Text?', ['wie eine Falschmeldung entsteht, sich verbreitet und warum Richtigstellungen es schwer haben', 'wie man Lebensmittel richtig lagert', 'dass alle Fotos im Internet gefälscht sind'], 0),
        q('specific_information', 'Was stellt die Faktencheck-Redaktion über das Foto fest?', ['Es ist echt, aber alt und aus einem anderen Land.', 'Es ist komplett mit KI erzeugt.', 'Es zeigt die Stadt von heute.'], 0),
        q('mc_comprehension', 'Warum wirkt die Meldung glaubhaft?', ['Ein Foto ist dabei, und Bekannte teilen sie.', 'Sie stammt von der Regierung.', 'Sie ist sehr sachlich formuliert.'], 0),
        TF('Die Richtigstellung erreicht genauso viele Menschen wie die Falschmeldung.', false),
        q('contextual_vocabulary', '„Andere Accounts schmücken ihn aus“ bedeutet:', ['Sie fügen erfundene Details hinzu.', 'Sie löschen ihn.', 'Sie korrigieren ihn.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie den Ablauf des Falls.', 'Ein altes Foto wird mit falscher Behauptung gepostet. || Der Beitrag wird tausendfach geteilt. || Andere Accounts schmücken die Geschichte aus. || Ein Faktencheck widerlegt die Behauptung. || Die Richtigstellung erreicht nur wenige.', { unit: 'sentence' }),
    ],
  },
  3: {
    i: "Linking verbs with prepositions to dass-clauses: darauf, dass … // Edatlı fiilleri dass cümlelerine bağlamak: darauf, dass … // Povezivanje glagola s prijedlozima i dass-rečenica: darauf, dass …",
    g: ['de-g-correlates-darauf-dass', "If a prepositional object is a whole clause, a correlate da(r) + preposition stands in the main clause: achten auf → Ich achte darauf, dass … // Edat nesnesi bütün bir yan cümleyse ana cümlede da(r) + edat bulunur. // Ako je prijedložni objekat cijela rečenica, u glavnoj rečenici stoji da(r) + prijedlog.",
      [['Ich achte darauf, dass die Quelle seriös ist.', "I make sure that the source is reputable. // Kaynağın güvenilir olmasına dikkat ediyorum. // Pazim na to da izvor bude ozbiljan."], ['Es kommt darauf an, wer die Nachricht zuerst verbreitet hat.', "It depends on who spread the news first. // Haberi ilk kimin yaydığına bağlı. // Zavisi od toga ko je prvi proširio vijest."]]],
    v: [vb('hinweisen auf', 'weist hin|wies hin|hat hingewiesen', "to point out // dikkat çekmek, belirtmek // ukazati na", { id: 'hinweisen' }), vb('sich verlassen auf', 'verlässt sich|verließ sich|hat sich verlassen', "to rely on // güvenmek // osloniti se na", { id: 'sich-verlassen' })],
    s: [
      s('Die Redaktion weist darauf hin, dass das Video bearbeitet wurde.', "The editorial team points out that the video was edited. // Yazı işleri videonun düzenlendiğine dikkat çekiyor. // Redakcija ukazuje na to da je video obrađen.", 'darauf'),
    ],
    x: [
      I('sentence_transformation', 'Mit Korrelat: Man kann sich nicht verlassen auf … – Alle Informationen im Netz stimmen.', ['Man kann sich nicht darauf verlassen, dass alle Informationen im Netz stimmen.']),
      I('sentence_transformation', 'Mit Korrelat: Ich bin überzeugt von … – Faktenchecks sind wichtig.', ['Ich bin davon überzeugt, dass Faktenchecks wichtig sind.']),
      Z('multiple_blanks', 'Wir müssen ___ achten, dass wir nichts ungeprüft teilen. Ich freue mich ___, dass du nachgefragt hast.', [['darauf', ['darauf', 'davon', 'darüber']], ['darüber', ['darauf', 'darüber', 'daran']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Es hängt davon ab, ob die Quelle seriös ist.', 'Es hängt ab, ob die Quelle seriös ist davon.', 'Es hängt darauf ab, ob die Quelle seriös ist.'], 0),
    ],
  },
  4: {
    i: "Correlates with infinitive clauses: davon träumen, … zu. // Mastar cümleleriyle bağlantı sözcükleri: davon träumen, … zu. // Korelati s infinitivnim rečenicama: davon träumen, … zu.",
    g: ['de-g-correlates-darauf-dass', "With the same subject in both clauses, use correlate + infinitive with zu: Sie träumt davon, Journalistin zu werden. Different subjects → dass. // Aynı özne → korelat + zu'lu mastar; farklı özne → dass. // Isti subjekt → korelat + infinitiv sa zu; različit subjekt → dass.",
      [['Sie träumt davon, Journalistin zu werden.', "She dreams of becoming a journalist. // Gazeteci olmayı hayal ediyor. // Sanja o tome da postane novinarka."]]],
    v: [vb('sich bemühen um', 'bemüht sich|bemühte sich|hat sich bemüht', "to strive for, to make an effort // çaba göstermek // truditi se", { id: 'sich-bemuehen' }), vb('beitragen zu', 'trägt bei|trug bei|hat beigetragen', "to contribute to // katkıda bulunmak // doprinijeti", { id: 'beitragen' })],
    s: [
      s('Die Plattform bemüht sich darum, Falschmeldungen schneller zu kennzeichnen.', "The platform is making an effort to label false reports more quickly. // Platform yalan haberleri daha hızlı işaretlemeye çalışıyor. // Platforma se trudi da brže označava lažne vijesti.", 'darum'),
    ],
    x: [
      I('sentence_transformation', 'Infinitivsatz: Er hat sich daran gewöhnt … – Er prüft jede Meldung zweimal.', ['Er hat sich daran gewöhnt, jede Meldung zweimal zu prüfen.']),
      C('correct_sentence_selection', 'Welche Variante ist richtig? „Ich bestehe darauf, …“ (Ich will die Quelle sehen.)', ['die Quelle zu sehen', 'dass ich die Quelle sehe zu', 'zu die Quelle sehen'], 0),
      M('word_matching', [['träumen', 'davon'], ['beitragen', 'dazu'], ['sich gewöhnen', 'daran'], ['sich bemühen', 'darum']]),
      I('translate_sentence', "Fact-checkers contribute to making the debate more objective. // Doğruluk kontrolcüleri tartışmanın daha nesnel olmasına katkıda bulunuyor. // Provjeravači činjenica doprinose tome da debata bude objektivnija.", ['Faktenchecker tragen dazu bei, die Debatte sachlicher zu machen.', 'Faktenchecker tragen dazu bei, dass die Debatte sachlicher wird.']),
    ],
  },
  5: {
    i: "Conspiracy myths: understanding why people believe them. // Komplo mitleri: insanların neden inandığını anlamak. // Mitovi o zavjerama: razumijevanje zašto ljudi u njih vjeruju.",
    v: [n('Verschwörungsmythos', 'm', 'die Verschwörungsmythen', "conspiracy myth/theory // komplo mitosu // mit o zavjeri"), n('Kontrollverlust', 'm', '(kein Plural)', "loss of control // kontrol kaybı // gubitak kontrole"), vb('vereinfachen', 'vereinfacht|vereinfachte|hat vereinfacht', "to simplify // basitleştirmek // pojednostaviti")],
    r: 'desinformation misstrauisch',
    d: dl("Verschwörungsmythen // Komplo mitleri // Mitovi o zavjerama", "A radio interview with a social psychologist (fictional person) about why conspiracy myths are attractive. // Bir sosyal psikologla (kurgusal kişi) komplo mitlerinin neden çekici olduğu üzerine radyo röportajı. // Radio-intervju sa socijalnom psihologinjom (izmišljena osoba) o tome zašto su mitovi o zavjerama privlačni.", [
      ['Moderator', 'Frau Dr. Kaya, warum sprechen Sie lieber von Verschwörungsmythen als von Verschwörungstheorien?', "Dr Kaya, why do you prefer to speak of conspiracy myths rather than conspiracy theories? // Dr. Kaya, neden komplo teorileri yerine komplo mitleri demeyi tercih ediyorsunuz? // Dr. Kaya, zašto radije govorite o mitovima o zavjerama nego o teorijama zavjere?"],
      ['Dr. Kaya', 'Weil eine Theorie in der Wissenschaft überprüfbar ist und widerlegt werden kann. Verschwörungsmythen dagegen lassen sich kaum widerlegen: Jedes Gegenargument wird als Beweis dafür gedeutet, dass die Verschwörung noch größer ist.', "Because in science a theory can be tested and refuted. Conspiracy myths, on the other hand, can hardly be refuted: every counter-argument is interpreted as proof that the conspiracy is even bigger. // Çünkü bilimde bir teori sınanabilir ve çürütülebilir. Komplo mitleri ise neredeyse çürütülemez: Her karşı argüman, komplonun daha da büyük olduğunun kanıtı olarak yorumlanır. // Zato što se u nauci teorija može provjeriti i opovrgnuti. Mitovi o zavjerama se, naprotiv, gotovo ne mogu opovrgnuti: svaki protuargument tumači se kao dokaz da je zavjera još veća."],
      ['Moderator', 'Und warum glauben Menschen daran?', "And why do people believe in them? // Peki insanlar neden bunlara inanıyor? // A zašto ljudi vjeruju u njih?"],
      ['Dr. Kaya', 'Die Forschung nennt mehrere Gründe. Gerade in Krisen erleben viele einen Kontrollverlust. Ein Mythos vereinfacht die Welt: Es gibt klare Schuldige, und man selbst gehört zu den wenigen, die „die Wahrheit“ kennen. Das kann sehr entlastend wirken.', "Research names several reasons. Especially in crises, many people experience a loss of control. A myth simplifies the world: there are clear culprits, and you yourself are one of the few who know 'the truth'. That can feel very relieving. // Araştırmalar birkaç neden sayıyor. Özellikle krizlerde birçok kişi kontrol kaybı yaşar. Bir mit dünyayı basitleştirir: Açık suçlular vardır ve kişi kendisini 'gerçeği' bilen az sayıdaki insandan biri olarak görür. Bu çok rahatlatıcı olabilir. // Istraživanja navode više razloga. Upravo u krizama mnogi doživljavaju gubitak kontrole. Mit pojednostavljuje svijet: postoje jasni krivci, a čovjek sam pripada malobrojnima koji znaju 'istinu'. To može djelovati vrlo rasterećujuće."],
      ['Moderator', 'Wie soll man reagieren, wenn jemand im Freundeskreis daran glaubt?', "How should you react if someone in your circle of friends believes in them? // Arkadaş çevresinden biri bunlara inanıyorsa nasıl tepki verilmeli? // Kako reagovati kad neko u krugu prijatelja vjeruje u to?"],
      ['Dr. Kaya', 'Nicht auslachen und nicht mit Fakten überschütten. Besser ist es, nachzufragen: Woher weißt du das? Was würde dich vom Gegenteil überzeugen? Und die Beziehung nicht abbrechen – oft ist sie die wichtigste Verbindung zur Außenwelt.', "Don't laugh at them and don't bombard them with facts. It's better to ask: how do you know that? What would convince you otherwise? And don't break off the relationship – often it's the most important link to the outside world. // Alay etmeyin ve gerçeklerle boğmayın. Daha iyisi soru sormak: Bunu nereden biliyorsun? Seni aksine ne ikna ederdi? Ve ilişkiyi koparmayın – çoğu zaman dış dünyayla en önemli bağ odur. // Ne ismijavati i ne zatrpavati činjenicama. Bolje je pitati: Odakle to znaš? Šta bi te uvjerilo u suprotno? I ne prekidati odnos – često je to najvažnija veza s vanjskim svijetom."],
    ]),
    x: [
      C('extended_listening', 'Warum spricht Dr. Kaya von „Mythen“ statt „Theorien“?', ['Weil sie kaum widerlegbar sind, anders als wissenschaftliche Theorien.', 'Weil sie sehr alt sind.', 'Weil sie aus Büchern stammen.'], 0),
      K('word_categorization', [['Gründe für den Glauben an Mythen', ['Kontrollverlust in Krisen', 'Wunsch nach einfachen Erklärungen', 'Gefühl, zu den Wissenden zu gehören']], ['empfohlene Reaktion', ['nachfragen', 'Beziehung halten']], ['nicht empfohlen', ['auslachen', 'mit Fakten überschütten']]]),
      C('speaker_intention', 'Warum rät Dr. Kaya, die Beziehung nicht abzubrechen?', ['Sie ist oft die wichtigste Verbindung zur Außenwelt.', 'Weil man sonst Ärger bekommt.', 'Weil Mythen harmlos sind.'], 0),
    ],
  },
  6: {
    i: "My uncle and the fake news: responding tactfully to misinformation. // Amcam ve sahte haberler: yanlış bilgiye nazikçe karşılık vermek. // Moj ujak i lažne vijesti: taktično reagovanje na dezinformacije.",
    g: ['de-g-correlates-darauf-dass', "In discussions, correlates structure arguments politely: Mir geht es darum, dass … / Ich bin davon überzeugt, dass … / Es kommt darauf an, ob … // Tartışmalarda korelatlar argümanları kibarca yapılandırır. // U diskusijama korelati pristojno strukturiraju argumente.",
      [['Mir geht es nicht darum, recht zu haben, sondern darum, dass wir beide gut informiert sind.', "I'm not concerned with being right, but with both of us being well informed. // Benim derdim haklı çıkmak değil, ikimizin de iyi bilgilenmiş olması. // Ne radi mi se o tome da budem u pravu, nego o tome da oboje budemo dobro informisani."]]],
    v: [w('taktvoll', 'adjective', "tactful // nazik, düşünceli // taktičan"), vb('einlenken', 'lenkt ein|lenkte ein|hat eingelenkt', "to give way, to back down // yumuşamak, geri adım atmak // popustiti")],
    r: 'verschwoerungsmythos beleg-nachweis hinterfragen',
    d: dl("Mein Onkel und die Fake News // Amcam ve sahte haberler // Moj ujak i lažne vijesti", "At a family barbecue, Uncle Ferid claims that a new vaccine contains a microchip. His niece Melisa reacts. // Bir aile mangalında Ferid amca yeni bir aşının mikroçip içerdiğini iddia ediyor. Yeğeni Melisa tepki veriyor. // Na porodičnom roštilju ujak Ferid tvrdi da nova vakcina sadrži mikročip. Njegova sestrična Melisa reaguje.", [
      ['Onkel Ferid', 'Ich sag’s euch: In der neuen Impfung ist ein Chip. Das hat ein Arzt in einem Video erklärt.', "I'm telling you: there's a chip in the new vaccine. A doctor explained it in a video. // Size söylüyorum: Yeni aşının içinde çip var. Bir doktor bir videoda açıkladı. // Kažem vam: u novoj vakcini je čip. Jedan doktor je to objasnio u videu."],
      ['Melisa', 'Onkel, ich nehme dich ernst. Aber hast du darauf geachtet, wer dieser Arzt ist und wo er arbeitet?', "Uncle, I take you seriously. But did you pay attention to who this doctor is and where he works? // Amca, seni ciddiye alıyorum. Ama bu doktorun kim olduğuna ve nerede çalıştığına dikkat ettin mi? // Ujače, ozbiljno te shvatam. Ali jesi li obratio pažnju na to ko je taj doktor i gdje radi?"],
      ['Onkel Ferid', 'Das ist doch egal! Die Medien verschweigen das sowieso.', "That doesn't matter! The media are hushing it up anyway. // Ne fark eder! Medya bunu zaten gizliyor. // Pa to je svejedno! Mediji to ionako prešućuju."],
      ['Melisa', 'Ich verstehe, dass du misstrauisch bist. Mir geht es nur darum, dass wir uns auf echte Belege stützen. Ein Chip, der durch eine Nadel passt und Daten sendet – das ist technisch nicht möglich. Was würde dich denn vom Gegenteil überzeugen?', "I understand that you're suspicious. I just want us to rely on real evidence. A chip that fits through a needle and sends data – that's not technically possible. What would convince you otherwise? // Şüpheci olmanı anlıyorum. Benim tek derdim gerçek kanıtlara dayanmamız. İğneden geçip veri gönderen bir çip – bu teknik olarak mümkün değil. Seni aksine ne ikna ederdi? // Razumijem da si nepovjerljiv. Meni je samo stalo do toga da se oslanjamo na prave dokaze. Čip koji prolazi kroz iglu i šalje podatke – to tehnički nije moguće. Šta bi te uvjerilo u suprotno?"],
      ['Onkel Ferid', 'Hm. Na ja … Vielleicht schau ich mir das Video noch mal an. Aber du kannst nicht bestreiten, dass die Pharmafirmen viel Geld verdienen.', "Hmm. Well … maybe I'll watch the video again. But you can't deny that the pharmaceutical companies earn a lot of money. // Hmm. Peki … Belki videoyu bir daha izlerim. Ama ilaç şirketlerinin çok para kazandığını inkâr edemezsin. // Hm. Pa dobro … Možda ću još jednom pogledati video. Ali ne možeš poreći da farmaceutske firme zarađuju mnogo novca."],
      ['Melisa', 'Das bestreite ich auch nicht – darüber kann man gern kritisch reden. Aber das ist eine andere Frage als die nach dem Chip.', "I don't deny that – we can talk critically about that. But that's a different question from the one about the chip. // Bunu inkâr etmiyorum – bu konuda seve seve eleştirel konuşabiliriz. Ama bu, çip sorusundan farklı bir soru. // To i ne poričem – o tome možemo kritički razgovarati. Ali to je drugo pitanje od onog o čipu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie reagiert Melisa zuerst?', ['Sie nimmt ihren Onkel ernst und fragt nach der Quelle.', 'Sie lacht ihn aus.', 'Sie verlässt das Grillfest.'], 0),
      C('dialogue_comprehension', 'Was trennt Melisa am Ende?', ['die berechtigte Kritik an Pharmafirmen und die Behauptung über den Chip', 'ihren Onkel und ihre Tante', 'Fakten und Meinungen im Video'], 0),
      C('speaker_intention', 'Warum fragt Melisa „Was würde dich vom Gegenteil überzeugen?“', ['um ihn zum Nachdenken anzuregen, statt ihn zu belehren', 'um ihn zu provozieren', 'weil sie selbst unsicher ist'], 0),
      R('roleplay', "A colleague says that a famous politician 'definitely' said something outrageous – based on a meme. Respond tactfully, using correlates (Es kommt darauf an, ob …; Mir geht es darum, dass …). // Bir meslektaşınız bir mime dayanarak ünlü bir politikacının 'kesinlikle' skandal bir şey söylediğini iddia ediyor. Nazikçe karşılık verin. // Kolega tvrdi da je poznati političar 'sigurno' rekao nešto skandalozno – na osnovu mima. Taktično odgovorite.", [
        ['Kollege', 'Das hat der wirklich gesagt, steht doch hier auf dem Bild!', "He really said that, it says so right here on the picture! // Bunu gerçekten söylemiş, işte resimde yazıyor! // To je stvarno rekao, piše ovdje na slici!"],
        { learner: true, speaker: 'Sie', t: 'Kann sein. Es kommt aber darauf an, ob das Zitat irgendwo belegt ist. Ein Bild kann jeder machen.' },
        ['Kollege', 'Du glaubst also, das ist gefälscht?', "So you think it's fake? // Yani sahte olduğunu mu düşünüyorsun? // Znači, misliš da je lažno?"],
        { learner: true, speaker: 'Sie', t: 'Das weiß ich nicht. Mir geht es nur darum, dass wir es prüfen, bevor wir uns darüber aufregen.' },
      ]),
    ],
  },
  7: {
    i: "Reputable, dubious, substantiated: judging the reliability of sources. // Güvenilir, şüpheli, kanıtlı: kaynakların güvenilirliğini değerlendirmek. // Ozbiljan, sumnjiv, potkrijepljen: procjena pouzdanosti izvora.",
    v: [
      w('zweifelhaft', 'adjective', "dubious // şüpheli // sumnjiv|upitan"),
      w('belegt', 'adjective', "substantiated, proven // kanıtlanmış // potkrijepljen|dokazan"),
      w('unbelegt', 'adjective', "unsubstantiated // kanıtsız // nepotkrijepljen"),
      w('vertrauenswürdig', 'adjective', "trustworthy // güvenilir // pouzdan"),
      w('anonym', 'adjective', "anonymous // anonim // anoniman"),
      w('überprüfbar', 'adjective', "verifiable // kontrol edilebilir // provjerljiv"),
      w('unabhängig', 'adjective', "independent // bağımsız // nezavisan"),
      w('tendenziös', 'adjective', "tendentious, biased // taraflı // tendenciozan"),
      w('fundiert', 'adjective', "well-founded // sağlam temelli // utemeljen"),
      w('aus erster Hand', 'phrase', "first-hand // birinci elden // iz prve ruke"),
    ],
    r: 'serioes glaubwuerdig einseitig nachweislich',
    s: [
      s('Die Angaben stammen aus erster Hand und sind durch unabhängige Quellen belegt.', "The information is first-hand and substantiated by independent sources. // Bilgiler birinci elden ve bağımsız kaynaklarla kanıtlanmış. // Podaci su iz prve ruke i potkrijepljeni nezavisnim izvorima.", 'belegt'),
      s('Ein anonymer Blog ohne Impressum ist als Quelle eher zweifelhaft.', "An anonymous blog without a legal notice is rather dubious as a source. // Künyesi olmayan anonim bir blog kaynak olarak oldukça şüphelidir. // Anonimni blog bez impresuma prilično je sumnjiv kao izvor.", 'zweifelhaft'),
    ],
    x: [
      K('word_categorization', [['spricht für eine Quelle', ['überprüfbar', 'unabhängig', 'fundiert', 'aus erster Hand']], ['spricht gegen eine Quelle', ['anonym', 'tendenziös', 'unbelegt', 'zweifelhaft']]]),
      C('antonym_selection', 'Gegenteil von „belegt“:', ['unbelegt', 'fundiert', 'überprüfbar'], 0),
      M('definition_matching', [['tendenziös', 'nur eine Richtung zeigend, parteiisch'], ['fundiert', 'auf soliden Kenntnissen beruhend'], ['aus erster Hand', 'direkt von der Person, die es erlebt hat'], ['anonym', 'ohne Namen']]),
    ],
  },
  8: {
    i: "Speaking: explaining how you check news. // Konuşma: haberleri nasıl kontrol ettiğinizi anlatmak. // Govor: objašnjavanje kako provjeravate vijesti.",
    v: [n('Faustregel', 'f', 'die Faustregeln', "rule of thumb // pratik kural // pravilo palca|osnovno pravilo"), w('stutzig', 'adjective', "suspicious, puzzled (stutzig werden) // şüphelenmiş (stutzig werden) // sumnjičav (postati sumnjičav)")],
    r: 'faktencheck impressum bilderrueckwaertssuche vertrauenswuerdig',
    x: [
      P('presentation', { text: 'Erklären Sie in ca. 2 Minuten Ihre persönliche Strategie, um Nachrichten zu prüfen: Wann werden Sie stutzig? Welche Schritte machen Sie? Welche Faustregel würden Sie anderen geben? Verwenden Sie Korrelate (Ich achte darauf, dass …; Es kommt darauf an, ob …).', model: 'Ich werde vor allem dann stutzig, wenn eine Meldung sehr starke Gefühle auslöst – Wut oder Angst. Dann achte ich zuerst darauf, wer sie verbreitet hat. Gibt es ein Impressum, einen Autor, ein Datum? Als Nächstes prüfe ich, ob seriöse Medien darüber berichten. Bei Fotos mache ich manchmal eine Bilderrückwärtssuche. Es kommt auch darauf an, ob die Meldung zu gut zu meiner Meinung passt – dann bin ich besonders vorsichtig. Meine Faustregel: Erst prüfen, dann teilen.' }, { hint: 'Einleitung – Warnsignale – Schritte – Faustregel // Giriş – uyarı işaretleri – adımlar – kural // Uvod – znakovi upozorenja – koraci – pravilo' }),
      R('interactive_conversation', "A friend asks for your tips. Explain your strategy and answer follow-up questions. // Bir arkadaşınız ipucu istiyor. Stratejinizi anlatın ve soruları yanıtlayın. // Prijatelj traži savjete. Objasnite svoju strategiju i odgovorite na pitanja.", [
        ['Freund', 'Woran merkst du denn, dass etwas nicht stimmt?', "How do you notice that something isn't right? // Bir şeyin yanlış olduğunu nasıl anlıyorsun? // Po čemu primijetiš da nešto nije u redu?"],
        { learner: true, speaker: 'Sie', t: 'Ich werde stutzig, wenn es keine Quelle gibt oder wenn die Überschrift sehr reißerisch ist.' },
        ['Freund', 'Und dann? Du kannst ja nicht alles prüfen.', "And then? You can't check everything. // Sonra? Her şeyi kontrol edemezsin ki. // I onda? Ne možeš sve provjeriti."],
        { learner: true, speaker: 'Sie', t: 'Stimmt. Ich achte vor allem darauf, nichts weiterzuleiten, was ich nicht geprüft habe. Das ist meine Faustregel.' },
      ]),
    ],
  },
  9: {
    i: "Writing a practical guide against fake news. // Sahte haberlere karşı pratik bir rehber yazmak. // Pisanje praktičnog vodiča protiv lažnih vijesti.",
    v: [n('Ratgeber', 'm', 'die Ratgeber', "guide, advice column/book // rehber // vodič|savjetnik")],
    r: 'beleg-nachweis zweifelhaft ueberpruefbar faustregel hinweisen',
    x: [
      W('description', "Write a practical guide (140–170 words) for your language course's newsletter: '5 steps against fake news'. Use a title, a short introduction, numbered steps and a concluding tip. Use at least three correlate constructions (darauf achten, dass …; davon ausgehen, dass …; es kommt darauf an, ob …). // Dil kursunuzun bülteni için pratik bir rehber yazın (140–170 sözcük): 'Sahte haberlere karşı 5 adım'. // Napišite praktičan vodič (140–170 riječi) za bilten kursa: '5 koraka protiv lažnih vijesti'.", 140, 170, ['structure', 'clarity', 'grammar', 'task'],
        '5 Schritte gegen Fake News\n\nJeden Tag sehen wir Hunderte Meldungen. Nicht alle stimmen. Mit diesen fünf Schritten schützen Sie sich und andere.\n\n1. Innehalten: Wenn eine Nachricht Sie wütend oder ängstlich macht, atmen Sie kurz durch. Genau darauf setzen Falschmeldungen.\n2. Quelle prüfen: Achten Sie darauf, wer die Meldung verbreitet. Gibt es ein Impressum und einen Autor?\n3. Vergleichen: Gehen Sie nicht davon aus, dass etwas stimmt, nur weil es oft geteilt wurde. Berichten seriöse Medien darüber?\n4. Bilder checken: Mit einer Bilderrückwärtssuche sehen Sie, ob ein Foto alt ist oder aus einem anderen Zusammenhang stammt.\n5. Bewusst teilen: Es kommt darauf an, ob Sie sicher sind. Im Zweifel lieber nichts weiterleiten.\n\nUnser Tipp: Sprechen Sie mit Freunden und Familie darüber – aber freundlich. Niemand lässt sich gern belehren.',
        ["title + introduction // başlık + giriş // naslov + uvod", "numbered, clear steps // numaralı, açık adımlar // numerisani, jasni koraci", "3+ correlate constructions // 3+ korelat yapısı // 3+ konstrukcije s korelatom", "concluding tip // kapanış ipucu // završni savjet"]),
    ],
  },
  10: {
    i: "Review: evaluating information with precise structures. // Tekrar: bilgiyi kesin yapılarla değerlendirmek. // Ponavljanje: procjena informacija preciznim strukturama.",
    g: ['de-g-prepositional-adverbs', "Prepositional adverbs (darauf, davon, daran …) refer back to things or forward to clauses; for persons use preposition + pronoun (auf ihn). Questions: worauf? wovon? // Edat zarfları nesnelere ya da yan cümlelere gönderme yapar; kişiler için edat + zamir (auf ihn). // Prijedložni prilozi upućuju na stvari ili rečenice; za osobe prijedlog + zamjenica (auf ihn).",
      [['Worauf achtest du? – Darauf, dass die Quelle stimmt. / Auf wen hörst du? – Auf meine Schwester.', "What do you pay attention to? – That the source is right. / Whom do you listen to? – My sister. // Neye dikkat ediyorsun? – Kaynağın doğru olmasına. / Kimi dinliyorsun? – Kız kardeşimi. // Na šta paziš? – Na to da je izvor tačan. / Koga slušaš? – Sestru."]]],
    r: 'faktencheck desinformation beleg-nachweis belegen impressum zitat kursieren richtigstellung verschwoerungsmythos vereinfachen zweifelhaft belegt vertrauenswuerdig tendenzioes fundiert',
    x: [
      Z('multiple_blanks', 'Ich verlasse mich nicht ___, dass alles stimmt. Es hängt ___ ab, wer die Meldung verbreitet. Ich habe mich ___ gewöhnt, alles zweimal zu prüfen.', [['darauf', ['darauf', 'davon', 'daran']], ['davon', ['darauf', 'davon', 'daran']], ['daran', ['darauf', 'davon', 'daran']]]),
      C('correct_sentence_selection', 'Welche Frage passt? „___? – Darauf, dass die Quelle seriös ist.“', ['Worauf achtest du?', 'Auf wen achtest du?', 'Wovon achtest du?'], 0),
      I('sentence_transformation', 'Mit Korrelat und Infinitiv: Sie träumt von … – Sie gründet eine Faktencheck-Plattform.', ['Sie träumt davon, eine Faktencheck-Plattform zu gründen.']),
      K('word_categorization', [['seriöse Quelle', ['mit Impressum', 'belegt', 'unabhängig']], ['zweifelhafte Quelle', ['anonym', 'reißerisch', 'unbelegt']]]),
      W('short_message', "Write a friendly message (40–60 words) to a relative who forwarded a false report to the family group. Explain tactfully and suggest checking sources. // Aile grubuna yalan bir haber ileten bir akrabanıza dostça bir mesaj yazın (40–60 sözcük). // Napišite prijateljsku poruku (40–60 riječi) rođaku koji je proslijedio lažnu vijest u porodičnu grupu.", 40, 60, ['task', 'formality', 'grammar'],
        'Liebe Tante Sanja, danke, dass du an uns denkst! Ich habe mir die Meldung angeschaut: Das Foto ist leider schon fünf Jahre alt und stammt aus einem anderen Land. Ich glaube, wir sollten darauf achten, solche Nachrichten erst zu prüfen. Wenn du willst, zeige ich dir beim nächsten Besuch, wie das geht. Liebe Grüße, Mira', []),
    ],
  },
};
