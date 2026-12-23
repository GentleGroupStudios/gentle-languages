// C1 c18 Pozorište – Theatre: dramatic dialogue, stage directions, register. The play excerpt and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Theatre vocabulary: director, set design, ensemble, line, stage direction, world premiere. // Theaterwortschatz. // Tiyatro kelimeleri.',
    r: 'rezija reziser glumac glumica uloga proba premijera publika scena',
    v: [
      n('reditelj', 'm', 'reditelji', 'director (theatre/film) // der Regisseur // yönetmen', { n: 'f. rediteljica; also režiser. // f. rediteljica. // Kadın: rediteljica.' }),
      n('scenografija', 'f', null, 'set design // das Bühnenbild // sahne tasarımı'),
      n('kostimografija', 'f', null, 'costume design // das Kostümbild // kostüm tasarımı'),
      n('ansambl', 'm', 'ansambli', 'ensemble (company of actors) // das Ensemble // topluluk|kadro'),
      n('replika', 'f', 'replike', 'line (of dialogue in a play) // die Replik|der Satz // replik'),
      n('didaskalija', 'f', 'didaskalije', 'stage direction // die Regieanweisung // sahne yönergesi', { n: 'Also scenska uputa. // Auch scenska uputa. // scenska uputa da denir.' }),
      n('praizvedba', 'f', 'praizvedbe', 'world premiere (first ever performance) // die Uraufführung // ilk gösterim'),
      n('dramaturg', 'm', 'dramaturzi', 'dramaturge // der Dramaturg // dramaturg'),
      n('pozornica', 'f', 'pozornice', 'stage // die Bühne // sahne', { n: 'Synonyms: scena, bina (colloq.). // Synonyme: scena, bina. // Eş anlamlılar: scena, bina.' }),
      n('repriza', 'f', 'reprize', 'repeat performance // die Wiederaufführung|Reprise // tekrar gösterim'),
    ],
    s: [
      s('Nakon praizvedbe ansambl je dobio dug aplauz.', 'After the world premiere the ensemble received a long round of applause. // Nach der Uraufführung bekam das Ensemble langen Applaus. // İlk gösterimden sonra topluluk uzun süre alkışlandı.', 'praizvedbe'),
      s('Scenografija je minimalistička: jedna stolica, jedan prozor i mnogo tame.', 'The set design is minimalist: one chair, one window and a lot of darkness. // Das Bühnenbild ist minimalistisch … // Sahne tasarımı minimalist: bir sandalye, bir pencere ve bolca karanlık.', 'Scenografija'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['praizvedba', 'prvo izvođenje nekog djela uopće'], ['repriza', 'ponovno izvođenje predstave'], ['didaskalija', 'uputa o radnji, prostoru ili načinu govora'], ['dramaturg', 'stručnjak koji radi na tekstu i koncepciji predstave']], { i: I3.def }),
      K('word_categorization', [['people // Personen // kişiler', ['reditelj', 'dramaturg', 'ansambl']], ['visual side // visuelle Seite // görsel yön', ['scenografija', 'kostimografija', 'svjetlo']], ['text // Text // metin', ['replika', 'didaskalija', 'monolog']]]),
      C('vocabulary_in_context', 'Predstava je bila toliko uspješna da je zakazana i ___.', ['repriza', 'praizvedba', 'didaskalija'], 0),
      C('synonym_selection', 'pozornica ≈ ?', ['scena', 'publika', 'zavjesa'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an excerpt from an original, invented one-act play. // Lies einen Auszug aus einem erfundenen Einakter. // Uydurma bir tek perdelik oyundan bir bölüm okuyun.',
    v: [
      n('jednočinka', 'f', 'jednočinke', 'one-act play // der Einakter // tek perdelik oyun'),
      n('podtekst', 'm', null, 'subtext // der Subtext // alt metin'),
    ],
    rd: rd2('Ključ (odlomak iz jednočinke)', 'story',
      'Ovo je izmišljen dramski tekst, napisan kao primjer.\n\n(Kuhinja u starom stanu. Večer. Na stolu dvije šoljice. MAJKA briše već suh tanjir. Ulazi SIN s putnom torbom.)\n\nSIN: Stigao sam.\nMAJKA: (ne okrećući se) Vidim.\nSIN: Voz je kasnio. Dva sata.\nMAJKA: Uvijek kasni. (Pauza.) Jesi li jeo?\nSIN: Jesam. U vozu.\nMAJKA: U vozu se ne jede. (Stavlja tanjir na stol.) Sjedi.\n(SIN sjeda. Dugo šute. MAJKA vadi iz kecelje ključ i stavlja ga pred njega.)\nSIN: Šta je to?\nMAJKA: Ključ. Od ovog stana.\nSIN: Imam ja svoj.\nMAJKA: Imao si. Promijenila sam bravu. (Pauza.) Prije pet godina.\nSIN: (tiho) Pet godina…\nMAJKA: Toliko te nije bilo.\n(SIN uzima ključ, okreće ga u ruci. MAJKA se prvi put okreće prema njemu.)\nMAJKA: Kafa ti se ohladila.\nSIN: Nije važno.\nMAJKA: Jeste. (Uzima njegovu šoljicu i odlazi do šporeta.) Sve je važno.\n\n(Svjetlo polako slabi.)',
      [['kecelja', 'apron // die Schürze // önlük'], ['brava', 'lock // das Schloss // kilit'], ['šporet', 'stove // der Herd // ocak'], ['ne okrećući se', 'without turning round // ohne sich umzudrehen // dönmeden'], ['slabiti', 'to fade|weaken // schwächer werden // zayıflamak']],
      [
        qi('O čemu prvenstveno govori ovaj odlomak?', ['o udaljenosti i pokušaju pomirenja majke i sina', 'o kašnjenju vozova', 'o kupovini novog stana'], 0),
        qs('Koliko dugo sina nije bilo?', ['pet godina', 'dva sata', 'pet mjeseci'], 0),
        qm('Šta simbolizira novi ključ?', ['ponovno primanje sina u dom', 'majčinu ljutnju bez kraja', 'prodaju stana'], 0),
        qt('Majka na početku odmah gleda sina.', 1),
        qv('Replika „U vozu se ne jede“ ima podtekst …', ['brige i prikrivenog prijekora', 'pravila željeznice', 'gladi'], 0),
      ]),
    x: [
      C('long_reading', 'What does the stage direction “briše već suh tanjir” suggest? // Was suggeriert die Regieanweisung? // Yönerge neyi ima ediyor?', ['nervousness, keeping busy to avoid emotion // Nervosität, Ablenkung // gerginlik, duygudan kaçmak için meşgul olmak', 'that the plate is dirty // dass der Teller schmutzig ist // tabağın kirli olduğunu', 'that she is a cook // dass sie Köchin ist // aşçı olduğunu'], 0),
      C('mc_comprehension', 'When does the mother first turn towards her son? // Wann dreht sich die Mutter um? // Anne oğluna ne zaman dönüyor?', ['after he takes the key // nachdem er den Schlüssel nimmt // anahtarı aldıktan sonra', 'when he enters // beim Eintreten // girdiğinde', 'never // nie // hiç'], 0),
      W('open_question', 'Write the next six lines of the scene (lines and stage directions). Keep the subtext. // Schreib sechs weitere Zeilen. // Sahnenin sonraki altı satırını yazın.', 40, 90, 'SIN: Mama… ja sam htio zvati.\nMAJKA: (leđima okrenuta) Znam.\nSIN: Nisam znao šta da kažem.\nMAJKA: (stavlja šoljicu pred njega) Sad znaš. Pij.\n(SIN pije. MAJKA sjeda naspram njega.)\nMAJKA: Hladna je, je li?\nSIN: (prvi put se osmjehne) Jeste.', ck3('Present-tense stage directions; elliptical lines; subtext. // Präsens, elliptisch, Subtext. // Şimdiki zaman, eksiltili, alt metin.', 'len'), { rubric: ['task', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  3: {
    i: 'Dramatic dialogue: ellipsis, interruption, subtext, particles. // Dramatischer Dialog. // Dramatik diyalog.',
    r: 'upasti-u-rijec',
    v: [
      n('pauza', 'f', 'pauze', 'pause // die Pause // duraklama', { id: 'pauza-scena' }),
    ],
    s: [
      s('– A ti? – Ja ništa. – Kako ništa? – Eto, ništa.', '– And you? – Nothing. – What do you mean, nothing? – Well, nothing. // – Und du? – Nichts. – Wie nichts? – Na ja, nichts. // – Ya sen? – Hiçbir şey. – Nasıl hiçbir şey? – İşte, hiçbir şey.', 'Eto', { no: true }),
      s('Nemoj mi upadati u riječ dok govorim!', 'Don’t interrupt me while I’m talking! // Fall mir nicht ins Wort! // Konuşurken sözümü kesme!', 'upadati u riječ'),
    ],
    g: gn('bs-g-dramatic-dialogue', 'Dramatic lines imitate speech: ellipsis (– Jesi li jeo? – Jesam.), echo questions (– Kako ništa?), interruptions marked with a dash or three dots (– Ja sam htio… – Znam.), particles that carry attitude (eto = resignation/presentation, ma = dismissal, pa = hesitation, de = urging), and vocatives (Mama…, Sine!). Subtext arises when the literal line and the intention differ: “Kafa ti se ohladila” = “I still care”. In analysis, name the device and the effect: Kratke replike stvaraju napetost; ponavljanje „ništa“ otkriva izbjegavanje. // Dramensprache: Ellipse, Echofragen, Unterbrechungen, Partikeln (eto, ma, pa, de), Vokative; Subtext = Differenz zwischen Wortlaut und Absicht. // Dram dili: eksiltme, yankı soruları, kesintiler, tutum ilgeçleri (eto, ma, pa, de), seslenme; alt metin = söz ile niyet arasındaki fark.',
      [['– Ma pusti to. – Pa… nije baš tako jednostavno.', '– Oh, leave it. – Well… it’s not quite that simple. // – Ach, lass das. – Na ja… so einfach ist es nicht. // – Boş ver. – Şey… o kadar basit değil.']]),
    xa: 'o1 t0',
    x: [
      M('word_matching', [['eto', 'pomirenost ili predstavljanje činjenice'], ['ma', 'odbacivanje, omalovažavanje'], ['pa', 'oklijevanje'], ['de', 'požurivanje']], { i: 'Match particle and function. // Partikel ↔ Funktion. // İlgeç ↔ işlev.' }),
      C('correct_sentence_selection', 'Which line has a subtext of hurt? // Welche Replik hat verletzten Subtext? // Hangi replikte kırgınlık alt metni var?', ['– Lijepo što si se sjetio da imaš majku.', '– Dobar dan, kako ste?', '– Voz kasni dva sata.'], 0),
      I('sentence_transformation', 'Make it elliptical: “– Da li si završio zadaću? – Da, završio sam zadaću.” // Elliptisch: // Eksiltili:', '– Jesi li završio zadaću? – Jesam.|– Jesi završio zadaću? – Jesam.|– Da li si završio zadaću? – Jesam.'),
      O('sentence_ordering', 'Order the lines into a coherent exchange. // Ordne die Repliken. // Replikleri sıralayın.', '– Gdje si bio? || – Vani. || – Vani gdje? || – Ma, svugdje. || – Svugdje nije odgovor.'),
    ],
  },
  4: {
    i: 'Listen to an interview with an invented theatre director. // Hör ein Interview mit einer erfundenen Regisseurin. // Uydurma bir yönetmenle röportaj dinleyin.',
    v: [
      n('čitaća proba', 'f', 'čitaće probe', 'read-through (first rehearsal) // die Leseprobe // okuma provası'),
      v('postaviti predstavu', 'phrase', 'to stage a play // ein Stück inszenieren // oyunu sahnelemek'),
    ],
    s: [
      s('Na čitaćoj probi glumci prvi put zajedno čitaju tekst.', 'At the read-through the actors read the text together for the first time. // Bei der Leseprobe lesen die Schauspieler den Text erstmals gemeinsam. // Okuma provasında oyuncular metni ilk kez birlikte okur.', 'čitaćoj probi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why did the director cut most stage directions? // Warum strich sie die Regieanweisungen? // Yönetmen yönergeleri neden çıkardı?', ['to give the actors freedom to find the pauses themselves // um den Schauspielern Freiheit zu geben // oyunculara duraklamaları kendilerinin bulma özgürlüğü vermek için', 'to save time // um Zeit zu sparen // zaman kazanmak için', 'because the author asked // weil der Autor es wollte // yazar istediği için'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju. – Postavili ste „Ključ“, tekst od samo dvadeset stranica. Zašto baš njega? – Zato što u njemu najvažnije stvari nisu izgovorene. To je za glumce ogroman izazov. Na čitaćoj probi sam odlučila da izbacimo većinu didaskalija. Htjela sam da glumci sami pronađu pauze, da sami osjete kad treba šutjeti. – A scenografija? – Minimalna. Stol, dvije stolice, jedan šporet. Sve ostalo mora nastati u glavi publike. Ponekad mi kažu da je predstava „spora“. Ja kažem: nije spora, nego tiha. A tišina u pozorištu je najglasnija.' }),
      C('speaker_intention', 'What does she imply with “nije spora, nego tiha”? // Was meint sie? // Ne ima ediyor?', ['the slowness is a deliberate artistic choice // die Langsamkeit ist gewollt // yavaşlık bilinçli bir sanatsal tercih', 'the play is boring // das Stück ist langweilig // oyun sıkıcı', 'the sound was broken // der Ton war kaputt // ses bozuktu'], 0, { a: 'Ponekad mi kažu da je predstava spora. Ja kažem: nije spora, nego tiha.' }),
      M('listen_match', [['tekst', 'dvadeset stranica'], ['didaskalije', 'većinom izbačene'], ['scenografija', 'stol, dvije stolice, šporet'], ['tišina', 'najglasnija u pozorištu']], { i: LISTEN, a: 'Tekst ima dvadeset stranica. Većina didaskalija je izbačena. Scenografija: stol, dvije stolice i šporet. Tišina je u pozorištu najglasnija.' }),
      I('listen_type', I3.listen, 'Najvažnije stvari nisu izgovorene.', { a: 'Najvažnije stvari nisu izgovorene.' }),
    ],
  },
  5: {
    i: 'Stage directions: present tense, short phrases, entrances and exits (ulazi, izlazi, zavjesa pada). // Regieanweisungen. // Sahne yönergeleri.',
    v: [
      v('zavjesa pada', 'phrase', 'the curtain falls // der Vorhang fällt // perde iniyor'),
      v('za sebe', 'phrase', 'aside (to oneself) // beiseite // kendi kendine', { id: 'za-sebe-scena' }),
      n('mrak', 'm', null, 'blackout|darkness (stage) // Dunkel|Blackout // karartma', { id: 'mrak-scena' }),
    ],
    s: [
      s('(Izlazi. Dugo se čuju njeni koraci na stepenicama. Zavjesa pada.)', '(Exits. Her steps on the stairs are heard for a long time. The curtain falls.) // (Ab. Lange hört man ihre Schritte. Der Vorhang fällt.) // (Çıkar. Merdivenlerde adımları uzun süre duyulur. Perde iner.)', 'Zavjesa pada'),
      s('SIN: (za sebe) Pet godina… a kao da je bilo jučer.', 'SON: (aside) Five years… and as if it were yesterday. // SOHN: (beiseite) Fünf Jahre … // OĞUL: (kendi kendine) Beş yıl… sanki dün gibi.', 'za sebe', { no: true }),
    ],
    g: gn('bs-g-dramatic-dialogue', 'Stage directions (didaskalije) are written in the present tense, in short, often subjectless sentences, usually in brackets or italics: (Ulazi MAJKA.), (Sjeda. Pauza.), (tiho, za sebe), (Mrak.), (Zavjesa pada.). Character names are often in capitals. Directions describe space and time (Kuhinja. Večer.), action (vadi ključ), manner of speaking (tiho, kroz smijeh, ironično), and light/sound (Svjetlo slabi. Čuje se voz.). Keep them minimal: actors and directors interpret the rest. // Regieanweisungen: Präsens, kurz, oft ohne Subjekt, in Klammern; Figurennamen in Großbuchstaben; Raum/Zeit, Handlung, Sprechweise, Licht/Ton; minimal halten. // Sahne yönergeleri: şimdiki zaman, kısa, çoğu zaman öznesiz, parantez içinde; karakter adları büyük harfle; mekân/zaman, eylem, konuşma biçimi, ışık/ses; az tutun.',
      [['(Soba. Jutro. Na krevetu nepomično leži OTAC. Čuje se radio.)', '(A room. Morning. FATHER lies motionless on the bed. A radio is heard.) // (Ein Zimmer. Morgen. VATER liegt reglos im Bett. Man hört Radio.) // (Bir oda. Sabah. BABA yatakta kımıldamadan yatıyor. Radyo sesi duyulur.)']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Rewrite as a stage direction: “Otac je ušao, sjeo i upalio radio.” // Als Regieanweisung: // Yönerge olarak:', '(Ulazi OTAC, sjeda i pali radio.)|(Ulazi otac, sjeda i pali radio.)|Ulazi OTAC, sjeda i pali radio.'),
      K('word_categorization', [['space/time // Raum/Zeit // mekân/zaman', ['Kuhinja.', 'Večer.', 'Pred kućom.']], ['manner of speaking // Sprechweise // konuşma biçimi', ['tiho', 'kroz smijeh', 'za sebe']], ['light/sound // Licht/Ton // ışık/ses', ['Mrak.', 'Svjetlo slabi.', 'Čuje se voz.']]]),
      C('correct_sentence_selection', 'Which is a correct stage direction? // Welche ist korrekt? // Hangisi doğru?', ['(Ustaje i prilazi prozoru.)', '(Ustala je i prišla prozoru.)', '(Ustat će i prići prozoru.)'], 0),
      Z('fill_blank', '(Svi izlaze. Svjetlo polako ___. Zavjesa pada.)', ['slabi :: slabi,slabilo,slabit će'], '(All exit. The light slowly fades. The curtain falls.) // (Licht wird schwächer.) // (Işık yavaşça azalır.)'),
    ],
  },
  6: {
    i: 'After the premiere: congratulations, opinions and diplomacy in the foyer (invented). // Nach der Premiere. // Galadan sonra.',
    v: [
      v('slomi nogu', 'phrase', 'break a leg (good luck before a show) // Hals- und Beinbruch // bol şans (sahne öncesi)', { reg: 'colloquial' }),
      v('svaka čast', 'phrase', 'hats off|well done // Respekt|alle Achtung // helal olsun', { id: 'svaka-cast-c1' }),
    ],
    d: dl('Poslije premijere // Nach der Premiere // Galadan sonra', 'Actress Lana meets her friend Edin and a critic in the foyer. // Schauspielerin Lana trifft Edin und eine Kritikerin. // Oyuncu Lana fuayede Edin ve bir eleştirmenle karşılaşıyor.', [
      ['Edin', 'Lana! Svaka čast! Ona scena s ključem – cijela sala nije disala.', 'Lana! Hats off! That scene with the key – the whole hall held its breath. // Lana! Alle Achtung! Die Szene mit dem Schlüssel … // Lana! Helal olsun! O anahtar sahnesi – bütün salon nefesini tuttu.'],
      ['Lana', 'Hvala ti! Užasno sam se bojala te pauze. Na probama je uvijek trajala kraće.', 'Thank you! I was terribly afraid of that pause. In rehearsals it was always shorter. // Danke! Ich hatte Angst vor der Pause. // Teşekkürler! O duraklamadan çok korkuyordum. Provalarda hep daha kısaydı.'],
      ['Kritičarka', 'Čestitam. Gluma je izvanredna. Iskreno, kraj mi je bio pomalo nagao, ali to je više pitanje teksta nego vaše igre.', 'Congratulations. The acting is outstanding. Honestly, I found the ending a little abrupt, but that’s more a question of the text than of your performance. // Glückwunsch. Das Ende war etwas abrupt – eher eine Frage des Textes. // Tebrikler. Oyunculuk olağanüstü. Açıkçası son biraz ani geldi ama bu sizin oyununuzdan çok metinle ilgili.'],
      ['Lana', 'Zanimljivo, reditelj je baš htio da kraj bude kao rez. Ali prenijet ću mu.', 'Interesting, the director actually wanted the ending to be like a cut. But I’ll pass it on. // Der Regisseur wollte gerade ein abruptes Ende … // İlginç, yönetmen sonun tam bir kesik gibi olmasını istedi. Ama ileteceğim.'],
      ['Edin', 'Ja bih je gledao opet. Kad je repriza?', 'I’d watch it again. When is the repeat performance? // Ich würde es nochmal sehen. Wann ist die nächste Vorstellung? // Tekrar izlerdim. Tekrar gösterim ne zaman?'],
      ['Lana', 'U petak. Dođi, ali nemoj mi reći da si u sali – onda ću te tražiti pogledom.', 'On Friday. Come, but don’t tell me you’re in the audience – then I’ll be looking for you. // Am Freitag. Komm, aber sag nicht, dass du da bist. // Cuma günü. Gel ama salonda olduğunu söyleme – yoksa gözlerimle seni ararım.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the critic’s reservation? // Was ist der Einwand der Kritikerin? // Eleştirmenin çekincesi ne?', ['the ending is abrupt, a question of the text // das abrupte Ende, eine Textfrage // son ani, metin meselesi', 'the acting is weak // schwaches Spiel // oyunculuk zayıf', 'the set is too big // Bühnenbild zu groß // dekor çok büyük'], 0),
      C('speaker_intention', 'How does the critic soften her criticism? // Wie mildert die Kritikerin ab? // Eleştirmen eleştirisini nasıl yumuşatıyor?', ['praise first, “pomalo”, and shifting it to the text // erst Lob, „pomalo“, Verschiebung auf den Text // önce övgü, “pomalo” ve metne yönlendirme', 'she shouts // sie schreit // bağırıyor', 'she leaves // sie geht // gidiyor'], 0),
      C('dialogue_completion', 'Edin: “Lana! ___! Ona scena s ključem …”', ['Svaka čast', 'Slomi nogu', 'Zavjesa pada'], 0),
      R('roleplay', 'You meet the director after a premiere you found only partly convincing. Congratulate, praise one concrete thing and voice one tactful reservation. // Gratuliere und äußere taktvoll einen Einwand. // Tebrik edin ve kibarca bir çekince belirtin.', [
        ['Reditelj', 'Pa, kako vam se činilo? Iskreno!', 'Well, how did you find it? Honestly! // Na, wie fanden Sie es? Ehrlich! // Nasıl buldunuz? Açık konuşun!'],
        ['Ti', '…', true],
        ['Reditelj', 'Hm, zanimljivo. A šta biste vi promijenili?', 'Hm, interesting. And what would you change? // Was würden Sie ändern? // Peki siz neyi değiştirirdiniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: the MESS theatre festival in Sarajevo. // Kultur: das Theaterfestival MESS. // Kültür: MESS tiyatro festivali.',
    r: 'uprkos-svemu',
    v: [
      n('pozorišni festival', 'm', 'pozorišni festivali', 'theatre festival // das Theaterfestival // tiyatro festivali'),
    ],
    c: 'MESS is an international theatre festival in Sarajevo. Its name originally stood for “Mala eksperimentalna scena Sarajevo” (Small Experimental Stage Sarajevo), and it was founded in 1960 as a festival of small and experimental stages in the former Yugoslavia. Over the decades it became international, hosting theatre, dance and performance from many countries. The festival continued to take place during the siege of Sarajevo (1992–1995), when performances were staged in extremely difficult conditions – a fact often mentioned as an example of cultural resistance. Today MESS is one of the best-known cultural events in the region, alongside the Sarajevo Film Festival. Bosnia and Herzegovina has national theatres in several cities (e.g. Sarajevo, Mostar, Banja Luka, Tuzla, Zenica) and a lively independent scene. (Founding year and details to be checked by a reviewer.) // MESS ist ein internationales Theaterfestival in Sarajevo. Der Name stand ursprünglich für „Mala eksperimentalna scena Sarajevo“; gegründet 1960 als Festival kleiner und experimenteller Bühnen im ehemaligen Jugoslawien, später international. Auch während der Belagerung (1992–1995) fand es unter extrem schwierigen Bedingungen statt – oft als Beispiel kulturellen Widerstands genannt. Heute gehört MESS neben dem Sarajevo Film Festival zu den bekanntesten Kulturereignissen der Region. BiH hat Nationaltheater in mehreren Städten und eine lebendige freie Szene. (Zu prüfen.) // MESS, Saraybosna’da uluslararası bir tiyatro festivalidir. Adı başlangıçta “Mala eksperimentalna scena Sarajevo” (Küçük Deneysel Sahne Saraybosna) anlamına geliyordu; 1960’ta eski Yugoslavya’nın küçük ve deneysel sahneleri için kuruldu, sonra uluslararası oldu. Saraybosna kuşatması sırasında (1992–1995) da son derece zor koşullarda düzenlendi – kültürel direnişin örneği olarak sıkça anılır. Bugün Saraybosna Film Festivali ile birlikte bölgenin en bilinen kültür etkinliklerindendir. BiH’de birçok şehirde ulusal tiyatro ve canlı bir bağımsız sahne vardır. (Kontrol edilmelidir.)',
    s: [
      s('Uprkos svemu, festival se održavao i u najtežim godinama.', 'In spite of everything, the festival took place even in the hardest years. // Trotz allem fand das Festival auch in den schwersten Jahren statt. // Her şeye rağmen festival en zor yıllarda bile yapıldı.', 'Uprkos svemu'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'What did MESS originally stand for? // Wofür stand MESS? // MESS başlangıçta ne anlama geliyordu?', ['Mala eksperimentalna scena Sarajevo // Kleine experimentelle Bühne // Küçük Deneysel Sahne Saraybosna', 'Muzički evropski scenski susreti // … // …', 'Međunarodni eksperimentalni studio // … // …'], 0),
      C('true_false', 'According to the note, MESS stopped during the siege. // MESS pausierte während der Belagerung. // MESS kuşatma sırasında durdu.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('informal_email', 'Write an informal email (90–120 words) inviting a friend to a festival performance: what, when, why it’s worth seeing, a practical detail. // Lade einen Freund zu einer Vorstellung ein. // Bir arkadaşı gösteriye davet edin.', 90, 120, 'Ćao Mirza,\n\nimam dvije karte za predstavu na festivalu u subotu u osam. Riječ je o gostovanju jednog pozorišta iz Ljubljane – predstava je skoro bez riječi, samo pokret i muzika, pa nema veze što ne znaš slovenski. Kritike su odlične, a meni je reditelj već poznat po jednoj predstavi koju sam gledala prošle godine i od koje nisam mogla spavati. Hajde da se nađemo u pola osam ispred ulaza, da ne žurimo. Javi do četvrtka, da kartu ne dam nekom drugom!\n\nPozdrav,\nNejra', ck3('reg', 'len'), { rubric: ['task', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a theatre review (250–300 words) of the invented play “Ključ” or of a play you have seen. // Schreib eine Theaterkritik. // Bir tiyatro eleştirisi yazın.',
    v: [
      v('nositi predstavu', 'phrase', 'to carry the show // die Aufführung tragen // oyunu taşımak'),
      n('mizanscen', 'm', null, 'mise-en-scène|blocking // die Inszenierung|das Arrangement // sahneleme düzeni'),
    ],
    s: [
      s('Predstavu nose dvoje glumaca, a mizanscen je sveden na nekoliko pokreta.', 'The show is carried by two actors, and the blocking is reduced to a few movements. // Zwei Schauspieler tragen die Aufführung … // Oyunu iki oyuncu taşıyor, sahneleme birkaç harekete indirgenmiş.', 'mizanscen'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a theatre review (250–300 words): basic information (play, theatre, director, actors – may be invented, say so), short plot without spoilers, analysis of acting, direction, set and light, one quoted line, graded evaluation with a reservation, recommendation. // Theaterkritik (250–300 Wörter). // Tiyatro eleştirisi (250–300 kelime).', 250, 300,
        'Tišina između dvije šoljice\n\n(Kritika izmišljene predstave.)\n\nJednočinka „Ključ“ u režiji Amre Kadić, koja je ove sedmice premijerno izvedena na maloj sceni gradskog pozorišta, traje jedva pedeset minuta. Ipak, publika izlazi kao da je prisustvovala dugoj porodičnoj sagi.\n\nPriča je jednostavna: sin se nakon pet godina vraća kući, a majka ga dočekuje s novim ključem od stana. Sve ostalo – krivica, ljutnja, ljubav – ostaje u podtekstu.\n\nPredstavu nose dvoje glumaca. Lana Ibrišimović kao majka gradi lik gotovo bez riječi: dok briše već suh tanjir, njeni pokreti govore više od bilo kojeg monologa. Kada konačno kaže „Sve je važno“, replika odzvanja kao presuda i kao zagrljaj istovremeno. Mladi Tarik Hasić kao sin igra suzdržano, ponekad i previše, pa se u nekim trenucima čini da ne reaguje na partnericu.\n\nRediteljica je izbacila većinu didaskalija i oslonila se na pauze. Mizanscen je sveden na nekoliko pokreta, a scenografija – stol, dvije stolice i šporet – ne odvlači pažnju. Svjetlo, koje na kraju polako slabi, tiho zatvara krug.\n\nNajveća zamjerka odnosi se na kraj: nagli rez ostavlja utisak nedorečenosti koja nije sasvim opravdana. Publika bi zaslužila još jedan trenutak s likovima.\n\nIpak, „Ključ“ je rijetka predstava koja vjeruje gledaocu. Preporučujem je svima koji u pozorištu traže tišinu, a ne buku.',
        ck3('Analysis of acting, direction, set; one quoted line; graded judgment. // Analyse; ein Zitat; abgestuftes Urteil. // Çözümleme; bir alıntı; derecelendirilmiş yargı.', 'fic', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  9: {
    i: 'Perform a scene: read the excerpt from lesson 2 with pauses and intonation, then improvise its continuation. // Eine Szene spielen. // Bir sahne canlandırın.',
    v: [
      v('ući u lik', 'phrase', 'to get into character // in die Rolle schlüpfen // role girmek'),
      n('intonacija', 'f', null, 'intonation // die Intonation // tonlama', { id: 'intonacija-c1' }),
    ],
    s: [
      s('Prije izlaska na scenu, glumica nekoliko minuta šuti da bi ušla u lik.', 'Before going on stage, the actress stays silent for a few minutes to get into character. // Vor dem Auftritt schweigt die Schauspielerin, um in die Rolle zu schlüpfen. // Sahneye çıkmadan önce oyuncu role girmek için birkaç dakika susar.', 'ušla u lik'),
    ],
    xa: 'r0',
    x: [
      P('read_aloud', { t: 'MAJKA: Ključ. Od ovog stana. SIN: Imam ja svoj. MAJKA: Imao si. Promijenila sam bravu. Prije pet godina. SIN: Pet godina… MAJKA: Toliko te nije bilo.', q: 'Read the exchange aloud as a scene: respect the pauses, lower the voice on “Pet godina…”. // Lies die Szene laut. // Sahneyi yüksek sesle okuyun.' }, { h: 'Pause before “Prije pet godina”; falling intonation on “Toliko te nije bilo”. // Pause vor „Prije pet godina“. // “Prije pet godina”dan önce duraklayın.' }),
      R('roleplay', 'Improvise the continuation of the scene as the son. Use short lines and at least one pause marked by silence. // Improvisiere die Fortsetzung als Sohn. // Oğul olarak sahnenin devamını doğaçlayın.', [
        ['Majka', 'Hoćeš li ostati ovaj put?', 'Will you stay this time? // Bleibst du diesmal? // Bu sefer kalacak mısın?'],
        ['Ti', '…', true],
        ['Majka', '(pauza) Tvoja soba je ista. Ništa nisam dirala.', '(pause) Your room is the same. I haven’t touched anything. // (Pause) Dein Zimmer ist gleich geblieben. // (duraklama) Odan aynı. Hiçbir şeye dokunmadım.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: theatre vocabulary, dramatic dialogue, stage directions. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('(Ulazi OTAC. Zastaje na vratima. Pauza.)', '(FATHER enters. He stops at the door. Pause.) // (VATER tritt ein. Bleibt in der Tür stehen. Pause.) // (BABA girer. Kapıda durur. Duraklama.)', 'Ulazi', { no: true }),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Prvo izvođenje novog dramskog teksta uopće zove se ___.', ['praizvedba', 'repriza', 'proba'], 0),
      I('grammar_correction', 'Correct the stage direction: “(Majka je ustala i otišla do prozora.)” // Korrigiere. // Düzeltin.', '(Majka ustaje i odlazi do prozora.)|(MAJKA ustaje i odlazi do prozora.)|Majka ustaje i odlazi do prozora.'),
      C('correct_sentence_selection', 'Which particle expresses dismissal? // Welche Partikel drückt Abwertung aus? // Hangi ilgeç önemsememeyi ifade eder?', ['Ma pusti to.', 'Eto, stigao sam.', 'De, požuri.'], 0),
      Z('fill_blank', 'Na kraju predstave zavjesa ___.', ['pada :: pada,pala,padne'], 'At the end of the play the curtain falls. // Am Ende fällt der Vorhang. // Oyunun sonunda perde iner.'),
      C('reverse_translation', '“to get into character”', ['ući u lik', 'nositi predstavu', 'upasti u riječ'], 0),
    ],
  },
};
