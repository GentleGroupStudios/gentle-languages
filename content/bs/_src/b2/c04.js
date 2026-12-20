// B2 c04 Zdravstvo – Health systems
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Health insurance and the health system. // Krankenversicherung und Gesundheitssystem. // Sağlık sigortası ve sağlık sistemi.',
    r: 'osiguranje uputnica porodicni-doktor dom-zdravlja',
    v: [
      n('zdravstveno osiguranje', 'n', null, 'health insurance // die Krankenversicherung // sağlık sigortası'),
      n('osiguranik', 'm', 'osiguranici', 'insured person // der Versicherte // sigortalı'),
      n('zdravstvo', 'n', null, 'healthcare (system) // das Gesundheitswesen // sağlık sistemi'),
      n('participacija', 'f', 'participacije', 'co-payment // die Zuzahlung // katkı payı'),
      n('specijalista', 'm', 'specijalisti', 'specialist (doctor) // der Facharzt // uzman hekim'),
      v('javni', 'adjective', 'public // öffentlich // kamu|kamusal', { id: 'javni-b2', f: { f: 'javna', n: 'javno' } }),
      n('privatna klinika', 'f', 'privatne klinike', 'private clinic // die Privatklinik // özel klinik'),
      n('fond zdravstvenog osiguranja', 'm', null, 'health insurance fund // die Krankenkasse // sağlık sigortası fonu'),
    ],
    s: [
      s('Svaki osiguranik ima pravo na izabranog porodičnog doktora u domu zdravlja.', 'Every insured person has the right to a chosen family doctor at the health centre. // Jeder Versicherte hat Anspruch auf einen gewählten Hausarzt im Gesundheitszentrum. // Her sigortalının sağlık ocağında seçtiği bir aile hekimine hakkı vardır.', 'osiguranik'),
      s('Za pregled kod specijaliste plaća se mala participacija.', 'For a specialist examination you pay a small co-payment. // Für eine Facharztuntersuchung zahlt man eine kleine Zuzahlung. // Uzman muayenesi için küçük bir katkı payı ödenir.', 'participacija'),
      s('Mnogi idu u privatne klinike jer ne žele čekati mjesecima.', 'Many go to private clinics because they don’t want to wait for months. // Viele gehen in Privatkliniken, weil sie nicht monatelang warten wollen. // Birçok kişi aylarca beklemek istemediği için özel kliniklere gidiyor.', 'privatne klinike'),
    ],
    xa: 'o0 t2',
    x: [
      M('word_matching', [['osiguranik', 'insured person // Versicherter // sigortalı'], ['participacija', 'co-payment // Zuzahlung // katkı payı'], ['dom zdravlja', 'health centre // Gesundheitszentrum // sağlık ocağı'], ['specijalista', 'specialist // Facharzt // uzman hekim']]),
      K('word_categorization', [['javno zdravstvo // öffentlich // kamu sağlığı', ['dom zdravlja', 'uputnica', 'fond zdravstvenog osiguranja']], ['privatno // privat // özel', ['privatna klinika', 'plaćanje cijelog pregleda', 'bez liste čekanja']]]),
      C('vocabulary_in_context', 'Bez ___ osiguranja pregled morate platiti sami.', ['zdravstvenog', 'javnog', 'privatnog'], 0),
    ],
  },
  2: {
    i: 'Read an article about waiting lists. The patient and hospital are invented. // Lies einen Artikel über Wartelisten. Patientin und Krankenhaus sind erfunden. // Bekleme listeleri hakkında bir makale okuyun. Hasta ve hastane uydurmadır.',
    r: 'termin',
    v: [
      n('lista čekanja', 'f', 'liste čekanja', 'waiting list // die Warteliste // bekleme listesi'),
      v('hitan slučaj', 'phrase', 'emergency (case) // der Notfall // acil durum'),
      vb('zakazati', 'zakažem,zakažu,zakazao', 'to schedule|to book (an appointment) // einen Termin vereinbaren|ansetzen // randevu vermek|planlamak'),
    ],
    rd: rd2('Šest mjeseci za magnetnu rezonancu', 'news',
      `${FIC} Imena i ustanova su izmišljeni, a tekst ne opisuje nijednu stvarnu bolnicu.\n\nKada je Zlata (54) u januaru dobila uputnicu za magnetnu rezonancu koljena, rečeno joj je da je prvi slobodan termin u julu. „Šest mjeseci da bih saznala šta mi je. A koljeno boli sada“, kaže ona.\n\nZlata nije jedina. Pacijenti u mnogim zemljama, ne samo u Bosni i Hercegovini, žale se na duge liste čekanja za specijalističke preglede i planirane operacije. Hitni slučajevi se, naravno, primaju odmah, ali za sve ostalo potrebno je strpljenje – ili novac.\n\nUpravo tu nastaje problem. Ko može platiti, isti pregled u privatnoj klinici obavi za nekoliko dana. Ko ne može, čeka. Kritičari upozoravaju da se tako stvara zdravstvo „dvije brzine“, u kojem brzina liječenja zavisi od debljine novčanika.\n\nUprava izmišljene bolnice „Sveti Luka“ ističe da je glavni razlog nedostatak ljekara i opreme. „Mnogi mladi ljekari odlaze u inostranstvo. Aparati rade od jutra do kasno uveče, ali to nije dovoljno“, navodi direktor. Kao moguća rješenja spominju se elektronsko zakazivanje, bolja saradnja javnih i privatnih ustanova i stimulacije za ljekare koji ostanu.\n\nZlata je na kraju platila pregled u privatnoj klinici. „Nisam imala izbora. Ali šta rade oni koji nemaju ni to?“`,
      [['magnetna rezonanca', 'MRI scan // die Magnetresonanztomographie|das MRT // MR (manyetik rezonans)'], ['planirana operacija', 'elective surgery // die geplante Operation // planlı ameliyat'], ['debljina novčanika', 'thickness of one’s wallet // die Dicke des Geldbeutels // cüzdanın kalınlığı'], ['oprema', 'equipment // die Ausstattung|die Geräte // donanım|ekipman'], ['stimulacija', 'incentive // der Anreiz // teşvik']],
      [
        qi('Koji je glavni problem opisan u tekstu?', ['Duge liste čekanja stvaraju nejednakost među pacijentima.', 'Privatne klinike su loše opremljene.', 'Hitni slučajevi se ne primaju.'], 0),
        qs('Koliko je Zlata trebala čekati na pregled?', ['šest mjeseci', 'šest sedmica', 'šest dana'], 0),
        qm('Šta znači zdravstvo „dvije brzine“?', ['Ko ima novca, liječi se brže.', 'Postoje dvije vrste bolnica: male i velike.', 'Ljekari rade u dvije smjene.'], 0),
        qt('Prema direktoru, jedan od razloga je odlazak ljekara u inostranstvo.', 0),
        qv('„Nisam imala izbora“ znači …', ['Nisam imala drugu mogućnost.', 'Nisam glasala na izborima.', 'Nisam imala vremena.'], 0),
      ]),
    x: [
      C('scenario_decision', 'Your doctor says the next MRI slot is in four months, but your pain is getting worse. What is the most sensible step? // Der nächste MRT-Termin ist in vier Monaten, aber die Schmerzen werden schlimmer. Was ist am vernünftigsten? // Bir sonraki MR randevusu dört ay sonra ama ağrınız artıyor. En mantıklı adım nedir?', ['Go back to the family doctor and ask whether it can be marked as urgent. // Zum Hausarzt zurückgehen und fragen, ob es als dringend markiert werden kann. // Aile hekimine dönüp acil olarak işaretlenip işaretlenemeyeceğini sorun.', 'Wait four months without saying anything. // Vier Monate warten, ohne etwas zu sagen. // Hiçbir şey söylemeden dört ay bekleyin.', 'Go to the emergency room every day. // Jeden Tag in die Notaufnahme gehen. // Her gün acile gidin.'], 0),
      M('match_headings', [['1. pasus', 'Lična priča: šest mjeseci čekanja'], ['3. pasus', 'Novac odlučuje o brzini'], ['4. pasus', 'Objašnjenje bolnice i moguća rješenja']], { i: I2.head }),
    ],
  },
  3: {
    i: 'Verbal adjectives in medical language: propisana terapija, zakazani pregled. // Verbaladjektive in der Medizinsprache. // Tıp dilinde fiilden sıfatlar.',
    v: [
      vb('propisati', 'propišem,propišu,propisao', 'to prescribe // verschreiben // reçete etmek|yazmak'),
      v('propisan', 'adjective', 'prescribed // verschrieben // reçete edilmiş', { f: { f: 'propisana', n: 'propisano' } }),
      v('ovjeren', 'adjective', 'certified|stamped (validated) // beglaubigt|abgestempelt // onaylı|mühürlü', { f: { f: 'ovjerena', n: 'ovjereno' } }),
      v('zakazan', 'adjective', 'scheduled|booked // angesetzt|vereinbart // planlanmış|randevulu', { f: { f: 'zakazana', n: 'zakazano' } }),
    ],
    s: [
      s('Propisanu terapiju nemojte prekidati bez dogovora s ljekarom.', 'Do not stop the prescribed therapy without consulting your doctor. // Brechen Sie die verschriebene Therapie nicht ohne Rücksprache mit dem Arzt ab. // Reçete edilen tedaviyi doktorunuza danışmadan kesmeyin.', 'Propisanu'),
      s('Uputnica mora biti ovjerena prije zakazanog pregleda.', 'The referral must be stamped before the scheduled examination. // Die Überweisung muss vor der angesetzten Untersuchung abgestempelt werden. // Sevk kâğıdı planlanan muayeneden önce onaylanmalıdır.', 'ovjerena'),
      s('Na odjelu leže pacijenti operisani prošle sedmice.', 'Patients operated on last week are lying on the ward. // Auf der Station liegen Patienten, die letzte Woche operiert wurden. // Serviste geçen hafta ameliyat edilen hastalar yatıyor.', 'operisani'),
    ],
    g: gn('bs-g-verbal-adjectives', 'Passive verbal adjectives (-n, -en, -jen, -t) describe a result and decline like adjectives: propisana terapija, zakazani pregled, ovjerena uputnica, zabranjeno pušenje. Sound changes in -iti verbs: platiti → plaćen, nositi → nošen, ovjeriti → ovjeren. Long form for known things: Nastavite propisanu terapiju. Some active forms are used as adjectives: umoran, nestali, preminuli. // Passive Verbaladjektive (-n/-en/-jen/-t) beschreiben ein Ergebnis und werden wie Adjektive dekliniert: propisana terapija, zakazani pregled. Lautwechsel: platiti → plaćen. Einige aktive Formen als Adjektive: umoran, preminuli. // Edilgen fiil sıfatları (-n/-en/-jen/-t) bir sonucu anlatır ve sıfat gibi çekilir: propisana terapija, zakazani pregled. Ses değişimi: platiti → plaćen. Bazı etken biçimler sıfat olarak: umoran, preminuli.',
      [['Zabranjeno je unositi hranu na odjel intenzivne njege.', 'Bringing food into the intensive care unit is prohibited. // Es ist verboten, Essen auf die Intensivstation mitzubringen. // Yoğun bakım servisine yiyecek getirmek yasaktır.']]),
    xa: 'o1 t0',
    x: [
      Z('affix_exercise', 'Pregled je zakaza___ za srijedu, a nalazi su posla___ porodičnom doktoru.', ['n', 'ni'], 'The examination is scheduled for Wednesday and the results have been sent to the family doctor. // Die Untersuchung ist für Mittwoch angesetzt, und die Befunde wurden an den Hausarzt geschickt. // Muayene çarşambaya ayarlandı, sonuçlar aile hekimine gönderildi.'),
      C('case_selection', 'Apoteka ne izdaje lijek bez ___ recepta.', ['ovjerenog', 'ovjeren', 'ovjerenom'], 0),
      I('sentence_transformation', 'Use a verbal adjective: “Ljekar je propisao lijek. Lijek treba piti tri puta dnevno.” → … lijek … // Mit Verbaladjektiv: // Fiil sıfatıyla:', 'Propisani lijek treba piti tri puta dnevno.|Propisan lijek treba piti tri puta dnevno.'),
      Z('verb_conjugation', 'Račun za pregled je već ___ . (platiti)', ['plaćen'], 'The bill for the examination has already been paid. // Die Rechnung für die Untersuchung ist schon bezahlt. // Muayene faturası çoktan ödendi.'),
    ],
  },
  4: {
    i: 'A doctor explains on the radio how to use antibiotics. The doctor is invented. // Eine Ärztin erklärt im Radio den Umgang mit Antibiotika. Die Ärztin ist erfunden. // Bir doktor radyoda antibiyotiklerin nasıl kullanılacağını anlatıyor. Doktor uydurmadır.',
    r: 'antibiotik',
    v: [
      n('otpornost', 'f', null, 'resistance // die Resistenz|die Widerstandsfähigkeit // direnç'),
      n('virusna infekcija', 'f', 'virusne infekcije', 'viral infection // die Virusinfektion // viral enfeksiyon'),
    ],
    s: [
      s('Antibiotici ne djeluju na virusne infekcije poput prehlade.', 'Antibiotics don’t work against viral infections such as a cold. // Antibiotika wirken nicht gegen Virusinfektionen wie eine Erkältung. // Antibiyotikler soğuk algınlığı gibi viral enfeksiyonlara etki etmez.', 'Antibiotici'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the doctor’s main message? // Was ist die Hauptbotschaft der Ärztin? // Doktorun ana mesajı nedir?', ['Take antibiotics only when prescribed and finish the course. // Antibiotika nur auf Rezept nehmen und die Kur zu Ende führen. // Antibiyotiği sadece reçeteyle alın ve tedaviyi tamamlayın.', 'Antibiotics help against every cold. // Antibiotika helfen bei jeder Erkältung. // Antibiyotik her soğuk algınlığına iyi gelir.', 'Buy antibiotics in advance for the winter. // Antibiotika auf Vorrat für den Winter kaufen. // Kış için önceden antibiyotik alın.'], 0, { i: LISTEN, a: 'Doktorica (izmišljena osoba): Svake zime ista priča – pacijent dođe s prehladom i traži antibiotik. Ali antibiotici ne djeluju na virusne infekcije. Prehlada i gripa su virusi. Ako antibiotik uzimate bez potrebe, bakterije u tijelu postaju otporne, i jednog dana, kad vam lijek zaista bude trebao, neće djelovati. Zato: antibiotik samo uz recept, tačno po propisanoj dozi, i do kraja terapije – čak i ako se nakon dva dana osjećate bolje.' }),
      C('true_false', 'You can stop the antibiotic as soon as you feel better. // Man kann das Antibiotikum absetzen, sobald es einem besser geht. // Kendinizi daha iyi hissettiğiniz anda antibiyotiği bırakabilirsiniz.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1, { a: 'Do kraja terapije – čak i ako se nakon dva dana osjećate bolje.' }),
      Z('listen_complete', 'Ako antibiotik uzimate bez potrebe, bakterije postaju ___.', ['otporne'], 'If you take antibiotics unnecessarily, bacteria become resistant. // Wenn man Antibiotika unnötig nimmt, werden Bakterien resistent. // Gereksiz yere antibiyotik alırsanız bakteriler dirençli hâle gelir.', { a: 'Ako antibiotik uzimate bez potrebe, bakterije u tijelu postaju otporne.' }),
    ],
  },
  5: {
    i: 'At the specialist: Mehmet, who lives in Sarajevo, sees a cardiologist. // Beim Facharzt: Mehmet, der in Sarajevo lebt, geht zur Kardiologin. // Uzmanda: Saraybosna’da yaşayan Mehmet kardiyoloğa gidiyor.',
    r: 'specijalista',
    v: [
      n('kardiolog', 'm', 'kardiolozi', 'cardiologist // der Kardiologe // kardiyolog', { n: 'Feminine: kardiologinja. // Weiblich: kardiologinja. // Dişil: kardiologinja.' }),
      n('krvni pritisak', 'm', null, 'blood pressure // der Blutdruck // tansiyon|kan basıncı'),
      v('povišen', 'adjective', 'raised|elevated // erhöht // yükselmiş|yüksek', { f: { f: 'povišena', n: 'povišeno' } }),
      n('kontrola', 'f', 'kontrole', 'follow-up check // die Kontrolluntersuchung // kontrol', { id: 'kontrola-b2' }),
    ],
    d: dl('Kod kardiologinje // Bei der Kardiologin // Kardiyologda', 'Mehmet has a referral because his blood pressure was high at a routine check. // Mehmet hat eine Überweisung, weil sein Blutdruck bei einer Routineuntersuchung hoch war. // Mehmet’in rutin kontrolde tansiyonu yüksek çıktığı için sevki var.', [
      ['Kardiologinja', 'Dobar dan, gospodine Yılmaz. Vidim da Vas je porodični doktor uputio zbog povišenog pritiska. Imate li kakve tegobe?', 'Good afternoon, Mr Yılmaz. I see your family doctor referred you because of raised blood pressure. Do you have any symptoms? // Guten Tag, Herr Yılmaz. Ihr Hausarzt hat Sie wegen erhöhten Blutdrucks überwiesen. Haben Sie Beschwerden? // İyi günler Bay Yılmaz. Aile hekiminiz yüksek tansiyon nedeniyle sizi sevk etmiş. Bir şikâyetiniz var mı?'],
      ['Mehmet', 'Ponekad me boli glava, uglavnom navečer. I brzo se umorim kad se penjem uz stepenice.', 'Sometimes I have a headache, mostly in the evening. And I get tired quickly when I climb stairs. // Manchmal habe ich Kopfschmerzen, meist abends. Und ich werde schnell müde, wenn ich Treppen steige. // Bazen başım ağrıyor, çoğunlukla akşamları. Merdiven çıkarken de çabuk yoruluyorum.'],
      ['Kardiologinja', 'Razumijem. EKG je uredan, ali pritisak je i danas povišen: sto pedeset sa devedeset pet. Pušite li?', 'I see. The ECG is normal, but your blood pressure is raised today too: 150 over 95. Do you smoke? // Verstehe. Das EKG ist unauffällig, aber der Blutdruck ist auch heute erhöht: 150 zu 95. Rauchen Sie? // Anlıyorum. EKG normal ama tansiyon bugün de yüksek: 15’e 9,5. Sigara içiyor musunuz?'],
      ['Mehmet', 'Nažalost, da. Pokušavam prestati, ali uz posao i stres… nije lako.', 'Unfortunately, yes. I’m trying to stop, but with work and stress… it isn’t easy. // Leider ja. Ich versuche aufzuhören, aber mit der Arbeit und dem Stress … es ist nicht leicht. // Maalesef evet. Bırakmaya çalışıyorum ama iş ve stresle… kolay değil.'],
      ['Kardiologinja', 'Iskreno, prestanak pušenja bi Vam pomogao više od bilo koje tablete. Ipak, propisat ću Vam blagu terapiju i preporučila bih manje soli i svakodnevnu šetnju.', 'Honestly, stopping smoking would help you more than any tablet. Still, I’ll prescribe a mild therapy, and I would recommend less salt and a daily walk. // Ehrlich gesagt würde Ihnen der Rauchstopp mehr helfen als jede Tablette. Trotzdem verschreibe ich Ihnen eine leichte Therapie und würde weniger Salz und tägliche Spaziergänge empfehlen. // Açıkçası sigarayı bırakmak size her türlü haptan daha çok yardımcı olur. Yine de hafif bir tedavi yazacağım; daha az tuz ve her gün yürüyüş önerirdim.'],
      ['Mehmet', 'Koliko dugo moram piti te lijekove?', 'How long do I have to take these medicines? // Wie lange muss ich die Medikamente nehmen? // Bu ilaçları ne kadar süre almam gerekiyor?'],
      ['Kardiologinja', 'To ćemo vidjeti na kontroli za tri mjeseca. Mjerite pritisak kod kuće svako jutro i zapisujte vrijednosti. Ako bude preko sto osamdeset, odmah se javite hitnoj.', 'We’ll see that at the follow-up in three months. Measure your blood pressure at home every morning and write down the values. If it goes over 180, contact the emergency service immediately. // Das sehen wir bei der Kontrolle in drei Monaten. Messen Sie jeden Morgen zu Hause den Blutdruck und notieren Sie die Werte. Liegt er über 180, wenden Sie sich sofort an die Notaufnahme. // Bunu üç ay sonraki kontrolde göreceğiz. Her sabah evde tansiyonunuzu ölçün ve değerleri not edin. 18’in üzerine çıkarsa hemen acile başvurun.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does the doctor consider most important? // Was hält die Ärztin für am wichtigsten? // Doktor neyi en önemli buluyor?', ['that Mehmet stops smoking // dass Mehmet mit dem Rauchen aufhört // Mehmet’in sigarayı bırakması', 'that he takes strong tablets // dass er starke Tabletten nimmt // güçlü haplar alması', 'that he has surgery // dass er operiert wird // ameliyat olması'], 0),
      C('dialogue_comprehension', 'When is the follow-up? // Wann ist die Kontrolle? // Kontrol ne zaman?', ['in three months // in drei Monaten // üç ay sonra', 'next week // nächste Woche // gelecek hafta', 'in a year // in einem Jahr // bir yıl sonra'], 0),
      C('speaker_intention', '“Iskreno, prestanak pušenja bi Vam pomogao više od bilo koje tablete.” The doctor … // Die Ärztin … // Doktor …', ['gives frank advice politely // gibt höflich einen offenen Rat // nazikçe açık bir tavsiye veriyor', 'refuses to treat him // lehnt die Behandlung ab // tedaviyi reddediyor', 'criticises his family doctor // kritisiert den Hausarzt // aile hekimini eleştiriyor'], 0),
      R('roleplay', 'You are at a specialist. Describe your symptom, answer the questions and ask about the therapy. // Du bist beim Facharzt. Beschreib dein Symptom, beantworte die Fragen und frag nach der Therapie. // Uzman doktordasınız. Şikâyetinizi anlatın, soruları cevaplayın ve tedaviyi sorun.', [
        ['Ljekar', 'Šta Vas dovodi kod mene?', 'What brings you to me? // Was führt Sie zu mir? // Sizi bana getiren ne?'],
        ['Ti', '…', true],
        ['Ljekar', 'Od kada imate te tegobe?', 'Since when have you had these complaints? // Seit wann haben Sie diese Beschwerden? // Bu şikâyetler ne zamandan beri var?'],
        ['Ti', '…', true],
        ['Ljekar', 'Propisat ću Vam terapiju. Imate li pitanja?', 'I’ll prescribe you a therapy. Do you have any questions? // Ich verschreibe Ihnen eine Therapie. Haben Sie Fragen? // Size bir tedavi yazacağım. Sorunuz var mı?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Passive in hospital reports: Pacijent je primljen, operisan i otpušten. // Passiv in Krankenhausberichten. // Hastane raporlarında edilgen.',
    v: [
      vb('otpustiti', 'otpustim,otpuste,otpustio', 'to discharge (from hospital); to dismiss // entlassen // taburcu etmek; işten çıkarmak'),
      vb('hospitalizovati', 'hospitalizujem,hospitalizuju,hospitalizovao', 'to hospitalise // ins Krankenhaus einweisen // hastaneye yatırmak'),
      n('otpusno pismo', 'n', 'otpusna pisma', 'discharge letter // der Entlassungsbrief|der Arztbrief // taburcu belgesi|epikriz'),
    ],
    s: [
      s('Pacijent je primljen u ponedjeljak, operisan u utorak i otpušten u petak.', 'The patient was admitted on Monday, operated on on Tuesday and discharged on Friday. // Der Patient wurde am Montag aufgenommen, am Dienstag operiert und am Freitag entlassen. // Hasta pazartesi yatırıldı, salı ameliyat edildi ve cuma taburcu edildi.', 'otpušten'),
      s('Zbog visoke temperature dijete je hospitalizovano na dva dana.', 'Because of a high temperature the child was hospitalised for two days. // Wegen hohen Fiebers wurde das Kind für zwei Tage stationär aufgenommen. // Yüksek ateş nedeniyle çocuk iki günlüğüne hastaneye yatırıldı.', 'hospitalizovano'),
    ],
    g: gn('bs-g-passive-biti', 'Medical reports and discharge letters use the biti-passive with perfective verbs: Pacijent je primljen / pregledan / operisan / otpušten. The participle agrees with the patient: pacijentica je primljena, djeca su primljena. The agent is usually left out – what matters is what was done. For future instructions: Kontrola će biti zakazana. // Arztbriefe: biti-Passiv mit perfektiven Verben: Pacijent je primljen / operisan / otpušten; Kongruenz mit dem Patienten (pacijentica je primljena). Agens meist weggelassen. // Taburcu belgeleri: bitmiş fiillerle biti edilgeni: Pacijent je primljen / operisan / otpušten; hastayla uyum (pacijentica je primljena). Eylemi yapan genellikle belirtilmez.',
      [['Pacijentica je pregledana i upućena na dodatne pretrage.', 'The patient was examined and referred for further tests. // Die Patientin wurde untersucht und zu weiteren Untersuchungen überwiesen. // Hasta muayene edildi ve ek tetkiklere sevk edildi.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Pacijentica je ___ u 8 sati, ___ u 10 i ___ nakon tri dana.', ['primljena', 'operisana', 'otpuštena'], 'The patient was admitted at 8, operated on at 10 and discharged three days later. // Die Patientin wurde um 8 Uhr aufgenommen, um 10 operiert und nach drei Tagen entlassen. // Hasta saat 8’de yatırıldı, 10’da ameliyat edildi ve üç gün sonra taburcu edildi.', { i: I2.gap }),
      C('correct_sentence_selection', WHICH, ['Djeca su primljena na dječiji odjel.', 'Djeca su primljen na dječiji odjel.', 'Djeca je primljena na dječiji odjel.'], 0),
      I('sentence_transformation', 'Passive: “Ljekari su otpustili pacijenta.” → Pacijent … // Passiv: // Edilgen:', 'Pacijent je otpušten.|Pacijent je otpušten iz bolnice.'),
    ],
  },
  7: {
    i: 'Folk medicine and home remedies in Bosnia. // Volksmedizin und Hausmittel in Bosnien. // Bosna’da halk hekimliği ve ev ilaçları.',
    v: [
      n('narodna medicina', 'f', null, 'folk medicine // die Volksmedizin // halk hekimliği'),
      n('travar', 'm', 'travari', 'herbalist // der Kräuterkundige // aktar|şifalı ot uzmanı', { n: 'Feminine: travarka. // Weiblich: travarka. // Dişil: travarka.' }),
      n('melem', 'm', 'melemi', 'healing ointment|balm // die Heilsalbe|der Balsam // merhem'),
      n('oblog', 'm', 'oblozi', 'compress // der Umschlag|die Kompresse // kompres'),
    ],
    c: 'In Bosnia and Herzegovina many families still use home remedies alongside modern medicine: herbal teas (kamilica – chamomile, nana – mint, majčina dušica – thyme), cold vinegar or rakija compresses against fever, honey with lemon for a sore throat, and home-made balms (melem) for small wounds. Herbalists (travari) sell dried herbs at markets, and older people often know which plant helps against what. Some traditional practices, such as “salivanje strave” (pouring molten lead into water to drive away fright), are linked to popular belief rather than to medicine and are seen differently by different people. Doctors generally accept harmless remedies such as tea, but warn against replacing proven treatment with them and against unchecked “miracle cures” sold online. // In BiH nutzen viele Familien neben der modernen Medizin Hausmittel: Kräutertees (Kamille, Minze, Thymian), kalte Essig- oder Rakija-Umschläge gegen Fieber, Honig mit Zitrone gegen Halsweh, selbstgemachte Salben (melem). Kräuterkundige (travari) verkaufen getrocknete Kräuter auf Märkten. Manche Bräuche wie „salivanje strave“ (Bleigießen gegen Schreck) gehören eher zum Volksglauben. Ärzte akzeptieren harmlose Mittel wie Tee, warnen aber davor, bewährte Behandlungen zu ersetzen, und vor ungeprüften „Wundermitteln“ aus dem Internet. // Bosna-Hersek’te birçok aile modern tıbbın yanında ev ilaçları da kullanır: bitki çayları (papatya, nane, kekik), ateşe karşı soğuk sirke ya da rakı kompresi, boğaz ağrısına limonlu bal, küçük yaralar için ev yapımı merhemler (melem). Aktarlar (travari) pazarlarda kurutulmuş otlar satar. “Salivanje strave” (korkuyu gidermek için suya erimiş kurşun dökmek) gibi bazı uygulamalar tıptan çok halk inancına aittir. Doktorlar çay gibi zararsız ilaçları genellikle kabul eder ama kanıtlanmış tedavinin yerine konmamaları ve internetten satılan denetlenmemiş “mucize ilaçlar” konusunda uyarır.',
    s: [
      s('Nana mi je za temperaturu uvijek stavljala hladne obloge od sirćeta.', 'For a temperature, grandma always put cold vinegar compresses on me. // Bei Fieber hat mir Oma immer kalte Essigumschläge gemacht. // Ateşim olunca ninem bana hep soğuk sirke kompresi koyardı.', 'obloge'),
      s('Čaj od kamilice je u redu, ali ne može zamijeniti propisani lijek.', 'Chamomile tea is fine, but it can’t replace the prescribed medicine. // Kamillentee ist in Ordnung, kann aber das verschriebene Medikament nicht ersetzen. // Papatya çayı iyidir ama reçeteli ilacın yerini tutamaz.', 'zamijeniti'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kakav je stav ljekara prema kućnim lijekovima, prema tekstu?', ['Prihvataju bezopasne lijekove, ali ne kao zamjenu za terapiju.', 'Potpuno ih zabranjuju.', 'Preporučuju ih umjesto antibiotika.'], 0, { p: 'Ljekari uglavnom prihvataju bezopasne kućne lijekove poput čaja, ali upozoravaju da njima ne treba zamjenjivati provjerenu terapiju, i da treba biti oprezan s „čudotvornim“ preparatima s interneta.' }),
      M('word_matching', [['kamilica', 'chamomile // Kamille // papatya'], ['majčina dušica', 'thyme // Thymian // kekik'], ['melem', 'balm // Heilsalbe // merhem'], ['oblog', 'compress // Umschlag // kompres']]),
      P('answer_spoken_question', { q: 'Koje kućne lijekove koriste u Vašoj porodici? Vjerujete li im?', m: 'Kod nas se za grlo uvijek pije čaj s medom i limunom, a za stomak čaj od nane. Rekla bih da to pomaže, barem malo. Ali kad je nešto ozbiljno, idem ljekaru.' }),
    ],
  },
  8: {
    i: 'Write a formal complaint to a hospital. // Schreib eine formelle Beschwerde an ein Krankenhaus. // Bir hastaneye resmî şikâyet yazın.',
    r: 'prituzba uloziti',
    v: [
      n('postupanje', 'n', null, 'treatment|conduct (of staff) // die Behandlung|das Vorgehen // muamele|tutum'),
    ],
    s: [
      s('Ovim putem želim uložiti pritužbu na postupanje osoblja hitne službe.', 'I hereby wish to lodge a complaint about the conduct of the emergency staff. // Hiermit möchte ich Beschwerde über das Verhalten des Notdienstpersonals einlegen. // Bu yolla acil servis personelinin tutumu hakkında şikâyette bulunmak istiyorum.', 'uložiti pritužbu'),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a formal complaint (140–180 words) to the patient ombudsman of an invented hospital: what happened (date, department), what was wrong, what you expect. Stay factual and polite. // Schreib eine formelle Beschwerde (140–180 Wörter) an die Patientenbeauftragte eines erfundenen Krankenhauses. Sachlich und höflich. // Uydurma bir hastanenin hasta hakları birimine resmî bir şikâyet yazın (140–180 kelime). Nesnel ve kibar olun.', 140, 180,
        'Poštovani,\n\novim putem želim uložiti pritužbu u vezi s prijemom moje majke na Odjel interne medicine (izmišljena bolnica „Sveti Luka“) 12. marta.\n\nMoja majka, koja ima 78 godina, upućena je od strane porodičnog doktora s uputnicom označenom kao hitna. I pored toga, u čekaonici je provela više od pet sati, bez vode i bez ikakve informacije o tome kada će biti pregledana. Kada sam pitao medicinsku sestru koliko ćemo još čekati, odgovoreno mi je neljubazno da „nisam jedini“.\n\nSvjestan sam da je osoblje preopterećeno i ne krivim pojedince. Međutim, smatram da stariji pacijenti s hitnom uputnicom moraju imati prednost i da porodica ima pravo na osnovnu informaciju.\n\nMolim Vas da ispitate ovaj slučaj i da me obavijestite o mjerama koje će biti preduzete kako se slična situacija ne bi ponovila.\n\nUnaprijed zahvaljujem.\n\nS poštovanjem,\nTarik Mujić',
        ck2('formal', 'greet', 'vi', 'Facts first, then my request. // Erst Fakten, dann die Bitte. // Önce olgular, sonra talep.', 'I used passive forms where appropriate. // Passiv, wo passend. // Uygun yerlerde edilgen kullandım.', 'len'), { rubric: ['formality', 'task', 'structure', 'grammar'] }),
      C('correct_sentence_selection', 'Which sentence fits a formal complaint? // Welcher Satz passt in eine formelle Beschwerde? // Hangi cümle resmî bir şikâyete uyar?', ['Molim Vas da me obavijestite o preduzetim mjerama.', 'Hoću da mi se neko odmah javi, inače ću vas tužiti!', 'Ma, sestre su vam katastrofa.'], 0),
    ],
  },
  9: {
    i: 'Discuss healthcare: public or private? // Über das Gesundheitswesen diskutieren: öffentlich oder privat? // Sağlık sistemini tartışın: kamu mu özel mi?',
    r: 'dostupan odliv-mozgova',
    v: [
    ],
    s: [
      s('Zdravstvo mora biti dostupno svima, bez obzira na primanja.', 'Healthcare must be accessible to everyone, regardless of income. // Gesundheitsversorgung muss allen zugänglich sein, unabhängig vom Einkommen. // Sağlık hizmeti gelirden bağımsız olarak herkese erişilebilir olmalıdır.', 'dostupno'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Give a 2-minute talk: “What is the biggest problem in healthcare in my country, and what would I change?” Use hedging and at least one concessive clause. Do not invent statistics. // 2-minütiger Vortrag: „Das größte Problem im Gesundheitswesen meines Landes – und was ich ändern würde.“ Keine erfundenen Statistiken. // 2 dakikalık konuşma: “Ülkemin sağlık sistemindeki en büyük sorun ve neyi değiştirirdim.” Uydurma istatistik kullanmayın.', m: 'Rekla bih da je najveći problem u mojoj zemlji odliv mozgova: mnogi mladi ljekari i medicinske sestre odlaze raditi u inostranstvo. Iako ih razumijem – plate i uslovi rada vani su često bolji – posljedica su duže liste čekanja kod nas. Da sam ministrica, kao prvo bih povećala plate mladim ljekarima koji ostanu barem pet godina. Osim toga, uvela bih elektronsko zakazivanje, kako pacijenti ne bi satima čekali u redu. Naravno, sve to košta, ali zdravlje nije trošak, nego ulaganje.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      R('interactive_conversation', 'A friend thinks private healthcare is always better. Discuss with him. // Ein Freund meint, private Medizin sei immer besser. Diskutiere mit ihm. // Bir arkadaşınız özel sağlığın her zaman daha iyi olduğunu düşünüyor. Onunla tartışın.', [
        ['Haris', 'Ja više ne idem u dom zdravlja. Privatno je brže i ljubaznije, i tačka.', 'I don’t go to the health centre any more. Private is faster and friendlier, full stop. // Ich gehe nicht mehr ins Gesundheitszentrum. Privat ist schneller und freundlicher, Punkt. // Artık sağlık ocağına gitmiyorum. Özel daha hızlı ve daha nazik, nokta.'],
        ['Ti', '…', true],
        ['Haris', 'Pa dobro, ali ko ima vremena čekati mjesecima?', 'Well, OK, but who has time to wait for months? // Na gut, aber wer hat Zeit, monatelang zu warten? // Tamam ama kimin aylarca bekleyecek vakti var?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: healthcare vocabulary, verbal adjectives, passive in medical texts. // Wiederholung: Gesundheitswortschatz, Verbaladjektive, Passiv. // Tekrar: sağlık kelimeleri, fiil sıfatları, edilgen.',
    r: '*', xm: 6,
    s: [
      s('Nakon zakazane kontrole pacijent je upućen na dodatne pretrage.', 'After the scheduled follow-up, the patient was referred for further tests. // Nach der angesetzten Kontrolle wurde der Patient zu weiteren Untersuchungen überwiesen. // Planlanan kontrolden sonra hasta ek tetkiklere sevk edildi.', 'zakazane'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Za pregled kod specijaliste potrebna je ___ uputnica.', ['ovjerena', 'otpuštena', 'povišena'], 0),
      Z('fill_blank', 'Pacijentica je otpušte___ iz bolnice u petak.', ['na'], 'The patient was discharged from hospital on Friday. // Die Patientin wurde am Freitag aus dem Krankenhaus entlassen. // Hasta cuma günü hastaneden taburcu edildi.'),
      C('antonym_selection', 'primljen u bolnicu', ['otpušten iz bolnice', 'operisan u bolnici', 'upućen u bolnicu'], 0, { i: I2.ant }),
      C('listen_select', 'What must the patient bring? // Was muss der Patient mitbringen? // Hasta ne getirmeli?', ['the stamped referral and earlier results // die abgestempelte Überweisung und frühere Befunde // onaylı sevk ve önceki sonuçlar', 'only his ID // nur den Ausweis // sadece kimliğini', 'money for the operation // Geld für die Operation // ameliyat parası'], 0, { i: LISTEN, a: 'Poštovani, Vaš pregled je zakazan za utorak u devet sati. Molimo Vas da ponesete ovjerenu uputnicu i sve ranije nalaze. Ukoliko ste spriječeni, otkažite termin najkasnije dan ranije.' }),
      W('open_question', 'Answer in 60–80 words: Should patients pay a small fee for every doctor’s visit? Why (not)? // Antworte in 60–80 Wörtern: Sollten Patienten für jeden Arztbesuch eine kleine Gebühr zahlen? // 60–80 kelimeyle cevaplayın: Hastalar her doktor ziyareti için küçük bir ücret ödemeli mi?', 60, 80, 'Mislim da mala participacija ima smisla, ali samo uz izuzetke. S jedne strane, kad je pregled potpuno besplatan, neki ljudi dolaze i bez prave potrebe, pa se liste čekanja produžavaju. S druge strane, za penzionere, djecu i hronične bolesnike i mala suma može biti prepreka. Zato bih uvela participaciju, ali bih te grupe oslobodila plaćanja.', ck2('opin', 'both', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
};
