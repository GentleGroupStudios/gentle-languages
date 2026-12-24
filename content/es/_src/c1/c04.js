const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Entrevista en la radio universitaria (ficticia) con Rosa Elizalde, bibliotecaria de una facultad (personaje ficticio). — Periodista: Rosa, cada curso aparecen casos de plagio. ¿Por qué copian los estudiantes? — Rosa: Hay de todo. Algunos lo hacen a sabiendas, para ahorrar tiempo. Pero muchos más plagian sin darse cuenta: copian una frase, cambian dos palabras y creen que eso es parafrasear. — Periodista: ¿Y no lo es? — Rosa: No. Parafrasear es reformular una idea con tus propias palabras y tu propia estructura, y además citar la fuente. Si cambias «aumento» por «incremento» y dejas el resto igual, sigues apropiándote de un texto ajeno. — Periodista: ¿Qué consejos les da? — Rosa: Primero, que tomen notas con sus palabras, no copiando párrafos. Segundo, que distingan siempre en sus notas lo que es cita textual, entre comillas, de lo que es idea propia. Y tercero, que no tengan miedo de citar: citar no resta mérito, al contrario, demuestra que han leído. — Periodista: Las universidades usan programas que detectan coincidencias. ¿Funcionan? — Rosa: Ayudan, pero no sustituyen el criterio del profesor. Un programa encuentra frases iguales; lo que no detecta tan fácilmente es una idea copiada sin atribuir. Al final, la integridad académica no depende de la tecnología, sino de entender por qué citamos: para reconocer el trabajo de otros y para que el lector pueda comprobar lo que decimos.';

