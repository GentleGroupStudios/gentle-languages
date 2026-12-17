const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Asking for and giving advice. // Tavsiye istemek ve vermek. // Traženje i davanje savjeta.',
    v: [
      n('Rat', 'm', 'die Ratschläge', 'advice // tavsiye, öğüt // savjet'),
      n('Ratschlag', 'm', 'die Ratschläge', 'piece of advice // öğüt, tavsiye // savjet'),
      vb('raten', 'rät|riet|hat geraten', 'to advise|to guess // tavsiye etmek|tahmin etmek // savjetovati|pogađati'),
      vb('empfehlen', 'empfiehlt|empfahl|hat empfohlen', 'to recommend // önermek // preporučiti'),
      n('Sorge', 'f', 'die Sorgen', 'worry // endişe, dert // briga'),
      vb('sich Sorgen machen', 'macht sich Sorgen|machte sich Sorgen|hat sich Sorgen gemacht', 'to worry // endişelenmek // brinuti se', { id: 'sich-sorgen-machen' }),
      w('Was soll ich tun?', 'phrase', 'What should I do? // Ne yapmalıyım? // Šta da radim?', { id: 'was-soll-ich-tun' }),
      w('An deiner Stelle …', 'phrase', 'If I were you … // Senin yerinde olsam … // Da sam na tvom mjestu …', { id: 'an-deiner-stelle' }),
      w('ratlos', 'adjective', 'at a loss // çaresiz, ne yapacağını bilmeyen // bespomoćan, zbunjen'),
    ],
    r: 'problem helfen',
    s: [
      s('Kannst du mir einen Rat geben? Ich weiß nicht, was ich tun soll.', 'Can you give me some advice? I don\'t know what to do. // Bana bir tavsiye verebilir misin? Ne yapacağımı bilmiyorum. // Možeš li mi dati savjet? Ne znam šta da radim.', 'Rat'),
      s('Mein Arzt hat mir geraten, mehr Sport zu machen.', 'My doctor advised me to do more exercise. // Doktorum bana daha çok spor yapmamı tavsiye etti. // Doktor mi je savjetovao da se više bavim sportom.', 'geraten'),
      s('Mach dir keine Sorgen, das wird schon.', 'Don\'t worry, it\'ll be fine. // Merak etme, düzelir. // Ne brini, bit će dobro.', 'Sorgen'),
    ],
    x: [
      K('word_categorization', [['um Rat fragen', ['Was würdest du machen?', 'Was soll ich tun?', 'Hast du einen Tipp für mich?']], ['Rat geben', ['An deiner Stelle würde ich …', 'Du solltest …', 'Wie wäre es, wenn du …?']]]),
      M('word_matching', [['raten', 'to advise // tavsiye etmek // savjetovati'], ['empfehlen', 'to recommend // önermek // preporučiti'], ['die Sorge', 'worry // endişe // briga'], ['ratlos', 'at a loss // çaresiz // bespomoćan']]),
      C('vocabulary_in_context', 'Ich habe alles versucht und bin jetzt völlig ___.', ['ratlos', 'geraten', 'besorgt machen'], 0),
    ],
  },
  2: {
    i: 'Giving advice with sollte and würde. // sollte ve würde ile tavsiye vermek. // Davanje savjeta sa sollte i würde.',
    g: ['de-g-konjunktiv-ii-present', 'Polite advice uses Konjunktiv II: du solltest / Sie sollten + infinitive (Du solltest mehr schlafen). An deiner Stelle würde ich … / Ich an deiner Stelle würde … Questions: Wie wäre es, wenn du …? / Hättest du Lust, …? Könntest du nicht …? The forms: ich sollte, du solltest, er sollte, wir sollten, ihr solltet, sie sollten; würde + infinitive for most other verbs; hätte, wäre, könnte as one word. // Kibar tavsiye Konjunktiv II ile verilir: du solltest / Sie sollten + mastar (Du solltest mehr schlafen). An deiner Stelle würde ich … Sorular: Wie wäre es, wenn du …? Könntest du nicht …? Çekim: ich sollte, du solltest, er sollte …; çoğu fiil için würde + mastar; hätte, wäre, könnte tek sözcük. // Uljudan savjet daje se konjunktivom II: du solltest / Sie sollten + infinitiv (Du solltest mehr schlafen). An deiner Stelle würde ich … Pitanja: Wie wäre es, wenn du …? Könntest du nicht …? Oblici: ich sollte, du solltest, er sollte …; würde + infinitiv za većinu glagola; hätte, wäre, könnte kao jedna riječ.',
      [['An deiner Stelle würde ich mit dem Chef sprechen.', 'If I were you, I would talk to the boss. // Senin yerinde olsam şefle konuşurdum. // Na tvom mjestu razgovarao bih sa šefom.']]],
    r: 'an-deiner-stelle raten',
    s: [
      s('Du solltest mehr schlafen.', 'You should sleep more. // Daha çok uyumalısın. // Trebao bi više spavati.', 'solltest'),
      s('An Ihrer Stelle würde ich einen Anwalt fragen.', 'If I were you, I would ask a lawyer. // Sizin yerinizde olsam bir avukata sorardım. // Na vašem mjestu pitao bih advokata.', 'würde'),
      s('Wie wäre es, wenn du einen Deutschkurs am Abend machst?', 'How about doing an evening German course? // Akşam Almanca kursuna gitsen nasıl olur? // Kako bi bilo da pohađaš večernji kurs njemačkog?', 'wäre'),
    ],
    x: [
      Z('verb_conjugation', 'Ihr ___ (sollen) früher losfahren. Sie ___ (sollen) einen Termin machen, Herr Yılmaz.', [['solltet'], ['sollten']]),
      I('sentence_transformation', 'Geben Sie einen Rat mit „An deiner Stelle": Ich bin immer müde.', ['An deiner Stelle würde ich früher ins Bett gehen.', 'An deiner Stelle würde ich mehr schlafen.', 'An deiner Stelle würde ich zum Arzt gehen.']),
      C('appropriate_response', 'Ihr Freund sagt: „Ich finde keine Wohnung." Welcher Rat ist höflich?', ['Du könntest doch mal bei einer Wohnungsgenossenschaft fragen.', 'Such halt besser!', 'Das ist dein Problem.'], 0),
      Z('fill_blank', 'Wie ___ es, wenn wir zusammen lernen? Du ___ auch die Lehrerin fragen.', [['wäre', ['wäre', 'würde', 'hätte']], ['könntest', ['könntest', 'kannst sollen', 'würdest']]]),
    ],
  },
  3: {
    i: 'An advice column in a magazine. // Bir dergide tavsiye köşesi. // Rubrika savjeta u časopisu.',
    g: ['de-g-konjunktiv-ii-present', 'The column answer is full of Konjunktiv II: Sie sollten …, Ich würde …, Es wäre gut, wenn …, Vielleicht könnten Sie … // Köşe yazısı cevabı Konjunktiv II ile dolu: Sie sollten …, Ich würde …, Es wäre gut, wenn … // Odgovor u rubrici pun je konjunktiva II: Sie sollten …, Ich würde …, Es wäre gut, wenn …',
      [['Es wäre gut, wenn Sie offen mit Ihrer Schwiegermutter sprechen.', 'It would be good if you spoke openly to your mother-in-law. // Kayınvalidenizle açıkça konuşmanız iyi olurdu. // Bilo bi dobro da otvoreno razgovarate sa svekrvom.']]],
    v: [n('Schwiegermutter', 'f', 'die Schwiegermütter', 'mother-in-law // kayınvalide // svekrva|punica'), vb('sich einmischen', 'mischt sich ein|mischte sich ein|hat sich eingemischt', 'to interfere // karışmak // miješati se')],
    r: 'rat ratschlag sorge',
    rd: rd('Die Ratgeberkolumne', 'message', `
Liebe Frau Dr. Sommer,

seit unser Sohn Emir vor einem Jahr geboren wurde, wohnt meine Schwiegermutter praktisch bei uns. Sie kommt jeden Tag um acht und geht erst abends. Natürlich hilft sie viel, und ich bin ihr dankbar. Aber sie mischt sich in alles ein: wie ich koche, wie ich Emir anziehe, wann er schlafen soll. Mein Mann sagt, ich solle mich nicht so anstellen – in seiner Familie sei das normal. Ich fühle mich in meiner eigenen Wohnung nicht mehr zu Hause. Was soll ich tun?

Amina, 29, Dortmund

Liebe Amina,

Ihre Situation kennen viele junge Mütter – egal ob aus der Türkei, Bosnien oder Bayern. Großeltern meinen es meistens gut, und ihre Hilfe ist viel wert. Trotzdem haben Sie das Recht auf Ihren eigenen Raum.

Zuerst sollten Sie mit Ihrem Mann sprechen – in Ruhe und ohne Vorwürfe. Erklären Sie ihm, wie Sie sich fühlen. Es wäre wichtig, dass er Sie unterstützt, denn es ist seine Mutter.

Dann würde ich an Ihrer Stelle gemeinsam mit Ihrem Mann einen Vorschlag machen: Vielleicht könnte die Oma an drei festen Tagen pro Woche kommen? So hätte sie weiter Kontakt zu ihrem Enkel, und Sie hätten Zeit für sich.

Und zum Schluss: Bedanken Sie sich ruhig auch einmal deutlich für ihre Hilfe. Wer sich geschätzt fühlt, kann Kritik leichter annehmen.

Alles Gute!
Ihre Dr. Sommer`,
      [['sich anstellen', 'to make a fuss // abartmak, nazlanmak // praviti se važan, cifrati se'], ['der Vorwurf', 'reproach // suçlama, sitem // prigovor'], ['unterstützen', 'to support // desteklemek // podržati'], ['schätzen', 'to value // takdir etmek // cijeniti']],
      [
        q('main_idea', 'Was ist Aminas Problem?', ['Ihre Schwiegermutter ist jeden Tag da und mischt sich ein.', 'Ihr Sohn schläft schlecht.', 'Ihr Mann arbeitet zu viel.'], 0),
        q('specific_information', 'Mit wem soll Amina zuerst sprechen?', ['mit ihrem Mann', 'mit der Schwiegermutter', 'mit einer Psychologin'], 0),
        q('mc_comprehension', 'Welchen Kompromiss schlägt Dr. Sommer vor?', ['Die Oma kommt an drei festen Tagen pro Woche.', 'Die Oma kommt nie mehr.', 'Amina zieht zur Schwiegermutter.'], 0),
        TF('Dr. Sommer meint, dass die Hilfe der Großeltern nichts wert ist.', false),
      ]),
    x: [
      Z('multiple_blanks', 'Zuerst ___ Sie mit Ihrem Mann sprechen. Es ___ wichtig, dass er Sie unterstützt. Vielleicht ___ die Oma an drei Tagen kommen.', [['sollten', ['sollten', 'sollen', 'solltet']], ['wäre', ['wäre', 'war', 'würde']], ['könnte', ['könnte', 'konnte', 'kann']]]),
      W('open_question', 'Do you agree with Dr. Sommer? What else would you advise Amina? (50–70 words) // Dr. Sommer\'e katılıyor musunuz? Amina\'ya başka ne tavsiye ederdiniz? (50–70 sözcük) // Slažete li se s dr. Sommer? Šta biste još savjetovali Amini? (50–70 riječi)', 50, 70, ['grammar', 'task'],
        'Ich finde die Ratschläge gut, besonders das Gespräch mit dem Mann. Ich würde Amina außerdem raten, manchmal mit dem Baby allein spazieren zu gehen oder Freundinnen zu treffen. Sie könnte auch einen Eltern-Kind-Kurs besuchen. Dort lernt sie andere Mütter kennen, die vielleicht ähnliche Probleme haben.', []),
    ],
  },
  4: {
    i: 'I have a problem with my neighbour. // Komşumla sorunum var. // Imam problem s komšijom.',
    g: ['de-g-konjunktiv-ii-present', 'Notice how the friend gives advice politely: Ich würde …, Du könntest …, Hättest du …? // Arkadaşın nasıl kibarca tavsiye verdiğine dikkat edin: Ich würde …, Du könntest …, Hättest du …? // Primijetite kako prijatelj uljudno savjetuje: Ich würde …, Du könntest …, Hättest du …?',
      [['Du könntest ihm einen netten Zettel schreiben.', 'You could write him a nice note. // Ona kibar bir not yazabilirsin. // Mogao bi mu napisati ljubaznu poruku.']]],
    v: [n('Hausordnung', 'f', 'die Hausordnungen', 'house rules // bina yönetmeliği // kućni red'), n('Ruhezeit', 'f', 'die Ruhezeiten', 'quiet hours // sessizlik saatleri // vrijeme mira')],
    r: 'nachbar laerm sich-beschweren',
    d: dl('Ich habe Ärger mit dem Nachbarn. // Komşuyla başım dertte. // Imam problem s komšijom.', 'Kerem tells his friend Ivana about his neighbour. // Kerem, arkadaşı Ivana\'ya komşusunu anlatıyor. // Kerem priča prijateljici Ivani o komšiji.', [
      ['Kerem', 'Ich bin total fertig. Der Nachbar über mir hört jede Nacht bis zwei Uhr laute Musik.', 'I\'m completely exhausted. The neighbour above me plays loud music every night until two. // Bittim. Üst kattaki komşu her gece saat ikiye kadar yüksek sesle müzik dinliyor. // Potpuno sam iscrpljen. Komšija iznad mene svaku noć do dva sluša glasnu muziku.'],
      ['Ivana', 'Oh nein. Hast du schon mit dem Nachbarn gesprochen?', 'Oh no. Have you talked to the neighbour yet? // Olamaz. Komşuyla konuştun mu? // O ne. Jesi li već razgovarao s komšijom?'],
      ['Kerem', 'Nein, ich kenne ihn gar nicht. Ich habe nur einmal an die Decke geklopft.', 'No, I don\'t know him at all. I only knocked on the ceiling once. // Hayır, onu hiç tanımıyorum. Sadece bir kez tavana vurdum. // Ne, uopšte ga ne poznajem. Samo sam jednom lupio u plafon.'],
      ['Ivana', 'An deiner Stelle würde ich einfach mal klingeln – aber tagsüber, wenn du ruhig bist. Vielleicht weiß er gar nicht, wie hellhörig das Haus ist.', 'If I were you I\'d just ring his bell – but during the day, when you\'re calm. Maybe he doesn\'t know how thin the walls are. // Senin yerinde olsam bir zili çalardım – ama gündüz, sakinken. Belki evin ne kadar ses geçirdiğini bilmiyordur. // Na tvom mjestu jednostavno bih pozvonio – ali danju, kad si smiren. Možda on ni ne zna koliko se sve čuje u zgradi.'],
      ['Kerem', 'Und wenn er unfreundlich ist?', 'And if he\'s unfriendly? // Ya kaba davranırsa? // A ako bude neljubazan?'],
      ['Ivana', 'Dann könntest du der Hausverwaltung schreiben. In der Hausordnung steht bestimmt, dass ab 22 Uhr Ruhezeit ist.', 'Then you could write to the property management. The house rules surely say that quiet hours start at 10 pm. // O zaman yönetim şirketine yazabilirsin. Bina yönetmeliğinde saat 22\'den sonra sessizlik saati olduğu kesin yazıyordur. // Onda bi mogao pisati upravi zgrade. U kućnom redu sigurno piše da je od 22 sata vrijeme mira.'],
      ['Kerem', 'Stimmt. Und was wäre, wenn ich ihm Ohrstöpsel schenke? (lacht)', 'True. And what if I gave him earplugs? (laughs) // Doğru. Ona kulak tıkacı hediye etsem nasıl olur? (güler) // Tačno. A šta ako mu poklonim čepiće za uši? (smije se)'],
      ['Ivana', 'Ich glaube, die solltest du lieber selbst benutzen!', 'I think you\'d better use them yourself! // Bence onları kendin kullansan daha iyi! // Mislim da bi ih radije ti trebao koristiti!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was rät Ivana zuerst?', ['tagsüber beim Nachbarn klingeln', 'sofort die Polizei rufen', 'umziehen'], 0),
      C('dialogue_comprehension', 'Was ist der zweite Schritt, wenn der Nachbar unfreundlich ist?', ['der Hausverwaltung schreiben', 'laute Musik zurück spielen', 'nichts tun'], 0),
      R('guided_conversation', 'A friend has a problem. Give advice. // Bir arkadaşınızın sorunu var. Tavsiye verin. // Prijatelj ima problem. Dajte savjet.', [
        ['Freundin', 'Mein Kollege nimmt sich immer mein Essen aus dem Kühlschrank im Büro!', 'My colleague always takes my food from the office fridge! // İş arkadaşım ofisteki buzdolabından hep yemeğimi alıyor! // Kolega mi stalno uzima hranu iz frižidera u kancelariji!'],
        LT(['Echt? An deiner Stelle würde ich ihn direkt darauf ansprechen.', 'Echt? Du würdest ihn sprechen sollen.', 'Iss doch einfach nichts.'], 0),
        ['Freundin', 'Und wenn er sagt, dass er es nicht war?', 'And if he says it wasn\'t him? // Ya o değildim derse? // A ako kaže da to nije bio on?'],
        LT(['Dann könntest du deinen Namen auf die Dose schreiben.', 'Dann kannst du hättest Namen.', 'Dann ist es egal.'], 0),
      ]),
    ],
  },
  5: {
    i: 'n-declension: der Kollege – den Kollegen. // n-çekimi: der Kollege – den Kollegen. // n-deklinacija: der Kollege – den Kollegen.',
    g: ['de-g-n-declension', 'Some masculine nouns add -(e)n in all cases except nominative singular: der Kollege → den/dem/des Kollegen; der Nachbar → den Nachbarn; der Mensch → den Menschen; der Student → den Studenten; der Herr → den Herrn (pl. die Herren). They are mostly people and animals ending in -e (Junge, Kunde, Löwe) or with foreign endings -ent, -ant, -ist, -at, -oge (Präsident, Praktikant, Journalist, Soldat, Psychologe). Special: der Name → des Namens. // Bazı eril isimler yalın tekil dışındaki tüm hâllerde -(e)n alır: der Kollege → den/dem/des Kollegen; der Nachbar → den Nachbarn; der Mensch → den Menschen; der Herr → den Herrn. Çoğu -e ile biten kişi ve hayvanlardır (Junge, Kunde, Löwe) ya da -ent, -ant, -ist, -at, -oge yabancı ekleriyle (Präsident, Praktikant, Journalist, Psychologe). Özel: der Name → des Namens. // Neke imenice muškog roda dobijaju -(e)n u svim padežima osim nominativa jednine: der Kollege → den/dem/des Kollegen; der Nachbar → den Nachbarn; der Mensch → den Menschen; der Herr → den Herrn. To su uglavnom osobe i životinje na -e (Junge, Kunde, Löwe) ili sa stranim nastavcima -ent, -ant, -ist, -at, -oge (Präsident, Praktikant, Journalist, Psychologe). Posebno: der Name → des Namens.',
      [['Ich habe den Nachbarn gestern im Treppenhaus getroffen.', 'I met the neighbour in the stairwell yesterday. // Komşuyla dün merdivende karşılaştım. // Juče sam sreo komšiju na stepeništu.']]],
    v: [n('Kunde', 'm', 'die Kunden', 'customer // müşteri // kupac|klijent', { f: 'Kundin' }), n('Praktikant', 'm', 'die Praktikanten', 'intern // stajyer // pripravnik', { f: 'Praktikantin' }), n('Psychologe', 'm', 'die Psychologen', 'psychologist // psikolog // psiholog', { f: 'Psychologin' })],
    r: 'kollege nachbar mensch',
    s: [
      s('Ich frage den Nachbarn, ob er mir helfen kann.', 'I\'ll ask the neighbour whether he can help me. // Komşuya bana yardım edip edemeyeceğini soracağım. // Pitat ću komšiju može li mi pomoći.', 'Nachbarn'),
      s('Kannst du dem neuen Praktikanten das Büro zeigen?', 'Can you show the new intern the office? // Yeni stajyere ofisi gösterebilir misin? // Možeš li novom pripravniku pokazati kancelariju?', 'Praktikanten'),
      s('Sehr geehrter Herr Novak, vielen Dank für Ihren Brief.', 'Dear Mr Novak, thank you very much for your letter. // Sayın Bay Novak, mektubunuz için çok teşekkürler. // Poštovani gospodine Novak, hvala vam na pismu.', 'Herr'),
    ],
    x: [
      Z('multiple_blanks', 'Ich habe den Kolleg___ um Rat gefragt. Wir haben dem Kund___ einen Gutschein gegeben. Kennst du den Herr___ dort?', [['en'], ['en'], ['n']]),
      K('word_categorization', [['n-Deklination', ['der Kollege', 'der Student', 'der Junge', 'der Journalist']], ['normale Deklination', ['der Lehrer', 'der Freund', 'der Arzt', 'der Vater']]]),
      C('case_selection', 'Ich habe gestern mit dem ___ telefoniert.', ['Psychologen', 'Psychologe', 'Psychologes'], 0),
      I('grammar_correction', 'Korrigieren Sie: Wir haben einen neuen Praktikant und einen neuen Kollege.', ['Wir haben einen neuen Praktikanten und einen neuen Kollegen.']),
    ],
  },
  6: {
    i: 'At a counselling hotline. // Bir danışma hattında. // Na savjetodavnoj liniji.',
    g: ['de-g-n-declension', 'Listen for n-declension nouns: den Jungen, mit dem Kollegen, einen Menschen. // n-çekimli isimlere dikkat edin: den Jungen, mit dem Kollegen, einen Menschen. // Obratite pažnju na imenice n-deklinacije: den Jungen, mit dem Kollegen, einen Menschen.',
      [['Ich mache mir Sorgen um den Jungen.', 'I\'m worried about the boy. // Çocuk için endişeleniyorum. // Brinem se za dječaka.']]],
    v: [n('Sorgentelefon', 'n', 'die Sorgentelefone', 'helpline // danışma/destek hattı // linija za pomoć'), w('anonym', 'adjective', 'anonymous // anonim // anoniman')],
    r: 'sorge rat sich-sorgen-machen kollege',
    d: dl('Am Sorgentelefon // Destek hattında // Na liniji za pomoć', 'A mother calls a parents\' helpline. // Bir anne ebeveyn destek hattını arıyor. // Majka zove liniju za pomoć roditeljima.', [
      ['Beraterin', 'Elterntelefon, guten Abend. Sie können hier anonym sprechen. Was bedrückt Sie?', 'Parents\' helpline, good evening. You can speak anonymously here. What\'s troubling you? // Ebeveyn hattı, iyi akşamlar. Burada anonim konuşabilirsiniz. Sizi ne üzüyor? // Linija za roditelje, dobro veče. Ovdje možete razgovarati anonimno. Šta vas muči?'],
      ['Mutter', 'Guten Abend. Es geht um meinen Sohn, er ist vierzehn. Seit ein paar Wochen redet er kaum noch mit uns und sitzt nur in seinem Zimmer.', 'Good evening. It\'s about my son, he\'s fourteen. For a few weeks he has hardly talked to us and just sits in his room. // İyi akşamlar. Oğlumla ilgili, on dört yaşında. Birkaç haftadır bizimle neredeyse hiç konuşmuyor ve sadece odasında oturuyor. // Dobro veče. Radi se o mom sinu, ima četrnaest godina. Već nekoliko sedmica skoro ne razgovara s nama i samo sjedi u sobi.'],
      ['Beraterin', 'Das ist in dem Alter nicht ungewöhnlich. Gibt es noch etwas, was Ihnen Sorgen macht?', 'That\'s not unusual at that age. Is there anything else that worries you? // Bu yaşta bu olağandışı değil. Sizi endişelendiren başka bir şey var mı? // To nije neobično u tim godinama. Ima li još nešto što vas brine?'],
      ['Mutter', 'Ja. Seine Lehrerin hat angerufen. Ein anderer Junge aus der Klasse soll ihn im Internet beleidigt haben. Mein Sohn will aber nicht darüber sprechen.', 'Yes. His teacher called. Another boy from his class supposedly insulted him online. But my son doesn\'t want to talk about it. // Evet. Öğretmeni aradı. Sınıftan başka bir çocuk onu internette aşağılamış olabilir. Ama oğlum bunun hakkında konuşmak istemiyor. // Da. Zvala je njegova učiteljica. Navodno ga je drugi dječak iz razreda vrijeđao na internetu. Ali sin ne želi o tome razgovarati.'],
      ['Beraterin', 'Ich verstehe, dass Sie sich Sorgen um den Jungen machen. Sie sollten ihn nicht unter Druck setzen. Zeigen Sie ihm einfach, dass Sie da sind. Vielleicht könnte auch der Vater mal etwas mit ihm allein unternehmen?', 'I understand that you\'re worried about the boy. You shouldn\'t put him under pressure. Just show him that you\'re there. Maybe his father could do something alone with him? // Çocuk için endişelendiğinizi anlıyorum. Onu baskı altına almamalısınız. Sadece yanında olduğunuzu gösterin. Belki babası da onunla baş başa bir şey yapabilir? // Razumijem da se brinete za dječaka. Ne biste ga trebali pritiskati. Samo mu pokažite da ste tu. Možda bi i otac mogao nešto sam s njim raditi?'],
      ['Mutter', 'Das ist eine gute Idee. Und was ist mit der Schule?', 'That\'s a good idea. And what about the school? // Bu iyi bir fikir. Peki ya okul? // To je dobra ideja. A šta je sa školom?'],
      ['Beraterin', 'Ich würde mit der Lehrerin und dem Schulpsychologen sprechen. Die meisten Schulen haben Erfahrung mit Cybermobbing. Und wenn Sie wollen, können Sie uns jederzeit wieder anrufen.', 'I would talk to the teacher and the school psychologist. Most schools have experience with cyberbullying. And if you like, you can call us again any time. // Öğretmen ve okul psikoloğuyla konuşurdum. Çoğu okulun siber zorbalıkla ilgili deneyimi var. İsterseniz bizi istediğiniz zaman tekrar arayabilirsiniz. // Ja bih razgovarala s učiteljicom i školskim psihologom. Većina škola ima iskustva sa sajber-nasiljem. A ako želite, možete nas ponovo nazvati u bilo koje vrijeme.'],
    ]),
    x: [
      C('extended_listening', 'Warum ruft die Mutter an?', ['Ihr Sohn zieht sich zurück und wird vielleicht online gemobbt.', 'Ihr Sohn hat schlechte Noten.', 'Ihr Sohn will von zu Hause weg.'], 0),
      C('extended_listening', 'Was rät die Beraterin NICHT?', ['den Sohn zum Reden zwingen', 'mit der Lehrerin sprechen', 'dem Sohn zeigen, dass sie da ist'], 0),
      Z('listen_complete', 'Ich würde mit der Lehrerin und dem ___ sprechen.', ['Schulpsychologen'], null, { audio: 'Ich würde mit der Lehrerin und dem Schulpsychologen sprechen.' }),
      C('speaker_intention', 'Warum sagt die Beraterin „Das ist in dem Alter nicht ungewöhnlich"?', ['um die Mutter zu beruhigen', 'um das Gespräch zu beenden', 'um die Mutter zu kritisieren'], 0),
    ],
  },
  7: {
    i: 'What would you do? Discussing dilemmas. // Sen ne yapardın? İkilemleri tartışmak. // Šta bi ti uradio? Razgovor o dilemama.',
    g: ['de-g-konjunktiv-ii-present', 'For hypothetical situations: Wenn ich …, würde ich … / Was würdest du machen, wenn …? Ich würde … / Ich hätte Angst. / Das wäre mir peinlich. // Varsayımsal durumlar için: Wenn ich …, würde ich … / Was würdest du machen, wenn …? Ich hätte Angst. / Das wäre mir peinlich. // Za hipotetičke situacije: Wenn ich …, würde ich … / Was würdest du machen, wenn …? Ich hätte Angst. / Das wäre mir peinlich.',
      [['Was würdest du machen, wenn du 100 Euro auf der Straße finden würdest?', 'What would you do if you found 100 euros in the street? // Sokakta 100 Euro bulsan ne yapardın? // Šta bi uradio kad bi našao 100 eura na ulici?']]],
    v: [n('Dilemma', 'n', 'die Dilemmas', 'dilemma // ikilem // dilema'), w('peinlich', 'adjective', 'embarrassing // utandırıcı // neugodan')],
    r: 'an-deiner-stelle raten',
    x: [
      P('answer_spoken_question', { q: 'Was würden Sie machen, wenn Ihr bester Freund Sie um 2000 Euro bitten würde?', model: 'Das wäre schwierig. Ich würde ihn zuerst fragen, wofür er das Geld braucht. Wenn es wirklich wichtig wäre, würde ich ihm vielleicht 1000 Euro leihen.' }),
      P('answer_spoken_question', { q: 'Was würden Sie tun, wenn Sie sehen würden, dass ein Kollege etwas aus dem Büro mitnimmt?', model: 'Ich würde zuerst mit ihm selbst sprechen. Vielleicht gibt es eine Erklärung. Wenn er es wieder tun würde, würde ich mit der Chefin reden.' }),
      R('free_conversation', 'Discuss with a partner: You get a great job offer in another city, but your family wants to stay. What would you do? // Bir partnerle tartışın: Başka bir şehirde harika bir iş teklifi alıyorsunuz ama aileniz kalmak istiyor. Ne yapardınız? // Razgovarajte s partnerom: dobijete odličnu ponudu za posao u drugom gradu, ali porodica želi ostati. Šta biste uradili?', [
        ['Partner', 'Stell dir vor, du bekommst einen Traumjob in Hamburg, aber deine Familie will in München bleiben. Was würdest du machen?', 'Imagine you get a dream job in Hamburg but your family wants to stay in Munich. What would you do? // Düşün ki Hamburg\'da rüya gibi bir iş buluyorsun ama ailen Münih\'te kalmak istiyor. Ne yapardın? // Zamisli da dobiješ posao iz snova u Hamburgu, ali porodica želi ostati u Münchenu. Šta bi uradio?'],
        LT(['Ich würde zuerst fragen, ob ich teilweise im Homeoffice arbeiten könnte.', 'Ich würde gehen, egal.', 'Hamburg ist im Norden.'], 0),
        ['Partner', 'Und wenn das nicht geht?', 'And if that\'s not possible? // Ya bu mümkün değilse? // A ako to ne ide?'],
        LT(['Dann würde ich wahrscheinlich bleiben. Die Familie wäre mir wichtiger.', 'Dann würde ich wäre gehen.', 'Dann nicht.'], 0),
      ]),
    ],
  },
  8: {
    i: 'Giving advice – direct or indirect? // Tavsiye vermek – doğrudan mı dolaylı mı? // Davanje savjeta – direktno ili indirektno?',
    v: [w('ungefragt', 'adjective', 'unasked|unsolicited // sorulmadan // nepitano')],
    r: 'rat ratschlag direkt indirekt',
    rd: rd('Ratschläge geben – aber wie?', 'culture', `
„Ratschläge sind auch Schläge" – dieses deutsche Sprichwort zeigt, dass gut gemeinte Tipps nicht immer gut ankommen. Besonders ungefragte Ratschläge können verletzen.

In Deutschland gilt es als höflich, nur dann einen Rat zu geben, wenn man gefragt wird. Unter Freunden ist man dann aber oft recht direkt: „Du solltest dich wirklich mal beim Arzt melden." Im Beruf und gegenüber Fremden verwendet man lieber den Konjunktiv: „Wäre es nicht vielleicht besser, wenn …?" oder „Ich würde vorschlagen, dass …".

In vielen türkischen und bosnischen Familien ist es dagegen normal, dass Ältere Jüngeren Ratschläge geben – auch ungefragt. Die Tante kommentiert die Frisur, der Onkel die Berufswahl, und die Nachbarin weiß, wie man ein Baby richtig anzieht. Das ist meistens nicht böse gemeint, sondern zeigt: Ich kümmere mich um dich.

Für junge Menschen, die zwischen zwei Kulturen leben, kann das zu Konflikten führen. „Meine deutschen Freundinnen finden es seltsam, dass meine Oma mir sagt, wen ich heiraten soll", erzählt Selin (24) aus Stuttgart. „Aber ich weiß, dass sie mich liebt. Ich höre zu, nicke – und mache dann, was ich will."

Kommunikationstrainer raten: Bevor Sie einen Rat geben, fragen Sie: „Möchtest du meine Meinung hören?" Und wenn Sie einen ungefragten Rat bekommen: „Danke, ich denke darüber nach" ist meistens eine gute Antwort.`,
      [['das Sprichwort', 'proverb // atasözü // poslovica'], ['gut ankommen', 'to be well received // iyi karşılanmak // biti dobro prihvaćen'], ['sich kümmern um', 'to take care of // ilgilenmek // brinuti se o'], ['seltsam', 'strange // tuhaf // čudno'], ['nicken', 'to nod // başını sallamak // klimati glavom']],
      [
        q('mc_comprehension', 'Was bedeutet das Sprichwort „Ratschläge sind auch Schläge"?', ['Ratschläge können verletzen.', 'Man sollte immer Ratschläge geben.', 'Ratschläge sind lustig.'], 0),
        q('specific_information', 'Wie gibt man im Beruf in Deutschland eher Ratschläge?', ['mit dem Konjunktiv, indirekt', 'sehr direkt und laut', 'gar nicht'], 0),
        TF('Selin macht immer genau das, was ihre Oma sagt.', false),
        q('main_idea', 'Was empfehlen Kommunikationstrainer?', ['vorher fragen, ob der andere einen Rat hören möchte', 'nie Ratschläge geben', 'Ratschläge nur schriftlich geben'], 0),
      ]),
    x: [
      C('appropriate_response', 'Ihre Tante sagt ungefragt: „Du solltest dir die Haare kürzer schneiden." Was ist eine höfliche Antwort?', ['Danke, ich denke darüber nach.', 'Das geht dich nichts an!', 'Und du solltest abnehmen.'], 0),
      W('open_question', 'Who gives you advice (asked or unasked)? How do you react? (50–70 words) // Size kim tavsiye veriyor (istenmiş ya da istenmemiş)? Nasıl tepki veriyorsunuz? (50–70 sözcük) // Ko vam daje savjete (tražene ili netražene)? Kako reagujete? (50–70 riječi)', 50, 70, ['grammar', 'task'],
        'Meine Mutter gibt mir fast jeden Tag Ratschläge, meistens ungefragt: Ich sollte mehr essen, wärmer anziehen und früher schlafen. Früher hat mich das geärgert. Heute weiß ich, dass sie sich Sorgen macht. Ich sage dann: „Du hast recht, Mama" – und mache trotzdem, was ich für richtig halte. Wenn ich wirklich einen Rat brauche, frage ich meine beste Freundin.', []),
    ],
  },
  9: {
    i: 'Answering a reader\'s letter. // Bir okur mektubuna cevap vermek. // Odgovor na pismo čitatelja.',
    g: ['de-g-konjunktiv-ii-present', 'An answer to an advice letter shows understanding first, then gives 2–3 pieces of advice with Konjunktiv II: Sie sollten …, An Ihrer Stelle würde ich …, Es wäre vielleicht gut, wenn … // Bir tavsiye mektubuna cevap önce anlayış gösterir, sonra Konjunktiv II ile 2–3 tavsiye verir. // Odgovor na pismo prvo pokazuje razumijevanje, a onda daje 2–3 savjeta konjunktivom II.',
      [['Ich kann gut verstehen, dass Sie enttäuscht sind.', 'I can well understand that you are disappointed. // Hayal kırıklığına uğradığınızı çok iyi anlayabiliyorum. // Mogu dobro razumjeti da ste razočarani.']]],
    v: [n('Leserbrief', 'm', 'die Leserbriefe', 'reader\'s letter // okur mektubu // pismo čitatelja')],
    r: 'rat ratschlag empfehlen an-deiner-stelle',
    rd: rd('Ein Leserbrief', 'message', `
Hallo liebes Ratgeber-Team,

ich bin 32 und vor einem Jahr aus Zenica nach Wien gezogen. Ich arbeite als Pfleger im Krankenhaus, und die Arbeit gefällt mir. Aber privat bin ich sehr einsam. Meine Kollegen sind nett, aber nach der Schicht gehen alle sofort nach Hause. Am Wochenende sitze ich oft allein in meiner Wohnung und telefoniere mit meiner Familie. Mein Deutsch ist okay, aber in Gruppen verstehe ich den Wiener Dialekt oft nicht. Wie kann ich hier Freunde finden?

Damir`,
      [['einsam', 'lonely // yalnız // usamljen'], ['die Schicht', 'shift // vardiya // smjena'], ['der Dialekt', 'dialect // lehçe, ağız // dijalekt']],
      [
        q('main_idea', 'Was ist Damirs Problem?', ['Er ist einsam und findet keine Freunde.', 'Er mag seine Arbeit nicht.', 'Er will zurück nach Bosnien.'], 0),
        TF('Damir versteht den Wiener Dialekt in Gruppen gut.', false),
      ]),
    x: [
      W('informal_email', 'Answer Damir\'s letter as the advice team (90–110 words). Show understanding and give at least three pieces of advice using Konjunktiv II. // Tavsiye ekibi olarak Damir\'in mektubuna cevap verin (90–110 sözcük). Anlayış gösterin ve Konjunktiv II ile en az üç tavsiye verin. // Odgovorite na Damirovo pismo kao tim za savjete (90–110 riječi). Pokažite razumijevanje i dajte bar tri savjeta konjunktivom II.', 90, 110, ['grammar', 'coherence', 'structure', 'task'],
        'Lieber Damir,\n\nvielen Dank für Ihren offenen Brief. Wir können gut verstehen, dass Sie sich einsam fühlen – das erleben viele Menschen im ersten Jahr in einer neuen Stadt.\n\nAn Ihrer Stelle würde ich ein Hobby in einer Gruppe suchen: einen Sportverein, einen Chor oder einen Wanderclub. Dort trifft man die gleichen Leute jede Woche, und Freundschaften entstehen fast von selbst. Sie könnten auch bei einem Sprachcafé mitmachen, wo Wiener und Zugewanderte zusammen reden. Und vielleicht wäre es eine gute Idee, einen Kollegen einfach mal auf einen Kaffee nach der Schicht einzuladen. Viele warten nur darauf, dass jemand den ersten Schritt macht.\n\nAlles Gute!\nIhr Ratgeber-Team',
        ['show understanding // anlayış gösterin // pokažite razumijevanje', 'three pieces of advice // üç tavsiye // tri savjeta', 'Konjunktiv II', 'friendly closing // samimi kapanış // prijateljski završetak'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
    ],
  },
  10: {
    i: 'Review: giving advice, Konjunktiv II and n-declension. // Tekrar: tavsiye vermek, Konjunktiv II ve n-çekimi. // Ponavljanje: savjeti, konjunktiv II i n-deklinacija.',
    r: 'rat ratschlag raten empfehlen sorge ratlos kunde praktikant psychologe hausordnung ruhezeit peinlich',
    x: [
      Z('multiple_blanks', 'Du ___ mit dem Nachbar___ reden. An deiner Stelle ___ ich ihm einen Brief schreiben. Es ___ besser, wenn du ruhig bleibst.', [['solltest', ['solltest', 'sollst', 'sollen']], ['n', ['n', 'en', '–']], ['würde', ['würde', 'wurde', 'werde']], ['wäre', ['wäre', 'war', 'ist']]]),
      C('case_selection', 'Hast du schon mit dem ___ gesprochen?', ['Kunden', 'Kunde', 'Kundes'], 0),
      C('case_selection', 'Die Frau ___ Präsidenten ist Ärztin.', ['des', 'der', 'dem'], 0),
      I('sentence_transformation', 'Machen Sie einen höflichen Vorschlag mit „Wie wäre es, wenn …": Geh doch zum Sprachcafé!', ['Wie wäre es, wenn du zum Sprachcafé gehst?', 'Wie wäre es, wenn du zum Sprachcafé gehen würdest?']),
      P('answer_spoken_question', { q: 'Welchen Rat würden Sie einer Person geben, die gerade neu in Ihre Stadt gezogen ist?', model: 'Ich würde ihr raten, einen Deutschkurs oder einen Verein zu suchen. Außerdem sollte sie sich bei den Nachbarn vorstellen.' }),
    ],
  },
};
