const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Debate universitario grabado para el curso (formato y participantes ficticios). Moción: «Las ciudades deberían limitar el número de pisos turísticos». — Moderadora: Buenas tardes. Tiene la palabra el equipo a favor. Lucas (a favor): Gracias. Nuestra postura es clara: no es que estemos contra el turismo, sino que defendemos el derecho de los vecinos a seguir viviendo en sus barrios. Cuando una parte creciente de las viviendas de un barrio se destina a alquiler vacacional, la oferta para residentes disminuye. Limitar no es prohibir; es ordenar. Moderadora: Turno de refutación para el equipo en contra. Irene (en contra): Gracias. Mi compañero ha dicho que limitar no es prohibir. Concedo que la intención puede ser buena; ahora bien, sus argumentos carecen de un dato esencial: ¿cuántas viviendas pasarían de verdad al alquiler residencial? Nadie puede afirmarlo a ciencia cierta. Además, el equipo a favor presenta el turismo como si fuera la única causa del problema de la vivienda, y no lo es. Hay otros factores, como la falta de vivienda pública o el precio del suelo. Por mucho que se limiten los pisos turísticos, si no se construye más vivienda asequible, el problema seguirá ahí. Moderadora: Réplica del equipo a favor. Lucas: Mi compañera dice que no es la única causa, y en eso le doy la razón. Pero no se trata de encontrar la única causa, sino de actuar sobre las que dependen del ayuntamiento. Que haya otros factores no significa que este no cuente. Y, en honor a la verdad, nuestra propuesta incluye también más vivienda pública. Lo que no aceptamos es que se tergiverse nuestra postura: nunca hemos dicho que el turismo sea el enemigo. Irene: Si me permite una última matización: bien es cierto que el ayuntamiento puede actuar, pero cualquier límite debería basarse en estudios de cada barrio, no aplicarse igual en toda la ciudad. Moderadora: Gracias a ambos equipos. Pasamos a las conclusiones.';

