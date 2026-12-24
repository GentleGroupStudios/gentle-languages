const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const A7 = 'Esto es «Segundas oportunidades», un pódcast ficticio sobre las decisiones que tomamos y las que no. Hoy hablamos con tres oyentes. Primero, Tomás, de Gijón: —Cuando tenía veinticinco años me ofrecieron un trabajo en Chile y dije que no, porque me daba miedo estar lejos de mi familia. Si hubiera aceptado, a lo mejor habría conocido otro mundo. Pero tampoco habría conocido a mi mujer, que trabajaba en la empresa de al lado. Así que no lo lamento demasiado. —Ahora Marta, de Cuenca: —Yo dejé el piano a los doce años. Mis padres me dijeron que siguiera, pero yo quería jugar con mis amigas. Si no lo hubiera dejado, hoy tocaría bastante bien. Hace dos años volví a empezar, así que, como ves, nunca es tarde. —Y por último, Ignacio, de Mérida: —Mi remordimiento es no haber pasado más tiempo con mi abuelo. Siempre pensaba que ya habría tiempo. Si lo hubiera sabido, habría ido a verlo cada domingo. Mi consejo es sencillo: no dejéis para mañana las visitas que podáis hacer hoy.';

module.exports = {
  1: {
    i: 'Decisions, chance and regret: la encrucijada (crossroads), el rumbo (course, direction), vacilar (to hesitate), desaprovechar (to waste an opportunity), el remordimiento, el arrepentimiento, el azar (chance), la elección. Revise: arrepentirse, lamentar, la decisión, la oportunidad, el destino. // Entscheidungen, Zufall und Bedauern. // Kararlar, tesadüf ve pişmanlık. // Odluke, slučaj i žaljenje.',
    r: 'arrepentirse lamentar decision oportunidad destino',
    v: [
      n('encrucijada', 'f', 'encrucijadas', 'crossroads|dilemma // die Wegkreuzung|der Scheideweg // yol ayrımı|ikilem // raskrsnica|dilema', { def: 'Situación en la que hay que elegir entre varios caminos o posibilidades.' }),
      n('rumbo', 'm', 'rumbos', 'course|direction // der Kurs|die Richtung // yön|rota // pravac|kurs', { ex: ['cambiar de rumbo', 'to change course // den Kurs ändern // yön değiştirmek // promijeniti pravac'] }),
      vb('vacilar', 'vacilo,vacila', 'to hesitate // zögern // tereddüt etmek // oklijevati', { syn: ['dudar'], n: 'In colloquial Spain vacilar also means “to tease”. // Umgangssprachlich auch „necken“. // Gündelik dilde “takılmak” da demek. // Razgovorno i „zadirkivati“.' }),
      vb('desaprovechar', 'desaprovecho,desaprovecha', 'to waste (an opportunity) // verpassen|ungenutzt lassen // değerlendirmemek|kaçırmak // propustiti (priliku)', { ant: ['aprovechar'] }),
      n('remordimiento', 'm', 'remordimientos', 'remorse|regret // die Reue|die Gewissensbisse // vicdan azabı // griža savjesti'),
      n('arrepentimiento', 'm', '-', 'regret|repentance // die Reue // pişmanlık // kajanje'),
      n('azar', 'm', '-', 'chance|fate // der Zufall // tesadüf|şans // slučaj|sreća', { ex: ['por azar', 'by chance // zufällig // tesadüfen // slučajno'] }),
      n('elección', 'f', 'elecciones', 'choice // die Wahl // seçim|tercih // izbor', { id: 'eleccion', n: 'In plural, las elecciones = elections. // Im Plural „Wahlen“. // Çoğulu “seçimler (oy)”. // U množini „izbori“.' }),
    ],
    s: [
      s('A los treinta años me encontré en una encrucijada.', 'At thirty I found myself at a crossroads. // Mit dreißig stand ich an einem Scheideweg. // Otuz yaşında kendimi bir yol ayrımında buldum. // S trideset godina našao sam se na raskrsnici.', 'encrucijada'),
      s('Después del viaje decidió cambiar de rumbo y estudiar Enfermería.', 'After the trip she decided to change course and study nursing. // Nach der Reise beschloss sie, den Kurs zu ändern und Krankenpflege zu studieren. // Yolculuktan sonra yön değiştirip hemşirelik okumaya karar verdi. // Nakon putovanja odlučila je promijeniti pravac i studirati medicinsku njegu.', 'rumbo'),
      s('No vaciles: oportunidades así no se presentan todos los días.', 'Don’t hesitate: opportunities like this don’t come every day. // Zögere nicht: Solche Gelegenheiten gibt es nicht jeden Tag. // Tereddüt etme: böyle fırsatlar her gün çıkmaz. // Ne oklijevaj: ovakve prilike ne dolaze svaki dan.', 'vaciles', { reg: 'informal' }),
      s('Fue una pena desaprovechar aquella beca.', 'It was a pity to waste that scholarship. // Es war schade, dieses Stipendium nicht zu nutzen. // O bursu değerlendirmemek yazıktı. // Bila je šteta propustiti tu stipendiju.', 'desaprovechar'),
      s('Lo conocí por azar en una estación de tren.', 'I met him by chance at a railway station. // Ich lernte ihn zufällig an einem Bahnhof kennen. // Onunla bir tren istasyonunda tesadüfen tanıştım. // Upoznala sam ga slučajno na željezničkoj stanici.', 'azar'),
    ],
    x: [
      C('antonym_selection', 'What is the opposite of “desaprovechar”? // Was ist das Gegenteil? // Zıt anlamlısı nedir? // Šta je suprotno?', ['aprovechar', 'vacilar', 'lamentar'], 0),
      M('definition_matching', [['encrucijada', 'momento en que hay que elegir un camino'], ['remordimiento', 'malestar por algo malo que hiciste'], ['azar', 'casualidad, lo que no se puede prever'], ['vacilar', 'no decidirse, dudar']], { i: 'Match the word and the definition. // Ordne zu. // Eşleştirin. // Povežite.' }),
      C('vocabulary_in_context', 'Siento ___ por no haberle dado las gracias antes de que se fuera.', ['remordimientos', 'rumbos', 'encrucijadas'], 0),
      I('vocabulary_recall', 'Which noun comes from “elegir”? // Welches Nomen kommt von „elegir“? // “elegir”den hangi isim gelir? // Koja imenica dolazi od „elegir“?', 'elección|la elección'),
    ],
    xa: 'o1 t3 d4',
  },
  2: {
    i: 'The pluperfect subjunctive: imperfect subjunctive of haber + participle: hubiera / hubiese hecho, hubieras / hubieses dicho … It refers to an unreal past: Si lo hubiera sabido … (but I didn’t know). It is also used after a past main verb for an earlier action: Me alegró que hubieras llegado bien. // Subjunktiv Plusquamperfekt: hubiera / hubiese + Partizip. // Dilek kipinin miş’li geçmişi: hubiera / hubiese + ortaç. // Pluskvamperfekt subjunktiva: hubiera / hubiese + particip.',
    r: 'equivocarse elegir',
    v: [
      v('quién sabe', 'expression', 'who knows // wer weiß // kim bilir // ko zna', { id: 'quien-sabe' }),
      vb('jugarse', 'me juego,se juega', 'to risk|to stake // aufs Spiel setzen // tehlikeye atmak|ortaya koymak // riskirati|staviti na kocku', { ex: ['jugarse el puesto', 'to risk one’s job // seinen Job riskieren // işini tehlikeye atmak // riskirati posao'] }),
    ],
    s: [
      s('Si lo hubiera sabido, no habría dicho nada.', 'If I had known, I wouldn’t have said anything. // Hätte ich es gewusst, hätte ich nichts gesagt. // Bilseydim hiçbir şey söylemezdim. // Da sam znao, ne bih ništa rekao.', 'hubiera sabido'),
      s('Ojalá hubiésemos reservado antes.', 'I wish we had booked earlier. // Hätten wir doch früher gebucht. // Keşke daha önce rezervasyon yapsaydık. // Kamo sreće da smo ranije rezervisali.', 'hubiésemos reservado', { alt: ['Ojalá hubiéramos reservado antes.'] }),
      s('Se jugó el puesto al decir la verdad.', 'He risked his job by telling the truth. // Er setzte seinen Job aufs Spiel, als er die Wahrheit sagte. // Doğruyu söyleyerek işini tehlikeye attı. // Rizikovao je posao govoreći istinu.', 'Se jugó'),
      s('Quién sabe lo que habría pasado si no nos hubiéramos conocido.', 'Who knows what would have happened if we hadn’t met. // Wer weiß, was passiert wäre, wenn wir uns nicht kennengelernt hätten. // Tanışmasaydık ne olurdu kim bilir. // Ko zna šta bi bilo da se nismo upoznali.', 'Quién sabe'),
    ],
    g: gn('es-g-subj-pluperfect', 'hubiera / hubiese, hubieras / hubieses, hubiera / hubiese, hubiéramos / hubiésemos, hubierais / hubieseis, hubieran / hubiesen + participle. Uses: unreal past conditions (si + …), regrets with ojalá, como si + earlier action, and earlier actions after a past main verb (Me sorprendió que se hubiera ido). // hubiera / hubiese + Partizip: irreale Vergangenheit, ojalá, como si, Vorzeitigkeit. // hubiera / hubiese + ortaç: gerçekleşmemiş geçmiş, ojalá, como si, öncelik. // hubiera / hubiese + particip: nestvarna prošlost, ojalá, como si, prethodnost.',
      [['Me sorprendió que no hubieran avisado.', 'I was surprised they hadn’t let us know. // Es überraschte mich, dass sie nicht Bescheid gegeben hatten. // Haber vermemiş olmalarına şaşırdım. // Iznenadilo me što nisu javili.']]),
    x: [
      Z('verb_conjugation', 'Si vosotros ___ (venir) a la cena, ___ (conocer) a mi hermana.', ['hubierais venido|hubieseis venido', 'habríais conocido|hubierais conocido'], 'If you had come to the dinner, you would have met my sister. // Wärt ihr zum Abendessen gekommen, hättet ihr meine Schwester kennengelernt. // Yemeğe gelseydiniz kız kardeşimle tanışırdınız. // Da ste došli na večeru, upoznali biste moju sestru.'),
      M('word_matching', [['yo', 'hubiera dicho'], ['nosotros', 'hubiéramos dicho'], ['vosotros', 'hubierais dicho'], ['ellas', 'hubieran dicho']], { i: 'Match the person and the form. // Ordne zu. // Eşleştirin. // Povežite.' }),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Me dolió que no me hubieras invitado.', 'Me dolió que no me habías invitado.', 'Me dolió que no me habrías invitado.'], 0),
      I('write_word', 'Write the pluperfect subjunctive (-se) of “poner” for tú. // Schreib die Form. // Biçimi yazın. // Napišite oblik.', 'hubieses puesto'),
    ],
    xa: 'o0 t3 d2',
  },
  3: {
    i: 'The conditional perfect: habría, habrías, habría, habríamos, habríais, habrían + participle. It expresses what would have happened: Habría ido (but I didn’t go). In the result of a si-clause you can also use the pluperfect subjunctive: Si me hubieras llamado, te habría / hubiera ayudado. With deber, poder, tener que it expresses reproach: Deberías haberme avisado = Habrías debido avisarme. // Konditional II: habría + Partizip. // Bileşik şart kipi: habría + ortaç. // Kondicional II: habría + particip.',
    r: 'culpa culpable',
    v: [
      n('descuido', 'm', 'descuidos', 'oversight|slip|carelessness // die Unachtsamkeit|das Versehen // dikkatsizlik|ihmal // nepažnja|propust', { def: 'Falta de atención o de cuidado; error pequeño por distracción.' }),
      v('a tiempo', 'expression', 'in time|on time // rechtzeitig // zamanında // na vrijeme', { id: 'a-tiempo' }),
    ],
    s: [
      s('Con un mapa habríamos llegado mucho antes.', 'With a map we would have arrived much earlier. // Mit einer Karte wären wir viel früher angekommen. // Bir haritayla çok daha erken varırdık. // S mapom bismo stigli mnogo ranije.', 'habríamos llegado'),
      s('Fue un descuido: deberías haberlo revisado dos veces.', 'It was an oversight: you should have checked it twice. // Das war ein Versehen: Du hättest es zweimal prüfen sollen. // Bir dikkatsizlikti: iki kez kontrol etmeliydin. // Bio je to propust: trebao si to provjeriti dvaput.', 'deberías haberlo revisado'),
      s('Si hubiera llegado a tiempo, habría podido despedirme.', 'If I had arrived in time, I would have been able to say goodbye. // Wäre ich rechtzeitig gekommen, hätte ich mich verabschieden können. // Zamanında gelseydim vedalaşabilirdim. // Da sam stigao na vrijeme, mogao bih se oprostiti.', 'a tiempo'),
    ],
    g: gn('es-g-conditional-perfect', 'habría + participle: what would have happened (Lo habría hecho); result of si + pluperfect subjunctive (both habría hecho and hubiera hecho are correct); reproach (Deberías haber … / Podrías haber …); probability in the past (Ya se habrían ido). // habría + Partizip: was passiert wäre; Folge irrealer Bedingungen; Vorwurf; Vermutung. // habría + ortaç: ne olurdu; gerçek dışı koşulun sonucu; sitem; tahmin. // habría + particip: šta bi se desilo; posljedica nestvarnog uslova; prigovor; pretpostavka.',
      [['Podrías haberme llamado.', 'You could have called me. // Du hättest mich anrufen können. // Beni arayabilirdin. // Mogao si me nazvati.']]),
    x: [
      C('tense_selection', 'Sin tu ayuda, no ___ el proyecto a tiempo.', ['habríamos terminado', 'hubiéramos terminando', 'habremos terminado'], 0),
      I('sentence_transformation', 'Make it a reproach with “podrías haber”: “No me avisaste.” // Mach daraus einen Vorwurf. // Sitem cümlesine çevirin. // Pretvorite u prigovor.', 'Podrías haberme avisado.|Me podrías haber avisado.'),
      K('word_categorization', [['conditional (now / future) // Konditional I // basit şart // kondicional I', ['iría', 'diríamos', 'harían']], ['conditional perfect (past) // Konditional II // bileşik şart // kondicional II', ['habría ido', 'habríamos dicho', 'habrían hecho']]], { i: 'Sort the forms. // Ordne die Formen. // Biçimleri sınıflandırın. // Razvrstajte oblike.' }),
      C('appropriate_response', '—Al final no fui a la entrevista porque perdí el autobús. —…', ['¡Qué pena! Podrías haber cogido un taxi.', '¡Qué pena! Podrías coger un taxi ayer.', '¡Qué pena! Puedes haber cogido un taxi.'], 0),
    ],
    xa: 'o0 t2 d1',
  },
  4: {
    i: 'Two friends miss their train from Madrid to Valencia and argue about whose fault it was, with lots of type 3 conditions: Si hubiéramos salido antes … Words: perder el tren, a toda prisa (in a great hurry), echar la culpa (to blame). Revise: el andén, el transbordo, retrasarse. // Zwei Freunde verpassen den Zug. // İki arkadaş treni kaçırıyor. // Dvoje prijatelja propusti voz.',
    r: 'anden transbordo retrasarse culpa a-tiempo echar-la-culpa taquilla',
    v: [
      v('perder el tren', 'expression', 'to miss the train (also: to miss an opportunity) // den Zug verpassen (auch: eine Chance verpassen) // treni kaçırmak (fırsatı kaçırmak) // propustiti voz (i: propustiti priliku)', { id: 'perder-el-tren' }),
      v('a toda prisa', 'expression', 'in a great hurry // in aller Eile // alelacele // na brzinu|u velikoj žurbi', { id: 'a-toda-prisa' }),
      v('trato hecho', 'expression', 'it’s a deal|deal // abgemacht // anlaştık // dogovoreno', { id: 'trato-hecho', reg: 'informal' }),
    ],
    s: [
      s('Salimos de casa a toda prisa y aun así perdimos el tren.', 'We left home in a great hurry and still missed the train. // Wir verließen in aller Eile das Haus und verpassten trotzdem den Zug. // Evden alelacele çıktık ama yine de treni kaçırdık. // Izašli smo iz kuće na brzinu i ipak propustili voz.', 'a toda prisa'),
      s('No me eches la culpa a mí, que tú tenías los billetes.', 'Don’t blame me, you had the tickets. // Gib nicht mir die Schuld, du hattest die Fahrkarten. // Suçu bana atma, biletler sendeydi. // Nemoj mene kriviti, ti si imao karte.', 'eches la culpa', { reg: 'informal' }),
    ],
    d: dl('We missed the train // Wir haben den Zug verpasst // Treni kaçırdık // Propustili smo voz', 'Two friends at Madrid’s Atocha station, five minutes too late. (Fictional characters.) // Zwei Freunde am Bahnhof Atocha, fünf Minuten zu spät. (Fiktive Personen.) // İki arkadaş Madrid’in Atocha istasyonunda, beş dakika geç kalmış. (Kurgusal kişiler.) // Dvoje prijatelja na madridskoj stanici Atocha, pet minuta prekasno. (Izmišljeni likovi.)', [
      ['Nuria', 'No me lo puedo creer. Acaba de salir. Si hubiéramos llegado cinco minutos antes …', 'I can’t believe it. It’s just left. If we had arrived five minutes earlier … // Ich fasse es nicht. Er ist gerade abgefahren. Wären wir fünf Minuten früher da gewesen … // İnanamıyorum. Az önce kalktı. Beş dakika erken gelseydik … // Ne mogu vjerovati. Upravo je otišao. Da smo stigli pet minuta ranije …'],
      ['Álex', 'Si no te hubieras parado a comprar café, lo habríamos cogido.', 'If you hadn’t stopped to buy coffee, we would have caught it. // Hättest du nicht angehalten, um Kaffee zu kaufen, hätten wir ihn erwischt. // Kahve almak için durmasaydın trene yetişirdik. // Da nisi stala kupiti kafu, uhvatili bismo ga.'],
      ['Nuria', 'Perdona, pero si tú no hubieras tardado veinte minutos en encontrar las llaves, habríamos salido a tiempo.', 'Sorry, but if you hadn’t taken twenty minutes to find the keys, we would have left on time. // Entschuldige, aber hättest du nicht zwanzig Minuten nach den Schlüsseln gesucht, wären wir rechtzeitig losgegangen. // Kusura bakma ama anahtarları bulmak için yirmi dakika harcamasaydın zamanında çıkardık. // Izvini, ali da ti nisi tražio ključeve dvadeset minuta, krenuli bismo na vrijeme.'],
      ['Álex', 'Vale, vale. No vamos a echarnos la culpa. ¿Qué hacemos ahora?', 'OK, OK. Let’s not blame each other. What do we do now? // Schon gut. Wir wollen uns nicht gegenseitig die Schuld geben. Was machen wir jetzt? // Tamam, tamam. Birbirimizi suçlamayalım. Şimdi ne yapıyoruz? // Dobro, dobro. Nećemo se međusobno kriviti. Šta ćemo sad?'],
      ['Nuria', 'Voy a preguntar en la taquilla. Si nos cambian el billete, podemos coger el de las doce.', 'I’ll ask at the ticket office. If they change our tickets, we can take the twelve o’clock train. // Ich frage am Schalter. Wenn sie uns die Fahrkarte umtauschen, können wir den um zwölf nehmen. // Gişeye sorayım. Biletimizi değiştirirlerse saat on ikidekine binebiliriz. // Pitat ću na blagajni. Ako nam zamijene kartu, možemo uhvatiti onaj u dvanaest.'],
      ['Álex', 'Pero llegaremos tarde a la comida de tu abuela. Si hubiéramos comprado billetes flexibles, no habría problema.', 'But we’ll be late for your grandmother’s lunch. If we had bought flexible tickets, there wouldn’t be a problem. // Aber wir kommen zu spät zum Mittagessen deiner Oma. Hätten wir flexible Tickets gekauft, gäbe es kein Problem. // Ama büyükannenin yemeğine geç kalacağız. Esnek bilet alsaydık sorun olmazdı. // Ali zakasnit ćemo na ručak kod tvoje nane. Da smo kupili fleksibilne karte, ne bi bilo problema.'],
      ['Nuria', 'Ya. La próxima vez, preparamos todo la noche anterior. Y el café, en casa.', 'I know. Next time we’ll get everything ready the night before. And coffee at home. // Ja. Nächstes Mal bereiten wir alles am Vorabend vor. Und den Kaffee zu Hause. // Biliyorum. Bir dahaki sefere her şeyi önceki akşam hazırlarız. Kahve de evde. // Znam. Sljedeći put sve pripremimo veče prije. I kafu kod kuće.'],
      ['Álex', 'Trato hecho. Llama a tu abuela y dile que guarde un poco de paella.', 'Deal. Call your grandmother and tell her to save some paella. // Abgemacht. Ruf deine Oma an und sag ihr, sie soll etwas Paella aufheben. // Anlaştık. Büyükanneni ara ve biraz paella ayırmasını söyle. // Dogovoreno. Nazovi nanu i reci joj da sačuva malo paelle.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Por qué, según Álex, perdieron el tren?', ['Porque Nuria se paró a comprar café.', 'Porque el tren salió antes de la hora.', 'Porque no tenían billete.'], 0),
      C('dialogue_comprehension', '¿Y según Nuria?', ['Porque Álex tardó veinte minutos en encontrar las llaves.', 'Porque había mucho tráfico.', 'Porque se equivocaron de estación.'], 0),
      C('speaker_intention', 'What does Álex mean with “No vamos a echarnos la culpa”? // Was meint Álex? // Álex ne demek istiyor? // Šta Álex misli?', ['He wants to stop arguing and find a solution. // Er will aufhören zu streiten. // Tartışmayı bırakıp çözüm bulmak istiyor. // Želi prestati se svađati i naći rješenje.', 'He thinks it is Nuria’s fault. // Er gibt Nuria die Schuld. // Nuria’nın suçu olduğunu düşünüyor. // Misli da je Nuria kriva.', 'He wants to go home. // Er will nach Hause. // Eve gitmek istiyor. // Želi ići kući.'], 0),
      Z('listen_complete', 'Si no te ___ parado a comprar café, lo ___ cogido.', ['hubieras', 'habríamos'], 'If you hadn’t stopped to buy coffee, we would have caught it. // Hättest du nicht für Kaffee angehalten, hätten wir ihn erwischt. // Kahve için durmasaydın yetişirdik. // Da nisi stala zbog kafe, uhvatili bismo ga.', { a: 'Si no te hubieras parado a comprar café, lo habríamos cogido.' }),
    ],
    xa: 'r0 d1',
  },
  5: {
    i: 'Read about discoveries that happened partly by chance: penicillin, the microwave oven and the sticky notes. Words: el hallazgo (find, discovery), el moho (mould), el invento (invention), la serendipia (serendipity), el inventor / la inventora. // Lies über zufällige Entdeckungen. // Tesadüfi keşifler hakkında okuyun. // Čitajte o slučajnim otkrićima.',
    r: 'casualidad por-casualidad laboratorio cientifico',
    v: [
      n('hallazgo', 'm', 'hallazgos', 'find|discovery // der Fund|die Entdeckung // buluş|keşif // otkriće|nalaz', { syn: ['descubrimiento'] }),
      n('moho', 'm', 'mohos', 'mould|mold // der Schimmel // küf // plijesan|buđ'),
      n('invento', 'm', 'inventos', 'invention // die Erfindung // icat // izum'),
      n('inventor', 'm', 'inventores', 'inventor // der Erfinder // mucit // izumitelj', { f: { feminine: 'inventora' } }),
      n('serendipia', 'f', 'serendipias', 'serendipity // die Serendipität|der glückliche Zufall // mutlu tesadüf // sretna slučajnost', { def: 'Hallazgo valioso que se produce de manera accidental.' }),
    ],
    s: [
      s('El hallazgo se publicó en una revista científica.', 'The discovery was published in a scientific journal. // Der Fund wurde in einer Fachzeitschrift veröffentlicht. // Buluş bilimsel bir dergide yayımlandı. // Otkriće je objavljeno u naučnom časopisu.', 'hallazgo'),
      s('Había moho en el pan, así que lo tiré.', 'There was mould on the bread, so I threw it away. // Auf dem Brot war Schimmel, also warf ich es weg. // Ekmekte küf vardı, ben de attım. // Na hljebu je bilo plijesni, pa sam ga bacio.', 'moho'),
      s('El microondas es un invento de mediados del siglo XX.', 'The microwave oven is a mid-20th-century invention. // Die Mikrowelle ist eine Erfindung aus der Mitte des 20. Jahrhunderts. // Mikrodalga fırın 20. yüzyılın ortalarına ait bir icattır. // Mikrovalna pećnica je izum iz sredine 20. stoljeća.', 'invento'),
      s('Muchos inventores reconocen que tuvieron suerte.', 'Many inventors admit that they were lucky. // Viele Erfinder geben zu, dass sie Glück hatten. // Birçok mucit şanslı olduklarını kabul eder. // Mnogi izumitelji priznaju da su imali sreće.', 'inventores'),
    ],
    rd: rd('Discoveries by chance // Zufällige Entdeckungen // Tesadüfi keşifler // Slučajna otkrića', 'article',
      'DESCUBRIMIENTOS POR CASUALIDAD: ¿Y SI NO HUBIERA PASADO?\n\nEn castellano existe una palabra preciosa para un fenómeno muy común en la historia de la ciencia: serendipia, es decir, un hallazgo valioso que se produce por accidente. Pero cuidado: la casualidad solo ayuda a quien sabe mirar.\n\nEl ejemplo más famoso es el de la penicilina. En 1928, el médico escocés Alexander Fleming volvió de vacaciones a su laboratorio de Londres y encontró que una de sus placas con bacterias se había contaminado con moho. Alrededor del moho, las bacterias habían desaparecido. Si Fleming hubiera tirado aquella placa sin mirarla, como habría hecho cualquiera con un cultivo estropeado, quizá el primer antibiótico habría tardado años en llegar. En lugar de eso, se preguntó por qué. Años después, otros investigadores consiguieron producir el medicamento en grandes cantidades, y en 1945 Fleming compartió el Premio Nobel de Medicina con dos de ellos, Howard Florey y Ernst Chain.\n\nOtra historia, menos dramática, es la del microondas. Según se suele contar, a mediados de los años cuarenta un ingeniero estadounidense, Percy Spencer, trabajaba con equipos de radar cuando notó que una chocolatina que llevaba en el bolsillo se había derretido. Otro habría pensado simplemente que hacía calor; él empezó a experimentar con palomitas de maíz. El resultado fue uno de los electrodomésticos más presentes en las cocinas de hoy.\n\nY un tercer caso: las notas adhesivas amarillas. Un químico había creado un pegamento tan débil que parecía un fracaso. Años más tarde, a un compañero suyo se le ocurrió usarlo para marcar las páginas de un libro de canciones sin estropearlas. De un «error» salió un producto que hoy encontramos en casi cualquier oficina.\n\n¿Qué tienen en común estas historias? Que el azar puso algo delante de alguien, pero fueron la curiosidad, el conocimiento y la paciencia los que convirtieron un accidente en un invento. Si aquellas personas no hubieran estado preparadas, la casualidad habría pasado de largo.',
      null,
      [
        q('main_idea', '¿Qué idea defiende el artículo?', ['La casualidad ayuda, pero hace falta curiosidad y conocimiento para aprovecharla.', 'Los grandes inventos son siempre fruto de la suerte.', 'Fleming inventó el microondas.'], 0),
        q('specific_information', '¿Qué encontró Fleming al volver de vacaciones?', ['Una placa con bacterias contaminada con moho.', 'Una chocolatina derretida.', 'Un pegamento muy débil.'], 0),
        q('true_false', 'Fleming recibió el Premio Nobel él solo.', TF, 1, 'He shared it with Howard Florey and Ernst Chain. // Er teilte ihn mit Florey und Chain. // Florey ve Chain ile paylaştı. // Podijelio ju je s Floreyem i Chainom.'),
        q('mc_comprehension', '¿Para qué se usó primero el pegamento «débil»?', ['Para marcar páginas de un libro de canciones.', 'Para cerrar sobres.', 'Para arreglar radares.'], 0),
        q('contextual_vocabulary', '«La casualidad habría pasado de largo» significa que la casualidad …', ['no habría tenido ningún efecto', 'habría llegado tarde', 'habría sido muy larga'], 0),
      ], [['la placa', 'plate (Petri dish) // die Platte|Petrischale // petri kabı // ploča|Petrijeva posuda'], ['derretirse', 'to melt // schmelzen // erimek // istopiti se'], ['el pegamento', 'glue // der Klebstoff // yapıştırıcı // ljepilo'], ['pasar de largo', 'to go by without stopping // vorbeigehen // durmadan geçip gitmek // proći pored']]),
    x: [
      C('missing_paragraph', 'Which sentence could close the paragraph about Spencer? // Welcher Satz könnte den Absatz über Spencer abschließen? // Spencer paragrafını hangi cümle bitirebilir? // Koja rečenica bi mogla zaključiti pasus o Spenceru?', ['Si no hubiera llevado aquella chocolatina, quizá nadie se habría dado cuenta tan pronto.', 'Spencer recibió el Premio Nobel de Medicina en 1945.', 'El moho es un tipo de bacteria muy peligrosa.'], 0),
      Z('multiple_blanks', 'Si Fleming ___ (tirar) la placa, el antibiótico quizá ___ (tardar) años en llegar.', ['hubiera tirado|hubiese tirado', 'habría tardado|hubiera tardado'], 'If Fleming had thrown the plate away, the antibiotic might have taken years to arrive. // Hätte Fleming die Platte weggeworfen, hätte das Antibiotikum vielleicht Jahre gebraucht. // Fleming kabı atsaydı antibiyotiğin gelmesi belki yıllar sürerdi. // Da je Fleming bacio ploču, antibiotik bi možda stigao godinama kasnije.'),
      W('summarization', 'Summarise the article in 70–90 words. Include one sentence with si + pluperfect subjunctive. // Fasse den Artikel zusammen. // Makaleyi özetleyin. // Sažmite članak.', 70, 90, 'El artículo explica que muchos descubrimientos se produjeron por serendipia, es decir, por casualidad. Fleming descubrió la penicilina en 1928 al ver que el moho había eliminado las bacterias de una placa. Spencer notó que una chocolatina se había derretido cerca de un radar y así nació el microondas. Las notas adhesivas surgieron de un pegamento débil. Si estas personas no hubieran sido curiosas, el azar no habría servido de nada.', ['the three examples // die drei Beispiele // üç örnek // tri primjera', 'the main idea // die Hauptidee // ana fikir // glavna ideja', 'one type 3 condition // eine irreale Bedingung der Vergangenheit // bir gerçek dışı geçmiş koşul // jedan nestvarni uslov u prošlosti'], { rubric: ['task', 'grammar', 'coherence'] }),
    ],
    xa: 'o0 t2 d3',
  },
  6: {
    i: 'Three types of conditions together. Type 1 (real): si + present → present / future / imperative. Type 2 (unreal now): si + imperfect subjunctive → conditional. Type 3 (unreal past): si + pluperfect subjunctive → conditional perfect or pluperfect subjunctive. Also de + perfect infinitive: De haberlo sabido, … // Drei Bedingungstypen. // Üç koşul tipi. // Tri tipa uslova.',
    r: 'consecuencia',
    v: [
      v('de haberlo sabido', 'expression', 'had I known // hätte ich das gewusst // bunu bilseydim // da sam to znao', { id: 'de-haberlo-sabido', reg: 'formal' }),
    ],
    s: [
      s('Si tengo tiempo esta tarde, te ayudo con la mudanza.', 'If I have time this afternoon, I’ll help you with the move. // Wenn ich heute Nachmittag Zeit habe, helfe ich dir beim Umzug. // Bu öğleden sonra vaktim olursa taşınmana yardım ederim. // Ako danas popodne budem imao vremena, pomoći ću ti oko selidbe.', 'tengo'),
      s('Si tuviera tiempo, te ayudaría, pero hoy trabajo hasta tarde.', 'If I had time, I would help you, but today I’m working late. // Wenn ich Zeit hätte, würde ich dir helfen, aber heute arbeite ich lange. // Vaktim olsa yardım ederdim ama bugün geç saate kadar çalışıyorum. // Kad bih imao vremena, pomogao bih ti, ali danas radim do kasno.', 'tuviera'),
      s('De haberlo sabido, habría traído el coche.', 'Had I known, I would have brought the car. // Hätte ich das gewusst, hätte ich das Auto mitgebracht. // Bunu bilseydim arabayı getirirdim. // Da sam to znao, donio bih auto.', 'De haberlo sabido'),
    ],
    g: gn('es-g-si-past-unreal', 'Type 1: Si llueve, no salimos. Type 2: Si lloviera, no saldríamos. Type 3: Si hubiera llovido, no habríamos salido / no hubiéramos salido. Never conditional, future or present subjunctive after si. De + perfect infinitive = si + pluperfect subjunctive (formal). // Typ 1, 2, 3; nach si nie Konditional. // 1., 2., 3. tip; si’den sonra şart kipi yok. // Tip 1, 2, 3; poslije si nikad kondicional.',
      [['Si no hubiera llovido, habríamos cenado en la terraza.', 'If it hadn’t rained, we would have had dinner on the terrace. // Hätte es nicht geregnet, hätten wir auf der Terrasse gegessen. // Yağmur yağmasaydı terasta yemek yerdik. // Da nije padala kiša, večerali bismo na terasi.']]),
    x: [
      K('word_categorization', [['type 1 // Typ 1 // 1. tip // tip 1', ['Si llamas, contesto.', 'Si estudias, aprobarás.']], ['type 2 // Typ 2 // 2. tip // tip 2', ['Si llamaras, contestaría.', 'Si estudiaras, aprobarías.']], ['type 3 // Typ 3 // 3. tip // tip 3', ['Si hubieras llamado, habría contestado.', 'Si hubieras estudiado, habrías aprobado.']]], { i: 'Sort the conditions. // Ordne die Bedingungen. // Koşulları sınıflandırın. // Razvrstajte uslove.' }),
      I('sentence_transformation', 'Rewrite with “De + haber …”: “Si hubiera sabido que estabas enfermo, te habría llamado.” // Umformulieren. // Yeniden yazın. // Preformulišite.', 'De haber sabido que estabas enfermo, te habría llamado.|De haber sabido que estabas enfermo, te hubiera llamado.'),
      C('correct_sentence_selection', 'Which sentence is NOT correct? // Welcher Satz ist NICHT richtig? // Hangi cümle doğru DEĞİL? // Koja rečenica NIJE tačna?', ['Si habría tenido dinero, habría viajado.', 'Si hubiera tenido dinero, habría viajado.', 'Si hubiese tenido dinero, hubiera viajado.'], 0),
      Z('multiple_blanks', 'Si mañana ___ (hacer) bueno, iremos a la playa. Si ___ (hacer) bueno ahora, estaríamos en la playa. Si ayer ___ (hacer) bueno, habríamos ido a la playa.', ['hace', 'hiciera|hiciese', 'hubiera hecho|hubiese hecho'], 'If the weather is good tomorrow, we’ll go to the beach. If the weather were good now, we’d be at the beach. If the weather had been good yesterday, we would have gone to the beach. // Wenn morgen schönes Wetter ist, gehen wir an den Strand. Wäre jetzt schönes Wetter, wären wir am Strand. Wäre gestern schönes Wetter gewesen, wären wir an den Strand gegangen. // Yarın hava güzel olursa plaja gideceğiz. Şimdi hava güzel olsa plajda olurduk. Dün hava güzel olsaydı plaja giderdik. // Ako sutra bude lijepo, ići ćemo na plažu. Da je sada lijepo, bili bismo na plaži. Da je jučer bilo lijepo, išli bismo na plažu.'),
    ],
    xa: 'o2 t1 d0',
  },
  7: {
    i: 'Listen to a fictional podcast about things people did not do. Three listeners talk about a job abroad, the piano and a grandfather. Notice type 3 conditions and mixed conditions (Si no lo hubiera dejado, hoy tocaría bien). // Hör einen Podcast über verpasste Chancen. // Kaçırılan fırsatlar hakkında bir podcast dinleyin. // Poslušajte podcast o propuštenim prilikama.',
    r: 'remordimiento arrepentimiento desaprovechar oportunidad nunca-es-tarde',
    v: [
      aj('estancado', 'estancada', 'stuck|stagnant // festgefahren|stagnierend // tıkanmış|durgun // zaglavljen|u zastoju', { n: 'sentirse estancado = to feel stuck. // sich festgefahren fühlen. // kendini tıkanmış hissetmek. // osjećati se zaglavljeno.' }),
    ],
    s: [
      s('Llevaba años en el mismo puesto y se sentía estancado.', 'He had been in the same job for years and felt stuck. // Er war seit Jahren auf derselben Stelle und fühlte sich festgefahren. // Yıllardır aynı pozisyondaydı ve kendini tıkanmış hissediyordu. // Godinama je bio na istom radnom mjestu i osjećao se zaglavljeno.', 'estancado'),
    ],
    x: [
      C('extended_listening', '¿Por qué rechazó Tomás el trabajo en Chile?', ['Le daba miedo estar lejos de su familia.', 'El sueldo era bajo.', 'No hablaba bien español.'], 0, { a: A7 }),
      C('extended_listening', '¿Por qué no lo lamenta demasiado?', ['Porque gracias a quedarse conoció a su mujer.', 'Porque Chile no le gusta.', 'Porque después fue de vacaciones.'], 0, { a: A7 }),
      C('extended_listening', '¿Qué hizo Marta hace dos años?', ['Volvió a tocar el piano.', 'Dejó el piano.', 'Se mudó a Cuenca.'], 0, { a: A7 }),
      C('extended_listening', '¿Qué consejo da Ignacio?', ['No dejar para mañana las visitas que se pueden hacer hoy.', 'Aceptar siempre los trabajos en el extranjero.', 'Aprender un instrumento de niño.'], 0, { a: A7 }),
      M('listen_match', [['Tomás', 'un trabajo en Chile'], ['Marta', 'el piano'], ['Ignacio', 'su abuelo']], { i: 'Who talks about what? // Wer spricht worüber? // Kim neyden söz ediyor? // Ko govori o čemu?', a: A7 }),
    ],
    xa: 'l0',
  },
  8: {
    i: 'Speaking: talk about an important decision in your life (real or imagined). Explain the situation, what you decided, and what would have happened if you had chosen differently. Useful: En aquel momento …, Me lo pensé mucho, Si hubiera …, habría …; Ahora estaría …; No me arrepiento de …; Quién sabe … // Sprich über eine wichtige Entscheidung. // Önemli bir karar hakkında konuşun. // Govorite o važnoj odluci.',
    r: 'encrucijada rumbo vacilar quien-sabe',
    v: [
      v('pensárselo', 'expression', 'to think it over // es sich überlegen // iyice düşünmek // dobro razmisliti', { id: 'pensarselo', n: 'Me lo pensé mucho = I thought it over a lot. // Ich habe es mir gut überlegt. // Çok düşündüm. // Dugo sam razmišljao.' }),
    ],
    s: [
      s('Me lo pensé mucho antes de mudarme a otra ciudad.', 'I thought it over a lot before moving to another city. // Ich habe es mir lange überlegt, bevor ich in eine andere Stadt zog. // Başka bir şehre taşınmadan önce çok düşündüm. // Dugo sam razmišljao prije nego što sam se preselio u drugi grad.', 'Me lo pensé'),
    ],
    x: [
      P('presentation', { q: 'Talk for 2 minutes about an important decision: the situation, the options, what you chose and why, what would have happened with the other option (type 3 and mixed conditions), and how you feel about it today. // Sprich zwei Minuten über eine wichtige Entscheidung. // İki dakika önemli bir karar hakkında konuşun. // Govorite dvije minute o važnoj odluci.', m: 'Hace seis años me encontré en una encrucijada: podía quedarme en Sarajevo con un trabajo seguro o irme a Madrid a hacer un máster. Me lo pensé mucho, porque mis padres no querían que me fuera tan lejos. Al final me fui. Si me hubiera quedado, seguramente habría ascendido en mi antigua empresa, pero no habría aprendido español ni habría conocido a mis mejores amigos. Ahora trabajo en una empresa internacional y estoy contenta. Si no hubiera dado aquel paso, hoy sería otra persona. No me arrepiento, aunque a veces echo de menos a mi familia. Quién sabe dónde estaría si hubiera elegido el otro camino.' }),
      P('answer_spoken_question', { q: '¿Hay algo que no hiciste y que te habría gustado hacer? ¿Qué habría cambiado en tu vida?', m: 'Me habría gustado estudiar un año en el extranjero durante la carrera. Si lo hubiera hecho, ahora hablaría mejor inglés y quizá habría encontrado trabajo fuera. Pero todavía puedo hacer un curso de verano.' }),
      R('interactive_conversation', 'A friend tells you about a decision they regret. Listen, react and give a constructive answer. // Ein Freund erzählt dir von einer Entscheidung, die er bereut. // Bir arkadaşınız pişman olduğu bir kararı anlatıyor. // Prijatelj vam priča o odluci koju žali.', [
        ['Amigo', 'No dejo de pensar en que debería haber aceptado aquella beca en Italia.', 'I can’t stop thinking that I should have accepted that scholarship in Italy. // Ich muss ständig daran denken, dass ich das Stipendium in Italien hätte annehmen sollen. // O İtalya bursunu kabul etmem gerektiğini düşünmeden duramıyorum. // Ne prestajem misliti da sam trebao prihvatiti onu stipendiju u Italiji.'],
        ['Tú', 'Te entiendo, pero si te hubieras ido, no habrías …', true],
        ['Amigo', 'Ya, pero ahora me siento estancado.', 'Yes, but now I feel stuck. // Ja, aber jetzt fühle ich mich festgefahren. // Evet ama şimdi kendimi tıkanmış hissediyorum. // Da, ali sad se osjećam zaglavljeno.'],
        ['Tú', 'Nunca es tarde. ¿Por qué no …?', true],
      ]),
    ],
    xa: 'r0',
  },
  9: {
    i: 'Writing: give a well-known story (a film, a novel, a fairy tale or a historical event) a different ending. Explain what happened, then what would have happened if one thing had been different. Use type 3 and mixed conditions, connectors (en ese caso, por lo tanto, en cambio) and the conditional perfect. // Gib einer bekannten Geschichte ein anderes Ende. // Bilinen bir hikâyeye farklı bir son yazın. // Dajte poznatoj priči drugačiji kraj.',
    r: 'consecuencia azar destino',
    v: [
      v('en ese caso', 'expression', 'in that case // in diesem Fall // bu durumda // u tom slučaju', { id: 'en-ese-caso' }),
    ],
    s: [
      s('En ese caso, la historia habría terminado de otra manera.', 'In that case, the story would have ended differently. // In diesem Fall wäre die Geschichte anders ausgegangen. // Bu durumda hikâye başka türlü biterdi. // U tom slučaju, priča bi završila drugačije.', 'En ese caso'),
    ],
    x: [
      W('story', 'Choose a well-known story (e.g. Cinderella, Romeo and Juliet or a film you like) and write a different ending (150–190 words). First summarise the original in 2–3 sentences, then change one event and tell what would have happened. Use at least four type 3 or mixed conditions. // Schreib ein anderes Ende für eine bekannte Geschichte. // Bilinen bir hikâyeye farklı bir son yazın. // Napišite drugačiji kraj poznate priče.', 150, 190, 'En el cuento de Cenicienta, una joven maltratada por su madrastra va al baile del príncipe gracias a su hada madrina. A medianoche huye y pierde un zapato de cristal, y el príncipe la encuentra gracias a él.\n\n¿Y si Cenicienta no hubiera perdido el zapato? En ese caso, el príncipe no habría tenido ninguna pista para buscarla. Probablemente la habría buscado durante semanas sin éxito, y al final su padre le habría obligado a casarse con una princesa de un reino vecino. Cenicienta, en cambio, habría seguido limpiando la casa de su madrastra… o quizás no. Si hubiera sido más valiente aquella noche, le habría dicho al príncipe su nombre antes de huir. Además, si el hada madrina le hubiera dado un vestido normal y no uno mágico, no habría tenido que salir corriendo a medianoche.\n\nEn mi versión, Cenicienta ahorra, abre una pequeña pastelería y conoce al príncipe años después, cuando él entra a comprar pasteles. Si se hubieran conocido así desde el principio, hoy no necesitaríamos zapatos de cristal.', ['short summary of the original // kurze Zusammenfassung // kısa özet // kratak sažetak', 'one changed event // ein geändertes Ereignis // değiştirilen bir olay // jedan promijenjen događaj', 'four type 3 / mixed conditions // vier irreale / gemischte Bedingungen // dört gerçek dışı / karışık koşul // četiri nestvarna / miješana uslova', 'connectors // Konnektoren // bağlaçlar // veznici'], { rubric: ['task', 'grammar', 'structure', 'coherence', 'vocabulary'] }),
      O('word_ordering', 'Put in order: “If Romeo had waited, Juliet would have woken up.” // Ordne. // Sıralayın. // Poredajte.', 'Si Romeo hubiera esperado, Julieta se habría despertado', { alts: [['Julieta', 'se', 'habría', 'despertado', 'si', 'Romeo', 'hubiera', 'esperado']] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: decisions and chance, the pluperfect subjunctive, the conditional perfect, and the three types of si-clauses. // Wiederholung: irreale Vergangenheit. // Tekrar: gerçekleşmemiş geçmiş. // Ponavljanje: nestvarna prošlost.',
    r: '*',
    s: [
      s('Si hubieras leído las instrucciones, no lo habrías roto.', 'If you had read the instructions, you wouldn’t have broken it. // Hättest du die Anleitung gelesen, hättest du es nicht kaputt gemacht. // Talimatları okusaydın onu kırmazdın. // Da si pročitao upute, ne bi ga slomio.', 'hubieras leído'),
      s('Nos alegró que hubierais venido desde tan lejos.', 'We were glad you had come from so far away. // Wir freuten uns, dass ihr von so weit her gekommen wart. // Bu kadar uzaktan gelmiş olmanıza sevindik. // Bilo nam je drago što ste došli izdaleka.', 'hubierais venido'),
      s('Podríamos haber ido en tren, pero preferimos el coche.', 'We could have gone by train, but we preferred the car. // Wir hätten mit dem Zug fahren können, aber wir zogen das Auto vor. // Trenle gidebilirdik ama arabayı tercih ettik. // Mogli smo ići vozom, ali smo više voljeli auto.', 'Podríamos haber ido'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('tense_selection', 'Si me ___ invitado, habría ido encantada.', ['hubieras', 'habrías', 'hayas'], 0),
      I('translate_sentence', 'Translate: “If we had left earlier, we wouldn’t have missed the train.” // Übersetze. // Çevirin. // Prevedite.', 'Si hubiéramos salido antes, no habríamos perdido el tren.|Si hubiésemos salido antes, no habríamos perdido el tren.|Si hubiéramos salido antes, no hubiéramos perdido el tren.'),
      I('grammar_correction', 'Correct: “Si habría estudiado más, habría aprobado.” // Korrigiere. // Düzeltin. // Ispravite.', 'Si hubiera estudiado más, habría aprobado.|Si hubiese estudiado más, habría aprobado.|Si hubiera estudiado más, hubiera aprobado.'),
      C('correct_sentence_selection', 'Which sentence expresses a reproach? // Welcher Satz ist ein Vorwurf? // Hangi cümle sitem ifade eder? // Koja rečenica izražava prigovor?', ['Deberías habérmelo dicho antes.', 'Te lo diré antes.', 'Si me lo dices antes, mejor.'], 0),
      Z('multiple_blanks', 'Ojalá ___ (yo, aprovechar) aquella oportunidad. Si lo ___ (hacer), ahora ___ (vivir) en Lisboa.', ['hubiera aprovechado|hubiese aprovechado', 'hubiera hecho|hubiese hecho', 'viviría'], 'I wish I had taken that opportunity. If I had done it, I would live in Lisbon now. // Hätte ich diese Chance doch genutzt. Hätte ich es getan, würde ich jetzt in Lissabon leben. // Keşke o fırsatı değerlendirseydim. Yapsaydım şimdi Lizbon’da yaşıyor olurdum. // Kamo sreće da sam iskoristio tu priliku. Da jesam, sada bih živio u Lisabonu.'),
      W('essay', 'Write 130–160 words: “Una decisión que cambió mi vida” (real or invented). Use the pluperfect subjunctive, the conditional perfect and at least one mixed condition. // Schreib über eine Entscheidung, die dein Leben veränderte. // Hayatınızı değiştiren bir karar hakkında yazın. // Pišite o odluci koja vam je promijenila život.', 130, 160, 'Cuando terminé el instituto, todos mis amigos se matricularon en la universidad de nuestra ciudad. Yo vacilé mucho, porque me apetecía estudiar Turismo en Málaga. Mis padres preferían que me quedara cerca. Al final me fui, y fue la mejor elección de mi vida. Si me hubiera quedado, habría estudiado algo que no me interesaba y probablemente habría cambiado de carrera. En Málaga hice prácticas en un hotel y allí conocí a la directora que, años después, me contrató. Si no hubiera dado aquel paso, hoy no trabajaría en lo que me gusta. A veces pienso que tuve suerte, pero también creo que el azar solo ayuda a quien se arriesga.', ['the situation and the choice // Situation und Wahl // durum ve seçim // situacija i izbor', 'pluperfect subjunctive + conditional perfect // Subjunktiv Plusquamperfekt + Konditional II // dilek miş’li geçmişi + bileşik şart // pluskvamperfekt subjunktiva + kondicional II', 'one mixed condition // eine gemischte Bedingung // bir karışık koşul // jedan miješani uslov'], { rubric: ['task', 'grammar', 'structure', 'coherence', 'vocabulary'] }),
    ],
    xa: 'd0 o1 l2',
  },
};
