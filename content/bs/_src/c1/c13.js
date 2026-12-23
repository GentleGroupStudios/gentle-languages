// C1 c13 Medicina – Medicine and science: academic style, biti-passive, causality vs correlation. Studies are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Medical-science vocabulary: clinical study, placebo, randomised, diagnosis, chronic, prevalence. // Medizinischer Fachwortschatz. // Tıp bilimi kelimeleri.',
    r: 'ispitanik uzorak kontrolna-grupa nuspojava simptom hipoteza',
    v: [
      n('klinička studija', 'f', 'kliničke studije', 'clinical study|clinical trial // die klinische Studie // klinik çalışma'),
      n('placebo', 'm', null, 'placebo // das Placebo // plasebo'),
      v('randomiziran', 'adjective', 'randomised // randomisiert // randomize', { f: { f: 'randomizirana', n: 'randomizirano' }, n: 'Also randomizovan. // Auch randomizovan. // randomizovan da denir.' }),
      n('dijagnoza', 'f', 'dijagnoze', 'diagnosis // die Diagnose // teşhis'),
      v('hroničan', 'adjective', 'chronic // chronisch // kronik', { f: { f: 'hronična', n: 'hronično' }, n: 'Croatian: kroničan. // Kroatisch kroničan. // Hırvatçada kroničan.' }),
      n('terapija', 'f', 'terapije', 'therapy|treatment // die Therapie // tedavi'),
      n('prevalencija', 'f', null, 'prevalence // die Prävalenz // yaygınlık', { n: 'Also učestalost. // Auch učestalost. // učestalost da denir.' }),
      n('faktor rizika', 'm', 'faktori rizika', 'risk factor // der Risikofaktor // risk faktörü'),
      n('informisani pristanak', 'm', null, 'informed consent // die Einwilligung nach Aufklärung // bilgilendirilmiş onam'),
      n('pacijent', 'm', 'pacijenti', 'patient // der Patient // hasta', { n: 'f. pacijentica / pacijentkinja. // f. pacijentica. // Kadın: pacijentica.' }),
    ],
    s: [
      s('U randomiziranoj studiji ispitanici se slučajnim izborom raspoređuju u grupe.', 'In a randomised study participants are assigned to groups at random. // In einer randomisierten Studie werden die Teilnehmer zufällig zugeteilt. // Randomize bir çalışmada katılımcılar gruplara rastgele atanır.', 'randomiziranoj'),
      s('Pušenje je dobro poznat faktor rizika za mnoge hronične bolesti.', 'Smoking is a well-known risk factor for many chronic diseases. // Rauchen ist ein bekannter Risikofaktor für viele chronische Krankheiten. // Sigara birçok kronik hastalık için iyi bilinen bir risk faktörüdür.', 'faktor rizika'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['placebo', 'tableta bez aktivne supstance'], ['prevalencija', 'udio osoba s određenom bolešću u populaciji'], ['informisani pristanak', 'saglasnost ispitanika nakon što je upoznat s rizicima'], ['hroničan', 'koji traje dugo ili se ponavlja']], { i: I3.def }),
      C('vocabulary_in_context', 'Prije uključivanja u studiju, svaki ispitanik mora potpisati ___.', ['informisani pristanak', 'dijagnozu', 'placebo'], 0),
      K('word_categorization', [['research design // Studiendesign // araştırma tasarımı', ['randomiziran', 'placebo', 'kontrolna grupa']], ['clinical practice // Klinik // klinik uygulama', ['dijagnoza', 'terapija', 'pacijent']]]),
      C('antonym_selection', 'akutan ↔ ?', ['hroničan', 'randomiziran', 'aktivan'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an abstract-style report of an invented clinical study. // Lies den Bericht über eine erfundene klinische Studie. // Uydurma bir klinik çalışmanın raporunu okuyun.',
    v: [
      n('dvostruko slijepa studija', 'f', null, 'double-blind study // die Doppelblindstudie // çift kör çalışma'),
      n('statistička značajnost', 'f', null, 'statistical significance // die statistische Signifikanz // istatistiksel anlamlılık'),
      v('ograničenje studije', 'phrase', 'limitation of the study // die Limitation der Studie // çalışmanın kısıtlılığı'),
    ],
    rd: rd2('Može li šetnja smanjiti pritisak?', 'academic',
      'Ovo je izmišljena studija, napisana kao primjer naučnog stila.\n\nCilj: Ispitati da li redovna umjerena fizička aktivnost utiče na krvni pritisak kod odraslih osoba s blago povišenim pritiskom.\n\nMetode: U randomiziranu studiju uključeno je 240 ispitanika starosti od 40 do 65 godina. Ispitanici su slučajnim izborom raspoređeni u dvije grupe. Eksperimentalna grupa je tokom 12 sedmica pet puta sedmično šetala po 30 minuta, dok je kontrolna grupa zadržala dotadašnje navike. Pritisak je mjeren na početku i na kraju studije. Svi ispitanici dali su informisani pristanak, a studiju je odobrio etički odbor.\n\nRezultati: U eksperimentalnoj grupi zabilježen je prosječan pad sistolnog pritiska od 6 mmHg, a u kontrolnoj od 1 mmHg. Razlika je bila statistički značajna. Ozbiljne nuspojave nisu zabilježene.\n\nZaključak: Rezultati ukazuju na to da redovna šetnja može doprinijeti smanjenju krvnog pritiska. Ograničenja studije su relativno kratak period praćenja i činjenica da studija nije bila dvostruko slijepa, jer ispitanici znaju da li šetaju. Potrebna su dalja istraživanja na većem uzorku.',
      [['krvni pritisak', 'blood pressure // der Blutdruck // tansiyon'], ['povišen', 'elevated // erhöht // yükselmiş'], ['sistolni', 'systolic // systolisch // sistolik'], ['etički odbor', 'ethics committee // die Ethikkommission // etik kurul'], ['period praćenja', 'follow-up period // der Beobachtungszeitraum // izlem süresi']],
      [
        qi('Kakav je ovo tekst?', ['sažetak (izmišljene) naučne studije', 'novinska reklama', 'lično pismo'], 0),
        qs('Koliko je trajala intervencija?', ['12 sedmica', '12 mjeseci', '30 dana'], 0),
        qm('Zašto studija nije bila dvostruko slijepa?', ['ispitanici znaju da li šetaju', 'nije bilo kontrolne grupe', 'ljekari nisu mjerili pritisak'], 0),
        qt('Autori tvrde da šetnja sigurno liječi visok pritisak.', 1),
        qv('„Statistički značajna“ razlika znači da …', ['vjerovatno nije nastala slučajno', 'je vrlo velika', 'je izmišljena'], 0),
      ]),
    x: [
      M('match_headings', [['Cilj', 'šta se ispituje'], ['Metode', 'kako je studija provedena'], ['Rezultati', 'šta je izmjereno'], ['Zaključak', 'tumačenje i ograničenja']], { i: I3.head }),
      C('long_reading', 'Which sentence shows academic caution? // Welcher Satz zeigt Vorsicht? // Hangi cümle akademik ihtiyat gösteriyor?', ['Rezultati ukazuju na to da redovna šetnja može doprinijeti smanjenju pritiska.', 'Šetnja liječi sve bolesti.', 'Svi trebaju šetati.'], 0),
      C('mc_comprehension', 'What do the authors recommend at the end? // Was empfehlen die Autoren? // Yazarlar sonunda ne öneriyor?', ['further research on a larger sample // weitere Forschung mit größerer Stichprobe // daha büyük örneklemle ileri araştırma', 'stopping all medication // alle Medikamente absetzen // tüm ilaçları bırakmak', 'nothing // nichts // hiçbir şey'], 0),
    ],
  },
  3: {
    i: 'Reporting findings: biti-passive and impersonal academic forms (uključeno je, zabilježen je, utvrđeno je). // Ergebnisse berichten: Passiv mit biti. // Bulguları raporlama: biti edilgeni.',
    r: 'pokazati ukazivati-na utvrdjeno-je-da',
    v: [
      v('zabilježen je', 'phrase', 'was recorded|was observed // wurde verzeichnet // kaydedildi', { reg: 'formal' }),
      vb('doprinijeti', 'doprinesem,doprinesu,doprinio', 'to contribute (to) // beitragen // katkıda bulunmak', { id: 'doprinijeti-c1' }),
    ],
    s: [
      s('Utvrđeno je da je razlika među grupama statistički značajna.', 'It was established that the difference between the groups was statistically significant. // Es wurde festgestellt, dass der Unterschied signifikant war. // Gruplar arasındaki farkın istatistiksel olarak anlamlı olduğu tespit edildi.', 'Utvrđeno je da'),
      s('Podaci su prikupljeni anketom i analizirani statističkim softverom.', 'The data were collected by questionnaire and analysed with statistical software. // Die Daten wurden per Fragebogen erhoben und statistisch ausgewertet. // Veriler anketle toplandı ve istatistik yazılımıyla analiz edildi.', 'prikupljeni', { no: true }),
    ],
    g: gn('bs-g-passive-biti', 'In the Methods and Results sections Bosnian academic prose prefers the biti-passive (passive participle + biti, agreeing in gender and number): Ispitanici su raspoređeni … , Pritisak je mjeren … , Podaci su analizirani … The agent is usually omitted; if needed: od strane + gen. (use sparingly – often criticised as a calque) or instrumental of means (analizirani softverom). Impersonal formulas: Utvrđeno je da …, Pokazalo se da …, Zabilježen je pad … . Se-passive (mjeri se) describes general procedure; biti-passive reports what was done in this study. // Methoden/Ergebnisse: Passiv mit biti (Ispitanici su raspoređeni …), Agens meist weggelassen; od strane sparsam; unpersönlich: Utvrđeno je da … Se-Passiv für allgemeine Verfahren, biti-Passiv für das in der Studie Getane. // Yöntem/bulgular: biti edilgeni (Ispitanici su raspoređeni …), eden genellikle belirtilmez; od strane az kullanılır; kişisiz kalıplar: Utvrđeno je da … Se-edilgeni genel işlem, biti-edilgeni bu çalışmada yapılan için.',
      [['Uzorci su pohranjeni na minus 80 stepeni.', 'The samples were stored at minus 80 degrees. // Die Proben wurden bei minus 80 Grad gelagert. // Numuneler eksi 80 derecede saklandı.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Passive: “Istraživači su mjerili pritisak dva puta.” → Pritisak … // Passiv. // Edilgen.', 'Pritisak je mjeren dva puta.|Pritisak je izmjeren dva puta.'),
      Z('multiple_blanks', 'Ispitanici ___ podijeljeni u dvije grupe, a podaci ___ analizirani na kraju studije.', ['su :: su,je,smo', 'su :: su,je,bi'], 'The participants were divided into two groups, and the data were analysed at the end. // Die Teilnehmer wurden aufgeteilt … // Katılımcılar iki gruba ayrıldı …'),
      C('correct_sentence_selection', 'Which agrees correctly? // Was ist korrekt kongruent? // Hangisi doğru uyumlu?', ['Anketa je provedena u tri grada.', 'Anketa je proveden u tri grada.', 'Anketa su provedeni u tri grada.'], 0),
      C('tense_selection', 'General procedure vs. this study: “U ovakvim studijama pritisak ___ ujutro.” // Allgemeines Verfahren: // Genel işlem:', ['se mjeri', 'je izmjeren', 'bio je mjeren'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented public-health radio campaign. // Hör eine erfundene Gesundheitskampagne. // Uydurma bir halk sağlığı kampanyası dinleyin.',
    r: 'dom-zdravlja',
    v: [
      n('skrining', 'm', null, 'screening // das Screening|die Vorsorgeuntersuchung // tarama'),
      n('rano otkrivanje', 'n', null, 'early detection // die Früherkennung // erken teşhis'),
    ],
    s: [
      s('Rano otkrivanje bolesti znatno povećava šanse za uspješno liječenje.', 'Early detection of disease considerably increases the chances of successful treatment. // Früherkennung erhöht die Heilungschancen erheblich. // Hastalığın erken teşhisi başarılı tedavi şansını büyük ölçüde artırır.', 'Rano otkrivanje'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Who is the campaign aimed at? // An wen richtet sich die Kampagne? // Kampanya kimi hedefliyor?', ['adults over 50 // Erwachsene über 50 // 50 yaş üstü yetişkinler', 'children // Kinder // çocuklar', 'doctors // Ärzte // doktorlar'], 0, { i: LISTEN, a: 'Ovo je izmišljena radijska kampanja. Imate li više od pedeset godina? Kada ste zadnji put izmjerili šećer i pritisak? Mnoge hronične bolesti dugo ne daju nikakve simptome. Zato vas pozivamo na besplatan skrining u vašem domu zdravlja svake srijede u oktobru, od osam do dvanaest sati. Ne trebate uputnicu, samo zdravstvenu knjižicu. Rano otkrivanje spašava živote. Petnaest minuta za vaše zdravlje – vrijedi.' }),
      M('listen_match', [['kada', 'srijedom u oktobru'], ['gdje', 'u domu zdravlja'], ['šta treba ponijeti', 'zdravstvenu knjižicu'], ['šta ne treba', 'uputnicu']], { i: LISTEN, a: 'Skrining je srijedom u oktobru, u domu zdravlja. Ponesite zdravstvenu knjižicu; uputnica nije potrebna.' }),
      C('speaker_intention', 'What is the function of the opening questions? // Funktion der Eingangsfragen? // Açılış sorularının işlevi?', ['to involve listeners personally // die Hörer persönlich ansprechen // dinleyicileri kişisel olarak dahil etmek', 'to test medical knowledge // Wissen prüfen // bilgi ölçmek', 'to sell medicine // Medikamente verkaufen // ilaç satmak'], 0, { a: 'Imate li više od pedeset godina? Kada ste zadnji put izmjerili šećer i pritisak?' }),
      I('listen_type', 'Type the slogan you hear. // Tippe den Slogan. // Duyduğunuz sloganı yazın.', 'Rano otkrivanje spašava živote.', { i: LISTEN, a: 'Rano otkrivanje spašava živote.' }),
    ],
  },
  5: {
    i: 'Causality and correlation: povezano je s, dovodi do, uzrokuje, ukazuje na, ne znači nužno. // Kausalität und Korrelation. // Nedensellik ve korelasyon.',
    r: 'korelacija',
    v: [
      v('povezan s', 'phrase', 'associated with|linked to // verbunden mit // … ile ilişkili', { f: { f: 'povezana s', n: 'povezano s' } }),
      n('uzročnost', 'f', null, 'causality // die Kausalität // nedensellik'),
      vb('dovoditi do', 'dovodim,dovode,dovodio', 'to lead to (result in) // führen zu // yol açmak', { id: 'dovoditi-do-c1' }),
      n('zbunjujući faktor', 'm', 'zbunjujući faktori', 'confounding factor // der Störfaktor // karıştırıcı faktör'),
    ],
    s: [
      s('Konzumiranje kahve povezano je s dužim životom, ali to ne znači nužno da kahva produžava život.', 'Coffee consumption is associated with a longer life, but that does not necessarily mean coffee prolongs life. // Kaffeekonsum ist mit längerem Leben verbunden, das heißt aber nicht unbedingt … // Kahve tüketimi daha uzun yaşamla ilişkili ama bu kahvenin ömrü uzattığı anlamına gelmez.', 'povezano je s'),
      s('Mogući zbunjujući faktor je to što ljudi koji piju kahvu češće rade u kancelariji.', 'A possible confounding factor is that people who drink coffee more often work in offices. // Ein möglicher Störfaktor … // Olası bir karıştırıcı faktör …', 'zbunjujući faktor', { no: true }),
    ],
    g: gn('bs-g-academic-style', 'Correlation is reported with povezan je s, u korelaciji je s, prati ga, češće se javlja kod … . Causality needs stronger verbs: uzrokuje, dovodi do, izaziva, doprinosi (partial cause), utiče na. Careful writers mark the step from one to the other: To ne znači nužno da …, Uzročna veza nije dokazana, Moguće objašnjenje je …, Ne može se isključiti da … . Prepositions: povezan s + instr., uticaj na + acc., doprinos + dat. // Korrelation: povezan je s, u korelaciji je s; Kausalität: uzrokuje, dovodi do, doprinosi; Vorsicht: To ne znači nužno da …, Ne može se isključiti da … // Korelasyon: povezan je s; nedensellik: uzrokuje, dovodi do, doprinosi; ihtiyat: To ne znači nužno da …, Ne može se isključiti da …',
      [['Ne može se isključiti da su rezultati posljedica drugih faktora.', 'It cannot be ruled out that the results are due to other factors. // Es ist nicht auszuschließen … // Sonuçların başka faktörlerden kaynaklandığı göz ardı edilemez.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['correlation // Korrelation // korelasyon', ['povezan je s', 'u korelaciji je s', 'češće se javlja kod']], ['causation // Kausalität // nedensellik', ['uzrokuje', 'dovodi do', 'izaziva']]]),
      C('correct_sentence_selection', 'A study found that people with dogs are healthier. Which conclusion is careful? // Welche Schlussfolgerung ist vorsichtig? // Hangi sonuç ihtiyatlı?', ['Posjedovanje psa povezano je s boljim zdravljem, ali uzročna veza nije dokazana.', 'Psi liječe bolesti.', 'Ko nema psa, bit će bolestan.'], 0),
      Z('fill_blank', 'Pušenje ___ do brojnih bolesti pluća.', ['dovodi :: dovodi,povezuje,ukazuje'], 'Smoking leads to numerous lung diseases. // Rauchen führt zu … // Sigara birçok akciğer hastalığına yol açar.'),
      I('complete_sentence', 'Complete carefully: “Rezultati su zanimljivi, ali to ne znači ___ da …” // Ergänze. // Tamamlayın.', 'nužno|obavezno'),
    ],
  },
  6: {
    i: 'A doctor explains a diagnosis to a patient (invented). // Eine Ärztin erklärt eine Diagnose. // Bir doktor teşhisi açıklıyor.',
    v: [
      v('nije razlog za paniku', 'phrase', 'no reason to panic // kein Grund zur Panik // paniğe gerek yok'),
      n('kontrolni pregled', 'm', 'kontrolni pregledi', 'follow-up check-up // die Kontrolluntersuchung // kontrol muayenesi'),
      v('pridržavati se', 'verb', 'to stick to|to comply with // sich halten an // uymak'),
    ],
    d: dl('Dijagnoza // Die Diagnose // Teşhis', 'Dr. Mehmedović explains test results to Mr. Kovač. // Dr. Mehmedović erklärt Ergebnisse. // Dr. Mehmedović sonuçları açıklıyor.', [
      ['Dr. Mehmedović', 'Gospodine Kovač, nalazi pokazuju da imate dijabetes tipa 2. Znam da to zvuči ozbiljno, ali nije razlog za paniku.', 'Mr Kovač, the results show that you have type 2 diabetes. I know it sounds serious, but it’s no reason to panic. // Herr Kovač, Sie haben Typ-2-Diabetes. Kein Grund zur Panik. // Bay Kovač, sonuçlar tip 2 diyabetiniz olduğunu gösteriyor. Ciddi geliyor ama paniğe gerek yok.'],
      ['Kovač', 'Šta to tačno znači? Moram li odmah na inzulin?', 'What exactly does that mean? Do I have to go on insulin straight away? // Was heißt das genau? Muss ich sofort Insulin nehmen? // Bu tam olarak ne demek? Hemen insüline mi başlamalıyım?'],
      ['Dr. Mehmedović', 'Najčešće ne. Jednostavno rečeno, vaše tijelo ne koristi šećer onako kako bi trebalo. Prvi korak su promjena ishrane, više kretanja i, vjerovatno, tablete.', 'Usually not. Simply put, your body doesn’t use sugar the way it should. The first step is a change of diet, more exercise and probably tablets. // Meist nicht. Einfach gesagt nutzt Ihr Körper Zucker nicht richtig … // Çoğu zaman hayır. Basitçe söylemek gerekirse vücudunuz şekeri olması gerektiği gibi kullanmıyor …'],
      ['Kovač', 'A ako se budem pridržavao svega toga?', 'And if I stick to all that? // Und wenn ich mich an alles halte? // Peki bunların hepsine uyarsam?'],
      ['Dr. Mehmedović', 'Onda su šanse dobre da bolest držimo pod kontrolom. Vidimo se na kontrolnom pregledu za tri mjeseca, a ako imate pitanja prije toga, slobodno nazovite.', 'Then the chances are good that we keep the disease under control. See you at the check-up in three months, and if you have questions before then, feel free to call. // Dann stehen die Chancen gut … Kontrolle in drei Monaten. // O zaman hastalığı kontrol altında tutma şansımız yüksek. Üç ay sonra kontrolde görüşürüz …'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the first step of treatment? // Erster Behandlungsschritt? // Tedavinin ilk adımı?', ['diet, exercise and probably tablets // Ernährung, Bewegung, ggf. Tabletten // beslenme, hareket ve muhtemelen tablet', 'insulin immediately // sofort Insulin // hemen insülin', 'surgery // Operation // ameliyat'], 0),
      C('speaker_intention', 'Why does the doctor say “Jednostavno rečeno …”? // Warum „Jednostavno rečeno“? // Doktor neden “Jednostavno rečeno” diyor?', ['to signal a simplified explanation for a lay person // um eine vereinfachte Erklärung anzukündigen // sade bir açıklama yapacağını belirtmek için', 'to end the conversation // um das Gespräch zu beenden // konuşmayı bitirmek için', 'to criticise the patient // um den Patienten zu kritisieren // hastayı eleştirmek için'], 0),
      R('guided_conversation', 'You are a doctor. Explain a (simple, invented) diagnosis of high blood pressure to a worried patient: reassure, explain simply, give two steps, arrange a check-up. // Du bist Ärztin/Arzt. Erkläre eine Diagnose. // Doktor olarak bir teşhisi açıklayın.', [
        ['Pacijentica', 'Doktore, je li nešto ozbiljno? Jako sam zabrinuta.', 'Doctor, is it something serious? I’m very worried. // Herr Doktor, ist es ernst? // Doktor, ciddi bir şey mi? Çok endişeliyim.'],
        ['Ti', '…', { o: ['Razumijem vašu zabrinutost. Imate povišen pritisak, ali to se dobro liječi.', 'Da, vrlo je ozbiljno, ne znam šta da vam kažem.', 'Pročitajte na internetu.'], c: 0 }],
        ['Pacijentica', 'Šta trebam raditi?', 'What should I do? // Was soll ich tun? // Ne yapmalıyım?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: a short history of medicine in Sarajevo. // Kultur: Medizingeschichte in Sarajevo. // Kültür: Saraybosna’da tıp tarihi.',
    r: 'travar',
    v: [
      n('hećim', 'm', 'hećimi', 'physician (Ottoman era, archaic) // der Arzt (osmanisch, veraltet) // hekim (Osmanlı dönemi)', { reg: 'literary' }),
    ],
    c: 'In the Ottoman period, healing in Bosnian towns was in the hands of physicians called hećimi (from Turkish hekim), of apothecaries and of folk herbalists (travari), whose knowledge of medicinal plants was passed on orally; herbal remedies are still popular today. Under Austro-Hungarian administration (from 1878) modern public health institutions were introduced, and towards the end of the 19th century a large provincial hospital (Zemaljska bolnica) was opened in Sarajevo. The Medical Faculty of the University of Sarajevo was founded after the Second World War. During the siege of Sarajevo (1992–1995) the city’s doctors and nurses worked under extremely difficult conditions, an experience that is remembered and documented in many testimonies. (Dates and details to be checked by a reviewer.) // In osmanischer Zeit lag die Heilkunst in den bosnischen Städten bei Ärzten (hećimi, von türk. hekim), Apothekern und Kräuterheilern (travari), deren Wissen mündlich weitergegeben wurde; Kräuterheilmittel sind bis heute beliebt. Unter österreichisch-ungarischer Verwaltung (ab 1878) entstanden moderne Gesundheitseinrichtungen; gegen Ende des 19. Jahrhunderts wurde in Sarajevo ein großes Landesspital (Zemaljska bolnica) eröffnet. Die Medizinische Fakultät der Universität Sarajevo wurde nach dem Zweiten Weltkrieg gegründet. Während der Belagerung Sarajevos (1992–1995) arbeiteten Ärzte und Pflegekräfte unter extrem schwierigen Bedingungen. (Daten noch zu prüfen.) // Osmanlı döneminde Bosna şehirlerinde tedavi, hećim denen hekimlerin, aktarların ve bilgisi sözlü olarak aktarılan halk şifacılarının (travari) elindeydi; bitkisel ilaçlar bugün de popülerdir. Avusturya-Macaristan yönetiminde (1878’den itibaren) modern sağlık kurumları kuruldu ve 19. yüzyılın sonlarına doğru Saraybosna’da büyük bir eyalet hastanesi (Zemaljska bolnica) açıldı. Saraybosna Üniversitesi Tıp Fakültesi İkinci Dünya Savaşı’ndan sonra kuruldu. Saraybosna kuşatması sırasında (1992–1995) doktorlar ve hemşireler son derece zor koşullarda çalıştı. (Tarih ve ayrıntılar kontrol edilmelidir.)',
    s: [
      s('Znanje o ljekovitom bilju prenosilo se usmeno, s koljena na koljeno.', 'Knowledge of medicinal herbs was passed on orally, from generation to generation. // Das Wissen über Heilpflanzen wurde mündlich weitergegeben. // Şifalı bitki bilgisi kuşaktan kuşağa sözlü olarak aktarıldı.', 'ljekovitom bilju'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'What changed under Austro-Hungarian administration? // Was änderte sich unter Österreich-Ungarn? // Avusturya-Macaristan döneminde ne değişti?', ['modern public-health institutions and a large hospital // moderne Einrichtungen und ein großes Spital // modern sağlık kurumları ve büyük bir hastane', 'herbal medicine was banned // Kräuter verboten // bitkisel tıp yasaklandı', 'the medical faculty was founded // Fakultät gegründet // tıp fakültesi kuruldu'], 0),
      C('vocabulary_in_context', 'Narodni iscjelitelj koji liječi biljem zove se ___.', ['travar', 'hećim', 'pacijent'], 0),
      W('open_question', 'How is traditional and modern medicine combined in your country? (70–100 words) // Wie verbinden sich traditionelle und moderne Medizin bei dir? // Ülkenizde geleneksel ve modern tıp nasıl bir arada? (70–100 kelime)', 70, 100, 'U Njemačkoj je moderna medicina dominantna, ali mnogi ljudi koriste i biljne čajeve i homeopatiju. Zanimljivo je da neke zdravstvene osiguravajuće kuće djelimično pokrivaju takve terapije, iako je njihova djelotvornost u nauci sporna. Čini mi se da ljudi posežu za tradicionalnim lijekovima kod lakših tegoba, dok kod ozbiljnih bolesti ipak vjeruju ljekarima. Mislim da je važno da pacijenti otvoreno kažu ljekaru šta uzimaju.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a popular-science summary (200–250 words) of the invented study from lesson 2. // Schreib eine populärwissenschaftliche Zusammenfassung. // Popüler bilim özeti yazın.',
    v: [
      n('popularizacija nauke', 'f', null, 'popularisation of science // die Wissenschaftsvermittlung // bilimi yaygınlaştırma'),
      v('laički', 'adjective', 'lay (non-specialist) // laienhaft|für Laien // meslekten olmayan', { f: { f: 'laička', n: 'laičko' } }),
    ],
    s: [
      s('Laičkoj publici treba objasniti šta rezultat znači za njihov svakodnevni život.', 'A lay audience needs to be told what the result means for their everyday life. // Laien muss man erklären, was das Ergebnis für den Alltag bedeutet. // Uzman olmayan kitleye sonucun günlük yaşamları için ne anlama geldiği açıklanmalı.', 'Laičkoj'),
    ],
    xa: 't0',
    x: [
      W('summarization', 'Rewrite the invented study (lesson 2) for a lifestyle magazine (200–250 words): catchy but honest title, no jargon or explained jargon, what was done, what was found, what it means, what it does NOT prove. Say the study is invented. // Schreib die erfundene Studie für ein Magazin um (200–250 Wörter). // Uydurma çalışmayı bir dergi için yeniden yazın (200–250 kelime).', 200, 250,
        'Pola sata šetnje za zdraviji pritisak?\n\n(Napomena: riječ je o izmišljenoj studiji, koja služi kao primjer.)\n\nMože li obična šetnja pomoći ljudima čiji je pritisak malo previsok? Istraživači su to provjerili na 240 osoba između 40 i 65 godina. Polovina njih je tri mjeseca šetala pet puta sedmično po pola sata, a druga polovina živjela je kao i ranije. Ko će u koju grupu, odlučio je slučaj – baš da bi poređenje bilo pošteno.\n\nRezultat? Kod onih koji su šetali, gornji pritisak je u prosjeku pao za 6 jedinica, a kod ostalih tek za jednu. To je razlika koja se, prema statistici, vjerovatno nije pojavila slučajno.\n\nZnači li to da šetnja može zamijeniti tablete? Ne. Studija je trajala samo tri mjeseca, a učesnici su znali da šetaju, što je moglo uticati i na druge navike – možda su se, recimo, i zdravije hranili. Istraživači zato traže veće i duže studije.\n\nŠta možemo zaključiti već danas? Šetnja je jeftina, dostupna i gotovo bez rizika. Ako imate povišen pritisak, razgovarajte sa svojim ljekarom – i možda ponesite patike.',
        ck3('Explain jargon; distinguish correlation and proof; honest title. // Fachbegriffe erklären; ehrlicher Titel. // Terimleri açıklayın; dürüst başlık.', 'fic', 'len'), { rubric: ['task', 'clarity', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Explain research simply: a one-minute “science slam” pitch. // Forschung einfach erklären. // Araştırmayı basitçe anlatın.',
    v: [
      v('drugim riječima', 'phrase', 'in other words // mit anderen Worten // başka bir deyişle', { id: 'drugim-rijecima-c1' }),
      v('zamislite da', 'phrase', 'imagine that // stellen Sie sich vor, dass // … olduğunu düşünün'),
    ],
    s: [
      s('Zamislite da vaše tijelo ima termostat koji se pokvario.', 'Imagine that your body has a thermostat that has broken. // Stellen Sie sich vor, Ihr Körper hat ein kaputtes Thermostat. // Vücudunuzda bozulmuş bir termostat olduğunu düşünün.', 'Zamislite da'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Explain an (invented or real, well-known) piece of research in 60–90 seconds to a lay audience: an everyday image (Zamislite da …), the question, the method in one sentence, the result, what it does not prove. // Erkläre Forschung in 60–90 Sekunden für Laien. // Bir araştırmayı 60–90 saniyede halka anlatın.', m: 'Zamislite da ste umorni svaki dan u tri popodne. Pitali smo se da li kratka šetnja nakon ručka pomaže više od kahve. Drugim riječima: šta budi bolje – noge ili kofein? Sto ljudi je dvije sedmice nakon ručka ili šetalo deset minuta ili pilo kahvu. Oni koji su šetali rekli su da su manje umorni. Ali pažnja: oni su znali šta testiramo, pa je moguće da je dio efekta samo očekivanje. Ovo je, naravno, izmišljen primjer.' }, { rubric: ['task', 'clarity', 'structure', 'vocabulary'] }),
      C('appropriate_response', 'A listener asks: “Dakle, kahva je štetna?” You answer: // Ein Zuhörer fragt … // Bir dinleyici soruyor …', ['Ne, to nismo pokazali – samo smo uporedili dvije navike u kratkom periodu.', 'Da, potpuno.', 'Ne znam, nisam ljekar.'], 0),
    ],
  },
  10: {
    i: 'Review: medical-science vocabulary, biti-passive, correlation vs. causation. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Uzročna veza između ova dva faktora još nije dokazana.', 'A causal link between these two factors has not yet been proven. // Ein kausaler Zusammenhang ist noch nicht belegt. // Bu iki faktör arasındaki nedensel bağ henüz kanıtlanmadı.', 'Uzročna veza'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Tableta bez aktivne supstance koju dobija kontrolna grupa je ___.', ['placebo', 'terapija', 'dijagnoza'], 0),
      I('sentence_transformation', 'Passive: “Etički odbor je odobrio studiju.” → Studija … // Passiv. // Edilgen.', 'Studija je odobrena od strane etičkog odbora.|Studiju je odobrio etički odbor.|Studija je odobrena.'),
      C('correct_sentence_selection', 'Which is a causal claim? // Welche Aussage ist kausal? // Hangisi nedensel bir iddia?', ['Nedostatak sna dovodi do slabije koncentracije.', 'Nedostatak sna povezan je sa slabijom koncentracijom.', 'Nedostatak sna češće se javlja kod studenata.'], 0),
      Z('fill_blank', 'Ne može se ___ da su rezultati posljedica drugih faktora.', ['isključiti :: isključiti,uključiti,dokazati'], 'It cannot be ruled out that … // Es ist nicht auszuschließen … // … göz ardı edilemez.'),
      I('grammar_correction', 'Correct: “Podaci je analiziran pomoću softvera.” // Korrigiere. // Düzeltin.', 'Podaci su analizirani pomoću softvera.|Podaci su analizirani softverom.'),
    ],
  },
};
