const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Job ads: typical vocabulary. // İş ilanları: tipik sözcükler. // Oglasi za posao: tipičan vokabular.',
    v: [
      n('Stellenanzeige', 'f', 'die Stellenanzeigen', 'job advertisement // iş ilanı // oglas za posao'),
      n('Stelle', 'f', 'die Stellen', 'position|job // pozisyon|iş // radno mjesto'),
      n('Bewerbung', 'f', 'die Bewerbungen', 'application // başvuru // prijava (za posao)'),
      vb('sich bewerben', 'bewirbt sich|bewarb sich|hat sich beworben', 'to apply // başvurmak // prijaviti se (za posao)', { f: { '2sg': 'bewirbst dich' }, n: 'sich bewerben um eine Stelle / bei einer Firma / als Ingenieur. // sich bewerben um + A / bei + D / als … // sich bewerben um + A / bei + D / als …' }),
      n('Arbeitgeber', 'm', 'die Arbeitgeber', 'employer // işveren // poslodavac'),
      n('Arbeitnehmer', 'm', 'die Arbeitnehmer', 'employee // çalışan|işçi // zaposlenik|radnik'),
      w('Vollzeit', 'noun', 'full-time // tam zamanlı // puno radno vrijeme', { id: 'vollzeit' }),
      w('Teilzeit', 'noun', 'part-time // yarı zamanlı // pola radnog vremena|skraćeno radno vrijeme', { id: 'teilzeit' }),
      w('unbefristet', 'adjective', 'permanent|open-ended // süresiz // na neodređeno'),
      n('Berufserfahrung', 'f', '(kein Plural)', 'work experience // iş deneyimi // radno iskustvo'),
      n('Kenntnisse', 'f', '(nur Plural)', 'knowledge|skills // bilgi|beceriler // znanja', { id: 'kenntnisse', n: 'z. B. gute Deutschkenntnisse, EDV-Kenntnisse. // örn. gute Deutschkenntnisse. // npr. gute Deutschkenntnisse.' }),
      w('teamfähig', 'adjective', 'able to work in a team // takım çalışmasına yatkın // sposoban za timski rad'),
      w('belastbar', 'adjective', 'resilient|able to work under pressure // strese dayanıklı // otporan na stres'),
    ],
    r: 'erfahrung gehalt zeugnis kollege',
    s: [
      s('Wir suchen ab sofort eine Pflegefachkraft in Vollzeit.', 'We are looking for a qualified nurse, full-time, starting immediately. // Hemen başlamak üzere tam zamanlı bir hemşire arıyoruz. // Odmah tražimo medicinsku sestru/tehničara s punim radnim vremenom.', 'Vollzeit'),
      s('Sie bringen mindestens zwei Jahre Berufserfahrung mit.', 'You have at least two years\' work experience. // En az iki yıllık iş deneyimine sahipsiniz. // Imate najmanje dvije godine radnog iskustva.', 'Berufserfahrung'),
      s('Gute Deutschkenntnisse (B2) sind erforderlich.', 'Good German (B2) is required. // İyi derecede Almanca (B2) gereklidir. // Potrebno je dobro znanje njemačkog (B2).', 'Deutschkenntnisse'),
      s('Ich bewerbe mich um die Stelle als Ingenieur.', 'I\'m applying for the position as an engineer. // Mühendis pozisyonuna başvuruyorum. // Prijavljujem se za radno mjesto inženjera.', 'bewerbe mich'),
    ],
    x: [
      K('word_categorization', [['Das bieten wir', ['ein unbefristeter Vertrag', 'flexible Arbeitszeiten', 'ein nettes Team']], ['Das erwarten wir', ['Berufserfahrung', 'gute Deutschkenntnisse', 'Teamfähigkeit']]]),
      M('word_matching', [['Arbeitgeber', 'employer // işveren // poslodavac'], ['Arbeitnehmer', 'employee // çalışan // zaposlenik'], ['Teilzeit', 'part-time // yarı zamanlı // skraćeno radno vrijeme'], ['belastbar', 'resilient // strese dayanıklı // otporan na stres']]),
      Z('fill_blank', 'Ich bewerbe mich ___ die Stelle ___ Ihrer Firma.', [['um', ['um', 'für', 'auf']], ['bei', ['bei', 'an', 'zu']]]),
      I('vocabulary_recall', 'German for "job advertisement" (with article): // "İş ilanı" Almancada (artikelle): // "Oglas za posao" na njemačkom (s članom):', ['die Stellenanzeige']),
    ],
  },
  2: {
    i: 'A job ad in detail: requirements and offers. // Ayrıntılı bir iş ilanı: şartlar ve sunulanlar. // Oglas za posao u detalje: zahtjevi i ponude.',
    v: [n('Aufgabe', 'f', 'die Aufgaben', 'task|duty // görev // zadatak'), n('Voraussetzung', 'f', 'die Voraussetzungen', 'requirement|prerequisite // şart|önkoşul // preduslov|uslov')],
    r: 'stellenanzeige vollzeit unbefristet berufserfahrung kenntnisse teamfaehig',
    rd: rd('Wir suchen Sie! – Elektroniker/in (m/w/d)', 'professional', `
Die Firma Rheintech GmbH in Köln ist ein mittelständisches Unternehmen mit 180 Mitarbeitenden. Wir planen und installieren Solaranlagen für Privathaushalte und Unternehmen. Zur Verstärkung unseres Teams suchen wir ab 1. März eine/n

Elektroniker/in für Energie- und Gebäudetechnik (m/w/d) in Vollzeit, unbefristet

Ihre Aufgaben:
– Montage und Anschluss von Photovoltaikanlagen
– Wartung und Reparatur bei unseren Kunden
– Beratung der Kunden vor Ort

Ihr Profil:
– abgeschlossene Ausbildung als Elektroniker/in oder vergleichbare Qualifikation (auch aus dem Ausland, Anerkennung wird unterstützt)
– Führerschein Klasse B
– gute Deutschkenntnisse (mindestens B1)
– Sie arbeiten selbstständig, zuverlässig und sind teamfähig

Wir bieten:
– ein Gehalt nach Tarif plus Prämien
– 30 Tage Urlaub
– einen Firmenwagen und ein Diensthandy
– kostenlose Weiterbildungen und einen Deutschkurs bei Bedarf

Haben wir Ihr Interesse geweckt? Dann senden Sie Ihre Bewerbungsunterlagen (Anschreiben, Lebenslauf, Zeugnisse) bis zum 31. Januar an jobs@rheintech.de. Ihre Ansprechpartnerin ist Frau Schmidt, Tel. 0221 98 76 54.`,
      [['mittelständisch', 'medium-sized // orta ölçekli // srednje veličine'], ['die Verstärkung', 'reinforcement // takviye // pojačanje'], ['die Wartung', 'maintenance // bakım // održavanje'], ['die Anerkennung', 'recognition (of qualifications) // denklik // priznavanje'], ['nach Tarif', 'according to the collective agreement // toplu sözleşmeye göre // prema kolektivnom ugovoru'], ['m/w/d', 'male/female/diverse // erkek/kadın/diğer // muško/žensko/drugo']],
      [
        q('specific_information', 'Was macht die Firma Rheintech?', ['Sie installiert Solaranlagen.', 'Sie verkauft Autos.', 'Sie bildet Elektroniker aus.'], 0),
        TF('Man braucht unbedingt eine deutsche Ausbildung.', false),
        q('mc_comprehension', 'Was bietet die Firma NICHT?', ['eine Wohnung', 'einen Firmenwagen', 'einen Deutschkurs'], 0),
        q('specific_information', 'Bis wann muss man sich bewerben?', ['bis zum 31. Januar', 'bis zum 1. März', 'sofort'], 0),
        q('contextual_vocabulary', '„Haben wir Ihr Interesse geweckt?" bedeutet:', ['Interessieren Sie sich jetzt für die Stelle?', 'Haben Sie gut geschlafen?', 'Haben Sie schon bei uns gearbeitet?'], 0),
      ]),
    x: [
      C('long_reading', 'Emre ist Elektroingenieur aus der Türkei, hat Deutsch B2, aber keinen Führerschein. Was stimmt?', ['Ihm fehlt eine Voraussetzung: der Führerschein.', 'Er erfüllt alle Voraussetzungen.', 'Seine Ausbildung wird nicht anerkannt.'], 0),
      K('word_categorization', [['Aufgaben', ['Montage von Anlagen', 'Kundenberatung']], ['Voraussetzungen', ['Führerschein Klasse B', 'Deutsch B1']], ['Angebot', ['30 Tage Urlaub', 'Firmenwagen']]]),
    ],
  },
  3: {
    i: 'Wishes with würde + infinitive: Ich würde gern im Team arbeiten. // würde + mastar ile dilekler. // Želje s würde + infinitiv.',
    g: ['de-g-konjunktiv-ii-present', 'würde + infinitive (at the end) expresses wishes and hypothetical actions: Ich würde gern im Ausland arbeiten. Was würdest du an meiner Stelle machen? Forms: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden. With gern/lieber/am liebsten you express preferences: Ich würde lieber Teilzeit arbeiten. // würde + (sonda) mastar dilek ve varsayımsal eylemleri anlatır: Ich würde gern im Ausland arbeiten. — Yurt dışında çalışmak isterdim. Çekim: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden. gern/lieber/am liebsten ile tercih bildirilir. // würde + infinitiv (na kraju) izražava želje i hipotetičke radnje: Ich würde gern im Ausland arbeiten. — Rado bih radio u inostranstvu. Oblici: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden. S gern/lieber/am liebsten izražava se prednost.',
      [['Am liebsten würde ich in einem kleinen Team arbeiten.', 'Most of all I would like to work in a small team. // En çok küçük bir ekipte çalışmak isterdim. // Najradije bih radio u malom timu.']]],
    r: 'gern lieber am-liebsten teilzeit vollzeit',
    s: [
      s('Ich würde gern mehr Verantwortung übernehmen.', 'I would like to take on more responsibility. // Daha fazla sorumluluk almak isterdim. // Rado bih preuzeo više odgovornosti.', 'würde'),
      s('Würden Sie auch am Wochenende arbeiten?', 'Would you also work at weekends? // Hafta sonları da çalışır mıydınız? // Biste li radili i vikendom?', 'Würden'),
      s('Sie würde lieber in Teilzeit arbeiten.', 'She would rather work part-time. // Yarı zamanlı çalışmayı tercih ederdi. // Radije bi radila skraćeno radno vrijeme.', 'lieber'),
      s('Was würdest du in meiner Situation tun?', 'What would you do in my situation? // Benim durumumda ne yapardın? // Šta bi ti uradio u mojoj situaciji?', 'würdest'),
    ],
    x: [
      Z('verb_conjugation', 'Ich ___ gern als Lehrerin arbeiten. Mein Mann ___ lieber eine eigene Firma gründen. Und ihr? Was ___ ihr machen?', ['würde', 'würde', 'würdet']),
      O('word_ordering', 'I would like to work in a hospital. // Bir hastanede çalışmak isterdim. // Rado bih radila u bolnici.', 'Ich || würde || gern || in || einem || Krankenhaus || arbeiten'),
      I('sentence_transformation', 'Wunsch mit würde: Ich arbeite im Homeoffice. (gern)', ['Ich würde gern im Homeoffice arbeiten.']),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich würde am liebsten in München leben.', 'Ich würde am liebsten leben in München.', 'Ich würde am liebsten in München zu leben.'], 0),
    ],
  },
  4: {
    i: 'Unreal conditions with wäre, hätte, könnte: Wenn ich mehr Zeit hätte … // wäre, hätte, könnte ile gerçek dışı koşullar. // Nestvarni uslovi s wäre, hätte, könnte.',
    g: ['de-g-konjunktiv-ii-present', 'Unreal (imagined) conditions use Konjunktiv II in both clauses: Wenn ich mehr Erfahrung hätte, könnte ich mich bewerben. sein → wäre, haben → hätte, können → könnte, müssen → müsste, wissen → wüsste; most other verbs: würde + infinitive. Without wenn the verb comes first: Hätte ich mehr Zeit, würde ich einen Kurs machen. Wishes: Ich wünschte, ich hätte … / Wenn ich doch … wäre! // Gerçek dışı koşullarda iki cümlede de Konjunktiv II kullanılır: Wenn ich mehr Erfahrung hätte, könnte ich mich bewerben. — Daha çok deneyimim olsa başvurabilirdim. sein → wäre, haben → hätte, können → könnte, müssen → müsste, wissen → wüsste; diğer fiillerin çoğu: würde + mastar. Dilekler: Ich wünschte, ich hätte … — Keşke … olsaydı. // Nestvarni uslovi koriste Konjunktiv II u obje rečenice: Wenn ich mehr Erfahrung hätte, könnte ich mich bewerben. — Da imam više iskustva, mogao bih se prijaviti. sein → wäre, haben → hätte, können → könnte, müssen → müsste, wissen → wüsste; većina ostalih glagola: würde + infinitiv. Želje: Ich wünschte, ich hätte … — Volio bih da imam …',
      [['Wenn ich den Führerschein hätte, würde ich mich sofort bewerben.', 'If I had a driving licence, I would apply immediately. // Ehliyetim olsa hemen başvururdum. // Da imam vozačku, odmah bih se prijavio.']]],
    r: 'bewerbung stelle',
    s: [
      s('Wenn ich du wäre, würde ich mich bewerben.', 'If I were you, I would apply. // Senin yerinde olsam başvururdum. // Da sam na tvom mjestu, prijavio bih se.', 'wäre'),
      s('Ich wünschte, ich hätte mehr Berufserfahrung.', 'I wish I had more work experience. // Keşke daha çok iş deneyimim olsaydı. // Volio bih da imam više radnog iskustva.', 'hätte'),
      s('Wenn die Stelle in Köln wäre, könnte ich mit dem Fahrrad fahren.', 'If the job were in Cologne, I could cycle. // İş Köln\'de olsa bisikletle gidebilirdim. // Da je posao u Kölnu, mogao bih ići biciklom.', 'könnte'),
      s('Wüssten Sie, wann die Frist endet?', 'Would you know when the deadline ends? // Sürenin ne zaman bittiğini biliyor musunuz acaba? // Biste li znali kad ističe rok?', 'Wüssten'),
    ],
    x: [
      Z('verb_conjugation', 'Wenn ich besser Deutsch ___ (sprechen können → könnte …), ___ (haben) ich bessere Chancen. Dann ___ (sein) ich nicht so nervös.', ['sprechen könnte', 'hätte', 'wäre']),
      I('sentence_transformation', 'Irreal: Ich habe keinen Abschluss. Ich bekomme die Stelle nicht. → Wenn ich …', ['Wenn ich einen Abschluss hätte, würde ich die Stelle bekommen.', 'Wenn ich einen Abschluss hätte, bekäme ich die Stelle.']),
      I('sentence_transformation', 'Wunsch: Ich bin nicht so jung. → Ich wünschte, …', ['Ich wünschte, ich wäre jünger.', 'Ich wünschte, ich wäre so jung.']),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Hätte ich mehr Zeit, würde ich einen Kurs machen.', 'Hätte ich mehr Zeit, ich würde einen Kurs machen.', 'Ich hätte mehr Zeit, würde ich einen Kurs machen.'], 0),
    ],
  },
  5: {
    i: 'The German CV: sections and typical expressions. // Alman özgeçmişi: bölümler ve tipik ifadeler. // Njemački životopis: dijelovi i tipični izrazi.',
    v: [
      n('Lebenslauf', 'm', 'die Lebensläufe', 'CV|résumé // özgeçmiş // životopis|CV'),
      n('Anschreiben', 'n', 'die Anschreiben', 'cover letter // ön yazı // propratno pismo'),
      n('Werdegang', 'm', 'die Werdegänge', 'career path // kariyer geçmişi // profesionalni put'),
      n('Schulbildung', 'f', '(kein Plural)', 'school education // okul eğitimi // školsko obrazovanje'),
      n('Abschluss', 'm', 'die Abschlüsse', 'qualification|degree // diploma|mezuniyet // diploma|završeno obrazovanje'),
      n('Weiterbildung', 'f', 'die Weiterbildungen', 'further training // mesleki gelişim eğitimi // dodatno usavršavanje'),
      n('Muttersprache', 'f', 'die Muttersprachen', 'native language // ana dil // maternji jezik'),
      w('fließend', 'adjective', 'fluent // akıcı // tečno'),
      w('Grundkenntnisse', 'noun', 'basic knowledge // temel bilgi // osnovno znanje', { id: 'grundkenntnisse' }),
      n('Lücke', 'f', 'die Lücken', 'gap // boşluk // praznina'),
    ],
    r: 'praktikum ausbildung studium kenntnisse',
    s: [
      s('Ein deutscher Lebenslauf ist meistens tabellarisch und antichronologisch.', 'A German CV is usually in table form and in reverse chronological order. // Alman özgeçmişi genellikle tablo şeklinde ve ters kronolojiktir. // Njemački životopis je obično tabelaran i obrnuto hronološki.', 'Lebenslauf'),
      s('Türkisch ist meine Muttersprache, Englisch spreche ich fließend.', 'Turkish is my native language, I speak English fluently. // Ana dilim Türkçe, İngilizceyi akıcı konuşuyorum. // Turski mi je maternji jezik, engleski govorim tečno.', 'fließend'),
      s('Lücken im Lebenslauf sollte man kurz erklären.', 'Gaps in the CV should be briefly explained. // Özgeçmişteki boşluklar kısaca açıklanmalı. // Praznine u životopisu treba kratko objasniti.', 'Lücken'),
      s('2021 habe ich eine Weiterbildung zur Projektmanagerin gemacht.', 'In 2021 I did further training as a project manager. // 2021\'de proje yöneticiliği eğitimi aldım. // 2021. sam se usavršavala za projekt menadžericu.', 'Weiterbildung'),
    ],
    x: [
      O('sentence_ordering', 'Typische Reihenfolge eines Lebenslaufs:', 'Persönliche Daten || Berufserfahrung || Ausbildung / Studium || Weiterbildungen || Sprachkenntnisse || Hobbys und Interessen'),
      M('word_matching', [['Muttersprache', 'native language // ana dil // maternji jezik'], ['fließend', 'fluent // akıcı // tečno'], ['Grundkenntnisse', 'basic knowledge // temel bilgi // osnovno znanje'], ['Abschluss', 'degree // diploma // diploma']]),
      W('description', 'Write the "Sprachkenntnisse" and "Berufserfahrung" sections of your CV in German (bullet points). // Özgeçmişinizin "Sprachkenntnisse" ve "Berufserfahrung" bölümlerini Almanca yazın (maddeler halinde). // Napišite dijelove "Sprachkenntnisse" i "Berufserfahrung" svog životopisa na njemačkom (u natuknicama).', 20, 70, ['vocabulary', 'structure', 'task'],
        'Berufserfahrung\n09/2019 – heute: Krankenpflegerin, Klinikum München-Schwabing\n07/2015 – 08/2019: Krankenschwester, Klinički centar Univerziteta u Sarajevu\n\nSprachkenntnisse\nBosnisch: Muttersprache\nDeutsch: sehr gut (C1)\nEnglisch: fließend\nTürkisch: Grundkenntnisse', []),
    ],
  },
  6: {
    i: 'Applying in Germany: what employers expect. // Almanya\'da başvuru: işverenler ne bekler. // Prijava za posao u Njemačkoj: šta poslodavci očekuju.',
    v: [n('Bewerbungsfoto', 'n', 'die Bewerbungsfotos', 'application photo // başvuru fotoğrafı // fotografija za prijavu'), n('Anerkennung', 'f', 'die Anerkennungen', 'recognition (of a qualification) // denklik // priznavanje (diplome)')],
    r: 'lebenslauf anschreiben zeugnis bewerbung',
    rd: rd('Bewerben in Deutschland – was ist anders?', 'culture', `
Eine Bewerbung in Deutschland besteht normalerweise aus drei Teilen: dem Anschreiben, dem Lebenslauf und den Zeugnissen. Viele Firmen wollen alles als eine einzige PDF-Datei per E-Mail oder über ein Online-Portal.

Das Anschreiben ist eine Seite lang. Darin erklären Sie, warum Sie sich für genau diese Stelle interessieren und warum Sie gut passen. Standardtexte, die man an hundert Firmen schickt, fallen sofort auf.

Der Lebenslauf ist tabellarisch, ein bis zwei Seiten lang und wird meistens antichronologisch geschrieben – die aktuelle Stelle steht oben. Ein Foto ist seit einigen Jahren nicht mehr Pflicht; viele Bewerber schicken trotzdem eins mit. Am Ende stehen oft Ort, Datum und Unterschrift.

Zeugnisse sind in Deutschland besonders wichtig. Arbeitgeber schreiben am Ende eines Arbeitsverhältnisses ein Arbeitszeugnis, das in einer eigenen „Geheimsprache" formuliert ist: „Er hat sich bemüht" klingt freundlich, ist aber eine schlechte Bewertung!

Wer einen Abschluss aus dem Ausland hat, sollte ihn anerkennen lassen. Für viele Berufe, etwa in der Pflege oder Medizin, ist die Anerkennung sogar Pflicht. Informationen gibt es auf dem Portal „Anerkennung in Deutschland".

In Österreich und der Schweiz sind die Regeln ähnlich; in der Schweiz werden oft auch Referenzen (Kontaktdaten früherer Chefs) angegeben.`,
      [['auffallen', 'to stand out // dikkat çekmek // upasti u oči'], ['das Arbeitsverhältnis', 'employment // iş ilişkisi // radni odnos'], ['sich bemühen', 'to make an effort // çaba göstermek // truditi se'], ['die Bewertung', 'evaluation // değerlendirme // ocjena']],
      [
        q('specific_information', 'Aus welchen drei Teilen besteht eine Bewerbung?', ['Anschreiben, Lebenslauf, Zeugnisse', 'Foto, Pass, Lebenslauf', 'Anschreiben, Vertrag, Gehaltsnachweis'], 0),
        TF('Ein Bewerbungsfoto ist in Deutschland Pflicht.', false),
        q('mc_comprehension', 'Was bedeutet „Er hat sich bemüht" in einem Arbeitszeugnis?', ['eine schlechte Bewertung', 'eine sehr gute Bewertung', 'dass er viele Überstunden gemacht hat'], 0),
        TF('In der Pflege ist die Anerkennung ausländischer Abschlüsse Pflicht.', true),
      ]),
    c: 'Typical "Zeugnissprache": "stets zu unserer vollsten Zufriedenheit" = very good; "zu unserer Zufriedenheit" = only satisfactory. Never write negative things about a former employer in an application. // Tipik "referans dili": "stets zu unserer vollsten Zufriedenheit" = çok iyi; "zu unserer Zufriedenheit" = sadece yeterli. Başvuruda eski işvereniniz hakkında asla olumsuz şeyler yazmayın. // Tipičan "jezik preporuka": "stets zu unserer vollsten Zufriedenheit" = odlično; "zu unserer Zufriedenheit" = samo zadovoljavajuće. U prijavi nikad ne pišite ništa negativno o bivšem poslodavcu.',
    x: [
      C('scenario_decision', 'Sie haben in Bosnien/der Türkei als Krankenpfleger/in gearbeitet und möchten in Deutschland in diesem Beruf arbeiten. Was ist der erste Schritt?', ['die Anerkennung des Abschlusses beantragen', 'sofort einen Arbeitsvertrag unterschreiben', 'ein Bewerbungsfoto machen lassen'], 0),
      W('open_question', 'How do people apply for jobs in your country? Name two differences to Germany (60–80 words). // Ülkenizde insanlar işe nasıl başvurur? Almanya ile iki fark belirtin (60–80 sözcük). // Kako se ljudi u vašoj zemlji prijavljuju za posao? Navedite dvije razlike u odnosu na Njemačku (60–80 riječi).', 60, 80, ['grammar', 'vocabulary', 'task'],
        'In Bosnien sind persönliche Kontakte bei der Jobsuche sehr wichtig. Oft hört man über Freunde oder Verwandte von einer freien Stelle. Ein Anschreiben schreiben nicht alle Bewerber. In Deutschland ist die Bewerbung dagegen sehr formell: Man braucht ein individuelles Anschreiben, einen Lebenslauf und alle Zeugnisse. Außerdem sind Arbeitszeugnisse hier viel wichtiger.', []),
    ],
  },
  7: {
    i: 'The cover letter: structure and phrases. // Ön yazı: yapı ve kalıplar. // Propratno pismo: struktura i fraze.',
    v: [w('mit großem Interesse', 'phrase', 'with great interest // büyük ilgiyle // s velikim interesom'), w('Über eine Einladung … würde ich mich freuen.', 'phrase', 'I would be pleased to receive an invitation … // Bir davet … beni mutlu eder. // Bio bih zadovoljan pozivom …', { id: 'ueber-eine-einladung-wuerde-ich-mich-freuen' })],
    r: 'anschreiben stelle sich-bewerben berufserfahrung kenntnisse teamfaehig',
    x: [
      O('sentence_ordering', 'Ordnen Sie die Teile eines Anschreibens.', 'Betreff: Bewerbung als … || Sehr geehrte Frau Schmidt, || mit großem Interesse habe ich Ihre Anzeige gelesen. || Zurzeit arbeite ich als … und habe Erfahrung in … || Besonders reizt mich an Ihrer Firma, dass … || Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen. || Mit freundlichen Grüßen'),
      W('formal_email', 'Write a cover letter (150–180 words) for the Rheintech job ad (Elektroniker/in) or another job you would like. Include: why you are interested, your experience and skills, what you would like to contribute (würde/könnte), your start date, and a request for an interview. // Rheintech ilanına (Elektroniker/in) ya da istediğiniz başka bir işe ön yazı yazın (150–180 sözcük). İçerik: neden ilgilendiğiniz, deneyim ve becerileriniz, katkınız (würde/könnte), başlama tarihiniz ve görüşme talebi. // Napišite propratno pismo (150–180 riječi) za oglas firme Rheintech ili drugi posao koji želite. Uključite: zašto ste zainteresovani, iskustvo i vještine, šta biste doprinijeli (würde/könnte), datum početka i molbu za razgovor.', 150, 180, ['grammar', 'formality', 'structure', 'coherence', 'task'],
        'Betreff: Bewerbung als Elektroniker für Energie- und Gebäudetechnik\n\nSehr geehrte Frau Schmidt,\n\nmit großem Interesse habe ich Ihre Stellenanzeige gelesen. Erneuerbare Energien sind seit Jahren mein Fachgebiet, deshalb würde ich sehr gern in Ihrem Team arbeiten.\n\nNach meinem Studium der Elektrotechnik in Izmir habe ich sechs Jahre bei einem türkischen Solarunternehmen gearbeitet. Dort war ich für die Montage und Wartung großer Photovoltaikanlagen verantwortlich. Seit 2022 lebe ich in Köln und arbeite als Techniker bei einer Elektrofirma. Mein Abschluss wurde in Deutschland anerkannt, und ich spreche Deutsch auf B2-Niveau.\n\nIch arbeite zuverlässig und selbstständig, aber auch gern im Team. Mit meiner Erfahrung könnte ich Ihre Kunden kompetent beraten und neue Projekte schnell umsetzen. Den Führerschein der Klasse B mache ich gerade und werde ihn im Februar abschließen.\n\nIch könnte ab dem 1. März bei Ihnen anfangen. Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nEmre Kaya',
        ['subject line and correct greeting // konu satırı ve doğru selamlama // naslov i pravilan pozdrav', 'motivation for this job and company // bu iş ve şirket için motivasyon // motivacija za ovaj posao i firmu', 'experience and skills with examples // örneklerle deneyim ve beceriler // iskustvo i vještine s primjerima', 'Konjunktiv II (würde/könnte) // Konjunktiv II // Konjunktiv II', 'start date and request for interview // başlama tarihi ve görüşme talebi // datum početka i molba za razgovor']),
      C('correct_sentence_selection', 'Which sentence is best for the end of a cover letter? // Ön yazının sonu için en iyi cümle hangisi? // Koja rečenica je najbolja za kraj propratnog pisma?', ['Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.', 'Rufen Sie mich sofort an!', 'Ich hoffe, Sie haben Zeit, aber wenn nicht, ist es auch okay.'], 0),
    ],
  },
  8: {
    i: 'At the job centre: advice from a job counsellor. // İş ve İşçi Bulma Kurumu\'nda: iş danışmanından tavsiyeler. // U zavodu za zapošljavanje: savjeti savjetnice.',
    v: [n('Agentur für Arbeit', 'f', 'die Agenturen für Arbeit', 'Federal Employment Agency (job centre) // İş Ajansı (iş bulma kurumu) // Agencija za rad (zavod za zapošljavanje)', { id: 'agentur-fuer-arbeit' }), n('Arbeitslosengeld', 'n', '(kein Plural)', 'unemployment benefit // işsizlik parası // naknada za nezaposlene')],
    r: 'bewerbung lebenslauf anerkennung weiterbildung',
    d: dl('Bei der Agentur für Arbeit // İş Ajansında // U agenciji za rad', 'Amra\'s friend Selma (from Tuzla) talks to a job counsellor. // Amra\'nın arkadaşı Selma (Tuzla\'dan) bir iş danışmanıyla konuşuyor. // Amrina prijateljica Selma (iz Tuzle) razgovara sa savjetnicom.', [
      ['Beraterin', 'Frau Mehić, Sie sind Bauingenieurin und suchen eine Stelle. Wie läuft es bisher?', 'Ms Mehić, you are a civil engineer and are looking for a job. How is it going so far? // Mehić Hanım, inşaat mühendisisiniz ve iş arıyorsunuz. Şimdiye kadar nasıl gidiyor? // Gospođo Mehić, vi ste građevinska inženjerka i tražite posao. Kako ide do sada?'],
      ['Selma', 'Leider nicht so gut. Ich habe schon zwanzig Bewerbungen geschickt, aber nur Absagen bekommen.', 'Unfortunately not so well. I\'ve already sent twenty applications but only got rejections. // Maalesef pek iyi değil. Yirmi başvuru gönderdim ama sadece ret aldım. // Nažalost, ne baš dobro. Već sam poslala dvadeset prijava, ali dobila samo odbijenice.'],
      ['Beraterin', 'Darf ich Ihre Unterlagen sehen? … Ihr Lebenslauf ist gut, aber im Anschreiben fehlt der Bezug zur Firma. Wenn ich Sie wäre, würde ich jedes Anschreiben individuell schreiben.', 'May I see your documents? … Your CV is good, but the cover letter lacks a link to the company. If I were you, I would write each cover letter individually. // Belgelerinizi görebilir miyim? … Özgeçmişiniz iyi ama ön yazıda şirketle bağlantı eksik. Ben sizin yerinizde olsam her ön yazıyı ayrı ayrı yazardım. // Smijem li vidjeti vaše dokumente? … Životopis je dobar, ali u propratnom pismu nedostaje veza s firmom. Da sam na vašem mjestu, svako pismo bih pisala pojedinačno.'],
      ['Selma', 'Das kostet aber viel Zeit.', 'But that takes a lot of time. // Ama bu çok zaman alıyor. // Ali to oduzima mnogo vremena.'],
      ['Beraterin', 'Ja, aber fünf gute Bewerbungen sind besser als zwanzig schlechte. Außerdem: Ist Ihr Diplom schon anerkannt?', 'Yes, but five good applications are better than twenty bad ones. Also: has your diploma been recognized yet? // Evet ama beş iyi başvuru yirmi kötü başvurudan iyidir. Ayrıca: diplomanız tanındı mı? // Da, ali pet dobrih prijava je bolje od dvadeset loših. Osim toga: je li vaša diploma već priznata?'],
      ['Selma', 'Nein, noch nicht. Ich wusste nicht, dass das wichtig ist.', 'No, not yet. I didn\'t know that was important. // Hayır, henüz değil. Bunun önemli olduğunu bilmiyordum. // Ne, još nije. Nisam znala da je to važno.'],
      ['Beraterin', 'Für Ingenieure ist es sehr hilfreich. Die Kosten können wir übernehmen. Und wir könnten Ihnen einen Berufssprachkurs anbieten – Deutsch für technische Berufe.', 'For engineers it is very helpful. We can cover the costs. And we could offer you a job-related language course – German for technical professions. // Mühendisler için çok faydalı. Masrafları biz karşılayabiliriz. Size bir mesleki dil kursu da önerebiliriz – teknik meslekler için Almanca. // Za inženjere je to vrlo korisno. Troškove možemo preuzeti mi. I mogli bismo vam ponuditi stručni kurs jezika – njemački za tehnička zanimanja.'],
      ['Selma', 'Das wäre super! Wann könnte ich anfangen?', 'That would be great! When could I start? // Harika olur! Ne zaman başlayabilirim? // To bi bilo super! Kad bih mogla početi?'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist das Problem mit Selmas Anschreiben?', ['Es ist nicht individuell auf die Firma bezogen.', 'Es ist zu lang.', 'Es hat zu viele Fehler.'], 0),
      C('dialogue_comprehension', 'Was bietet die Beraterin an? (zwei Dinge)', ['die Kosten der Anerkennung und einen Berufssprachkurs', 'eine Stelle und eine Wohnung', 'Arbeitslosengeld und ein Auto'], 0),
      C('speaker_intention', 'Mit „Wenn ich Sie wäre, …" will die Beraterin …', ['einen Rat geben.', 'Selma kritisieren.', 'über sich selbst sprechen.'], 0),
      I('listen_type', 'Wie viele Bewerbungen hat Selma geschickt? (Zahl)', ['20', 'zwanzig'], { audio: 'Ich habe schon zwanzig Bewerbungen geschickt, aber nur Absagen bekommen.' }),
    ],
  },
  9: {
    i: 'Talking about your dream job with Konjunktiv II. // Konjunktiv II ile hayalinizdeki işten bahsetmek. // Razgovor o poslu iz snova s Konjunktivom II.',
    v: [n('Traumberuf', 'm', 'die Traumberufe', 'dream job // hayalimdeki meslek // posao iz snova')],
    r: 'wuerde haette waere koennte',
    x: [
      P('presentation', { q: 'Stellen Sie Ihren Traumberuf vor (1–2 Minuten): Was würden Sie machen? Wo würden Sie arbeiten? Was wäre besonders schön? Was müssten Sie dafür lernen?', model: 'Mein Traumberuf wäre Tierärztin. Ich würde am liebsten auf dem Land arbeiten, in einer kleinen Praxis für Pferde und Kühe. Besonders schön wäre, dass ich jeden Tag draußen sein könnte. Natürlich müsste ich dafür Tiermedizin studieren, und das dauert sehr lange. Wenn ich noch einmal achtzehn wäre, würde ich es sofort machen!' }),
      P('answer_spoken_question', { q: 'Was würden Sie machen, wenn Sie ein Jahr nicht arbeiten müssten?', model: 'Wenn ich ein Jahr nicht arbeiten müsste, würde ich durch Südamerika reisen und Spanisch lernen.' }),
      R('interactive_conversation', 'Talk with a colleague about dream jobs. // Bir iş arkadaşınızla hayalinizdeki meslekler hakkında konuşun. // Razgovarajte s kolegom o poslu iz snova.', [
        ['Max', 'Wenn du noch einmal wählen könntest – welchen Beruf würdest du lernen?', 'If you could choose again – which profession would you learn? // Yeniden seçebilseydin hangi mesleği öğrenirdin? // Kad bi mogao ponovo birati – koje bi zanimanje izučio?'],
        LT(['Ich würde Koch werden. Ich koche nämlich wahnsinnig gern.', 'Ich werde Koch gewesen.', 'Ich wäre Koch werden.'], 0, 'Du'),
        ['Max', 'Und warum machst du das nicht einfach?', 'And why don\'t you just do it? // Peki neden yapmıyorsun? // A zašto to jednostavno ne uradiš?'],
        LT(['Wenn ich jünger wäre, würde ich es machen. Aber jetzt habe ich eine Familie.', 'Wenn ich jünger bin, würde ich es machen.', 'Wenn ich jünger wäre, ich mache es.'], 0, 'Du'),
      ]),
    ],
  },
  10: {
    i: 'Review: applications and Konjunktiv II. // Tekrar: başvurular ve Konjunktiv II. // Ponavljanje: prijave za posao i Konjunktiv II.',
    r: 'stellenanzeige bewerbung sich-bewerben lebenslauf anschreiben berufserfahrung kenntnisse abschluss weiterbildung fliessend',
    x: [
      Z('multiple_blanks', 'Wenn ich die Stelle ___, ___ ich nach Hamburg ziehen. Das ___ ein großer Schritt.', [['bekäme', ['bekäme', 'bekomme', 'bekommen']], ['würde', ['würde', 'werde', 'wurde']], ['wäre', ['wäre', 'war', 'ist']]]),
      M('word_matching', [['das Anschreiben', 'cover letter // ön yazı // propratno pismo'], ['der Lebenslauf', 'CV // özgeçmiş // životopis'], ['die Berufserfahrung', 'work experience // iş deneyimi // radno iskustvo'], ['die Anerkennung', 'recognition // denklik // priznavanje']]),
      I('sentence_transformation', 'Höflich mit Konjunktiv II: Können Sie mir sagen, wann das Gespräch ist?', ['Könnten Sie mir sagen, wann das Gespräch ist?']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich würde mich freuen, von Ihnen zu hören.', 'Ich würde mich freuen, von Ihnen hören.', 'Ich werde mich gefreut, von Ihnen zu hören.'], 0),
      Z('fill_blank', 'Ich bewerbe mich ___ die Stelle als Pflegefachkraft.', [['um', ['um', 'auf', 'für']]]),
    ],
  },
};
