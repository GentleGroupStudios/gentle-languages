const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Conferencia del ciclo «Mente y cerebro» en el Centro Cultural Los Olmos (centro ficticio). Habla la psicóloga Irene Salvat (personaje ficticio). — Les voy a contar un experimento clásico de la psicología de la atención, realizado a finales de los años noventa por los investigadores Daniel Simons y Christopher Chabris. Se pedía a los participantes que vieran un vídeo corto en el que dos equipos se pasaban una pelota, y que contaran los pases de uno de los equipos. En mitad del vídeo, una persona disfrazada de gorila cruzaba la escena, se paraba, se golpeaba el pecho y se marchaba. Lo sorprendente es que una parte importante de los participantes no vio al gorila. Cuando se lo contaban después, muchos no se lo creían y pedían volver a ver el vídeo. ¿Qué nos dice esto? No que seamos tontos, sino que la atención es selectiva: para concentrarnos en una tarea, el cerebro deja fuera mucha información. A este fenómeno se le llama ceguera por falta de atención. Las consecuencias prácticas son evidentes. Un conductor que mira el móvil puede no ver a un peatón aunque lo tenga delante. Un testigo puede estar convencido de que no ocurrió algo simplemente porque no lo percibió. Ahora bien, conviene no exagerar las conclusiones. El experimento no demuestra que no veamos nada, sino que no vemos todo, y que no somos conscientes de lo que nos perdemos. Y esa es, probablemente, la lección más importante: no notamos lo que no notamos.';

