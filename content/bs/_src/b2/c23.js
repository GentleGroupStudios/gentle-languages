// B2 c23 Istraživanje – Research (all studies in this chapter are invented and marked)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Research: method, sample, variable, correlation, peer review. // Forschung: Methode, Stichprobe, Variable, Korrelation, Begutachtung. // Araştırma: yöntem, örneklem, değişken, korelasyon, hakem değerlendirmesi.',
    r: 'istrazivanje-b1 hipoteza rezultat podatak uzrok posljedica',
    v: [
      n('metodologija', 'f', null, 'methodology // die Methodik // yöntem bilim|metodoloji'),
      n('uzorak', 'm', 'uzorci', 'sample // die Stichprobe|die Probe // örneklem|numune'),
      n('varijabla', 'f', 'varijable', 'variable // die Variable // değişken'),
      n('kontrolna grupa', 'f', 'kontrolne grupe', 'control group // die Kontrollgruppe // kontrol grubu'),
      n('korelacija', 'f', 'korelacije', 'correlation // die Korrelation // korelasyon|ilişki'),
      v('statistički značajan', 'adjective', 'statistically significant // statistisch signifikant // istatistiksel olarak anlamlı', { f: { f: 'statistički značajna', n: 'statistički značajno' } }),
      n('naučni časopis', 'm', 'naučni časopisi', 'scientific journal // die Fachzeitschrift // bilimsel dergi'),
      n('recenzent', 'm', 'recenzenti', 'peer reviewer // der Gutachter // hakem', { n: 'Feminine: recenzentica. // Weiblich: recenzentica. // Dişil: recenzentica.' }),
      n('literatura', 'f', null, 'literature (sources) // die Fachliteratur // kaynakça|literatür', { id: 'literatura-sources-b2' }),
    ],
    s: [
      s('Korelacija između dvije varijable ne znači automatski da jedna uzrokuje drugu.', 'A correlation between two variables doesn’t automatically mean that one causes the other. // Eine Korrelation zwischen zwei Variablen heißt nicht automatisch, dass die eine die andere verursacht. // İki değişken arasındaki korelasyon birinin ötekine neden olduğu anlamına gelmez.', 'Korelacija'),
      s('Uzorak je bio premali da bi rezultati bili statistički značajni.', 'The sample was too small for the results to be statistically significant. // Die Stichprobe war zu klein, als dass die Ergebnisse signifikant wären. // Örneklem, sonuçların istatistiksel olarak anlamlı olması için çok küçüktü.', 'Uzorak'),
      s('Prije objavljivanja u naučnom časopisu rad pregledaju recenzenti.', 'Before publication in a scientific journal, the paper is checked by peer reviewers. // Vor der Veröffentlichung in einer Fachzeitschrift prüfen Gutachter die Arbeit. // Bilimsel bir dergide yayımlanmadan önce makaleyi hakemler inceler.', 'recenzenti'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['uzorak', 'grupa ispitanika koja se istražuje'], ['kontrolna grupa', 'grupa koja ne dobija tretman, radi poređenja'], ['varijabla', 'osobina koja se mijenja i mjeri'], ['recenzent', 'stručnjak koji ocjenjuje rad prije objave']], { i: I2.def }),
      K('word_categorization', [['research design // Forschungsdesign // araştırma tasarımı', ['uzorak', 'kontrolna grupa', 'varijabla', 'metodologija']], ['publication // Veröffentlichung // yayın', ['naučni časopis', 'recenzent', 'literatura']]]),
      C('vocabulary_in_context', 'Razlika između grupa nije bila ___, pa ne možemo ništa zaključiti.', ['statistički značajna', 'kontrolna', 'naučna'], 0),
      C('synonym_selection', 'korelacija = ?', ['povezanost', 'uzrok', 'greška'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read a popular-science article about an invented study on sleep and exams. // Lies einen populärwissenschaftlichen Artikel über eine erfundene Studie. // Uydurma bir araştırma hakkında popüler bilim makalesi okuyun.',
    r: 'ispitanik anketa',
    v: [
      vb('ispitati', 'ispitam,ispitaju,ispitao', 'to examine|to investigate // untersuchen // incelemek|araştırmak', { id: 'ispitati-b2' }),
      v('na osnovu toga', 'phrase', 'on that basis // auf dieser Grundlage // buna dayanarak'),
      n('ograničenje', 'n', 'ograničenja', 'limitation // die Einschränkung|Limitation // sınırlılık', { id: 'ogranicenje-b2' }),
      vb('generalizirati', 'generaliziram,generaliziraju,generalizirao', 'to generalise // verallgemeinern // genellemek'),
    ],
    rd: rd2('Spavaj, pa uči?', 'article',
      'Ovo je izmišljeno istraživanje, opisano kao vježba čitanja naučnopopularnog teksta.\n\nGrupa studenata psihologije s jednog (izmišljenog) fakulteta odlučila je ispitati staro pitanje: da li je bolje učiti cijelu noć prije ispita ili se naspavati? U istraživanju je učestvovalo šezdeset studenata prve godine. Polovina je noć prije ispita spavala najmanje sedam sati, a druga polovina manje od četiri.\n\nRezultati pokazuju da su studenti koji su spavali duže u prosjeku postigli bolje rezultate na ispitu. Razlika je bila najveća kod zadataka koji su tražili razumijevanje, a ne samo ponavljanje činjenica.\n\nZnači li to da je san „čarobni lijek“ za ispite? Autori su oprezni. Kao prvo, uzorak je mali i dolazi s jednog fakulteta, pa se rezultati ne mogu generalizirati. Kao drugo, studenti su sami birali grupu, a moguće je da oni koji su ionako bolje pripremljeni lakše odluče da spavaju. To je klasičan problem: korelacija nije isto što i uzročnost.\n\nNa osnovu toga autori predlažu novo istraživanje s nasumičnom podjelom u grupe. Do tada, njihov savjet zvuči kao savjet svake bake: uči na vrijeme, a noć prije ispita – spavaj.',
      [['naspavati se', 'to get enough sleep // sich ausschlafen // uykusunu almak'], ['čarobni', 'magic // Zauber- // sihirli'], ['oprezan', 'cautious // vorsichtig // temkinli'], ['uzročnost', 'causation // die Kausalität // nedensellik'], ['nasumičan', 'random // zufällig // rastgele']],
      [
        qi('Šta je glavna poruka teksta?', ['rezultati su zanimljivi, ali zbog ograničenja treba biti oprezan', 'san je dokazano čarobni lijek', 'učenje noću je najbolje'], 0),
        qs('Koliko studenata je učestvovalo u izmišljenom istraživanju?', ['šezdeset', 'šest stotina', 'šesnaest'], 0),
        qm('Koje ograničenje autori navode?', ['studenti su sami birali grupu', 'ispit je bio prelagan', 'nisu mjerili ocjene'], 0),
        qt('Autori tvrde da se rezultati mogu primijeniti na sve studente svijeta.', 1),
        qv('„Korelacija nije isto što i uzročnost“ znači da …', ['povezanost ne dokazuje da jedno uzrokuje drugo', 'statistika je uvijek pogrešna', 'uzrok je uvijek poznat'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the parts of the study description. // Ordne die Teile der Studienbeschreibung. // Araştırma açıklamasının bölümlerini sıralayın.', 'Pitanje istraživanja || Metoda i uzorak || Rezultati || Ograničenja || Prijedlog za novo istraživanje'),
      C('main_idea', 'Why does the text end with “every grandmother’s advice”? // Warum endet der Text mit dem Rat jeder Oma? // Metin neden “her ninenin tavsiyesi” ile bitiyor?', ['to show with humour that science sometimes confirms common sense // um humorvoll zu zeigen, dass Wissenschaft manchmal den gesunden Menschenverstand bestätigt // bilimin bazen sağduyuyu doğruladığını esprili biçimde göstermek için', 'to criticise science // um Wissenschaft zu kritisieren // bilimi eleştirmek için', 'to sell a product // um ein Produkt zu verkaufen // bir ürün satmak için'], 0),
      C('contextual_vocabulary', '„Nasumična podjela u grupe“ znači da …', ['slučaj odlučuje ko je u kojoj grupi', 'studenti sami biraju', 'profesori biraju najbolje'], 0),
    ],
  },
  3: {
    i: 'Impersonal academic style: utvrđeno je da, u radu se analizira, podaci su prikupljeni. // Unpersönlicher Wissenschaftsstil. // Kişisiz akademik üslup.',
    r: 'prikupiti',
    v: [
      v('utvrđeno je da', 'phrase', 'it was found that // es wurde festgestellt, dass // … saptanmıştır', { reg: 'formal' }),
      v('pokazalo se da', 'phrase', 'it turned out that // es hat sich gezeigt, dass // … ortaya çıktı', { reg: 'formal' }),
      n('ispitivanje', 'n', 'ispitivanja', 'investigation|study|test // die Untersuchung // inceleme|test'),
    ],
    s: [
      s('Podaci su prikupljeni anonimnom anketom tokom dva mjeseca.', 'The data were collected through an anonymous survey over two months. // Die Daten wurden über zwei Monate mit einer anonymen Umfrage erhoben. // Veriler iki ay boyunca anonim bir anketle toplandı.', 'prikupljeni', { reg: 'formal' }),
      s('Utvrđeno je da ispitanici koji više spavaju postižu bolje rezultate.', 'It was found that respondents who sleep more achieve better results. // Es wurde festgestellt, dass Befragte, die mehr schlafen, bessere Ergebnisse erzielen. // Daha çok uyuyan katılımcıların daha iyi sonuç aldığı saptanmıştır.', 'Utvrđeno je da', { reg: 'formal' }),
      s('U radu se analiziraju navike čitanja kod srednjoškolaca.', 'The paper analyses the reading habits of secondary-school pupils. // Die Arbeit analysiert die Lesegewohnheiten von Oberstufenschülern. // Çalışmada lise öğrencilerinin okuma alışkanlıkları analiz ediliyor.', 'analiziraju', { reg: 'formal' }),
    ],
    g: gn('bs-g-academic-style-intro', 'Academic texts report impersonally: Utvrđeno je da …, Pokazalo se da …, Može se zaključiti da …; se-passive (U radu se analizira …, Ispitivanje se provodilo …); biti-passive (Podaci su prikupljeni …). Alternatively, a consistent author-“we” (U ovom radu analiziramo …). Avoid “ja mislim”, colloquial words and absolute claims. // Unpersönlich berichten: Utvrđeno je da …, se-Passiv, biti-Passiv – oder konsequent „wir“. Kein „ja mislim“, keine Umgangssprache. // Kişisiz aktarın: Utvrđeno je da …, se-edilgeni, biti-edilgeni – ya da tutarlı “biz”. “ja mislim” ve günlük dil yok.',
      [['Na osnovu rezultata može se zaključiti da je hipoteza djelimično potvrđena.', 'On the basis of the results it can be concluded that the hypothesis was partly confirmed. // Auf Grundlage der Ergebnisse lässt sich schließen, dass die Hypothese teilweise bestätigt wurde. // Sonuçlara dayanarak hipotezin kısmen doğrulandığı sonucuna varılabilir.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Impersonal: “Mi smo analizirali odgovore.” → Odgovori … // Unpersönlich: // Kişisiz:', 'Odgovori su analizirani.|Odgovori su bili analizirani.'),
      I('sentence_transformation', 'se-passive: “Autori ispituju uticaj sna.” → U radu se … // se-Passiv: // se-edilgeni:', 'U radu se ispituje uticaj sna.'),
      C('correct_sentence_selection', 'Which sentence is in academic style? // Welcher Satz ist wissenschaftlich? // Hangisi akademik üslupta?', ['Pokazalo se da veličina uzorka utiče na rezultate.', 'Skroz je jasno da je uzorak bio mali.', 'Ja mislim da je to super istraživanje.'], 0),
      Z('fill_blank', '___ je da ispitanici iz manjih gradova više čitaju. (izmišljeni rezultat) :: Utvrđeno,Utvrđen,Utvrđena', ['Utvrđeno'], 'It was found that respondents from smaller towns read more. (invented result) // Es wurde festgestellt … (erfunden) // Saptanmıştır … (uydurma)'),
    ],
  },
  4: {
    i: 'Listen to a short conference talk. The speaker and her study are invented. // Hör einen kurzen Konferenzvortrag. Erfunden. // Kısa bir konferans sunumu dinleyin. Uydurma.',
    r: 'mjerenje zakljucak slajd',
    v: [
      n('izlaganje', 'n', 'izlaganja', 'presentation|talk (academic) // der Vortrag // sunum|bildiri'),
      v('kao što je vidljivo', 'phrase', 'as can be seen // wie ersichtlich // görüldüğü gibi', { reg: 'formal' }),
      v('hvala na pažnji', 'phrase', 'thank you for your attention // danke für Ihre Aufmerksamkeit // dinlediğiniz için teşekkürler'),
    ],
    s: [
      s('Kao što je vidljivo na slajdu, razlika između grupa je mala.', 'As can be seen on the slide, the difference between the groups is small. // Wie auf der Folie ersichtlich, ist der Unterschied zwischen den Gruppen gering. // Slaytta görüldüğü gibi gruplar arasındaki fark küçük.', 'Kao što je vidljivo'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What did the study investigate? // Was untersuchte die Studie? // Araştırma neyi inceledi?', ['the effect of school gardens on pupils’ interest in biology // den Einfluss von Schulgärten auf das Biologie-Interesse // okul bahçelerinin öğrencilerin biyolojiye ilgisine etkisi', 'air pollution // Luftverschmutzung // hava kirliliği', 'football results // Fußballergebnisse // futbol sonuçları'], 0, { i: LISTEN, a: 'Ovo je izmišljeno izlaganje. Poštovane kolegice i kolege, u ovom izlaganju predstavit ću rezultate istraživanja o uticaju školskih bašti na interes učenika za biologiju. Istraživanje je provedeno u četiri osnovne škole; u dvije su učenici tokom godine radili u školskoj bašti, a dvije su bile kontrolna grupa. Kao što je vidljivo na slajdu, interes za biologiju porastao je u obje grupe, ali nešto više u školama s baštom. Ipak, razlika nije statistički značajna, pa je potrebno veće istraživanje. Hvala na pažnji, rado ću odgovoriti na pitanja.' }),
      C('speaker_intention', 'Why does the speaker say a bigger study is needed? // Warum sagt sie, eine größere Studie sei nötig? // Konuşmacı neden daha büyük bir araştırma gerektiğini söylüyor?', ['because the difference was not statistically significant // weil der Unterschied nicht signifikant war // fark istatistiksel olarak anlamlı olmadığı için', 'because she ran out of money // weil das Geld ausging // parası bittiği için', 'because the pupils didn’t like gardens // weil die Schüler Gärten nicht mochten // öğrenciler bahçeleri sevmediği için'], 0, { a: 'Ipak, razlika nije statistički značajna, pa je potrebno veće istraživanje.' }),
      C('listen_select', 'How many schools took part? // Wie viele Schulen nahmen teil? // Kaç okul katıldı?', ['four // vier // dört', 'two // zwei // iki', 'fourteen // vierzehn // on dört'], 0, { a: 'Istraživanje je provedeno u četiri osnovne škole.' }),
      I('listen_type', I2.listen, 'Hvala na pažnji, rado ću odgovoriti na pitanja.', { a: 'Hvala na pažnji, rado ću odgovoriti na pitanja.' }),
    ],
  },
  5: {
    i: 'A lab meeting: something went wrong with the data. The team is invented. // Laborbesprechung: Probleme mit den Daten. Erfunden. // Laboratuvar toplantısı: verilerde sorun var. Uydurma.',
    r: 'eksperiment ponoviti',
    v: [
      n('greška u mjerenju', 'f', 'greške u mjerenju', 'measurement error // der Messfehler // ölçüm hatası'),
      n('rok za predaju', 'm', null, 'submission deadline // die Abgabefrist // teslim tarihi'),
      v('ne valja', 'phrase', 'it’s no good|something’s wrong // es taugt nicht // olmuyor|bir sorun var', { reg: 'colloquial' }),
    ],
    d: dl('Sastanak u laboratoriji // Laborbesprechung // Laboratuvar toplantısı', 'The head of the lab, Prof. Kurtović, and two doctoral students, Jasmin and Elma (all invented). // Laborleiterin Prof. Kurtović und zwei Doktoranden (erfunden). // Laboratuvar başkanı Prof. Kurtović ve iki doktora öğrencisi (uydurma).', [
      ['Prof. Kurtović', 'Dakle, gdje smo? Rok za predaju rada je za tri sedmice.', 'So, where are we? The submission deadline for the paper is in three weeks. // Also, wo stehen wir? Abgabefrist ist in drei Wochen. // Evet, ne durumdayız? Makalenin teslim tarihi üç hafta sonra.'],
      ['Jasmin', 'Imamo problem. Nešto ne valja s mjerenjima iz prošlog mjeseca – vrijednosti su nelogično visoke.', 'We have a problem. Something’s wrong with last month’s measurements – the values are illogically high. // Wir haben ein Problem. Mit den Messungen vom letzten Monat stimmt etwas nicht – die Werte sind unlogisch hoch. // Bir sorunumuz var. Geçen ayki ölçümlerde bir sorun var – değerler mantıksız derecede yüksek.'],
      ['Elma', 'Mislim da je greška u mjerenju. Instrument nije bio kalibriran nakon servisa.', 'I think it’s a measurement error. The instrument wasn’t calibrated after servicing. // Ich glaube, es ist ein Messfehler. Das Gerät wurde nach der Wartung nicht kalibriert. // Bence ölçüm hatası. Cihaz servisten sonra kalibre edilmedi.'],
      ['Prof. Kurtović', 'Onda nemamo izbora: te podatke ne smijemo koristiti. Morate ponoviti eksperiment.', 'Then we have no choice: we mustn’t use that data. You have to repeat the experiment. // Dann haben wir keine Wahl: Diese Daten dürfen wir nicht verwenden. Ihr müsst das Experiment wiederholen. // O zaman seçeneğimiz yok: bu verileri kullanamayız. Deneyi tekrarlamanız gerekiyor.'],
      ['Jasmin', 'A rok? Ne bismo li mogli samo izbaciti najviše vrijednosti?', 'And the deadline? Couldn’t we just remove the highest values? // Und die Frist? Könnten wir nicht einfach die höchsten Werte weglassen? // Peki teslim tarihi? En yüksek değerleri çıkarıp atamaz mıyız?'],
      ['Prof. Kurtović', 'Ne. To bi bilo „uljepšavanje“ podataka. Radije ću tražiti produženje roka nego objaviti nešto u šta nismo sigurni.', 'No. That would be “beautifying” the data. I’d rather ask for an extension than publish something we’re not sure of. // Nein. Das wäre „Schönen“ der Daten. Ich bitte lieber um Fristverlängerung, als etwas Unsicheres zu veröffentlichen. // Hayır. Bu, verileri “güzelleştirmek” olur. Emin olmadığımız bir şeyi yayımlamaktansa süre uzatımı istemeyi tercih ederim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What caused the problem? // Was verursachte das Problem? // Soruna ne yol açtı?', ['an uncalibrated instrument // ein unkalibriertes Gerät // kalibre edilmemiş bir cihaz', 'a lost file // eine verlorene Datei // kayıp bir dosya', 'a power cut // ein Stromausfall // elektrik kesintisi'], 0),
      C('dialogue_comprehension', 'Why does the professor reject Jasmin’s idea? // Warum lehnt die Professorin Jasmins Idee ab? // Profesör Jasmin’in fikrini neden reddediyor?', ['it would be manipulating the data // es wäre Datenmanipulation // veri manipülasyonu olurdu', 'it takes too long // es dauert zu lange // çok uzun sürer', 'it is too expensive // es ist zu teuer // çok pahalı'], 0),
      C('scenario_decision', 'Your results don’t support your hypothesis a week before the deadline. What is the most honest step? // Deine Ergebnisse stützen die Hypothese nicht. // Sonuçlarınız hipotezi desteklemiyor.', ['Prikazati rezultate onakve kakvi jesu i objasniti moguće razloge.', 'Promijeniti brojeve.', 'Izbaciti neugodne podatke bez objašnjenja.'], 0),
    ],
  },
  6: {
    i: 'Expressing certainty: nesumnjivo, vjerovatno, čini se da, nije isključeno da. // Grade der Gewissheit. // Kesinlik derecesi.',
    r: 'vjerovatno',
    v: [
      v('nesumnjivo', 'adverb', 'undoubtedly // zweifellos // kuşkusuz'),
      v('po svemu sudeći', 'phrase', 'by all accounts|apparently // allem Anschein nach // her şeye bakılırsa'),
      v('nije isključeno da', 'phrase', 'it cannot be ruled out that // es ist nicht ausgeschlossen, dass // … olasılığı göz ardı edilemez'),
      v('teško je reći', 'phrase', 'it’s hard to say // schwer zu sagen // söylemesi zor'),
    ],
    s: [
      s('Po svemu sudeći, razlika je posljedica greške u mjerenju.', 'By all accounts, the difference is the result of a measurement error. // Allem Anschein nach ist der Unterschied die Folge eines Messfehlers. // Her şeye bakılırsa fark bir ölçüm hatasının sonucu.', 'Po svemu sudeći'),
      s('Nije isključeno da je na rezultate uticalo i vrijeme ispitivanja.', 'It cannot be ruled out that the timing of the test also influenced the results. // Es ist nicht ausgeschlossen, dass auch der Zeitpunkt die Ergebnisse beeinflusste. // Test zamanının da sonuçları etkilemiş olması göz ardı edilemez.', 'Nije isključeno'),
    ],
    g: gn('bs-g-academic-style-intro', 'Match the expression to your evidence. High certainty: nesumnjivo, nedvojbeno, jasno je da (only with strong evidence). Medium: vjerovatno, po svemu sudeći, čini se da, rezultati ukazuju na. Low: moguće je da, nije isključeno da, može se pretpostaviti da. In speech: teško je reći, koliko vidim. Overusing high certainty sounds unscientific; overusing hedges sounds unsure – balance. // Ausdruck an die Beweislage anpassen: hoch (nesumnjivo), mittel (vjerovatno, čini se da), niedrig (nije isključeno da). Ausgewogen bleiben. // İfadeyi kanıta göre seçin: yüksek (nesumnjivo), orta (vjerovatno, čini se da), düşük (nije isključeno da). Dengeli olun.',
      [['Rezultati ukazuju na povezanost, ali uzročnost nije dokazana.', 'The results indicate a connection, but causation has not been proven. // Die Ergebnisse deuten auf einen Zusammenhang hin, Kausalität ist aber nicht bewiesen. // Sonuçlar bir ilişkiye işaret ediyor ama nedensellik kanıtlanmadı.']]),
    xa: 'o0 t1',
    x: [
      O('word_ordering', 'Order from most to least certain. // Ordne von sicher zu unsicher. // En kesinden en az kesine sıralayın.', ['nesumnjivo', 'vjerovatno', 'nije isključeno da']),
      C('correct_sentence_selection', 'A small study (30 people) found a weak correlation. Which sentence is appropriate? // Kleine Studie, schwache Korrelation. Welcher Satz passt? // Küçük bir araştırma zayıf bir korelasyon buldu. Hangi cümle uygun?', ['Rezultati ukazuju na moguću povezanost, ali potrebno je veće istraživanje.', 'Nesumnjivo je dokazano da je to uzrok.', 'Svi ljudi na svijetu su takvi.'], 0),
      K('word_categorization', [['high certainty // hohe Gewissheit // yüksek kesinlik', ['nesumnjivo', 'nedvojbeno']], ['low certainty // geringe Gewissheit // düşük kesinlik', ['nije isključeno da', 'moguće je da', 'teško je reći']]]),
      I('sentence_transformation', 'Soften: “Kafa uzrokuje nesanicu.” → Čini se da … // Abschwächen: // Yumuşatın:', 'Čini se da kafa utiče na nesanicu.|Čini se da kafa može uzrokovati nesanicu.|Čini se da kafa uzrokuje nesanicu.'),
    ],
  },
  7: {
    i: 'Culture: research and academia in BiH. // Kultur: Forschung und Wissenschaft in BiH. // Kültür: BiH’de araştırma ve akademi.',
    r: 'odliv-mozgova akademija fakultet univerzitet',
    v: [
      n('akademik', 'm', 'akademici', 'academician (member of an academy) // das Akademiemitglied // akademi üyesi'),
      n('naučna saradnja', 'f', null, 'scientific cooperation // die wissenschaftliche Zusammenarbeit // bilimsel işbirliği'),
      v('nedovoljno finansiran', 'adjective', 'underfunded // unterfinanziert // yetersiz finanse edilen', { f: { f: 'nedovoljno finansirana', n: 'nedovoljno finansirano' } }),
    ],
    c: 'The Academy of Sciences and Arts of Bosnia and Herzegovina (Akademija nauka i umjetnosti Bosne i Hercegovine, ANUBiH) in Sarajevo is the country’s highest scientific and artistic institution; it grew out of a scientific society founded after the Second World War and has had the status of an academy since 1966. The modern University of Sarajevo was founded in 1949; today there are public universities in several cities, including Banja Luka, Tuzla, Mostar, Zenica, Bihać and East Sarajevo, as well as private universities. Researchers in BiH often point out that science is underfunded and that many young scientists leave for jobs abroad (“brain drain”). At the same time, international cooperation, for example in EU research programmes, gives opportunities for joint projects, and some research groups and IT companies work closely with universities. (Facts to be checked by a reviewer.) // Die Akademie der Wissenschaften und Künste von BiH (ANUBiH) in Sarajevo ist die höchste wissenschaftliche und künstlerische Institution; sie ging aus einer nach dem Zweiten Weltkrieg gegründeten wissenschaftlichen Gesellschaft hervor und ist seit 1966 Akademie. Die moderne Universität Sarajevo wurde 1949 gegründet; heute gibt es öffentliche Universitäten u. a. in Banja Luka, Tuzla, Mostar, Zenica, Bihać und Ost-Sarajevo sowie private Hochschulen. Forschende weisen oft auf Unterfinanzierung und Abwanderung junger Wissenschaftler hin. Internationale Zusammenarbeit, etwa in EU-Forschungsprogrammen, bietet Chancen. (Noch zu prüfen.) // Saraybosna’daki Bosna-Hersek Bilimler ve Sanatlar Akademisi (ANUBiH) ülkenin en yüksek bilim ve sanat kurumudur; İkinci Dünya Savaşı’ndan sonra kurulan bir bilim derneğinden doğmuş ve 1966’dan beri akademi statüsündedir. Modern Saraybosna Üniversitesi 1949’da kuruldu; bugün aralarında Banja Luka, Tuzla, Mostar, Zenica, Bihać ve Doğu Saraybosna’nın da bulunduğu birçok şehirde devlet üniversiteleri ve özel üniversiteler var. Araştırmacılar bilimin yetersiz finanse edildiğine ve birçok genç bilim insanının yurt dışına gittiğine (“beyin göçü”) sık sık dikkat çekiyor. Öte yandan AB araştırma programları gibi uluslararası işbirlikleri ortak projeler için fırsat sunuyor. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Mnogi istraživači smatraju da je nauka u BiH nedovoljno finansirana.', 'Many researchers think that science in BiH is underfunded. // Viele Forschende halten die Wissenschaft in BiH für unterfinanziert. // Birçok araştırmacı BiH’de bilimin yetersiz finanse edildiğini düşünüyor.', 'nedovoljno finansirana'),
      s('Međunarodna naučna saradnja otvara nove mogućnosti za mlade istraživače.', 'International scientific cooperation opens new opportunities for young researchers. // Internationale wissenschaftliche Zusammenarbeit eröffnet jungen Forschenden neue Möglichkeiten. // Uluslararası bilimsel işbirliği genç araştırmacılara yeni fırsatlar açıyor.', 'naučna saradnja'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kada je osnovan moderni Univerzitet u Sarajevu?', ['1949. godine', '1966. godine', '1878. godine'], 0, { p: 'Moderni Univerzitet u Sarajevu osnovan je 1949. godine. Danas u Bosni i Hercegovini postoji više javnih i privatnih univerziteta.' }),
      C('true_false', 'ANUBiH has had the status of an academy since 1966. // ANUBiH ist seit 1966 eine Akademie. // ANUBiH 1966’dan beri akademi statüsünde.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      M('word_matching', [['ANUBiH', 'akademija nauka i umjetnosti'], ['odliv mozgova', 'odlazak stručnjaka u inostranstvo'], ['akademik', 'član akademije'], ['univerzitet', 'visokoškolska ustanova']]),
    ],
  },
  8: {
    i: 'Write an abstract for a (real or invented) study. // Schreib ein Abstract. // Bir özet yazın.',
    r: 'sazetak',
    v: [
      n('ključne riječi', 'f', null, 'keywords // die Schlüsselwörter // anahtar kelimeler', { n: 'Plural. // Plural. // Çoğul.' }),
      v('cilj rada je', 'phrase', 'the aim of the paper is // Ziel der Arbeit ist // çalışmanın amacı', { reg: 'formal' }),
    ],
    s: [
      s('Cilj rada je ispitati uticaj sna na uspjeh na ispitima.', 'The aim of the paper is to examine the effect of sleep on exam success. // Ziel der Arbeit ist es, den Einfluss des Schlafs auf den Prüfungserfolg zu untersuchen. // Çalışmanın amacı uykunun sınav başarısına etkisini incelemektir.', 'Cilj rada je', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('summarization', 'Write an abstract (130–160 words) for the invented sleep study (lesson 2) or the invented school-garden study (lesson 4): aim, method, sample, main results, limitations, conclusion, 3–5 keywords. Impersonal style, cautious language, state that the study is invented. // Schreib ein Abstract (130–160 Wörter) für eine der erfundenen Studien. // Uydurma araştırmalardan biri için özet yazın (130–160 kelime).', 130, 160,
        'Sažetak (izmišljeno istraživanje)\n\nCilj rada je ispitati povezanost između dužine sna noć prije ispita i uspjeha na ispitu kod studenata prve godine. Istraživanje je provedeno na uzorku od šezdeset studenata psihologije jednog fakulteta. Ispitanici su podijeljeni u dvije grupe: oni koji su spavali najmanje sedam sati i oni koji su spavali manje od četiri sata. Uspjeh je mjeren bodovima na pismenom ispitu.\n\nRezultati pokazuju da su studenti iz prve grupe u prosjeku postigli bolje rezultate, posebno u zadacima koji zahtijevaju razumijevanje. Međutim, zbog malog uzorka i činjenice da su ispitanici sami birali grupu, rezultati se ne mogu generalizirati, niti se može govoriti o uzročnosti. Predlaže se ponavljanje istraživanja s nasumičnom podjelom ispitanika.\n\nKljučne riječi: san, uspjeh na ispitu, studenti, učenje, korelacija',
        ck2('Impersonal style and cautious language. // Unpersönlich und vorsichtig. // Kişisiz ve temkinli üslup.', 'Aim, method, results, limitations, keywords. // Ziel, Methode, Ergebnisse, Grenzen, Schlüsselwörter. // Amaç, yöntem, sonuçlar, sınırlılıklar, anahtar kelimeler.', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      C('appropriate_response', 'Which sentence belongs in an abstract? // Welcher Satz gehört in ein Abstract? // Hangi cümle özete aittir?', ['Rezultati ukazuju na povezanost između sna i uspjeha.', 'Super smo se zabavili radeći istraživanje.', 'Ja lično volim spavati.'], 0),
    ],
  },
  9: {
    i: 'Present results orally and answer questions. // Ergebnisse mündlich präsentieren und Fragen beantworten. // Sonuçları sözlü sunmak ve soruları yanıtlamak.',
    v: [
      v('dobro pitanje', 'phrase', 'good question // gute Frage // güzel soru'),
      v('to prevazilazi okvire', 'phrase', 'that goes beyond the scope // das sprengt den Rahmen // bu, kapsamı aşıyor', { reg: 'formal' }),
    ],
    s: [
      s('Dobro pitanje – nažalost, to prevazilazi okvire ovog istraživanja.', 'Good question – unfortunately that goes beyond the scope of this study. // Gute Frage – leider sprengt das den Rahmen dieser Studie. // Güzel soru – maalesef bu araştırmanın kapsamını aşıyor.', 'prevazilazi okvire', { reg: 'formal' }),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present the results of one invented study from this chapter (or a small survey you did yourself) in 2 minutes: aim, method, main results (“kao što je vidljivo …”), limitations, conclusion. Then answer an imagined question politely. // Präsentiere die Ergebnisse (2 Minuten). // Sonuçları sunun (2 dakika).', m: 'Poštovane kolegice i kolege, predstavit ću rezultate jednog malog, izmišljenog istraživanja o školskim baštama. Cilj je bio ispitati da li rad u bašti povećava interes učenika za biologiju. U istraživanju su učestvovale četiri škole, od kojih su dvije bile kontrolna grupa. Kao što je vidljivo na grafikonu, interes je porastao u obje grupe, ali nešto više u školama s baštom. Ipak, razlika nije statistički značajna, pa rezultate treba tumačiti oprezno. Glavno ograničenje je mali uzorak. Zaključak je da ideja ima potencijala, ali je potrebno veće istraživanje. Hvala na pažnji.' }, { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      C('appropriate_response', 'Someone asks a question outside your study. You say: // Jemand fragt etwas außerhalb deiner Studie. // Biri araştırmanız dışında bir soru soruyor.', ['Dobro pitanje – to prevazilazi okvire ovog istraživanja, ali bilo bi zanimljivo ispitati.', 'To nije važno.', 'Sigurno je tako, ne treba provjeravati.'], 0),
    ],
  },
  10: {
    i: 'Review: research vocabulary, academic style, degrees of certainty. // Wiederholung: Forschungswortschatz, Wissenschaftsstil, Gewissheit. // Tekrar: araştırma kelimeleri, akademik üslup, kesinlik.',
    r: '*', xm: 6,
    s: [
      s('Na osnovu prikupljenih podataka može se pretpostaviti da postoji korelacija.', 'On the basis of the data collected it can be assumed that there is a correlation. // Auf Grundlage der erhobenen Daten kann man eine Korrelation annehmen. // Toplanan verilere dayanarak bir korelasyon olduğu varsayılabilir.', 'pretpostaviti'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Grupa koja ne dobija tretman zove se ___ grupa.', ['kontrolna', 'značajna', 'naučna'], 0),
      I('sentence_transformation', 'Academic: “Mi smo utvrdili da …” → … je da … // Wissenschaftlich: // Akademik:', 'Utvrđeno je da …|Utvrđeno je da'),
      C('antonym_selection', 'nesumnjivo ↔ ?', ['upitno', 'sigurno', 'jasno'], 0, { i: I2.ant }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Korelacija nije isto što i uzročnost.', { a: 'Korelacija nije isto što i uzročnost.' }),
      C('listen_select', 'What does the announcement say? // Was sagt die Ankündigung? // Duyuru ne diyor?', ['the conference call for papers deadline is extended // die Einreichungsfrist wurde verlängert // bildiri gönderme süresi uzatıldı', 'the conference is cancelled // die Konferenz fällt aus // konferans iptal edildi', 'only professors may attend // nur Professoren dürfen teilnehmen // sadece profesörler katılabilir'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Rok za prijavu sažetaka za studentsku konferenciju produžen je do kraja mjeseca. Sažetak ne smije imati više od dvjesto pedeset riječi.' }),
    ],
  },
};
