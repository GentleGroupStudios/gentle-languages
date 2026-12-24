const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const NOTE = 'DELE-B2-style practice (práctica de estilo DELE B2): not an official exam and not produced or endorsed by the Instituto Cervantes. // Übung im Stil des DELE B2: keine offizielle Prüfung, nicht vom Instituto Cervantes erstellt oder anerkannt. // DELE B2 tarzı alıştırma: resmî sınav değildir; Instituto Cervantes tarafından hazırlanmamış veya onaylanmamıştır. // Vježba u stilu DELE B2: nije službeni ispit niti ga je izradio ili odobrio Instituto Cervantes.';

const A6 = 'Práctica de comprensión auditiva de estilo DELE B2; no es material oficial. Conversación entre dos amigos ficticios, Javier y Marina, sobre una conferencia. — Javier: ¿Qué tal la conferencia de ayer sobre el futuro del trabajo? — Marina: Muy interesante. La ponente, una economista ficticia, dijo que muchas tareas se automatizarían en los próximos años, pero insistió en que eso no significaba necesariamente que fueran a desaparecer los empleos. — Javier: ¿Y qué explicó entonces? — Marina: Que lo más probable era que los trabajos cambiaran, y que por eso sería clave la formación continua. Nos recomendó que no esperáramos a que la empresa nos formara, sino que tomáramos la iniciativa. — Javier: Eso es fácil de decir… — Marina: Ya, alguien del público le preguntó lo mismo: qué pasaría con las personas que no tienen tiempo ni dinero para formarse. Ella reconoció que era un problema real y añadió que, si los gobiernos y las empresas no invertían en formación, aumentarían las desigualdades. — Javier: ¿Y dio algún dato? — Marina: No, prefirió no dar cifras. Dijo que las previsiones variaban mucho según los estudios y que había que tomarlas con prudencia. Me pareció muy honesto. — Javier: Pues si lo hubiera sabido, habría ido contigo. — Marina: La próxima vez te aviso.';