module.exports = {
  1: {
    i: 'Perception and memory: la atención, la percepción, percibir, el estímulo, selectivo, cognitivo, inconsciente, distorsionar, reconstruir, pasar desapercibido. Mood with verbs of perception: Percibo que está nervioso (indicative) vs. No percibí que estuviera nervioso (negated → often subjunctive). Revise: la memoria, el recuerdo, evocar. // Wahrnehmung und Gedächtnis. // Algı ve bellek. // Percepcija i pamćenje.',
    r: 'memoria recuerdo evocar olvidar',
    v: [
      n('atención', 'f', '-', 'attention // die Aufmerksamkeit // dikkat // pažnja', { id: 'atencion' }),
      n('percepción', 'f', 'percepciones', 'perception // die Wahrnehmung // algı // percepcija', { id: 'percepcion' }),
      vb('percibir', 'percibo,percibe', 'to perceive // wahrnehmen // algılamak // opaziti|percipirati'),
      n('estímulo', 'm', 'estímulos', 'stimulus // der Reiz // uyarıcı // podražaj', { id: 'estimulo' }),
      aj('selectivo', 'selectiva', 'selective // selektiv // seçici // selektivan'),
      aj('cognitivo', 'cognitiva', 'cognitive // kognitiv // bilişsel // kognitivni'),
      aj('inconsciente', 'inconsciente', 'unconscious // unbewusst // bilinçsiz|bilinçdışı // nesvjestan'),
      vb('distorsionar', 'distorsiono,distorsiona', 'to distort // verzerren // çarpıtmak // iskriviti'),
      vb('reconstruir', 'reconstruyo,reconstruye', 'to reconstruct // rekonstruieren // yeniden kurmak // rekonstruisati'),
      v('pasar desapercibido', 'expression', 'to go unnoticed // unbemerkt bleiben // fark edilmemek // proći neopaženo', { id: 'pasar-desapercibido' }),
    ],
    s: [
      s('La atención es un recurso limitado.', 'Attention is a limited resource. // Aufmerksamkeit ist eine begrenzte Ressource. // Dikkat sınırlı bir kaynaktır. // Pažnja je ograničen resurs.', 'atención'),
      s('Nuestra percepción del tiempo cambia con la edad.', 'Our perception of time changes with age. // Unsere Wahrnehmung der Zeit ändert sich mit dem Alter. // Zaman algımız yaşla değişir. // Naša percepcija vremena mijenja se s godinama.', 'percepción'),
      s('Percibí que estaba nerviosa, aunque intentaba disimularlo.', 'I perceived that she was nervous, although she tried to hide it. // Ich merkte, dass sie nervös war, obwohl sie es zu verbergen versuchte. // Saklamaya çalışsa da gergin olduğunu fark ettim. // Primijetio sam da je nervozna, iako je to pokušavala sakriti.', 'Percibí'),
      s('Un estímulo inesperado nos hace girar la cabeza.', 'An unexpected stimulus makes us turn our heads. // Ein unerwarteter Reiz lässt uns den Kopf drehen. // Beklenmedik bir uyarıcı başımızı çevirmemize neden olur. // Neočekivan podražaj natjera nas da okrenemo glavu.', 'estímulo'),
      s('Tiene una memoria muy selectiva: solo recuerda lo que le conviene.', 'He has a very selective memory: he only remembers what suits him. // Er hat ein sehr selektives Gedächtnis: Er erinnert sich nur an das, was ihm passt. // Çok seçici bir hafızası var: sadece işine gelenleri hatırlıyor. // Ima vrlo selektivno pamćenje: sjeća se samo onoga što mu odgovara.', 'selectiva'),
      s('Dormir poco afecta al rendimiento cognitivo.', 'Sleeping little affects cognitive performance. // Wenig Schlaf beeinträchtigt die kognitive Leistung. // Az uyumak bilişsel performansı etkiler. // Malo sna utiče na kognitivne sposobnosti.', 'cognitivo'),
      s('Muchas decisiones se toman de forma inconsciente.', 'Many decisions are made unconsciously. // Viele Entscheidungen werden unbewusst getroffen. // Birçok karar bilinçsizce alınır. // Mnoge odluke donose se nesvjesno.', 'inconsciente'),
      s('El miedo puede distorsionar nuestros recuerdos.', 'Fear can distort our memories. // Angst kann unsere Erinnerungen verzerren. // Korku anılarımızı çarpıtabilir. // Strah može iskriviti naša sjećanja.', 'distorsionar'),
      s('Cada vez que recordamos algo, lo reconstruimos.', 'Every time we remember something, we reconstruct it. // Jedes Mal, wenn wir uns an etwas erinnern, rekonstruieren wir es. // Bir şeyi her hatırladığımızda onu yeniden kurarız. // Svaki put kad se nečega sjetimo, rekonstruišemo to.', 'reconstruimos'),
      s('El cambio pasó desapercibido para casi todos.', 'The change went unnoticed by almost everyone. // Die Änderung blieb fast allen unbemerkt. // Değişiklik neredeyse herkesin gözünden kaçtı. // Promjena je prošla neopaženo za gotovo sve.', 'pasó desapercibido'),
    ],
    x: [
      M('definition_matching', [['estímulo', 'algo que provoca una reacción'], ['selectivo', 'que elige solo una parte'], ['distorsionar', 'deformar, presentar de forma falsa'], ['pasar desapercibido', 'no ser notado']], { i: MT }),
      C('tense_selection', 'No percibí que ___ (estar) enfadado.', ['estuviera', 'estaba a', 'estará'], 0),
      K('word_categorization', [['noun // Nomen // isim // imenica', ['la atención', 'la percepción', 'el estímulo']], ['verb // Verb // fiil // glagol', ['percibir', 'distorsionar', 'reconstruir']], ['adjective // Adjektiv // sıfat // pridjev', ['selectivo', 'cognitivo', 'inconsciente']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t2 d7 a9',
  },
  2: {
    i: 'Mood shifts with parecer, verse, notar: Parece que va a llover (indicative) vs. No parece que vaya a llover (subjunctive); Parece mentira que + subjunctive; Me parece bien que + subjunctive (evaluation); Se nota que está cansada (indicative) vs. No se nota que esté cansada. Short answers: Parece que sí / Parece que no. // Modus nach parecer. // parecer’den sonra kip. // Način nakon parecer.',
    r: 'percibir',
    s: [
      s('Parece que el tiempo va a mejorar.', 'It seems the weather is going to improve. // Es scheint, dass das Wetter besser wird. // Görünüşe göre hava düzelecek. // Čini se da će se vrijeme popraviti.', 'Parece que'),
      s('No parece que vaya a mejorar pronto.', 'It doesn’t seem that it will improve soon. // Es sieht nicht so aus, als würde es bald besser. // Yakında düzelecek gibi görünmüyor. // Ne čini se da će se uskoro popraviti.', 'No parece que vaya'),
      s('Parece mentira que ya hayan pasado diez años.', 'It’s hard to believe that ten years have already passed. // Kaum zu glauben, dass schon zehn Jahre vergangen sind. // On yıl geçmiş olması inanılmaz. // Nevjerovatno je da je već prošlo deset godina.', 'Parece mentira que'),
      s('No se nota que esté cansada; trabaja con la misma energía.', 'You can’t tell she’s tired; she works with the same energy. // Man merkt nicht, dass sie müde ist; sie arbeitet mit derselben Energie. // Yorgun olduğu belli olmuyor; aynı enerjiyle çalışıyor. // Ne primjećuje se da je umorna; radi istom energijom.', 'No se nota que esté'),
    ],
    g: gn('es-g-mood-shifts-c1', 'Parecer que + indicative (Parece que hay un problema) but no parecer que + subjunctive (No parece que haya un problema). Parecer + adjective + que = evaluation → subjunctive (Me parece lógico que se quejen; Parece mentira que…). Notarse / verse que + indicative (Se ve que no ha dormido); negated → subjunctive (No se ve que haya avanzado). In questions both are possible: ¿Te parece que es / sea buena idea? (subjunctive = more doubt). // Modus nach parecer, notarse, verse. // parecer, notarse, verse ile kip. // Način nakon parecer, notarse, verse.',
      [['Se ve que has practicado mucho. / No se ve que hayas practicado.', 'You can tell you have practised a lot. / You can’t tell you have practised. // Man sieht, dass du viel geübt hast. / Man sieht nicht, dass du geübt hast. // Çok çalıştığın belli. / Çalıştığın belli değil. // Vidi se da si mnogo vježbao. / Ne vidi se da si vježbao.']]),
    x: [
      C('tense_selection', 'No parece que el problema ___ (tener) fácil solución.', ['tenga', 'tiene', 'tendrá'], 0),
      C('tense_selection', 'Me parece lógico que la gente ___ (quejarse).', ['se queje', 'se queja', 'se quejará'], 0),
      Z('fill_blank', 'Se nota que ___ (dormir, tú) poco: tienes mala cara.', ['has dormido :: has dormido,hayas dormido,durmieras'], 'You can tell you have slept little: you look tired. // Man merkt, dass du wenig geschlafen hast. // Az uyuduğun belli. // Vidi se da si malo spavao.'),
      I('sentence_transformation', 'Negate: “Parece que la reunión ha ido bien.” → No parece que … // Verneine. // Olumsuz yapın. // Negirajte.', 'No parece que la reunión haya ido bien.'),
    ],
    xa: 'o0 t1 t3',
  },
  3: {
    i: 'Read a popular-science article on how memory works: remembering is reconstructing. Notice hedging (parece, podría, según algunos estudios, tiende a). Words: el falso recuerdo, la sugestión, el testimonio, la fiabilidad. // Erinnern ist Rekonstruieren. // Hatırlamak yeniden kurmaktır. // Sjećati se znači rekonstruisati.',
    r: 'memoria recuerdo reconstruir distorsionar testigo fiabilidad fiable',
    v: [
      v('falso recuerdo', 'noun', 'false memory // die falsche Erinnerung // sahte anı // lažno sjećanje', { id: 'falso-recuerdo', g: 'm', pl: 'falsos recuerdos' }),
      n('sugestión', 'f', 'sugestiones', 'suggestion (psychological influence) // die Suggestion // telkin // sugestija', { id: 'sugestion' }),
      aj('sugestionable', 'sugestionable', 'suggestible // beeinflussbar // telkine açık // podložan sugestiji'),
    ],
    s: [
      s('Un falso recuerdo puede sentirse tan real como uno verdadero.', 'A false memory can feel as real as a true one. // Eine falsche Erinnerung kann sich so echt anfühlen wie eine wahre. // Sahte bir anı gerçek bir anı kadar gerçek hissettirebilir. // Lažno sjećanje može djelovati jednako stvarno kao istinito.', 'falso recuerdo'),
      s('La forma de hacer una pregunta puede actuar como sugestión.', 'The way a question is asked can act as suggestion. // Die Art, eine Frage zu stellen, kann als Suggestion wirken. // Bir soruyu sorma biçimi telkin işlevi görebilir. // Način na koji se postavi pitanje može djelovati kao sugestija.', 'sugestión'),
      s('Los niños pequeños son especialmente sugestionables.', 'Young children are particularly suggestible. // Kleine Kinder sind besonders beeinflussbar. // Küçük çocuklar özellikle telkine açıktır. // Mala djeca su posebno podložna sugestiji.', 'sugestionables'),
    ],
    rd: rd('Memory is not a camera // Das Gedächtnis ist keine Kamera // Bellek bir kamera değildir // Pamćenje nije kamera', 'article',
      'LA MEMORIA NO ES UNA CÁMARA\nArtículo divulgativo escrito para este curso.\n\nSolemos imaginar la memoria como una especie de archivo: vivimos algo, lo guardamos y, cuando lo necesitamos, lo sacamos intacto. Sin embargo, la investigación en psicología de las últimas décadas parece indicar que esta imagen es, como mínimo, engañosa. Recordar se parece menos a reproducir una grabación que a reconstruir una escena a partir de fragmentos.\n\nCuando evocamos un recuerdo, el cerebro reúne piezas dispersas —una imagen, una emoción, un olor, algo que nos contaron después— y las ensambla en un relato coherente. En ese proceso tienden a rellenarse los huecos con lo que resulta probable o con lo que sabemos ahora. Por eso dos hermanos pueden recordar de manera muy distinta la misma fiesta familiar, y ambos estar convencidos de tener razón.\n\nUna línea de investigación especialmente conocida es la de la psicóloga estadounidense Elizabeth Loftus, cuyos trabajos sobre el testimonio sugieren que la manera de formular una pregunta puede influir en lo que una persona cree haber visto. En algunos de sus experimentos, pequeñas variaciones en las palabras de una pregunta se asociaron con diferencias en las respuestas de los participantes. Otros estudios han explorado cómo, mediante la sugestión, algunas personas llegan a aceptar como propios recuerdos de hechos que, según todo indica, no ocurrieron.\n\nEstos hallazgos tienen consecuencias importantes en el ámbito judicial, donde el testimonio de un testigo puede ser decisivo. No significa que los testigos mientan, sino que la fiabilidad de un recuerdo no depende solo de la seguridad con que se cuenta. Por ello, muchos especialistas recomiendan realizar entrevistas con preguntas abiertas y evitar las que sugieren la respuesta.\n\nConviene, de todos modos, no sacar conclusiones exageradas. Que la memoria sea reconstructiva no quiere decir que no podamos fiarnos de ella en absoluto: en la mayoría de los casos funciona razonablemente bien. Lo que la investigación nos invita es a una cierta humildad: quizá no deberíamos discutir tanto sobre quién recuerda mejor una cena de hace veinte años.',
      null,
      [
        q('main_idea', '¿Cuál es la tesis principal del artículo?', ['Recordar es un proceso de reconstrucción, no una reproducción exacta.', 'La memoria funciona como una cámara.', 'Los testigos siempre mienten.'], 0),
        q('specific_information', '¿Qué sugieren los trabajos de Elizabeth Loftus, según el texto?', ['Que la formulación de una pregunta puede influir en lo que se cree haber visto.', 'Que la memoria es perfecta.', 'Que los niños no tienen recuerdos.'], 0),
        q('true_false', 'Según el texto, la seguridad con la que alguien cuenta un recuerdo garantiza su exactitud.', TF, 1),
        q('mc_comprehension', '¿Qué recomiendan los especialistas en las entrevistas a testigos?', ['Preguntas abiertas y evitar las que sugieren la respuesta.', 'Preguntas cerradas y rápidas.', 'No entrevistar a testigos.'], 0),
        q('mc_comprehension', '¿Qué tono adopta el último párrafo?', ['Matizado: advierte contra conclusiones exageradas.', 'Alarmista.', 'Irónico y burlón.'], 0),
      ], [['engañoso', 'misleading // irreführend // yanıltıcı // obmanjujući'], ['ensamblar', 'to assemble // zusammensetzen // birleştirmek // sklopiti'], ['rellenar los huecos', 'to fill the gaps // die Lücken füllen // boşlukları doldurmak // popuniti praznine']]),
    x: [
      K('word_categorization', [['hedging // Abschwächung // ihtiyatlı dil // ublažavanje', ['parece indicar', 'tienden a', 'sugieren que']], ['certainty // Gewissheit // kesinlik // sigurnost', ['demuestra que', 'sin duda', 'es evidente que']]], { i: 'Sort the expressions. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      W('summarization', 'Summarise the article in 50–70 words, keeping its cautious tone (use at least two hedging expressions). // Fasse zusammen. // Özetleyin. // Sažmite.', 50, 70, 'El artículo explica que la memoria no funciona como una cámara, sino que reconstruye los recuerdos a partir de fragmentos. Según algunos estudios, la forma de preguntar podría influir en lo que una persona cree recordar, lo cual tiene consecuencias en los juicios. El autor advierte, sin embargo, que esto no significa que la memoria no sea fiable en general.', ['main idea // Hauptidee // ana fikir // glavna ideja', 'hedging // Abschwächung // ihtiyatlı dil // ublažavanje', 'own words // eigene Worte // kendi sözcükleriniz // vlastite riječi'], { rubric: ['task', 'clarity', 'vocabulary'] }),
    ],
    xa: 'o0 t1',
  },
  4: {
    i: 'Cognitive biases: el sesgo de confirmación (confirmation bias), el efecto halo, el efecto ancla (anchoring), el sesgo retrospectivo (hindsight bias), la disonancia cognitiva, el atajo mental, sobrestimar, subestimar, el autoengaño. Revise: el sesgo, el prejuicio, la tendencia. // Kognitive Verzerrungen. // Bilişsel önyargılar. // Kognitivne pristrasnosti.',
    r: 'sesgo prejuicio tendencia',
    v: [
      v('sesgo de confirmación', 'noun', 'confirmation bias // der Bestätigungsfehler // doğrulama yanlılığı // pristrasnost potvrde', { id: 'sesgo-de-confirmacion', g: 'm', pl: 'sesgos de confirmación' }),
      v('efecto halo', 'noun', 'halo effect // der Halo-Effekt // hale etkisi // halo efekt', { id: 'efecto-halo', g: 'm', pl: '-' }),
      v('efecto ancla', 'noun', 'anchoring effect // der Ankereffekt // çapa etkisi // efekat sidra', { id: 'efecto-ancla', g: 'm', pl: '-' }),
      v('sesgo retrospectivo', 'noun', 'hindsight bias // der Rückschaufehler // geriye dönük yanlılık // retrospektivna pristrasnost', { id: 'sesgo-retrospectivo', g: 'm', pl: '-' }),
      v('disonancia cognitiva', 'noun', 'cognitive dissonance // die kognitive Dissonanz // bilişsel çelişki // kognitivna disonanca', { id: 'disonancia-cognitiva', g: 'f', pl: '-' }),
      v('atajo mental', 'noun', 'mental shortcut // die Denkabkürzung // zihinsel kısayol // mentalna prečica', { id: 'atajo-mental', g: 'm', pl: 'atajos mentales' }),
      vb('sobrestimar', 'sobrestimo,sobrestima', 'to overestimate // überschätzen // abartmak|gözünde büyütmek // precijeniti'),
      vb('subestimar', 'subestimo,subestima', 'to underestimate // unterschätzen // küçümsemek|hafife almak // potcijeniti'),
      n('autoengaño', 'm', 'autoengaños', 'self-deception // die Selbsttäuschung // kendini kandırma // samozavaravanje', { id: 'autoengano' }),
    ],
    s: [
      s('Por el sesgo de confirmación, buscamos datos que nos den la razón.', 'Because of confirmation bias, we look for data that prove us right. // Wegen des Bestätigungsfehlers suchen wir Daten, die uns recht geben. // Doğrulama yanlılığı yüzünden bize hak veren verileri ararız. // Zbog pristrasnosti potvrde tražimo podatke koji nam daju za pravo.', 'sesgo de confirmación'),
      s('Por el efecto halo, a una persona atractiva se le atribuyen otras cualidades.', 'Because of the halo effect, other qualities are attributed to an attractive person. // Wegen des Halo-Effekts werden einer attraktiven Person weitere Eigenschaften zugeschrieben. // Hale etkisi nedeniyle çekici bir kişiye başka nitelikler de atfedilir. // Zbog halo efekta, privlačnoj osobi pripisuju se i druge osobine.', 'efecto halo'),
      s('El primer precio que oímos funciona como efecto ancla en la negociación.', 'The first price we hear works as an anchor in the negotiation. // Der erste Preis, den wir hören, wirkt in der Verhandlung als Anker. // Duyduğumuz ilk fiyat pazarlıkta çapa etkisi yapar. // Prva cijena koju čujemo djeluje kao sidro u pregovorima.', 'efecto ancla'),
      s('Con el sesgo retrospectivo, todo parece previsible una vez que ha ocurrido.', 'With hindsight bias, everything seems predictable once it has happened. // Mit dem Rückschaufehler scheint alles vorhersehbar, wenn es einmal passiert ist. // Geriye dönük yanlılıkla her şey olduktan sonra öngörülebilir görünür. // Zbog retrospektivne pristrasnosti, sve se čini predvidivim kad se već dogodi.', 'sesgo retrospectivo'),
      s('Fumar sabiendo que es perjudicial genera disonancia cognitiva.', 'Smoking while knowing it is harmful creates cognitive dissonance. // Rauchen im Wissen, dass es schädlich ist, erzeugt kognitive Dissonanz. // Zararlı olduğunu bilerek sigara içmek bilişsel çelişki yaratır. // Pušenje uz znanje da je štetno stvara kognitivnu disonancu.', 'disonancia cognitiva'),
      s('Los atajos mentales nos ahorran tiempo, pero a veces nos engañan.', 'Mental shortcuts save us time, but sometimes they deceive us. // Denkabkürzungen sparen Zeit, täuschen uns aber manchmal. // Zihinsel kısayollar zaman kazandırır ama bazen bizi yanıltır. // Mentalne prečice štede vrijeme, ali nas ponekad zavaraju.', 'atajos mentales'),
      s('Solemos sobrestimar lo que podemos hacer en un día.', 'We tend to overestimate what we can do in a day. // Wir überschätzen meist, was wir an einem Tag schaffen. // Bir günde yapabileceklerimizi genellikle abartırız. // Obično precijenimo koliko možemo uraditi u jednom danu.', 'sobrestimar'),
      s('Y a subestimar lo que podemos hacer en un año.', 'And to underestimate what we can do in a year. // Und zu unterschätzen, was wir in einem Jahr schaffen. // Ve bir yılda yapabileceklerimizi hafife alırız. // I potcijeniti koliko možemo uraditi za godinu dana.', 'subestimar'),
      s('Decir que no te importa cuando sí te importa es una forma de autoengaño.', 'Saying it doesn’t matter to you when it does is a form of self-deception. // Zu sagen, es sei dir egal, wenn es das nicht ist, ist eine Form der Selbsttäuschung. // Önemsediğin halde önemsemiyorum demek bir tür kendini kandırmadır. // Reći da ti nije važno kad ti jeste je oblik samozavaravanja.', 'autoengaño'),
    ],
    x: [
      M('definition_matching', [['sesgo de confirmación', 'buscar solo la información que apoya lo que ya creemos'], ['efecto ancla', 'dejarse influir por el primer dato recibido'], ['sesgo retrospectivo', 'creer después que algo era previsible'], ['efecto halo', 'juzgar todo por una sola cualidad positiva']], { i: MT }),
      C('antonym_selection', 'Antónimo de «sobrestimar»:', ['subestimar', 'distorsionar', 'percibir'], 0),
      C('scenario_decision', 'Una compañera solo lee periódicos que confirman su opinión y descarta los demás. ¿Qué sesgo es?', ['El sesgo de confirmación.', 'El efecto ancla.', 'El sesgo retrospectivo.'], 0),
    ],
    xa: 'o0 t4 d6',
  },
  5: {
    i: 'Listen to a (fictional) public lecture on attention and the famous “invisible gorilla” experiment by Daniel Simons and Christopher Chabris (late 1990s). Words: la ceguera por falta de atención (inattentional blindness), disfrazado, golpearse el pecho. // Der unsichtbare Gorilla. // Görünmez goril. // Nevidljivi gorila.',
    r: 'atencion selectivo percibir testigo',
    v: [
      v('ceguera por falta de atención', 'noun', 'inattentional blindness // die Unaufmerksamkeitsblindheit // dikkatsizlik körlüğü // sljepilo zbog nepažnje', { id: 'ceguera-por-falta-de-atencion', g: 'f', pl: '-' }),
      aj('disfrazado', 'disfrazada', 'dressed up|in costume // verkleidet // kılık değiştirmiş // prerušen|kostimiran'),
    ],
    s: [
      s('La ceguera por falta de atención explica muchos accidentes de tráfico.', 'Inattentional blindness explains many traffic accidents. // Unaufmerksamkeitsblindheit erklärt viele Verkehrsunfälle. // Dikkatsizlik körlüğü birçok trafik kazasını açıklar. // Sljepilo zbog nepažnje objašnjava mnoge saobraćajne nesreće.', 'ceguera por falta de atención'),
      s('Los niños iban disfrazados de animales.', 'The children were dressed up as animals. // Die Kinder waren als Tiere verkleidet. // Çocuklar hayvan kılığındaydı. // Djeca su bila kostimirana kao životinje.', 'disfrazados'),
    ],
    x: [
      C('extended_listening', '¿Qué tenían que hacer los participantes?', ['Contar los pases de uno de los equipos.', 'Buscar al gorila.', 'Contar a los jugadores.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué ocurrió con muchos participantes?', ['No vieron al gorila.', 'Se marcharon antes de tiempo.', 'Contaron mal porque vieron al gorila.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué conclusión saca la conferenciante?', ['La atención es selectiva y no somos conscientes de lo que nos perdemos.', 'La gente es poco inteligente.', 'Los vídeos engañan siempre.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué advierte al final?', ['Que no hay que exagerar: no es que no veamos nada, sino que no lo vemos todo.', 'Que el experimento fue un fraude.', 'Que hay que dejar de conducir.'], 0, { a: A5 }),
      I('listen_type', 'Write the last sentence of the lecture. // Schreibe den letzten Satz. // Son cümleyi yazın. // Napišite posljednju rečenicu.', 'No notamos lo que no notamos.', { a: 'No notamos lo que no notamos.' }),
    ],
    xa: 'l0 d1',
  },
  6: {
    i: 'Reporting research cautiously (hedging): Los resultados sugieren / apuntan a / parecen indicar que…; podría tratarse de…; cabe la posibilidad de que + subjunctive; en principio, en cierta medida, al menos en parte; no se puede descartar que + subjunctive; habría que confirmarlo con muestras más amplias. Avoid overclaiming: demuestra → sugiere; siempre → con frecuencia. // Vorsichtig berichten. // Temkinli raporlama. // Oprezno izvještavanje.',
    r: 'hallazgo muestra sugerir indicio correlacion causalidad replicar grupo-de-control',
    v: [
      v('apuntar a', 'verb', 'to point to|to suggest // hindeuten auf // işaret etmek // ukazivati na', { id: 'apuntar-a' }),
      v('no se puede descartar', 'expression', 'it cannot be ruled out // es ist nicht auszuschließen // göz ardı edilemez // ne može se isključiti', { id: 'no-se-puede-descartar' }),
    ],
    s: [
      s('Los datos apuntan a una relación entre sueño y memoria.', 'The data point to a relationship between sleep and memory. // Die Daten deuten auf einen Zusammenhang zwischen Schlaf und Gedächtnis hin. // Veriler uyku ile bellek arasında bir ilişkiye işaret ediyor. // Podaci ukazuju na vezu između sna i pamćenja.', 'apuntan a'),
      s('No se puede descartar que otros factores hayan influido.', 'It cannot be ruled out that other factors had an influence. // Es ist nicht auszuschließen, dass andere Faktoren mitgewirkt haben. // Başka etkenlerin etkili olduğu göz ardı edilemez. // Ne može se isključiti da su uticali i drugi faktori.', 'No se puede descartar'),
      s('El resultado se explica, en cierta medida, por el tamaño de la muestra.', 'The result is explained, to some extent, by the sample size. // Das Ergebnis erklärt sich in gewissem Maße durch die Stichprobengröße. // Sonuç bir ölçüde örneklem büyüklüğüyle açıklanıyor. // Rezultat se donekle objašnjava veličinom uzorka.', 'en cierta medida'),
    ],
    g: gn('es-g-hedging', 'In reports of studies, scale your claims to the evidence. Strong: demuestra, prueba, confirma. Cautious: sugiere, apunta a, parece indicar, es compatible con. Modal hedges: podría, cabría pensar, es posible que + subj. Quantity hedges: en cierta medida, en parte, en la mayoría de los casos. Remember: correlation is not causation (correlación no implica causalidad), so write se asocia con rather than causa unless an experiment shows it. // Vorsichtig formulieren. // İhtiyatlı ifade. // Oprezno formulisanje.',
      [['Dormir poco se asocia con peor rendimiento, aunque no se puede afirmar que sea la causa.', 'Sleeping little is associated with worse performance, although it cannot be claimed to be the cause. // Wenig Schlaf geht mit schlechterer Leistung einher, man kann aber nicht behaupten, dass er die Ursache ist. // Az uyumak daha kötü performansla ilişkili, ancak nedeni olduğu söylenemez. // Malo sna povezano je s lošijim učinkom, iako se ne može tvrditi da je uzrok.']]),
    x: [
      W('text_correction', 'Rewrite more cautiously (one sentence): “Este estudio demuestra que las redes sociales causan ansiedad en todos los jóvenes.” // Vorsichtiger formulieren. // Daha temkinli yazın. // Napišite opreznije.', 10, 40, 'Este estudio sugiere que el uso intensivo de las redes sociales podría asociarse con más ansiedad en algunos jóvenes.', ['hedging verb // vorsichtiges Verb // temkinli fiil // oprezan glagol', 'no overgeneralisation // keine Verallgemeinerung // aşırı genelleme yok // bez generalizacije'], { rubric: ['clarity', 'task'] }),
      C('correct_sentence_selection', 'Which is the most appropriate for a study with 40 participants? // Was passt bei 40 Teilnehmenden? // 40 katılımcılı bir çalışma için hangisi uygun? // Šta je primjereno za studiju s 40 učesnika?', ['Los resultados apuntan a un efecto, que habría que confirmar con muestras más amplias.', 'Los resultados prueban definitivamente el efecto en toda la población.', 'Está claro que esto le pasa a todo el mundo.'], 0),
      C('tense_selection', 'Cabe la posibilidad de que los participantes ___ (adivinar) el objetivo del estudio.', ['hubieran adivinado', 'habían adivinado', 'adivinaron'], 0),
    ],
    xa: 'o0 t1',
  },
  7: {
    i: 'Dialogue: two siblings argue about what was said at a family dinner years ago. Notice mood after negated verbs of memory and perception: No recuerdo que dijeras eso; Yo no he dicho que lo hicieras a propósito. // Streit über eine Erinnerung. // Bir anı üzerine tartışma. // Svađa oko sjećanja.',
    r: 'recuerdo memoria reconstruir falso-recuerdo selectivo sesgo-de-confirmacion sacar-de-contexto',
    v: [
      v('a propósito', 'expression', 'on purpose // absichtlich // bilerek|kasten // namjerno', { id: 'a-proposito-adrede' }),
    ],
    s: [
      s('No lo hice a propósito, de verdad.', 'I didn’t do it on purpose, really. // Ich habe es nicht absichtlich gemacht, wirklich. // Bilerek yapmadım, gerçekten. // Nisam to uradio namjerno, stvarno.', 'a propósito'),
      s('Me sacaste la frase de contexto.', 'You took my sentence out of context. // Du hast meinen Satz aus dem Zusammenhang gerissen. // Cümlemi bağlamından kopardın. // Izvukao si moju rečenicu iz konteksta.', 'sacaste la frase de contexto'),
    ],
    d: dl('I don’t remember you saying that // Ich erinnere mich nicht, dass du das gesagt hast // Bunu söylediğini hatırlamıyorum // Ne sjećam se da si to rekao', 'Lucía and her brother Pablo remember a family dinner differently. (Fictional characters.) // Lucía und Pablo erinnern sich unterschiedlich. (Fiktiv.) // Lucía ve Pablo farklı hatırlıyor. (Kurgusal.) // Lucía i Pablo se različito sjećaju. (Izmišljeno.)', [
      ['Lucía', 'Todavía me acuerdo de la cena de Nochebuena en casa de la abuela, cuando dijiste delante de todos que yo nunca ayudaba.', 'I still remember Christmas Eve dinner at Grandma’s, when you said in front of everyone that I never helped. // Ich erinnere mich noch an das Heiligabendessen bei Oma, als du vor allen sagtest, ich würde nie helfen. // Büyükannemdeki Noel arifesi yemeğini hâlâ hatırlıyorum, herkesin önünde benim hiç yardım etmediğimi söylemiştin. // Još se sjećam badnje večere kod bake, kad si pred svima rekao da ja nikad ne pomažem.'],
      ['Pablo', '¿Yo? No recuerdo que dijera eso. Como mucho, diría que ese día habías llegado tarde.', 'Me? I don’t remember saying that. At most, I’d have said you had arrived late that day. // Ich? Ich erinnere mich nicht, das gesagt zu haben. Höchstens hätte ich gesagt, dass du an dem Tag spät gekommen warst. // Ben mi? Bunu söylediğimi hatırlamıyorum. En fazla o gün geç geldiğini söylemişimdir. // Ja? Ne sjećam se da sam to rekao. Najviše bih rekao da si tog dana kasnila.'],
      ['Lucía', 'Pues yo lo recuerdo perfectamente. Hasta me acuerdo de lo que llevabas puesto.', 'Well, I remember it perfectly. I even remember what you were wearing. // Ich erinnere mich genau daran. Ich weiß sogar noch, was du anhattest. // Ben çok iyi hatırlıyorum. Ne giydiğini bile hatırlıyorum. // Pa ja se toga savršeno sjećam. Čak se sjećam šta si imao na sebi.'],
      ['Pablo', 'Eso no significa que el recuerdo sea exacto. Hace poco leí que la memoria reconstruye, que no graba.', 'That doesn’t mean the memory is accurate. I recently read that memory reconstructs, it doesn’t record. // Das heißt nicht, dass die Erinnerung genau ist. Ich habe neulich gelesen, dass das Gedächtnis rekonstruiert und nicht aufzeichnet. // Bu, anının doğru olduğu anlamına gelmez. Geçenlerde belleğin kaydetmediğini, yeniden kurduğunu okudum. // To ne znači da je sjećanje tačno. Nedavno sam pročitao da pamćenje rekonstruiše, a ne snima.'],
      ['Lucía', 'Qué casualidad que solo reconstruya mal cuando te conviene a ti.', 'What a coincidence that it only reconstructs badly when it suits you. // Was für ein Zufall, dass es nur dann falsch rekonstruiert, wenn es dir passt. // Ne tesadüf, yalnızca senin işine geldiğinde yanlış kuruyor. // Kakva slučajnost da loše rekonstruiše samo kad tebi odgovara.'],
      ['Pablo', 'Vale, vale. No digo que te lo hayas inventado. Digo que quizá lo dije de otra manera y tú te quedaste con lo peor. Y si te dolió, lo siento; no lo dije a propósito.', 'OK, OK. I’m not saying you made it up. I’m saying maybe I said it differently and you kept the worst part. And if it hurt you, I’m sorry; I didn’t say it on purpose. // Okay, okay. Ich sage nicht, dass du es erfunden hast. Ich sage, vielleicht habe ich es anders gesagt und du hast dir das Schlimmste gemerkt. Und wenn es dich verletzt hat, tut es mir leid; ich habe es nicht absichtlich gesagt. // Tamam tamam. Uydurduğunu söylemiyorum. Belki başka türlü söyledim ve sen en kötüsünü aklında tuttun diyorum. Seni üzdüysem özür dilerim; bilerek söylemedim. // Dobro, dobro. Ne kažem da si izmislila. Kažem da sam možda rekao drugačije, a ti si zapamtila najgore. I ako te povrijedilo, žao mi je; nisam to rekao namjerno.'],
      ['Lucía', 'Bueno… Puede que yo también lo haya sacado un poco de contexto. Pero que conste que la abuela me dio la razón.', 'Well… Maybe I also took it a bit out of context. But for the record, Grandma agreed with me. // Na ja… Vielleicht habe ich es auch etwas aus dem Zusammenhang gerissen. Aber nur damit du es weißt: Oma hat mir recht gegeben. // Peki… Belki ben de biraz bağlamından kopardım. Ama bilinsin ki büyükannem bana hak verdi. // Pa… Možda sam i ja to malo izvukla iz konteksta. Ali neka se zna da mi je baka dala za pravo.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué argumento usa Pablo para dudar del recuerdo de Lucía?', ['Que la memoria reconstruye y puede no ser exacta.', 'Que Lucía no estuvo en la cena.', 'Que la abuela no estaba.'], 0),
      C('speaker_intention', '¿Qué quiere decir Lucía con «Qué casualidad que solo reconstruya mal cuando te conviene a ti»?', ['Que sospecha que Pablo usa la teoría para justificarse (ironía).', 'Que está de acuerdo con Pablo.', 'Que no entiende lo que es reconstruir.'], 0),
      C('dialogue_comprehension', '¿Cómo termina la discusión?', ['Ambos ceden un poco y Pablo se disculpa.', 'Lucía se marcha enfadada.', 'Llaman a la abuela.'], 0),
      C('tense_selection', 'Pablo: «No recuerdo que ___ (decir, yo) eso.»', ['dijera', 'dije', 'diré'], 0),
    ],
    xa: 'd0 r1',
  },
  8: {
    i: 'Speaking: explain a cognitive bias with an example from your own life. Define it, give the example, explain what you learned, and use hedging where appropriate (puede que, en parte, me da la impresión de que). // Eine Denkverzerrung erklären. // Bir önyargıyı açıklamak. // Objasniti pristrasnost.',
    r: 'sesgo-de-confirmacion efecto-halo efecto-ancla sesgo-retrospectivo atajo-mental autoengano',
    v: [
      v('me da la impresión de que', 'expression', 'I get the impression that // ich habe den Eindruck, dass // bana öyle geliyor ki // imam utisak da', { id: 'me-da-la-impresion-de-que' }),
    ],
    s: [
      s('Me da la impresión de que juzgamos demasiado rápido a la gente.', 'I get the impression that we judge people too quickly. // Ich habe den Eindruck, dass wir Menschen zu schnell beurteilen. // Bana öyle geliyor ki insanları çok çabuk yargılıyoruz. // Imam utisak da prebrzo sudimo o ljudima.', 'Me da la impresión de que'),
    ],
    x: [
      P('presentation', { q: 'Speak for 2 minutes: choose a bias (confirmation bias, halo effect, anchoring…), define it, give a personal example and say what you learned. Use at least two hedging expressions. // Sprich 2 Minuten. // 2 dakika konuşun. // Govorite 2 minute.', m: 'Voy a hablar del efecto ancla. Consiste en dejarnos influir por el primer dato que recibimos. Hace un tiempo, quería comprar una bicicleta de segunda mano. El primer vendedor me pidió un precio bastante alto y, aunque luego encontré otras más baratas, todas me parecían una ganga en comparación. Puede que, en parte, pagara más de lo necesario por esa primera cifra. Lo que aprendí es a informarme antes de hablar de precios. Me da la impresión de que este sesgo nos afecta más de lo que creemos.' }),
      P('answer_spoken_question', { q: 'Answer orally: “¿Crees que conocer los sesgos cognitivos nos protege de ellos?” // Antworte mündlich. // Sözlü cevap verin. // Odgovorite usmeno.', m: 'Creo que ayuda, pero solo en cierta medida. Saber que existe el sesgo de confirmación no impide que lo tengamos; sin embargo, nos puede animar a buscar opiniones distintas antes de decidir.' }),
    ],
    xa: 'r0',
  },
  9: {
    i: 'Writing: summarise a (fictional) study in an academic register. Include aim, method, participants, main result and limitations; paraphrase rather than copy; use hedging and reporting verbs. All names, institutions and numbers are fictional. // Eine Studie zusammenfassen. // Bir çalışmayı özetlemek. // Sažeti studiju.',
    r: 'hallazgo muestra grupo-de-control apuntar-a no-se-puede-descartar en-cierta-medida correlacion causalidad',
    s: [
      s('El objetivo del estudio era comprobar si la música influye en la concentración.', 'The aim of the study was to test whether music influences concentration. // Ziel der Studie war es zu prüfen, ob Musik die Konzentration beeinflusst. // Çalışmanın amacı müziğin konsantrasyonu etkileyip etkilemediğini sınamaktı. // Cilj studije bio je provjeriti utiče li muzika na koncentraciju.', 'El objetivo del estudio'),
    ],
    rd: rd('A (fictional) study: music and concentration // Eine (fiktive) Studie // (Kurgusal) bir çalışma // (Izmišljena) studija', 'academic',
      'ESTUDIO FICTICIO PARA PRACTICAR LA ESCRITURA DE RESÚMENES\n(La universidad, los autores y los datos son ficticios.)\n\nMartín, L. y Oyarzún, P. (Universidad de Montealto, ficticia). «Música de fondo y rendimiento en tareas de lectura».\n\nObjetivo: comprobar si escuchar música de fondo mientras se lee afecta a la comprensión.\nParticipantes: 60 estudiantes universitarios voluntarios.\nMétodo: los participantes se dividieron al azar en tres grupos: silencio (grupo de control), música instrumental y música con letra. Todos leyeron el mismo texto y respondieron a un cuestionario de comprensión.\nResultados: el grupo de silencio y el de música instrumental obtuvieron resultados parecidos. El grupo de música con letra obtuvo resultados algo más bajos.\nLimitaciones señaladas por los autores: muestra pequeña y poco diversa; una sola sesión; no se tuvo en cuenta si los participantes estaban acostumbrados a estudiar con música.',
      null,
      [
        q('specific_information', '¿Qué grupo obtuvo peores resultados?', ['El de música con letra.', 'El de silencio.', 'El de música instrumental.'], 0),
        q('mc_comprehension', '¿Qué función tenía el grupo de silencio?', ['Era el grupo de control.', 'Era el grupo experimental principal.', 'Escuchó música con letra.'], 0),
      ], [['al azar', 'at random // zufällig // rastgele // nasumično']]),
    x: [
      W('summarization', 'Write an academic summary (120–160 words) of the fictional study. Include aim, method, result and limitations; use hedging (sugieren, podría, en cierta medida) and reporting verbs (señalan, reconocen). Do not overstate the result. // Schreibe eine akademische Zusammenfassung. // Akademik bir özet yazın. // Napišite akademski sažetak.', 120, 160, 'Martín y Oyarzún (Universidad de Montealto, ficticia) analizan si la música de fondo influye en la comprensión lectora. Para ello, dividieron al azar a sesenta estudiantes universitarios en tres grupos —silencio, música instrumental y música con letra— que leyeron el mismo texto y respondieron a un cuestionario. Los resultados sugieren que la música instrumental no afecta de forma apreciable a la comprensión, mientras que la música con letra podría perjudicarla en cierta medida. No obstante, los propios autores reconocen varias limitaciones: la muestra es pequeña y poco diversa, se realizó una sola sesión y no se controló si los participantes estaban habituados a estudiar con música. Por ello, los hallazgos deben interpretarse con cautela y habría que confirmarlos con estudios más amplios.', ['aim and method // Ziel und Methode // amaç ve yöntem // cilj i metoda', 'result with hedging // Ergebnis vorsichtig // temkinli sonuç // oprezan rezultat', 'limitations // Grenzen // sınırlılıklar // ograničenja', 'fictional labels kept // Fiktion markiert // kurgu belirtilmiş // označeno kao izmišljeno'], { rubric: ['formality', 'clarity', 'coherence', 'task'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: perception and memory, mood with parecer / notarse, cognitive biases, hedging in reports. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Parece que lo entendemos todo, pero no parece que lo recordemos igual.', 'It seems we understand everything, but it doesn’t seem we remember it the same way. // Es scheint, dass wir alles verstehen, aber nicht, dass wir es gleich erinnern. // Her şeyi anlıyoruz gibi görünüyor ama aynı şekilde hatırlıyormuşuz gibi görünmüyor. // Čini se da sve razumijemo, ali ne čini se da to isto pamtimo.', 'no parece que lo recordemos'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('tense_selection', 'Parece mentira que nadie ___ (darse) cuenta.', ['se diera', 'se dio', 'se dará'], 0),
      C('synonym_selection', '¿Qué expresión es más prudente que «demuestra que»?', ['apunta a que', 'prueba que', 'confirma que'], 0),
      M('definition_matching', [['autoengaño', 'engañarse a uno mismo'], ['falso recuerdo', 'recuerdo de algo que no ocurrió'], ['atajo mental', 'forma rápida y simplificada de decidir'], ['sugestión', 'influencia en lo que alguien piensa o recuerda']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
