// C1 c25 Pedagogija – Education: academic style, hedging, describing methods. Schools, studies and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Education vocabulary: didactics, inclusion, differentiated teaching, formative assessment, teaching assistant. // Pädagogischer Wortschatz. // Eğitim bilimi kelimeleri.',
    r: 'ishod-ucenja kurikulum ocjenjivanje dopunska-nastava maternji-jezik',
    v: [
      n('didaktika', 'f', null, 'didactics // die Didaktik // öğretim bilgisi'),
      n('metodika', 'f', null, 'subject methodology (teaching methods of a subject) // die Fachdidaktik // özel öğretim yöntemleri'),
      n('inkluzija', 'f', null, 'inclusion // die Inklusion // kapsayıcı eğitim|kaynaştırma'),
      v('inkluzivan', 'adjective', 'inclusive // inklusiv // kapsayıcı', { f: { f: 'inkluzivna', n: 'inkluzivno' } }),
      n('asistent u nastavi', 'm', 'asistenti u nastavi', 'teaching assistant // die Schulbegleitung|Assistenzkraft // öğretmen yardımcısı'),
      v('diferencirana nastava', 'phrase', 'differentiated teaching // der differenzierte Unterricht // farklılaştırılmış öğretim'),
      v('formativno ocjenjivanje', 'phrase', 'formative assessment // die formative Beurteilung // biçimlendirici değerlendirme'),
      v('sumativno ocjenjivanje', 'phrase', 'summative assessment // die summative Beurteilung // düzey belirleyici değerlendirme'),
      n('zbornica', 'f', 'zbornice', 'staff room // das Lehrerzimmer // öğretmenler odası'),
      n('poteškoće u učenju', 'f', null, 'learning difficulties // die Lernschwierigkeiten // öğrenme güçlükleri', { n: 'Plural noun phrase. // Pluralausdruck. // Çoğul ifade.' }),
    ],
    s: [
      s('Formativno ocjenjivanje daje učeniku povratnu informaciju tokom učenja, a ne samo na kraju.', 'Formative assessment gives the pupil feedback during learning, not only at the end. // Formative Beurteilung gibt Feedback während des Lernens. // Biçimlendirici değerlendirme öğrenciye yalnızca sonda değil, öğrenme sürecinde geri bildirim verir.', 'Formativno ocjenjivanje'),
      s('U inkluzivnom razredu asistent u nastavi pomaže učenicima s poteškoćama u učenju.', 'In an inclusive class the teaching assistant helps pupils with learning difficulties. // In einer inklusiven Klasse hilft die Assistenzkraft … // Kapsayıcı bir sınıfta öğretmen yardımcısı öğrenme güçlüğü olan öğrencilere yardım eder.', 'asistent u nastavi'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['didaktika', 'nauka o poučavanju i učenju'], ['inkluzija', 'uključivanje sve djece u redovno obrazovanje'], ['sumativno ocjenjivanje', 'ocjenjivanje na kraju perioda učenja'], ['diferencirana nastava', 'prilagođavanje zadataka različitim učenicima']], { i: I3.def }),
      K('word_categorization', [['assessment // Beurteilung // değerlendirme', ['formativno ocjenjivanje', 'sumativno ocjenjivanje', 'ocjena']], ['support // Unterstützung // destek', ['asistent u nastavi', 'dopunska nastava', 'diferencirana nastava']], ['science of teaching // Lehrwissenschaft // öğretim bilimi', ['didaktika', 'metodika', 'kurikulum']]]),
      C('vocabulary_in_context', 'Nastavnici su se na odmoru okupili u ___.', ['zbornici', 'inkluziji', 'didaktici'], 0),
      C('antonym_selection', 'formativno ↔ ?', ['sumativno', 'inkluzivno', 'diferencirano'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an academic-style article on inclusive schools (invented case). // Lies einen Fachartikel über inklusive Schulen. // Kapsayıcı okullar üzerine bir makale okuyun.',
    v: [
      n('pristupačnost', 'f', null, 'accessibility // die Barrierefreiheit // erişilebilirlik'),
      v('individualni obrazovni program', 'phrase', 'individual education plan // der individuelle Förderplan // bireyselleştirilmiş eğitim programı'),
    ],
    rd: rd2('Inkluzija: između zakona i učionice', 'academic',
      'Ovo je izmišljen članak; škola i podaci su izmišljeni.\n\nInkluzivno obrazovanje podrazumijeva da sva djeca, bez obzira na razvojne poteškoće, invaliditet ili socijalno porijeklo, imaju pravo da se obrazuju u redovnim školama. Taj princip prihvaćen je u brojnim međunarodnim dokumentima, kao i u obrazovnim propisima u regiji. Ipak, čini se da između propisa i svakodnevne prakse u učionici i dalje postoji značajan jaz.\n\nU jednoj izmišljenoj osnovnoj školi provedeno je jednogodišnje praćenje uvođenja inkluzivne nastave. Za šest učenika izrađeni su individualni obrazovni programi, angažovana su dva asistenta u nastavi, a nastavnici su prošli kratku obuku iz diferencirane nastave. Rezultati ukazuju na to da su učenici s poteškoćama napredovali, posebno u socijalnim vještinama. Istovremeno, nastavnici navode da im nedostaje vremena za pripremu, te da obuka nije bila dovoljna.\n\nNa osnovu ovih nalaza moglo bi se zaključiti da je inkluzija moguća, ali da zavisi od nekoliko uslova: dovoljnog broja asistenata, kontinuirane edukacije nastavnika, pristupačnosti prostora i saradnje s roditeljima. Treba, međutim, naglasiti da je riječ o jednoj školi i malom uzorku, pa se rezultati ne mogu generalizovati.\n\nZaključno, inkluzija se ne može svesti na zakonsku obavezu. Ona zahtijeva promjenu kulture škole – od pitanja „Može li ovo dijete u naš razred?“ ka pitanju „Kako naš razred može biti dobar za ovo dijete?“',
      [['jaz', 'gap // die Kluft // uçurum|açıklık'], ['praćenje', 'monitoring|follow-up // die Begleitung|Beobachtung // izleme'], ['izraditi', 'to draw up // erstellen // hazırlamak'], ['kontinuiran', 'continuous // kontinuierlich // sürekli'], ['svesti na', 'to reduce to // reduzieren auf // indirgemek']],
      [
        qi('Šta je glavna teza članka?', ['inkluzija je moguća, ali zahtijeva uslove i promjenu kulture škole', 'inkluzija ne funkcioniše', 'zakoni su dovoljni'], 0),
        qs('Koliko asistenata u nastavi je angažovano u izmišljenoj školi?', ['dva', 'šest', 'nijedan'], 0),
        qm('Šta nastavnici navode kao problem?', ['nedostatak vremena za pripremu i nedovoljnu obuku', 'previše asistenata', 'nezainteresovane učenike'], 0),
        qt('Autori tvrde da se rezultati mogu generalizovati na sve škole.', 1),
        qv('„Jaz između propisa i prakse“ znači …', ['razliku između onoga što piše i onoga što se dešava', 'dobru saradnju', 'novi zakon'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'definicija i jaz između propisa i prakse'], ['2. pasus', 'primjer jedne škole i rezultati'], ['3. pasus', 'uslovi i ograničenja'], ['4. pasus', 'zaključak: promjena kulture škole']], { i: I3.head }),
      C('long_reading', 'Which sentence is a methodological limitation? // Welcher Satz nennt eine Limitation? // Hangisi yöntemsel bir kısıtlılık?', ['Riječ je o jednoj školi i malom uzorku, pa se rezultati ne mogu generalizovati.', 'Inkluzija je moguća.', 'Nastavnici su prošli obuku.'], 0),
    ],
  },
  3: {
    i: 'Hedging in academic claims: čini se da, moglo bi se zaključiti, rezultati upućuju na, u izvjesnoj mjeri. // Vorsichtige Formulierungen. // Akademik iddialarda ihtiyat.',
    r: 'u-izvjesnoj-mjeri',
    v: [
      v('moglo bi se zaključiti', 'phrase', 'one might conclude // man könnte schließen // … sonucuna varılabilir', { reg: 'formal' }),
      v('ne može se isključiti', 'phrase', 'it cannot be ruled out // es kann nicht ausgeschlossen werden // göz ardı edilemez', { reg: 'formal' }),
    ],
    s: [
      s('Rezultati u izvjesnoj mjeri potvrđuju hipotezu, ali ne može se isključiti uticaj drugih faktora.', 'The results confirm the hypothesis to a certain extent, but the influence of other factors cannot be ruled out. // Die Ergebnisse bestätigen die Hypothese in gewissem Maße … // Sonuçlar hipotezi belli ölçüde doğruluyor ama başka faktörlerin etkisi göz ardı edilemez.', 'u izvjesnoj mjeri'),
      s('Na osnovu ovih podataka moglo bi se zaključiti da kraći časovi poboljšavaju pažnju.', 'Based on these data one might conclude that shorter lessons improve attention. // Auf Grundlage dieser Daten könnte man schließen … // Bu verilere dayanarak kısa derslerin dikkati artırdığı sonucuna varılabilir.', 'moglo bi se zaključiti'),
    ],
    g: gn('bs-g-hedging', 'Academic claims are graded by certainty: strong (Rezultati pokazuju da …, Utvrđeno je da …), medium (Rezultati upućuju na to da …, Podaci sugerišu …), weak (Čini se da …, Moglo bi se zaključiti …, Moguće je da …), and limiting (u izvjesnoj mjeri, barem djelimično, u ovom uzorku). Hedging also includes acknowledging limits (Ne može se isključiti …, Rezultati se ne mogu generalizovati …). Overhedging (Možda bi se moglo, eventualno, reći da …) makes a text vague – choose one hedge per claim. // Abstufung der Sicherheit: stark (pokazuju), mittel (upućuju na), schwach (čini se), einschränkend (u izvjesnoj mjeri); Grenzen nennen; nicht überhäufen. // Kesinlik dereceleri: güçlü (pokazuju), orta (upućuju na), zayıf (čini se), sınırlayıcı (u izvjesnoj mjeri); sınırları belirtin; aşırı ihtiyattan kaçının.',
      [['Podaci sugerišu da je program barem djelimično uspješan.', 'The data suggest that the programme is at least partly successful. // Die Daten legen nahe … // Veriler programın en azından kısmen başarılı olduğunu düşündürüyor.']]),
    xa: 'o1 t0',
    x: [
      O('sentence_ordering', 'Order from most to least certain. // Von sicher nach unsicher. // En kesinden en az kesine.', 'Rezultati pokazuju da … || Rezultati upućuju na to da … || Čini se da … || Moguće je da …'),
      I('sentence_transformation', 'Hedge the claim: “Ova metoda je najbolja za sve učenike.” // Abschwächen. // İhtiyatlı hale getirin.', 'Čini se da je ova metoda djelotvorna za mnoge učenike.|Rezultati upućuju na to da je ova metoda djelotvorna za većinu učenika.|Moguće je da je ova metoda korisna za mnoge učenike.'),
      C('correct_sentence_selection', 'Which sentence is over-hedged? // Welcher Satz ist überabgeschwächt? // Hangisi aşırı ihtiyatlı?', ['Možda bi se eventualno moglo reći da bi program mogao biti donekle koristan.', 'Čini se da je program koristan.', 'Program je, u izvjesnoj mjeri, koristan.'], 0),
      Z('fill_blank', 'Ne može se ___ da su rezultati posljedica sezone.', ['isključiti :: isključiti,uključiti,zaključiti'], 'It cannot be ruled out that the results are due to the season. // … nicht auszuschließen … // … göz ardı edilemez.'),
    ],
  },
  4: {
    i: 'Listen to an invented lecture from a teacher-training course. // Hör eine erfundene Vorlesung aus der Lehrerbildung. // Uydurma bir öğretmen eğitimi dersi dinleyin.',
    v: [
      n('pedagoški asistent', 'm', null, 'pedagogical advisor (in school) // der Schulpädagoge // okul pedagogu', { n: 'In BiH schools also pedagog/pedagogica. // Auch pedagog. // pedagog da denir.' }),
      v('aktivno učenje', 'phrase', 'active learning // aktives Lernen // aktif öğrenme'),
    ],
    s: [
      s('Aktivno učenje znači da učenici rade, pitaju i razgovaraju, a ne samo slušaju.', 'Active learning means pupils work, ask and discuss, not just listen. // Aktives Lernen heißt … // Aktif öğrenme öğrencilerin yalnızca dinlemesi değil, çalışması, sorması ve tartışması demektir.', 'Aktivno učenje'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the lecturer say about the “10 minutes” rule? // Was sagt die Dozentin zur „10-Minuten-Regel“? // Hoca “10 dakika” kuralı hakkında ne diyor?', ['it is a useful guideline, but research on it is not conclusive // nützliche Richtlinie, Forschung nicht eindeutig // yararlı bir kılavuz ama araştırmalar kesin değil', 'it is a proven law // ein bewiesenes Gesetz // kanıtlanmış bir yasa', 'it is nonsense // Unsinn // saçmalık'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. – Često ćete čuti da učenici mogu pratiti predavanje samo deset minuta. To je korisno pravilo za planiranje, ali budite oprezni: istraživanja o tome nisu jednoznačna, a pažnja zavisi od uzrasta, teme i načina rada. Ono što se čini pouzdanijim jeste da aktivno učenje – rad u parovima, kratka pitanja, rješavanje problema – u prosjeku vodi boljem razumijevanju od samog slušanja. Zato vam predlažem jednostavno pravilo: nakon svakog kratkog objašnjenja, dajte učenicima nešto da urade. Ne mora biti savršeno. Važno je da mozak ne ostane pasivan.' }),
      C('speaker_intention', 'Why does the lecturer say “budite oprezni”? // Warum „Seien Sie vorsichtig“? // Hoca neden “dikkatli olun” diyor?', ['to warn against treating a popular rule as proven fact // nicht als bewiesene Tatsache behandeln // popüler bir kuralı kanıtlanmış gerçek saymamak için', 'because the room is dangerous // der Raum ist gefährlich // oda tehlikeli', 'to end the lecture // um zu enden // dersi bitirmek için'], 0, { a: 'To je korisno pravilo za planiranje, ali budite oprezni: istraživanja o tome nisu jednoznačna.' }),
      M('listen_match', [['pravilo od 10 minuta', 'korisno, ali nije dokazano'], ['aktivno učenje', 'pouzdanije prema istraživanjima'], ['primjeri', 'rad u parovima, kratka pitanja'], ['savjet', 'poslije objašnjenja – zadatak']], { i: LISTEN, a: 'Pravilo od deset minuta je korisno, ali nije dokazano. Aktivno učenje je pouzdanije. Primjeri su rad u parovima i kratka pitanja. Savjet: poslije svakog objašnjenja dajte zadatak.' }),
      I('listen_type', I3.listen, 'Važno je da mozak ne ostane pasivan.', { a: 'Važno je da mozak ne ostane pasivan.' }),
    ],
  },
  5: {
    i: 'Describing methods academically: primjenom metode, na uzorku od, provedeno je, korišten je upitnik. // Methoden beschreiben. // Yöntem betimleme.',
    r: 'polustrukturirani-intervju',
    v: [
      v('primjenom metode', 'phrase', 'by applying the method // durch Anwendung der Methode // yöntemin uygulanmasıyla', { reg: 'formal' }),
      v('na uzorku od', 'phrase', 'on a sample of // an einer Stichprobe von // … kişilik bir örneklemde', { reg: 'formal' }),
      n('upitnik', 'm', 'upitnici', 'questionnaire // der Fragebogen // anket formu', { id: 'upitnik-c1' }),
    ],
    s: [
      s('Istraživanje je provedeno na uzorku od 120 nastavnika primjenom upitnika i polustrukturiranih intervjua.', 'The study was carried out on a sample of 120 teachers using a questionnaire and semi-structured interviews. // Die Studie wurde an 120 Lehrkräften mit Fragebogen und Interviews durchgeführt. // Araştırma 120 öğretmenlik bir örneklemde anket ve yarı yapılandırılmış görüşmeler kullanılarak yapıldı.', 'na uzorku od', { no: true }),
    ],
    g: gn('bs-g-academic-style', 'Method sections are impersonal and nominal: biti-passive (Istraživanje je provedeno …, Podaci su prikupljeni …), se-forms for procedure (Uzorak se sastojao od …), instrumental of means (primjenom metode, korištenjem upitnika, putem intervjua), precise numbers (na uzorku od 120 ispitanika, u periodu od … do …), and sequence markers (Najprije …, Zatim …, Na kraju …). Instrumental chains with verbal nouns are typical but should not become too long: prefer “Podaci su prikupljeni upitnikom” over “Prikupljanje podataka izvršeno je primjenom upitnika”. // Methodenteil: Passiv mit biti, se-Formen, Instrumental der Mittel (primjenom metode), genaue Zahlen, Reihenfolgemarker; Nominalketten nicht überdehnen. // Yöntem bölümü: biti edilgeni, se yapıları, araç belirten -la hâli (primjenom metode), kesin sayılar, sıra belirteçleri; isim zincirlerini uzatmayın.',
      [['Najprije je proveden upitnik, a zatim su s dijelom ispitanika vođeni intervjui.', 'First a questionnaire was administered, and then interviews were held with some of the respondents. // Zuerst Fragebogen, dann Interviews. // Önce anket uygulandı, ardından katılımcıların bir kısmıyla görüşmeler yapıldı.']]),
    xa: 'o0 t0',
    x: [
      I('sentence_transformation', 'Simplify the nominal chain: “Prikupljanje podataka izvršeno je primjenom upitnika.” // Vereinfache. // Sadeleştirin.', 'Podaci su prikupljeni upitnikom.|Podaci su prikupljeni pomoću upitnika.|Podaci su prikupljeni putem upitnika.'),
      Z('multiple_blanks', 'Istraživanje je ___ na uzorku od 80 učenika, a podaci su ___ statistički.', ['provedeno :: provedeno,provela,provodi', 'analizirani :: analizirani,analizirao,analiza'], 'The study was conducted on a sample of 80 pupils, and the data were analysed statistically. // Die Studie wurde an 80 Schülern durchgeführt … // Araştırma 80 öğrencilik bir örneklemde yapıldı, veriler istatistiksel olarak analiz edildi.'),
      O('sentence_ordering', 'Order the method description. // Ordne die Methodenbeschreibung. // Yöntem betimlemesini sıralayın.', 'Uzorak se sastojao od 80 učenika osmog razreda. || Najprije je proveden upitnik o navikama učenja. || Zatim su s dvanaest učenika vođeni intervjui. || Na kraju su podaci analizirani statistički i kvalitativno.'),
      C('correct_sentence_selection', 'Which is typical of a method section? // Was ist typisch für den Methodenteil? // Yöntem bölümüne özgü olan hangisi?', ['Podaci su prikupljeni u periodu od marta do juna 2025.', 'Mislim da su podaci super.', 'Hajde da vidimo šta smo dobili!'], 0),
    ],
  },
  6: {
    i: 'In the staff room: teachers discuss a new method (invented). // Im Lehrerzimmer. // Öğretmenler odasında.',
    v: [
      v('isprobati', 'verb', 'to try out // ausprobieren // denemek', { id: 'isprobati-c1' }),
      v('pao mi je kamen sa srca', 'phrase', 'a weight has been lifted off my mind // mir fiel ein Stein vom Herzen // içim rahatladı', { reg: 'colloquial' }),
    ],
    d: dl('U zbornici // Im Lehrerzimmer // Öğretmenler odasında', 'Teachers Merima, Zlatan and Vesna (invented school). // Lehrkräfte Merima, Zlatan, Vesna (erfunden). // Öğretmenler Merima, Zlatan ve Vesna (uydurma okul).', [
      ['Merima', 'Isprobala sam onaj formativni pristup s kratkim izlaznim karticama na kraju časa. Učenici napišu jednu stvar koju su razumjeli i jednu koja im nije jasna.', 'I tried that formative approach with short exit cards at the end of the lesson. Pupils write one thing they understood and one that’s unclear. // Ich habe Exit-Karten ausprobiert … // O biçimlendirici yaklaşımı ders sonunda kısa çıkış kartlarıyla denedim …'],
      ['Zlatan', 'I? Meni to zvuči kao još jedan posao više. Već imam trideset dva učenika u razredu.', 'And? To me that sounds like one more job. I already have thirty-two pupils in the class. // Für mich klingt das nach Mehrarbeit … // Ee? Bana bir iş daha gibi geliyor. Sınıfta zaten otuz iki öğrencim var.'],
      ['Merima', 'Razumijem. Ali kartice čitam za pet minuta, i odmah vidim šta trebam ponoviti. Na kontrolnom je bilo manje iznenađenja.', 'I understand. But I read the cards in five minutes and immediately see what I need to repeat. There were fewer surprises in the test. // Ich lese sie in fünf Minuten … // Anlıyorum. Ama kartları beş dakikada okuyorum ve neyi tekrar etmem gerektiğini hemen görüyorum …'],
      ['Vesna', 'Meni je pao kamen sa srca kad sam vidjela da i drugi imaju isti problem s razlomcima. Mislila sam da ja loše objašnjavam.', 'It was a weight off my mind to see others have the same problem with fractions. I thought I was explaining badly. // Mir fiel ein Stein vom Herzen … // Başkalarının da kesirlerle aynı sorunu yaşadığını görünce içim rahatladı …'],
      ['Zlatan', 'Dobro, probat ću sedmicu dana. Ali ako ne bude pomoglo, vraćam se starom načinu.', 'OK, I’ll try for a week. But if it doesn’t help, I’ll go back to the old way. // Gut, eine Woche. Aber wenn es nicht hilft … // Tamam, bir hafta deneyeceğim. Ama işe yaramazsa eski yönteme dönerim.'],
      ['Merima', 'Fer. Pa ćemo uporediti iskustva na sljedećem aktivu.', 'Fair. Then we’ll compare experiences at the next subject meeting. // Fair. Wir vergleichen beim nächsten Fachtreffen. // Adil. O zaman bir sonraki zümre toplantısında deneyimleri karşılaştırırız.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Zlatan’s objection? // Was ist Zlatans Einwand? // Zlatan’ın itirazı ne?', ['extra workload with a large class // Mehrarbeit bei großer Klasse // kalabalık sınıfta ek iş yükü', 'the cards are expensive // teuer // kartlar pahalı', 'pupils don’t like writing // Schüler schreiben nicht gern // öğrenciler yazmayı sevmiyor'], 0),
      C('speaker_intention', 'How does Merima answer the objection? // Wie antwortet Merima? // Merima itiraza nasıl cevap veriyor?', ['acknowledges it and gives concrete evidence of benefit // erkennt an und nennt konkreten Nutzen // kabul edip somut fayda gösteriyor', 'ignores it // ignoriert // görmezden geliyor', 'gets angry // wird wütend // kızıyor'], 0),
      R('roleplay', 'Convince a sceptical colleague to try a new method for one week. Acknowledge the objection, give one concrete benefit and propose a trial. // Überzeuge einen skeptischen Kollegen. // Şüpheci bir meslektaşı ikna edin.', [
        ['Kolegica', 'Ma te nove metode su samo moda. Za dvije godine niko ih se neće sjećati.', 'Oh, these new methods are just a fashion. In two years nobody will remember them. // Nur eine Mode … // Bu yeni yöntemler sadece moda. İki yıl sonra kimse hatırlamaz.'],
        ['Ti', '…', true],
        ['Kolegica', 'A ko će meni dati vrijeme za to?', 'And who’ll give me the time for it? // Wer gibt mir die Zeit? // Bunun için bana kim zaman verecek?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: teaching Bosnian abroad – supplementary classes for diaspora children. // Kultur: Bosnischunterricht im Ausland. // Kültür: yurt dışında Boşnakça öğretimi.',
    v: [
      n('nastava na maternjem jeziku', 'f', null, 'mother-tongue teaching // der herkunftssprachliche Unterricht // anadili eğitimi'),
      v('nasljedni jezik', 'phrase', 'heritage language // die Herkunftssprache // miras dil'),
    ],
    c: 'Many children of the Bosnian diaspora grow up with Bosnian as a heritage language: they understand it at home but may read and write it less confidently than the language of their country of residence. In several countries – for example Germany, Austria, Switzerland, Sweden and others – they can attend supplementary classes (dopunska nastava) in their mother tongue. Depending on the country and region, these classes are organised by the local school authorities, by institutions from Bosnia and Herzegovina, or by associations and religious communities. Teachers often work with mixed-age groups, different levels and limited hours, and use the classes to support not only language but also cultural connection. Researchers of bilingualism generally stress that strong skills in the heritage language can support, rather than hinder, learning the language of the new country. (General description; organisational details vary and should be checked by a reviewer.) // Viele Kinder der bosnischen Diaspora wachsen mit Bosnisch als Herkunftssprache auf: Sie verstehen es zu Hause, lesen und schreiben es aber oft unsicherer. In mehreren Ländern – etwa Deutschland, Österreich, Schweiz, Schweden – können sie ergänzenden muttersprachlichen Unterricht besuchen, je nach Land organisiert von Schulbehörden, Institutionen aus BiH, Vereinen oder Religionsgemeinschaften. Lehrkräfte arbeiten oft mit altersgemischten Gruppen. Die Mehrsprachigkeitsforschung betont meist, dass gute Kenntnisse der Herkunftssprache das Lernen der Landessprache unterstützen. (Zu prüfen.) // Bosnalı diaspora çocuklarının çoğu Boşnakçayı miras dil olarak büyür: evde anlarlar ama yaşadıkları ülkenin dilinden daha az güvenle okuyup yazabilirler. Almanya, Avusturya, İsviçre, İsveç gibi birçok ülkede anadilinde tamamlayıcı derslere (dopunska nastava) katılabilirler; ülkeye göre bunları okul yönetimleri, BiH kurumları, dernekler ya da dinî topluluklar düzenler. Öğretmenler genellikle karma yaşlı gruplarla çalışır. İki dillilik araştırmaları, miras dildeki güçlü becerilerin yeni ülkenin dilini öğrenmeyi engellemek yerine desteklediğini vurgular. (Kontrol edilmelidir.)',
    s: [
      s('Dobro znanje nasljednog jezika može olakšati učenje drugog jezika.', 'Good knowledge of the heritage language can make learning another language easier. // Gute Kenntnisse der Herkunftssprache können das Lernen erleichtern. // Miras dili iyi bilmek başka bir dili öğrenmeyi kolaylaştırabilir.', 'nasljednog jezika'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'Who organises supplementary classes, according to the note? // Wer organisiert den Unterricht? // Tamamlayıcı dersleri kim düzenliyor?', ['it varies: school authorities, BiH institutions, associations or religious communities // je nach Land verschieden // ülkeye göre değişir', 'only the UN // nur die UNO // yalnızca BM', 'nobody // niemand // hiç kimse'], 0),
      C('main_idea', 'What do bilingualism researchers generally stress? // Was betont die Forschung? // Araştırmacılar neyi vurguluyor?', ['heritage-language skills support learning the new language // Herkunftssprache unterstützt das Lernen // miras dil becerileri yeni dili öğrenmeyi destekler', 'children should forget the heritage language // vergessen // çocuklar miras dili unutmalı', 'bilingualism is harmful // schädlich // iki dillilik zararlıdır'], 0),
      W('open_question', 'Should heritage-language classes be part of the regular school timetable? Give a hedged opinion (80–110 words). // Sollte herkunftssprachlicher Unterricht regulär sein? // Miras dil dersleri normal ders programına dahil edilmeli mi?', 80, 110, 'Čini mi se da bi uključivanje nastave na maternjem jeziku u redovan raspored imalo više prednosti. Djeca ne bi morala dolaziti subotom ili kasno popodne, kada su umorna, a predmet bi dobio veći ugled. S druge strane, škole bi teško mogle organizovati nastavu za desetine jezika, pa bi se moglo desiti da neki jezici budu zapostavljeni. Rješenje bi, možda, bila saradnja više škola u jednom gradu. U svakom slučaju, rezultati istraživanja upućuju na to da se ulaganje u maternji jezik isplati.', ck3('nuance', 'bal', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a justification (obrazloženje, 250–300 words) for a school project proposal. // Schreib eine Begründung für ein Schulprojekt. // Bir okul projesi için gerekçe yazın.',
    v: [
      n('obrazloženje', 'n', 'obrazloženja', 'justification|rationale // die Begründung // gerekçe', { id: 'obrazlozenje-c1' }),
      v('očekivani ishodi', 'phrase', 'expected outcomes // erwartete Ergebnisse // beklenen çıktılar'),
    ],
    s: [
      s('U obrazloženju treba jasno navesti problem, cilj i očekivane ishode projekta.', 'The justification should clearly state the problem, the aim and the expected outcomes of the project. // In der Begründung sind Problem, Ziel und erwartete Ergebnisse zu nennen. // Gerekçede sorun, amaç ve projenin beklenen çıktıları açıkça belirtilmeli.', 'očekivane ishode'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write the justification section (250–300 words) of a proposal for an invented school project (e.g. peer tutoring, a reading club, a mental-health workshop). Include: problem with (invented, marked) data, aim, method description (passive, instrumental of means), expected outcomes with hedging, limitations. // Begründung (250–300 Wörter). // Gerekçe bölümü (250–300 kelime).', 250, 300,
        'Obrazloženje projekta „Učimo jedni od drugih“\n\n(Izmišljena škola i izmišljeni podaci.)\n\n1. Problem\nU našoj školi u posljednje dvije godine primijećen je pad uspjeha iz matematike u sedmom i osmom razredu. Prema internoj anketi provedenoj na uzorku od 140 učenika, gotovo polovina navodi da se ne usuđuje postavljati pitanja na času. Istovremeno, mnogi stariji učenici izrazili su spremnost da pomognu mlađima.\n\n2. Cilj\nCilj projekta je poboljšati razumijevanje matematike i samopouzdanje učenika kroz vršnjačko podučavanje.\n\n3. Metoda\nProjekat će se provoditi tokom jednog polugodišta. Dvadeset učenika devetog razreda proći će kratku obuku koju vode nastavnici matematike i školska pedagogica. Zatim će dva puta sedmično, u trajanju od 45 minuta, raditi s manjim grupama mlađih učenika. Napredak će se pratiti primjenom kratkih testova na početku i na kraju projekta, kao i anketom o samopouzdanju.\n\n4. Očekivani ishodi\nOčekuje se da će učenici koji učestvuju u projektu bolje razumjeti osnovne pojmove te se slobodnije uključivati u nastavu. Moguće je, također, da će i stariji učenici – podučavajući druge – produbiti vlastito znanje.\n\n5. Ograničenja\nTreba imati u vidu da je trajanje projekta relativno kratko, a uzorak mali, pa se rezultati neće moći generalizovati. Uspjeh će u izvjesnoj mjeri zavisiti i od motivacije učenika i podrške roditelja.\n\nImajući sve navedeno u vidu, smatramo da projekat predstavlja jednostavan i jeftin način da se odgovori na stvaran problem.',
        ck3('nom', 'fic', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Give a mini-lesson: explain one concept clearly in three minutes with an activity. // Halte eine Mini-Unterrichtsstunde. // Bir mini ders verin.',
    v: [
      v('provjera razumijevanja', 'phrase', 'comprehension check // die Verständnisüberprüfung // anlama kontrolü'),
      v('ko može ponoviti', 'phrase', 'who can repeat // wer kann wiederholen // kim tekrar edebilir'),
    ],
    s: [
      s('Nakon objašnjenja slijedi kratka provjera razumijevanja: ko može ponoviti svojim riječima?', 'After the explanation comes a short comprehension check: who can repeat it in their own words? // Nach der Erklärung: Wer kann es wiederholen? // Açıklamadan sonra kısa bir anlama kontrolü: kim kendi sözleriyle tekrar edebilir?', 'provjera razumijevanja'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Teach a three-minute mini-lesson on a simple concept (e.g. the difference between formative and summative assessment, or a grammar point you know well): hook, short explanation, example, activity, comprehension check. // Halte eine Mini-Stunde (3 Minuten). // 3 dakikalık bir mini ders verin.', m: 'Dobar dan svima. Zamislite da pečete kolač. Dok ga pravite, probate tijesto i dodate malo šećera – to je formativno ocjenjivanje: provjera tokom procesa, da biste nešto popravili. Kada je kolač gotov i gosti ga probaju, to je sumativno ocjenjivanje: ocjena na kraju. Primjer iz škole: kratki kviz na kraju časa je formativan, a pismena zadaća na kraju polugodišta sumativna. Sada vi: u paru napišite dva primjera iz svog iskustva, jedan formativni i jedan sumativni. Imate dvije minute. … Odlično. Ko može ponoviti svojim riječima razliku?' }, { rubric: ['task', 'clarity', 'structure', 'vocabulary'] }),
      C('appropriate_response', 'A pupil answers incorrectly. A supportive teacher says: // Ein Schüler antwortet falsch. // Bir öğrenci yanlış cevap veriyor.', ['Hvala, dobar pokušaj. Pogledajmo zajedno šta bi se moglo drugačije reći.', 'Pogrešno, sjedi.', 'Ko zna pravi odgovor, a ne ovo?'], 0),
    ],
  },
  10: {
    i: 'Review: education vocabulary, hedging, describing methods. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Rezultati upućuju na to da inkluzivna nastava, uz odgovarajuću podršku, koristi svim učenicima.', 'The results suggest that inclusive teaching, with appropriate support, benefits all pupils. // Die Ergebnisse legen nahe … // Sonuçlar uygun destekle kapsayıcı eğitimin tüm öğrencilere yararlı olduğunu düşündürüyor.', 'upućuju na to'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Ocjenjivanje tokom učenja, s ciljem poboljšanja, zove se ___.', ['formativno', 'sumativno', 'konačno'], 0),
      I('sentence_transformation', 'Hedge: “Program sigurno poboljšava uspjeh.” // Abschwächen. // İhtiyatlı hale getirin.', 'Čini se da program poboljšava uspjeh.|Rezultati upućuju na to da program poboljšava uspjeh.|Program, u izvjesnoj mjeri, poboljšava uspjeh.'),
      Z('fill_blank', 'Istraživanje je provedeno na ___ od 200 učenika.', ['uzorku :: uzorku,uzorak,uzorka'], 'The study was conducted on a sample of 200 pupils. // … an einer Stichprobe von 200 … // … 200 öğrencilik bir örneklemde …'),
      C('correct_sentence_selection', 'Which sentence states a limitation? // Welcher Satz nennt eine Grenze? // Hangisi bir kısıtlılık belirtiyor?', ['Zbog malog uzorka rezultati se ne mogu generalizovati.', 'Rezultati su odlični.', 'Svi su bili zadovoljni.'], 0),
      C('reverse_translation', '“teaching assistant”', ['asistent u nastavi', 'pedagoški asistent', 'asistent na fakultetu'], 0),
    ],
  },
};
