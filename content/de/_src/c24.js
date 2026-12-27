const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Advantages and disadvantages. // Avantajlar ve dezavantajlar. // Prednosti i nedostaci.',
    v: [
      n('Vorteil', 'm', 'die Vorteile', 'advantage // avantaj // prednost'),
      n('Nachteil', 'm', 'die Nachteile', 'disadvantage // dezavantaj // nedostatak'),
      n('Argument', 'n', 'die Argumente', 'argument // argüman // argument'),
      vb('abwägen', 'wägt ab|wog ab|hat abgewogen', 'to weigh up // tartmak, değerlendirmek // odvagnuti'),
      w('dafür sein', 'phrase', 'to be in favour // lehinde olmak // biti za', { id: 'dafuer-sein' }),
      w('dagegen sein', 'phrase', 'to be against // aleyhinde olmak // biti protiv', { id: 'dagegen-sein' }),
      w('überzeugend', 'adjective', 'convincing // ikna edici // uvjerljiv'),
      n('Entscheidung', 'f', 'die Entscheidungen', 'decision // karar // odluka'),
      w('einerseits', 'adverb', 'on the one hand // bir yandan // s jedne strane'),
      w('andererseits', 'adverb', 'on the other hand // öte yandan // s druge strane'),
    ],
    r: 'meinung finden',
    s: [
      s('Ein großer Vorteil der Stadt ist der gute Nahverkehr.', 'A big advantage of the city is good public transport. // Şehrin büyük bir avantajı iyi toplu taşıma. // Velika prednost grada je dobar javni prevoz.', 'Vorteil'),
      s('Bevor ich mich entscheide, möchte ich die Argumente abwägen.', 'Before I decide, I\'d like to weigh up the arguments. // Karar vermeden önce argümanları tartmak istiyorum. // Prije nego što odlučim, želim odvagnuti argumente.', 'abwägen'),
      s('Ich bin dafür, dass wir mehr Radwege bauen.', 'I\'m in favour of building more cycle paths. // Daha fazla bisiklet yolu yapılmasından yanayım. // Ja sam za to da gradimo više biciklističkih staza.', 'dafür'),
    ],
    x: [
      M('word_matching', [['der Vorteil', 'der Nachteil'], ['dafür sein', 'dagegen sein'], ['einerseits', 'andererseits'], ['überzeugend', 'nicht überzeugend']]),
      C('vocabulary_in_context', 'Das ist ein sehr gutes ___ für das Homeoffice: Man spart Zeit.', ['Argument', 'Nachteil', 'Entscheidung'], 0),
      K('word_categorization', [['Pro', ['Ein Vorteil ist, dass …', 'Dafür spricht, dass …', 'Positiv ist …']], ['Contra', ['Ein Nachteil ist, dass …', 'Dagegen spricht, dass …', 'Problematisch ist …']]]),
    ],
  },
  2: {
    i: 'sowohl … als auch, weder … noch. // sowohl … als auch, weder … noch. // sowohl … als auch, weder … noch.',
    g: ['de-g-two-part-conjunctions', 'sowohl … als auch (both … and) adds two things: Ich spreche sowohl Türkisch als auch Deutsch. weder … noch (neither … nor) negates both – no extra nicht/kein: Ich spreche weder Französisch noch Spanisch. With subjects, the verb usually agrees with the nearer part or is plural: Sowohl mein Bruder als auch meine Schwester wohnen in Wien. // sowohl … als auch (hem … hem de) iki şeyi ekler: Ich spreche sowohl Türkisch als auch Deutsch. weder … noch (ne … ne de) ikisini de olumsuzlar – ayrıca nicht/kein yok: Ich spreche weder Französisch noch Spanisch. // sowohl … als auch (i … i) dodaje dvije stvari: Ich spreche sowohl Türkisch als auch Deutsch. weder … noch (ni … ni) negira obje – bez dodatnog nicht/kein: Ich spreche weder Französisch noch Spanisch.',
      [['In der Stadt gibt es sowohl Theater als auch Kinos.', 'In the city there are both theatres and cinemas. // Şehirde hem tiyatrolar hem de sinemalar var. // U gradu ima i pozorišta i kina.']]],
    r: 'sprechen',
    s: [
      s('Ich spreche weder Französisch noch Spanisch.', 'I speak neither French nor Spanish. // Ne Fransızca ne de İspanyolca konuşuyorum. // Ne govorim ni francuski ni španski.', 'weder'),
      s('Sie hat sowohl in Ankara als auch in Berlin studiert.', 'She studied both in Ankara and in Berlin. // Hem Ankara\'da hem de Berlin\'de okudu. // Studirala je i u Ankari i u Berlinu.', 'sowohl'),
      s('Auf dem Land gibt es weder ein Kino noch ein Theater.', 'In the country there\'s neither a cinema nor a theatre. // Kırsalda ne sinema ne de tiyatro var. // Na selu nema ni kina ni pozorišta.', 'weder'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit weder … noch: Ich habe kein Auto. Ich habe kein Fahrrad.', ['Ich habe weder ein Auto noch ein Fahrrad.']),
      I('sentence_transformation', 'Verbinden Sie mit sowohl … als auch: Er kann kochen. Er kann backen.', ['Er kann sowohl kochen als auch backen.']),
      I('grammar_correction', 'Korrigieren Sie: Ich trinke weder keinen Kaffee noch keinen Tee.', ['Ich trinke weder Kaffee noch Tee.']),
      Z('multiple_blanks', 'Im Dorf gibt es ___ einen Supermarkt ___ eine Apotheke – nur eine Bäckerei. In der Stadt gibt es ___ Supermärkte ___ Apotheken.', [['weder', ['weder', 'sowohl', 'entweder']], ['noch', ['noch', 'oder', 'als auch']], ['sowohl', ['sowohl', 'weder', 'zwar']], ['als auch', ['als auch', 'noch', 'aber']]]),
    ],
  },
  3: {
    i: 'City or country? // Şehir mi kırsal mı? // Grad ili selo?',
    g: ['de-g-two-part-conjunctions', 'The text uses several two-part conjunctions: zwar … aber, sowohl … als auch, weder … noch, einerseits … andererseits. // Metin birçok iki parçalı bağlaç kullanıyor: zwar … aber, sowohl … als auch, weder … noch, einerseits … andererseits. // Tekst koristi nekoliko dvodijelnih veznika: zwar … aber, sowohl … als auch, weder … noch, einerseits … andererseits.',
      [['Die Mieten sind zwar niedriger, aber man braucht ein Auto.', 'Rents are lower, it\'s true, but you need a car. // Kiralar gerçi daha düşük ama araba gerekiyor. // Kirije jesu niže, ali treba ti auto.']]],
    v: [n('Pendler', 'm', 'die Pendler', 'commuter // işe gidip gelen kişi // putnik na posao', { f: 'Pendlerin' }), n('Dorfgemeinschaft', 'f', 'die Dorfgemeinschaften', 'village community // köy topluluğu // seoska zajednica')],
    r: 'vorteil nachteil miete',
    rd: rd('Stadt oder Land?', 'article', `
Jedes Jahr ziehen in Deutschland Hunderttausende Menschen um – und viele stellen sich die gleiche Frage: Stadt oder Land?

Familie Yılmaz hat sich vor zwei Jahren für das Land entschieden. Sie wohnt jetzt in einem Dorf in der Nähe von Paderborn. „Die Mieten sind zwar viel niedriger als in Köln, aber wir brauchen zwei Autos“, sagt Vater Hakan. Jeden Tag pendelt er 45 Minuten zur Arbeit. Die Kinder genießen dagegen den großen Garten und die Freiheit. „Hier kennt jeder jeden“, erzählt Mutter Gül. „Das ist einerseits schön, andererseits weiß das ganze Dorf sofort, wenn bei uns etwas los ist.“

Ganz anders Adnan Šehić (31), Softwareentwickler in München. „Ich habe weder ein Auto noch einen Führerschein – ich brauche beides nicht“, sagt er. In der Stadt gibt es sowohl Kinos und Restaurants als auch Sportvereine und Sprachcafés, die man zu Fuß erreicht. Der Nachteil: Für seine 45-Quadratmeter-Wohnung zahlt er fast die Hälfte seines Gehalts.

Seit der Corona-Zeit hat sich etwas verändert. Weil viele Menschen im Homeoffice arbeiten, ist das Leben auf dem Land attraktiver geworden. Manche Dörfer bauen schnelles Internet und Co-Working-Räume, um junge Familien anzuziehen.

Experten meinen: Es gibt nicht die richtige Antwort. Wer Ruhe, Platz und Natur sucht, ist auf dem Land besser aufgehoben. Wer Kultur, kurze Wege und Anonymität mag, bleibt lieber in der Stadt.`,
      [['pendeln', 'to commute // işe gidip gelmek // putovati na posao'], ['genießen', 'to enjoy // tadını çıkarmak // uživati'], ['anziehen', 'to attract // çekmek // privući'], ['gut aufgehoben sein', 'to be in good hands // iyi bir yerde olmak // biti na pravom mjestu']],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['Vor- und Nachteile vom Leben in der Stadt und auf dem Land', 'die Geschichte von Paderborn', 'wie man einen Führerschein macht'], 0),
        q('specific_information', 'Wie lange pendelt Hakan zur Arbeit?', ['45 Minuten', '15 Minuten', 'zwei Stunden'], 0),
        TF('Adnan hat ein Auto, aber keinen Führerschein.', false),
        q('mc_comprehension', 'Warum ist das Land seit der Corona-Zeit attraktiver?', ['Viele Menschen arbeiten im Homeoffice.', 'Die Mieten in der Stadt sind gesunken.', 'Auf dem Land gibt es mehr Kinos.'], 0),
        q('contextual_vocabulary', '„Hier kennt jeder jeden.“ bedeutet:', ['Alle Leute im Dorf kennen sich.', 'Niemand kennt sich.', 'Man muss sich vorstellen.'], 0),
      ]),
    x: [
      K('word_categorization', [['Stadt: Vorteil', ['kurze Wege', 'viel Kultur', 'kein Auto nötig']], ['Land: Vorteil', ['niedrige Mieten', 'großer Garten', 'Natur und Ruhe']]]),
      W('summarization', 'Summarize the pros and cons of city and country life from the text (50–70 words). Use at least one two-part conjunction. // Metindeki şehir ve kırsal yaşamın artılarını ve eksilerini özetleyin (50–70 sözcük). En az bir iki parçalı bağlaç kullanın. // Sažmite prednosti i nedostatke života u gradu i na selu iz teksta (50–70 riječi). Koristite bar jedan dvodijelni veznik.', 50, 70, ['grammar', 'coherence', 'task'],
        'Auf dem Land sind die Mieten zwar niedriger, aber man braucht ein Auto und muss oft lange pendeln. Kinder haben dort viel Platz und Natur. In der Stadt gibt es sowohl Kultur als auch kurze Wege, aber die Wohnungen sind sehr teuer. Durch das Homeoffice wird das Land für viele attraktiver.', []),
    ],
  },
  4: {
    i: 'zwar … aber, einerseits … andererseits. // zwar … aber, einerseits … andererseits. // zwar … aber, einerseits … andererseits.',
    g: ['de-g-two-part-conjunctions', 'zwar … aber concedes a point and then contrasts: Das Auto ist zwar bequem, aber teuer. zwar is an adverb in the first clause (verb in position 2 if zwar starts the clause: Zwar ist das Auto bequem, aber …). einerseits … andererseits presents two sides: Einerseits verdiene ich in der Stadt mehr, andererseits sind die Mieten hoch. Both einerseits and andererseits can start a main clause → verb comes next. // zwar … aber bir noktayı kabul edip karşıtlık kurar: Das Auto ist zwar bequem, aber teuer. zwar ilk cümlede zarftır (zwar başta ise fiil 2. sırada: Zwar ist das Auto bequem, aber …). einerseits … andererseits iki tarafı sunar: Einerseits verdiene ich in der Stadt mehr, andererseits sind die Mieten hoch. // zwar … aber priznaje nešto pa uvodi suprotnost: Das Auto ist zwar bequem, aber teuer. zwar je prilog u prvoj rečenici (ako počinje rečenicu, glagol je na 2. mjestu: Zwar ist das Auto bequem, aber …). einerseits … andererseits predstavlja dvije strane: Einerseits verdiene ich in der Stadt mehr, andererseits sind die Mieten hoch.',
      [['Einerseits möchte ich Karriere machen, andererseits möchte ich mehr Zeit für die Familie.', 'On the one hand I want a career, on the other hand I want more time for my family. // Bir yandan kariyer yapmak istiyorum, öte yandan aileme daha çok zaman ayırmak istiyorum. // S jedne strane želim napraviti karijeru, s druge strane želim više vremena za porodicu.']]],
    r: 'einerseits andererseits vorteil nachteil',
    s: [
      s('Das Auto ist zwar bequem, aber teuer.', 'The car is comfortable, admittedly, but expensive. // Araba gerçi rahat ama pahalı. // Auto jeste udobno, ali je skupo.', 'zwar'),
      s('Einerseits ist die Arbeit interessant, andererseits ist sie sehr stressig.', 'On the one hand the work is interesting, on the other hand it\'s very stressful. // Bir yandan iş ilginç, öte yandan çok stresli. // S jedne strane posao je zanimljiv, s druge strane je jako stresan.', 'Einerseits'),
      s('Zwar habe ich wenig Zeit, aber ich helfe dir gern.', 'I don\'t have much time, it\'s true, but I\'m happy to help you. // Gerçi pek vaktim yok ama sana seve seve yardım ederim. // Doduše imam malo vremena, ali rado ću ti pomoći.', 'Zwar'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit zwar … aber: Die Wohnung ist schön. Sie ist zu klein.', ['Die Wohnung ist zwar schön, aber zu klein.', 'Die Wohnung ist zwar schön, aber sie ist zu klein.', 'Zwar ist die Wohnung schön, aber sie ist zu klein.']),
      O('word_ordering', 'On the one hand I like the city, on the other hand it\'s too loud. // Bir yandan şehri seviyorum, öte yandan çok gürültülü. // S jedne strane volim grad, s druge strane je preglasan.', 'Einerseits || mag || ich || die || Stadt || , || andererseits || ist || sie || zu || laut'),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Zwar ist der Kurs teuer, aber er lohnt sich.', 'Zwar der Kurs ist teuer, aber er lohnt sich.', 'Zwar ist der Kurs teuer, sondern er lohnt sich.'], 0),
      Z('multiple_blanks', 'Das Homeoffice ist ___ praktisch, ___ ich vermisse die Kollegen. ___ spare ich Zeit, ___ arbeite ich oft länger.', [['zwar', ['zwar', 'einerseits', 'weder']], ['aber', ['aber', 'sondern', 'noch']], ['Einerseits', ['Einerseits', 'Zwar', 'Sowohl']], ['andererseits', ['andererseits', 'aber', 'als auch']]]),
    ],
  },
  5: {
    i: 'Home office – yes or no? // Evden çalışma – evet mi hayır mı? // Rad od kuće – da ili ne?',
    g: ['de-g-two-part-conjunctions', 'In discussions, two-part conjunctions help to weigh arguments: zwar … aber, einerseits … andererseits, nicht nur … sondern auch. // Tartışmalarda iki parçalı bağlaçlar argümanları tartmaya yardım eder. // U raspravama dvodijelni veznici pomažu odvagnuti argumente.',
      [['Das Homeoffice spart nicht nur Zeit, sondern auch Geld.', 'Working from home saves not only time but also money. // Evden çalışma sadece zaman değil, para da kazandırıyor. // Rad od kuće štedi ne samo vrijeme nego i novac.']]],
    v: [n('Arbeitsweg', 'm', 'die Arbeitswege', 'commute|way to work // işe gidiş yolu // put do posla'), w('isoliert', 'adjective', 'isolated // izole|yalnız kalmış // izolovan')],
    r: 'homeoffice vorteil nachteil zwar',
    d: dl('Homeoffice – ja oder nein? // Evden çalışma – evet mi hayır mı? // Rad od kuće – da ili ne?', 'Two colleagues discuss a new rule: three office days per week. // İki iş arkadaşı yeni bir kuralı tartışıyor: haftada üç gün ofis. // Dvoje kolega razgovaraju o novom pravilu: tri dana u kancelariji sedmično.', [
      ['Jasmin', 'Hast du die Mail gelesen? Ab Oktober müssen wir drei Tage pro Woche ins Büro.', 'Have you read the email? From October we have to come to the office three days a week. // E-postayı okudun mu? Ekimden itibaren haftada üç gün ofise gelmek zorundayız. // Jesi li pročitala mail? Od oktobra moramo tri dana sedmično u kancelariju.'],
      ['Clara', 'Ja. Ich finde das zwar verständlich, aber für mich ist es ein Problem. Mein Arbeitsweg dauert eine Stunde.', 'Yes. I understand it, but it\'s a problem for me. My commute takes an hour. // Evet. Anlaşılır buluyorum ama benim için bir sorun. İşe gidişim bir saat sürüyor. // Da. Doduše razumijem, ali za mene je to problem. Put do posla mi traje sat vremena.'],
      ['Jasmin', 'Ich freue mich eigentlich. Zu Hause bin ich ehrlich gesagt ziemlich isoliert. Im Büro kann ich nicht nur besser arbeiten, sondern auch mal mit Leuten reden.', 'I\'m actually pleased. To be honest, I\'m pretty isolated at home. In the office I can not only work better but also talk to people. // Ben aslında seviniyorum. Açıkçası evde oldukça yalnızım. Ofiste sadece daha iyi çalışmakla kalmıyor, insanlarla da konuşabiliyorum. // Ja se zapravo radujem. Kod kuće sam, iskreno, prilično izolovana. U kancelariji mogu ne samo bolje raditi nego i razgovarati s ljudima.'],
      ['Clara', 'Einerseits verstehe ich das. Andererseits habe ich zwei kleine Kinder. Wenn ich zu Hause arbeite, kann ich sie sowohl in die Kita bringen als auch pünktlich abholen.', 'On the one hand I understand that. On the other hand I have two small children. When I work from home I can both take them to nursery and pick them up on time. // Bir yandan bunu anlıyorum. Öte yandan iki küçük çocuğum var. Evden çalıştığımda onları hem kreşe götürebiliyor hem de zamanında alabiliyorum. // S jedne strane to razumijem. S druge strane imam dvoje male djece. Kad radim od kuće, mogu ih i odvesti u vrtić i pokupiti na vrijeme.'],
      ['Jasmin', 'Das stimmt. Vielleicht könntest du mit der Chefin reden? Entweder du bekommst eine Ausnahme, oder du fängst an Bürotagen früher an.', 'That\'s true. Maybe you could talk to the boss? Either you get an exception or you start earlier on office days. // Doğru. Belki şefle konuşabilirsin? Ya bir istisna alırsın ya da ofis günlerinde daha erken başlarsın. // Tačno. Možda bi mogla razgovarati sa šeficom? Ili dobiješ izuzetak, ili na kancelarijske dane počinješ ranije.'],
      ['Clara', 'Gute Idee. Weder das eine noch das andere wäre perfekt, aber besser als nichts.', 'Good idea. Neither one nor the other would be perfect, but better than nothing. // İyi fikir. Ne biri ne diğeri mükemmel olur ama hiç yoktan iyidir. // Dobra ideja. Ni jedno ni drugo ne bi bilo savršeno, ali bolje nego ništa.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum freut sich Jasmin auf die Bürotage?', ['Sie fühlt sich zu Hause isoliert.', 'Ihr Arbeitsweg ist lang.', 'Sie hat Kinder.'], 0),
      C('dialogue_comprehension', 'Was ist Claras Problem?', ['langer Arbeitsweg und kleine Kinder', 'Sie mag die Kollegen nicht.', 'Sie hat kein Internet zu Hause.'], 0),
      R('guided_conversation', 'Discuss the home office rule with a colleague. // Evden çalışma kuralını bir iş arkadaşınızla tartışın. // Razgovarajte o pravilu rada od kuće s kolegom.', [
        ['Kollege', 'Was hältst du vom Homeoffice?', 'What do you think of working from home? // Evden çalışma hakkında ne düşünüyorsun? // Šta misliš o radu od kuće?'],
        LT(['Einerseits spare ich viel Zeit, andererseits fehlt mir der Kontakt zu den Kollegen.', 'Einerseits spare ich Zeit, andererseits ich vermisse Kollegen.', 'Homeoffice ja.'], 0),
        ['Kollege', 'Und wie viele Tage im Büro fändest du ideal?', 'And how many office days would you find ideal? // Peki ofiste kaç gün ideal olur sence? // A koliko dana u kancelariji bi ti bilo idealno?'],
        LT(['Zwei Tage wären gut – so hätte ich sowohl Ruhe als auch Kontakt.', 'Zwei Tage wären gut – so hätte ich weder Ruhe als auch Kontakt.', 'Keine Ahnung.'], 0),
      ]),
    ],
  },
  6: {
    i: 'A radio debate. // Bir radyo tartışması. // Radijska debata.',
    v: [n('Tempolimit', 'n', 'die Tempolimits', 'speed limit // hız sınırı // ograničenje brzine'), n('Autobahn', 'f', 'die Autobahnen', 'motorway // otoyol // autoput'), vb('widersprechen', 'widerspricht|widersprach|hat widersprochen', 'to contradict|to disagree // itiraz etmek // proturječiti')],
    r: 'argument dafuer-sein dagegen-sein',
    d: dl('Streitgespräch im Radio // Radyoda tartışma // Radijska debata', 'Topic of the day: Should there be a speed limit of 130 km/h on German motorways? // Günün konusu: Alman otoyollarında 130 km/s hız sınırı olmalı mı? // Tema dana: Treba li na njemačkim autoputevima uvesti ograničenje od 130 km/h?', [
      ['Moderatorin', 'Herzlich willkommen zum Streitgespräch. Unser Thema heute: Tempolimit auf der Autobahn. Bei mir sind Frau Lindner vom Umweltverband und Herr Brückner vom Autoclub. Frau Lindner, warum sind Sie dafür?', 'Welcome to the debate. Today\'s topic: a speed limit on the motorway. With me are Ms Lindner from the environmental association and Mr Brückner from the automobile club. Ms Lindner, why are you in favour? // Tartışma programına hoş geldiniz. Bugünkü konumuz: otoyolda hız sınırı. Konuklarım çevre derneğinden Lindner Hanım ve otomobil kulübünden Bay Brückner. Lindner Hanım, neden bunu destekliyorsunuz? // Dobro došli u debatu. Naša današnja tema: ograničenje brzine na autoputu. Sa mnom su gospođa Lindner iz ekološkog udruženja i gospodin Brückner iz auto-kluba. Gospođo Lindner, zašto ste vi za?'],
      ['Frau Lindner', 'Ein Tempolimit bringt sowohl mehr Sicherheit als auch weniger CO₂. Deutschland ist fast das einzige Land in Europa ohne generelles Limit. Das ist nicht nur gefährlich, sondern auch schlecht fürs Klima.', 'A speed limit brings both more safety and less CO₂. Germany is almost the only country in Europe without a general limit. That\'s not only dangerous but also bad for the climate. // Hız sınırı hem daha fazla güvenlik hem de daha az CO₂ getirir. Almanya Avrupa\'da genel sınırı olmayan neredeyse tek ülke. Bu sadece tehlikeli değil, iklim için de kötü. // Ograničenje brzine donosi i više sigurnosti i manje CO₂. Njemačka je skoro jedina zemlja u Evropi bez općeg ograničenja. To nije samo opasno nego i loše za klimu.'],
      ['Herr Brückner', 'Da muss ich widersprechen. Die deutschen Autobahnen gehören zu den sichersten Straßen der Welt. Die meisten Unfälle passieren auf Landstraßen, wo es schon ein Tempolimit gibt.', 'I have to disagree. German motorways are among the safest roads in the world. Most accidents happen on country roads, where there\'s already a speed limit. // Buna itiraz etmeliyim. Alman otoyolları dünyanın en güvenli yolları arasında. Kazaların çoğu zaten hız sınırı olan şehirlerarası yollarda oluyor. // Tu moram proturječiti. Njemački autoputevi spadaju među najsigurnije ceste na svijetu. Većina nesreća dešava se na regionalnim cestama, gdje već postoji ograničenje.'],
      ['Frau Lindner', 'Zwar sind Autobahnen relativ sicher, aber bei hohem Tempo sind Unfälle viel schwerer. Und auf vielen Abschnitten gibt es schon heute Begrenzungen – ein einheitliches Limit wäre einfach klarer.', 'Admittedly motorways are relatively safe, but at high speed accidents are much more serious. And many sections already have limits today – a uniform limit would simply be clearer. // Otoyollar gerçi görece güvenli ama yüksek hızda kazalar çok daha ağır oluyor. Ayrıca birçok kesimde bugün bile sınırlama var – tek tip bir sınır daha net olurdu. // Autoputevi jesu relativno sigurni, ali pri velikoj brzini nesreće su mnogo teže. A na mnogim dionicama već danas postoje ograničenja – jedinstveno ograničenje bi jednostavno bilo jasnije.'],
      ['Herr Brückner', 'Für viele Menschen ist die freie Fahrt ein Stück Freiheit. Und moderne Autos verbrauchen weder viel Benzin noch sind sie unsicher.', 'For many people unrestricted driving is a piece of freedom. And modern cars neither use much petrol nor are they unsafe. // Birçok insan için sınırsız sürüş bir özgürlük parçası. Modern arabalar ne çok benzin tüketiyor ne de güvensiz. // Za mnoge ljude slobodna vožnja je komad slobode. A moderni auti niti troše mnogo benzina niti su nesigurni.'],
      ['Moderatorin', 'Vielen Dank. Und Sie, liebe Hörerinnen und Hörer, können jetzt abstimmen: Entweder Sie rufen an, oder Sie schreiben uns über die App.', 'Thank you very much. And you, dear listeners, can now vote: either call us or write to us via the app. // Çok teşekkürler. Siz değerli dinleyiciler de şimdi oy verebilirsiniz: Ya bizi arayın ya da uygulama üzerinden yazın. // Hvala vam. A vi, dragi slušaoci, sada možete glasati: ili nazovite, ili nam pišite preko aplikacije.'],
    ]),
    x: [
      C('extended_listening', 'Welche zwei Argumente nennt Frau Lindner für das Tempolimit?', ['mehr Sicherheit und weniger CO₂', 'weniger Stau und billigere Autos', 'mehr Freiheit und weniger Kosten'], 0),
      C('extended_listening', 'Wo passieren laut Herrn Brückner die meisten Unfälle?', ['auf Landstraßen', 'auf Autobahnen', 'in Städten'], 0),
      C('speaker_intention', 'Was will Herr Brückner mit „Da muss ich widersprechen“ zeigen?', ['Er ist anderer Meinung.', 'Er stimmt zu.', 'Er hat die Frage nicht verstanden.'], 0),
      Z('listen_complete', 'Ein Tempolimit bringt ___ mehr Sicherheit ___ weniger CO₂.', [['sowohl'], ['als auch']], null, { audio: 'Ein Tempolimit bringt sowohl mehr Sicherheit als auch weniger CO2.' }),
    ],
  },
  7: {
    i: 'entweder … oder, nicht nur … sondern auch. // entweder … oder, nicht nur … sondern auch. // entweder … oder, nicht nur … sondern auch.',
    g: ['de-g-two-part-conjunctions', 'entweder … oder (either … or) gives two alternatives: Wir fahren entweder mit dem Zug oder mit dem Bus. If entweder starts a clause, the verb can follow directly or come after the subject: Entweder fahren wir / Entweder wir fahren … nicht nur … sondern auch (not only … but also) adds something surprising or important: Sie spricht nicht nur Deutsch, sondern auch Japanisch. // entweder … oder (ya … ya da) iki seçenek sunar: Wir fahren entweder mit dem Zug oder mit dem Bus. nicht nur … sondern auch (sadece … değil, … de) şaşırtıcı ya da önemli bir şey ekler: Sie spricht nicht nur Deutsch, sondern auch Japanisch. // entweder … oder (ili … ili) daje dvije mogućnosti: Wir fahren entweder mit dem Zug oder mit dem Bus. nicht nur … sondern auch (ne samo … nego i) dodaje nešto iznenađujuće ili važno: Sie spricht nicht nur Deutsch, sondern auch Japanisch.',
      [['Entweder wir finden heute eine Lösung, oder wir verschieben das Projekt.', 'Either we find a solution today or we postpone the project. // Ya bugün bir çözüm buluruz ya da projeyi erteleriz. // Ili danas nađemo rješenje, ili odgađamo projekat.']]],
    r: 'zug bus',
    s: [
      s('Wir fahren entweder mit dem Zug oder mit dem Bus.', 'We\'ll go either by train or by bus. // Ya trenle ya da otobüsle gideceğiz. // Idemo ili vozom ili autobusom.', 'entweder'),
      s('Das Fahrrad ist nicht nur gesund, sondern auch billig.', 'The bicycle is not only healthy but also cheap. // Bisiklet sadece sağlıklı değil, ucuz da. // Bicikl nije samo zdrav nego i jeftin.', 'nicht nur'),
      s('Entweder du räumst jetzt auf, oder es gibt kein Fernsehen.', 'Either you tidy up now or there\'s no TV. // Ya şimdi topla ya da televizyon yok. // Ili sad pospremiš, ili nema televizije.', 'Entweder'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit nicht nur … sondern auch: Sie arbeitet. Sie studiert.', ['Sie arbeitet nicht nur, sondern studiert auch.', 'Sie arbeitet nicht nur, sondern sie studiert auch.']),
      Z('multiple_blanks', 'Am Wochenende gehen wir ___ ins Kino ___ ins Theater – du kannst wählen. Der Film war nicht ___ spannend, ___ auch lustig.', [['entweder', ['entweder', 'weder', 'sowohl']], ['oder', ['oder', 'noch', 'als auch']], ['nur', ['nur', 'zwar', 'so']], ['sondern', ['sondern', 'aber', 'oder']]]),
      M('word_matching', [['entweder', 'oder'], ['weder', 'noch'], ['sowohl', 'als auch'], ['nicht nur', 'sondern auch'], ['zwar', 'aber'], ['einerseits', 'andererseits']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Er spricht nicht nur Englisch, sondern auch Arabisch.', 'Er spricht nicht nur Englisch, aber auch Arabisch.', 'Er spricht nicht nur Englisch, oder auch Arabisch.'], 0),
    ],
  },
  8: {
    i: 'Giving a short statement. // Kısa bir görüş bildirmek. // Kratka izjava.',
    g: ['de-g-two-part-conjunctions', 'A short statement: 1) topic, 2) your position, 3) arguments with two-part conjunctions, 4) conclusion. Phrases: Ich bin der Meinung, dass … / Zwar …, aber … / Deshalb bin ich dafür/dagegen. // Kısa bir görüş: 1) konu, 2) tutumunuz, 3) iki parçalı bağlaçlarla argümanlar, 4) sonuç. // Kratka izjava: 1) tema, 2) vaš stav, 3) argumenti s dvodijelnim veznicima, 4) zaključak.',
      [['Zusammenfassend bin ich der Meinung, dass die Vorteile überwiegen.', 'In summary, I believe the advantages outweigh the disadvantages. // Özetle, avantajların ağır bastığı görüşündeyim. // Ukratko, mišljenja sam da prednosti prevladavaju.']]],
    v: [vb('überwiegen', 'überwiegt|überwog|hat überwogen', 'to outweigh|to predominate // ağır basmak // prevladavati'), w('zusammenfassend', 'adverb', 'in summary // özetle // ukratko')],
    r: 'argument vorteil nachteil zwar einerseits',
    x: [
      P('presentation', { q: 'Give a 1–2 minute statement: "Should school uniforms be introduced?" (or: "Should shops be open on Sundays?"). Use at least three different two-part conjunctions. // 1–2 dakikalık bir görüş bildirin: "Okul üniforması getirilmeli mi?" (ya da: "Dükkânlar pazar günü açık olmalı mı?"). En az üç farklı iki parçalı bağlaç kullanın. // Dajte izjavu od 1–2 minute: "Treba li uvesti školske uniforme?" (ili: "Trebaju li prodavnice raditi nedjeljom?"). Koristite bar tri različita dvodijelna veznika.', model: 'Ich möchte etwas zum Thema Schuluniformen sagen. Ich bin der Meinung, dass sie sinnvoll sind. Einerseits müssen Kinder dann nicht jeden Morgen überlegen, was sie anziehen. Andererseits gibt es weniger Druck wegen teurer Markenkleidung. Uniformen sind zwar nicht besonders modern, aber sie schaffen ein Gemeinschaftsgefühl. Sie sind nicht nur praktisch, sondern auch fair für Familien mit wenig Geld. Zusammenfassend überwiegen für mich die Vorteile, deshalb bin ich dafür.' }),
      O('sentence_ordering', 'Bringen Sie das Statement in die richtige Reihenfolge.', 'Ich möchte etwas zum Thema Sonntagsöffnung sagen. || Ich bin dagegen, dass die Geschäfte sonntags öffnen. || Zwar wäre es praktisch, aber die Angestellten brauchen auch einen freien Tag. || Außerdem ist der Sonntag nicht nur für Familien, sondern auch für Vereine wichtig. || Zusammenfassend überwiegen für mich die Nachteile.'),
    ],
  },
  9: {
    i: 'Writing a pros-and-cons text (Erörterung). // Artı-eksi metni yazmak (Erörterung). // Pisanje rasprave za i protiv (Erörterung).',
    g: ['de-g-two-part-conjunctions', 'An Erörterung has: introduction (topic, why it matters), pro arguments, contra arguments, your opinion. Two-part conjunctions connect the arguments elegantly. // Bir Erörterung şunlardan oluşur: giriş (konu, neden önemli), lehte argümanlar, aleyhte argümanlar, görüşünüz. İki parçalı bağlaçlar argümanları zarifçe bağlar. // Erörterung ima: uvod (tema, zašto je važna), argumente za, argumente protiv, vaše mišljenje. Dvodijelni veznici elegantno povezuju argumente.',
      [['Für das Handyverbot spricht nicht nur die bessere Konzentration, sondern auch der Schutz vor Mobbing.', 'In favour of the phone ban are not only better concentration but also protection from bullying. // Telefon yasağı lehine sadece daha iyi konsantrasyon değil, zorbalığa karşı koruma da var. // Za zabranu mobitela govori ne samo bolja koncentracija nego i zaštita od nasilja.']]],
    v: [n('Erörterung', 'f', 'die Erörterungen', 'discursive essay // tartışmacı kompozisyon // raspravni esej'), n('Einleitung', 'f', 'die Einleitungen', 'introduction // giriş // uvod'), n('Schluss', 'm', 'die Schlüsse', 'conclusion|end // sonuç, son // zaključak|kraj')],
    r: 'argument vorteil nachteil ueberwiegen zusammenfassend',
    x: [
      W('essay', 'Write an Erörterung (130–160 words): "Should children have their own smartphone from age 10?" Introduction, 2 pro arguments, 2 contra arguments, your opinion. Use at least three different two-part conjunctions. // Bir Erörterung yazın (130–160 sözcük): "Çocukların 10 yaşından itibaren kendi akıllı telefonu olmalı mı?" Giriş, 2 lehte argüman, 2 aleyhte argüman, görüşünüz. En az üç farklı iki parçalı bağlaç kullanın. // Napišite raspravu (130–160 riječi): "Trebaju li djeca imati vlastiti pametni telefon od 10. godine?" Uvod, 2 argumenta za, 2 protiv, vaše mišljenje. Koristite bar tri različita dvodijelna veznika.', 130, 160, ['grammar', 'coherence', 'structure', 'task'],
        'Heute haben viele Kinder schon in der Grundschule ein eigenes Smartphone. Viele Eltern fragen sich, ob das sinnvoll ist.\n\nFür ein Smartphone spricht, dass Kinder ihre Eltern jederzeit erreichen können. Das ist nicht nur praktisch, sondern gibt auch Sicherheit, zum Beispiel auf dem Schulweg. Außerdem lernen Kinder früh, mit digitalen Medien umzugehen.\n\nAndererseits gibt es auch Risiken. Kinder verbringen oft zu viel Zeit am Bildschirm, sodass sie sich weniger bewegen und schlechter schlafen. Zudem sind sie im Internet weder vor gefährlichen Inhalten noch vor Cybermobbing ausreichend geschützt.\n\nMeiner Meinung nach ist ein Handy mit zehn Jahren zwar nicht grundsätzlich falsch, aber es braucht klare Regeln. Eltern sollten sowohl die Bildschirmzeit begrenzen als auch regelmäßig mit ihren Kindern über ihre Erfahrungen sprechen. Ein einfaches Handy ohne Internet wäre für den Anfang vielleicht die beste Lösung.',
        ['introduction // giriş // uvod', 'pro arguments // lehte argümanlar // argumenti za', 'contra arguments // aleyhte argümanlar // argumenti protiv', 'own opinion // kendi görüşünüz // vlastito mišljenje', 'three two-part conjunctions // üç iki parçalı bağlaç // tri dvodijelna veznika']),
    ],
  },
  10: {
    i: 'Review: pros and cons, two-part conjunctions. // Tekrar: artılar ve eksiler, iki parçalı bağlaçlar. // Ponavljanje: za i protiv, dvodijelni veznici.',
    r: 'vorteil nachteil argument abwaegen ueberzeugend entscheidung einerseits andererseits pendler ueberwiegen widersprechen eroerterung',
    x: [
      Z('multiple_blanks', 'Ich habe ___ Zeit ___ Geld für Urlaub. Mein Bruder fährt ___ nach Italien ___ nach Kroatien – er weiß es noch nicht. Seine Frau spricht ___ Italienisch ___ Kroatisch.', [['weder', ['weder', 'entweder', 'sowohl']], ['noch', ['noch', 'oder', 'als auch']], ['entweder', ['entweder', 'weder', 'sowohl']], ['oder', ['oder', 'noch', 'als auch']], ['sowohl', ['sowohl', 'weder', 'entweder']], ['als auch', ['als auch', 'noch', 'oder']]]),
      I('sentence_transformation', 'Verbinden Sie mit zwar … aber: Das Hotel war günstig. Das Frühstück war schlecht.', ['Das Hotel war zwar günstig, aber das Frühstück war schlecht.', 'Zwar war das Hotel günstig, aber das Frühstück war schlecht.']),
      I('grammar_correction', 'Korrigieren Sie: Sie ist nicht nur nett, aber auch sehr klug.', ['Sie ist nicht nur nett, sondern auch sehr klug.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Einerseits ist das Land ruhig, andererseits ist es langweilig.', 'Einerseits das Land ist ruhig, andererseits es ist langweilig.', 'Einerseits ist das Land ruhig, aber andererseits langweilig ist.'], 0),
      P('answer_spoken_question', { q: 'Was sind für Sie die Vor- und Nachteile vom Leben in Ihrer Stadt?', model: 'Meine Stadt ist zwar klein, aber sehr gemütlich. Es gibt sowohl einen schönen Park als auch einen See. Ein Nachteil ist, dass es weder ein Kino noch ein Theater gibt.' }),
    ],
  },
};
