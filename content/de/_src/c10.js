const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Strengths and weaknesses: describing your skills and personality. // Güçlü ve zayıf yönler: becerilerinizi ve kişiliğinizi anlatmak. // Prednosti i slabosti: opisivanje vještina i ličnosti.',
    v: [
      n('Stärke', 'f', 'die Stärken', 'strength // güçlü yön // prednost|jaka strana'),
      n('Schwäche', 'f', 'die Schwächen', 'weakness // zayıf yön // slabost'),
      w('selbstständig', 'adjective', 'independent|self-employed // bağımsız|serbest çalışan // samostalan'),
      w('flexibel', 'adjective', 'flexible // esnek // fleksibilan'),
      w('kommunikativ', 'adjective', 'communicative // iletişimi güçlü // komunikativan'),
      w('ungeduldig', 'adjective', 'impatient // sabırsız // nestrpljiv'),
      w('perfektionistisch', 'adjective', 'perfectionist // mükemmeliyetçi // perfekcionistički'),
      w('organisiert', 'adjective', 'organized // düzenli // organizovan'),
      w('lernbereit', 'adjective', 'willing to learn // öğrenmeye açık // spreman za učenje'),
      n('Verantwortung', 'f', '(kein Plural)', 'responsibility // sorumluluk // odgovornost'),
      vb('sich durchsetzen', 'setzt sich durch|setzte sich durch|hat sich durchgesetzt', 'to assert oneself // kendini kabul ettirmek // nametnuti se|izboriti se'),
    ],
    r: 'zuverlaessig teamfaehig belastbar ehrlich',
    s: [
      s('Eine meiner Stärken ist, dass ich sehr organisiert bin.', 'One of my strengths is that I am very organized. // Güçlü yönlerimden biri çok düzenli olmam. // Jedna od mojih prednosti je to što sam vrlo organizovan.', 'Stärken'),
      s('Manchmal bin ich etwas ungeduldig, aber ich arbeite daran.', 'Sometimes I\'m a bit impatient, but I\'m working on it. // Bazen biraz sabırsızım ama bunun üzerinde çalışıyorum. // Ponekad sam malo nestrpljiv, ali radim na tome.', 'ungeduldig'),
      s('In meinem letzten Job habe ich viel Verantwortung übernommen.', 'In my last job I took on a lot of responsibility. // Son işimde çok sorumluluk üstlendim. // Na posljednjem poslu preuzeo sam mnogo odgovornosti.', 'Verantwortung'),
      s('Sie arbeitet gern selbstständig.', 'She likes working independently. // Bağımsız çalışmayı seviyor. // Voli raditi samostalno.', 'selbstständig'),
    ],
    x: [
      K('word_categorization', [['Stärke', ['zuverlässig', 'flexibel', 'lernbereit', 'kommunikativ']], ['mögliche Schwäche', ['ungeduldig', 'perfektionistisch', 'unpünktlich', 'chaotisch']]]),
      C('vocabulary_in_context', 'Frau Lang lernt schnell neue Programme und macht gern Kurse. Sie ist ___.', ['lernbereit', 'ungeduldig', 'selbstständig'], 0),
      M('word_matching', [['die Stärke', 'die Schwäche'], ['geduldig', 'ungeduldig'], ['organisiert', 'chaotisch'], ['zuverlässig', 'unzuverlässig']], { ins: 'Match the opposites. // Zıtları eşleştirin. // Spojite suprotnosti.' }),
      P('answer_spoken_question', { q: 'Nennen Sie zwei Stärken und eine Schwäche von sich.', model: 'Ich bin zuverlässig und sehr kommunikativ. Eine Schwäche ist, dass ich manchmal zu perfektionistisch bin.' }),
    ],
  },
  2: {
    i: 'da-compounds: Ich freue mich darauf. // da- bileşikleri: Ich freue mich darauf. // Spojevi s da-: Ich freue mich darauf.',
    g: ['de-g-prepositional-adverbs', 'With verbs that take a preposition, things and ideas are replaced by da(r) + preposition: Ich freue mich auf das Gespräch → Ich freue mich darauf. -r- before vowels: daran, darauf, darüber, darum; but dafür, damit, davon, dazu. For people use preposition + pronoun: Ich warte auf ihn. da-words can also point to a following clause: Ich freue mich darauf, Sie kennenzulernen. // Edatlı fiillerde şeyler ve fikirler da(r) + edat ile karşılanır: Ich freue mich auf das Gespräch → Ich freue mich darauf. Ünlüden önce -r-: daran, darauf, darüber; ama dafür, damit, davon. Kişiler için edat + zamir: Ich warte auf ihn. da-sözcükleri ardından gelen cümleye de işaret eder: Ich freue mich darauf, Sie kennenzulernen. // Kod glagola s prijedlogom stvari i ideje zamjenjuju se sa da(r) + prijedlog: Ich freue mich auf das Gespräch → Ich freue mich darauf. -r- ispred samoglasnika: daran, darauf, darüber; ali dafür, damit, davon. Za osobe: prijedlog + zamjenica: Ich warte auf ihn. da-riječi mogu najavljivati i rečenicu: Ich freue mich darauf, Sie kennenzulernen.',
      [['Haben Sie Erfahrung mit Excel? – Ja, damit arbeite ich jeden Tag.', 'Do you have experience with Excel? – Yes, I work with it every day. // Excel deneyiminiz var mı? – Evet, her gün onunla çalışıyorum. // Imate li iskustva s Excelom? – Da, svaki dan radim s njim.']]],
    r: 'sich-freuen sich-interessieren-fuer denken warten',
    s: [
      s('Ich interessiere mich sehr dafür.', 'I\'m very interested in it. // Buna çok ilgi duyuyorum. // Jako me to zanima.', 'dafür'),
      s('Daran habe ich noch gar nicht gedacht.', 'I hadn\'t thought of that at all. // Bunu hiç düşünmemiştim. // Na to uopšte nisam pomislio.', 'Daran'),
      s('Ich freue mich darauf, Sie persönlich kennenzulernen.', 'I look forward to meeting you in person. // Sizinle şahsen tanışmayı dört gözle bekliyorum. // Radujem se što ću vas lično upoznati.', 'darauf'),
      s('Wir haben lange darüber gesprochen.', 'We talked about it for a long time. // Bunun hakkında uzun uzun konuştuk. // Dugo smo razgovarali o tome.', 'darüber'),
    ],
    x: [
      Z('multiple_blanks', 'Sind Sie mit Ihrer jetzigen Stelle zufrieden? – Nicht ganz. ___ bin ich nicht zufrieden, dass ich so wenig Verantwortung habe. Ich träume ___, ein eigenes Team zu leiten.', [['Damit', ['Damit', 'Mit es', 'Womit']], ['davon', ['davon', 'von es', 'wovon']]]),
      C('correct_sentence_selection', 'Denken Sie an Ihre Kollegen? – Which answer is correct? // Hangi cevap doğru? // Koji odgovor je tačan?', ['Ja, ich denke oft an sie.', 'Ja, ich denke oft daran.', 'Ja, ich denke oft woran.'], 0),
      I('sentence_transformation', 'Ersetzen Sie: Ich habe mich über das Angebot gefreut.', ['Ich habe mich darüber gefreut.']),
      M('word_matching', [['an', 'daran'], ['auf', 'darauf'], ['mit', 'damit'], ['für', 'dafür'], ['über', 'darüber'], ['von', 'davon']]),
    ],
  },
  3: {
    i: 'wo-compounds in questions: Worauf legen Sie Wert? // Sorularda wo- bileşikleri. // Spojevi s wo- u pitanjima.',
    g: ['de-g-prepositional-adverbs', 'Questions about things with prepositional verbs use wo(r) + preposition: Worauf freuen Sie sich? Womit arbeiten Sie? Wofür interessieren Sie sich? Worüber haben Sie gesprochen? Questions about people use preposition + wen/wem: Auf wen warten Sie? Mit wem arbeiten Sie zusammen? In indirect questions the verb goes to the end: Darf ich fragen, worauf Sie Wert legen? // Edatlı fiillerde şeylerle ilgili sorular wo(r) + edat ile kurulur: Worauf freuen Sie sich? Womit arbeiten Sie? Kişilerle ilgili sorular edat + wen/wem: Auf wen warten Sie? Mit wem arbeiten Sie zusammen? Dolaylı sorularda fiil sona gider. // Pitanja o stvarima kod glagola s prijedlogom grade se s wo(r) + prijedlog: Worauf freuen Sie sich? Womit arbeiten Sie? Pitanja o osobama: prijedlog + wen/wem: Auf wen warten Sie? Mit wem arbeiten Sie zusammen? U indirektnim pitanjima glagol ide na kraj.',
      [['Worauf legen Sie bei der Arbeit besonders viel Wert?', 'What is particularly important to you at work? // İşte özellikle neye önem verirsiniz? // Šta vam je na poslu posebno važno?']]],
    v: [w('Wert legen auf', 'phrase', 'to attach importance to // -e önem vermek // pridavati važnost', { id: 'wert-legen-auf' })],
    r: 'sich-interessieren-fuer zufrieden',
    s: [
      s('Womit haben Sie in Ihrer letzten Firma gearbeitet?', 'What did you work with in your last company? // Son şirketinizde ne(yle) çalıştınız? // S čim ste radili u svojoj posljednjoj firmi?', 'Womit'),
      s('Mit wem arbeiten Sie am liebsten zusammen?', 'Who do you most like working with? // En çok kiminle çalışmayı seversiniz? // S kim najradije sarađujete?', 'Mit wem'),
      s('Wofür sind Sie in Ihrem Team verantwortlich?', 'What are you responsible for in your team? // Ekibinizde neden sorumlusunuz? // Za šta ste odgovorni u svom timu?', 'Wofür'),
      s('Darf ich fragen, worüber Sie sich am meisten ärgern?', 'May I ask what annoys you most? // En çok neye kızdığınızı sorabilir miyim? // Smijem li pitati šta vas najviše ljuti?', 'worüber'),
    ],
    x: [
      Z('fill_blank', '___ interessieren Sie sich besonders? – Für Marketing. ___ haben Sie Ihr Praktikum gemacht? – Bei einer Agentur in Wien.', [['Wofür', ['Wofür', 'Für was', 'Für wen']], ['Wo', ['Wo', 'Womit', 'Wobei']]]),
      K('word_categorization', [['Sache', ['Worauf wartest du?', 'Womit fährst du?', 'Worüber lachst du?']], ['Person', ['Auf wen wartest du?', 'Mit wem fährst du?', 'Über wen lachst du?']]]),
      I('sentence_transformation', 'Fragen Sie nach dem unterstrichenen Teil: Ich träume von einer eigenen Firma.', ['Wovon träumst du?', 'Wovon träumen Sie?']),
      I('sentence_transformation', 'Fragen Sie: Ich habe mit der Personalchefin gesprochen.', ['Mit wem hast du gesprochen?', 'Mit wem haben Sie gesprochen?']),
    ],
  },
  4: {
    i: 'Ten tips for the job interview. // İş görüşmesi için on ipucu. // Deset savjeta za razgovor za posao.',
    v: [n('Vorstellungsgespräch', 'n', 'die Vorstellungsgespräche', 'job interview // iş görüşmesi // razgovor za posao'), n('Eindruck', 'm', 'die Eindrücke', 'impression // izlenim // utisak')],
    r: 'staerke schwaeche puenktlich',
    rd: rd('Zehn Tipps fürs Vorstellungsgespräch', 'article', `
Sie haben eine Einladung zum Vorstellungsgespräch bekommen? Herzlichen Glückwunsch! Damit es gut läuft, sollten Sie sich gründlich vorbereiten.

1. Informieren Sie sich über die Firma: Was produziert sie? Wie viele Mitarbeitende hat sie? Personaler merken schnell, ob Sie sich damit beschäftigt haben.
2. Lesen Sie die Stellenanzeige noch einmal genau. Überlegen Sie, welche Erfahrungen zu den Anforderungen passen.
3. Bereiten Sie typische Fragen vor: „Erzählen Sie etwas über sich." „Warum wollen Sie bei uns arbeiten?" „Wo sehen Sie sich in fünf Jahren?"
4. Seien Sie pünktlich – am besten zehn Minuten vor dem Termin. Wenn Sie wirklich zu spät kommen, rufen Sie unbedingt an.
5. Achten Sie auf Ihre Kleidung. Sie sollte zur Branche passen: In einer Bank trägt man eher Anzug, in einer Werbeagentur kann es lockerer sein.
6. Der erste Eindruck zählt: fester Händedruck, Blickkontakt, ein freundliches Lächeln.
7. Sprechen Sie über Stärken mit konkreten Beispielen, statt nur Adjektive aufzuzählen.
8. Bei der Frage nach Schwächen: Nennen Sie eine echte, aber nicht zu schwere Schwäche und erklären Sie, wie Sie daran arbeiten.
9. Sprechen Sie nie schlecht über frühere Arbeitgeber.
10. Stellen Sie am Ende eigene Fragen, zum Beispiel zur Einarbeitung oder zum Team. Das zeigt Interesse.

Und keine Sorge, wenn Sie nervös sind: Das sind fast alle Bewerber – auch die Erfolgreichen.`,
      [['gründlich', 'thoroughly // eksiksiz, titizce // temeljito'], ['der Personaler', 'HR person // insan kaynakları çalışanı // osoba iz HR-a'], ['die Anforderung', 'requirement // gereklilik // zahtjev'], ['die Branche', 'industry, sector // sektör // branša'], ['aufzählen', 'to list // sıralamak // nabrojati'], ['die Einarbeitung', 'training period, onboarding // işe alıştırma // uvođenje u posao']],
      [
        q('main_idea', 'Für wen ist der Text geschrieben?', ['für Bewerber vor einem Vorstellungsgespräch', 'für Personalchefs', 'für Studierende vor einer Prüfung'], 0),
        TF('Man sollte bei der Frage nach Schwächen sagen, dass man keine hat.', false),
        q('specific_information', 'Was soll man tun, wenn man zu spät kommt?', ['anrufen', 'einfach später kommen', 'einen neuen Termin per E-Mail verlangen'], 0),
        q('mc_comprehension', 'Warum soll man am Ende eigene Fragen stellen?', ['Das zeigt Interesse.', 'Das Gespräch wird kürzer.', 'Man bekommt dann mehr Gehalt.'], 0),
        q('contextual_vocabulary', '„Der erste Eindruck zählt" bedeutet:', ['Der erste Eindruck ist sehr wichtig.', 'Man muss bis zehn zählen.', 'Der erste Eindruck ist egal.'], 0),
      ]),
    x: [
      K('word_categorization', [['vor dem Gespräch', ['über die Firma informieren', 'Fragen vorbereiten', 'Kleidung auswählen']], ['im Gespräch', ['Blickkontakt halten', 'Beispiele nennen', 'eigene Fragen stellen']]]),
      W('summarization', 'Choose the three tips you find most important and explain why (50–70 words). // En önemli bulduğunuz üç ipucunu seçin ve nedenini açıklayın (50–70 sözcük). // Izaberite tri savjeta koja smatrate najvažnijim i objasnite zašto (50–70 riječi).', 50, 70, ['grammar', 'coherence', 'task'],
        'Am wichtigsten finde ich, dass man sich über die Firma informiert. Dann kann man gute Antworten geben. Außerdem ist Pünktlichkeit in Deutschland sehr wichtig – wer zu spät kommt, macht einen schlechten Eindruck. Und eigene Fragen zeigen Interesse, deshalb würde ich immer zwei Fragen vorbereiten.', []),
    ],
  },
  5: {
    i: 'A job interview: questions and answers. // Bir iş görüşmesi: sorular ve cevaplar. // Razgovor za posao: pitanja i odgovori.',
    r: 'vorstellungsgespraech staerke verantwortung wert-legen-auf',
    d: dl('Ein Bewerbungsgespräch // Bir iş görüşmesi // Razgovor za posao', 'Emre at his interview at Rheintech with Frau Schmidt (HR) and Herr Weber (team leader). // Emre, Rheintech\'teki görüşmesinde Schmidt Hanım (İK) ve Bay Weber (ekip lideri) ile. // Emre na razgovoru u firmi Rheintech s gospođom Schmidt (HR) i gospodinom Weberom (vođa tima).', [
      ['Frau Schmidt', 'Herr Kaya, warum haben Sie sich gerade bei uns beworben?', 'Mr Kaya, why did you apply to us in particular? // Bay Kaya, neden özellikle bize başvurdunuz? // Gospodine Kaya, zašto ste se prijavili baš kod nas?'],
      ['Emre', 'Ich habe viel über Ihre Projekte mit Solaranlagen auf Schuldächern gelesen. Dafür interessiere ich mich sehr, weil ich in der Türkei ähnliche Projekte betreut habe.', 'I\'ve read a lot about your projects with solar systems on school roofs. I\'m very interested in that because I supervised similar projects in Turkey. // Okul çatılarındaki güneş enerjisi projeleriniz hakkında çok şey okudum. Bununla çok ilgileniyorum, çünkü Türkiye\'de benzer projeleri yürüttüm. // Mnogo sam čitao o vašim projektima solarnih sistema na krovovima škola. To me jako zanima jer sam u Turskoj vodio slične projekte.'],
      ['Herr Weber', 'Interessant. Womit haben Sie dort konkret gearbeitet?', 'Interesting. What exactly did you work with there? // İlginç. Orada tam olarak ne ile çalıştınız? // Zanimljivo. S čim ste tamo konkretno radili?'],
      ['Emre', 'Vor allem mit großen Wechselrichtern und Speichersystemen. Ich war für die Montage und die Abnahme verantwortlich.', 'Mainly with large inverters and storage systems. I was responsible for installation and final inspection. // Özellikle büyük inverterler ve depolama sistemleriyle. Montaj ve kabulden sorumluydum. // Prije svega s velikim inverterima i sistemima za skladištenje. Bio sam odgovoran za montažu i prijem.'],
      ['Frau Schmidt', 'Und was sind Ihre Schwächen?', 'And what are your weaknesses? // Peki zayıf yönleriniz neler? // A koje su vaše slabosti?'],
      ['Emre', 'Mein Deutsch ist noch nicht perfekt, besonders am Telefon. Aber ich arbeite daran: Ich mache gerade einen Berufssprachkurs.', 'My German isn\'t perfect yet, especially on the phone. But I\'m working on it: I\'m currently taking a job-related language course. // Almancam henüz mükemmel değil, özellikle telefonda. Ama bunun üzerinde çalışıyorum: Şu an mesleki bir dil kursuna gidiyorum. // Moj njemački još nije savršen, posebno telefonom. Ali radim na tome: trenutno pohađam stručni kurs jezika.'],
      ['Herr Weber', 'Das finde ich gut. Wir legen viel Wert darauf, dass man offen mit Schwächen umgeht.', 'I think that\'s good. We attach great importance to people dealing openly with weaknesses. // Bunu iyi buluyorum. Zayıf yönlerle açıkça başa çıkılmasına çok önem veriyoruz. // To smatram dobrim. Mnogo nam je važno da se otvoreno govori o slabostima.'],
      ['Frau Schmidt', 'Haben Sie noch Fragen an uns?', 'Do you have any questions for us? // Bize sormak istediğiniz bir şey var mı? // Imate li vi pitanja za nas?'],
      ['Emre', 'Ja. Wie sieht die Einarbeitung aus? Und mit wem würde ich im Team zusammenarbeiten?', 'Yes. What does the onboarding look like? And who would I work with in the team? // Evet. İşe alıştırma süreci nasıl? Ekipte kiminle çalışacağım? // Da. Kako izgleda uvođenje u posao? I s kim bih radio u timu?'],
    ]),
    x: [
      C('extended_listening', 'Warum hat sich Emre bei Rheintech beworben?', ['Er interessiert sich für die Solarprojekte auf Schuldächern.', 'Die Firma ist in der Nähe seiner Wohnung.', 'Er möchte mehr Geld verdienen.'], 0),
      C('extended_listening', 'Welche Schwäche nennt Emre?', ['Sein Deutsch am Telefon ist noch nicht perfekt.', 'Er ist oft unpünktlich.', 'Er arbeitet nicht gern im Team.'], 0),
      C('speaker_intention', 'Wie reagiert Herr Weber auf Emres Schwäche?', ['positiv', 'enttäuscht', 'ungeduldig'], 0),
      Z('listen_complete', 'Wir legen viel Wert ___, dass man offen mit Schwächen umgeht.', ['darauf'], null, { audio: 'Wir legen viel Wert darauf, dass man offen mit Schwächen umgeht.' }),
    ],
  },
  6: {
    i: 'Tell me about yourself: answering typical interview questions. // Bize kendinizden bahsedin: tipik görüşme sorularını cevaplamak. // Recite nešto o sebi: odgovori na tipična pitanja.',
    r: 'staerke schwaeche verantwortung sich-interessieren-fuer sich-freuen',
    d: dl('Erzählen Sie etwas über sich. // Bize biraz kendinizden bahsedin. // Recite nešto o sebi.', 'Amra in an interview for a position as ward manager. // Amra, servis sorumlusu pozisyonu için bir görüşmede. // Amra na razgovoru za mjesto glavne sestre odjela.', [
      ['Herr Becker', 'Frau Hodžić, erzählen Sie doch bitte etwas über sich.', 'Ms Hodžić, please tell us a bit about yourself. // Hodžić Hanım, lütfen bize biraz kendinizden bahsedin. // Gospođo Hodžić, recite nam nešto o sebi.'],
      ['Amra', 'Gern. Ich bin Krankenpflegerin und arbeite seit fünf Jahren auf einer internistischen Station in München. Davor habe ich sechs Jahre in Sarajevo gearbeitet.', 'Sure. I\'m a nurse and have been working on an internal medicine ward in Munich for five years. Before that I worked in Sarajevo for six years. // Tabii. Hemşireyim ve beş yıldır Münih\'te dahiliye servisinde çalışıyorum. Ondan önce altı yıl Saraybosna\'da çalıştım. // Rado. Medicinska sestra sam i već pet godina radim na internom odjelu u Münchenu. Prije toga sam šest godina radila u Sarajevu.'],
      ['Herr Becker', 'Warum möchten Sie Stationsleitung werden?', 'Why do you want to become ward manager? // Neden servis sorumlusu olmak istiyorsunuz? // Zašto želite postati glavna sestra odjela?'],
      ['Amra', 'Ich übernehme gern Verantwortung. In den letzten zwei Jahren habe ich neue Kolleginnen eingearbeitet, und dabei habe ich gemerkt, wie viel Spaß mir das macht.', 'I like taking on responsibility. In the last two years I\'ve trained new colleagues, and I noticed how much I enjoy it. // Sorumluluk almayı severim. Son iki yılda yeni meslektaşları işe alıştırdım ve bundan ne kadar keyif aldığımı fark ettim. // Rado preuzimam odgovornost. Posljednje dvije godine uvodila sam nove kolegice u posao i tada sam primijetila koliko u tome uživam.'],
      ['Herr Becker', 'Wie gehen Sie mit Konflikten im Team um?', 'How do you deal with conflicts in the team? // Ekipteki çatışmalarla nasıl başa çıkarsınız? // Kako se nosite s konfliktima u timu?'],
      ['Amra', 'Ich spreche sie früh an, und zwar unter vier Augen. Ich höre beiden Seiten zu und suche dann mit ihnen eine Lösung.', 'I address them early, in private. I listen to both sides and then look for a solution with them. // Onları erken ve baş başa konuşurum. İki tarafı da dinler, sonra onlarla birlikte çözüm ararım. // Rano ih otvorim, i to u četiri oka. Saslušam obje strane i onda s njima tražim rješenje.'],
      ['Herr Becker', 'Und worauf freuen Sie sich bei dieser Stelle am meisten?', 'And what are you most looking forward to in this position? // Peki bu pozisyonda en çok neyi bekliyorsunuz? // A čemu se u ovom poslu najviše radujete?'],
      ['Amra', 'Darauf, ein Team zu führen und neue Ideen für die Pflege umzusetzen.', 'To leading a team and implementing new ideas for nursing care. // Bir ekibi yönetmeyi ve bakım için yeni fikirleri hayata geçirmeyi. // Vođenju tima i provođenju novih ideja u njezi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie lange arbeitet Amra schon in München?', ['fünf Jahre', 'sechs Jahre', 'zwei Jahre'], 0),
      C('dialogue_comprehension', 'Wie löst Amra Konflikte?', ['Sie spricht früh und unter vier Augen mit beiden Seiten.', 'Sie wartet, bis der Konflikt vorbei ist.', 'Sie informiert sofort den Chef.'], 0),
      R('guided_conversation', 'Answer the interviewer\'s questions. // Görüşmecinin sorularını cevaplayın. // Odgovorite na pitanja.', [
        ['Personalerin', 'Was sind Ihre größten Stärken?', 'What are your greatest strengths? // En büyük güçlü yönleriniz neler? // Koje su vaše najveće prednosti?'],
        LT(['Ich bin sehr zuverlässig. In meiner letzten Firma habe ich zum Beispiel nie eine Frist verpasst.', 'Ich habe keine Stärken.', 'Stärken? Das weiß ich nicht.'], 0),
        ['Personalerin', 'Und wo sehen Sie sich in fünf Jahren?', 'And where do you see yourself in five years? // Beş yıl sonra kendinizi nerede görüyorsunuz? // A gdje se vidite za pet godina?'],
        LT(['Ich würde gern mehr Verantwortung übernehmen, vielleicht als Teamleiter.', 'Im Urlaub.', 'Das ist mir egal.'], 0),
        ['Personalerin', 'Worauf legen Sie bei einem Arbeitgeber Wert?', 'What is important to you in an employer? // Bir işverende neye önem verirsiniz? // Šta vam je važno kod poslodavca?'],
        LT(['Darauf, dass man sich weiterbilden kann und das Team gut zusammenarbeitet.', 'Auf es, dass das Gehalt hoch ist.', 'Worauf, dass ich Urlaub habe.'], 0),
      ]),
    ],
  },
  7: {
    i: 'Asking your own good questions at the end of an interview. // Görüşmenin sonunda kendi iyi sorularınızı sormak. // Postavljanje vlastitih dobrih pitanja na kraju razgovora.',
    v: [n('Einarbeitung', 'f', 'die Einarbeitungen', 'induction|onboarding // işe alıştırma // uvođenje u posao'), n('Probezeit', 'f', 'die Probezeiten', 'probation period // deneme süresi // probni rad'), n('Homeoffice', 'n', '(kein Plural)', 'working from home // evden çalışma // rad od kuće')],
    r: 'team weiterbildung gehalt',
    s: [
      s('Wie lange dauert die Probezeit?', 'How long is the probation period? // Deneme süresi ne kadar? // Koliko traje probni rad?', 'Probezeit'),
      s('Gibt es die Möglichkeit, teilweise im Homeoffice zu arbeiten?', 'Is it possible to work partly from home? // Kısmen evden çalışma imkânı var mı? // Postoji li mogućnost djelimičnog rada od kuće?', 'Homeoffice'),
      s('Wie sieht ein typischer Arbeitstag bei Ihnen aus?', 'What does a typical working day look like at your company? // Sizde tipik bir iş günü nasıl geçer? // Kako kod vas izgleda tipičan radni dan?', 'typischer Arbeitstag'),
    ],
    x: [
      C('appropriate_response', 'Which question is NOT a good idea at the end of an interview? // Görüşmenin sonunda hangi soru iyi bir fikir DEĞİL? // Koje pitanje NIJE dobra ideja na kraju razgovora?', ['Wie viele Tage kann ich krank sein, ohne dass es auffällt?', 'Wie sieht die Einarbeitung aus?', 'Welche Weiterbildungen bieten Sie an?'], 0),
      P('spoken_dialogue', { q: 'Haben Sie noch Fragen an uns?', model: 'Ja, gern. Wie sieht die Einarbeitung in den ersten Wochen aus? Und gibt es die Möglichkeit, an Weiterbildungen teilzunehmen?' }),
      P('answer_spoken_question', { q: 'Wann könnten Sie bei uns anfangen?', model: 'Meine Kündigungsfrist beträgt einen Monat. Ich könnte also ab dem ersten April anfangen.' }),
      I('sentence_transformation', 'Höfliche indirekte Frage: Wie lange dauert die Probezeit? → Darf ich fragen, …', ['Darf ich fragen, wie lange die Probezeit dauert?']),
    ],
  },
  8: {
    i: 'Dress code, small talk and the first impression. // Kıyafet kuralları, sohbet ve ilk izlenim. // Pravila oblačenja, ćaskanje i prvi utisak.',
    v: [n('Händedruck', 'm', 'die Händedrücke', 'handshake // tokalaşma // rukovanje'), n('Blickkontakt', 'm', '(kein Plural)', 'eye contact // göz teması // kontakt očima'), n('Smalltalk', 'm', '(kein Plural)', 'small talk // ufak sohbet // ćaskanje')],
    r: 'eindruck puenktlich',
    rd: rd('Kleidung und erster Eindruck', 'culture', `
In Deutschland, Österreich und der Schweiz ist der erste Eindruck im Vorstellungsgespräch wichtig, aber man muss sich nicht verkleiden. Die Faustregel lautet: eine Stufe eleganter als die Leute, die dort jeden Tag arbeiten. In einer IT-Firma reichen oft eine gute Hose und ein Hemd, in einer Bank oder Kanzlei erwartet man eher Anzug oder Kostüm.

Zur Begrüßung gibt man sich normalerweise die Hand – kurz und fest – und schaut dem Gegenüber in die Augen. Seit der Corona-Zeit verzichten manche Firmen darauf; dann reicht ein freundliches Nicken. Man siezt sich und spricht die Personen mit „Frau" oder „Herr" und Nachnamen an, bis sie etwas anderes anbieten. In vielen Start-ups duzt man sich allerdings sofort.

Vor dem eigentlichen Gespräch gibt es oft ein bisschen Smalltalk: Haben Sie gut hergefunden? Möchten Sie etwas trinken? Hier sind kurze, positive Antworten ideal. Politik, Religion und Geld sind keine Smalltalk-Themen.

Viele Bewerber aus der Türkei oder vom Balkan sind überrascht, wie direkt deutsche Personaler fragen – zum Beispiel nach Gehaltsvorstellungen. Das ist nicht unhöflich, sondern sachlich gemeint. Es ist gut, vorher eine realistische Zahl zu kennen.`,
      [['sich verkleiden', 'to dress up (in costume) // kılık değiştirmek // maskirati se'], ['die Faustregel', 'rule of thumb // genel kural // osnovno pravilo'], ['verzichten auf', 'to do without // vazgeçmek // odreći se'], ['siezen / duzen', 'to use Sie / du // "Sie" / "du" diye hitap etmek // persirati / biti na ti'], ['sachlich', 'matter-of-fact // nesnel, işe odaklı // činjenično, objektivno']],
      [
        q('specific_information', 'Was ist die Faustregel für die Kleidung?', ['eine Stufe eleganter als die Mitarbeitenden', 'immer Anzug und Krawatte', 'so locker wie möglich'], 0),
        TF('In allen deutschen Firmen duzt man sich sofort.', false),
        q('mc_comprehension', 'Welches Thema passt NICHT zum Smalltalk?', ['Politik', 'die Anreise', 'das Wetter'], 0),
        q('mc_comprehension', 'Wie ist die direkte Frage nach dem Gehalt gemeint?', ['sachlich', 'unhöflich', 'als Test für Humor'], 0),
      ]),
    c: 'Salary expectations ("Gehaltsvorstellung") are usually given as gross annual salary ("brutto im Jahr"), e.g. "Meine Gehaltsvorstellung liegt bei 48.000 Euro brutto im Jahr." In Austria salaries are often quoted per month, paid 14 times a year. // Maaş beklentisi genellikle yıllık brüt olarak belirtilir: "Meine Gehaltsvorstellung liegt bei 48.000 Euro brutto im Jahr." Avusturya\'da maaşlar çoğu zaman aylık olarak söylenir ve yılda 14 kez ödenir. // Očekivana plata ("Gehaltsvorstellung") obično se navodi kao bruto godišnje, npr. "Meine Gehaltsvorstellung liegt bei 48.000 Euro brutto im Jahr." U Austriji se plate često navode mjesečno i isplaćuju 14 puta godišnje.',
    x: [
      C('appropriate_response', 'Die Personalerin fragt: „Haben Sie gut hergefunden?" Was antworten Sie?', ['Ja, danke, ohne Probleme. Ich bin mit der S-Bahn gekommen.', 'Nein. Ihre Firma ist schrecklich schwer zu finden und das Navi ist kaputt und …', 'Was meinen Sie damit?'], 0),
      W('open_question', 'What makes a good first impression in your culture? Compare with Germany (50–70 words). // Kültürünüzde iyi bir ilk izlenimi ne sağlar? Almanya ile karşılaştırın (50–70 sözcük). // Šta u vašoj kulturi ostavlja dobar prvi utisak? Uporedite s Njemačkom (50–70 riječi).', 50, 70, ['grammar', 'vocabulary', 'task'],
        'In der Türkei ist Höflichkeit sehr wichtig. Man fragt zuerst nach der Familie oder bietet Tee an. In Deutschland ist das Gespräch sachlicher, und man kommt schneller zum Thema. In beiden Ländern sind Pünktlichkeit, gepflegte Kleidung und ein freundliches Lächeln wichtig.', []),
    ],
  },
  9: {
    i: 'A short thank-you email after the interview. // Görüşmeden sonra kısa bir teşekkür e-postası. // Kratak e-mail zahvale nakon razgovora.',
    r: 'vorstellungsgespraech eindruck einarbeitung',
    x: [
      W('formal_email', 'Write a short thank-you email (60–80 words) after your interview. Thank them, mention one thing from the conversation that you liked (use a da-compound, e.g. besonders darüber gefreut, dass …), and confirm your interest. // Görüşmenizden sonra kısa bir teşekkür e-postası yazın (60–80 sözcük). Teşekkür edin, görüşmede hoşunuza giden bir şeyden bahsedin (bir da-bileşiği kullanın) ve ilginizi teyit edin. // Napišite kratak e-mail zahvale (60–80 riječi) nakon razgovora. Zahvalite se, spomenite nešto iz razgovora što vam se dopalo (koristite spoj s da-) i potvrdite interes.', 60, 80, ['grammar', 'formality', 'task'],
        'Betreff: Vielen Dank für das Gespräch\n\nSehr geehrte Frau Schmidt,\nsehr geehrter Herr Weber,\n\nvielen Dank für das freundliche Gespräch heute Vormittag. Ich habe mich besonders darüber gefreut, dass ich Ihr Team und die Werkstatt kennenlernen durfte. Die Projekte mit den Schulen interessieren mich sehr, und ich könnte mir gut vorstellen, daran mitzuarbeiten.\n\nIch freue mich darauf, von Ihnen zu hören.\n\nMit freundlichen Grüßen\nEmre Kaya',
        ['thanks // teşekkür // zahvala', 'one concrete detail // somut bir ayrıntı // jedan konkretan detalj', 'a da-compound // bir da-bileşiği // spoj s da-', 'polite closing // kibar kapanış // ljubazan završetak']),
      Z('fill_blank', 'Ich freue mich ___, von Ihnen zu hören. Ich habe mich sehr ___ gefreut, dass Sie mir die Werkstatt gezeigt haben.', [['darauf', ['darauf', 'darüber', 'daran']], ['darüber', ['darüber', 'darauf', 'davon']]]),
    ],
  },
  10: {
    i: 'Review: the job interview, da- and wo-compounds. // Tekrar: iş görüşmesi, da- ve wo- bileşikleri. // Ponavljanje: razgovor za posao, spojevi s da- i wo-.',
    r: 'staerke schwaeche selbststaendig flexibel lernbereit verantwortung vorstellungsgespraech einarbeitung probezeit wert-legen-auf',
    x: [
      Z('multiple_blanks', '___ interessieren Sie sich besonders? – Für die Projektarbeit. ___ habe ich schon viel Erfahrung. Und ___ arbeiten Sie am liebsten zusammen? – Mit kreativen Menschen.', [['Wofür', ['Wofür', 'Für was', 'Für wen']], ['Damit', ['Damit', 'Womit', 'Mit es']], ['mit wem', ['mit wem', 'womit', 'damit']]]),
      I('sentence_transformation', 'Ersetzen Sie: Wir haben lange über das Gehalt gesprochen.', ['Wir haben lange darüber gesprochen.']),
      C('correct_sentence_selection', 'Which question is correct? // Hangi soru doğru? // Koje pitanje je tačno?', ['Woran arbeiten Sie gerade?', 'Wo arbeiten Sie gerade an?', 'An was arbeiten Sie gerade daran?'], 0),
      M('word_matching', [['die Probezeit', 'probation // deneme süresi // probni rad'], ['die Einarbeitung', 'onboarding // işe alıştırma // uvođenje u posao'], ['der Blickkontakt', 'eye contact // göz teması // kontakt očima'], ['die Schwäche', 'weakness // zayıf yön // slabost']]),
      P('answer_spoken_question', { q: 'Warum sollten wir gerade Sie einstellen?', model: 'Weil ich Erfahrung in genau diesem Bereich habe, zuverlässig bin und mich sehr darauf freue, in Ihrem Team zu arbeiten.' }),
    ],
  },
};
