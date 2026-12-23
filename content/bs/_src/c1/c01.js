// C1 c01 Akademski jezik – Academic Bosnian
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Academic vocabulary: the genres and building blocks of scholarly writing. // Wissenschaftswortschatz: Textsorten und Bausteine wissenschaftlichen Schreibens. // Akademik kelimeler: bilimsel yazının türleri ve yapı taşları.',
    r: 'teza izvor clanak recenzija recenzent naucni-casopis kljucne-rijeci',
    v: [
      n('naučni rad', 'm', 'naučni radovi', 'research paper|scholarly paper // die wissenschaftliche Arbeit|der Fachaufsatz // bilimsel makale', { n: 'Bosnian and Serbian use naučni; Croatian prefers znanstveni. // Bosnisch/Serbisch naučni, Kroatisch eher znanstveni. // Boşnakça ve Sırpçada naučni, Hırvatçada daha çok znanstveni.' }),
      n('apstrakt', 'm', 'apstrakti', 'abstract (of a paper) // das Abstract|die Zusammenfassung // özet (makale özeti)', { n: 'Also sažetak. // Auch sažetak. // sažetak da denir.' }),
      n('pregledni rad', 'm', 'pregledni radovi', 'review article // der Übersichtsartikel // derleme makale'),
      n('disertacija', 'f', 'disertacije', 'doctoral dissertation // die Dissertation|die Doktorarbeit // doktora tezi'),
      n('monografija', 'f', 'monografije', 'monograph // die Monografie // monografi'),
      n('zbornik radova', 'm', 'zbornici radova', 'conference proceedings|edited volume // der Sammelband|der Tagungsband // bildiri kitabı|derleme kitap'),
      n('koautor', 'm', 'koautori', 'co-author // der Mitautor|der Koautor // ortak yazar', { n: 'Feminine: koautorica. // Weiblich: koautorica. // Dişil: koautorica.' }),
      n('fusnota', 'f', 'fusnote', 'footnote // die Fußnote // dipnot'),
      n('bibliografija', 'f', 'bibliografije', 'bibliography|reference list // die Bibliografie|das Literaturverzeichnis // kaynakça'),
      n('sekundarna literatura', 'f', null, 'secondary literature // die Sekundärliteratur // ikincil kaynaklar'),
    ],
    s: [
      s('Rad je prije objavljivanja u naučnom časopisu prošao dvostruko slijepu recenziju.', 'Before publication in the journal, the paper went through double-blind peer review. // Vor der Veröffentlichung in der Fachzeitschrift durchlief die Arbeit ein doppelblindes Gutachten. // Makale dergide yayımlanmadan önce çift kör hakem değerlendirmesinden geçti.', 'naučnom časopisu'),
      s('Ključne riječi treba odabrati tako da drugi istraživači lako pronađu vaš rad.', 'Keywords should be chosen so that other researchers can easily find your paper. // Die Schlüsselwörter sollten so gewählt werden, dass andere Forschende die Arbeit leicht finden. // Anahtar kelimeler, başka araştırmacıların makalenizi kolayca bulacağı şekilde seçilmelidir.', 'Ključne riječi'),
      s('Svaki navod u fusnoti mora se nalaziti i u bibliografiji na kraju rada.', 'Every source cited in a footnote must also appear in the bibliography at the end of the paper. // Jede Angabe in einer Fußnote muss auch im Literaturverzeichnis am Ende stehen. // Dipnottaki her kaynak, makalenin sonundaki kaynakçada da yer almalıdır.', 'fusnoti'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['monografija', 'knjiga koja detaljno obrađuje jednu temu'], ['zbornik radova', 'knjiga s radovima više autora'], ['recenzent', 'stručnjak koji ocjenjuje rad prije objavljivanja'], ['apstrakt', 'kratak sažetak rada na početku']], { i: I3.def }),
      K('word_categorization', [['types of publication // Publikationsarten // yayın türleri', ['monografija', 'zbornik radova', 'pregledni rad', 'disertacija']], ['parts of a paper // Teile einer Arbeit // makalenin bölümleri', ['apstrakt', 'fusnota', 'bibliografija']], ['people // Personen // kişiler', ['koautor', 'recenzent']]]),
      C('vocabulary_in_context', 'Doktorand je četiri godine pisao ___ o govorima istočne Bosne.', ['disertaciju', 'fusnotu', 'recenziju'], 0),
      C('reverse_translation', 'Which Bosnian word means “reference list / bibliography”? // Welches bosnische Wort bedeutet „Literaturverzeichnis“? // “Kaynakça” Boşnakça nedir?', ['bibliografija', 'biografija', 'biblioteka'], 0),
    ],
  },
  2: {
    i: 'Nominalisation: why academic Bosnian prefers “provođenje istraživanja” to “provodimo istraživanje”. // Nominalisierung: warum Wissenschaftsbosnisch Nomen statt Verben bevorzugt. // İsimleştirme: akademik Boşnakça neden fiil yerine isim tercih eder.',
    r: 'istrazivanje-b1 rezultat provodjenje',
    v: [
      n('pristup', 'm', 'pristupi', 'approach (theoretical) // der Ansatz // yaklaşım', { id: 'pristup-c1', n: 'teorijski pristup, interdisciplinarni pristup // theoretischer Ansatz // kuramsal yaklaşım' }),
      n('utvrđivanje', 'n', null, 'establishing|determining // die Feststellung|die Ermittlung // tespit|belirleme'),
      n('razmatranje', 'n', 'razmatranja', 'consideration|examination // die Betrachtung|die Erörterung // ele alma|inceleme'),
      vb('vršiti', 'vršim,vrše,vršio', 'to perform|to carry out (formal) // durchführen|ausüben (formell) // yapmak|icra etmek (resmî)', { reg: 'formal', n: 'Typical of administrative and academic style: vršiti analizu = analizirati. Overuse sounds bureaucratic. // Typisch für Amts- und Wissenschaftsstil; zu oft wirkt bürokratisch. // Resmî ve akademik üsluba özgü; aşırı kullanımı bürokratik durur.' }),
      n('predmet istraživanja', 'm', null, 'subject of research|object of study // der Forschungsgegenstand // araştırmanın konusu'),
    ],
    s: [
      s('Provođenje istraživanja omogućila je saradnja dvaju fakulteta.', 'Conducting the research was made possible by the cooperation of two faculties. // Die Durchführung der Untersuchung ermöglichte die Zusammenarbeit zweier Fakultäten. // Araştırmanın yürütülmesini iki fakültenin işbirliği mümkün kıldı.', 'Provođenje istraživanja'),
      s('Predmet istraživanja je utvrđivanje uzroka ranog napuštanja studija.', 'The subject of the research is establishing the causes of early university drop-out. // Gegenstand der Untersuchung ist die Ermittlung der Ursachen für frühen Studienabbruch. // Araştırmanın konusu, üniversiteyi erken bırakmanın nedenlerinin belirlenmesidir.', 'utvrđivanje'),
    ],
    g: gn('bs-g-nominalisation', 'Academic and official Bosnian turns actions into verbal nouns (-nje, -enje, -anje, -ija) followed by a genitive chain: provoditi istraživanje → provođenje istraživanja; utvrditi uzroke → utvrđivanje uzroka. The agent often disappears (Provođenje ankete trajalo je dva mjeseca). Use it for titles, aims and summaries; switch back to verbs when you explain or when the genitive chain grows longer than two or three nouns. // Wissenschaftliches Bosnisch macht aus Handlungen Verbalnomen + Genitivkette: provođenje istraživanja, utvrđivanje uzroka. Der Handelnde verschwindet oft. Für Titel, Ziele und Zusammenfassungen; bei langen Ketten lieber Verben. // Akademik Boşnakça eylemleri eylem adlarına ve -in hali zincirine dönüştürür: provođenje istraživanja, utvrđivanje uzroka. Eyleyen çoğu zaman kaybolur. Başlık, amaç ve özetlerde kullanın; zincir uzayınca fiile dönün.',
      [['Cilj rada je razmatranje uloge porodice u učenju jezika.', 'The aim of the paper is to consider the role of the family in language learning. // Ziel der Arbeit ist die Betrachtung der Rolle der Familie beim Sprachenlernen. // Makalenin amacı, dil öğreniminde ailenin rolünü ele almaktır.'], ['Analizu podataka izvršila je autorica.', 'The data analysis was carried out by the author. // Die Datenanalyse führte die Autorin durch. // Veri analizini yazar yaptı.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominal style: “Istražili smo kako studenti uče.” → Predmet rada je … // Nominalstil: // İsim üslubu:', 'Predmet rada je istraživanje načina na koji studenti uče.|Predmet rada je istraživanje načina učenja studenata.', { i: I3.nom }),
      I('sentence_transformation', 'Plain style: “Utvrđivanje uzroka nije bilo moguće.” → Nismo mogli … // Einfacher Stil: // Sade üslup:', 'Nismo mogli utvrditi uzroke.', { i: I3.verb }),
      Z('affix_exercise', 'provoditi → provo___; razmatrati → razmatr___; utvrditi → utvrđi___', ['đenje :: đenje,dnja,denje', 'anje :: anje,enje,ija', 'vanje :: vanje,nje,ba'], 'conducting; considering; establishing // Durchführung; Betrachtung; Feststellung // yürütme; ele alma; belirleme', { i: I3.aff }),
      C('correct_sentence_selection', 'Which genitive chain is still readable? // Welche Genitivkette ist noch gut lesbar? // Hangi -in zinciri hâlâ okunabilir?', ['Cilj rada je analiza stavova studenata.', 'Cilj rada je analiza utvrđivanja razloga promjene stavova studenata fakulteta.', 'Cilj rada je analiziranja stavovima studenata.'], 0),
    ],
  },
  3: {
    i: 'Read the abstract of an invented study on student multilingualism. // Lies das Abstract einer erfundenen Studie über Mehrsprachigkeit von Studierenden. // Öğrencilerin çok dilliliği üzerine uydurma bir çalışmanın özetini okuyun.',
    r: 'uzorak ispitanik hipoteza statisticki-znacajan',
    v: [
      n('polustrukturirani intervju', 'm', 'polustrukturirani intervjui', 'semi-structured interview // das halbstrukturierte Interview // yarı yapılandırılmış görüşme'),
      n('anketni upitnik', 'm', 'anketni upitnici', 'survey questionnaire // der Fragebogen // anket formu'),
      v('kvalitativan', 'adjective', 'qualitative // qualitativ // nitel', { f: { f: 'kvalitativna', n: 'kvalitativno' }, n: 'Opposite: kvantitativan. // Gegenteil: kvantitativ. // Karşıtı: kvantitativan (nicel).' }),
      n('ograničenje', 'n', 'ograničenja', 'limitation (of a study) // die Einschränkung|die Limitation // sınırlılık'),
    ],
    rd: rd2('Apstrakt: Jezici u studentskoj svakodnevici', 'academic',
      FIC + ' Rad ispituje kako studenti Univerziteta „Novi Most“ (izmišljena ustanova) koriste različite jezike u svakodnevnom akademskom životu. Polazna hipoteza bila je da studenti engleski jezik doživljavaju prvenstveno kao jezik literature, a bosanski kao jezik usmene komunikacije.\n\nIstraživanje je provedeno kombinovanom metodom. Anketni upitnik popunilo je 240 izmišljenih ispitanika, a s njih dvadeset obavljeni su polustrukturirani intervjui. Pokazalo se da je razlika između čitanja literature na engleskom i diskusije na bosanskom statistički značajna, ali da je granica između jezika mnogo fluidnija nego što se pretpostavljalo: studenti često „miješaju“ jezike u istoj rečenici, posebno kada govore o stručnim pojmovima.\n\nRezultati ukazuju na potrebu da se u nastavi više pažnje posveti razvoju stručne terminologije na bosanskom jeziku. Ograničenje rada je uzorak sa samo jednog fakulteta, pa se zaključci ne mogu generalizovati.\n\nKljučne riječi: višejezičnost, akademski diskurs, terminologija, studenti',
      [['polazni', 'initial|starting // Ausgangs- // başlangıç'], ['doživljavati', 'to perceive|to experience // erleben|wahrnehmen // algılamak'], ['kombinovana metoda', 'mixed method // die Mixed-Methods-Methode // karma yöntem'], ['fluidan', 'fluid // fließend|durchlässig // akışkan'], ['generalizovati', 'to generalise // verallgemeinern // genellemek']],
      [
        qi('Šta je glavna tema apstrakta?', ['upotreba jezika u akademskom životu studenata', 'učenje engleskog u osnovnoj školi', 'historija univerziteta'], 0),
        qs('Koliko je ispitanika učestvovalo u intervjuima?', ['dvadeset', '240', 'nijedan'], 0),
        qm('Šta je pokazalo istraživanje o granici između jezika?', ['da je fluidnija nego što se očekivalo', 'da je potpuno čvrsta', 'da ne postoji razlika među jezicima'], 0),
        qt('Autori tvrde da se rezultati mogu primijeniti na sve univerzitete.', 1),
        qv('„Generalizovati zaključke“ znači …', ['primijeniti ih na širu grupu od ispitane', 'odbaciti ih', 'prevesti ih'], 0),
      ]),
    x: [
      M('match_headings', [['Prvi pasus', 'predmet i hipoteza'], ['Drugi pasus', 'metoda i rezultati'], ['Treći pasus', 'značaj i ograničenja'], ['Posljednji red', 'ključne riječi']], { i: I3.head }),
      C('contextual_vocabulary', '„Studenti miješaju jezike“: navodnici pokazuju da je riječ „miješati“ upotrijebljena …', ['neformalno, kao preuzet izraz', 'kao pravni termin', 'pogrešno'], 0),
      W('summarization', 'Sum up the abstract in 2–3 Bosnian sentences, starting with “U radu se …”. Mention aim, method and one result. // Fasse das Abstract in 2–3 Sätzen zusammen („U radu se …“). // Özeti 2–3 cümleyle özetleyin (“U radu se …”).', 25, 60, 'U radu se ispituje kako studenti jednog (izmišljenog) univerziteta koriste bosanski i engleski. Istraživanje je provedeno anketom i intervjuima. Pokazalo se da je granica među jezicima fluidnija nego što se pretpostavljalo.', ck3('nom', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  4: {
    i: 'Listen to an invented seminar discussion: how speakers take the floor, build on and politely challenge each other. // Hör eine erfundene Seminardiskussion. // Uydurma bir seminer tartışması dinleyin.',
    r: 'izlaganje osvrnuti-se',
    v: [
      n('izlagač', 'm', 'izlagači', 'speaker|presenter // der Vortragende|der Referent // konuşmacı|sunucu', { n: 'Feminine: izlagačica. // Weiblich: izlagačica. // Dişil: izlagačica.' }),
      vb('nadovezati se', 'nadovežem se,nadovežu se,nadovezao se', 'to follow on from|to build on // anknüpfen // (bir söze) eklemek|devam etmek', { n: 'nadovezati se na nečije izlaganje // an einen Vortrag anknüpfen // birinin sunumuna eklemek' }),
      n('primjedba', 'f', 'primjedbe', 'remark|objection // die Anmerkung|der Einwand // itiraz|eleştiri notu'),
      n('diskutant', 'm', 'diskutanti', 'discussant|respondent // der Diskutant // tartışmacı'),
    ],
    s: [
      s('Nadovezala bih se na izlaganje kolege, ali iz malo drugačijeg ugla.', 'I’d like to build on my colleague’s talk, but from a slightly different angle. // Ich möchte an den Vortrag des Kollegen anknüpfen, aber aus etwas anderem Blickwinkel. // Meslektaşımın sunumuna biraz farklı bir açıdan eklemek isterim.', 'Nadovezala bih se'),
      s('Dozvolite da se kratko osvrnem na metodu koju ste koristili.', 'Allow me to comment briefly on the method you used. // Erlauben Sie mir, kurz auf Ihre Methode einzugehen. // Kullandığınız yönteme kısaca değinmeme izin verin.', 'osvrnem'),
    ],
    xa: 'r0 d1',
    x: [
      C('extended_listening', 'What is the discussant’s main objection? // Was ist der Haupteinwand der Diskutantin? // Tartışmacının ana itirazı nedir?', ['the sample is too narrow // die Stichprobe ist zu eng // örneklem çok dar', 'the topic is boring // das Thema ist langweilig // konu sıkıcı', 'the talk was too short // der Vortrag war zu kurz // sunum çok kısaydı'], 0, { i: I3.lect, a: 'Ovo je izmišljen seminar. Profesorica: Hvala kolegi Mujanoviću na izlaganju. Riječ ima diskutantica, koleginica Kovač. Kovač: Hvala. Izlaganje je bilo jasno i dobro strukturirano. Ipak, osvrnula bih se na uzorak. Svi ispitanici su studenti iz Sarajeva, pa se pitam da li bi rezultati bili isti u Bihaću ili Trebinju. Mujanović: To je opravdana primjedba. Uzorak jeste ograničen, i to sam naveo kao ograničenje rada. Profesorica: Možda bi to bila dobra tema za naredno istraživanje. Ko bi se još nadovezao?' }),
      C('speaker_intention', 'Why does Mujanović say “To je opravdana primjedba”? // Warum sagt Mujanović das? // Mujanović bunu neden söylüyor?', ['to accept the criticism and show he already noted it // um die Kritik anzunehmen und zu zeigen, dass er es schon erwähnt hat // eleştiriyi kabul edip bunu zaten belirttiğini göstermek için', 'to end the discussion // um die Diskussion zu beenden // tartışmayı bitirmek için', 'to attack the discussant // um die Diskutantin anzugreifen // tartışmacıya saldırmak için'], 0, { a: 'To je opravdana primjedba. Uzorak jeste ograničen, i to sam naveo kao ograničenje rada.', i: I3.tone }),
      M('listen_match', [['Riječ ima …', 'giving the floor // das Wort erteilen // söz vermek'], ['Osvrnula bih se na …', 'introducing a critical point // einen kritischen Punkt einleiten // eleştirel bir noktaya geçmek'], ['To je opravdana primjedba.', 'accepting criticism // Kritik annehmen // eleştiriyi kabul etmek'], ['Ko bi se još nadovezao?', 'inviting more comments // zu weiteren Beiträgen einladen // başka katkılara davet etmek']], { i: LISTEN, a: 'Riječ ima diskutantica. Osvrnula bih se na uzorak. To je opravdana primjedba. Ko bi se još nadovezao?' }),
      Z('listen_complete', 'Svi ispitanici su studenti iz ___, pa se pitam da li bi rezultati bili ___ u Bihaću.', ['Sarajeva', 'isti'], 'All respondents are students from Sarajevo, so I wonder whether the results would be the same in Bihać. // Alle Befragten sind Studierende aus Sarajevo … // Tüm katılımcılar Saraybosnalı öğrenciler …', { a: 'Svi ispitanici su studenti iz Sarajeva, pa se pitam da li bi rezultati bili isti u Bihaću.', i: LISTEN }),
    ],
  },
  5: {
    i: 'The impersonal academic voice: smatra se, pokazano je, utvrđeno je, valja istaći. // Die unpersönliche Wissenschaftsstimme. // Kişisiz akademik ses.',
    r: 'valja-istaci',
    v: [
      v('utvrđeno je', 'phrase', 'it has been established // es wurde festgestellt // tespit edilmiştir', { reg: 'formal' }),
      v('treba imati u vidu', 'phrase', 'it should be borne in mind // es ist zu berücksichtigen // göz önünde bulundurulmalıdır', { reg: 'formal' }),
      v('u radu se', 'phrase', 'the paper … (lit. in the paper it is …) // in der Arbeit wird … // makalede …', { reg: 'formal', n: 'U radu se analizira / razmatra / pokazuje … // In der Arbeit wird analysiert … // Makalede … incelenmektedir.' }),
    ],
    s: [
      s('U literaturi se smatra da dvojezičnost pozitivno utječe na pažnju.', 'In the literature it is believed that bilingualism has a positive effect on attention. // In der Literatur wird angenommen, dass Zweisprachigkeit die Aufmerksamkeit positiv beeinflusst. // Literatürde iki dilliliğin dikkati olumlu etkilediği kabul edilir.', 'smatra', { alt: ['U literaturi se smatra da dvojezičnost pozitivno utiče na pažnju.'] }),
      s('Valja istaći da je uzorak relativno mali.', 'It should be pointed out that the sample is relatively small. // Es ist hervorzuheben, dass die Stichprobe relativ klein ist. // Örneklemin görece küçük olduğunu belirtmek gerekir.', 'Valja istaći'),
    ],
    g: gn('bs-g-academic-style', 'The impersonal voice hides the researcher and stresses the result: (1) se-passive: U radu se analizira …, Smatra se da …; (2) biti-passive: Pokazano je / Utvrđeno je da …; (3) modal impersonals: Valja istaći, Potrebno je naglasiti, Treba imati u vidu. The author’s “we” (autorski plural: pokazali smo) is acceptable in many fields; “ja” is common in humanities essays. Choose one and stay consistent. // Unpersönliche Stimme: se-Passiv (Smatra se da …), biti-Passiv (Utvrđeno je da …), modale Formeln (Valja istaći). Autoren-„wir“ ist oft akzeptiert; einheitlich bleiben. // Kişisiz ses: se-edilgen (Smatra se da …), biti-edilgen (Utvrđeno je da …), kipsel kalıplar (Valja istaći). Yazar “biz”i kabul görür; tutarlı olun.',
      [['Pokazano je da se rezultati razlikuju s obzirom na dob ispitanika.', 'It has been shown that the results differ according to the age of the respondents. // Es wurde gezeigt, dass die Ergebnisse je nach Alter variieren. // Sonuçların katılımcıların yaşına göre farklılaştığı gösterilmiştir.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Impersonal: “Mi smo utvrdili da je razlika mala.” → Utvrđeno je … // Unpersönlich: // Kişisiz:', 'Utvrđeno je da je razlika mala.'),
      I('sentence_transformation', 'Impersonal with se: “Autori u radu analiziraju udžbenike.” → U radu se … // Mit se: // se ile:', 'U radu se analiziraju udžbenici.'),
      C('tense_selection', 'U ranijim istraživanjima ___ da je problem jezički, a ne socijalni.', ['smatralo se', 'smatrat će se', 'smatraj'], 0, { i: I3.coll }),
      C('correct_sentence_selection', 'Which sentence fits an academic paper? // Welcher Satz passt in eine wissenschaftliche Arbeit? // Hangi cümle akademik bir makaleye uyar?', ['Potrebno je naglasiti da su podaci prikupljeni 2025. godine.', 'Moram reći da su podaci super.', 'Ma, podaci su ok, nema frke.'], 0),
      I('grammar_correction', 'Correct the agreement: “U radu se analizira tri romana.” // Korrigiere die Kongruenz. // Uyumu düzeltin.', 'U radu se analiziraju tri romana.', { x: 'With tri/četiri + genitive singular the verb is usually plural: analiziraju. // Bei tri + Gen. Sg. meist Plural. // tri + tekil -in halinde fiil genellikle çoğuldur.' }),
    ],
  },
  6: {
    i: 'Consultations with a thesis supervisor: deadlines, topic registration, plagiarism. // Sprechstunde beim Betreuer: Fristen, Themenanmeldung, Plagiat. // Tez danışmanıyla görüşme: süreler, konu kaydı, intihal.',
    r: 'rok-za-predaju',
    v: [
      n('konsultacije', 'f', null, 'office hours|consultation // die Sprechstunde // görüşme saati|danışma', { n: 'Plural only. // Nur Plural. // Yalnızca çoğul.' }),
      n('prijava teme', 'f', 'prijave tema', 'topic registration|thesis proposal // die Themenanmeldung // konu başvurusu'),
      vb('preraditi', 'preradim,prerade,preradio', 'to rework|to revise // überarbeiten // yeniden işlemek|elden geçirmek'),
      n('plagijat', 'm', 'plagijati', 'plagiarism // das Plagiat // intihal'),
      vb('produžiti', 'produžim,produže,produžio', 'to extend // verlängern // uzatmak', { id: 'produziti-c1' }),
    ],
    d: dl('Konsultacije // Sprechstunde // Danışman görüşmesi', 'Master’s student Lejla meets her supervisor, Professor Hadžić (invented). // Masterstudentin Lejla trifft ihren Betreuer, Prof. Hadžić (erfunden). // Yüksek lisans öğrencisi Lejla, danışmanı Prof. Hadžić ile görüşüyor (uydurma).', [
      ['Lejla', 'Dobar dan, profesore. Hvala što ste me primili izvan termina konsultacija.', 'Good afternoon, Professor. Thank you for seeing me outside your office hours. // Guten Tag, Herr Professor. Danke, dass Sie mich außerhalb der Sprechstunde empfangen. // İyi günler hocam. Görüşme saatleri dışında beni kabul ettiğiniz için teşekkürler.'],
      ['Prof. Hadžić', 'Nema problema. Pročitao sam vašu prijavu teme. Ideja je dobra, ali je preširoka. „Jezik i identitet u BiH“ – o tome se mogu napisati tri disertacije.', 'No problem. I read your topic proposal. The idea is good but too broad. “Language and identity in BiH” – you could write three dissertations on that. // Kein Problem. Ich habe Ihre Themenanmeldung gelesen. Die Idee ist gut, aber zu breit – darüber kann man drei Dissertationen schreiben. // Sorun değil. Konu başvurunuzu okudum. Fikir iyi ama çok geniş; bu konuda üç doktora tezi yazılabilir.'],
      ['Lejla', 'Razumijem. Možda bih se mogla ograničiti na jezik u školskim udžbenicima?', 'I see. Perhaps I could limit myself to the language of school textbooks? // Verstehe. Vielleicht könnte ich mich auf die Sprache von Schulbüchern beschränken? // Anlıyorum. Belki okul ders kitaplarındaki dille sınırlayabilirim?'],
      ['Prof. Hadžić', 'To je već mnogo bolje. I još nešto: u poglavlju o teoriji dva pasusa su gotovo doslovno preuzeta iz jednog članka, bez navođenja izvora. To se smatra plagijatom, čak i ako nije namjerno.', 'That’s much better. And one more thing: in the theory chapter, two paragraphs are taken almost word for word from an article without citing the source. That counts as plagiarism, even if it isn’t intentional. // Viel besser. Und noch etwas: Im Theoriekapitel sind zwei Absätze fast wörtlich ohne Quellenangabe übernommen. Das gilt als Plagiat, auch wenn es nicht absichtlich ist. // Bu çok daha iyi. Bir şey daha: kuram bölümünde iki paragraf neredeyse kelimesi kelimesine kaynak gösterilmeden alınmış. Kasıtlı olmasa bile bu intihal sayılır.'],
      ['Lejla', 'Izvinjavam se, to su bile moje bilješke koje sam zaboravila preraditi. Hoću li sve stići do roka za predaju?', 'I apologise, those were my notes that I forgot to rework. Will I manage everything by the submission deadline? // Entschuldigung, das waren Notizen, die ich vergessen habe zu überarbeiten. Schaffe ich alles bis zur Abgabefrist? // Özür dilerim, onlar yeniden yazmayı unuttuğum notlarımdı. Her şeyi teslim tarihine yetiştirebilir miyim?'],
      ['Prof. Hadžić', 'Ako ne stignete, možete podnijeti zahtjev da se rok produži. Ali bolje je da radite sedmično i da mi šaljete poglavlja na vrijeme.', 'If you don’t, you can apply for an extension. But it’s better to work weekly and send me chapters on time. // Wenn nicht, können Sie eine Verlängerung beantragen. Besser aber wöchentlich arbeiten und Kapitel rechtzeitig schicken. // Yetişmezse sürenin uzatılması için başvurabilirsiniz. Ama haftalık çalışıp bölümleri zamanında göndermeniz daha iyi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the professor’s first criticism? // Was kritisiert der Professor zuerst? // Hocanın ilk eleştirisi ne?', ['the topic is too broad // das Thema ist zu breit // konu çok geniş', 'the text is too short // der Text ist zu kurz // metin çok kısa', 'the student is late // die Studentin ist spät // öğrenci geç kaldı'], 0),
      C('dialogue_comprehension', 'How does the professor describe unintentional copying? // Wie bewertet er unabsichtliches Abschreiben? // Kasıtsız kopyalamayı nasıl değerlendiriyor?', ['still plagiarism // trotzdem Plagiat // yine de intihal', 'acceptable in notes // in Notizen akzeptabel // notlarda kabul edilebilir', 'not important // unwichtig // önemsiz'], 0),
      C('dialogue_completion', 'Lejla: Hvala što ste me primili ___ termina konsultacija.', ['izvan', 'između', 'uprkos'], 0, { i: I3.dcomp }),
      R('guided_conversation', 'Ask your supervisor for a two-week extension. Give a reason, propose a plan and accept a condition. // Bitte deinen Betreuer um zwei Wochen Verlängerung. // Danışmanınızdan iki haftalık uzatma isteyin.', [
        ['Mentorica', 'Izvolite, o čemu ste htjeli razgovarati?', 'Go ahead, what did you want to talk about? // Bitte, worüber wollten Sie sprechen? // Buyurun, ne hakkında konuşmak istediniz?'],
        ['Ti', '…', { o: ['Htjela bih zamoliti da mi se rok za predaju produži za dvije sedmice, jer je prikupljanje podataka potrajalo duže od planiranog.', 'Daj mi još dvije sedmice.', 'Rok je glup.'], c: 0 }],
        ['Mentorica', 'U redu, ali do petka mi pošaljite plan preostalog rada.', 'All right, but send me a plan of the remaining work by Friday. // In Ordnung, aber schicken Sie mir bis Freitag einen Plan. // Tamam ama cumaya kadar kalan çalışmanın planını gönderin.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: academic traditions in Bosnia and Herzegovina, from the Gazi Husrev-beg medresa to the modern university. // Kultur: akademische Traditionen in BiH. // Kültür: Bosna-Hersek’te akademik gelenek.',
    r: 'medresa vakuf rukopis-b1',
    v: [
      n('vakufnama', 'f', 'vakufname', 'endowment deed (waqf charter) // die Stiftungsurkunde (Waqf) // vakfiye'),
      n('rukopisna zbirka', 'f', 'rukopisne zbirke', 'manuscript collection // die Handschriftensammlung // el yazması koleksiyonu'),
      n('visokoškolska ustanova', 'f', 'visokoškolske ustanove', 'higher education institution // die Hochschule // yükseköğretim kurumu', { reg: 'formal' }),
    ],
    c: 'Gazi Husrev-beg, the Ottoman governor of the Bosnian sanjak, founded a medresa (school of higher Islamic learning) in Sarajevo in 1537; its endowment deed (vakufnama) from that year is preserved. The building is popularly called Kuršumlija because of its lead-covered domes (kuršum = lead). The Gazi Husrev-beg Library, also dating back to his endowment, holds a large collection of manuscripts in Arabic, Turkish, Persian and Bosnian (some written in arebica, the Arabic-based script once used for Bosnian). Alongside Islamic institutions, Franciscan monasteries in places such as Kraljeva Sutjeska, Fojnica and Kreševo kept libraries and schools for centuries, and Orthodox and Jewish communities had their own schools. The University of Sarajevo was founded in 1949; today there are several public and private universities in the country. (Facts to be checked by a reviewer.) // Gazi Husrev-beg, osmanischer Statthalter des bosnischen Sandschaks, gründete 1537 in Sarajevo eine Medresa (höhere islamische Schule); die Stiftungsurkunde (vakufnama) aus diesem Jahr ist erhalten. Das Gebäude heißt im Volksmund Kuršumlija wegen seiner bleigedeckten Kuppeln (kuršum = Blei). Die Gazi-Husrev-beg-Bibliothek, ebenfalls auf seine Stiftung zurückgehend, bewahrt viele Handschriften auf Arabisch, Türkisch, Persisch und Bosnisch (teils in arebica, der früher für das Bosnische genutzten arabischen Schrift). Daneben unterhielten Franziskanerklöster wie Kraljeva Sutjeska, Fojnica und Kreševo über Jahrhunderte Bibliotheken und Schulen; auch orthodoxe und jüdische Gemeinden hatten eigene Schulen. Die Universität Sarajevo wurde 1949 gegründet; heute gibt es mehrere öffentliche und private Universitäten. (Noch zu prüfen.) // Bosna sancağının Osmanlı valisi Gazi Hüsrev Bey 1537’de Saraybosna’da bir medrese kurdu; aynı yıla ait vakfiyesi korunmaktadır. Bina, kurşun kaplı kubbeleri nedeniyle halk arasında Kurşunlu (Kuršumlija) diye anılır. Yine onun vakfına dayanan Gazi Hüsrev Bey Kütüphanesi Arapça, Türkçe, Farsça ve Boşnakça (kısmen eskiden Boşnakça için kullanılan Arap alfabesine dayalı arebica ile yazılmış) çok sayıda el yazması barındırır. Bunun yanında Kraljeva Sutjeska, Fojnica ve Kreševo gibi yerlerdeki Fransisken manastırları yüzyıllarca kütüphane ve okul işletti; Ortodoks ve Yahudi toplulukların da kendi okulları vardı. Saraybosna Üniversitesi 1949’da kuruldu; bugün ülkede birçok devlet ve özel üniversite vardır. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Vakufnama Gazi Husrev-bega iz 1537. godine i danas se čuva u Sarajevu.', 'Gazi Husrev-beg’s endowment deed from 1537 is still kept in Sarajevo today. // Die Stiftungsurkunde Gazi Husrev-begs von 1537 wird bis heute in Sarajevo aufbewahrt. // Gazi Hüsrev Bey’in 1537 tarihli vakfiyesi bugün hâlâ Saraybosna’da saklanıyor.', 'Vakufnama'),
      s('Franjevački samostani stoljećima su čuvali vrijedne rukopisne zbirke.', 'For centuries Franciscan monasteries preserved valuable manuscript collections. // Franziskanerklöster bewahrten jahrhundertelang wertvolle Handschriftensammlungen. // Fransisken manastırları yüzyıllarca değerli el yazması koleksiyonlarını korudu.', 'rukopisne zbirke'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto se zgrada medrese zove Kuršumlija?', ['zbog olovom pokrivenih kupola', 'zbog imena prvog profesora', 'zbog kurseva koji se tu drže'], 0, { p: 'Zgrada Gazi Husrev-begove medrese u narodu je poznata kao Kuršumlija. Ime je dobila po kupolama pokrivenim olovom, jer se olovo na turskom kaže „kurşun“.' }),
      C('true_false', 'The University of Sarajevo was founded in the 16th century. // Die Universität Sarajevo wurde im 16. Jh. gegründet. // Saraybosna Üniversitesi 16. yüzyılda kuruldu.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('open_question', 'Why might old manuscript collections in BiH be in several languages and scripts? Answer in 2–4 Bosnian sentences. // Warum könnten alte Handschriftensammlungen in BiH mehrsprachig sein? 2–4 Sätze. // Bosna-Hersek’teki eski el yazmaları neden birçok dilde olabilir? 2–4 cümle.', 25, 70, 'Bosna i Hercegovina je stoljećima bila mjesto susreta različitih kultura i religija. U osmanskom periodu jezici obrazovanja bili su arapski, turski i perzijski, a bosanski se ponekad pisao arebicom. Zato rukopisne zbirke odražavaju tu višejezičnost.', ck3('coh', 'bal'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an abstract (150–200 words) for a paper you would like to write. // Schreib ein Abstract (150–200 Wörter). // Bir özet yazın (150–200 kelime).',
    v: [
      n('obim', 'm', null, 'length|scope|extent // der Umfang // hacim|kapsam', { id: 'obim-c1' }),
      v('sažeto', 'adverb', 'concisely|in brief // knapp|zusammengefasst // özlü biçimde'),
    ],
    s: [
      s('Apstrakt treba sažeto predstaviti cilj, metodu, rezultate i zaključak rada.', 'An abstract should concisely present the aim, method, results and conclusion of a paper. // Ein Abstract soll Ziel, Methode, Ergebnisse und Schluss knapp darstellen. // Özet, makalenin amacını, yöntemini, bulgularını ve sonucunu özlü biçimde sunmalıdır.', 'sažeto'),
    ],
    xa: 't0',
    x: [
      O('sentence_ordering', 'Put the abstract in the usual order. // Bring das Abstract in die übliche Reihenfolge. // Özeti olağan sıraya koyun.', 'U radu se ispituje uloga čitanja u učenju jezika. || Istraživanje je provedeno anketom među srednjoškolcima. || Rezultati pokazuju vezu između čitanja i bogatstva rječnika. || Zaključuje se da bi čitanje trebalo imati veće mjesto u nastavi.'),
      W('summarization', 'Write an abstract (150–200 words) for a real or invented study (say clearly if it is invented): topic and aim (U radu se …), method, main results (with hedging), significance and limitations, 3–5 keywords. Use the impersonal academic voice. // Schreib ein Abstract (150–200 Wörter) für eine echte oder erfundene Studie (kennzeichnen!). // Gerçek ya da uydurma (belirterek) bir çalışma için özet yazın (150–200 kelime).', 150, 200,
        'Apstrakt (izmišljeno istraživanje)\n\nU radu se ispituje kako srednjoškolci u Tuzli koriste digitalne rječnike pri učenju engleskog jezika. Pošlo se od pretpostavke da učenici rječnike koriste uglavnom za brzo prevođenje pojedinačnih riječi, a rijetko za provjeru značenja u kontekstu.\n\nIstraživanje je provedeno kombinovanom metodom: anketnim upitnikom među učenicima triju škola te polustrukturiranim intervjuima s nastavnicima. Rezultati ukazuju na to da većina učenika zaista traži samo prvi ponuđeni prijevod, dok se primjeri upotrebe gotovo ne čitaju. Nastavnici navode da im nedostaje vremena da učenike sistematski uče kako se služiti rječnikom.\n\nRad doprinosi razumijevanju digitalne pismenosti u nastavi stranih jezika i predlaže kratke vježbe rada s rječnikom. Ograničenje istraživanja je mali broj škola, pa zaključke treba provjeriti na većem uzorku.\n\nKljučne riječi: digitalni rječnici, učenje vokabulara, srednja škola, digitalna pismenost',
        ck3('reg', 'nom', 'nuance', 'fic', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar', 'vocabulary'] }),
      C('appropriate_response', 'Which sentence is a well-hedged result for an abstract? // Welcher Satz formuliert ein Ergebnis vorsichtig? // Hangi cümle bulguyu ihtiyatlı ifade ediyor?', ['Rezultati ukazuju na to da bi čitanje moglo utjecati na bogatstvo rječnika.', 'Dokazali smo da čitanje uvijek pomaže svima.', 'Čitanje je najvažnija stvar na svijetu.'], 0),
    ],
  },
  9: {
    i: 'Present and defend a thesis in 2–3 minutes. // Stell eine These in 2–3 Minuten vor und verteidige sie. // Bir tezi 2–3 dakikada sunun ve savunun.',
    v: [
      v('polazim od', 'phrase', 'my starting point is // ich gehe davon aus // … noktasından hareket ediyorum'),
      v('teza glasi', 'phrase', 'the thesis is (lit. reads) // die These lautet // tez şudur'),
    ],
    s: [
      s('U svom radu polazim od pretpostavke da je jezik udžbenika previše apstraktan za djecu.', 'In my paper I start from the assumption that textbook language is too abstract for children. // In meiner Arbeit gehe ich davon aus, dass die Sprache der Schulbücher für Kinder zu abstrakt ist. // Çalışmamda ders kitabı dilinin çocuklar için fazla soyut olduğu varsayımından hareket ediyorum.', 'polazim od'),
      s('Moja teza glasi: što je tekst jasniji, to je učenje uspješnije.', 'My thesis is: the clearer the text, the more successful the learning. // Meine These lautet: Je klarer der Text, desto erfolgreicher das Lernen. // Tezim şu: metin ne kadar açıksa öğrenme o kadar başarılı olur.', 'teza glasi'),
    ],
    xa: 'r0 a1',
    x: [
      P('presentation', { q: 'Present a thesis in 2–3 minutes: context, thesis (Moja teza glasi …), two arguments, a possible objection and your answer, conclusion. Use at least two impersonal academic phrases. // Stell eine These in 2–3 Minuten vor. // 2–3 dakikada bir tez sunun.', m: 'Poštovane kolegice i kolege, u svom izlaganju bavit ću se jezikom školskih udžbenika. Polazim od pretpostavke da su mnogi udžbenici pisani za odrasle čitaoce, a ne za djecu. Moja teza glasi: što je tekst jasniji, to je učenje uspješnije. Prvi argument je iskustvo nastavnika, koji često navode da djeca pamte definicije napamet, ali ih ne razumiju. Drugi argument dolazi iz literature: smatra se da duge rečenice s mnogo imenica opterećuju radnu memoriju. Moglo bi se prigovoriti da pojednostavljivanje snižava nivo znanja. Međutim, jasnoća nije isto što i površnost. Zaključno, predlažem da se udžbenici prije objavljivanja testiraju na učenicima. Hvala.' }, { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      P('answer_spoken_question', { q: 'A committee member asks: “Kako biste provjerili svoju tezu?” Answer in 3–4 sentences. // Ein Kommissionsmitglied fragt, wie Sie Ihre These prüfen würden. // Bir jüri üyesi tezinizi nasıl sınayacağınızı soruyor.', m: 'Tezu bih provjerila eksperimentom. Dvije grupe učenika čitale bi isti sadržaj, ali u različitim verzijama teksta. Nakon toga bi riješile isti test razumijevanja. Ako bi grupa s jasnijim tekstom imala bolje rezultate, to bi išlo u prilog mojoj tezi.' }, { a: 'Kako biste provjerili svoju tezu?' }),
      C('scenario_decision', 'You don’t know the answer to a committee question. Best reaction? // Du kennst die Antwort nicht. Beste Reaktion? // Jüri sorusunun cevabını bilmiyorsunuz. En iyi tepki?', ['To je zanimljivo pitanje kojim se u ovom radu nisam bavila, ali bi moglo biti tema daljeg istraživanja.', 'To nije važno.', 'Ne znam, sljedeće pitanje.'], 0),
    ],
  },
  10: {
    i: 'Review: academic vocabulary, nominalisation, the impersonal voice. // Wiederholung: Wissenschaftswortschatz, Nominalisierung, unpersönliche Stimme. // Tekrar: akademik kelimeler, isimleştirme, kişisiz ses.',
    r: '*', xm: 6,
    s: [
      s('Utvrđeno je da provođenje ankete nije utjecalo na rezultate intervjua.', 'It was established that conducting the survey did not affect the interview results. // Es wurde festgestellt, dass die Umfrage die Interviewergebnisse nicht beeinflusste. // Anketin yürütülmesinin görüşme sonuçlarını etkilemediği tespit edildi.', 'Utvrđeno je', { alt: ['Utvrđeno je da provođenje ankete nije uticalo na rezultate intervjua.'] }),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Stručnjak koji anonimno ocjenjuje rad zove se ___.', ['recenzent', 'diskutant', 'mentor'], 0),
      I('sentence_transformation', 'Nominal style: “Razmotrit ćemo uzroke problema.” → Cilj rada je … // Nominalstil: // İsim üslubu:', 'Cilj rada je razmatranje uzroka problema.', { i: I3.nom }),
      C('synonym_selection', 'apstrakt = ?', ['sažetak', 'naslov', 'dodatak'], 0, { i: I3.syn }),
      I('write_word', 'Write the Bosnian word: “footnote” // Schreib das bosnische Wort: „Fußnote“ // Boşnakça yazın: “dipnot”', 'fusnota'),
      C('multiple_choice_translation', 'Translate: “It should be pointed out that …” // Übersetze: „Es ist hervorzuheben, dass …“ // Çevirin: “… belirtmek gerekir”', ['Valja istaći da …', 'Treba ići da …', 'Valja se da …'], 0),
    ],
  },
};