module.exports = {
  1: {
    i: 'Review: the subjunctive at B2 – sequence of tenses (correlación de tiempos), concessive clauses (aunque + ind./subj.), como si, ojalá with all tenses, relative clauses with unknown antecedents, sin que, para que. ' + NOTE,
    r: 'aunque pese-a-que sin-que',
    v: [
      n('destreza', 'f', 'destrezas', 'skill (language skill) // die Fertigkeit // beceri // vještina'),
      v('expresión escrita', 'noun', 'written expression|writing (skill) // schriftlicher Ausdruck // yazılı anlatım // pisano izražavanje', { id: 'expresion-escrita', g: 'f', pl: '-' }),
      v('expresión oral', 'noun', 'oral expression|speaking (skill) // mündlicher Ausdruck // sözlü anlatım // usmeno izražavanje', { id: 'expresion-oral', g: 'f', pl: '-' }),
    ],
    s: [
      s('El examen evalúa cuatro destrezas.', 'The exam assesses four skills. // Die Prüfung bewertet vier Fertigkeiten. // Sınav dört beceriyi değerlendirir. // Ispit ocjenjuje četiri vještine.', 'destrezas'),
      s('En la prueba de expresión escrita hay que redactar dos textos.', 'In the writing test you have to write two texts. // In der schriftlichen Prüfung muss man zwei Texte verfassen. // Yazılı anlatım sınavında iki metin yazmak gerekiyor. // Na ispitu iz pisanog izražavanja treba napisati dva teksta.', 'expresión escrita'),
      s('Lo que más me preocupa es la expresión oral.', 'What worries me most is speaking. // Am meisten Sorgen macht mir der mündliche Ausdruck. // Beni en çok endişelendiren sözlü anlatım. // Najviše me brine usmeno izražavanje.', 'expresión oral'),
    ],
    g: gn('es-g-sequence-of-tenses', 'B2 subjunctive review. Sequence of tenses: present/future/imperative main verb → present or perfect subjunctive (Quiero que vengas; Me alegra que hayas venido); past/conditional main verb → imperfect or pluperfect subjunctive (Quería que vinieras; Me alegró que hubieras venido; Me gustaría que vinieras). Aunque + indicative (fact) / subjunctive (not asserted or hypothetical): Aunque llueve, salgo / Aunque llueva, saldré / Aunque lloviera, saldría. Como si + imperfect/pluperfect subjunctive only (Habla como si lo supiera todo). Ojalá + present (future wish), imperfect (unlikely present), pluperfect (impossible past): Ojalá hubiera estudiado más. // B2-Wiederholung Subjunktiv. // B2 dilek kipi tekrarı. // B2 ponavljanje subjunktiva.',
      [['Me pidió que le avisara en cuanto llegara.', 'She asked me to let her know as soon as I arrived. // Sie bat mich, ihr Bescheid zu geben, sobald ich ankäme. // Varır varmaz ona haber vermemi istedi. // Zamolila me je da joj javim čim stignem.'], ['Ojalá me hubieran avisado antes.', 'I wish they had told me earlier. // Hätten sie mir doch früher Bescheid gesagt. // Keşke bana daha önce haber verselerdi. // Da su mi bar ranije javili.']]),
    x: [
      C('tense_selection', 'Mis padres siempre querían que ___ (yo, estudiar) Medicina.', ['estudiara', 'estudie', 'estudiaba'], 0),
      C('tense_selection', 'Me alegro de que ___ (tú, aprobar) ayer.', ['hayas aprobado', 'aprobaras', 'apruebes'], 0),
      C('tense_selection', 'Se comporta como si ___ (ser) el jefe.', ['fuera', 'sea', 'es'], 0),
      C('tense_selection', 'Ojalá ___ (yo, saber) esto antes del examen del año pasado.', ['hubiera sabido', 'sepa', 'supe'], 0),
      Z('multiple_blanks', 'Aunque ___ (llover) ahora mismo, vamos a salir. Aunque mañana ___ (llover), saldremos igual.', ['llueve :: llueve,llueva,lloviera', 'llueva :: llueva,llueve,lloverá'], 'Although it’s raining right now, we’re going out. Even if it rains tomorrow, we’ll go out anyway. // Obwohl es gerade regnet, gehen wir raus. Selbst wenn es morgen regnet, gehen wir trotzdem. // Şu an yağmur yağıyor olsa da çıkıyoruz. Yarın yağsa bile yine çıkacağız. // Iako sada pada kiša, izlazimo. Čak i ako sutra bude padala, izaći ćemo.'),
      I('grammar_correction', 'Correct the sentence: “Me sugirió que leo más periódicos.” // Korrigiere. // Düzeltin. // Ispravite.', 'Me sugirió que leyera más periódicos.|Me sugirió que leyese más periódicos.'),
    ],
    xa: 'o0 t2',
  },
  2: {
    i: 'Review: conditions and hypotheses – si + present (real), si + imperfect subj. + conditional (unlikely/unreal present), si + pluperfect subj. + conditional perfect (unreal past), mixed conditionals (si hubiera estudiado, ahora tendría…; si fuera más paciente, no habría discutido…), and other connectors: siempre que, a no ser que, en caso de que, de + infinitive. ' + NOTE,
    r: 'siempre-y-cuando a-no-ser-que en-caso-de-que salvo-que',
    v: [
      v('comprensión lectora', 'noun', 'reading comprehension // das Leseverstehen // okuduğunu anlama // razumijevanje čitanjem', { id: 'comprension-lectora', g: 'f', pl: '-' }),
      v('comprensión auditiva', 'noun', 'listening comprehension // das Hörverstehen // dinlediğini anlama // razumijevanje slušanjem', { id: 'comprension-auditiva', g: 'f', pl: '-' }),
    ],
    s: [
      s('Si hubiera leído más en español, la comprensión lectora me resultaría más fácil.', 'If I had read more in Spanish, reading comprehension would be easier for me. // Hätte ich mehr auf Spanisch gelesen, fiele mir das Leseverstehen leichter. // İspanyolca daha çok okumuş olsaydım, okuduğunu anlama bana daha kolay gelirdi. // Da sam više čitao na španskom, razumijevanje čitanjem bilo bi mi lakše.', 'comprensión lectora'),
      s('Para la comprensión auditiva, escucha la radio todos los días.', 'For listening comprehension, listen to the radio every day. // Für das Hörverstehen hör jeden Tag Radio. // Dinlediğini anlama için her gün radyo dinle. // Za razumijevanje slušanjem slušaj radio svaki dan.', 'comprensión auditiva'),
    ],
    g: gn('es-g-si-mixed', 'Conditions review. Real: Si estudias, aprobarás. Unlikely/unreal present: Si estudiaras, aprobarías. Unreal past: Si hubieras estudiado, habrías aprobado. Mixed (past condition → present result): Si hubieras estudiado, ahora no estarías preocupado. Mixed (permanent condition → past result): Si fuera más organizada, no habría perdido el tren. Never use the conditional after si in conditions (*si tendría). Alternatives: de + infinitive (De haberlo sabido, habría venido), siempre que / a no ser que / en caso de que + subj., con que + subj. (as long as, informal). // Bedingungen: Wiederholung. // Koşullar: tekrar. // Uslovi: ponavljanje.',
      [['De haberlo sabido, te habría llamado.', 'Had I known, I would have called you. // Hätte ich es gewusst, hätte ich dich angerufen. // Bilseydim seni arardım. // Da sam znao, nazvao bih te.'], ['Si no hubiera perdido el móvil, ahora podría llamarte.', 'If I hadn’t lost my phone, I could call you now. // Hätte ich mein Handy nicht verloren, könnte ich dich jetzt anrufen. // Telefonumu kaybetmeseydim şimdi seni arayabilirdim. // Da nisam izgubio mobitel, sad bih te mogao nazvati.']]),
    x: [
      C('tense_selection', 'Si ___ (tú, salir) antes, no habrías perdido el tren.', ['hubieras salido', 'salieras', 'habrías salido'], 0),
      C('tense_selection', 'Si hubiera aceptado aquel trabajo, ahora ___ (vivir) en Lima.', ['viviría', 'habría vivido', 'viviera'], 0),
      I('sentence_transformation', 'Rewrite with “de + infinitive”: “Si lo hubiera sabido, no habría venido.” // Mit „de + Infinitiv“. // “de + mastar” ile. // S „de + infinitiv“.', 'De haberlo sabido, no habría venido.'),
      I('grammar_correction', 'Correct the sentence: “Si tendría más tiempo, haría más deporte.” // Korrigiere. // Düzeltin. // Ispravite.', 'Si tuviera más tiempo, haría más deporte.|Si tuviese más tiempo, haría más deporte.'),
      K('word_categorization', [['real // real // gerçek // realno', ['Si llueve, nos quedamos.']], ['unreal present // irreal Gegenwart // gerçek dışı şimdi // nerealna sadašnjost', ['Si lloviera, nos quedaríamos.']], ['unreal past // irreal Vergangenheit // gerçek dışı geçmiş // nerealna prošlost', ['Si hubiera llovido, nos habríamos quedado.']], ['mixed // gemischt // karma // miješano', ['Si hubiera llovido, ahora el campo estaría verde.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Review: connectors and text organisation – ordering (en primer lugar, por último), adding (además, asimismo), contrast (sin embargo, no obstante, en cambio), concession (si bien, pese a que), cause (ya que, dado que, puesto que), consequence (por consiguiente, de ahí que + subj.), reformulation (es decir, mejor dicho), conclusion (en definitiva, en suma). ' + NOTE,
    r: 'no-obstante asimismo si-bien en-definitiva en-suma de-ahi-que',
    v: [
    ],
    s: [
      s('Llovió toda la semana; de ahí que se suspendiera el festival.', 'It rained all week; hence the festival was cancelled. // Es regnete die ganze Woche, daher wurde das Festival abgesagt. // Bütün hafta yağmur yağdı; bu yüzden festival iptal edildi. // Kiša je padala cijelu sedmicu; otuda je festival otkazan.', 'de ahí que', { reg: 'formal' }),
    ],
    g: gn('es-g-argumentative-connectors', 'Connectors review. Order: en primer lugar, en segundo lugar, por un lado / por otro, por último. Addition: además, asimismo, por otra parte, incluso. Contrast: pero, sin embargo, no obstante, ahora bien, en cambio, por el contrario. Concession: aunque, si bien, pese a (que), a pesar de (que), aun así. Cause: porque, ya que, puesto que, dado que, debido a. Consequence: así que, por (lo) tanto, por consiguiente, de modo que, de ahí que + subjunctive. Reformulation and conclusion: es decir, o sea, mejor dicho, en resumen, en definitiva, en suma. Choose by register: o sea, así que and total are spoken; asimismo, no obstante, por consiguiente and en suma are formal. // Konnektoren. // Bağlaçlar. // Veznici.',
      [['El proyecto es caro; no obstante, sus beneficios a largo plazo son evidentes.', 'The project is expensive; nevertheless, its long-term benefits are evident. // Das Projekt ist teuer; dennoch sind seine langfristigen Vorteile offensichtlich. // Proje pahalı; yine de uzun vadeli faydaları açık. // Projekat je skup; ipak, njegove dugoročne koristi su očite.']]),
    x: [
      K('word_categorization', [['contrast // Gegensatz // karşıtlık // suprotnost', ['sin embargo', 'no obstante', 'en cambio']], ['cause // Grund // neden // uzrok', ['ya que', 'dado que', 'puesto que']], ['consequence // Folge // sonuç // posljedica', ['por consiguiente', 'de ahí que', 'por lo tanto']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('tense_selection', 'Hubo muchas quejas; de ahí que la empresa ___ (cambiar) su política.', ['cambiara', 'cambió', 'cambia'], 0),
      O('sentence_ordering', 'Order the paragraph. // Ordne den Absatz. // Paragrafı sıralayın. // Poredajte pasus.', ['En primer lugar, el teletrabajo ahorra tiempo de transporte.', 'Además, permite organizar mejor la jornada.', 'Sin embargo, puede provocar aislamiento.', 'En definitiva, lo ideal parece un modelo mixto.']),
      C('appropriate_response', 'Which connector suits a formal essay? // Welcher Konnektor passt zu einem formellen Aufsatz? // Resmî bir makaleye hangisi uygun? // Koji veznik odgovara formalnom eseju?', ['Asimismo', 'O sea', 'Total'], 0),
    ],
    xa: 'o0',
  },
  4: {
    i: 'Exam vocabulary and collocations useful in B2 tasks: plantear una cuestión, aportar datos, exponer argumentos, llegar a una conclusión, tener en cuenta, poner de manifiesto (to reveal), cabe destacar, el/la aspirante (candidate), el diploma. ' + NOTE,
    r: 'colocacion tener-en-cuenta hacer-hincapie-en llevar-a-cabo calificacion apto',
    v: [
      v('poner de manifiesto', 'expression', 'to reveal|to make clear // deutlich machen // ortaya koymak // pokazati|ukazati na', { id: 'poner-de-manifiesto', reg: 'formal' }),
      v('exponer argumentos', 'expression', 'to set out arguments // Argumente darlegen // argümanları ortaya koymak // izložiti argumente', { id: 'exponer-argumentos' }),
      n('aspirante', 'm', 'aspirantes', 'candidate|applicant // der Bewerber|der Prüfling // aday // kandidat', { f: { feminine: 'aspirante' } }),
      n('diploma', 'm', 'diplomas', 'diploma|certificate // das Diplom // diploma // diploma'),
    ],
    s: [
      s('El estudio pone de manifiesto la necesidad de invertir en formación.', 'The study reveals the need to invest in training. // Die Studie macht deutlich, dass in Bildung investiert werden muss. // Çalışma eğitime yatırım yapma ihtiyacını ortaya koyuyor. // Studija ukazuje na potrebu ulaganja u obrazovanje.', 'pone de manifiesto', { reg: 'formal' }),
      s('En la tarea 2, el aspirante debe exponer argumentos a favor y en contra.', 'In task 2, the candidate must set out arguments for and against. // In Aufgabe 2 muss der Prüfling Argumente dafür und dagegen darlegen. // 2. görevde aday lehte ve aleyhte argümanlar ortaya koymalı. // U zadatku 2 kandidat mora izložiti argumente za i protiv.', 'aspirante'),
      s('Recibió el diploma unos meses después del examen.', 'She received the diploma a few months after the exam. // Sie erhielt das Diplom einige Monate nach der Prüfung. // Diplomayı sınavdan birkaç ay sonra aldı. // Dobila je diplomu nekoliko mjeseci nakon ispita.', 'diploma'),
      s('Antes de escribir, ordena las ideas para exponer argumentos con claridad.', 'Before writing, organise your ideas to set out arguments clearly. // Ordne vor dem Schreiben deine Gedanken, um Argumente klar darzulegen. // Yazmadan önce argümanları net ortaya koymak için fikirlerini düzenle. // Prije pisanja posloži ideje da jasno izložiš argumente.', 'exponer argumentos'),
    ],
    x: [
      M('word_matching', [['plantear', 'una cuestión'], ['aportar', 'datos'], ['exponer', 'argumentos'], ['llegar a', 'una conclusión'], ['poner de', 'manifiesto']], { i: 'Match. // Ordne zu. // Eşleştirin. // Povežite.' }),
      C('vocabulary_in_context', 'Los resultados ___ que el problema es más grave de lo que se pensaba.', ['ponen de manifiesto', 'hacen caso', 'dan calabazas'], 0),
      C('vocabulary_in_context', 'Cada ___ dispone del mismo tiempo para preparar la prueba oral.', ['aspirante', 'diploma', 'destreza'], 0),
    ],
    xa: 'o0 t1 d2',
  },
  5: {
    i: 'Reading practice (long text with comprehension questions), DELE B2 style. Read the article and answer the questions. Work under time pressure: about 15 minutes. ' + NOTE,
    r: '*',
    rd: rd('Reading practice // Leseübung // Okuma alıştırması // Vježba čitanja', 'article',
      'PRÁCTICA DE ESTILO DELE B2 — no es un examen oficial ni está avalada por el Instituto Cervantes.\n\nEL VALOR DE ABURRIRSE\nArtículo de una revista ficticia.\n\nVivimos en la época de la estimulación permanente. En la cola del supermercado, en el autobús o mientras esperamos a que hierva el agua, sacamos el móvil casi sin darnos cuenta. Cualquier minuto vacío parece una pérdida de tiempo. Sin embargo, algunos psicólogos y educadores defienden desde hace años que el aburrimiento, lejos de ser un enemigo, cumple una función importante.\n\nSegún esta corriente, cuando no tenemos nada que hacer, la mente empieza a divagar: recuerda, imagina, relaciona ideas que en principio no tenían nada que ver. De ahí que muchas personas digan que sus mejores ideas se les ocurren en la ducha o durante un paseo. Algunos estudios han explorado la relación entre aburrimiento y creatividad, aunque los propios investigadores advierten de que los resultados deben interpretarse con prudencia y de que hacen falta más trabajos.\n\nEn el caso de los niños, el debate es especialmente intenso. Hay padres que llenan la agenda de sus hijos de actividades extraescolares por miedo a que se aburran o «pierdan el tiempo». Otros, en cambio, prefieren dejarles tardes libres para que aprendan a entretenerse solos. Los defensores de esta segunda opción sostienen que el aburrimiento obliga a los niños a buscar soluciones propias, como inventar un juego o construir algo con lo que tienen a mano. Quienes defienden las actividades organizadas, por su parte, recuerdan que estas ofrecen oportunidades que no todas las familias pueden dar en casa.\n\nNo se trata, en cualquier caso, de idealizar el aburrimiento. Un aburrimiento constante, por ejemplo en el trabajo, puede ser un síntoma de que algo no va bien y provocar desmotivación. La clave, según los especialistas, estaría en distinguir entre el aburrimiento crónico, que conviene atender, y esos pequeños momentos de pausa que hoy rellenamos automáticamente con una pantalla.\n\nQuizá la próxima vez que estemos en una sala de espera podamos hacer un experimento sencillo: dejar el móvil en el bolsillo y observar adónde nos lleva el pensamiento. Tal vez no ocurra nada. O tal vez se nos ocurra algo.',
      null,
      [
        q('main_idea', '¿Cuál es la tesis principal del artículo?', ['El aburrimiento puede tener una función positiva, aunque no hay que idealizarlo.', 'El aburrimiento es siempre perjudicial.', 'Hay que prohibir los móviles en las salas de espera.'], 0),
        q('specific_information', 'Según el texto, ¿qué ocurre cuando no tenemos nada que hacer?', ['La mente empieza a divagar y a relacionar ideas.', 'Nos dormimos.', 'Perdemos la memoria.'], 0),
        q('true_false', 'El texto afirma que está demostrado de forma definitiva que el aburrimiento aumenta la creatividad.', TF, 1),
        q('mc_comprehension', '¿Qué argumento dan quienes defienden las actividades extraescolares?', ['Que ofrecen oportunidades que no todas las familias pueden dar en casa.', 'Que los niños nunca se aburren.', 'Que son más baratas que el tiempo libre.'], 0),
        q('mc_comprehension', '¿Qué distinción considera clave el artículo?', ['Entre el aburrimiento crónico y los pequeños momentos de pausa.', 'Entre niños y adultos.', 'Entre el trabajo y las vacaciones.'], 0),
        q('contextual_vocabulary', 'En el texto, «divagar» significa …', ['pensar libremente, pasando de una idea a otra', 'hablar en voz alta', 'concentrarse en una sola tarea'], 0),
      ], [['la estimulación', 'stimulation // die Reizüberflutung|Stimulation // uyarım // stimulacija'], ['idealizar', 'to idealise // idealisieren // idealleştirmek // idealizirati'], ['rellenar', 'to fill in // ausfüllen // doldurmak // popuniti']]),
    x: [
      C('mc_comprehension', '¿Con qué intención termina el artículo?', ['Invitar al lector a probar a no usar el móvil en un momento de espera.', 'Vender un libro.', 'Criticar a los psicólogos.'], 0),
      C('true_false', 'Según el artículo, un aburrimiento constante en el trabajo puede ser síntoma de que algo no va bien.', TF, 0),
      W('summarization', 'Summarise the article in 60–80 words in your own words (practice only, not an official exam task). // Fasse den Artikel zusammen. // Makaleyi özetleyin. // Sažmite članak.', 60, 80, 'El artículo defiende que el aburrimiento puede ser útil, ya que deja que la mente divague y relacione ideas, aunque las investigaciones sobre su relación con la creatividad todavía no son concluyentes. En el caso de los niños, presenta dos posturas: dejarles tiempo libre o llenarles la agenda de actividades. Por último, distingue entre el aburrimiento crónico, que es un problema, y las pequeñas pausas, que hoy llenamos con el móvil.', ['main idea + both positions + distinction // Hauptidee, Positionen, Unterscheidung // ana fikir, görüşler, ayrım // glavna ideja, stavovi, razlika'], { rubric: ['task', 'clarity', 'vocabulary'] }),
    ],
    xa: '',
  },
  6: {
    i: 'Listening practice, DELE B2 style: a conversation between two friends about a lecture. Notice reported speech (dijo que…, insistió en que…, nos recomendó que…). Listen twice and answer. ' + NOTE,
    r: 'formacion insistir reconocer anadir ponente',
    v: [
    ],
    s: [
      s('La ponente respondió a todas las preguntas del público.', 'The speaker answered all the audience’s questions. // Die Referentin beantwortete alle Fragen des Publikums. // Konuşmacı seyircinin tüm sorularını yanıtladı. // Izlagačica je odgovorila na sva pitanja publike.', 'ponente'),
    ],
    g: gn('es-g-reported-speech-advanced', 'Reported speech review. Past reporting verb: present → imperfect (dijo que era), future → conditional (dijo que se automatizarían), perfect → pluperfect (dijo que había terminado), imperative/request → imperfect subjunctive (nos recomendó que no esperáramos). Reporting verbs add nuance: insistir en que, reconocer que, añadir que, advertir que/de que, sugerir que + subj., negar que + subj. Time and place words change: mañana → al día siguiente, aquí → allí. // Indirekte Rede: Wiederholung. // Dolaylı anlatım: tekrar. // Neupravni govor: ponavljanje.',
      [['Reconoció que era un problema real.', 'She acknowledged that it was a real problem. // Sie räumte ein, dass es ein echtes Problem sei. // Bunun gerçek bir sorun olduğunu kabul etti. // Priznala je da je to stvaran problem.'], ['Nos recomendó que tomáramos la iniciativa.', 'She recommended that we take the initiative. // Sie empfahl uns, die Initiative zu ergreifen. // İnisiyatif almamızı önerdi. // Preporučila nam je da preuzmemo inicijativu.']]),
    x: [
      C('extended_listening', 'Según Marina, ¿qué dijo la ponente sobre la automatización?', ['Que muchas tareas se automatizarían, pero que eso no significaba que desaparecieran los empleos.', 'Que todos los empleos desaparecerían.', 'Que no habría cambios.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué recomendó la ponente?', ['Que no esperaran a que la empresa los formara y tomaran la iniciativa.', 'Que dejaran de estudiar.', 'Que cambiaran de país.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué reconoció la ponente cuando le preguntaron por las personas sin tiempo ni dinero?', ['Que era un problema real y que podían aumentar las desigualdades.', 'Que no era su problema.', 'Que la formación es gratuita para todos.'], 0, { a: A6 }),
      C('extended_listening', '¿Por qué no dio cifras?', ['Porque las previsiones variaban mucho según los estudios.', 'Porque no tenía tiempo.', 'Porque eran secretas.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué expresa Javier con «si lo hubiera sabido, habría ido contigo»?', ['Lamenta no haber ido.', 'Está contento de no haber ido.', 'Irá mañana.'], 0, { a: A6 }),
      I('sentence_transformation', 'Report: La ponente: «Tomad la iniciativa.» → La ponente nos dijo que … // Indirekt wiedergeben. // Dolaylı aktarın. // Prenesite.', 'tomáramos la iniciativa|La ponente nos dijo que tomáramos la iniciativa.'),
    ],
    xa: 'l0',
  },
  7: {
    i: 'Reading practice, DELE B2 style: missing fragments. Read the text and choose the fragment that fits each gap. Pay attention to connectors, pronouns and the logic of the text. ' + NOTE,
    r: 'fragmento',
    rd: rd('Missing fragments // Fehlende Textteile // Eksik parçalar // Fragmenti koji nedostaju', 'article',
      'PRÁCTICA DE ESTILO DELE B2 — no es un examen oficial ni está avalada por el Instituto Cervantes.\n\nLAS BIBLIOTECAS, MÁS VIVAS QUE NUNCA\nTexto de una revista cultural ficticia.\n\nHace unos años, algunos se atrevieron a predecir que internet acabaría con las bibliotecas públicas. [1] Sin embargo, en muchas ciudades de España y América Latina las bibliotecas siguen llenas, aunque no exactamente de la misma manera que antes.\n\nHoy una biblioteca pública es mucho más que un lugar para pedir libros prestados. [2] Hay talleres de escritura, clubes de lectura en varios idiomas, cursos de informática para mayores y espacios donde los estudiantes pueden trabajar en grupo.\n\nPara muchas personas, además, la biblioteca es uno de los pocos espacios públicos, cálidos y gratuitos de la ciudad. [3] Es un lugar donde nadie te pide que consumas nada para poder quedarte.\n\nNo todo son buenas noticias. [4] Los bibliotecarios insisten en que, sin recursos, es difícil mantener los horarios amplios y las actividades que los usuarios valoran.\n\nEn definitiva, las bibliotecas no han desaparecido: se han transformado. Y todo indica que seguirán haciéndolo.',
      null,
      [
        q('main_idea', '¿Cuál es la idea principal del texto?', ['Las bibliotecas no han desaparecido, sino que se han transformado.', 'Internet ha acabado con las bibliotecas.', 'Las bibliotecas solo prestan libros.'], 0),
      ], [['atreverse', 'to dare // wagen // cesaret etmek // usuditi se'], ['cálido', 'warm, welcoming // warm|einladend // sıcak // topao']]),
    x: [
      C('missing_paragraph', 'Gap [1]: choose the fragment. // Lücke [1]. // Boşluk [1]. // Praznina [1].', ['¿Para qué ir a un edificio a buscar información si la tenemos en el bolsillo?, se preguntaban.', 'Por eso, cada año se construyen más bibliotecas en todo el mundo.', 'Allí trabajan cientos de voluntarios.'], 0),
      C('missing_paragraph', 'Gap [2]: choose the fragment. // Lücke [2]. // Boşluk [2]. // Praznina [2].', ['Su oferta de actividades se ha multiplicado.', 'Nadie entra en ellas desde hace años.', 'Los libros son cada vez más caros.'], 0),
      C('missing_paragraph', 'Gap [3]: choose the fragment. // Lücke [3]. // Boşluk [3]. // Praznina [3].', ['En invierno, hay quien va simplemente a leer el periódico al calor.', 'Por eso hay que pagar una entrada.', 'Solo pueden entrar los estudiantes.'], 0),
      C('missing_paragraph', 'Gap [4]: choose the fragment. // Lücke [4]. // Boşluk [4]. // Praznina [4].', ['Algunos centros han sufrido recortes de presupuesto en los últimos años.', 'Todas las bibliotecas abren las 24 horas.', 'Los usuarios no valoran las actividades.'], 0),
    ],
    xa: '',
  },
  8: {
    i: 'Writing practice, DELE B2 style. Task 1: a formal letter or e-mail. Task 2: an opinion essay. Use the rubric to assess yourself: task completion, coherence and cohesion, accuracy, range of vocabulary and register. Plan for about five minutes before writing. ' + NOTE,
    r: 'expresion-escrita borrador exponer-argumentos',
    x: [
      W('formal_email', 'PRÁCTICA DE ESTILO DELE B2 (no oficial). Task 1 (150–180 words): You read in a local (fictional) newspaper that your town’s public library will reduce its opening hours. Write to the councillor responsible: introduce yourself as a user, explain how the change affects you and others, give two arguments and propose an alternative. // Formelle E-Mail. // Resmî e-posta. // Formalni e-mail.', 150, 180, 'Estimada señora concejala:\n\nMe dirijo a usted como usuaria habitual de la Biblioteca Municipal de Villaverde del Río (localidad ficticia) tras leer en la prensa local que, a partir del próximo mes, su horario se reducirá a las mañanas.\n\nQuisiera expresarle mi preocupación por esta medida. En primer lugar, muchas de las personas que la utilizamos trabajamos o estudiamos por la mañana, de modo que la tarde es el único momento en que podemos acudir. En segundo lugar, la biblioteca ofrece por las tardes actividades, como el club de lectura o la ayuda con los deberes, que son muy valoradas por las familias del barrio.\n\nEntiendo que el presupuesto sea limitado. No obstante, me permito sugerir una alternativa: en lugar de cerrar todas las tardes, se podría reducir el horario de apertura de los sábados, que, según el propio personal, son los días con menos visitantes.\n\nAgradeciéndole de antemano su atención, quedo a la espera de su respuesta.\n\nAtentamente,\nElena Márquez (persona ficticia)', ['purpose + who you are // Zweck + wer du bist // amaç + kim olduğunuz // svrha + ko ste', 'two arguments + alternative // zwei Argumente + Alternative // iki argüman + alternatif // dva argumenta + alternativa', 'formal register and formulas // formeller Stil // resmî üslup // formalni registar'], { rubric: ['task', 'formality', 'coherence', 'grammar', 'vocabulary'] }),
      W('essay', 'PRÁCTICA DE ESTILO DELE B2 (no oficial). Task 2 (150–180 words): “¿Deberían los estudios universitarios ser gratuitos para todos?” Write an opinion essay: introduction, arguments for and against, your opinion with reasons, conclusion. Use at least five connectors and two subjunctive structures. // Meinungsaufsatz. // Görüş yazısı. // Esej mišljenja.', 150, 180, 'La cuestión de si la universidad debería ser gratuita genera un intenso debate en muchos países.\n\nPor un lado, quienes defienden la gratuidad sostienen que la educación es un derecho y que nadie debería renunciar a estudiar por motivos económicos. Además, argumentan que una sociedad con más titulados es más próspera, de modo que la inversión pública acaba beneficiando a todos.\n\nPor otro lado, hay quien señala que la gratuidad total puede ser injusta, ya que los impuestos de todos financiarían también a estudiantes de familias con muchos recursos. Asimismo, temen que, sin ningún coste, aumente el abandono de los estudios.\n\nA mi juicio, el objetivo debe ser que el dinero no sea un obstáculo. Sin embargo, no creo que la gratuidad universal sea la única forma de conseguirlo: un sistema de tasas moderadas con becas generosas para quienes las necesiten podría ser más equitativo.\n\nEn definitiva, lo importante no es tanto el precio como que el acceso dependa del esfuerzo y no del origen familiar.', ['introduction + both sides + opinion + conclusion // Einleitung, beide Seiten, Meinung, Schluss // giriş, iki taraf, görüş, sonuç // uvod, obje strane, mišljenje, zaključak', 'five connectors // fünf Konnektoren // beş bağlaç // pet veznika', 'two subjunctive structures // zwei Subjunktivstrukturen // iki dilek kipi yapısı // dvije subjunktivne strukture'], { rubric: ['task', 'structure', 'coherence', 'grammar', 'vocabulary'] }),
    ],
    xa: '',
  },
  9: {
    i: 'Speaking practice, DELE B2 style. Task 1: present a topic with several proposals and give your opinion (about 3–4 minutes), then answer the examiner’s questions. Task 2: interactive conversation about a situation, giving hypotheses. Prepare notes, but do not read them. ' + NOTE,
    r: 'expresion-oral exponer-argumentos a-mi-juicio',
    v: [
      v('interacción oral', 'noun', 'oral interaction|spoken interaction // die mündliche Interaktion // sözlü etkileşim // usmena interakcija', { id: 'interaccion-oral', g: 'f', pl: '-' }),
    ],
    s: [
      s('En la interacción oral, el examinador te hará preguntas sobre tu presentación.', 'In the spoken interaction, the examiner will ask you questions about your presentation. // In der mündlichen Interaktion stellt dir der Prüfer Fragen zu deiner Präsentation. // Sözlü etkileşimde sınav görevlisi sunumunla ilgili sorular soracak. // U usmenoj interakciji ispitivač će ti postavljati pitanja o prezentaciji.', 'interacción oral'),
    ],
    x: [
      P('presentation', { q: 'PRÁCTICA DE ESTILO DELE B2 (no oficial). Task 1: Your city wants to reduce car traffic in the centre. Proposals: (a) make public transport free; (b) charge a fee to enter the centre by car; (c) create more bike lanes; (d) allow cars only to residents. Talk for 3–4 minutes: comment on at least three proposals (advantages, disadvantages), say which you prefer and why. // Präsentation. // Sunum. // Prezentacija.', m: 'Voy a comentar varias propuestas para reducir el tráfico en el centro. La primera, que el transporte público sea gratuito, me parece interesante porque animaría a mucha gente a dejar el coche; sin embargo, tendría un coste elevado y habría que ver quién lo paga. La segunda, cobrar por entrar en coche, probablemente sería eficaz, pero podría perjudicar a quienes no tienen alternativa, por ejemplo a personas que trabajan de noche. En cuanto a los carriles bici, creo que son una buena idea siempre que sean seguros y estén conectados entre sí. Personalmente, me quedaría con una combinación: más carriles bici y un transporte público más barato y frecuente. Si yo fuera el alcalde, empezaría por ahí, y después evaluaría los resultados antes de tomar medidas más drásticas.' }),
      R('interactive_conversation', 'PRÁCTICA DE ESTILO DELE B2 (no oficial). Task 2: The examiner shows you a situation: a person is standing in a train station with a suitcase, looking at a board that says “cancelado”. Imagine what has happened and what will happen; then talk about a similar experience. // Interaktives Gespräch. // Etkileşimli konuşma. // Interaktivni razgovor.', [
        ['Examinador', '¿Qué cree que le ha pasado a esta persona?', 'What do you think has happened to this person? // Was glauben Sie, ist dieser Person passiert? // Sizce bu kişiye ne oldu? // Šta mislite, šta se desilo ovoj osobi?'],
        ['Tú', 'Supongo que le habrán cancelado el tren. Puede que …', true],
        ['Examinador', '¿Y qué cree que hará?', 'And what do you think she’ll do? // Und was wird sie Ihrer Meinung nach tun? // Sizce ne yapacak? // A šta mislite, šta će uraditi?'],
        ['Tú', 'Si yo estuviera en su lugar, …', true],
        ['Examinador', '¿Le ha pasado a usted algo parecido alguna vez?', 'Has anything similar ever happened to you? // Ist Ihnen schon einmal etwas Ähnliches passiert? // Size hiç benzer bir şey oldu mu? // Je li Vam se ikad desilo nešto slično?'],
        ['Tú', 'Sí, una vez …', true],
      ]),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Final review of B2: grammar (subjunctive and sequence of tenses, conditions, relatives, passive and impersonal forms, verbs of change), connectors and vocabulary. Remember: this course’s DELE-style tasks are practice only and are not official exam papers. For the real exam, always check the current official information from the Instituto Cervantes. ' + NOTE,
    r: '*',
    s: [
      s('Si sigues practicando así, aprobarás sin problemas.', 'If you keep practising like this, you’ll pass without any problem. // Wenn du so weiterübst, bestehst du ohne Probleme. // Böyle çalışmaya devam edersen rahatça geçersin. // Ako nastaviš ovako vježbati, položit ćeš bez problema.', 'Si sigues practicando'),
    ],
    xm: 8, xmAll: true,
    x: [
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangisi doğru? // Koja je tačna?', ['Es la ciudad en la que nací.', 'Es la ciudad que nací.', 'Es la ciudad cuya nací.'], 0),
      C('tense_selection', 'Cuando ___ (tú, terminar) el curso, tendrás el nivel B2.', ['termines', 'terminas', 'terminarás'], 0),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangisi doğru? // Koja je tačna?', ['Se me olvidaron las llaves.', 'Se me olvidó las llaves.', 'Me se olvidaron las llaves.'], 0),
      I('sentence_transformation', 'Report: Ella: «Mañana te llamaré.» → Ella me dijo que … // Indirekt. // Dolaylı. // Neupravno.', 'al día siguiente me llamaría|Ella me dijo que al día siguiente me llamaría.|me llamaría al día siguiente|Ella me dijo que me llamaría al día siguiente.'),
      W('open_question', 'Final reflection (60–90 words): What has been the most useful thing you have learnt in B2, what is still difficult for you, and what will you do to keep improving? // Abschlussreflexion. // Son değerlendirme. // Završni osvrt.', 60, 90, 'Lo más útil que he aprendido en el nivel B2 ha sido expresar mi opinión con matices: ahora sé conceder un argumento y contraargumentar. Todavía me cuesta el pluscuamperfecto de subjuntivo cuando hablo rápido, y a veces confundo ponerse y volverse. Para seguir mejorando, me he propuesto leer un artículo de opinión cada semana y hablar con un compañero de intercambio, aunque al principio me dé vergüenza.', ['useful, difficult, plan // nützlich, schwierig, Plan // yararlı, zor, plan // korisno, teško, plan'], { rubric: ['task', 'grammar', 'coherence'] }),
    ],
    xa: 'd0 o0 l0',
  },
};
