// C1 c12 Liderstvo – Management and leadership: formal register and persuasion. Companies and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Leadership vocabulary: vision, accountability, delegating, authority, consensus. // Führungswortschatz. // Liderlik kelimeleri.',
    r: 'odgovornost motivacija uprava direktor tim',
    v: [
      n('vizija', 'f', 'vizije', 'vision // die Vision // vizyon'),
      vb('delegirati', 'delegiram,delegiraju,delegirao', 'to delegate // delegieren // yetki devretmek|görev dağıtmak'),
      n('autoritet', 'm', null, 'authority (respect, standing) // die Autorität // otorite|saygınlık'),
      n('ovlaštenje', 'n', 'ovlaštenja', 'authorisation|power (to act) // die Befugnis|die Vollmacht // yetki'),
      n('konsenzus', 'm', null, 'consensus // der Konsens // fikir birliği|uzlaşı'),
      n('rukovodilac', 'm', 'rukovodioci', 'manager|head (of a unit) // der Leiter // yönetici|birim şefi', { n: 'Gen. rukovodioca; f. rukovoditeljica. // Gen. rukovodioca. // -in hâli rukovodioca.' }),
      n('transparentnost', 'f', null, 'transparency // die Transparenz // şeffaflık'),
      n('odlučnost', 'f', null, 'decisiveness|determination // die Entschlossenheit // kararlılık'),
      n('kompetencija', 'f', 'kompetencije', 'competence|skill // die Kompetenz // yetkinlik'),
      v('preuzeti odgovornost', 'phrase', 'to take responsibility // Verantwortung übernehmen // sorumluluk üstlenmek'),
    ],
    s: [
      s('Dobar rukovodilac zna delegirati zadatke, ali ne i odgovornost.', 'A good manager knows how to delegate tasks, but not responsibility. // Eine gute Führungskraft delegiert Aufgaben, aber nicht die Verantwortung. // İyi bir yönetici görevleri devredebilir ama sorumluluğu değil.', 'delegirati'),
      s('Autoritet se ne stiče titulom, nego dosljednošću i transparentnošću.', 'Authority is not gained through a title but through consistency and transparency. // Autorität erwirbt man nicht durch Titel, sondern durch Konsequenz und Transparenz. // Otorite unvanla değil, tutarlılık ve şeffaflıkla kazanılır.', 'Autoritet'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['konsenzus', 'opća saglasnost svih uključenih'], ['ovlaštenje', 'pravo da se u nečije ime donese odluka'], ['vizija', 'slika željene budućnosti organizacije'], ['kompetencija', 'znanje i sposobnost za određeni posao']], { i: I3.def }),
      C('vocabulary_in_context', 'Kada je projekat propao, direktorica je javno ___ i nije krivila tim.', ['preuzela odgovornost', 'delegirala viziju', 'stekla konsenzus'], 0),
      C('synonym_selection', 'odlučnost ≈ ?', ['čvrstina u donošenju odluka', 'neodlučnost', 'nadležnost'], 0, { i: I3.syn }),
      K('word_categorization', [['qualities of a leader // Eigenschaften // lider nitelikleri', ['odlučnost', 'transparentnost', 'kompetencija', 'autoritet']], ['processes // Prozesse // süreçler', ['delegiranje', 'postizanje konsenzusa', 'davanje ovlaštenja']]]),
    ],
  },
  2: {
    i: 'Read an essay comparing leadership styles. // Lies einen Essay über Führungsstile. // Liderlik tarzlarını karşılaştıran bir deneme okuyun.',
    v: [
      n('autokratski stil', 'm', null, 'autocratic style // der autokratische Stil // otokratik tarz'),
      n('participativni stil', 'm', null, 'participative style // der partizipative Stil // katılımcı tarz'),
      n('mikromenadžment', 'm', null, 'micromanagement // das Mikromanagement // mikro yönetim'),
    ],
    rd: rd2('Šef, vođa ili trener?', 'essay',
      'U literaturi o menadžmentu često se razlikuje nekoliko stilova vođenja. Autokratski rukovodilac sam donosi odluke i očekuje da ih drugi provode. Takav stil može biti djelotvoran u kriznim situacijama, kada je brzina važnija od rasprave, ali dugoročno često guši inicijativu i vodi u mikromenadžment – kontrolu svakog detalja tuđeg rada.\n\nParticipativni stil, nasuprot tome, uključuje zaposlenike u donošenje odluka. Rukovodilac sluša, traži konsenzus i dijeli ovlaštenja. Kritičari ističu da ovakav pristup može usporiti odlučivanje, pogotovo u velikim organizacijama, gdje se „traženje konsenzusa“ ponekad pretvori u beskonačne sastanke.\n\nU posljednje vrijeme sve se više govori o vođi kao „treneru“ (engl. coach), koji ne daje gotove odgovore, nego postavlja pitanja i pomaže ljudima da sami pronađu rješenje. Ovaj model zahtijeva visok nivo povjerenja i vremena, kojeg u svakodnevnom poslovanju često nedostaje.\n\nIzgleda da nijedan stil nije univerzalno najbolji. Iskusni rukovodioci, čini se, mijenjaju pristup zavisno od situacije, ljudi i zadatka. Možda je upravo ta sposobnost prilagođavanja – a ne neki jedan stil – ono što nazivamo dobrim vođenjem.',
      [['djelotvoran', 'effective // wirksam // etkili'], ['gušiti', 'to stifle // ersticken // boğmak'], ['nasuprot tome', 'in contrast // im Gegensatz dazu // buna karşılık'], ['beskonačan', 'endless // endlos // sonsuz'], ['prilagođavanje', 'adaptation // die Anpassung // uyum sağlama']],
      [
        qi('Koja je glavna teza teksta?', ['nijedan stil nije univerzalno najbolji; važna je sposobnost prilagođavanja', 'autokratski stil je uvijek najbolji', 'sastanci su gubljenje vremena'], 0),
        qs('Kada autokratski stil može biti djelotvoran?', ['u kriznim situacijama', 'kada ima mnogo vremena', 'u porodici'], 0),
        qm('Koja je slabost participativnog stila prema kritičarima?', ['može usporiti odlučivanje', 'guši inicijativu', 'ne traži konsenzus'], 0),
        qt('Model „trenera“ ne zahtijeva mnogo vremena.', 1),
        qv('„Mikromenadžment“ u tekstu znači …', ['kontrolu svakog detalja tuđeg rada', 'vođenje male firme', 'rad na daljinu'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'autokratski stil'], ['2. pasus', 'participativni stil i njegovi kritičari'], ['3. pasus', 'vođa kao trener'], ['4. pasus', 'zaključak: prilagođavanje']], { i: I3.head }),
      C('long_reading', 'Which hedge does the author use in the conclusion? // Welche Abschwächung nutzt der Autor im Schluss? // Yazar sonuçta hangi ihtiyatlı ifadeyi kullanıyor?', ['Izgleda da … / čini se … / možda …', 'Sigurno je da …', 'Svi znaju da …'], 0),
      C('mc_comprehension', 'Why are coaches rare in everyday business, according to the text? // Warum ist das Coaching-Modell selten? // Koç modeli neden nadir?', ['it needs trust and time, which are often lacking // es braucht Vertrauen und Zeit // güven ve zaman gerektirir', 'it is too expensive // zu teuer // çok pahalı', 'it is forbidden // verboten // yasak'], 0),
    ],
  },
  3: {
    i: 'Constructive criticism in formal register: Bilo bi korisno kada bi …, Predlažem da razmislimo o … // Konstruktive Kritik im formellen Register. // Resmî dilde yapıcı eleştiri.',
    r: 'kritika',
    v: [
      v('bilo bi korisno kada bi', 'phrase', 'it would be useful if … // es wäre hilfreich, wenn … // … olsa faydalı olur', { reg: 'formal' }),
      v('ostaviti prostor za poboljšanje', 'phrase', 'to leave room for improvement // Raum für Verbesserung lassen // geliştirmeye yer bırakmak'),
      n('pohvala', 'f', 'pohvale', 'praise // das Lob // övgü'),
      v('konstruktivan', 'adjective', 'constructive // konstruktiv // yapıcı', { f: { f: 'konstruktivna', n: 'konstruktivno' } }),
    ],
    s: [
      s('Bilo bi korisno kada bi izvještaj stigao dan prije sastanka.', 'It would be useful if the report arrived a day before the meeting. // Es wäre hilfreich, wenn der Bericht einen Tag vorher käme. // Rapor toplantıdan bir gün önce gelse faydalı olur.', 'Bilo bi korisno kada bi'),
      s('Prezentacija je bila jasna, ali u dijelu o troškovima ostaje prostora za poboljšanje.', 'The presentation was clear, but there is room for improvement in the cost section. // Die Präsentation war klar, im Kostenteil gibt es aber Verbesserungspotenzial. // Sunum netti ama maliyet kısmında geliştirmeye yer var.', 'prostora za poboljšanje'),
    ],
    g: gn('bs-g-formal-register', 'Softening criticism: conditional (Bilo bi dobro/korisno kada/kad bi + conditional: kada bi tim ranije poslao …), indirect suggestions (Predlažem da razmotrimo …, Možda bismo mogli …, Vrijedilo bi razmisliti o …), the “sandwich” (pohvala – prijedlog – ohrabrenje), and impersonal phrasing that targets the work, not the person (U izvještaju nedostaje … instead of Ti nisi …). Kada bi + conditional is more formal than ako + present. // Kritik abschwächen: Konditional (Bilo bi korisno kada bi …), indirekte Vorschläge (Predlažem da …, Možda bismo mogli …), Sandwich-Methode, unpersönliche Formulierung. // Eleştiriyi yumuşatma: şart kipi (Bilo bi korisno kada bi …), dolaylı öneriler (Predlažem da …, Možda bismo mogli …), sandviç yöntemi, kişiye değil işe yönelik ifade.',
      [['Možda bismo mogli rok pomjeriti za sedmicu dana.', 'Perhaps we could move the deadline by a week. // Vielleicht könnten wir die Frist um eine Woche verschieben. // Belki son tarihi bir hafta erteleyebiliriz.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Soften: “Kasniš sa svakim izvještajem.” → Bilo bi korisno kada bi … // Abschwächen. // Yumuşatın.', 'Bilo bi korisno kada bi izvještaji stizali na vrijeme.|Bilo bi korisno kada bi izvještaje slao na vrijeme.|Bilo bi korisno kada bi izvještaji stizali ranije.'),
      C('correct_sentence_selection', 'Which sentence criticises the work, not the person? // Welcher Satz kritisiert die Arbeit, nicht die Person? // Hangi cümle kişiyi değil işi eleştiriyor?', ['U analizi nedostaju podaci za prošlu godinu.', 'Ti nikad ne gledaš podatke.', 'Opet si sve zabrljao.'], 0),
      Z('multiple_blanks', 'Možda ___ mogli razmisliti o novom rasporedu. Bilo bi dobro kada ___ svi dobili materijal ranije.', ['bismo :: bismo,bi,biste', 'bi :: bi,bismo,bih'], 'Perhaps we could think about a new schedule. It would be good if everyone got the material earlier. // Vielleicht könnten wir … Es wäre gut, wenn alle … // Belki … düşünebiliriz. Herkes materyali erken alsa iyi olur.'),
      O('word_ordering', 'Order the words. // Ordne die Wörter. // Sözcükleri sıralayın.', 'Vrijedilo bi razmisliti o drugačijem pristupu'),
    ],
  },
  4: {
    i: 'Listen to an interview with the director of an invented company. // Hör ein Interview mit einer Direktorin einer erfundenen Firma. // Uydurma bir şirketin direktörüyle röportaj dinleyin.',
    v: [
      n('fluktuacija', 'f', null, 'staff turnover // die Fluktuation // personel devri'),
      v('ravna struktura', 'phrase', 'flat hierarchy // die flache Hierarchie // yatay yapı'),
    ],
    s: [
      s('Uveli smo ravnu strukturu i fluktuacija zaposlenih se smanjila.', 'We introduced a flat hierarchy and staff turnover decreased. // Wir haben flache Hierarchien eingeführt, und die Fluktuation ging zurück. // Yatay yapıya geçtik ve personel devri azaldı.', 'fluktuacija'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What was the director’s biggest mistake, in her own words? // Größter Fehler der Direktorin? // Direktörün kendi sözleriyle en büyük hatası?', ['wanting to control everything herself // alles selbst kontrollieren zu wollen // her şeyi kendisi kontrol etmek istemesi', 'hiring too many people // zu viele Leute eingestellt // çok fazla kişi işe alması', 'moving the company abroad // Firma ins Ausland verlegt // şirketi yurt dışına taşıması'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju. – Gospođo Hodžić, vaša softverska firma ima danas šezdeset zaposlenih. Šta biste izdvojili kao najveću grešku iz prvih godina? – Iskreno, mislila sam da moram sve kontrolisati sama. Čitala sam svaki mejl, odobravala svaku sitnicu. Rezultat je bio da su ljudi prestali preuzimati inicijativu, a fluktuacija je bila ogromna. – Šta ste promijenili? – Naučila sam delegirati. Uveli smo ravnu strukturu, timovi sami odlučuju o rokovima, a ja se bavim strategijom. Ne kažem da je to idealno za svaku firmu, ali kod nas je fluktuacija pala skoro za polovinu.' }),
      C('specific_information', 'What do the teams decide on now? // Worüber entscheiden die Teams? // Ekipler artık neye karar veriyor?', ['their own deadlines // ihre eigenen Fristen // kendi son tarihlerine', 'salaries // Gehälter // maaşlara', 'the company strategy // Strategie // şirket stratejisine'], 0, { i: LISTEN, a: 'Uveli smo ravnu strukturu, timovi sami odlučuju o rokovima, a ja se bavim strategijom.' }),
      C('speaker_intention', 'Why does she add “Ne kažem da je to idealno za svaku firmu”? // Warum dieser Zusatz? // Neden bu ekleme?', ['to avoid overgeneralising her experience // um nicht zu verallgemeinern // deneyimini genellememek için', 'to criticise other firms // um andere Firmen zu kritisieren // diğer firmaları eleştirmek için', 'to end the interview // um das Interview zu beenden // röportajı bitirmek için'], 0, { a: 'Ne kažem da je to idealno za svaku firmu, ali kod nas je fluktuacija pala skoro za polovinu.' }),
      M('listen_match', [['prije', 'kontrolisala je sve sama'], ['posljedica', 'velika fluktuacija'], ['promjena', 'ravna struktura'], ['rezultat', 'fluktuacija pala skoro za polovinu']], { i: LISTEN, a: 'Prije je sve kontrolisala sama, pa je fluktuacija bila velika. Onda je uvela ravnu strukturu, i fluktuacija je pala skoro za polovinu.' }),
    ],
  },
  5: {
    i: 'A feedback conversation between a team lead and an employee (invented). // Ein Feedbackgespräch (erfunden). // Bir geri bildirim görüşmesi (uydurma).',
    v: [
      n('povratna informacija', 'f', 'povratne informacije', 'feedback // das Feedback|die Rückmeldung // geri bildirim', { n: 'Colloquially fidbek. // Umgangssprachlich fidbek. // Halk dilinde fidbek.' }),
      n('godišnji razgovor', 'm', null, 'annual review (appraisal talk) // das Mitarbeitergespräch // yıllık değerlendirme görüşmesi'),
      v('ići u korak s', 'phrase', 'to keep up with // Schritt halten mit // … ile aynı tempoda gitmek'),
    ],
    d: dl('Povratna informacija // Feedback // Geri bildirim', 'Team lead Amra and developer Dino at an annual review. // Teamleiterin Amra und Entwickler Dino. // Ekip lideri Amra ve geliştirici Dino.', [
      ['Amra', 'Dino, prije svega, hvala ti na ovoj godini. Tvoj rad na novoj aplikaciji je bio izvanredan, klijent je posebno pohvalio stabilnost.', 'Dino, first of all, thank you for this year. Your work on the new app was outstanding; the client particularly praised its stability. // Dino, zuallererst danke für dieses Jahr. Deine Arbeit war hervorragend. // Dino, öncelikle bu yıl için teşekkürler. Yeni uygulamadaki çalışman olağanüstüydü.'],
      ['Dino', 'Hvala, drago mi je to čuti.', 'Thanks, I’m glad to hear that. // Danke, das freut mich. // Teşekkürler, bunu duymak güzel.'],
      ['Amra', 'Jedna stvar na kojoj bismo mogli zajedno raditi je komunikacija s ostatkom tima. Nekoliko puta kolege nisu znale dokle si stigao, pa nisu mogle ići u korak s tobom.', 'One thing we could work on together is communication with the rest of the team. A few times colleagues didn’t know how far you’d got, so they couldn’t keep up with you. // Woran wir arbeiten könnten, ist die Kommunikation mit dem Team … // Birlikte üzerinde çalışabileceğimiz bir şey ekibin geri kalanıyla iletişim …'],
      ['Dino', 'Razumijem. Iskreno, mislio sam da kratki statusi samo troše vrijeme.', 'I understand. Honestly, I thought short status updates just waste time. // Ich verstehe. Ehrlich gesagt dachte ich, kurze Statusupdates kosten nur Zeit. // Anlıyorum. Açıkçası kısa durum bilgilerinin vakit kaybı olduğunu düşünüyordum.'],
      ['Amra', 'To je legitimno mišljenje. Šta kažeš da probamo dva puta sedmično po pet minuta, pa za mjesec dana vidimo da li pomaže?', 'That’s a legitimate view. How about we try five minutes twice a week, and in a month we see whether it helps? // Das ist legitim. Was hältst du davon, zweimal pro Woche fünf Minuten zu testen? // Bu meşru bir görüş. Haftada iki kez beşer dakika deneyip bir ay sonra işe yarayıp yaramadığına bakalım mı?'],
      ['Dino', 'Može. A ja bih volio dobiti više povratnih informacija tokom godine, ne samo na godišnjem razgovoru.', 'OK. And I’d like to get more feedback during the year, not only at the annual review. // Gut. Und ich hätte gern öfter Feedback, nicht nur beim Jahresgespräch. // Olur. Ben de yıl boyunca daha çok geri bildirim almak isterim, sadece yıllık görüşmede değil.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How does Amra structure the feedback? // Wie strukturiert Amra das Feedback? // Amra geri bildirimi nasıl kuruyor?', ['praise – a point to work on – a concrete trial proposal // Lob – Punkt – konkreter Vorschlag // övgü – geliştirilecek nokta – somut deneme önerisi', 'only criticism // nur Kritik // sadece eleştiri', 'only praise // nur Lob // sadece övgü'], 0),
      C('speaker_intention', 'What does Amra signal with “To je legitimno mišljenje”? // Was signalisiert Amra? // Amra ne anlatmak istiyor?', ['she respects Dino’s view before proposing a change // sie respektiert Dinos Sicht // Dino’nun görüşüne saygı gösteriyor', 'she agrees status updates are useless // sie stimmt zu // durum bilgileri gereksiz diyor', 'she is angry // sie ist wütend // kızgın'], 0),
      C('dialogue_completion', 'Dino: “A ja bih volio dobiti više ___ tokom godine.”', ['povratnih informacija', 'ovlaštenja', 'fluktuacije'], 0),
      R('roleplay', 'You are a team lead. Give feedback to a colleague who writes excellent reports but always late. Use praise, a softened point and a concrete proposal. // Du bist Teamleiter. Gib Feedback. // Ekip lideri olarak geri bildirim verin.', [
        ['Kolega', 'Rekli ste da želite razgovarati o mom radu?', 'You said you wanted to talk about my work? // Sie wollten über meine Arbeit sprechen? // Çalışmam hakkında konuşmak istediğinizi söylediniz?'],
        ['Ti', '…', true],
        ['Kolega', 'Znam da kasnim, ali želim da sve bude savršeno.', 'I know I’m late, but I want everything to be perfect. // Ich weiß, ich bin spät dran … // Geciktiğimi biliyorum ama her şeyin mükemmel olmasını istiyorum.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Persuasive presentation language: Ključno je da …, Želio bih naglasiti …, Brojke govore same za sebe … // Überzeugende Präsentationssprache. // İkna edici sunum dili.',
    v: [
      v('ključno je da', 'phrase', 'it is crucial that // entscheidend ist, dass // … önemlidir|kilit nokta …', { reg: 'formal' }),
      v('želio bih naglasiti', 'phrase', 'I would like to emphasise // ich möchte betonen // vurgulamak isterim', { reg: 'formal' }),
      v('brojke govore same za sebe', 'phrase', 'the numbers speak for themselves // die Zahlen sprechen für sich // rakamlar kendini anlatıyor'),
    ],
    s: [
      s('Ključno je da odluku donesemo prije kraja kvartala.', 'It is crucial that we take the decision before the end of the quarter. // Entscheidend ist, dass wir vor Quartalsende entscheiden. // Kararı çeyrek bitmeden almamız kritik.', 'Ključno je da'),
      s('Želio bih naglasiti da ovo nije pitanje troška, nego povjerenja.', 'I would like to emphasise that this is not a question of cost but of trust. // Ich möchte betonen, dass es nicht um Kosten, sondern um Vertrauen geht. // Bunun bir maliyet değil güven meselesi olduğunu vurgulamak isterim.', 'Želio bih naglasiti'),
    ],
    g: gn('bs-g-persuasive-language', 'Persuasion in presentations: emphasis (Ključno je da …, Želio/Željela bih naglasiti …, Ono što je ovdje presudno jeste …), the rule of three (brže, jeftinije i sigurnije), rhetorical questions (Možemo li sebi priuštiti da čekamo?), contrast (nije pitanje troška, nego povjerenja), inclusive “mi” (zajedno možemo …), and appeals to evidence (Podaci jasno pokazuju …). Note: ključno je da + present for future actions (da donesemo), and the cleft “Ono što … jeste …” for focus. // Überzeugung: Betonung (Ključno je da …), Dreierregel, rhetorische Fragen, Kontrast (nije … nego …), inklusives „mi“, Belege; Spaltsatz „Ono što … jeste …“. // İkna: vurgu (Ključno je da …), üçleme, retorik soru, karşıtlık (nije … nego …), kapsayıcı “mi”, kanıta başvurma; “Ono što … jeste …” odaklama yapısı.',
      [['Ono što je ovdje presudno jeste brzina reakcije.', 'What is decisive here is the speed of reaction. // Entscheidend ist hier die Reaktionsgeschwindigkeit. // Burada belirleyici olan tepki hızıdır.']]),
    xa: 'o0 r0',
    x: [
      K('word_categorization', [['emphasis // Betonung // vurgu', ['Ključno je da …', 'Želio bih naglasiti …', 'Ono što je presudno jeste …']], ['rhetorical question // rhetorische Frage // retorik soru', ['Možemo li sebi priuštiti čekanje?', 'Zar to nije dovoljan razlog?']], ['contrast // Kontrast // karşıtlık', ['Nije pitanje novca, nego volje.', 'Ne radimo to zbog sebe, nego zbog korisnika.']]]),
      I('sentence_transformation', 'Make it a cleft sentence: “Brzina je ovdje presudna.” → Ono što … // Spaltsatz. // Odaklama yapısı.', 'Ono što je ovdje presudno jeste brzina.|Ono što je ovdje presudno je brzina.'),
      Z('fill_blank', 'Ovo nije pitanje troška, ___ pitanje povjerenja.', ['nego|već :: nego,ali,ili'], 'This is not a question of cost but of trust. // Keine Frage der Kosten, sondern des Vertrauens. // Bu maliyet değil güven meselesi.'),
      P('repeat_word', { t: 'Brojke govore same za sebe.' }, { h: 'Pause slightly after “Brojke”, stress BROJ-ke and SA-me. // Kleine Pause nach „Brojke“. // “Brojke”den sonra kısa bir duraklama.' }),
    ],
  },
  7: {
    i: 'Culture: business customs in the region. // Kultur: Geschäftsgepflogenheiten in der Region. // Kültür: bölgedeki iş gelenekleri.',
    r: 'kahva',
    v: [
      v('poslovna kahva', 'phrase', 'business coffee (informal meeting) // der Geschäftskaffee // iş kahvesi'),
      n('poznanstvo', 'n', 'poznanstva', 'acquaintance|connection // die Bekanntschaft // tanıdıklık', { n: 'Cf. colloquial “veza” (connection). // Vgl. „veza“. // Krş. “veza”.' }),
    ],
    c: 'Business culture in Bosnia and Herzegovina and its neighbours is often described as relationship-based: much is agreed over coffee before anything is put in writing, and the first meeting may be spent on getting to know each other rather than on figures. Titles (gospodine direktore, profesorice) and the formal “Vi” are common in first contacts, but people switch to “ti” fairly quickly once a relationship is established. Punctuality expectations vary by sector – international companies and public institutions are usually strict, smaller firms more flexible. Personal connections (veze, poznanstva) are widely discussed: they can build trust, but are also criticised when they replace fair procedures. Generalisations like these are only tendencies; individual firms and people differ greatly. // Die Geschäftskultur in BiH und den Nachbarländern gilt oft als beziehungsorientiert: Vieles wird beim Kaffee besprochen, bevor es schriftlich wird, und das erste Treffen dient oft dem Kennenlernen. Titel und das formelle „Vi“ sind beim Erstkontakt üblich, doch man wechselt relativ schnell zum „ti“. Pünktlichkeitserwartungen variieren je nach Branche. Persönliche Beziehungen (veze) schaffen Vertrauen, werden aber kritisiert, wenn sie faire Verfahren ersetzen. Solche Verallgemeinerungen sind nur Tendenzen. // Bosna-Hersek ve komşularındaki iş kültürü genellikle ilişkiye dayalı olarak tanımlanır: birçok şey yazıya dökülmeden önce kahve eşliğinde konuşulur, ilk toplantı rakamlardan çok tanışmaya ayrılabilir. İlk temaslarda unvanlar ve resmî “Vi” yaygındır, ama ilişki kurulunca oldukça hızlı “ti”ye geçilir. Dakiklik beklentisi sektöre göre değişir. Kişisel bağlantılar (veze) güven oluşturabilir, ama adil prosedürlerin yerini aldığında eleştirilir. Bu genellemeler yalnızca eğilimlerdir.',
    s: [
      s('Prvi sastanak često je više poslovna kahva nego pregovori.', 'The first meeting is often more a business coffee than a negotiation. // Das erste Treffen ist oft eher ein Geschäftskaffee als eine Verhandlung. // İlk toplantı çoğu zaman müzakereden çok bir iş kahvesidir.', 'poslovna kahva'),
    ],
    xa: 't0 r0',
    x: [
      C('true_false', 'The note presents its observations as fixed rules. // Der Text präsentiert feste Regeln. // Not gözlemleri kesin kurallar olarak sunuyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('main_idea', 'What is criticised about connections? // Was wird an „veze“ kritisiert? // Bağlantılarda ne eleştiriliyor?', ['when they replace fair procedures // wenn sie faire Verfahren ersetzen // adil prosedürlerin yerini aldığında', 'that they create trust // dass sie Vertrauen schaffen // güven yaratmaları', 'that they are illegal // dass sie illegal sind // yasa dışı olmaları'], 0),
      W('informal_email', 'Write an informal email (90–130 words) to a friend who is starting a job in Sarajevo, with three tips about business customs. Avoid stereotypes; hedge. // Schreib eine informelle E-Mail mit drei Tipps. // Sarajevo’da işe başlayan bir arkadaşa üç ipucu içeren gayriresmî bir e-posta yazın.', 90, 130, 'Ćao Lejla,\n\nčestitam na novom poslu! Evo par savjeta, iako svaka firma ima svoja pravila. Prvo, na prvim sastancima obraćaj se sa „Vi“ i titulom – lako je kasnije preći na „ti“, a obrnuto je nezgodno. Drugo, nemoj se iznenaditi ako prvi sastanak bude više kahva i upoznavanje nego brojke; to je često način da se izgradi povjerenje. Treće, sve što se dogovori usmeno, poslije kratko potvrdi mejlom – tako izbjegneš nesporazume.\n\nJavi kako je prvi dan!\nPozdrav, Selma', ck3('bal', 'reg', 'len'), { rubric: ['task', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a strategy memo (250–300 words) for an invented organisation. // Schreib ein Strategie-Memo (erfundene Organisation). // Uydurma bir kurum için strateji notu yazın.',
    v: [
      n('strateški cilj', 'm', 'strateški ciljevi', 'strategic objective // das strategische Ziel // stratejik hedef'),
      n('pokazatelj uspjeha', 'm', 'pokazatelji uspjeha', 'success indicator (KPI) // der Erfolgsindikator // başarı göstergesi'),
      v('u narednom periodu', 'phrase', 'in the coming period // im kommenden Zeitraum // önümüzdeki dönemde', { reg: 'formal' }),
    ],
    s: [
      s('U narednom periodu strateški cilj je smanjiti fluktuaciju za petinu.', 'In the coming period the strategic objective is to reduce staff turnover by a fifth. // Strategisches Ziel ist, die Fluktuation um ein Fünftel zu senken. // Önümüzdeki dönemde stratejik hedef personel devrini beşte bir azaltmak.', 'strateški cilj'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a strategy memo (250–300 words) to the board of an invented NGO: current situation, two or three strategic objectives with success indicators, risks, request for a decision. Formal register, nominal style, persuasive emphasis. State that the organisation is invented. // Schreib ein Strategie-Memo (250–300 Wörter). // Strateji notu yazın (250–300 kelime).', 250, 300,
        'MEMO\nZa: Upravni odbor udruženja „Zeleni most“ (izmišljeno udruženje)\nOd: izvršna direktorica\nPredmet: Strateški ciljevi za naredni period\n\n1. Trenutno stanje\nUdruženje u posljednje dvije godine bilježi porast broja volontera, ali i visoku fluktuaciju: više od polovine novih volontera napusti nas u roku od šest mjeseci. Istovremeno, finansiranje se gotovo u potpunosti oslanja na jednog donatora.\n\n2. Prijedlog strateških ciljeva\na) Zadržavanje volontera: uvođenje programa mentorstva. Pokazatelj uspjeha: najmanje 60 % volontera aktivno nakon šest mjeseci.\nb) Diverzifikacija finansiranja: pronalazak najmanje dva nova izvora. Pokazatelj uspjeha: nijedan donator ne čini više od 50 % budžeta.\nc) Transparentnost: objavljivanje godišnjeg izvještaja na web-stranici.\n\n3. Rizici\nKljučno je da budemo realni: mentorstvo zahtijeva vrijeme iskusnih članova, a pronalazak novih donatora može potrajati duže od godinu dana. Ipak, želim naglasiti da je oslanjanje na jednog donatora najveći rizik za opstanak udruženja.\n\n4. Prijedlog odluke\nPredlažem da Upravni odbor na narednoj sjednici usvoji navedene ciljeve i ovlasti izvršnu direktoricu da pripremi plan provedbe.\n\nS poštovanjem,\nizvršna direktorica',
        ck3('nom', 'reg', 'fic', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Lead a meeting: open, keep to the agenda, give the floor, summarise, close. // Eine Sitzung leiten. // Bir toplantıyı yönetin.',
    r: 'dnevni-red',
    v: [
      v('dati riječ', 'phrase', 'to give the floor // das Wort erteilen // söz hakkı vermek|sözü vermek'),
      v('vratimo se na temu', 'phrase', 'let’s get back to the topic // kommen wir zurück zum Thema // konuya dönelim'),
      v('sumirati', 'verb', 'to sum up // zusammenfassen // özetlemek', { id: 'sumirati-c1' }),
    ],
    s: [
      s('Hvala, Emire, a sada bih dala riječ Sanji.', 'Thank you, Emir, and now I would give the floor to Sanja. // Danke, Emir, jetzt erteile ich Sanja das Wort. // Teşekkürler Emir, şimdi sözü Sanja’ya vermek istiyorum.', 'dala riječ'),
      s('Zanimljivo, ali vratimo se na temu – imamo još dvadeset minuta.', 'Interesting, but let’s get back to the topic – we have twenty minutes left. // Interessant, aber zurück zum Thema. // İlginç, ama konuya dönelim – yirmi dakikamız kaldı.', 'vratimo se na temu'),
    ],
    xa: 'r1 o0',
    x: [
      O('sentence_ordering', 'Order the meeting phases. // Ordne die Phasen. // Toplantı aşamalarını sıralayın.', 'Dobar dan svima, hvala što ste došli. || Na dnevnom redu imamo tri tačke. || Prvo bih dala riječ voditelju projekta. || Da sumiram: dogovorili smo novi rok. || Hvala svima, vidimo se sljedeće sedmice.'),
      C('appropriate_response', 'Two colleagues start a side discussion about football. You say: // Zwei Kollegen reden über Fußball. // İki meslektaş futbol konuşmaya başladı.', ['Zanimljivo, ali vratimo se na temu, molim vas.', 'Ko je pobijedio?', 'Šutite!'], 0),
      P('spoken_dialogue', { q: 'Lead a 2-minute meeting simulation: open, present the agenda (3 points), give the floor, deal with an interruption, summarise decisions, close. // Leite eine 2-minütige Sitzung. // 2 dakikalık bir toplantı yönetin.', m: 'Dobar dan svima, hvala što ste došli na vrijeme. Danas imamo tri tačke: budžet, novi raspored i ljetni odmori. Počnimo s budžetom – Amela, izvoli. … Hvala. Emire, razumijem da imaš pitanje o odmorima, ali vratimo se na to pod trećom tačkom. … Da sumiram: budžet usvajamo uz jednu izmjenu, raspored stupa na snagu od prvog, a za odmore šaljete želje do petka. Hvala svima.' }, { rubric: ['task', 'structure', 'formality', 'vocabulary'] }),
    ],
  },
  10: {
    i: 'Review: leadership vocabulary, softened criticism, persuasive emphasis. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Bilo bi korisno kada bismo češće davali povratne informacije.', 'It would be useful if we gave feedback more often. // Es wäre hilfreich, wenn wir öfter Feedback gäben. // Daha sık geri bildirim versek faydalı olur.', 'povratne informacije'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Kontrola svakog detalja tuđeg rada zove se ___.', ['mikromenadžment', 'konsenzus', 'transparentnost'], 0),
      I('grammar_correction', 'Correct: “Bilo bi korisno kada bismo ti poslao izvještaj ranije.” // Korrigiere. // Düzeltin.', 'Bilo bi korisno kada bi poslao izvještaj ranije.|Bilo bi korisno kada bi ti poslao izvještaj ranije.|Bilo bi korisno kada bismo poslali izvještaj ranije.'),
      C('correct_sentence_selection', 'Which is the most constructive? // Was ist am konstruktivsten? // Hangisi en yapıcı?', ['Analiza je temeljita; možda bismo mogli dodati kratak sažetak na početku.', 'Analiza je predugačka i dosadna.', 'Niko ovo neće čitati.'], 0),
      Z('fill_blank', '___ je da odluku donesemo prije kraja mjeseca.', ['Ključno :: Ključno,Ključan,Ključna'], 'It is crucial that we decide before the end of the month. // Entscheidend ist … // … kritik önemde.'),
      C('reverse_translation', '“to delegate tasks”', ['delegirati zadatke', 'preuzeti zadatke', 'sumirati zadatke'], 0),
    ],
  },
};
