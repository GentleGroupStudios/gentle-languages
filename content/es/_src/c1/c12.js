const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Análisis de un discurso de campaña ficticio. Habla una profesora de comunicación política, Pilar Ochoa (personaje ficticio), en un programa de radio ficticio. — Presentador: Pilar, hemos escuchado el fragmento del discurso del candidato ficticio Martín Lezcano. ¿Qué recursos ves? — Pilar: Varios, y muy clásicos. Empieza con una pregunta retórica: «¿Hasta cuándo vamos a esperar?». No espera respuesta; busca que el público sienta impaciencia. Luego viene una anáfora: «Queremos un pueblo con trabajo, queremos un pueblo con escuelas, queremos un pueblo con futuro». La repetición crea ritmo y facilita el aplauso. — Presentador: ¿Y la antítesis? — Pilar: Está en la frase central: «Ellos hablan del pasado; nosotros, del mañana». Fíjate en que además hay una elipsis: el verbo no se repite. Es una construcción muy eficaz porque divide el mundo en dos y coloca al orador en el lado bueno. — Presentador: ¿Es manipulación? — Pilar: No necesariamente. Todos los discursos persuasivos usan recursos retóricos; la retórica, en sí, no es buena ni mala. La pregunta es si los recursos acompañan a argumentos o los sustituyen. En este fragmento, por ejemplo, hay mucho pathos, mucha emoción, pero muy poco logos: ni un dato, ni una propuesta concreta. Cuanto más emotivo es un discurso y menos datos ofrece, más atención debería prestar el oyente. — Presentador: Un consejo para escuchar discursos. — Pilar: Hacerse siempre dos preguntas: qué me están haciendo sentir y qué me están diciendo de verdad.';