module.exports = {
  1: {
    i: 'Sources and references: la referencia (bibliográfica), la nota al pie (footnote), la cita textual (direct quotation), entrecomillar (to put in quotation marks), plagiar, la autoría (authorship), acreditar (to give credit, to prove), remitir a (to refer the reader to), verificable, ajeno/a (someone else’s). Revise: la fuente, las comillas, el plagio, citar, atribuir, fidedigno. // Quellen und Belege. // Kaynaklar ve atıflar. // Izvori i reference.',
    r: 'fuente comillas plagio citar atribuir fidedigno',
    v: [
      n('referencia', 'f', 'referencias', 'reference // die Quellenangabe|Referenz // atıf|kaynak // referenca'),
      v('nota al pie', 'noun', 'footnote // die Fußnote // dipnot // fusnota', { id: 'nota-al-pie', g: 'f', pl: 'notas al pie' }),
      v('cita textual', 'noun', 'direct quotation // das wörtliche Zitat // doğrudan alıntı // doslovni citat', { id: 'cita-textual', g: 'f', pl: 'citas textuales' }),
      vb('entrecomillar', 'entrecomillo,entrecomilla', 'to put in quotation marks // in Anführungszeichen setzen // tırnak içine almak // staviti pod navodnike'),
      vb('plagiar', 'plagio,plagia', 'to plagiarise // plagiieren // intihal etmek // plagirati'),
      n('autoría', 'f', '-', 'authorship // die Urheberschaft // yazarlık // autorstvo', { id: 'autoria' }),
      vb('acreditar', 'acredito,acredita', 'to prove|to certify|to credit // nachweisen|belegen // belgelemek|kanıtlamak // dokazati|potvrditi', { reg: 'formal' }),
      vb('remitir', 'remito,remite', 'to refer (the reader) to|to send // verweisen auf|übersenden // göndermek|yönlendirmek // uputiti na|poslati', { n: 'Remitir a: Remitimos al lector al capítulo 3. // remitir a. // remitir a. // remitir a.' }),
      aj('verificable', 'verificable', 'verifiable // überprüfbar // doğrulanabilir // provjerljiv'),
      aj('ajeno', 'ajena', 'someone else’s|outside // fremd // başkasına ait|yabancı // tuđ'),
    ],
    s: [
      s('Cada dato debe ir acompañado de su referencia.', 'Every piece of data must be accompanied by its reference. // Jede Angabe muss mit ihrer Quelle versehen sein. // Her veri kaynağıyla birlikte verilmeli. // Svaki podatak mora imati referencu.', 'referencia'),
      s('Las aclaraciones secundarias van en una nota al pie.', 'Secondary clarifications go in a footnote. // Nebensächliche Erläuterungen kommen in eine Fußnote. // İkincil açıklamalar dipnota yazılır. // Sporedna pojašnjenja idu u fusnotu.', 'nota al pie'),
      s('Una cita textual de más de cuarenta palabras se separa del texto.', 'A direct quotation of more than forty words is set apart from the text. // Ein wörtliches Zitat von mehr als vierzig Wörtern wird vom Text abgesetzt. // Kırk kelimeden uzun bir doğrudan alıntı metinden ayrılır. // Doslovni citat duži od četrdeset riječi odvaja se od teksta.', 'cita textual'),
      s('Si copias una frase, tienes que entrecomillarla.', 'If you copy a sentence, you have to put it in quotation marks. // Wenn du einen Satz kopierst, musst du ihn in Anführungszeichen setzen. // Bir cümleyi kopyalarsan tırnak içine almalısın. // Ako prepišeš rečenicu, moraš je staviti pod navodnike.', 'entrecomillarla'),
      s('Lo expulsaron del máster por plagiar parte del trabajo final.', 'He was expelled from the master’s programme for plagiarising part of the final project. // Er wurde aus dem Master ausgeschlossen, weil er einen Teil der Abschlussarbeit plagiiert hatte. // Bitirme çalışmasının bir kısmını intihal ettiği için yüksek lisanstan atıldı. // Izbačen je s mastera jer je plagirao dio završnog rada.', 'plagiar'),
      s('La autoría del poema sigue siendo un misterio.', 'The authorship of the poem remains a mystery. // Die Urheberschaft des Gedichts bleibt ein Rätsel. // Şiirin yazarlığı hâlâ bir sır. // Autorstvo pjesme i dalje je misterija.', 'autoría'),
      s('Para la beca hay que acreditar un nivel C1 de inglés.', 'For the grant you have to prove a C1 level of English. // Für das Stipendium muss man Englisch auf C1-Niveau nachweisen. // Burs için C1 düzeyinde İngilizceyi belgelemek gerekiyor. // Za stipendiju treba dokazati nivo C1 engleskog.', 'acreditar', { reg: 'formal' }),
      s('Remitimos al lector interesado al capítulo tercero.', 'We refer the interested reader to chapter three. // Den interessierten Leser verweisen wir auf das dritte Kapitel. // İlgilenen okuru üçüncü bölüme yönlendiriyoruz. // Zainteresovanog čitaoca upućujemo na treće poglavlje.', 'Remitimos', { reg: 'formal' }),
      s('Toda afirmación importante debe ser verificable.', 'Every important claim must be verifiable. // Jede wichtige Aussage muss überprüfbar sein. // Her önemli iddia doğrulanabilir olmalı. // Svaka važna tvrdnja mora biti provjerljiva.', 'verificable'),
      s('Presentar ideas ajenas como propias es una falta grave.', 'Presenting someone else’s ideas as your own is a serious offence. // Fremde Ideen als eigene auszugeben ist ein schweres Vergehen. // Başkasının fikirlerini kendininmiş gibi sunmak ciddi bir kusurdur. // Predstavljati tuđe ideje kao svoje je ozbiljan prekršaj.', 'ajenas'),
    ],
    x: [
      M('definition_matching', [['entrecomillar', 'poner un texto entre comillas'], ['autoría', 'condición de autor de una obra'], ['remitir', 'enviar al lector a otra parte del texto'], ['ajeno', 'que pertenece a otra persona']], { i: MT }),
      C('vocabulary_in_context', 'Las fuentes que cites deben ser ___: el lector tiene que poder comprobarlas.', ['verificables', 'ajenas', 'someras'], 0),
      K('word_categorization', [['in the body of the text // im Fließtext // metnin içinde // u tekstu', ['la cita textual', 'la paráfrasis']], ['at the bottom or the end // unten oder am Ende // altta ya da sonda // dolje ili na kraju', ['la nota al pie', 'la bibliografía']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t3 d6 a9',
  },
  2: {
    i: 'Introducing sources: según + noun (según la autora), de acuerdo con / conforme a, para X (from X’s point of view), en palabras de X, como señala / apunta / advierte X, tal como plantea X. Quotation marks in Spanish: « » first, then “ ” inside, then ‘ ’. The full stop goes after the closing quotation mark: «… resultado». // Quellen einführen. // Kaynak tanıtmak. // Uvođenje izvora.',
    r: 'fuente cita-textual comillas',
    v: [
      v('en palabras de', 'expression', 'in the words of // mit den Worten von // … sözleriyle // riječima', { id: 'en-palabras-de' }),
      v('de acuerdo con', 'expression', 'according to|in accordance with // laut|gemäß // … göre|… uyarınca // prema|u skladu s', { id: 'de-acuerdo-con' }),
    ],
    s: [
      s('En palabras de la propia autora, «escribir es pensar dos veces».', 'In the author’s own words, “writing is thinking twice”. // Mit den Worten der Autorin selbst: „Schreiben ist zweimal denken.“ // Yazarın kendi sözleriyle, «yazmak iki kez düşünmektir». // Riječima same autorice, «pisati znači dvaput misliti».', 'En palabras de'),
      s('De acuerdo con los últimos datos, el consumo de papel ha bajado.', 'According to the latest data, paper consumption has fallen. // Laut den neuesten Daten ist der Papierverbrauch gesunken. // Son verilere göre kâğıt tüketimi azaldı. // Prema najnovijim podacima, potrošnja papira je opala.', 'De acuerdo con'),
      s('Para algunos historiadores, el cambio empezó mucho antes.', 'For some historians, the change began much earlier. // Für manche Historiker begann der Wandel viel früher. // Bazı tarihçilere göre değişim çok daha önce başladı. // Za neke historičare, promjena je počela mnogo ranije.', 'Para algunos historiadores'),
      s('Como apunta el informe, faltan datos de las zonas rurales.', 'As the report points out, data from rural areas are missing. // Wie der Bericht anmerkt, fehlen Daten aus ländlichen Gebieten. // Raporun belirttiği gibi kırsal bölgelerden veri eksik. // Kao što izvještaj napominje, nedostaju podaci iz ruralnih područja.', 'Como apunta'),
    ],
    g: gn('es-g-citation-paraphrase', 'Introduce sources with según (+ noun only: según el autor, not *según dice el autor que), de acuerdo con, para, en palabras de, como señala/apunta/advierte. Direct quotation: «…» + reference (Herrera, 2021: 12). Indirect: reporting verb + que + adapted tenses (La autora afirmó que el fenómeno era reciente). Present for positions that are still valid (Bello sostiene), past for specific events or studies (En 2021, el equipo comprobó). // Quellen einführen, zitieren, wiedergeben. // Kaynak tanıtma, alıntı, aktarma. // Uvođenje izvora, citiranje, prenošenje.',
      [['Según Herrera (2021: 12), «la pantalla no es el problema».', 'According to Herrera (2021: 12), “the screen is not the problem”. // Laut Herrera (2021: 12) „ist der Bildschirm nicht das Problem“. // Herrera’ya (2021: 12) göre «sorun ekran değil». // Prema Herrera (2021: 12), «ekran nije problem».']]),
    x: [
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Según la autora, el problema es antiguo.', 'Según dice la autora que el problema es antiguo.', 'Según que la autora, el problema es antiguo.'], 0),
      C('correct_sentence_selection', 'Where does the full stop go? // Wo steht der Punkt? // Nokta nereye gelir? // Gdje ide tačka?', ['Dijo: «Nadie lo sabía».', 'Dijo: «Nadie lo sabía.»', 'Dijo. «Nadie lo sabía»'], 0),
      Z('multiple_blanks', '___ palabras del director, «el museo debe abrirse al barrio». ___ con el plan, las obras empezarán en otoño.', ['En :: En,Con,Según', 'De acuerdo :: De acuerdo,Según,Para'], 'In the director’s words, “the museum must open up to the neighbourhood”. According to the plan, the works will begin in autumn. // Mit den Worten des Direktors: „Das Museum muss sich dem Viertel öffnen.“ Laut Plan beginnen die Arbeiten im Herbst. // Müdürün sözleriyle, «müze mahalleye açılmalı». Plana göre çalışmalar sonbaharda başlayacak. // Riječima direktora, «muzej se mora otvoriti prema kvartu». Prema planu, radovi počinju na jesen.'),
    ],
    xa: 'o0 t1 l2',
  },
  3: {
    i: 'Reporting verbs show the source’s attitude: afirmar, sostener, defender (firm); sugerir, apuntar, plantear (tentative); matizar, puntualizar (qualify); advertir (warn); reconocer, admitir (concede); cuestionar, rebatir, refutar (disagree); aducir (to put forward as a reason), postular (to postulate), esgrimir (to wield an argument). // Präzise Redeverben. // Kesin aktarma fiilleri. // Precizni glagoli navođenja.',
    r: 'sostener refutar advertir puntualizar reconocer senalar matizar sugerir',
    v: [
      vb('cuestionar', 'cuestiono,cuestiona', 'to question|to challenge // infrage stellen // sorgulamak // dovesti u pitanje'),
      vb('aducir', 'aduzco,aduce', 'to put forward (as a reason)|to cite // anführen|geltend machen // gerekçe olarak öne sürmek // navesti (kao razlog)', { reg: 'formal', f: { preterite: 'adujo' } }),
      vb('postular', 'postulo,postula', 'to postulate // postulieren // öne sürmek|varsaymak // postulirati', { reg: 'formal' }),
      vb('esgrimir', 'esgrimo,esgrime', 'to use|to wield (an argument) // anführen (Argument) // (argüman) öne sürmek // potezati (argument)', { reg: 'formal' }),
    ],
    s: [
      s('Varios expertos cuestionan la fiabilidad de la encuesta.', 'Several experts question the reliability of the survey. // Mehrere Fachleute stellen die Zuverlässigkeit der Umfrage infrage. // Birkaç uzman anketin güvenilirliğini sorguluyor. // Nekoliko stručnjaka dovodi u pitanje pouzdanost ankete.', 'cuestionan'),
      s('La empresa adujo problemas técnicos para justificar el retraso.', 'The company cited technical problems to justify the delay. // Das Unternehmen führte technische Probleme an, um die Verzögerung zu rechtfertigen. // Şirket gecikmeyi haklı çıkarmak için teknik sorunları öne sürdü. // Kompanija je navela tehničke probleme da opravda kašnjenje.', 'adujo', { reg: 'formal' }),
      s('El autor postula que el lenguaje surgió del gesto.', 'The author postulates that language arose from gesture. // Der Autor postuliert, dass die Sprache aus der Geste entstand. // Yazar dilin jestten doğduğunu öne sürüyor. // Autor postulira da je jezik nastao iz gesta.', 'postula', { reg: 'formal' }),
      s('Los críticos esgrimen dos argumentos contra la reforma.', 'Critics put forward two arguments against the reform. // Die Kritiker führen zwei Argumente gegen die Reform an. // Eleştirmenler reforma karşı iki argüman öne sürüyor. // Kritičari potežu dva argumenta protiv reforme.', 'esgrimen', { reg: 'formal' }),
    ],
    g: gn('es-g-reporting-verbs', 'Choose the reporting verb that matches the source’s stance: sostener / defender / afirmar (firm), sugerir / apuntar (tentative), matizar / puntualizar (qualify), advertir (warn), reconocer / admitir (concede), cuestionar / rebatir / refutar (disagree), aducir / esgrimir (give reasons or arguments), postular (propose a theory). Refutar means proving something false; if the author only disagrees, use cuestionar or rebatir. // Redeverb nach Haltung wählen. // Tutuma göre aktarma fiili seçin. // Birajte glagol prema stavu.',
      [['La autora reconoce que su muestra es pequeña, pero sostiene que los resultados son útiles.', 'The author acknowledges that her sample is small but maintains that the results are useful. // Die Autorin räumt ein, dass ihre Stichprobe klein ist, hält die Ergebnisse aber für nützlich. // Yazar örnekleminin küçük olduğunu kabul ediyor ama sonuçların yararlı olduğunu savunuyor. // Autorica priznaje da joj je uzorak mali, ali tvrdi da su rezultati korisni.']]),
    x: [
      K('word_categorization', [['firm // fest // kesin // čvrsto', ['sostener', 'afirmar', 'defender']], ['tentative // vorsichtig // temkinli // oprezno', ['sugerir', 'apuntar']], ['disagree // widersprechen // karşı çıkmak // neslaganje', ['cuestionar', 'rebatir', 'refutar']]], { i: 'Sort the reporting verbs. // Ordne die Verben. // Fiilleri sınıflandırın. // Razvrstajte glagole.' }),
      C('vocabulary_in_context', 'El investigador ___ que sus datos son provisionales y que habrá que repetir el estudio.', ['reconoce', 'refuta', 'esgrime'], 0),
      I('sentence_transformation', 'Report with “advertir”: El experto (ficticio): «Si no se reduce el consumo, faltará agua.» → El experto advirtió que … // Wiedergeben. // Aktarın. // Prenesite.', 'El experto advirtió que, si no se reducía el consumo, faltaría agua.|El experto advirtió que si no se reducía el consumo faltaría agua.|El experto advirtió que, si no se reduce el consumo, faltará agua.'),
    ],
    xa: 'o0 t1',
  },
  4: {
    i: 'Read two (fictional) experts who answer the same question: do we read worse on screens? Notice how each refers to the study from chapter 3 and to other sources, and how they disagree politely. // Zwei Fachleute, eine Frage. // İki uzman, bir soru. // Dvoje stručnjaka, jedno pitanje.',
    r: 'cuestionar sostener matizar reconocer cautela concluyente en-palabras-de de-acuerdo-con',
    v: [
      n('pantalla', 'f', 'pantallas', 'screen // der Bildschirm // ekran // ekran', { id: 'pantalla-soporte', n: 'Here in the sense of “reading medium”. // Hier als Lesemedium. // Burada okuma aracı anlamında. // Ovdje kao medij za čitanje.' }),
      aj('contundente', 'contundente', 'forceful|compelling // schlagkräftig|eindeutig // kesin|güçlü // snažan|ubjedljiv', { id: 'contundente-c1' }),
    ],
    s: [
      s('Leer en pantalla no es necesariamente peor; depende del texto.', 'Reading on screen is not necessarily worse; it depends on the text. // Am Bildschirm lesen ist nicht unbedingt schlechter; es kommt auf den Text an. // Ekranda okumak her zaman daha kötü değil; metne bağlı. // Čitanje na ekranu nije nužno lošije; zavisi od teksta.', 'pantalla'),
    ],
    rd: rd('Two experts, one question // Zwei Fachleute, eine Frage // İki uzman, bir soru // Dvoje stručnjaka, jedno pitanje', 'article',
      '¿LEEMOS PEOR EN PANTALLA?\nDos especialistas ficticios responden en el suplemento de educación de un diario ficticio.\n\nSÍ, CUANDO EL TEXTO ES EXIGENTE\nNuria Pallarés, profesora de Psicología (personaje ficticio)\n\nLa investigación de Herrera y Campos (Universidad de Montealto, estudio ficticio) apunta en una dirección que coincide con otros trabajos: en textos largos y complejos, quienes leen en papel parecen entender un poco mejor lo que no está explícito. Los propios autores advierten que la diferencia es moderada y que su muestra procede de una sola universidad, y tienen razón en ser prudentes. Sin embargo, sostengo que el patrón merece atención. En palabras de una colega, «la pantalla nos invita a recorrer, no a detenernos». Si la escuela quiere formar lectores profundos, no debería renunciar al papel.\n\nDEPENDE DE CÓMO SE LEA\nÓscar Benítez, investigador en tecnología educativa (personaje ficticio)\n\nComparto la preocupación de mi colega, pero cuestiono su conclusión. El estudio de Herrera y Campos no compara el papel con la pantalla en general, sino con una forma concreta de leer en pantalla: textos largos, sin herramientas para subrayar ni tomar notas. De acuerdo con otros trabajos, cuando los lectores aprenden estrategias específicas, las diferencias se reducen. A mi juicio, la pregunta no es si leemos peor en pantalla, sino si hemos aprendido a leer en ella. Reconozco, eso sí, que los datos no son aún concluyentes, y por eso me parece precipitado recomendar un soporte u otro de forma categórica.',
      null,
      [
        q('main_idea', '¿En qué discrepan los dos especialistas?', ['Pallarés cree que el papel ayuda en textos exigentes; Benítez cree que depende de las estrategias de lectura.', 'Los dos creen que hay que prohibir las pantallas.', 'Benítez niega que exista el estudio.'], 0),
        q('specific_information', '¿Qué limitación del estudio menciona Pallarés?', ['Que la muestra procede de una sola universidad y la diferencia es moderada.', 'Que los textos eran demasiado cortos.', 'Que no hubo preguntas de comprensión.'], 0),
        q('mc_comprehension', '¿Qué verbo usa Benítez para mostrar su desacuerdo?', ['cuestiono', 'sostengo', 'advierten'], 0),
        q('true_false', 'Benítez afirma que los datos son concluyentes.', TF, 1),
        q('contextual_vocabulary', '«Precipitado» significa aquí …', ['demasiado rápido, sin pensar lo suficiente', 'muy lento', 'muy bien fundamentado'], 0),
      ], [['recorrer', 'to skim|go over // überfliegen|durchgehen // gözden geçirmek // preletjeti|proći'], ['discrepar', 'to disagree // anderer Meinung sein // aynı fikirde olmamak // ne slagati se'], ['precipitado', 'hasty // voreilig // aceleci // ishitren']]),
    x: [
      M('match_headings', [['Pallarés', 'El patrón merece atención'], ['Benítez', 'La cuestión es aprender a leer en pantalla'], ['Herrera y Campos', 'Una diferencia moderada en una sola universidad']], { i: 'Match each name with the idea. // Ordne zu. // Eşleştirin. // Povežite.' }),
      W('summarization', 'Write a neutral synthesis (70–90 words) of both positions. Use at least three different reporting verbs and do not give your own opinion. // Schreibe eine neutrale Synthese. // Tarafsız bir sentez yazın. // Napišite neutralnu sintezu.', 70, 90, 'Dos especialistas analizan si leemos peor en pantalla. Nuria Pallarés sostiene que, en textos largos y exigentes, la lectura en papel favorece la comprensión inferencial, y se apoya en un estudio que, como reconocen sus autores, muestra una diferencia moderada. Óscar Benítez comparte la preocupación, pero cuestiona la conclusión: argumenta que el resultado depende de cómo se lee y de las estrategias del lector. Ambos admiten que los datos todavía no son concluyentes.', ['both positions // beide Positionen // iki görüş // oba stava', 'three reporting verbs // drei Redeverben // üç aktarma fiili // tri glagola navođenja', 'no personal opinion // keine eigene Meinung // kişisel görüş yok // bez ličnog mišljenja'], { rubric: ['task', 'coherence', 'vocabulary'] }),
    ],
    xa: 'o0',
  },
  5: {
    i: 'Listen to an interview with a (fictional) university librarian about plagiarism. Words: la integridad académica, apropiarse de (to appropriate), la coincidencia (match, overlap), restar mérito (to detract). // Eine Bibliothekarin über Plagiat. // Kütüphaneci intihal üzerine. // Bibliotekarka o plagijatu.',
    r: 'plagio plagiar cita-textual ajeno atribuir citar parafrasear a-sabiendas-de',
    v: [
      v('integridad académica', 'noun', 'academic integrity // die wissenschaftliche Redlichkeit // akademik dürüstlük // akademski integritet', { id: 'integridad-academica', g: 'f', pl: '-' }),
      vb('apropiarse de', 'me apropio de,se apropia de', 'to appropriate|to take (as one’s own) // sich aneignen // sahiplenmek|kendine mal etmek // prisvojiti', { id: 'apropiarse-de' }),
      v('restar mérito', 'expression', 'to detract (from someone’s merit) // schmälern // değerini azaltmak // umanjiti zaslugu', { id: 'restar-merito' }),
    ],
    s: [
      s('La universidad ha aprobado un código de integridad académica.', 'The university has approved a code of academic integrity. // Die Universität hat einen Kodex für wissenschaftliche Redlichkeit verabschiedet. // Üniversite bir akademik dürüstlük kodu kabul etti. // Univerzitet je usvojio kodeks akademskog integriteta.', 'integridad académica'),
      s('No puedes apropiarte de las ideas de tus compañeros.', 'You can’t take your classmates’ ideas as your own. // Du kannst dir die Ideen deiner Kommilitonen nicht aneignen. // Arkadaşlarının fikirlerini kendine mal edemezsin. // Ne možeš prisvojiti ideje svojih kolega.', 'apropiarte'),
      s('Reconocer la ayuda recibida no te resta mérito.', 'Acknowledging the help you received doesn’t detract from your merit. // Erhaltene Hilfe anzuerkennen schmälert deine Leistung nicht. // Aldığın yardımı kabul etmek değerini azaltmaz. // Priznati dobivenu pomoć ne umanjuje tvoju zaslugu.', 'resta mérito'),
    ],
    x: [
      C('extended_listening', 'Según Rosa, ¿por qué plagian muchos estudiantes?', ['Sin darse cuenta: creen que cambiar dos palabras es parafrasear.', 'Porque los profesores no leen los trabajos.', 'Porque no hay bibliotecas.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué es parafrasear, según ella?', ['Reformular con palabras y estructura propias y citar la fuente.', 'Cambiar algunas palabras por sinónimos.', 'Copiar entre comillas.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué limitación tienen los programas de detección?', ['No detectan fácilmente una idea copiada sin atribuir.', 'No funcionan con textos en español.', 'Son demasiado caros.'], 0, { a: A5 }),
      C('extended_listening', '¿Para qué citamos, según la conclusión?', ['Para reconocer el trabajo de otros y que el lector pueda comprobar.', 'Para que el texto sea más largo.', 'Para evitar escribir.'], 0, { a: A5 }),
      C('listen_select', 'What is her first piece of advice? // Was ist ihr erster Rat? // İlk tavsiyesi nedir? // Koji je njen prvi savjet?', ['Take notes in your own words. // Notizen mit eigenen Worten machen. // Kendi sözlerinle not al. // Bilješke vlastitim riječima.', 'Use detection software. // Erkennungssoftware nutzen. // Tespit programı kullan. // Koristiti softver.', 'Avoid quoting. // Nicht zitieren. // Alıntı yapma. // Ne citirati.'], 0, { a: A5 }),
    ],
    xa: 'l0 d1',
  },
  6: {
    i: 'Paraphrasing strategies: change the structure (active ↔ passive, verb ↔ noun), use synonyms with the same register, change the order of ideas, condense, and always cite. Words: reformular, la paráfrasis, literal / literalmente, el calco (word-for-word copy, calque). Revise: parafrasear, sintetizar. // Strategien zum Paraphrasieren. // Yeniden ifade stratejileri. // Strategije parafraziranja.',
    r: 'parafrasear sintetizar',
    v: [
      vb('reformular', 'reformulo,reformula', 'to reformulate|to rephrase // umformulieren // yeniden ifade etmek // preformulisati'),
      n('paráfrasis', 'f', 'las paráfrasis', 'paraphrase // die Paraphrase // yeniden ifade|açımlama // parafraza', { id: 'parafrasis' }),
      aj('literal', 'literal', 'literal|word-for-word // wörtlich // harfi harfine // doslovan'),
      n('calco', 'm', 'calcos', 'calque|close copy // die Lehnübersetzung|Nachbildung // öykünme çeviri|kopya // kalk|doslovna kopija'),
    ],
    s: [
      s('Intenta reformular la pregunta con otras palabras.', 'Try to rephrase the question in other words. // Versuch, die Frage mit anderen Worten umzuformulieren. // Soruyu başka sözcüklerle yeniden ifade etmeye çalış. // Pokušaj preformulisati pitanje drugim riječima.', 'reformular'),
      s('Una buena paráfrasis conserva el sentido, pero no las palabras.', 'A good paraphrase keeps the meaning but not the words. // Eine gute Paraphrase bewahrt den Sinn, aber nicht die Wörter. // İyi bir yeniden ifade anlamı korur ama sözcükleri değil. // Dobra parafraza čuva smisao, ali ne i riječi.', 'paráfrasis'),
      s('Una traducción literal no siempre es la más fiel.', 'A literal translation is not always the most faithful. // Eine wörtliche Übersetzung ist nicht immer die treueste. // Harfi harfine çeviri her zaman en sadık çeviri değildir. // Doslovan prevod nije uvijek najvjerniji.', 'literal'),
      s('Tu resumen es casi un calco del original.', 'Your summary is almost a copy of the original. // Deine Zusammenfassung ist fast eine Kopie des Originals. // Özetin neredeyse orijinalin kopyası. // Tvoj sažetak je gotovo kopija originala.', 'calco'),
    ],
    x: [
      C('mc_comprehension', 'Original: «El aumento del precio de la vivienda ha obligado a muchos jóvenes a retrasar su emancipación.» Which is the best paraphrase? // Welche ist die beste Paraphrase? // En iyi yeniden ifade hangisi? // Koja je najbolja parafraza?', ['Muchos jóvenes se independizan más tarde porque la vivienda se ha encarecido.', 'El incremento del precio de la vivienda ha forzado a muchos jóvenes a retrasar su emancipación.', 'Los jóvenes no quieren vivir solos.'], 0),
      I('sentence_transformation', 'Paraphrase using a noun: “Cuando cerraron la fábrica, el pueblo perdió población.” → Tras el … // Mit Nomen paraphrasieren. // Adla yeniden ifade edin. // Parafrazirajte imenicom.', 'Tras el cierre de la fábrica, el pueblo perdió población.|Tras el cierre de la fábrica, el pueblo perdió habitantes.'),
      K('word_categorization', [['acceptable paraphrase // akzeptable Paraphrase // kabul edilir // prihvatljivo', ['cambiar la estructura y citar', 'condensar la idea y citar']], ['plagiarism // Plagiat // intihal // plagijat', ['cambiar dos sinónimos sin citar', 'copiar sin comillas']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t1 d2',
  },
  7: {
    i: 'Dialogue: in office hours, a student asks a (fictional) lecturer how to quote and paraphrase in her term paper. // Sprechstunde. // Ofis saati. // Konsultacije.',
    r: 'cita-textual parafrasis entrecomillar referencia nota-al-pie tutoria reformular calco',
    v: [
      v('horario de tutorías', 'noun', 'office hours // die Sprechstunde // görüşme saatleri // termin konsultacija', { id: 'horario-de-tutorias', g: 'm', pl: '-' }),
    ],
    s: [
      s('El horario de tutorías está en la puerta del despacho.', 'The office hours are on the office door. // Die Sprechstundenzeiten hängen an der Bürotür. // Görüşme saatleri ofis kapısında yazıyor. // Termini konsultacija su na vratima kabineta.', 'horario de tutorías'),
    ],
    d: dl('Quotation or paraphrase? // Zitat oder Paraphrase? // Alıntı mı yeniden ifade mi? // Citat ili parafraza?', 'Marta visits Professor Ibáñez during office hours. (Fictional characters.) // Marta besucht Professor Ibáñez in der Sprechstunde. (Fiktiv.) // Marta görüşme saatinde Profesör Ibáñez’i ziyaret ediyor. (Kurgusal.) // Marta posjećuje profesora Ibáñeza na konsultacijama. (Izmišljeno.)', [
      ['Marta', 'Buenos días. Venía a preguntarle por las citas del trabajo. No sé cuándo poner comillas y cuándo no.', 'Good morning. I came to ask you about the quotations in my paper. I don’t know when to use quotation marks and when not. // Guten Morgen. Ich wollte Sie zu den Zitaten in der Hausarbeit fragen. Ich weiß nicht, wann ich Anführungszeichen setzen soll. // Günaydın. Ödevdeki alıntıları sormaya geldim. Ne zaman tırnak koyacağımı bilmiyorum. // Dobro jutro. Došla sam pitati za citate u radu. Ne znam kad stavljati navodnike, a kad ne.'],
      ['Prof. Ibáñez', 'Es sencillo: si copias las palabras exactas, aunque sean cuatro, van entre comillas y con la referencia. Si explicas la idea con tus palabras, sin comillas, pero también con la referencia.', 'It’s simple: if you copy the exact words, even just four, they go in quotation marks with the reference. If you explain the idea in your own words, no quotation marks, but also with the reference. // Ganz einfach: Wenn du die genauen Wörter übernimmst, auch nur vier, kommen sie in Anführungszeichen mit Quellenangabe. Wenn du die Idee mit eigenen Worten erklärst, ohne Anführungszeichen, aber auch mit Quelle. // Basit: tam sözcükleri kopyalarsan, dört tane bile olsa, tırnak içinde ve kaynakla yazılır. Fikri kendi sözlerinle açıklarsan tırnaksız ama yine kaynakla. // Jednostavno je: ako prepišeš tačne riječi, makar četiri, idu pod navodnike i s referencom. Ako objasniš ideju svojim riječima, bez navodnika, ali također s referencom.'],
      ['Marta', '¿Y si cambio algunas palabras? Por ejemplo, aquí he puesto «incremento» en lugar de «aumento».', 'And if I change some words? For example, here I put “incremento” instead of “aumento”. // Und wenn ich einige Wörter ändere? Hier habe ich zum Beispiel „incremento“ statt „aumento“ geschrieben. // Bazı sözcükleri değiştirirsem? Mesela burada “aumento” yerine “incremento” yazdım. // A ako promijenim neke riječi? Na primjer, ovdje sam stavila „incremento“ umjesto „aumento“.'],
      ['Prof. Ibáñez', 'Déjame ver… No, esto es casi un calco. La estructura es idéntica. O lo citas literalmente o lo reformulas de verdad.', 'Let me see… No, this is almost a copy. The structure is identical. Either you quote it word for word or you really rephrase it. // Lass mal sehen … Nein, das ist fast eine Kopie. Die Struktur ist identisch. Entweder zitierst du wörtlich oder du formulierst wirklich um. // Bir bakayım… Hayır, bu neredeyse kopya. Yapı aynı. Ya harfi harfine alıntılarsın ya da gerçekten yeniden ifade edersin. // Da vidim… Ne, ovo je gotovo kopija. Struktura je identična. Ili citiraj doslovno ili stvarno preformuliši.'],
      ['Marta', 'Entendido. ¿Y las notas al pie? ¿Las uso para las referencias?', 'Understood. And footnotes? Do I use them for references? // Verstanden. Und die Fußnoten? Benutze ich sie für die Quellen? // Anlaşıldı. Dipnotlar? Kaynaklar için mi kullanayım? // Razumijem. A fusnote? Koristim li ih za reference?'],
      ['Prof. Ibáñez', 'En esta asignatura usamos el sistema autor-año entre paréntesis. Las notas al pie, solo para aclaraciones que interrumpirían el texto.', 'In this course we use the author-year system in brackets. Footnotes only for clarifications that would interrupt the text. // In diesem Fach verwenden wir das Autor-Jahr-System in Klammern. Fußnoten nur für Erläuterungen, die den Text unterbrechen würden. // Bu derste parantez içinde yazar-yıl sistemini kullanıyoruz. Dipnotları yalnızca metni bölecek açıklamalar için. // U ovom predmetu koristimo sistem autor-godina u zagradama. Fusnote samo za pojašnjenja koja bi prekinula tekst.'],
      ['Marta', 'Perfecto. Muchas gracias, me ha aclarado mucho.', 'Perfect. Thank you very much, that has made things much clearer. // Perfekt. Vielen Dank, das hat mir sehr geholfen. // Harika. Çok teşekkürler, kafamı epey netleştirdiniz. // Savršeno. Hvala vam puno, mnogo ste mi razjasnili.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Cuándo hay que usar comillas, según el profesor?', ['Siempre que se copian palabras exactas, aunque sean pocas.', 'Solo con citas de más de una página.', 'Nunca en trabajos de clase.'], 0),
      C('dialogue_comprehension', '¿Qué problema tiene el párrafo de Marta?', ['Es casi un calco: solo ha cambiado una palabra.', 'Le faltan notas al pie.', 'Es demasiado corto.'], 0),
      C('dialogue_comprehension', '¿Para qué se usan las notas al pie en la asignatura?', ['Para aclaraciones que interrumpirían el texto.', 'Para todas las referencias.', 'Para los resúmenes.'], 0),
      C('appropriate_response', 'Marta opens the conversation politely. Which sentence uses the imperfect of politeness? // Welcher Satz verwendet das höfliche Imperfekt? // Hangisi kibarlık hikâye geçmişini kullanıyor? // Koja rečenica koristi imperfekt učtivosti?', ['Venía a preguntarle por las citas.', 'Vengo a que me diga las citas.', 'Vine a preguntarle ayer.'], 0),
    ],
    xa: 'd0 r0',
  },
  8: {
    i: 'Academic culture in Spain and Latin America: the TFG (trabajo de fin de grado) and the TFM in Spain, the tesis or tesina de licenciatura in many Latin American countries, the defence before a tribunal, and the grades sobresaliente and matrícula de honor. Words: la tesina, la defensa, la licenciatura, sobresaliente, cum laude. // Wissenschaftskultur. // Akademik kültür. // Akademska kultura.',
    r: 'trabajo-de-fin-de-grado tribunal grado master doctorado calificacion',
    v: [
      n('tesina', 'f', 'tesinas', 'dissertation (shorter than a doctoral thesis) // die Abschlussarbeit (kürzer als Dissertation) // bitirme tezi (kısa tez) // završni rad (kraći od doktorske teze)'),
      n('defensa', 'f', 'defensas', 'defence (of a thesis) // die Verteidigung // tez savunması // odbrana (rada)', { id: 'defensa-tesis' }),
      n('licenciatura', 'f', 'licenciaturas', 'degree (in many Latin American countries; former degree in Spain) // der Studienabschluss (Lizenziat) // lisans derecesi // diploma (licencijat)'),
      n('sobresaliente', 'm', 'sobresalientes', 'outstanding (grade, 9–10 in Spain) // die Bestnote (sehr gut) // pekiyi notu // odličan (ocjena)'),
      v('cum laude', 'expression', 'cum laude (highest distinction for a doctorate) // cum laude // cum laude (en yüksek derece) // cum laude', { id: 'cum-laude', reg: 'formal' }),
    ],
    s: [
      s('En México muchas licenciaturas terminan con una tesis o una tesina.', 'In Mexico many degree programmes end with a thesis or a shorter dissertation. // In Mexiko enden viele Studiengänge mit einer Abschlussarbeit. // Meksika’da birçok lisans programı bir tez ya da kısa tezle bitiyor. // U Meksiku mnoge studije završavaju tezom ili završnim radom.', 'tesina'),
      s('La defensa del trabajo dura unos veinte minutos.', 'The defence of the project lasts about twenty minutes. // Die Verteidigung der Arbeit dauert etwa zwanzig Minuten. // Çalışmanın savunması yaklaşık yirmi dakika sürer. // Odbrana rada traje dvadesetak minuta.', 'defensa'),
      s('Mi madre estudió la licenciatura de Historia en Bogotá.', 'My mother did a degree in History in Bogotá. // Meine Mutter hat in Bogotá Geschichte studiert. // Annem Bogotá’da tarih lisansı okudu. // Moja majka je završila studij historije u Bogoti.', 'licenciatura'),
      s('Sacó un sobresaliente en el trabajo de fin de grado.', 'She got an outstanding grade for her final-year project. // Sie bekam für die Bachelorarbeit die Bestnote. // Bitirme projesinden pekiyi aldı. // Dobila je odličnu ocjenu za završni rad.', 'sobresaliente'),
      s('Defendió su tesis doctoral y obtuvo la mención cum laude.', 'She defended her doctoral thesis and was awarded cum laude. // Sie verteidigte ihre Dissertation und erhielt die Auszeichnung cum laude. // Doktora tezini savundu ve cum laude derecesi aldı. // Odbranila je doktorsku tezu i dobila pohvalu cum laude.', 'cum laude', { reg: 'formal' }),
    ],
    c: 'In Spain, after the Bologna reform, undergraduate degrees are called grados and end with a TFG (trabajo de fin de grado); master’s degrees end with a TFM. The grading scale goes from 0 to 10: aprobado (5), notable (7), sobresaliente (9) and matrícula de honor (a distinction for very few students). In many Latin American countries the first degree is still called licenciatura, and names and requirements vary by country and university: some ask for a tesis or tesina, others offer alternatives such as an exam or a professional project. Doctoral theses in Spain can receive the mention cum laude. When you study abroad, ask about the local rules for citation and plagiarism: they are taken very seriously everywhere. // In Spanien: grado mit TFG, Master mit TFM, Noten 0–10 (aprobado, notable, sobresaliente, matrícula de honor). In Lateinamerika oft licenciatura mit unterschiedlichen Anforderungen. // İspanya’da: TFG’li lisans (grado), TFM’li yüksek lisans, 0–10 not sistemi. Latin Amerika’da çoğu zaman farklı koşullarla licenciatura. // U Španiji: grado s TFG-om, master s TFM-om, ocjene 0–10. U Latinskoj Americi često licenciatura s različitim zahtjevima.',
    x: [
      O('sentence_ordering', 'Order the Spanish grades from lowest to highest. // Ordne die Noten aufsteigend. // Notları düşükten yükseğe sıralayın. // Poredajte ocjene od najniže do najviše.', 'suspenso || aprobado || notable || sobresaliente || matrícula de honor'),
      C('mc_comprehension', '¿Qué afirmación es correcta según la nota cultural?', ['En América Latina los requisitos para terminar la licenciatura varían según el país y la universidad.', 'En todos los países se exige exactamente el mismo trabajo final.', 'En España no existe el trabajo de fin de grado.'], 0),
    ],
    xa: 'o0 t3',
  },
  9: {
    i: 'Writing: paraphrase a passage and integrate a short quotation. Keep the meaning, change structure and vocabulary, introduce the source and use one reporting verb. // Einen Abschnitt paraphrasieren. // Bir bölümü yeniden ifade edin. // Parafrazirajte odlomak.',
    r: 'reformular parafrasis cita-textual en-palabras-de de-acuerdo-con sostener cuestionar',
    s: [
      s('Como sostiene la autora, la lectura profunda requiere tiempo y silencio.', 'As the author maintains, deep reading requires time and silence. // Wie die Autorin betont, braucht tiefes Lesen Zeit und Ruhe. // Yazarın savunduğu gibi derin okuma zaman ve sessizlik ister. // Kao što autorica tvrdi, duboko čitanje zahtijeva vrijeme i tišinu.', 'Como sostiene'),
    ],
    x: [
      W('summarization', 'Paraphrase the passage (60–80 words) without copying its structure, and include one short direct quotation (max. 8 words) with quotation marks and reference (Pallarés, ficticia). Use one reporting verb. // Paraphrasiere den Abschnitt. // Bölümü yeniden ifade edin. // Parafrazirajte odlomak.', 60, 80, 'Pallarés sostiene que, ante textos largos y complejos, el papel podría favorecer una comprensión más profunda que la pantalla. Se basa en un estudio que muestra una diferencia moderada y que, según reconocen sus autores, tiene limitaciones. Aun así, considera que la escuela no debería abandonar el libro impreso, ya que, como afirma citando a una colega, la pantalla «nos invita a recorrer, no a detenernos» (Pallarés, ficticia).', ['meaning kept, structure changed // Sinn bewahrt, Struktur geändert // anlam korunmuş, yapı değişmiş // smisao sačuvan, struktura promijenjena', 'short quotation in « » with reference // kurzes Zitat mit Quelle // kaynaklı kısa alıntı // kratak citat s referencom', 'reporting verb // Redeverb // aktarma fiili // glagol navođenja'], { src: 'La investigación apunta en una dirección que coincide con otros trabajos: en textos largos y complejos, quienes leen en papel parecen entender un poco mejor lo que no está explícito. Los propios autores advierten que la diferencia es moderada. Sin embargo, sostengo que el patrón merece atención. En palabras de una colega, «la pantalla nos invita a recorrer, no a detenernos». Si la escuela quiere formar lectores profundos, no debería renunciar al papel.', rubric: ['task', 'vocabulary', 'grammar'] }),
      C('correct_sentence_selection', 'Which version is a correct indirect quotation? // Welche indirekte Wiedergabe ist korrekt? // Hangi dolaylı aktarım doğru? // Koje indirektno navođenje je tačno?', ['La autora afirmó que el problema era más antiguo de lo que se pensaba.', 'La autora afirmó que «el problema era más antiguo» de lo que pensaba yo.', 'La autora afirmó: el problema es más antiguo de lo que se piensa, según ella dijo que.'], 0),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: sources and references, introducing sources, reporting verbs, paraphrase and academic integrity. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('El artículo reformula una idea ajena sin citarla, lo cual es plagio.', 'The article rephrases someone else’s idea without citing it, which is plagiarism. // Der Artikel formuliert eine fremde Idee um, ohne sie zu zitieren, was ein Plagiat ist. // Makale başkasının fikrini kaynak göstermeden yeniden ifade ediyor; bu intihaldir. // Članak preformuliše tuđu ideju bez citiranja, što je plagijat.', 'reformula'),
    ],
    xm: 6, xmAll: true,
    x: [
      M('definition_matching', [['aducir', 'presentar algo como razón o prueba'], ['postular', 'proponer una teoría'], ['nota al pie', 'aclaración en la parte inferior de la página'], ['calco', 'copia casi exacta']], { i: MT }),
      C('vocabulary_in_context', 'Los autores ___ que su muestra es pequeña, pero defienden la utilidad del estudio.', ['reconocen', 'refutan', 'esgrimen'], 0),
      I('translate_sentence', 'Translate: “According to the report, the data are not verifiable.” // Übersetze. // Çevirin. // Prevedite.', 'Según el informe, los datos no son verificables.|De acuerdo con el informe, los datos no son verificables.'),
    ],
    xa: 'd0 o0 l0',
  },
};