module.exports = {
  1: {
    i: 'Refutation vocabulary: desmontar un argumento (to dismantle), la objeción, tergiversar (to distort), contradecir, carecer de fundamento / infundado (unfounded), desvirtuar (to distort the essence), descontextualizar, salir al paso de (to counter, forestall). Revise: refutar, rebatir, objetar, la réplica, sacar de contexto, el hombre de paja, esgrimir. // Widerlegung. // Çürütme. // Pobijanje.',
    r: 'refutar rebatir objetar replica sacar-de-contexto hombre-de-paja esgrimir',
    v: [
      vb('desmontar', 'desmonto,desmonta', 'to dismantle (an argument) // (ein Argument) entkräften|zerlegen // (bir argümanı) çürütmek|söküp atmak // razbiti|demontirati (argument)', { id: 'desmontar' }),
      n('objeción', 'f', 'objeciones', 'objection // der Einwand // itiraz // prigovor', { id: 'objecion' }),
      vb('tergiversar', 'tergiverso,tergiversa', 'to distort|to twist (words) // verdrehen // çarpıtmak // izvrnuti', { id: 'tergiversar' }),
      vb('contradecir', 'contradigo,contradice', 'to contradict // widersprechen // çelişmek|karşı çıkmak // proturječiti', { id: 'contradecir' }),
      v('carecer de fundamento', 'expression', 'to be unfounded // jeder Grundlage entbehren // temelden yoksun olmak // biti neutemeljen', { id: 'carecer-de-fundamento' }),
      aj('infundado', 'infundada', 'unfounded // unbegründet // asılsız // neosnovan', { id: 'infundado' }),
      vb('desvirtuar', 'desvirtúo,desvirtúa', 'to distort|to undermine (the meaning) // verfälschen|entwerten // özünü bozmak // izobličiti|obezvrijediti', { id: 'desvirtuar' }),
      v('salir al paso', 'expression', 'to counter|to forestall // entgegentreten // önünü kesmek|karşılık vermek // predusresti|suprotstaviti se', { id: 'salir-al-paso' }),
    ],
    s: [
      s('Desmontó el argumento de su rival con dos datos sencillos.', 'She dismantled her rival’s argument with two simple facts. // Sie entkräftete das Argument ihres Gegners mit zwei einfachen Fakten. // Rakibinin argümanını iki basit veriyle çürüttü. // Razbila je argument protivnika s dva jednostavna podatka.', 'Desmontó el argumento'),
      s('¿Alguien tiene alguna objeción a la propuesta?', 'Does anyone have any objection to the proposal? // Hat jemand einen Einwand gegen den Vorschlag? // Öneriye itirazı olan var mı? // Ima li neko prigovor na prijedlog?', 'objeción'),
      s('El titular tergiversó las palabras de la ministra.', 'The headline twisted the minister’s words. // Die Schlagzeile verdrehte die Worte der Ministerin. // Manşet bakanın sözlerini çarpıttı. // Naslov je izvrnuo riječi ministrice.', 'tergiversó'),
      s('Los nuevos datos contradicen la versión oficial.', 'The new data contradict the official version. // Die neuen Daten widersprechen der offiziellen Version. // Yeni veriler resmî açıklamayla çelişiyor. // Novi podaci proturječe zvaničnoj verziji.', 'contradicen'),
      s('Esas acusaciones carecen de fundamento.', 'Those accusations are unfounded. // Diese Anschuldigungen entbehren jeder Grundlage. // Bu suçlamalar temelden yoksun. // Te optužbe su neutemeljene.', 'carecen de fundamento'),
      s('Sus temores resultaron infundados.', 'Her fears turned out to be unfounded. // Ihre Befürchtungen erwiesen sich als unbegründet. // Korkularının asılsız olduğu ortaya çıktı. // Njeni strahovi pokazali su se neosnovanim.', 'infundados'),
      s('Resumir así el informe desvirtúa sus conclusiones.', 'Summarising the report like that distorts its conclusions. // Den Bericht so zusammenzufassen, verfälscht seine Schlussfolgerungen. // Raporu böyle özetlemek sonuçlarının özünü bozar. // Takvo sažimanje izvještaja izobličava njegove zaključke.', 'desvirtúa'),
      s('El portavoz salió al paso de los rumores con un comunicado.', 'The spokesperson countered the rumours with a statement. // Der Sprecher trat den Gerüchten mit einer Erklärung entgegen. // Sözcü bir açıklamayla söylentilere karşılık verdi. // Glasnogovornik je saopćenjem predusreo glasine.', 'salió al paso'),
    ],
    x: [
      M('definition_matching', [['tergiversar', 'dar una interpretación falsa a palabras o hechos'], ['infundado', 'sin razones ni pruebas que lo apoyen'], ['salir al paso', 'responder a algo para frenarlo'], ['desmontar', 'demostrar que un argumento no se sostiene']], { i: MT }),
      C('vocabulary_in_context', 'Cortar la frase por la mitad es ___ lo que dijo.', ['tergiversar', 'ejemplificar', 'acuñar'], 0),
      C('synonym_selection', 'Choose the synonym of “carecer de fundamento”. // Wähle das Synonym. // Eş anlamlısını seçin. // Izaberite sinonim.', ['ser infundado', 'ser irrefutable', 'ser contundente'], 0),
    ],
    xa: 'o0 t2 d4',
  },
  2: {
    i: '“It’s not that…, it’s that…”: No es que + subjunctive, sino que + indicative (No es que no quiera, sino que no puedo); No se trata de + infinitive/noun, sino de… (No se trata de prohibir, sino de ordenar); No porque + subjunctive, sino porque + indicative; Que + subjunctive + no significa que + subjunctive (Que haya otros factores no significa que este no cuente). Words: en absoluto, rotundamente, taxativo. // „Es ist nicht so, dass…“. // «Mesele … değil, …». // «Nije stvar u tome da…».',
    r: 'tener-razon categorico',
    v: [
      v('en absoluto', 'expression', 'not at all|absolutely not // überhaupt nicht // asla|kesinlikle hayır // nikako|uopće ne', { id: 'en-absoluto' }),
      v('rotundamente', 'adverb', 'flatly|categorically // rundweg|entschieden // kesinlikle // odlučno|kategorički', { id: 'rotundamente' }),
      aj('taxativo', 'taxativa', 'categorical|strict (rule) // strikt|ausdrücklich // kesin|açık // strog|izričit', { id: 'taxativo' }),
    ],
    s: [
      s('No es que no quiera ayudarte, sino que hoy no puedo.', 'It’s not that I don’t want to help you, it’s that I can’t today. // Es ist nicht so, dass ich dir nicht helfen will, sondern ich kann heute nicht. // Sana yardım etmek istemediğimden değil, bugün yapamıyorum. // Nije da ti ne želim pomoći, nego danas ne mogu.', 'No es que no quiera'),
      s('No se trata de prohibir, sino de ordenar.', 'It’s not about banning, but about regulating. // Es geht nicht ums Verbieten, sondern ums Ordnen. // Mesele yasaklamak değil, düzenlemek. // Nije stvar u zabrani, nego u uređenju.', 'No se trata de prohibir'),
      s('¿Me molesta? En absoluto.', 'Does it bother me? Not at all. // Stört es mich? Überhaupt nicht. // Rahatsız eder mi? Asla. // Smeta li mi? Nimalo.', 'En absoluto'),
      s('La directora se negó rotundamente a firmar.', 'The director flatly refused to sign. // Die Direktorin weigerte sich entschieden zu unterschreiben. // Müdire imzalamayı kesinlikle reddetti. // Direktorica je odlučno odbila potpisati.', 'rotundamente'),
      s('El reglamento es taxativo: no se admiten trabajos fuera de plazo.', 'The regulations are categorical: no late work is accepted. // Die Regelung ist eindeutig: Verspätete Arbeiten werden nicht angenommen. // Yönetmelik açık: süresi geçmiş ödevler kabul edilmez. // Pravilnik je izričit: radovi poslije roka se ne primaju.', 'taxativo'),
    ],
    g: gn('es-g-no-es-que', 'Correcting and reframing in a debate: (1) No es que + subjunctive (the rejected explanation), sino que + indicative (the real one): No es que estemos contra el turismo, sino que defendemos a los vecinos. (2) No se trata de + infinitive/noun, sino de + infinitive/noun: No se trata de culpar a nadie, sino de buscar soluciones. (3) No porque + subjunctive, sino porque + indicative: Lo hago no porque me obliguen, sino porque creo en ello. (4) Que + subjunctive (as subject) + no significa/implica que + subjunctive: Que haya excepciones no significa que la regla sea falsa. (5) Ni que + imperfect subjunctive (colloquial, exasperated): ¡Ni que fuera tan difícil! (6) Strong rejection: En absoluto; De ningún modo; Rotundamente no; Nada más lejos de mi intención que + infinitive. Tone: in formal debate, combine rejection with acknowledgement (Entiendo su preocupación; sin embargo…). // „Es ist nicht so, dass…“: Modus und Umdeutung. // «Mesele … değil»: kip ve yeniden çerçeveleme. // «Nije da…»: način i preformulacija.', [
      ['Que el plan sea caro no significa que no merezca la pena.', 'The fact that the plan is expensive doesn’t mean it isn’t worth it. // Dass der Plan teuer ist, heißt nicht, dass er sich nicht lohnt. // Planın pahalı olması değmeyeceği anlamına gelmez. // To što je plan skup ne znači da se ne isplati.'],
      ['Lo digo no porque me lo hayan pedido, sino porque lo pienso.', 'I say it not because I was asked to, but because I think so. // Ich sage es nicht, weil man mich darum gebeten hat, sondern weil ich es denke. // Benden istendiği için değil, böyle düşündüğüm için söylüyorum. // Ne govorim to zato što su me zamolili, nego zato što tako mislim.'],
      ['Nada más lejos de mi intención que ofender a nadie.', 'Nothing could be further from my intention than to offend anyone. // Nichts liegt mir ferner, als jemanden zu beleidigen. // Kimseyi kırmak niyetimden çok uzak. // Ništa mi nije dalje od namjere nego da bilo koga uvrijedim.'],
    ]),
    x: [
      Z('multiple_blanks', 'No es que el proyecto ___ (ser) malo, sino que ___ (llegar) demasiado tarde.', ['sea :: sea,es,fuera', 'llega :: llega,llegue,llegara'], 'It’s not that the project is bad, it’s that it comes too late. // Es ist nicht so, dass das Projekt schlecht ist, sondern es kommt zu spät. // Proje kötü olduğundan değil, çok geç geldiğinden. // Nije da je projekat loš, nego dolazi prekasno.'),
      I('sentence_transformation', 'Reframe with “No se trata de…, sino de…”: “Queremos colaborar, no queremos competir.” // Umformen. // Yeniden yazın. // Preoblikujte.', 'No se trata de competir, sino de colaborar.'),
      C('tense_selection', 'Que existan excepciones no significa que la norma ___ inútil.', ['sea', 'es', 'será'], 0),
      C('appropriate_response', 'In a formal debate, your opponent says you want to ban tourism. Best reply? // Beste Antwort? // En iyi cevap? // Najbolji odgovor?', ['Nada más lejos de nuestra intención: no se trata de prohibir el turismo, sino de ordenarlo.', '¡Eso es mentira y lo sabes!', 'Bueno, quizá sí.'], 0),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Read two (fictional) opinion columns on tourism in Sotoalto, a fictional coastal town. One columnist defends tourism; the other asks for limits. Compare their arguments, concessions and refutations. Words: la saturación, el alquiler vacacional, el empleo estacional. Revise: la masificación, la turistificación, la ecotasa, la derrama económica. // Zwei Kolumnen, eine Debatte. // İki köşe yazısı, bir tartışma. // Dvije kolumne, jedna rasprava.',
    r: 'masificacion turistificacion ecotasa derrama gentrificacion si-bien no-obstante',
    v: [
      n('saturación', 'f', 'saturaciones', 'saturation|overcrowding // die Überfüllung|die Sättigung // doygunluk|aşırı kalabalık // zasićenost|prenatrpanost', { id: 'saturacion' }),
      v('alquiler vacacional', 'noun', 'holiday rental // die Ferienvermietung // tatil amaçlı kiralama // turistički najam|najam za odmor', { id: 'alquiler-vacacional', g: 'm', pl: 'alquileres vacacionales' }),
      v('empleo estacional', 'noun', 'seasonal employment // die Saisonarbeit // mevsimlik istihdam // sezonsko zaposlenje', { id: 'empleo-estacional', g: 'm', pl: 'empleos estacionales' }),
    ],
    s: [
      s('En agosto, la saturación de las playas es evidente.', 'In August, the overcrowding of the beaches is obvious. // Im August ist die Überfüllung der Strände offensichtlich. // Ağustosta plajların aşırı kalabalığı belli. // U augustu je prenatrpanost plaža očigledna.', 'saturación'),
      s('El alquiler vacacional ha transformado el centro histórico.', 'Holiday rentals have transformed the historic centre. // Die Ferienvermietung hat die Altstadt verändert. // Tatil amaçlı kiralama tarihî merkezi dönüştürdü. // Odmorišni najam je preobrazio historijski centar.', 'alquiler vacacional'),
      s('El empleo estacional ofrece trabajo, pero poca estabilidad.', 'Seasonal employment offers work, but little stability. // Saisonarbeit bietet Arbeit, aber wenig Stabilität. // Mevsimlik istihdam iş sağlar ama az istikrar sunar. // Sezonsko zaposlenje nudi posao, ali malo stabilnosti.', 'empleo estacional'),
    ],
    rd: rd('Tourism yes or no? // Tourismus ja oder nein? // Turizme evet mi, hayır mı? // Turizam da ili ne?', 'essay',
      'DOS COLUMNAS, UN DEBATE: ¿TURISMO SÍ O TURISMO NO?\nTextos de opinión escritos para el curso. Sotoalto es una localidad ficticia; los autores y el periódico «La Voz del Arce» también son ficticios.\n\nI. «EL TURISMO NO ES EL ENEMIGO», por Ramón Ibáñez (ficticio)\n\nSe ha puesto de moda culpar al turismo de todos los males de Sotoalto. Si sube el alquiler, es por los turistas; si la playa está llena, por los turistas; si cierra la mercería de toda la vida, también. Conviene, sin embargo, recordar de dónde venimos. Hace unas décadas, muchos jóvenes de este pueblo tenían que marcharse para encontrar trabajo. Hoy, gracias a los visitantes, hay restaurantes, tiendas y servicios que funcionan todo el año.\n\nConcedo que el crecimiento ha sido rápido y, en algunos aspectos, desordenado. Es cierto que en agosto la saturación de ciertas calles resulta incómoda. Ahora bien, de ahí no se deduce que debamos cerrar la puerta a quienes nos visitan. No se trata de tener menos turismo, sino de gestionarlo mejor: más transporte público, horarios de carga y descarga, campañas para repartir las visitas a lo largo del año. Por mucho que se critique, el empleo que genera el turismo es real, y sin él muchas familias lo tendrían más difícil.\n\nII. «ORDENAR NO ES PROHIBIR», por Lucía Ferrer (ficticia)\n\nLeo con atención la columna de mi colega Ramón Ibáñez, y en un punto le doy la razón: el turismo no es el enemigo. Pero tampoco es un fenómeno neutral. No es que los vecinos de Sotoalto rechacen a los visitantes, sino que empiezan a sentirse visitantes en su propio pueblo.\n\nMi colega presenta el empleo como un argumento definitivo, y lo es solo en parte. Bien es cierto que el turismo crea puestos de trabajo; no obstante, una parte importante es empleo estacional, con contratos de pocos meses. Afirmar que sin turismo «muchas familias lo tendrían más difícil» es verdad, pero esconde otra pregunta: ¿qué tipo de trabajo queremos ofrecer a nuestros jóvenes?\n\nLa columna anterior también pasa de puntillas por la vivienda. Cuando un número creciente de pisos del centro se destina al alquiler vacacional, la oferta para quienes viven aquí todo el año disminuye. Que haya otros factores —que los hay— no significa que este no cuente. Por eso propongo algo modesto: estudiar barrio por barrio la situación y, donde haga falta, limitar las nuevas licencias. Ordenar no es prohibir. Es, precisamente, la condición para que el turismo siga siendo una oportunidad y no se convierta en un problema.',
      null,
      [
        q('main_idea', '¿En qué se diferencian las dos columnas?', ['La primera defiende el turismo y pide gestionarlo mejor; la segunda, sin rechazarlo, pide limitar algunos aspectos como las licencias de alquiler vacacional.', 'Las dos piden prohibir el turismo.', 'Las dos dicen exactamente lo mismo.'], 0),
        q('specific_information', '¿Qué concesión hace Ramón Ibáñez?', ['Que el crecimiento ha sido rápido y algo desordenado.', 'Que el turismo es el enemigo.', 'Que el empleo turístico no existe.'], 0),
        q('mc_comprehension', '¿Qué critica Lucía Ferrer del argumento del empleo?', ['Que una parte importante del empleo es estacional y no resuelve qué tipo de trabajo se ofrece.', 'Que el turismo no crea ningún empleo.', 'Que los jóvenes no quieren trabajar.'], 0),
        q('true_false', 'Lucía Ferrer propone prohibir todas las licencias turísticas en el pueblo.', TF, 1),
        q('mc_comprehension', '¿Qué quiere decir «pasa de puntillas por la vivienda»?', ['Que trata el tema de la vivienda de forma muy superficial.', 'Que habla mucho de la vivienda.', 'Que no le gusta caminar.'], 0),
      ], [['mercería', 'haberdashery // der Kurzwarenladen // tuhafiye // galanterija'], ['pasar de puntillas', 'to skate over (a topic) // etwas nur streifen // üstünkörü geçmek // površno preći'], ['licencia', 'licence|permit // die Lizenz|Genehmigung // ruhsat // dozvola']]),
    x: [
      K('word_categorization', [['Concession // Zugeständnis // Kabul // Ustupak', ['Concedo que…', 'Es cierto que…', 'Bien es cierto que…', 'en un punto le doy la razón']], ['Counter-argument / refutation // Widerlegung // Çürütme // Pobijanje', ['Ahora bien, de ahí no se deduce que…', 'no obstante…', 'Que haya otros factores no significa que…']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('long_reading', '¿Qué estrategia usa Lucía Ferrer al empezar su columna?', ['Da la razón a su colega en un punto antes de matizar y refutar.', 'Ataca personalmente a su colega.', 'Cambia de tema.'], 0),
      C('mc_comprehension', '¿Qué propuestas comparten, en el fondo, los dos columnistas?', ['Que el turismo debe gestionarse u ordenarse, no eliminarse.', 'Que hay que cerrar las playas.', 'Que no hay ningún problema.'], 0),
    ],
    xa: 'r0 o0',
  },
  4: {
    i: 'Strategic concession (concesión estratégica): acknowledge part of the opposing view to strengthen yours. Concedo que… / Admito que… / Es cierto que… / Bien es cierto que… + indicative, ahora bien / no obstante / con todo / aun así…; Si bien + indicative…; Por mucho que / Por más que + subjunctive…; Aun cuando + subjunctive… New: en honor a la verdad (to be fair), dar la razón (a alguien), a riesgo de + infinitive (at the risk of), bien es cierto que, huelga decir que (needless to say). // Strategisches Zugeständnis. // Stratejik kabul. // Strateški ustupak.',
    r: 'conceder concesion ahora-bien si-bien no-obstante con-todo aun-asi admitir reconocer por-mucho-que por-mas-que aun-cuando',
    v: [
      v('en honor a la verdad', 'expression', 'to be fair|in all honesty // um der Wahrheit willen // doğrusunu söylemek gerekirse // iskreno govoreći', { id: 'en-honor-a-la-verdad' }),
      v('dar la razón', 'expression', 'to agree with someone|to admit someone is right // recht geben // hak vermek // dati za pravo', { id: 'dar-la-razon' }),
      v('a riesgo de', 'expression', 'at the risk of // auf die Gefahr hin // … pahasına // uz rizik da', { id: 'a-riesgo-de' }),
      v('bien es cierto que', 'expression', 'it is true that (concessive) // es ist zwar richtig, dass // … doğru olsa da // istina je da', { id: 'bien-es-cierto-que' }),
      v('huelga decir que', 'expression', 'needless to say // es versteht sich von selbst, dass // söylemeye gerek yok ki // suvišno je reći da', { id: 'huelga-decir-que' }),
    ],
    s: [
      s('En honor a la verdad, el gobierno anterior también lo intentó.', 'To be fair, the previous government also tried. // Um der Wahrheit willen: Die vorige Regierung hat es auch versucht. // Doğrusunu söylemek gerekirse önceki hükümet de denedi. // Iskreno govoreći, i prethodna vlada je pokušala.', 'En honor a la verdad'),
      s('En eso te doy la razón, pero no en lo demás.', 'I agree with you on that, but not on the rest. // Darin gebe ich dir recht, aber nicht im Übrigen. // Bunda sana hak veriyorum ama gerisinde değil. // U tome ti dajem za pravo, ali ne u ostalom.', 'te doy la razón'),
      s('A riesgo de parecer pesado, insisto en la importancia de los plazos.', 'At the risk of seeming tiresome, I insist on the importance of deadlines. // Auf die Gefahr hin, lästig zu wirken, betone ich die Bedeutung der Fristen. // Can sıkıcı görünme pahasına, sürelerin önemi üzerinde ısrar ediyorum. // Uz rizik da budem dosadan, insistiram na važnosti rokova.', 'A riesgo de'),
      s('Bien es cierto que la medida es impopular; con todo, es necesaria.', 'It is true that the measure is unpopular; even so, it is necessary. // Zwar ist die Maßnahme unpopulär, dennoch ist sie notwendig. // Önlemin sevilmediği doğru; yine de gerekli. // Istina je da je mjera nepopularna; ipak, neophodna je.', 'Bien es cierto que'),
      s('Huelga decir que todos los datos personales serán confidenciales.', 'Needless to say, all personal data will be confidential. // Es versteht sich von selbst, dass alle persönlichen Daten vertraulich bleiben. // Söylemeye gerek yok ki tüm kişisel veriler gizli tutulacak. // Suvišno je reći da će svi lični podaci biti povjerljivi.', 'Huelga decir que'),
    ],
    g: gn('es-g-concessive-c1', 'Strategic concession in argument follows a pattern: acknowledge → limit → counter. (1) Acknowledge with indicative (the fact is accepted): Es cierto que / Bien es cierto que / Concedo que / Admito que / No niego que (+ subjunctive or indicative) / Reconozco que + indicative. (2) Turn with a counter-connector: ahora bien, no obstante, sin embargo, con todo, aun así, pero. (3) Concessive clauses: Si bien + indicative (formal: Si bien el plan es caro, …); Aunque + indicative (accepted fact) or subjunctive (hypothetical or not important: Aunque sea caro, merece la pena); Por mucho/más que + subjunctive (however much); Aun cuando + subjunctive (even if); A pesar de que + indicative/subjunctive; Pese a + noun/infinitive. (4) Fixed concessive formulas: Sea como sea; Digan lo que digan; Lo mires como lo mires (colloquial). Ethos: conceding a point gives credibility; conceding everything weakens your thesis. // Strategisches Zugeständnis. // Stratejik kabul. // Strateški ustupak.', [
      ['Concedo que el coste es alto; ahora bien, el de no hacer nada es mayor.', 'I grant that the cost is high; however, the cost of doing nothing is greater. // Ich gebe zu, dass die Kosten hoch sind; allerdings sind die Kosten des Nichtstuns höher. // Maliyetin yüksek olduğunu kabul ediyorum; ancak hiçbir şey yapmamanın bedeli daha büyük. // Priznajem da je trošak visok; međutim, trošak nečinjenja je veći.'],
      ['Si bien la propuesta es ambiciosa, carece de financiación.', 'Although the proposal is ambitious, it lacks funding. // Obwohl der Vorschlag ehrgeizig ist, fehlt ihm die Finanzierung. // Öneri iddialı olsa da finansmandan yoksun. // Iako je prijedlog ambiciozan, nedostaje mu finansiranje.'],
      ['Por más que lo repitan, no se convierte en verdad.', 'However often they repeat it, it doesn’t become true. // So oft sie es auch wiederholen, es wird nicht wahr. // Ne kadar tekrar etseler de gerçek olmuyor. // Koliko god to ponavljali, ne postaje istina.'],
    ]),
    x: [
      O('sentence_ordering', 'Order the steps of a strategic concession. // Ordne die Schritte. // Adımları sıralayın. // Poredajte korake.', 'Es cierto que el proyecto es caro. || Ahora bien, || el coste de no hacerlo sería mayor, || por lo que creemos que merece la pena.'),
      C('tense_selection', 'Por mucho que ___ (insistir, ellos), no vamos a cambiar de postura.', ['insistan', 'insisten', 'insistirán'], 0),
      I('sentence_transformation', 'Rewrite with “Si bien…”: “La idea es buena, pero no es realista.” // Umformen mit Si bien. // Si bien ile yeniden yazın. // Preoblikujte sa Si bien.', 'Si bien la idea es buena, no es realista.'),
      Z('fill_blank', 'Huelga ___ que la decisión final corresponde al pleno.', ['decir :: decir,dicho,diciendo'], 'Needless to say, the final decision is up to the full council. // Es versteht sich, dass die endgültige Entscheidung beim Plenum liegt. // Son kararın meclise ait olduğunu söylemeye gerek yok. // Suvišno je reći da konačna odluka pripada vijeću.'),
    ],
    xa: 'o0 t1',
  },
  5: {
    i: 'Listen to a (fictional) university debate on the motion “Las ciudades deberían limitar el número de pisos turísticos”. Identify: thesis, refutation, concession, reframing (no es que…, no se trata de…), accusations of distortion (tergiversar) and the final nuance. Words: la moción, interpelar, aludir a. // Eine formelle Debatte. // Resmî bir münazara. // Formalna debata.',
    r: 'moderador turno-de-palabra replica refutacion alquiler-vacacional tergiversar dar-la-razon en-honor-a-la-verdad',
    v: [
      n('moción', 'f', 'mociones', 'motion (debate) // der Antrag // önerge // prijedlog (rasprava)', { id: 'mocion' }),
      vb('interpelar', 'interpelo,interpela', 'to question (formally)|to challenge // ansprechen|interpellieren // soru yöneltmek|gensoru açmak // interpelirati|direktno pitati', { id: 'interpelar' }),
      vb('aludir', 'aludo,alude', 'to allude|to refer (to) // anspielen|sich beziehen // ima etmek|değinmek // aludirati|osvrnuti se', { id: 'aludir' }),
    ],
    s: [
      s('La moción fue rechazada por un estrecho margen.', 'The motion was rejected by a narrow margin. // Der Antrag wurde knapp abgelehnt. // Önerge küçük bir farkla reddedildi. // Prijedlog je odbijen tijesnom većinom.', 'moción'),
      s('La diputada interpeló directamente al ministro.', 'The MP questioned the minister directly. // Die Abgeordnete wandte sich direkt an den Minister. // Milletvekili doğrudan bakana soru yöneltti. // Zastupnica je direktno interpelirala ministra.', 'interpeló'),
      s('El ponente aludió a un estudio sin citarlo.', 'The speaker referred to a study without citing it. // Der Redner spielte auf eine Studie an, ohne sie zu zitieren. // Konuşmacı bir çalışmaya kaynak göstermeden değindi. // Govornik se osvrnuo na studiju ne citirajući je.', 'aludió'),
    ],
    x: [
      C('extended_listening', '¿Cómo reformula Lucas la postura de su equipo al principio?', ['No es que estén contra el turismo, sino que defienden el derecho de los vecinos a vivir en sus barrios.', 'Quieren prohibir el turismo.', 'Quieren más pisos turísticos.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué dato echa en falta Irene?', ['Cuántas viviendas pasarían realmente al alquiler residencial.', 'El número de turistas.', 'El precio de los hoteles.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué otros factores del problema de la vivienda menciona Irene?', ['La falta de vivienda pública y el precio del suelo.', 'El clima y las playas.', 'Los horarios de los comercios.'], 0, { a: A5 }),
      C('extended_listening', '¿En qué le da la razón Lucas a Irene?', ['En que el turismo no es la única causa.', 'En que hay que prohibir el turismo.', 'En que no hay ningún problema.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué matización final hace Irene?', ['Que cualquier límite debería basarse en estudios de cada barrio.', 'Que retira todos sus argumentos.', 'Que el debate no tiene sentido.'], 0, { a: A5 }),
      C('speaker_intention', '«Lo que no aceptamos es que se tergiverse nuestra postura». ¿Qué hace Lucas?', ['Acusa al otro equipo de presentar su postura de forma falsa.', 'Acepta la crítica.', 'Pide más tiempo.'], 0, { a: A5 }),
    ],
    xa: 'l0 d1',
  },
  6: {
    i: 'Persuasion: convencer (with reasons) vs persuadir (also moving to act), la credibilidad, el tono, apelar a las emociones / a la razón. Classical rhetoric: ethos (credibility of the speaker), pathos (emotion), logos (reasoning). Words: verosímil (plausible), la elocuencia, elocuente, el gancho (hook, informal), calar (to sink in; a message cala), la retórica (also negative: empty words). // Überzeugen. // İkna. // Uvjeravanje.',
    r: 'convencer persuadir persuasion persuasivo credibilidad retorica apelar captar-la-atencion auditorio verosimil elocuencia calar-mensaje',
    v: [
      aj('elocuente', 'elocuente', 'eloquent|telling // beredt|vielsagend // belagatli|anlamlı // rječit|rječit (znakovit)', { id: 'elocuente' }),
      n('gancho', 'm', 'ganchos', 'hook (attention-grabber) // der Aufhänger // ilgi çekici unsur // udica (za pažnju)', { id: 'gancho-atencion' }),
    ],
    s: [
      s('Su explicación es verosímil, pero no está demostrada.', 'His explanation is plausible, but it hasn’t been proven. // Seine Erklärung ist plausibel, aber nicht bewiesen. // Açıklaması akla yatkın ama kanıtlanmış değil. // Njegovo objašnjenje je uvjerljivo, ali nije dokazano.', 'verosímil'),
      s('Defendió su proyecto con gran elocuencia.', 'She defended her project with great eloquence. // Sie verteidigte ihr Projekt mit großer Beredsamkeit. // Projesini büyük bir belagatle savundu. // Branila je svoj projekat s velikom rječitošću.', 'elocuencia'),
      s('Su silencio fue más elocuente que cualquier discurso.', 'Her silence was more telling than any speech. // Ihr Schweigen war vielsagender als jede Rede. // Sessizliği her konuşmadan daha anlamlıydı. // Njena šutnja bila je rječitija od bilo kakvog govora.', 'elocuente'),
      s('Un buen gancho al principio mantiene la atención del público.', 'A good hook at the beginning keeps the audience’s attention. // Ein guter Aufhänger am Anfang hält die Aufmerksamkeit des Publikums. // Başta iyi bir ilgi çekici unsur seyircinin dikkatini canlı tutar. // Dobra udica na početku drži pažnju publike.', 'gancho'),
      s('La campaña no caló entre los jóvenes.', 'The campaign didn’t get through to young people. // Die Kampagne kam bei den Jugendlichen nicht an. // Kampanya gençler arasında etkili olmadı. // Kampanja nije doprla do mladih.', 'caló'),
    ],
    x: [
      K('word_categorization', [['Ethos (credibility) // Ethos // Ethos // Ethos', ['Llevo veinte años trabajando en hospitales.', 'Reconozco que me equivoqué en el pasado.']], ['Pathos (emotion) // Pathos // Pathos // Pathos', ['Pensad en vuestros hijos.', 'Imaginen por un momento que fuera su casa.']], ['Logos (reasoning) // Logos // Logos // Logos', ['Si A implica B, y B implica C, entonces A implica C.', 'Los datos del informe muestran que…']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('vocabulary_in_context', 'El mensaje era bueno, pero no ___ en la opinión pública.', ['caló', 'desmontó', 'objetó'], 0),
      C('mc_comprehension', '¿Cuál es la diferencia entre «convencer» y «persuadir», según la explicación?', ['Convencer apela a razones; persuadir incluye también mover a actuar.', 'Son siempre sinónimos exactos.', 'Persuadir es solo mentir.'], 0),
    ],
    xa: 'o0 t1 d4',
  },
  7: {
    i: 'Dialogue: two members of a debate team prepare a rebuttal after watching the opponents’ speech. They detect a straw man and a quote taken out of context, and plan their answer: «Eso es sacarlo de contexto»; «Lo que dijimos fue…»; «Le doy la razón en que…, pero…». // Eine Erwiderung vorbereiten. // Çürütme hazırlamak. // Priprema replike.',
    r: 'sacar-de-contexto hombre-de-paja tergiversar desmontar replica dar-la-razon objecion',
    s: [
      s('Eso es sacarlo de contexto: la frase completa decía otra cosa.', 'That’s taking it out of context: the full sentence said something else. // Das ist aus dem Zusammenhang gerissen: Der ganze Satz sagte etwas anderes. // Bu bağlamından koparmak: cümlenin tamamı başka bir şey söylüyordu. // To je izvlačenje iz konteksta: cijela rečenica je govorila nešto drugo.', 'Eso es sacarlo de contexto'),
    ],
    d: dl('That’s taking it out of context // Das ist aus dem Zusammenhang gerissen // Bu bağlamından koparmak // To je izvučeno iz konteksta', 'Nerea and Óscar, members of a university debate team, prepare their rebuttal in a break. (Fictional characters.) // Nerea und Óscar bereiten ihre Erwiderung vor. (Fiktiv.) // Nerea ve Óscar çürütmelerini hazırlıyor. (Kurgusal.) // Nerea i Óscar pripremaju repliku. (Izmišljeni likovi.)', [
      ['Nerea', '¿Has oído lo que han dicho? Que queremos «expulsar a los turistas». Nosotros nunca hemos dicho eso.', 'Did you hear what they said? That we want to “expel tourists”. We never said that. // Hast du gehört? Dass wir „die Touristen vertreiben“ wollen. Das haben wir nie gesagt. // Ne dediklerini duydun mu? «Turistleri kovmak» istediğimizi. Biz bunu hiç söylemedik. // Jesi li čuo šta su rekli? Da hoćemo «protjerati turiste». Mi to nikad nismo rekli.'],
      ['Óscar', 'Es un hombre de paja de manual. Exageran nuestra postura para que sea más fácil atacarla.', 'It’s a textbook straw man. They exaggerate our position to make it easier to attack. // Ein Strohmann wie aus dem Lehrbuch. Sie übertreiben unsere Position, um sie leichter anzugreifen. // Ders kitabı gibi bir korkuluk safsatası. Saldırmayı kolaylaştırmak için tutumumuzu abartıyorlar. // Udžbenički čovjek od slame. Pretjeruju s našim stavom da bi ga lakše napali.'],
      ['Nerea', 'Y además han citado solo media frase de mi intervención. Eso es sacarlo de contexto.', 'And they only quoted half a sentence of my speech. That’s taking it out of context. // Und sie haben nur einen halben Satz meines Beitrags zitiert. Das ist aus dem Zusammenhang gerissen. // Üstelik konuşmamdan sadece yarım cümle alıntıladılar. Bu bağlamından koparmak. // A još su citirali samo pola rečenice iz mog izlaganja. To je izvlačenje iz konteksta.'],
      ['Óscar', 'Pues lo desmontamos así: primero, aclaramos lo que dijimos de verdad, sin enfadarnos. Luego, les damos la razón en algo, para ganar credibilidad.', 'Then we dismantle it like this: first, we clarify what we really said, without getting angry. Then we agree with them on something, to gain credibility. // Dann entkräften wir es so: Zuerst stellen wir klar, was wir wirklich gesagt haben, ohne uns aufzuregen. Dann geben wir ihnen in etwas recht, um Glaubwürdigkeit zu gewinnen. // O zaman şöyle çürütürüz: önce sinirlenmeden gerçekte ne dediğimizi açıklarız. Sonra güvenilirlik kazanmak için bir konuda onlara hak veririz. // Onda ćemo to razbiti ovako: prvo, bez ljutnje razjasnimo šta smo stvarno rekli. Onda im damo za pravo u nečemu, da steknemo kredibilitet.'],
      ['Nerea', '¿En qué?', 'On what? // Worin? // Neyde? // U čemu?'],
      ['Óscar', 'En que el turismo crea empleo. Es verdad, y negarlo nos haría perder al jurado. Pero después preguntamos qué tipo de empleo.', 'That tourism creates jobs. It’s true, and denying it would make us lose the jury. But afterwards we ask what kind of jobs. // Dass der Tourismus Arbeitsplätze schafft. Das stimmt, und es zu leugnen, würde uns die Jury kosten. Aber danach fragen wir, welche Art von Arbeit. // Turizmin istihdam yarattığında. Bu doğru ve inkâr etmek jüriyi kaybettirir. Ama sonra ne tür bir istihdam olduğunu sorarız. // U tome da turizam stvara poslove. To je tačno, a poricanje bi nas koštalo žirija. Ali onda pitamo kakve poslove.'],
      ['Nerea', 'Perfecto. Yo empiezo: «Agradezco la intervención del equipo contrario, pero me temo que no han entendido nuestra postura. Lo que dijimos fue…».', 'Perfect. I’ll start: “I thank the opposing team for their speech, but I’m afraid they haven’t understood our position. What we said was…” // Perfekt. Ich beginne: „Ich danke dem Gegenteam, aber ich fürchte, es hat unsere Position nicht verstanden. Was wir sagten, war…“ // Mükemmel. Ben başlıyorum: «Karşı takımın konuşması için teşekkür ederim ama korkarım tutumumuzu anlamamışlar. Söylediğimiz şuydu…» // Savršeno. Ja počinjem: «Zahvaljujem suprotnom timu, ali bojim se da nisu razumjeli naš stav. Ono što smo rekli bilo je…»'],
      ['Óscar', 'Y yo cierro con la pregunta del empleo. Sin ataques personales: el que se enfada, pierde.', 'And I’ll close with the jobs question. No personal attacks: whoever gets angry loses. // Und ich schließe mit der Arbeitsfrage. Keine persönlichen Angriffe: Wer sich aufregt, verliert. // Ben de istihdam sorusuyla kapatırım. Kişisel saldırı yok: sinirlenen kaybeder. // A ja zatvaram pitanjem o poslovima. Bez ličnih napada: ko se naljuti, gubi.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué falacia detecta Óscar?', ['Un hombre de paja: exagerar la postura contraria para atacarla.', 'Un argumento de autoridad.', 'Una analogía.'], 0),
      C('dialogue_comprehension', '¿Por qué quiere Óscar dar la razón al otro equipo en algo?', ['Para ganar credibilidad ante el jurado.', 'Porque quiere perder.', 'Porque no tiene argumentos.'], 0),
      C('dialogue_comprehension', '¿Qué regla final propone Óscar?', ['No hacer ataques personales: quien se enfada, pierde.', 'Hablar más alto que el contrario.', 'Cambiar de postura.'], 0),
      C('appropriate_response', 'Someone quotes half of your sentence to attack you. Best formal reply? // Beste formelle Antwort? // En iyi resmî cevap? // Najbolji formalni odgovor?', ['Me temo que la cita está sacada de contexto. La frase completa decía…', '¡Eres un mentiroso!', 'Bueno, da igual.'], 0),
    ],
    xa: 'd0 o0',
  },
  8: {
    i: 'Speaking: a formal debate — your rebuttal turn (turno de refutación, 2 minutes). Structure: thank and summarise the opponent fairly → identify the weak point (falta de datos, generalización, hombre de paja, cita descontextualizada) → concede what is true → counter with your evidence → reframe (no se trata de…, sino de…). Keep a respectful tone: con todo respeto, me temo que, permítame que discrepe. // Eine formelle Debatte: Erwiderung. // Resmî münazara: çürütme turu. // Formalna debata: replika.',
    r: 'mocion refutacion replica no-obstante ahora-bien dar-la-razon carecer-de-fundamento en-honor-a-la-verdad',
    s: [
      s('Permítame que discrepe: los datos que ha citado no dicen eso.', 'Allow me to disagree: the data you quoted don’t say that. // Erlauben Sie mir zu widersprechen: Die zitierten Daten sagen das nicht. // İzin verirseniz katılmıyorum: alıntıladığınız veriler bunu söylemiyor. // Dozvolite da se ne složim: podaci koje ste citirali to ne kažu.', 'Permítame que discrepe'),
    ],
    x: [
      P('presentation', { q: 'Rebuttal turn (2 minutes). Motion: “Deberían prohibirse los coches en el centro de las ciudades.” Your opponent said: “Prohibir los coches arruinaría el comercio y castigaría a quienes no tienen alternativa.” Refute respectfully, concede a point and reframe. // Erwiderung (2 Minuten). // Çürütme (2 dakika). // Replika (2 minute).', m: 'Muchas gracias. Agradezco la intervención de mi compañera, que ha planteado dos preocupaciones legítimas: el comercio y las personas sin alternativa. Le doy la razón en la segunda: cualquier cambio debe pensar en quienes viven lejos o tienen movilidad reducida, y por eso nuestra propuesta incluye excepciones y transporte adaptado. Ahora bien, permítame que discrepe en la primera. Afirmar que la medida «arruinaría el comercio» es una predicción que, sin datos de nuestra ciudad, carece de fundamento. Además, la experiencia de muchas calles peatonales sugiere que los peatones también compran. No es que queramos castigar a nadie, sino que queremos un centro donde se pueda caminar, respirar y comprar con tranquilidad. Por tanto, no se trata de elegir entre comercio y calidad de vida, sino de diseñar una transición que permita ambos. Muchas gracias.' }),
      R('roleplay', 'Debate practice: answer the opponent’s points with a concession and a reframing. // Debattenübung. // Münazara alıştırması. // Vježba debate.', [
        ['Oponente', 'Su propuesta es simplemente una prohibición más. Siempre quieren prohibir.', 'Your proposal is just one more ban. You always want to ban things. // Ihr Vorschlag ist einfach ein weiteres Verbot. Sie wollen immer verbieten. // Öneriniz sadece bir yasak daha. Hep yasaklamak istiyorsunuz. // Vaš prijedlog je samo još jedna zabrana. Uvijek hoćete zabranjivati.'],
        ['Tú', 'Con todo respeto, eso no es lo que hemos dicho. No se trata de prohibir por prohibir, sino de ordenar el espacio público.', true],
        ['Oponente', 'Pero reconocerá que muchos vecinos están en contra.', 'But you’ll admit that many residents are against it. // Aber Sie geben zu, dass viele Anwohner dagegen sind. // Ama birçok sakinin karşı olduğunu kabul edersiniz. // Ali priznat ćete da su mnogi stanari protiv.'],
        ['Tú', 'Es cierto que hay vecinos preocupados, y por eso proponemos consultarles. Ahora bien, que haya oposición no significa que la medida sea mala.', true],
      ]),
    ],
    xa: 'o0',
  },
  9: {
    i: 'Writing: a reasoned rebuttal (réplica razonada) to an opinion column. Summarise the author’s thesis fairly, identify two weaknesses, concede one point, refute with arguments, and reframe. Formal register. Use no es que…, sino que…; no se trata de…, sino de…; si bien…; por mucho que…; carecer de fundamento; en honor a la verdad. // Eine begründete Erwiderung. // Gerekçeli bir yanıt yazısı. // Obrazložena replika.',
    r: 'replica tergiversar infundado desvirtuar bien-es-cierto-que huelga-decir-que a-riesgo-de',
    s: [
      s('Agradezco a la autora su columna, aunque discrepo de su conclusión.', 'I thank the author for her column, although I disagree with her conclusion. // Ich danke der Autorin für ihre Kolumne, auch wenn ich ihrer Schlussfolgerung widerspreche. // Yazara köşe yazısı için teşekkür ederim, ancak vardığı sonuca katılmıyorum. // Zahvaljujem autorici na kolumni, iako se ne slažem s njenim zaključkom.', 'discrepo de su conclusión'),
    ],
    x: [
      W('argument', 'Write a reasoned rebuttal (220–270 words) to this fictional column: «Los jóvenes ya no leen. Las pantallas han acabado con la lectura y no hay nada que hacer.» (Ana Robles, «La Voz del Arce», both fictional). Summarise the thesis fairly, concede one point, identify two weaknesses (e.g. generalisation, no data, narrow definition of reading), refute and reframe. // Schreibe eine begründete Erwiderung. // Gerekçeli bir yanıt yazın. // Napišite obrazloženu repliku.', 220, 270, 'Réplica a «Los jóvenes ya no leen»\n\nEn su columna del pasado domingo, Ana Robles sostiene que los jóvenes han dejado de leer por culpa de las pantallas y que la situación no tiene remedio. Agradezco que plantee un tema tan importante; sin embargo, discrepo tanto de su diagnóstico como de su conclusión.\n\nEn honor a la verdad, le doy la razón en un punto: las pantallas compiten por nuestra atención, y es cierto que a muchas personas, jóvenes o no, les cuesta concentrarse en un libro largo. Ahora bien, de ahí no se deduce que «los jóvenes ya no lean».\n\nLa primera debilidad del texto es la generalización. La autora habla de «los jóvenes» como si fueran un grupo homogéneo y no aporta ningún dato que respalde su afirmación. Basarse en impresiones personales, por muy sinceras que sean, no basta para describir a toda una generación.\n\nLa segunda debilidad es una definición muy estrecha de la lectura. No es que los jóvenes no lean, sino que, en muchos casos, leen de otras maneras: en pantalla, en foros, en cómics o en novelas que se recomiendan en redes sociales. Podemos debatir la calidad de esas lecturas, pero ignorarlas desvirtúa el debate.\n\nPor último, la conclusión de que «no hay nada que hacer» carece de fundamento. Si bien el reto es real, bibliotecas, escuelas y familias tienen herramientas para fomentar la lectura.\n\nEn definitiva, no se trata de lamentar el pasado, sino de entender cómo se lee hoy para acompañar mejor a los lectores del futuro.', ['fair summary // faire Zusammenfassung // adil özet // pošten sažetak', 'one concession // ein Zugeständnis // bir kabul // jedan ustupak', 'two weaknesses refuted // zwei Schwächen widerlegt // iki zayıflık çürütüldü // dvije slabosti pobijene', 'reframing + conclusion // Umdeutung + Schluss // yeniden çerçeveleme + sonuç // preformulacija + zaključak', 'formal register // formelles Register // resmî üslup // formalni registar'], { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: refutation vocabulary, no es que / no se trata de, strategic concession, formal debate, persuasion (ethos, pathos, logos) and rebuttal writing. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Que no compartamos su conclusión no significa que no respetemos su trabajo.', 'The fact that we don’t share your conclusion doesn’t mean we don’t respect your work. // Dass wir Ihre Schlussfolgerung nicht teilen, heißt nicht, dass wir Ihre Arbeit nicht respektieren. // Vardığınız sonucu paylaşmamamız emeğinize saygı duymadığımız anlamına gelmez. // To što ne dijelimo vaš zaključak ne znači da ne poštujemo vaš rad.', 'no significa que no respetemos'),
    ],
    xm: 6, xmAll: true,
    x: [
      M('definition_matching', [['objeción', 'razón que se opone a una propuesta'], ['verosímil', 'que parece verdadero'], ['huelga decir', 'no hace falta decir'], ['en honor a la verdad', 'para ser justos']], { i: MT }),
      C('tense_selection', 'No es que no ___ (entender, yo) tu postura, sino que no la comparto.', ['entienda', 'entiendo', 'entenderé'], 0),
      C('correct_sentence_selection', 'Which concession is correct? // Welcher Satz ist richtig? // Hangisi doğru? // Koja je tačna?', ['Si bien el plan es caro, merece la pena.', 'Si bien el plan sea caro, merece la pena.', 'Si bien que el plan es caro, merece la pena.'], 0),
    ],
    xa: 'd0 o0 l0',
  },
};