module.exports = {
  1: {
    i: 'Figures of speech: la figura retórica, la anáfora (repetition at the start), la antítesis (contrast), la hipérbole (exaggeration), el paralelismo, la enumeración, la gradación (climax), la personificación, la aliteración, el juego de palabras. Adjective: retórico. Revise: la metáfora, la retórica, la rima. // Stilfiguren. // Söz sanatları. // Stilske figure.',
    r: 'metafora retorica rima',
    v: [
      v('figura retórica', 'noun', 'figure of speech // die Stilfigur // söz sanatı // stilska figura', { id: 'figura-retorica', g: 'f', pl: 'figuras retóricas' }),
      aj('retórico', 'retórica', 'rhetorical // rhetorisch // retorik // retorički', { id: 'retorico-adj' }),
      n('anáfora', 'f', 'anáforas', 'anaphora (repetition at the start) // die Anapher // anafora|baş yinelemesi // anafora', { id: 'anafora' }),
      n('antítesis', 'f', 'las antítesis', 'antithesis // die Antithese // karşıtlık|tezat // antiteza', { id: 'antitesis' }),
      n('hipérbole', 'f', 'hipérboles', 'hyperbole|exaggeration // die Hyperbel|Übertreibung // abartma|mübalağa // hiperbola', { id: 'hiperbole' }),
      n('paralelismo', 'm', 'paralelismos', 'parallelism // der Parallelismus // koşutluk|paralellik // paralelizam'),
      n('enumeración', 'f', 'enumeraciones', 'enumeration|list // die Aufzählung // sayma|sıralama // nabrajanje', { id: 'enumeracion' }),
      n('gradación', 'f', 'gradaciones', 'climax|gradation // die Steigerung|Klimax // derecelendirme // gradacija', { id: 'gradacion' }),
      n('personificación', 'f', 'personificaciones', 'personification // die Personifikation // kişileştirme // personifikacija', { id: 'personificacion' }),
      n('aliteración', 'f', 'aliteraciones', 'alliteration // die Alliteration // aliterasyon|ses yinelemesi // aliteracija', { id: 'aliteracion' }),
      v('juego de palabras', 'noun', 'pun|wordplay // das Wortspiel // kelime oyunu // igra riječi', { id: 'juego-de-palabras', g: 'm', pl: 'juegos de palabras' }),
    ],
    s: [
      s('La metáfora es la figura retórica más conocida.', 'Metaphor is the best-known figure of speech. // Die Metapher ist die bekannteste Stilfigur. // Metafor en bilinen söz sanatıdır. // Metafora je najpoznatija stilska figura.', 'figura retórica'),
      s('Hizo una pregunta puramente retórica; no esperaba respuesta.', 'She asked a purely rhetorical question; she didn’t expect an answer. // Sie stellte eine rein rhetorische Frage; sie erwartete keine Antwort. // Tamamen retorik bir soru sordu; cevap beklemiyordu. // Postavila je čisto retoričko pitanje; nije očekivala odgovor.', 'retórica'),
      s('«Queremos trabajo, queremos escuelas, queremos futuro» es una anáfora.', '“We want work, we want schools, we want a future” is an anaphora. // „Wir wollen Arbeit, wir wollen Schulen, wir wollen Zukunft“ ist eine Anapher. // «İş istiyoruz, okul istiyoruz, gelecek istiyoruz» bir anaforadır. // „Želimo posao, želimo škole, želimo budućnost“ je anafora.', 'anáfora'),
      s('«Es tan corto el amor y tan largo el olvido» contiene una antítesis.', '“Love is so short and forgetting so long” contains an antithesis. // „So kurz ist die Liebe und so lang das Vergessen“ enthält eine Antithese. // «Aşk o kadar kısa, unutmak o kadar uzun» bir karşıtlık içerir. // „Ljubav je tako kratka, a zaborav tako dug“ sadrži antitezu.', 'antítesis'),
      s('«Te lo he dicho un millón de veces» es una hipérbole.', '“I’ve told you a million times” is a hyperbole. // „Ich habe es dir eine Million Mal gesagt“ ist eine Hyperbel. // «Sana bunu milyon kez söyledim» bir abartmadır. // „Rekao sam ti milion puta“ je hiperbola.', 'hipérbole'),
      s('El paralelismo da ritmo y equilibrio a la frase.', 'Parallelism gives rhythm and balance to the sentence. // Der Parallelismus verleiht dem Satz Rhythmus und Gleichgewicht. // Koşutluk cümleye ritim ve denge verir. // Paralelizam daje rečenici ritam i ravnotežu.', 'paralelismo'),
      s('La enumeración de problemas parecía no tener fin.', 'The list of problems seemed endless. // Die Aufzählung der Probleme schien kein Ende zu nehmen. // Sorunların sıralanması bitmeyecek gibiydi. // Nabrajanje problema kao da nije imalo kraja.', 'enumeración'),
      s('«Llegué, vi, vencí» es un ejemplo clásico de gradación.', '“I came, I saw, I conquered” is a classic example of climax. // „Ich kam, sah und siegte“ ist ein klassisches Beispiel für eine Steigerung. // «Geldim, gördüm, yendim» klasik bir derecelendirme örneğidir. // „Dođoh, vidjeh, pobijedih“ klasičan je primjer gradacije.', 'gradación'),
      s('En el poema, la ciudad duerme y el río canta: es una personificación.', 'In the poem the city sleeps and the river sings: it is a personification. // Im Gedicht schläft die Stadt und der Fluss singt: eine Personifikation. // Şiirde şehir uyuyor, nehir şarkı söylüyor: bu bir kişileştirme. // U pjesmi grad spava, a rijeka pjeva: to je personifikacija.', 'personificación'),
      s('La repetición del sonido «s» crea una aliteración suave.', 'The repetition of the “s” sound creates a soft alliteration. // Die Wiederholung des „s“-Lautes erzeugt eine sanfte Alliteration. // “s” sesinin tekrarı yumuşak bir aliterasyon yaratıyor. // Ponavljanje glasa „s“ stvara blagu aliteraciju.', 'aliteración'),
      s('El titular era un ingenioso juego de palabras.', 'The headline was a clever pun. // Die Schlagzeile war ein geistreiches Wortspiel. // Başlık zekice bir kelime oyunuydu. // Naslov je bio duhovita igra riječi.', 'juego de palabras'),
    ],
    x: [
      M('definition_matching', [['anáfora', 'repetición de palabras al principio de frases'], ['antítesis', 'contraposición de dos ideas'], ['hipérbole', 'exageración'], ['personificación', 'atribuir cualidades humanas a cosas']], { i: MT }),
      C('mc_comprehension', '«Estoy muerto de hambre.» ¿Qué figura es?', ['Hipérbole.', 'Anáfora.', 'Aliteración.'], 0),
      C('mc_comprehension', '«Unos nacen con estrella y otros nacen estrellados.» ¿Qué figuras contiene?', ['Antítesis y juego de palabras.', 'Enumeración y gradación.', 'Personificación.'], 0),
    ],
    xa: 'o0 t2 d4 a7',
  },
  2: {
    i: 'Rhetorical devices in context: repetition (anaphora, parallelism) creates rhythm and helps memory; antithesis creates contrast; the rule of three gives a sense of completeness; rhetorical questions involve the listener; hyperbole intensifies emotion. Words: emotivo, apelar a (to appeal to), calar (to sink in, to resonate), pegadizo (catchy). // Stilfiguren im Kontext. // Bağlamda söz sanatları. // Stilske figure u kontekstu.',
    r: 'persuadir persuasivo convencer emocion',
    v: [
      aj('emotivo', 'emotiva', 'moving|emotional // bewegend|emotional // duygusal|dokunaklı // emotivan|dirljiv'),
      vb('apelar', 'apelo,apela', 'to appeal (to) // appellieren (an) // … -e seslenmek // apelovati (na)', { id: 'apelar-a', n: 'apelar a la emoción, a la razón. // apelar a. // apelar a. // apelar a.' }),
      vb('calar', 'calo,cala', 'to sink in|to resonate // ankommen|wirken // etkilemek|işlemek // prodrijeti|doprijeti', { id: 'calar-mensaje', n: 'El mensaje caló en la gente = the message resonated. // Die Botschaft kam an. // Mesaj insanlara işledi. // Poruka je doprla do ljudi.' }),
      aj('pegadizo', 'pegadiza', 'catchy // eingängig // akılda kalıcı // pamtljiv|zarazan'),
    ],
    s: [
      s('Fue un discurso muy emotivo; mucha gente lloró.', 'It was a very moving speech; many people cried. // Es war eine sehr bewegende Rede; viele weinten. // Çok duygusal bir konuşmaydı; pek çok kişi ağladı. // Bio je to vrlo emotivan govor; mnogi su plakali.', 'emotivo'),
      s('La campaña apela más a la emoción que a la razón.', 'The campaign appeals more to emotion than to reason. // Die Kampagne appelliert mehr an Gefühle als an den Verstand. // Kampanya akıldan çok duyguya sesleniyor. // Kampanja više apeluje na emocije nego na razum.', 'apela'),
      s('El mensaje caló enseguida entre los jóvenes.', 'The message immediately resonated with young people. // Die Botschaft kam bei den Jugendlichen sofort an. // Mesaj gençler arasında hemen tuttu. // Poruka je odmah doprla do mladih.', 'caló'),
      s('La canción del anuncio es tan pegadiza que no me la quito de la cabeza.', 'The advert’s song is so catchy that I can’t get it out of my head. // Das Lied aus der Werbung ist so eingängig, dass es mir nicht aus dem Kopf geht. // Reklam şarkısı o kadar akılda kalıcı ki kafamdan çıkmıyor. // Pjesma iz reklame je toliko zarazna da mi ne izlazi iz glave.', 'pegadiza'),
    ],
    g: gn('es-g-rhetorical-devices', 'Main functions: repetition (anaphora, parallelism) → rhythm and memory; antithesis → contrast and clarity; rule of three / gradation → completeness and climax; rhetorical question → involvement; hyperbole → emotion; metaphor → vividness. In academic or formal writing use them sparingly; in speeches and advertising they are central. Analysing a text means naming the device, quoting it and explaining its effect. // Stilfiguren: Funktion und Wirkung. // Söz sanatları: işlev ve etki. // Stilske figure: funkcija i učinak.',
      [['No es el momento de dividir, sino de sumar; no es el momento de hablar, sino de actuar.', 'It is not the time to divide but to add; it is not the time to talk but to act. // Es ist nicht die Zeit zu spalten, sondern zu vereinen; nicht zu reden, sondern zu handeln. // Bölme değil birleştirme zamanı; konuşma değil harekete geçme zamanı. // Nije vrijeme za dijeljenje, nego za spajanje; nije vrijeme za priču, nego za djelovanje.']]),
    x: [
      K('word_categorization', [['repetition // Wiederholung // tekrar // ponavljanje', ['la anáfora', 'el paralelismo', 'la aliteración']], ['contrast // Kontrast // karşıtlık // kontrast', ['la antítesis']], ['intensity // Intensität // yoğunluk // intenzitet', ['la hipérbole', 'la gradación']]], { i: 'Sort the devices by effect. // Ordne nach Wirkung. // Etkiye göre sınıflandırın. // Razvrstajte po učinku.' }),
      C('mc_comprehension', '¿Qué efecto busca la anáfora en un discurso?', ['Crear ritmo y facilitar que el mensaje se recuerde.', 'Dar datos precisos.', 'Ocultar información.'], 0),
      I('sentence_transformation', 'Rewrite as an antithesis with “no … sino …”: “Necesitamos acción. Las palabras no bastan.” // Als Antithese. // Karşıtlık olarak. // Kao antitezu.', 'No necesitamos palabras, sino acción.|No necesitamos palabras, sino hechos.'),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Read an essay on Aristotle’s three modes of persuasion in advertising: ethos (credibility), pathos (emotion), logos (reason). Words: el orador, la audiencia, racional, la lógica, la falacia. // Ethos, Pathos, Logos. // Ethos, pathos, logos. // Etos, patos, logos.',
    r: 'credibilidad argumento falacia publicidad anuncio persuadir orador apelar-a emotivo',
    v: [
      aj('racional', 'racional', 'rational // rational // akılcı|rasyonel // racionalan'),
      n('lógica', 'f', '-', 'logic // die Logik // mantık // logika', { id: 'logica' }),
      n('audiencia', 'f', 'audiencias', 'audience // das Publikum|die Zuhörerschaft // dinleyici kitlesi // publika|auditorij', { id: 'audiencia-publico', n: 'Also: hearing (in court). // Auch: Anhörung. // Ayrıca: duruşma. // Takođe: ročište.' }),
    ],
    s: [
      s('Una decisión racional no siempre es la más popular.', 'A rational decision is not always the most popular one. // Eine rationale Entscheidung ist nicht immer die beliebteste. // Rasyonel bir karar her zaman en popüler olan değildir. // Racionalna odluka nije uvijek najpopularnija.', 'racional'),
      s('Su razonamiento no tiene ninguna lógica.', 'His reasoning has no logic at all. // Seine Argumentation hat keinerlei Logik. // Akıl yürütmesinde hiçbir mantık yok. // Njegovo rasuđivanje nema nikakve logike.', 'lógica'),
      s('Hay que adaptar el mensaje a la audiencia.', 'You have to adapt the message to the audience. // Man muss die Botschaft an das Publikum anpassen. // Mesajı dinleyici kitlesine uyarlamak gerekir. // Poruku treba prilagoditi publici.', 'audiencia'),
    ],
    rd: rd('Aristotle in advertising // Aristoteles in der Werbung // Reklamda Aristoteles // Aristotel u reklamama', 'essay',
      'ARISTÓTELES EN LA PUBLICIDAD\nEnsayo breve publicado en un blog ficticio de comunicación.\n\nHace más de dos mil años, Aristóteles distinguió en su Retórica tres modos de persuadir: el ethos, que se apoya en la credibilidad de quien habla; el pathos, que busca despertar emociones en la audiencia; y el logos, que se basa en argumentos y pruebas. La clasificación ha sobrevivido a imperios, lenguas y tecnologías, y hoy puede servirnos para algo tan cotidiano como mirar un anuncio con otros ojos.\n\nPensemos en un anuncio típico de un seguro. Aparece una familia que desayuna al sol, una niña que ríe, un perro que corre por el jardín; suena una música suave; al final, una voz tranquila nos dice que «lo importante es estar protegidos». No hay ni una cifra, ni una comparación de precios, ni una sola cláusula. Todo es pathos: el anuncio no nos convence de que el seguro sea bueno, sino de que nos sentiremos bien si lo contratamos.\n\nOtros anuncios prefieren el ethos. Un médico con bata blanca —o alguien vestido como tal— recomienda una pasta de dientes; un deportista famoso calza unas zapatillas; una «experta» que no sabemos de dónde procede nos explica las virtudes de un champú. La lógica implícita es sencilla: si alguien creíble lo usa, debe de ser bueno. El problema, claro está, es que la credibilidad en un ámbito no se traslada automáticamente a otro.\n\nEl logos, en cambio, es el gran ausente de buena parte de la publicidad, quizá porque los argumentos exigen un esfuerzo que el espectador no siempre está dispuesto a hacer. Cuando aparece, suele hacerlo en forma de datos difíciles de comprobar («el 90 % de los usuarios lo recomienda», sin decir cuántos usuarios ni quién preguntó) o de comparaciones incompletas («un 30 % más eficaz», sin especificar que qué).\n\nNada de esto significa que las emociones sean ilegítimas. Aristóteles no despreciaba el pathos: sabía que nadie actúa solo por razones. Lo que conviene es reconocer cuál de los tres modos domina en cada mensaje. Cuanto más consciente es el espectador de los recursos que se usan con él, más libre es su decisión.',
      null,
      [
        q('main_idea', '¿Cuál es la tesis del ensayo?', ['Conocer los tres modos de persuasión de Aristóteles nos ayuda a analizar la publicidad con más libertad.', 'La publicidad siempre miente.', 'Las emociones no deberían usarse en publicidad.'], 0),
        q('specific_information', '¿Qué modo de persuasión domina en el anuncio del seguro?', ['El pathos.', 'El logos.', 'El ethos.'], 0),
        q('mc_comprehension', '¿Qué problema señala el autor sobre el ethos en publicidad?', ['Que la credibilidad en un ámbito no se traslada a otro.', 'Que los famosos no venden.', 'Que los médicos no salen en anuncios.'], 0),
        q('true_false', 'Según el texto, Aristóteles despreciaba las emociones en la persuasión.', TF, 1),
        q('contextual_vocabulary', '«El gran ausente» se refiere a …', ['algo que debería estar y no está', 'algo que siempre está presente', 'una persona famosa'], 0),
      ], [['bata', 'white coat // Kittel // önlük // mantil'], ['calzar', 'to wear (shoes) // tragen (Schuhe) // giymek (ayakkabı) // obuti'], ['despreciar', 'to scorn // verachten // küçümsemek // prezirati']]),
    x: [
      M('word_matching', [['ethos', 'credibilidad de quien habla'], ['pathos', 'emociones de la audiencia'], ['logos', 'argumentos y pruebas']], { i: 'Match the three modes. // Ordne die drei Modi zu. // Üç türü eşleştirin. // Povežite tri načina.' }),
      C('mc_comprehension', 'Un anuncio dice: «Un 30 % más eficaz». ¿Qué critica el texto de este tipo de frase?', ['Que es una comparación incompleta: no dice más eficaz que qué.', 'Que es demasiado larga.', 'Que es pura emoción.'], 0),
    ],
    xa: 'o0 t2',
  },
  4: {
    i: 'Correlatives of proportion: cuanto más / menos …, más / menos … (The more…, the more…). Cuanto agrees with a noun (Cuantas más horas trabajo, menos duermo). Future reference: cuanto + subjunctive (Cuanto antes lo sepas, mejor). Also: mientras más… más (Latin America, informal). // Je …, desto … // Ne kadar …, o kadar … // Što …, to …',
    r: 'cuanto-mas cuanto-antes',
    v: [
      v('mientras más', 'expression', 'the more (Latin America, informal) // je mehr (Lateinamerika) // ne kadar çok (Latin Amerika) // što više (Latinska Amerika)', { id: 'mientras-mas', region: 'LATAM', reg: 'informal' }),
    ],
    s: [
      s('Cuanto más leo sobre el tema, más dudo.', 'The more I read about the topic, the more I doubt. // Je mehr ich über das Thema lese, desto mehr zweifle ich. // Konu hakkında ne kadar çok okursam o kadar çok şüpheleniyorum. // Što više čitam o temi, to više sumnjam.', 'Cuanto más leo'),
      s('Cuantas más personas participen, mejor saldrá la encuesta.', 'The more people take part, the better the survey will be. // Je mehr Menschen teilnehmen, desto besser wird die Umfrage. // Ne kadar çok kişi katılırsa anket o kadar iyi olur. // Što više ljudi učestvuje, to će anketa biti bolja.', 'Cuantas más personas'),
      s('Llámame cuanto antes, por favor.', 'Call me as soon as possible, please. // Ruf mich bitte so bald wie möglich an. // Lütfen beni bir an önce ara. // Nazovi me što prije, molim te.', 'cuanto antes'),
      s('Mientras más practicas, más fácil te resulta.', 'The more you practise, the easier it gets. // Je mehr du übst, desto leichter fällt es dir. // Ne kadar çok pratik yaparsan o kadar kolaylaşır. // Što više vježbaš, to ti je lakše.', 'Mientras más', { reg: 'informal' }),
    ],
    g: gn('es-g-correlatives', 'Cuanto más / menos + (adj. / adv. / verb), (tanto) más / menos …: Cuanto más hablas, menos te escuchan. With nouns, cuanto agrees: cuanto más dinero, cuanta más gente, cuantos más libros, cuantas más horas. With future or hypothetical reference, the first clause takes the subjunctive: Cuanto antes empecemos, antes terminaremos. Comparative forms: cuanto mejor / peor / mayor / menor. // Proportionale Korrelation. // Orantı bağlaçları. // Proporcionalni korelativi.',
      [['Cuanto mayor es la expectativa, mayor puede ser la decepción.', 'The greater the expectation, the greater the disappointment can be. // Je größer die Erwartung, desto größer kann die Enttäuschung sein. // Beklenti ne kadar büyükse hayal kırıklığı da o kadar büyük olabilir. // Što je veće očekivanje, veće može biti i razočaranje.']]),
    x: [
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Cuanta más gente venga, mejor.', 'Cuanto más gente venga, mejor.', 'Cuanta más gente viene, mejor será mañana.'], 0),
      C('tense_selection', 'Cuanto antes ___ (salir, nosotros), menos tráfico encontraremos.', ['salgamos', 'salimos', 'saldremos'], 0),
      I('sentence_transformation', 'Rewrite with cuanto: “Si comes más, engordas más.” // Mit cuanto. // cuanto ile. // S cuanto.', 'Cuanto más comes, más engordas.'),
    ],
    xa: 'o0 t1 d2',
  },
  5: {
    i: 'Listen to an analysis of a (fictional) campaign speech by a professor of political communication. Words: el mitin (rally), el votante, electoral, el demagogo, la propuesta. // Analyse einer Wahlkampfrede. // Bir seçim konuşmasının analizi. // Analiza predizbornog govora.',
    r: 'campana-electoral candidato promesa demagogia pregunta-retorica anafora antitesis',
    v: [
      n('mitin', 'm', 'mítines', 'rally (political) // die Wahlkampfveranstaltung // miting // miting'),
      n('votante', 'm', 'votantes', 'voter // der Wähler // seçmen // glasač', { f: { feminine: 'votante' } }),
      aj('electoral', 'electoral', 'electoral // Wahl- // seçim (sıfat) // izborni'),
      n('demagogo', 'm', 'demagogos', 'demagogue // der Demagoge // demagog // demagog', { f: { feminine: 'demagoga' } }),
    ],
    s: [
      s('El mitin terminó con música y aplausos.', 'The rally ended with music and applause. // Die Kundgebung endete mit Musik und Applaus. // Miting müzik ve alkışlarla bitti. // Miting je završio muzikom i aplauzom.', 'mitin'),
      s('Los votantes indecisos decidirán el resultado.', 'Undecided voters will decide the result. // Die unentschlossenen Wähler werden das Ergebnis entscheiden. // Kararsız seçmenler sonucu belirleyecek. // Neodlučni glasači odlučit će ishod.', 'votantes'),
      s('Cada partido presentó su programa electoral.', 'Each party presented its electoral programme. // Jede Partei stellte ihr Wahlprogramm vor. // Her parti seçim programını sundu. // Svaka stranka predstavila je svoj izborni program.', 'electoral'),
      s('Un demagogo promete soluciones fáciles a problemas complejos.', 'A demagogue promises easy solutions to complex problems. // Ein Demagoge verspricht einfache Lösungen für komplexe Probleme. // Bir demagog karmaşık sorunlara kolay çözümler vaat eder. // Demagog obećava laka rješenja za složene probleme.', 'demagogo'),
    ],
    x: [
      C('extended_listening', '¿Con qué recurso empieza el discurso del candidato?', ['Con una pregunta retórica.', 'Con un dato estadístico.', 'Con un chiste.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué figura hay en «Ellos hablan del pasado; nosotros, del mañana»?', ['Una antítesis con elipsis.', 'Una hipérbole.', 'Una enumeración.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué opina Pilar de la retórica en general?', ['Que no es buena ni mala en sí; importa si acompaña o sustituye a los argumentos.', 'Que siempre es manipulación.', 'Que no se debe usar nunca.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué le falta al fragmento analizado, según Pilar?', ['Logos: datos y propuestas concretas.', 'Pathos: emoción.', 'Ritmo.'], 0, { a: A5 }),
      C('speaker_intention', '¿Qué pretende Pilar con su consejo final?', ['Que los oyentes analicen críticamente los discursos.', 'Que la gente no vote.', 'Que la gente apoye al candidato.'], 0, { a: A5 }),
    ],
    xa: 'l0 d2',
  },
  6: {
    i: 'Correlative conjunctions: no solo … sino (también / que también) … (not only … but also), tanto … como … (both … and), ni … ni … (neither … nor), bien … bien … / ya … ya … (either … or, formal), sea … sea … (whether … or). With a verb after sino: no solo …, sino que además + verb. // Korrelative Konjunktionen. // İlişkili bağlaçlar. // Korelativni veznici.',
    r: 'tanto-como',
    v: [
      v('no solo … sino también', 'conjunction', 'not only … but also // nicht nur … sondern auch // sadece … değil, aynı zamanda // ne samo … nego i', { id: 'no-solo-sino-tambien' }),
      v('ni … ni', 'conjunction', 'neither … nor // weder … noch // ne … ne // ni … ni', { id: 'ni-ni' }),
      v('bien … bien', 'conjunction', 'either … or (formal) // entweder … oder (gehoben) // ya … ya da (resmî) // bilo … bilo (formalno)', { id: 'bien-bien', reg: 'formal' }),
    ],
    s: [
      s('El proyecto no solo es caro, sino también innecesario.', 'The project is not only expensive but also unnecessary. // Das Projekt ist nicht nur teuer, sondern auch unnötig. // Proje sadece pahalı değil, aynı zamanda gereksiz. // Projekat nije samo skup, nego i nepotreban.', 'no solo'),
      s('No solo llegó tarde, sino que además no se disculpó.', 'Not only did he arrive late, but he also didn’t apologise. // Er kam nicht nur zu spät, sondern entschuldigte sich auch nicht. // Sadece geç gelmedi, üstelik özür de dilemedi. // Ne samo da je zakasnio, nego se nije ni izvinio.', 'sino que además'),
      s('No me convencen ni sus argumentos ni sus datos.', 'Neither his arguments nor his data convince me. // Weder seine Argumente noch seine Daten überzeugen mich. // Ne argümanları ne de verileri beni ikna ediyor. // Ne uvjeravaju me ni njegovi argumenti ni njegovi podaci.', 'ni sus argumentos ni'),
      s('El pago podrá realizarse bien en efectivo, bien con tarjeta.', 'Payment may be made either in cash or by card. // Die Zahlung kann entweder bar oder mit Karte erfolgen. // Ödeme ya nakit ya da kartla yapılabilir. // Plaćanje se može izvršiti bilo gotovinom, bilo karticom.', 'bien en efectivo, bien', { reg: 'formal' }),
    ],
    g: gn('es-g-correlatives', 'No solo X, sino (también) Y; with a finite verb: no solo …, sino que (también / además) … Tanto X como Y (both; verb in plural: Tanto él como ella lo saben). Ni X ni Y (before the verb no extra no: Ni Ana ni Luis vinieron; after the verb: No vinieron ni Ana ni Luis). Bien … bien / ya … ya (formal alternatives); sea … sea / ya sea … o … (whether … or). Keep the two parts grammatically parallel. // Korrelative Konjunktionen. // İlişkili bağlaçlar. // Korelativni veznici.',
      [['Tanto los vecinos como los comerciantes apoyaron la propuesta.', 'Both the residents and the shopkeepers supported the proposal. // Sowohl die Anwohner als auch die Händler unterstützten den Vorschlag. // Hem komşular hem de esnaf öneriyi destekledi. // I stanari i trgovci podržali su prijedlog.']]),
    x: [
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['No solo lo leyó, sino que además lo resumió.', 'No solo lo leyó, sino además lo resumió.', 'No solo lo leyó, pero también lo resumió.'], 0),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['No vinieron ni Ana ni Luis.', 'No vinieron Ana ni Luis no.', 'Ni Ana ni Luis no vinieron.'], 0),
      Z('multiple_blanks', '___ los profesores ___ los alumnos participaron en la encuesta.', ['Tanto :: Tanto,Ni,Bien', 'como :: como,ni,que'], 'Both the teachers and the students took part in the survey. // Sowohl die Lehrkräfte als auch die Studierenden nahmen an der Umfrage teil. // Hem öğretmenler hem öğrenciler ankete katıldı. // I nastavnici i učenici učestvovali su u anketi.'),
    ],
    xa: 'o0 t1',
  },
  7: {
    i: 'Culture: the art of the slogan. Advertising and campaign slogans in Spanish often use rhyme, rhythm, wordplay and imperatives. Words: el estribillo (chorus, refrain), la consigna (slogan, chant), pegadizo, la campaña institucional (public information campaign). // Die Kunst des Slogans. // Slogan sanatı. // Umjetnost slogana.',
    r: 'eslogan consigna marca publicidad rima pegadizo juego-de-palabras',
    v: [
      n('estribillo', 'm', 'estribillos', 'chorus|refrain // der Refrain // nakarat // refren'),
      v('campaña institucional', 'noun', 'public information campaign // die Aufklärungskampagne // kamu spotu kampanyası // javna kampanja', { id: 'campana-institucional', g: 'f', pl: 'campañas institucionales' }),
    ],
    s: [
      s('Todo el estadio cantaba el estribillo.', 'The whole stadium was singing the chorus. // Das ganze Stadion sang den Refrain. // Tüm stadyum nakaratı söylüyordu. // Cijeli stadion je pjevao refren.', 'estribillo'),
      s('La campaña institucional pide a los conductores que no usen el móvil.', 'The public information campaign asks drivers not to use their phones. // Die Aufklärungskampagne bittet Autofahrer, das Handy nicht zu benutzen. // Kamu kampanyası sürücülerden telefon kullanmamalarını istiyor. // Javna kampanja traži od vozača da ne koriste mobitel.', 'campaña institucional'),
    ],
    c: 'Slogans are tiny texts that concentrate many rhetorical devices. In Spanish, many slogans use rhyme or assonance (repetition of vowel sounds), very short imperatives addressed to tú or vosotros, and wordplay. Public information campaigns about road safety, health or saving water, for example, have often combined an imperative with a memorable image. Since the 2000s, many brands in Spain address customers informally with tú, while banks and public bodies have tended to move between tú and usted depending on the audience. In Latin America, slogans adapt to local forms of address: in Argentina, Uruguay and other voseo areas, advertising frequently uses vos (Viví, Disfrutá), something that sounds clearly local to a Spanish ear. A good slogan is short, rhythmic and easy to repeat; but, as with any rhetoric, it is worth asking what it actually says. (In this lesson all slogans are invented for teaching.) // Slogans: Reim, Rhythmus, Imperativ, Wortspiel; in Voseo-Ländern oft mit vos. // Sloganlar: kafiye, ritim, emir kipi, kelime oyunu; voseo ülkelerinde sık sık vos. // Slogani: rima, ritam, imperativ, igra riječi; u voseo zemljama često vos.',
    x: [
      C('mc_comprehension', 'Eslogan inventado: «Si bebes, no conduzcas; si conduces, no bebas.» ¿Qué figura usa?', ['Un quiasmo o inversión cruzada, con paralelismo.', 'Una hipérbole.', 'Una personificación.'], 0),
      C('mc_comprehension', 'Un anuncio dice «Viví la experiencia». ¿Qué indica la forma «viví»?', ['Uso del voseo, típico, por ejemplo, de Argentina o Uruguay.', 'Un error ortográfico.', 'El pretérito indefinido.'], 0),
      W('short_message', 'Invent two slogans (max. 8 words each) for a (fictional) campaign to save water in your town: one with rhyme, one with antithesis. Then explain each device in one sentence. // Erfinde zwei Slogans. // İki slogan uydurun. // Smislite dva slogana.', 20, 60, '1. «Cada gota cuenta, cada gesto suma.» (paralelismo y anáfora de «cada»). 2. «Poca agua hoy, mucha vida mañana.» (antítesis entre poca / mucha y hoy / mañana).', ['two slogans // zwei Slogans // iki slogan // dva slogana', 'devices explained // Mittel erklärt // sanatlar açıklanmış // figure objašnjene'], { rubric: ['task', 'vocabulary'] }),
    ],
    xa: 'o0 t1',
  },
  8: {
    i: 'Dialogue: two volunteers write a speech for a (fictional) neighbourhood association. One loves metaphors; the other wants clarity. // Gemeinsam eine Rede schreiben. // Birlikte konuşma yazmak. // Zajedno pisati govor.',
    r: 'metafora anafora hiperbole emotivo logica argumento cuanto-mas',
    v: [
      aj('recargado', 'recargada', 'overloaded|over-elaborate // überladen // aşırı süslü // pretrpan|kićen', { id: 'recargado-estilo' }),
    ],
    s: [
      s('El texto está demasiado recargado: sobran adjetivos.', 'The text is too over-elaborate: there are too many adjectives. // Der Text ist zu überladen: Es gibt zu viele Adjektive. // Metin çok süslü: fazla sıfat var. // Tekst je previše pretrpan: ima previše pridjeva.', 'recargado'),
    ],
    d: dl('Too many metaphors // Zu viele Metaphern // Çok fazla metafor // Previše metafora', 'Bea and Hugo prepare a speech for the association’s anniversary. (Fictional characters and association.) // Bea und Hugo schreiben eine Rede. (Fiktiv.) // Bea ve Hugo bir konuşma hazırlıyor. (Kurgusal.) // Bea i Hugo pripremaju govor. (Izmišljeno.)', [
      ['Bea', 'Escucha cómo empieza: «Nuestro barrio es un árbol cuyas raíces beben del río de la memoria y cuyas ramas abrazan el cielo del futuro».', 'Listen to how it starts: “Our neighbourhood is a tree whose roots drink from the river of memory and whose branches embrace the sky of the future.” // Hör mal, wie es anfängt: „Unser Viertel ist ein Baum, dessen Wurzeln aus dem Fluss der Erinnerung trinken und dessen Äste den Himmel der Zukunft umarmen.“ // Nasıl başladığını dinle: «Mahallemiz kökleri hafıza nehrinden içen, dalları geleceğin gökyüzünü kucaklayan bir ağaçtır.» // Slušaj kako počinje: „Naš kvart je drvo čije korijenje pije iz rijeke sjećanja, a grane grle nebo budućnosti.“'],
      ['Hugo', 'Es bonito, pero son tres metáforas en una frase. Cuantas más metáforas pones, menos se entiende la idea.', 'It’s nice, but that’s three metaphors in one sentence. The more metaphors you add, the less the idea is understood. // Schön, aber das sind drei Metaphern in einem Satz. Je mehr Metaphern du einbaust, desto weniger versteht man die Idee. // Güzel ama bir cümlede üç metafor var. Ne kadar çok metafor koyarsan fikir o kadar az anlaşılır. // Lijepo je, ali to su tri metafore u jednoj rečenici. Što više metafora staviš, to se ideja manje razumije.'],
      ['Bea', 'Ya, pero es un aniversario. La gente quiere emocionarse, no escuchar un informe.', 'Yes, but it’s an anniversary. People want to be moved, not to listen to a report. // Ja, aber es ist ein Jubiläum. Die Leute wollen berührt werden, keinen Bericht hören. // Evet ama bu bir yıldönümü. İnsanlar duygulanmak istiyor, rapor dinlemek değil. // Da, ali to je godišnjica. Ljudi žele da budu dirnuti, a ne da slušaju izvještaj.'],
      ['Hugo', 'De acuerdo, emoción sí. Pero quédate con una imagen y desarróllala. El árbol, por ejemplo, me gusta. Lo del cielo del futuro sobra.', 'Agreed, emotion yes. But keep one image and develop it. I like the tree, for example. The bit about the sky of the future is too much. // Einverstanden, Emotion ja. Aber bleib bei einem Bild und entwickle es. Der Baum gefällt mir zum Beispiel. Das mit dem Himmel der Zukunft ist zu viel. // Tamam, duygu olsun. Ama bir imgede kal ve onu geliştir. Ağacı mesela sevdim. Geleceğin gökyüzü kısmı fazla. // Dogovoreno, emocija da. Ali zadrži jednu sliku i razvij je. Drvo mi se, na primjer, sviđa. Ono o nebu budućnosti je višak.'],
      ['Bea', '¿Y la parte central? He puesto «hemos hecho miles de cosas por el barrio».', 'And the central part? I’ve written “we have done thousands of things for the neighbourhood”. // Und der Mittelteil? Ich habe geschrieben: „Wir haben tausend Dinge für das Viertel getan.“ // Peki orta kısım? «Mahalle için binlerce şey yaptık» yazdım. // A središnji dio? Napisala sam „uradili smo hiljade stvari za kvart“.'],
      ['Hugo', 'Eso es una hipérbole que nadie se cree. Mejor tres cosas concretas: la biblioteca, el huerto y la fiesta de verano. Y puedes repetir «gracias a vosotros» antes de cada una.', 'That’s a hyperbole nobody believes. Better three concrete things: the library, the garden and the summer festival. And you can repeat “thanks to you” before each one. // Das ist eine Übertreibung, die niemand glaubt. Besser drei konkrete Dinge: die Bibliothek, der Garten und das Sommerfest. Und du kannst vor jedem „dank euch“ wiederholen. // Bu kimsenin inanmayacağı bir abartma. Üç somut şey daha iyi: kütüphane, bostan ve yaz şenliği. Her birinin önünde «sizin sayenizde» diye tekrarlayabilirsin. // To je hiperbola kojoj niko ne vjeruje. Bolje tri konkretne stvari: biblioteka, bašta i ljetna fešta. I možeš ponavljati „zahvaljujući vama“ ispred svake.'],
      ['Bea', 'Una anáfora con tres elementos… Vale, me has convencido. Emoción, pero con datos.', 'An anaphora with three elements… OK, you’ve convinced me. Emotion, but with facts. // Eine Anapher mit drei Elementen … Gut, du hast mich überzeugt. Emotion, aber mit Fakten. // Üç öğeli bir anafora… Tamam, ikna ettin. Duygu, ama verilerle. // Anafora s tri elementa… Dobro, uvjerio si me. Emocija, ali s činjenicama.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué critica Hugo del comienzo?', ['Que tiene demasiadas metáforas en una frase.', 'Que es demasiado corto.', 'Que no tiene emoción.'], 0),
      C('dialogue_comprehension', '¿Qué propone en lugar de «miles de cosas»?', ['Tres cosas concretas con una anáfora.', 'Más hipérboles.', 'Un dato estadístico inventado.'], 0),
      C('dialogue_comprehension', '¿En qué se ponen de acuerdo al final?', ['En combinar emoción con datos concretos.', 'En eliminar toda emoción.', 'En no hacer discurso.'], 0),
    ],
    xa: 'd0 r0',
  },
  9: {
    i: 'Writing: a rhetorical analysis of a persuasive text. Identify the purpose and audience, the dominant mode (ethos, pathos, logos), at least three devices with quotations and their effect, and give a brief evaluation. // Rhetorische Analyse. // Retorik analiz. // Retorička analiza.',
    r: 'figura-retorica anafora antitesis hiperbole apelar-a emotivo racional logica audiencia',
    s: [
      s('El autor apela a la emoción mediante una enumeración de imágenes familiares.', 'The author appeals to emotion through a list of familiar images. // Der Autor appelliert durch eine Aufzählung vertrauter Bilder an die Emotion. // Yazar tanıdık imgeleri sıralayarak duyguya sesleniyor. // Autor apeluje na emocije nabrajanjem poznatih slika.', 'apela'),
    ],
    x: [
      W('essay', 'Write a rhetorical analysis (180–220 words) of the fictional speech fragment below: purpose and audience, dominant mode, three devices with quotations and effect, and a brief evaluation. // Schreibe eine rhetorische Analyse. // Retorik bir analiz yazın. // Napišite retoričku analizu.', 180, 220, 'El fragmento pertenece a un discurso ficticio pronunciado en un mitin ante simpatizantes. Su propósito no es informar, sino movilizar: busca que el público se sienta parte de un proyecto y desconfíe del adversario.\n\nEl modo de persuasión dominante es el pathos. El orador apela a la impaciencia y a la esperanza de la audiencia desde la primera frase, una pregunta retórica («¿Hasta cuándo vamos a esperar?») que no busca respuesta, sino complicidad.\n\nDestacan tres recursos. En primer lugar, la anáfora «queremos un pueblo con…», que se repite tres veces y crea un ritmo que invita al aplauso. En segundo lugar, la antítesis «Ellos hablan del pasado; nosotros, del mañana», que divide la realidad en dos bandos y sitúa al orador en el lado positivo. Por último, la gradación trabajo-escuelas-futuro, que culmina en el concepto más abstracto y emotivo.\n\nEn conclusión, se trata de un texto retóricamente eficaz, pero pobre en logos: no ofrece ni un dato ni una propuesta concreta. Cuanto más emotivo es un discurso y menos información contiene, más crítico debería ser el oyente.', ['purpose and audience // Zweck und Publikum // amaç ve kitle // svrha i publika', 'dominant mode // dominanter Modus // baskın tür // dominantan način', 'three devices with quotes and effect // drei Mittel mit Zitat und Wirkung // alıntı ve etkiyle üç sanat // tri figure s citatom i učinkom', 'evaluation // Bewertung // değerlendirme // ocjena'], { rubric: ['structure', 'coherence', 'vocabulary', 'task'], src: '«¿Hasta cuándo vamos a esperar? Queremos un pueblo con trabajo, queremos un pueblo con escuelas, queremos un pueblo con futuro. Ellos hablan del pasado; nosotros, del mañana. Y el mañana empieza hoy.» (Discurso ficticio del candidato ficticio Martín Lezcano.)' }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: figures of speech, ethos-pathos-logos, correlatives of proportion, correlative conjunctions and rhetorical analysis. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Cuanto más recargado es un discurso, menos se recuerda su mensaje.', 'The more over-elaborate a speech is, the less its message is remembered. // Je überladener eine Rede ist, desto weniger bleibt ihre Botschaft hängen. // Bir konuşma ne kadar süslüyse mesajı o kadar az hatırlanır. // Što je govor pretrpaniji, to se njegova poruka manje pamti.', 'Cuanto más recargado'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('mc_comprehension', '«Vine, vi, vencí.» ¿Qué figura es?', ['Gradación.', 'Personificación.', 'Hipérbole.'], 0),
      I('sentence_transformation', 'Correlative: “Llegó tarde. Además, no trajo el informe.” → No solo … // Korrelation. // İlişkili bağlaç. // Korelativ.', 'No solo llegó tarde, sino que además no trajo el informe.|No solo llegó tarde, sino que tampoco trajo el informe.'),
      M('definition_matching', [['demagogo', 'político que halaga al pueblo con promesas fáciles'], ['estribillo', 'parte que se repite en una canción'], ['pegadizo', 'que se recuerda con facilidad'], ['mitin', 'reunión pública de un partido']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
