// B1 c04 Posao i karijera – Work and career
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Job ads: position, employer, requirements, full-time, part-time … // Stellenanzeigen: Stelle, Arbeitgeber, Voraussetzungen, Vollzeit, Teilzeit … // İş ilanları: pozisyon, işveren, şartlar, tam zamanlı, yarı zamanlı …',
    v: [
      n('radno mjesto', 'n', 'radna mjesta', 'position|job // die Stelle|der Arbeitsplatz // pozisyon|iş yeri'),
      n('poslodavac', 'm', 'poslodavci', 'employer // der Arbeitgeber // işveren'),
      n('kandidat', 'm', 'kandidati', 'candidate|applicant // der Kandidat|der Bewerber // aday', { n: 'Female: kandidatkinja. // Weiblich: kandidatkinja. // Kadın: kandidatkinja.' }),
      n('prijava', 'f', 'prijave', 'application (for a job) // die Bewerbung // başvuru'),
      n('uslov', 'm', 'uslovi', 'requirement|condition // die Voraussetzung|die Bedingung // şart|koşul', { n: 'Also: uvjet. // Auch: uvjet. // uvjet de denir.' }),
      v('puno radno vrijeme', 'phrase', 'full-time // Vollzeit // tam zamanlı'),
      v('pola radnog vremena', 'phrase', 'part-time (half time) // Teilzeit (halbtags) // yarı zamanlı'),
      v('honorarno', 'adverb', 'freelance|on a fee basis // freiberuflich|auf Honorarbasis // serbest|ücret karşılığı'),
      vb('napredovati', 'napredujem,napreduju,napredovao', 'to advance|to make progress // vorankommen|aufsteigen // ilerlemek|terfi etmek'),
      n('otkaz', 'm', 'otkazi', 'dismissal|resignation // die Kündigung // işten çıkarma|istifa', { ex: ['Dala je otkaz i otvorila firmu.', 'She quit and opened a company. // Sie hat gekündigt und eine Firma gegründet. // İstifa edip şirket açtı.'] }),
      n('rok za prijavu', 'm', null, 'application deadline // die Bewerbungsfrist // başvuru son tarihi'),
      n('radni staž', 'm', null, 'years of service|work experience (formal) // die Berufsjahre // hizmet süresi'),
    ],
    s: [
      s('Tražimo kandidata s najmanje dvije godine iskustva.', 'We are looking for a candidate with at least two years of experience. // Wir suchen einen Bewerber mit mindestens zwei Jahren Erfahrung. // En az iki yıl deneyimli bir aday arıyoruz.', 'kandidata'),
      s('Posao je na puno radno vrijeme, s mogućnošću napredovanja.', 'The job is full-time, with the possibility of promotion. // Die Stelle ist Vollzeit, mit Aufstiegsmöglichkeiten. // İş tam zamanlı, terfi imkânıyla.', 'puno radno vrijeme'),
      s('Rok za prijavu je petnaest dana od objave oglasa.', 'The application deadline is fifteen days from publication of the ad. // Die Bewerbungsfrist beträgt fünfzehn Tage ab Veröffentlichung der Anzeige. // Başvuru süresi ilanın yayımlanmasından itibaren on beş gündür.', 'Rok za prijavu'),
      s('Moj poslodavac mi je ponudio ugovor na neodređeno.', 'My employer offered me a permanent contract. // Mein Arbeitgeber hat mir einen unbefristeten Vertrag angeboten. // İşverenim bana süresiz sözleşme teklif etti.', 'poslodavac'),
    ],
    xa: 'o0 t3',
    x: [
      M('word_matching', [['poslodavac', 'employer // Arbeitgeber // işveren'], ['prijava', 'application // Bewerbung // başvuru'], ['uslov', 'requirement // Voraussetzung // şart'], ['napredovati', 'to advance // aufsteigen // ilerlemek']]),
      C('synonym_selection', 'uslov = ? // uslov = ? // uslov = ?', ['uvjet', 'otkaz', 'staž'], 0),
      C('vocabulary_in_context', 'Ne radim stalno u firmi, radim ___. // … // …', ['honorarno', 'puno radno vrijeme', 'otkaz'], 0),
      K('word_categorization', [['in a job ad // in einer Anzeige // ilanda', ['uslovi', 'rok za prijavu', 'radno mjesto']], ['when you leave // wenn man geht // ayrılırken', ['otkaz', 'dati otkaz', 'otkazni rok']]]),
    ],
  },
  2: {
    i: 'Verbal nouns: pisanje, čitanje, učenje – activities as nouns. // Verbalsubstantive: pisanje, čitanje, učenje. // Fiilden isimler: pisanje, čitanje, učenje.',
    v: [
      n('vođenje', 'n', null, 'managing|leading // das Leiten|die Führung // yönetme|yönetim'),
      n('rješavanje problema', 'n', null, 'problem solving // das Problemlösen // problem çözme'),
      n('poznavanje', 'n', null, 'knowledge (of)|command (of) // die Kenntnis // bilgi|bilme', { ex: ['Poznavanje engleskog jezika je obavezno.', 'Knowledge of English is required. // Englischkenntnisse sind Pflicht. // İngilizce bilmek zorunludur.'] }),
    ],
    s: [
      s('Vođenje tima mi nije novo.', 'Leading a team is not new to me. // Ein Team zu leiten ist für mich nicht neu. // Ekip yönetmek benim için yeni değil.', 'Vođenje'),
      s('Poznavanje njemačkog jezika je prednost.', 'Knowledge of German is an advantage. // Deutschkenntnisse sind von Vorteil. // Almanca bilmek bir avantajdır.', 'Poznavanje'),
      s('Najviše volim rješavanje problema i rad s ljudima.', 'What I like most is problem solving and working with people. // Am liebsten mag ich Problemlösen und die Arbeit mit Menschen. // En çok problem çözmeyi ve insanlarla çalışmayı severim.', 'rješavanje'),
    ],
    g: gn('bs-g-verbal-nouns', 'Verbal nouns are formed from imperfective verbs with -nje/-će (neuter): pisati → pisanje, čitati → čitanje, voditi → vođenje, rješavati → rješavanje, piti → piće. They are typical in CVs and job ads: Poznavanje rada na računaru, Vođenje projekata. They decline like selo: bez čitanja, o učenju. // Verbalsubstantive aus unvollendeten Verben mit -nje/-će (neutrum): pisanje, vođenje, rješavanje. Typisch in Lebensläufen und Anzeigen. Deklination wie selo. // Bitmemiş fiillerden -nje/-će ile oluşan isimler (nötr): pisanje, vođenje, rješavanje. Özgeçmiş ve ilanlarda tipiktir; selo gibi çekimlenir.',
      [['Iskustvo u vođenju projekata je uslov.', 'Experience in managing projects is a requirement. // Erfahrung in der Projektleitung ist Voraussetzung. // Proje yönetimi deneyimi şarttır.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['pisati', 'pisanje'], ['voditi', 'vođenje'], ['učiti', 'učenje'], ['rješavati', 'rješavanje']], { i: 'Match the verb and the verbal noun. // Ordne Verb und Verbalsubstantiv zu. // Fiili ve fiilden ismi eşleştirin.' }),
      Z('affix_exercise', 'Za ovo radno mjesto važno je pozna___ rada na računaru.', ['vanje'], 'For this job, computer skills are important. // Für diese Stelle sind PC-Kenntnisse wichtig. // Bu iş için bilgisayar bilgisi önemli.', { i: 'Complete the verbal noun. // Ergänze das Verbalsubstantiv. // Fiilden ismi tamamlayın.' }),
      I('sentence_transformation', 'Use a verbal noun: “Volim kuhati.” → “Volim …” // Mit Verbalsubstantiv: // Fiilden isimle:', 'Volim kuhanje.'),
      C('case_selection', 'Imam iskustva u ___ timova. // … // …', ['vođenju', 'vođenje', 'vođenja'], 0, { x: 'u + locative: vođenju. // u + Lokativ. // u + bulunma hâli.' }),
    ],
  },
  3: {
    i: 'Read a job advertisement from a (fictional) IT company in Tuzla. // Lies eine Stellenanzeige einer (fiktiven) IT-Firma in Tuzla. // Tuzla’daki (kurgusal) bir bilişim şirketinin iş ilanını okuyun.',
    v: [
      n('obuka', 'f', 'obuke', 'training (on the job) // die Schulung|die Einarbeitung // eğitim (iş başında)'),
      vb('nuditi', 'nudim,nude,nudio', 'to offer (imperf.) // anbieten (ipf.) // sunmak|teklif etmek'),
      n('motivaciono pismo', 'n', 'motivaciona pisma', 'cover letter // das Motivationsschreiben // niyet mektubu'),
      v('timski rad', 'phrase', 'teamwork // die Teamarbeit // ekip çalışması'),
      n('širenje', 'n', null, 'expansion // die Erweiterung // genişleme'),
      n('spremnost', 'f', null, 'willingness // die Bereitschaft // istekli olma'),
    ],
    rd: rd('We are hiring! // Wir stellen ein! // Eleman arıyoruz!', 'professional',
      'DIGITALNI MOST d.o.o., Tuzla\n\nZbog širenja tima tražimo SARADNIKA / SARADNICU ZA KORISNIČKU PODRŠKU\n\nOpis posla:\n– odgovaranje na upite klijenata telefonom i mejlom\n– rješavanje jednostavnih tehničkih problema\n– saradnja s programerima\n\nUslovi:\n– završena srednja škola ili fakultet\n– odlično poznavanje engleskog jezika; poznavanje njemačkog je prednost\n– komunikativnost, strpljivost i spremnost na timski rad\n\nNudimo:\n– ugovor na puno radno vrijeme\n– mogućnost rada od kuće dva dana sedmično\n– obuku i mogućnost napredovanja\n\nPrijave (biografiju i motivaciono pismo) šaljite mejlom do kraja mjeseca. Kontaktirat ćemo samo kandidate koji uđu u uži izbor.\n\n(Firma i oglas su izmišljeni.)',
      'DIGITALNI MOST Ltd., Tuzla\n\nBecause our team is growing, we are looking for a CUSTOMER SUPPORT ASSOCIATE (m/f)\n\nJob description:\n– answering client enquiries by phone and email\n– solving simple technical problems\n– cooperating with programmers\n\nRequirements:\n– completed secondary school or university\n– excellent knowledge of English; knowledge of German is an advantage\n– communication skills, patience and willingness to work in a team\n\nWe offer:\n– a full-time contract\n– the possibility to work from home two days a week\n– training and the possibility of promotion\n\nSend applications (CV and cover letter) by email by the end of the month. We will only contact candidates who make the shortlist.\n\n(The company and the ad are fictional.) // DIGITALNI MOST GmbH, Tuzla\n\nWegen der Erweiterung unseres Teams suchen wir eine/n MITARBEITER/IN IM KUNDENSUPPORT\n\nAufgaben:\n– Beantwortung von Kundenanfragen per Telefon und E-Mail\n– Lösung einfacher technischer Probleme\n– Zusammenarbeit mit Programmierern\n\nVoraussetzungen:\n– abgeschlossene Oberschule oder Studium\n– sehr gute Englischkenntnisse; Deutschkenntnisse sind von Vorteil\n– Kommunikationsfähigkeit, Geduld und Teamfähigkeit\n\nWir bieten:\n– einen Vollzeitvertrag\n– die Möglichkeit, zwei Tage pro Woche von zu Hause zu arbeiten\n– Schulungen und Aufstiegsmöglichkeiten\n\nBewerbungen (Lebenslauf und Motivationsschreiben) bitte bis Monatsende per E-Mail. Wir melden uns nur bei Kandidaten in der engeren Auswahl.\n\n(Firma und Anzeige sind erfunden.) // DIGITALNI MOST Ltd. Şti., Tuzla\n\nEkibimiz büyüdüğü için MÜŞTERİ DESTEK ELEMANI (K/E) arıyoruz\n\nİş tanımı:\n– müşteri sorularını telefonla ve e-postayla yanıtlamak\n– basit teknik sorunları çözmek\n– programcılarla iş birliği\n\nŞartlar:\n– lise ya da üniversite mezunu\n– çok iyi İngilizce; Almanca bilmek avantaj\n– iletişim becerisi, sabır ve ekip çalışmasına yatkınlık\n\nSunduklarımız:\n– tam zamanlı sözleşme\n– haftada iki gün evden çalışma imkânı\n– eğitim ve terfi imkânı\n\nBaşvurularınızı (özgeçmiş ve niyet mektubu) ay sonuna kadar e-postayla gönderin. Yalnızca kısa listeye giren adaylarla iletişime geçilecektir.\n\n(Şirket ve ilan kurgusaldır.)',
      [
        q('specific_information', 'Which language is an advantage? // Welche Sprache ist von Vorteil? // Hangi dil avantaj?', ['German // Deutsch // Almanca', 'English // Englisch // İngilizce', 'Turkish // Türkisch // Türkçe'], 0),
        q('mc_comprehension', 'How many days can you work from home? // Wie viele Tage kann man von zu Hause arbeiten? // Kaç gün evden çalışılabilir?', ['two days a week // zwei Tage pro Woche // haftada iki gün', 'every day // jeden Tag // her gün', 'never // nie // hiç'], 0),
        q('true_false', 'The company will answer every applicant. // Die Firma antwortet jedem Bewerber. // Şirket her adaya cevap verecek.', TF, 1),
        q('contextual_vocabulary', '“uži izbor” means … // „uži izbor“ bedeutet … // “uži izbor” … demek.', ['shortlist // engere Auswahl // kısa liste', 'long list // lange Liste // uzun liste', 'interview // Vorstellungsgespräch // mülakat'], 0),
      ],
      [['širenje', 'expansion // die Erweiterung // genişleme'], ['korisnička podrška', 'customer support // der Kundensupport // müşteri desteği'], ['upit', 'enquiry // die Anfrage // soru|talep'], ['spremnost', 'willingness // die Bereitschaft // istekli olma'], ['obuka', 'training // die Schulung // eğitim']]),
    x: [
      C('scenario_decision', 'You speak English and German, but have never worked in a team. Should you apply? // Du sprichst Englisch und Deutsch, hast aber nie im Team gearbeitet. Bewerben? // İngilizce ve Almanca biliyorsunuz ama hiç ekip içinde çalışmadınız. Başvurmalı mısınız?', ['Yes, and mention your willingness to learn teamwork. // Ja, und Bereitschaft zur Teamarbeit erwähnen. // Evet, ekip çalışmasını öğrenmeye istekli olduğunuzu belirtin.', 'No, never. // Nein, nie. // Hayır, asla.', 'Only by phone. // Nur telefonisch. // Sadece telefonla.'], 0),
    ],
  },
  4: {
    i: 'Write a short CV and a cover letter. // Schreib einen kurzen Lebenslauf und ein Motivationsschreiben. // Kısa bir özgeçmiş ve niyet mektubu yazın.',
    r: 'u-prilogu',
    v: [
      n('biografija', 'f', 'biografije', 'CV|résumé // der Lebenslauf // özgeçmiş', { n: 'Also: CV (si-vi). // Auch: CV. // CV de denir.' }),
      n('vještina', 'f', 'vještine', 'skill // die Fähigkeit|die Fertigkeit // beceri'),
      n('stručna sprema', 'f', null, 'qualification (level of education) // die Qualifikation // eğitim düzeyi'),
    ],
    s: [
      s('U prilogu Vam šaljem svoju biografiju i motivaciono pismo.', 'Attached I am sending you my CV and cover letter. // Im Anhang sende ich Ihnen meinen Lebenslauf und mein Motivationsschreiben. // Ekte özgeçmişimi ve niyet mektubumu gönderiyorum.', 'U prilogu', { reg: 'formal' }),
      s('Smatram da moje vještine odgovaraju ovom radnom mjestu.', 'I believe my skills match this position. // Ich glaube, dass meine Fähigkeiten zu dieser Stelle passen. // Becerilerimin bu pozisyona uygun olduğunu düşünüyorum.', 'vještine'),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Apply for the job at Digitalni most (lesson 3). Write a cover letter (100–140 words): who you are, your education and experience, your languages and skills, why you want this job, and a polite closing. // Bewirb dich auf die Stelle bei Digitalni most (Lektion 3). Motivationsschreiben (100–140 Wörter). // Digitalni most’taki işe başvurun (3. ders). Niyet mektubu yazın (100–140 kelime).', 100, 140,
        'Poštovani,\njavljam se na Vaš oglas za radno mjesto saradnice za korisničku podršku. Zovem se Elif Yılmaz, imam 27 godina i završila sam ekonomiju u Istanbulu. Tri godine sam radila u korisničkoj podršci jedne turističke agencije, gdje sam odgovarala na upite klijenata na engleskom i turskom. Njemački govorim dobro, a bosanski učim već dvije godine.\nKolege kažu da sam strpljiva i komunikativna, a rješavanje problema mi je najdraži dio posla. Vaša firma me zanima jer volim tehnologiju i želim napredovati u timu koji se razvija.\nU prilogu Vam šaljem svoju biografiju. Bila bih Vam zahvalna na prilici za razgovor.\nS poštovanjem,\nElif Yılmaz',
        ck('greet', 'vi', 'I mentioned education, experience and languages. // Ausbildung, Erfahrung, Sprachen genannt. // Eğitim, deneyim ve dilleri belirttim.', 'I explained why I want the job. // Erklärt, warum ich die Stelle will. // İşi neden istediğimi açıkladım.', 'len'), { rubric: ['task', 'formality', 'grammar', 'vocabulary'] }),
      K('word_categorization', [['CV section: education // Ausbildung // eğitim', ['Ekonomski fakultet, Sarajevo', 'Gimnazija, Tuzla']], ['CV section: skills // Fähigkeiten // beceriler', ['rad na računaru', 'vozačka dozvola B kategorije', 'engleski (C1)']]]),
    ],
  },
  5: {
    i: 'A job interview: Haris applies for a job at a hotel in Sarajevo. // Ein Vorstellungsgespräch: Haris bewirbt sich in einem Hotel in Sarajevo. // Bir iş görüşmesi: Haris Saraybosna’da bir otele başvuruyor.',
    v: [
      n('razgovor za posao', 'm', 'razgovori za posao', 'job interview // das Vorstellungsgespräch // iş görüşmesi'),
      n('slabost', 'f', 'slabosti', 'weakness // die Schwäche // zayıflık|zaaf'),
      n('očekivanje', 'n', 'očekivanja', 'expectation // die Erwartung // beklenti'),
      vb('prilagoditi se', 'prilagodim se,prilagode se,prilagodio se', 'to adapt // sich anpassen // uyum sağlamak'),
    ],
    d: dl('The job interview // Das Vorstellungsgespräch // İş görüşmesi', 'Haris is interviewed by gospođa Hodžić, the hotel manager. // Haris wird von der Hotelmanagerin Frau Hodžić interviewt. // Otel müdürü Hodžić Hanım, Haris’le görüşüyor.', [
      ['Gospođa Hodžić', 'Dobar dan, gospodine Mehiću, sjedite. Recite nam nešto o sebi.', 'Good afternoon, Mr Mehić, have a seat. Tell us something about yourself. // Guten Tag, Herr Mehić, setzen Sie sich. Erzählen Sie uns etwas über sich. // İyi günler Mehić Bey, oturun. Bize biraz kendinizden bahsedin.'],
      ['Haris', 'Hvala. Završio sam turizam i ugostiteljstvo, a zadnje tri godine radim na recepciji jednog hostela.', 'Thank you. I studied tourism and hospitality, and for the last three years I’ve been working at the reception of a hostel. // Danke. Ich habe Tourismus und Gastgewerbe studiert und arbeite seit drei Jahren an der Rezeption eines Hostels. // Teşekkürler. Turizm ve otelcilik okudum, son üç yıldır bir hostelin resepsiyonunda çalışıyorum.'],
      ['Gospođa Hodžić', 'Zašto želite promijeniti posao?', 'Why do you want to change jobs? // Warum möchten Sie den Job wechseln? // Neden iş değiştirmek istiyorsunuz?'],
      ['Haris', 'U hostelu sam naučio puno, ali želio bih napredovati. Vaš hotel ima međunarodne goste i veći tim, a to me privlači.', 'I learned a lot at the hostel, but I’d like to advance. Your hotel has international guests and a bigger team, and that attracts me. // Im Hostel habe ich viel gelernt, aber ich möchte mich weiterentwickeln. Ihr Hotel hat internationale Gäste und ein größeres Team, das reizt mich. // Hostelde çok şey öğrendim ama ilerlemek istiyorum. Otelinizin uluslararası misafirleri ve daha büyük bir ekibi var, bu beni cezbediyor.'],
      ['Gospođa Hodžić', 'Koja je vaša najveća slabost?', 'What is your greatest weakness? // Was ist Ihre größte Schwäche? // En büyük zayıflığınız nedir?'],
      ['Haris', 'Ponekad sam previše perfekcionista i sporije završavam zadatke. Ali učim da odredim prioritete.', 'Sometimes I’m too much of a perfectionist and finish tasks more slowly. But I’m learning to set priorities. // Manchmal bin ich zu perfektionistisch und erledige Aufgaben langsamer. Aber ich lerne, Prioritäten zu setzen. // Bazen fazla mükemmeliyetçiyim ve görevleri daha yavaş bitiriyorum. Ama öncelik belirlemeyi öğreniyorum.'],
      ['Gospođa Hodžić', 'Radi se u smjenama, i vikendom. Možete li se prilagoditi?', 'The work is in shifts, weekends too. Can you adapt? // Es wird in Schichten gearbeitet, auch am Wochenende. Können Sie sich anpassen? // Vardiyalı çalışılıyor, hafta sonları da. Uyum sağlayabilir misiniz?'],
      ['Haris', 'Mogu, na to sam navikao. Imam jedno pitanje: kakva su vaša očekivanja u prvih šest mjeseci?', 'I can, I’m used to that. I have one question: what are your expectations in the first six months? // Ja, das bin ich gewohnt. Ich habe eine Frage: Was erwarten Sie in den ersten sechs Monaten? // Evet, buna alışığım. Bir sorum var: ilk altı ayda beklentileriniz neler?'],
      ['Gospođa Hodžić', 'Dobro pitanje. Očekujemo da upoznate sistem i da samostalno vodite noćnu smjenu.', 'Good question. We expect you to learn the system and to run the night shift on your own. // Gute Frage. Wir erwarten, dass Sie das System kennenlernen und selbstständig die Nachtschicht leiten. // Güzel soru. Sistemi öğrenmenizi ve gece vardiyasını tek başınıza yönetmenizi bekliyoruz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Where does Haris work now? // Wo arbeitet Haris jetzt? // Haris şu anda nerede çalışıyor?', ['at a hostel reception // an der Rezeption eines Hostels // bir hostelin resepsiyonunda', 'in a restaurant // in einem Restaurant // bir restoranda', 'in a travel agency // in einem Reisebüro // bir seyahat acentesinde'], 0),
      C('dialogue_comprehension', 'What weakness does Haris mention? // Welche Schwäche nennt Haris? // Haris hangi zayıflığından söz ediyor?', ['He is a perfectionist. // Er ist Perfektionist. // Mükemmeliyetçi.', 'He is often late. // Er kommt oft zu spät. // Sık sık geç kalıyor.', 'He doesn’t speak English. // Er spricht kein Englisch. // İngilizce bilmiyor.'], 0),
      C('speaker_intention', 'Why does Haris ask about expectations? // Warum fragt Haris nach den Erwartungen? // Haris neden beklentileri soruyor?', ['to show interest and motivation // um Interesse und Motivation zu zeigen // ilgisini ve isteğini göstermek için', 'to complain about shifts // um sich über Schichten zu beschweren // vardiyalardan şikâyet etmek için', 'to end the interview // um das Gespräch zu beenden // görüşmeyi bitirmek için'], 0),
      R('roleplay', 'Job interview for a position of your choice. Answer the questions. // Vorstellungsgespräch für eine Stelle deiner Wahl. Beantworte die Fragen. // Seçtiğiniz bir pozisyon için iş görüşmesi. Soruları cevaplayın.', [
        ['Gospodin Kovačević', 'Zašto ste se prijavili baš kod nas?', 'Why did you apply to us in particular? // Warum haben Sie sich gerade bei uns beworben? // Neden özellikle bize başvurdunuz?'],
        ['Ti', '…', true],
        ['Gospodin Kovačević', 'Koje su vaše najveće prednosti?', 'What are your greatest strengths? // Was sind Ihre größten Stärken? // En büyük güçlü yanlarınız neler?'],
        ['Ti', '…', true],
        ['Gospodin Kovačević', 'Imate li vi neko pitanje za nas?', 'Do you have any questions for us? // Haben Sie eine Frage an uns? // Bize sormak istediğiniz bir şey var mı?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Aspect in requests: Pošaljite! (once, concrete) vs. Šaljite! (general, inviting). // Aspekt in Bitten: Pošaljite! vs. Šaljite! // Ricalarda görünüş: Pošaljite! ve Šaljite!',
    v: [
      vb('slati', 'šaljem,šalju,slao', 'to send (imperf.) // schicken (ipf.) // göndermek (bitmemiş)', { id: 'slati-b1' }),
      vb('javljati se', 'javljam se,javljaju se,javljao se', 'to get in touch (imperf.)|to answer (phone) // sich melden (ipf.) // haber vermek (bitmemiş)'),
      v('slobodno', 'adverb', 'feel free to|freely // ruhig|gern // çekinmeden', { ex: ['Slobodno me pitajte.', 'Feel free to ask me. // Fragen Sie mich ruhig. // Bana çekinmeden sorun.'] }),
    ],
    s: [
      s('Pošaljite mi, molim Vas, ugovor do petka.', 'Please send me the contract by Friday. // Schicken Sie mir bitte den Vertrag bis Freitag. // Lütfen sözleşmeyi bana cumaya kadar gönderin.', 'Pošaljite', { reg: 'formal' }),
      s('Šaljite prijave na adresu firme.', 'Send applications to the company address. // Schicken Sie Bewerbungen an die Firmenadresse. // Başvuruları şirket adresine gönderin.', 'Šaljite'),
      s('Slobodno se javljajte ako imate pitanja.', 'Feel free to get in touch if you have questions. // Melden Sie sich ruhig, wenn Sie Fragen haben. // Sorunuz olursa çekinmeden ulaşın.', 'javljajte'),
      s('Nemojte zaboraviti potpisati ugovor.', 'Don’t forget to sign the contract. // Vergessen Sie nicht, den Vertrag zu unterschreiben. // Sözleşmeyi imzalamayı unutmayın.', 'Nemojte zaboraviti'),
    ],
    g: gn('bs-g-aspect-advanced', 'Imperatives: the perfective asks for one concrete action (Pošaljite mi ugovor. Sjednite.), the imperfective gives general instructions, repeated actions or friendly invitations (Šaljite prijave … Sjedite, izvolite! Slobodno se javljajte.). Warnings often use nemoj(te) + perfective infinitive: Nemojte zaboraviti! // Imperativ: vollendet = eine konkrete Handlung (Pošaljite mi ugovor.), unvollendet = allgemeine Anweisung, Wiederholung, freundliche Einladung (Šaljite prijave …, Sjedite, izvolite!). Warnung: nemojte + vollendeter Infinitiv. // Emir: bitmiş = tek somut eylem (Pošaljite mi ugovor.), bitmemiş = genel talimat, tekrar, dostça davet (Šaljite prijave …, Sjedite, izvolite!). Uyarı: nemojte + bitmiş mastar.',
      [['Javite mi se kad stignete. / Javljajte se češće!', 'Let me know when you arrive. / Get in touch more often! // Melden Sie sich, wenn Sie ankommen. / Melden Sie sich öfter! // Varınca bana haber verin. / Daha sık haber verin!']]),
    xa: 'o0 t3',
    x: [
      C('tense_selection', 'One concrete action: “___ mi izvještaj danas.” // Eine konkrete Handlung: // Tek somut eylem:', ['Pošaljite', 'Šaljite', 'Slati'], 0, { i: FORM }),
      C('tense_selection', 'General rule on a website: “Pitanja ___ na info@firma.ba.” // Allgemeine Regel: // Genel kural:', ['šaljite', 'pošaljite', 'poslali'], 0, { i: FORM }),
      Z('multiple_blanks', '___ (javiti se) mi čim stignete u hotel. I ___ (javljati se) češće, molim vas!', ['Javite se|Javite', 'javljajte se|javljajte'], 'Let me know as soon as you arrive at the hotel. And get in touch more often, please! // Melden Sie sich, sobald Sie im Hotel sind. Und melden Sie sich öfter! // Otele varır varmaz bana haber verin. Ve lütfen daha sık haber verin!'),
      I('grammar_correction', CORR('Svaki dan pošaljite izvještaj šefu.'), 'Svaki dan šaljite izvještaj šefu.'),
    ],
  },
  7: {
    i: 'Listen to a career-advice podcast. // Hör einen Karriere-Podcast. // Kariyer tavsiyesi podcast’ini dinleyin.',
    v: [
      n('mreža kontakata', 'f', null, 'network (of contacts) // das Netzwerk (Kontakte) // bağlantı ağı'),
      n('usavršavanje', 'n', null, 'further training|professional development // die Weiterbildung // mesleki gelişim'),
      vb('isticati', 'ističem,ističu,isticao', 'to emphasise|to highlight // hervorheben|betonen // vurgulamak'),
    ],
    s: [
      s('U biografiji istaknite ono što ste postigli.', 'In your CV, highlight what you have achieved. // Heben Sie im Lebenslauf hervor, was Sie erreicht haben. // Özgeçmişinizde başardıklarınızı vurgulayın.', 'istaknite'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the guest’s most important tip? // Was ist der wichtigste Tipp des Gastes? // Konuğun en önemli tavsiyesi ne?', ['Adapt your CV to each job. // Den Lebenslauf an jede Stelle anpassen. // Özgeçmişi her işe göre uyarlamak.', 'Always send the same CV. // Immer denselben Lebenslauf schicken. // Hep aynı özgeçmişi göndermek.', 'Never mention hobbies. // Nie Hobbys erwähnen. // Hobilerden asla söz etmemek.'], 0, { i: LISTEN, a: '– Dobrodošli u podcast „Karijera“. Danas nam je gošća savjetnica za zapošljavanje, Belma. Belma, koju grešku kandidati najčešće prave? – Šalju istu biografiju na deset oglasa. Moj najvažniji savjet je: prilagodite biografiju svakom radnom mjestu. Istaknite ono što poslodavac traži u oglasu. – A šta s motivacionim pismom? – Neka bude kratko, najviše jedna stranica. I nemojte prepisivati biografiju u pismo! – I još jedan savjet za kraj? – Gradite mrežu kontakata i ne prestajte s usavršavanjem. (Gošća je izmišljena osoba.)' }),
      C('listen_select', 'How long should a cover letter be? // Wie lang soll ein Motivationsschreiben sein? // Niyet mektubu ne uzunlukta olmalı?', ['at most one page // höchstens eine Seite // en fazla bir sayfa', 'at least three pages // mindestens drei Seiten // en az üç sayfa', 'as long as the CV // so lang wie der Lebenslauf // özgeçmiş kadar'], 0, { i: LISTEN, a: 'Neka bude kratko, najviše jedna stranica. I nemojte prepisivati biografiju u pismo!' }),
      C('true_false', 'Belma says you should copy your CV into the letter. // Belma sagt, man soll den Lebenslauf ins Schreiben kopieren. // Belma özgeçmişi mektuba kopyalamayı öneriyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1, { a: 'Nemojte prepisivati biografiju u pismo!' }),
      Z('listen_complete', 'Gradite ___ kontakata i ne prestajte s ___.', ['mrežu', 'usavršavanjem'], 'Build a network of contacts and don’t stop developing professionally. // Bauen Sie ein Netzwerk auf und hören Sie nicht auf, sich weiterzubilden. // Bağlantı ağınızı kurun ve mesleki gelişimi bırakmayın.', { i: LISTEN, a: 'Gradite mrežu kontakata i ne prestajte s usavršavanjem.' }),
    ],
  },
  8: {
    i: 'Talk about your strengths and weaknesses. // Sprich über deine Stärken und Schwächen. // Güçlü ve zayıf yanlarınızdan söz edin.',
    v: [
      v('jaka strana', 'phrase', 'strong point|strength // die Stärke // güçlü yan'),
      v('organizovan', 'adjective', 'organised // organisiert // düzenli', { n: 'Also: organiziran. // Auch: organiziran. // organiziran da denir.' }),
      v('snalažljiv', 'adjective', 'resourceful // findig|einfallsreich // becerikli'),
    ],
    s: [
      s('Moja jaka strana je to što sam snalažljiva.', 'My strong point is that I’m resourceful. // Meine Stärke ist, dass ich findig bin. // Güçlü yanım becerikli olmam.', 'jaka strana', { alt: ['Moja jaka strana je to što sam snalažljiv.'] }),
      s('Radim na tome da budem bolje organizovan.', 'I’m working on being better organised. // Ich arbeite daran, besser organisiert zu sein. // Daha düzenli olmak için çalışıyorum.', 'organizovan', { alt: ['Radim na tome da budem bolje organizovana.'] }),
    ],
    xa: 'r0 r1',
    x: [
      P('answer_spoken_question', { q: 'Koje su vaše tri najveće prednosti?', m: 'Pouzdan sam, snalažljiv i volim timski rad. Na prošlom poslu sam često rješavao probleme s klijentima.' }),
      P('answer_spoken_question', { q: 'A na čemu još trebate raditi?', m: 'Ponekad sam nestrpljiva. Radim na tome da više slušam kolege prije nego što donesem odluku.' }),
      P('presentation', { q: 'Present yourself as a candidate in one minute: education, experience, strengths, a weakness you are working on. // Stell dich in einer Minute als Kandidat/in vor. // Bir dakikada kendinizi aday olarak tanıtın.', m: 'Zovem se Mehmet, inženjer sam elektrotehnike. Pet godina radim u jednoj firmi u Istanbulu. Moje jake strane su rješavanje problema i timski rad. Organizovan sam i pouzdan. Slabost mi je to što ponekad preuzmem previše posla, ali učim reći „ne“. Volio bih raditi u vašoj firmi jer radite na projektima obnovljive energije.' }),
    ],
  },
  9: {
    i: 'Work culture: coffee at work, colleagues, formality. // Arbeitskultur: Kaffee bei der Arbeit, Kollegen, Förmlichkeit. // İş kültürü: işte kahve, iş arkadaşları, resmiyet.',
    v: [
      n('pauza za kahvu', 'f', null, 'coffee break // die Kaffeepause // kahve molası', { n: 'Also: pauza za kafu. // Auch: pauza za kafu. // pauza za kafu da denir.' }),
      v('na ti', 'phrase', 'on first-name terms (ti) // per du // senli benli', { ex: ['S kolegama sam na ti.', 'I’m on first-name terms with my colleagues. // Mit den Kollegen bin ich per du. // İş arkadaşlarımla senli benliyim.'] }),
      n('kolektiv', 'm', 'kolektivi', 'staff|work community // das Kollegium|die Belegschaft // çalışanlar topluluğu'),
    ],
    c: 'In many workplaces in Bosnia and Herzegovina, a coffee with colleagues is an important part of the day: it is where people talk, solve small problems and get to know each other. New colleagues are often invited for coffee in their first days. Colleagues of similar age usually switch to ti quickly, while superiors and older colleagues are often addressed with Vi until they offer ti. Practices vary a lot between companies, sectors and cities. // An vielen Arbeitsplätzen in Bosnien und Herzegowina ist der Kaffee mit Kollegen ein wichtiger Teil des Tages: Man redet, löst kleine Probleme und lernt sich kennen. Neue Kollegen werden oft in den ersten Tagen auf einen Kaffee eingeladen. Gleichaltrige gehen meist schnell zum Du über; Vorgesetzte und ältere Kollegen siezt man oft, bis sie das Du anbieten. Die Praxis unterscheidet sich stark je nach Firma, Branche und Stadt. // Bosna-Hersek’teki birçok iş yerinde iş arkadaşlarıyla içilen kahve günün önemli bir parçasıdır: konuşulur, küçük sorunlar çözülür, insanlar birbirini tanır. Yeni çalışanlar ilk günlerinde genellikle kahveye davet edilir. Yaşıt meslektaşlar çabuk “ti”ye geçer; amirlere ve yaşça büyüklere, onlar “ti” önerene kadar çoğunlukla “Vi” ile hitap edilir. Uygulamalar şirkete, sektöre ve şehre göre çok değişir.',
    s: [
      s('Hoćemo li na kahvu u deset?', 'Shall we go for coffee at ten? // Gehen wir um zehn auf einen Kaffee? // Saat onda kahveye gidelim mi?', 'na kahvu', { alt: ['Hoćemo li na kafu u deset?'] }),
      s('Možemo li preći na ti?', 'Can we switch to ti? // Können wir uns duzen? // Senli benli konuşabilir miyiz?', 'na ti'),
    ],
    xa: 'r1',
    x: [
      C('scenario_decision', 'It is your first day. A colleague your age says “Ajde na kahvu!”. What do you do? // Erster Arbeitstag. Ein gleichaltriger Kollege sagt „Ajde na kahvu!“. // İlk iş gününüz. Yaşıtınız bir iş arkadaşı “Ajde na kahvu!” diyor.', ['Accept and chat – it’s a good way to get to know people. // Annehmen und plaudern – gute Gelegenheit. // Kabul edip sohbet edin – tanışmak için iyi bir fırsat.', 'Say you never drink coffee at work. // Sagen, dass du nie bei der Arbeit Kaffee trinkst. // İşte asla kahve içmediğinizi söyleyin.', 'Ask him to use Vi. // Ihn bitten, dich zu siezen. // Size Vi diye hitap etmesini isteyin.'], 0),
      C('appropriate_response', RESP('Kolegice, možemo li preći na ti?'), ['Naravno, ja sam Amra!', 'Ne razumijem.', 'Hvala, ne pijem kahvu.'], 0),
      W('open_question', 'Describe work culture in your country: breaks, ti/Vi, after-work activities (50–70 words). // Beschreibe die Arbeitskultur in deinem Land (50–70 Wörter). // Ülkenizdeki iş kültürünü anlatın (50–70 kelime).', 50, 70,
        'U Engleskoj kolege često idu zajedno u pab petkom poslije posla. Pauze za čaj su kratke, i svako pije čaj za svojim stolom. Svi su odmah na ti, čak i sa šefom, ali to ne znači da je atmosfera manje profesionalna.', ck('task', 'conn', 'len'), { rubric: ['task', 'vocabulary', 'coherence'] }),
    ],
  },
  10: {
    i: 'Review: job ads, applications, interviews, verbal nouns, aspect in requests. // Wiederholung: Anzeigen, Bewerbungen, Interviews, Verbalsubstantive, Aspekt in Bitten. // Tekrar: ilanlar, başvurular, görüşmeler, fiilden isimler, ricalarda görünüş.',
    r: '*', xm: 6,
    s: [
      s('Poznavanje stranih jezika mi je pomoglo da dobijem posao.', 'Knowing foreign languages helped me get the job. // Fremdsprachenkenntnisse haben mir geholfen, die Stelle zu bekommen. // Yabancı dil bilmem işi almama yardımcı oldu.', 'Poznavanje'),
    ],
    xa: 'o0 t0',
    x: [
      C('vocabulary_in_context', 'Nije dobila posao, ali je ušla u uži ___. // … // …', ['izbor', 'rok', 'otkaz'], 0),
      C('tense_selection', 'Molim Vas, ___ mi ugovor danas. // … // …', ['pošaljite', 'šaljite', 'slati'], 0, { i: FORM }),
      I('sentence_transformation', 'Use a verbal noun: “Važno je da znaš engleski.” → “Važno je … engleskog.” // Mit Verbalsubstantiv: // Fiilden isimle:', 'Važno je poznavanje engleskog.'),
      C('listen_select', 'What job is Lejla applying for? // Für welche Stelle bewirbt sich Lejla? // Lejla hangi işe başvuruyor?', ['a tour guide // Reiseleiterin // tur rehberi', 'a receptionist // Rezeptionistin // resepsiyonist', 'a teacher // Lehrerin // öğretmen'], 0, { i: LISTEN, a: 'Ćao Selma! Zamisli, prijavila sam se za posao turističke vodičice u Mostaru. Uslovi su engleski i njemački, a ja ih oba govorim. Razgovor za posao je u ponedjeljak. Drži mi palčeve!' }),
      R('interactive_conversation', 'Your friend Selma has a job interview tomorrow and is nervous. Give her advice. // Deine Freundin Selma hat morgen ein Vorstellungsgespräch und ist nervös. Gib ihr Ratschläge. // Arkadaşınız Selma’nın yarın iş görüşmesi var ve gergin. Ona tavsiye verin.', [
        ['Selma', 'Sutra mi je razgovor za posao, a ja sam toliko nervozna!', 'Tomorrow is my job interview and I’m so nervous! // Morgen habe ich ein Vorstellungsgespräch, und ich bin so nervös! // Yarın iş görüşmem var ve çok gerginim!'],
        ['Ti', '…', true],
        ['Selma', 'A šta da kažem ako me pitaju za slabosti?', 'And what do I say if they ask about weaknesses? // Und was sage ich, wenn sie nach Schwächen fragen? // Zayıflıklarımı sorarlarsa ne diyeyim?'],
        ['Ti', '…', true],
        ['Selma', 'Hvala ti, sad mi je lakše!', 'Thanks, I feel better now! // Danke, jetzt geht es mir besser! // Teşekkürler, şimdi daha iyiyim!'],
      ]),
    ],
  },
};
