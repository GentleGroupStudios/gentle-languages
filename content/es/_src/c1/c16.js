const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A3 = 'Entrevista con Lorena Batista, reportera que ha cubierto conflictos armados (personaje ficticio), en un pódcast ficticio sobre periodismo. — Entrevistador: Lorena, has trabajado en varias zonas de conflicto. ¿Se puede contar una guerra sin tomar partido? — Lorena: Se puede intentar contarla con honestidad, que no es exactamente lo mismo. La neutralidad absoluta no existe: decides a quién entrevistas, qué imagen eliges, qué palabra usas. Lo que sí existe es el rigor. Yo me impongo una norma: no escribo nada que no haya visto o que no haya podido comprobar con al menos dos fuentes independientes. — Entrevistador: ¿Y cuando lo que ves es terrible? — Lorena: Entonces lo cuento tal como es, sin adjetivos de más. Una vez un editor me dijo: «Si el hecho es terrible, no necesita que tú se lo digas al lector». Desde entonces desconfío de los textos que gritan. — Entrevistador: ¿Cómo tratas a las víctimas? — Lorena: Con respeto. Les explico quién soy, para qué medio trabajo y qué voy a hacer con su testimonio. Si alguien no quiere aparecer con su nombre, no aparece. Ninguna exclusiva vale más que la seguridad de una persona. — Entrevistador: ¿Qué diferencia hay entre una crónica y un reportaje? — Lorena: La crónica la escribe alguien que estuvo allí y cuenta lo que pasó, con su mirada y en orden más o menos temporal. El reportaje es más amplio: investiga un tema, reúne datos, voces diferentes, contexto. Los dos son géneros informativos, pero en la crónica la voz del periodista se nota más. — Entrevistador: Un consejo para quien empieza. — Lorena: Escuchar más de lo que preguntas. Y no confundir tu opinión con la noticia.';

module.exports = {
  1: {
    i: 'Journalistic genres: la noticia, la crónica (eyewitness account with a personal voice), el reportaje (in-depth feature), la entrevista, el editorial (the newspaper’s opinion, unsigned), la columna, la tribuna (signed guest opinion piece), el artículo de fondo; people: el cronista, el reportero / la reportera. Concepts: la subjetividad, la neutralidad, tomar partido, sobre el terreno. Revise: la crónica, el reportaje, el editorial, la columna, el columnista, la firma. // Journalistische Gattungen. // Gazetecilik türleri. // Novinarski žanrovi.',
    r: 'cronica reportaje editorial columna columnista firma articulo-de-opinion entrevista objetividad',
    v: [
      n('cronista', 'm', 'cronistas', 'chronicler|reporter (of crónicas) // der Chronist // olay yazarı // hroničar', { f: { feminine: 'cronista' } }),
      n('reportero', 'm', 'reporteros', 'reporter // der Reporter // muhabir // reporter', { f: { feminine: 'reportera' } }),
      n('tribuna', 'f', 'tribunas', 'guest opinion piece|op-ed // der Gastbeitrag // konuk yazar köşesi // gostujući komentar', { id: 'tribuna-opinion' }),
      v('artículo de fondo', 'noun', 'in-depth article|feature // der Hintergrundartikel // derinlemesine makale // analitički članak', { id: 'articulo-de-fondo', g: 'm', pl: 'artículos de fondo' }),
      n('subjetividad', 'f', '-', 'subjectivity // die Subjektivität // öznellik // subjektivnost'),
      n('neutralidad', 'f', '-', 'neutrality // die Neutralität // tarafsızlık // neutralnost'),
      v('tomar partido', 'expression', 'to take sides // Partei ergreifen // taraf tutmak // zauzeti stranu', { id: 'tomar-partido' }),
      v('sobre el terreno', 'expression', 'on the ground|on the spot // vor Ort // sahada|yerinde // na terenu', { id: 'sobre-el-terreno' }),
    ],
    s: [
      s('El cronista describe lo que ve como si el lector estuviera allí.', 'The chronicler describes what he sees as if the reader were there. // Der Chronist beschreibt, was er sieht, als wäre der Leser dabei. // Olay yazarı gördüğünü okur oradaymış gibi anlatır. // Hroničar opisuje ono što vidi kao da je čitalac tamo.', 'cronista'),
      s('La reportera pasó tres semanas en la frontera.', 'The reporter spent three weeks at the border. // Die Reporterin verbrachte drei Wochen an der Grenze. // Muhabir sınırda üç hafta geçirdi. // Reporterka je provela tri sedmice na granici.', 'reportera'),
      s('El rector publicó una tribuna sobre la financiación universitaria.', 'The rector published an op-ed on university funding. // Der Rektor veröffentlichte einen Gastbeitrag zur Hochschulfinanzierung. // Rektör üniversite finansmanı üzerine bir konuk yazısı yayımladı. // Rektor je objavio gostujući komentar o finansiranju univerziteta.', 'tribuna'),
      s('El suplemento dominical incluye un artículo de fondo sobre la vivienda.', 'The Sunday supplement includes an in-depth article on housing. // Die Sonntagsbeilage enthält einen Hintergrundartikel zum Wohnen. // Pazar eki konut üzerine derinlemesine bir makale içeriyor. // Nedjeljni prilog sadrži analitički članak o stanovanju.', 'artículo de fondo'),
      s('En la columna de opinión se acepta la subjetividad del autor.', 'In the opinion column the author’s subjectivity is accepted. // In der Meinungskolumne ist die Subjektivität des Autors akzeptiert. // Görüş köşesinde yazarın öznelliği kabul edilir. // U kolumni se prihvata subjektivnost autora.', 'subjetividad'),
      s('La neutralidad absoluta es imposible, pero el rigor no.', 'Absolute neutrality is impossible, but rigour isn’t. // Absolute Neutralität ist unmöglich, Sorgfalt aber nicht. // Mutlak tarafsızlık imkânsız ama titizlik değil. // Apsolutna neutralnost je nemoguća, ali rigoroznost nije.', 'neutralidad'),
      s('Un buen moderador no toma partido en el debate.', 'A good moderator doesn’t take sides in the debate. // Ein guter Moderator ergreift in der Debatte nicht Partei. // İyi bir moderatör tartışmada taraf tutmaz. // Dobar moderator ne zauzima stranu u debati.', 'toma partido'),
      s('Los datos se recogieron sobre el terreno.', 'The data were collected on the ground. // Die Daten wurden vor Ort erhoben. // Veriler sahada toplandı. // Podaci su prikupljeni na terenu.', 'sobre el terreno'),
    ],
    x: [
      K('word_categorization', [['information genres // informative Gattungen // bilgi türleri // informativni žanrovi', ['la noticia', 'el reportaje', 'la crónica']], ['opinion genres // Meinungsgattungen // görüş türleri // žanrovi mišljenja', ['el editorial', 'la columna', 'la tribuna']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      M('definition_matching', [['editorial', 'opinión del periódico, sin firma'], ['tribuna', 'artículo de opinión de un colaborador invitado'], ['crónica', 'relato de un testigo con voz personal'], ['reportaje', 'investigación amplia sobre un tema']], { i: MT }),
      C('vocabulary_in_context', 'El periodista pasó dos meses ___ para entender el conflicto.', ['sobre el terreno', 'en tribuna', 'de fondo'], 0),
    ],
    xa: 'o0 t2 d6 a7',
  },
  2: {
    i: 'Read a (fictional) crónica: a journalist tells the last night of an old food market. Notice the personal voice, the sensory details, the present tense and the mixture of facts and impressions. Words: el tendero (shopkeeper), bajar la persiana (to close down for good), el traspaso, la clientela. // Eine Chronik. // Bir olay yazısı. // Hronika.',
    r: 'mercado-de-abastos puesto persiana cronista atmosfera',
    v: [
      n('tendero', 'm', 'tenderos', 'shopkeeper|stallholder // der Ladenbesitzer // dükkâncı|esnaf // trgovac|prodavač', { f: { feminine: 'tendera' } }),
      v('bajar la persiana', 'expression', 'to close down (a business) // den Laden dichtmachen // kepenk indirmek // spustiti roletnu|zatvoriti radnju', { id: 'bajar-la-persiana' }),
      n('traspaso', 'm', 'traspasos', 'transfer (of a business lease) // die Geschäftsübergabe // devir // prenos (radnje)'),
      n('clientela', 'f', '-', 'clientele|customers // die Kundschaft // müşteri kitlesi // klijentela'),
    ],
    s: [
      s('El tendero conocía a todos sus clientes por el nombre.', 'The shopkeeper knew all his customers by name. // Der Ladenbesitzer kannte alle Kunden beim Namen. // Dükkâncı tüm müşterilerini adıyla tanırdı. // Trgovac je znao sve kupce po imenu.', 'tendero'),
      s('Después de cuarenta años, la librería bajó la persiana.', 'After forty years, the bookshop closed down. // Nach vierzig Jahren machte die Buchhandlung dicht. // Kırk yıl sonra kitabevi kepenk indirdi. // Nakon četrdeset godina, knjižara je zatvorila vrata.', 'bajó la persiana'),
      s('En el escaparate había un cartel: «Se traspasa». Nadie se interesó por el traspaso.', 'In the window there was a sign: “Business for transfer”. Nobody was interested in the transfer. // Im Schaufenster hing ein Schild: „Zu übergeben“. Niemand interessierte sich für die Übergabe. // Vitrinde bir tabela vardı: «Devren kiralık». Devirle kimse ilgilenmedi. // U izlogu je bio natpis: „Prodaje se radnja“. Niko se nije zainteresovao za prenos.', 'traspaso'),
      s('La clientela del bar es casi toda del barrio.', 'The bar’s clientele is almost all from the neighbourhood. // Die Kundschaft der Bar kommt fast nur aus dem Viertel. // Barın müşterileri neredeyse tamamen mahalleden. // Klijentela bara je skoro sva iz kvarta.', 'clientela'),
    ],
    rd: rd('The last night of the food market // Die letzte Nacht der Markthalle // Pazar halinin son gecesi // Posljednja noć pijace', 'news',
      'LA ÚLTIMA NOCHE DEL MERCADO DE ABASTOS\nCrónica ficticia. El mercado, la ciudad de Villaclara y las personas que aparecen son ficticios.\n\nA las ocho y media de la tarde, cuando Manolo baja por última vez la persiana de su frutería, el ruido metálico suena más fuerte que nunca. O quizá es que no hay otro ruido. En el Mercado de Abastos de Villaclara, que abrió sus puertas cuando los abuelos de casi todos los presentes eran niños, quedan esta noche cuatro puestos abiertos de los cuarenta que llegó a tener.\n\nHuele a naranja, a lejía y a despedida. Rosario, la de la pescadería, reparte entre los clientes lo que no ha vendido. «Para que no se tire», dice, aunque todos saben que no es por eso. Un niño, de la mano de su madre, pregunta por qué está todo el mundo tan callado. Nadie le contesta.\n\nEl ayuntamiento ha anunciado que el edificio será rehabilitado como espacio gastronómico. Según el proyecto, que puede consultarse en la web municipal, habrá restaurantes, una zona de degustación y algunos puestos de producto fresco. Los comerciantes que quedan han podido optar a un traspaso con condiciones especiales; solo uno, la carnicería de los hermanos Ibarra, ha aceptado. Los demás dicen que no les salen las cuentas.\n\n«No estoy en contra de que cambie», me explica Manolo mientras recoge las últimas cajas. «Las ciudades cambian. Lo que pasa es que aquí no venía la gente solo a comprar: venía a hablar». Su clientela, la mayoría vecinos mayores del barrio, tendrá que ir a partir del lunes a un supermercado que está a quince minutos andando. Cuesta arriba.\n\nA las nueve menos cuarto se apagan las luces del pasillo central. Alguien aplaude, tímidamente, y después aplauden todos. Manolo se encoge de hombros, sonríe y sale por la puerta lateral. No mira atrás. O eso es lo que me pareció ver.',
      null,
      [
        q('main_idea', '¿Qué cuenta la crónica?', ['El cierre del mercado y lo que significaba para comerciantes y vecinos.', 'La inauguración de un restaurante.', 'Una investigación sobre corrupción.'], 0),
        q('specific_information', '¿Qué se va a hacer con el edificio?', ['Rehabilitarlo como espacio gastronómico.', 'Derribarlo.', 'Convertirlo en un hotel.'], 0),
        q('mc_comprehension', '¿Qué rasgo de crónica es «Huele a naranja, a lejía y a despedida»?', ['Un detalle sensorial con una nota personal y metafórica.', 'Un dato estadístico.', 'Una cita textual de una fuente oficial.'], 0),
        q('true_false', 'Todos los comerciantes aceptaron el traspaso.', TF, 1),
        q('contextual_vocabulary', '«No les salen las cuentas» significa …', ['el negocio no les resulta rentable', 'no saben sumar', 'han perdido las facturas'], 0),
      ], [['lejía', 'bleach // Bleichmittel // çamaşır suyu // varikina'], ['encogerse de hombros', 'to shrug // mit den Schultern zucken // omuz silkmek // slegnuti ramenima'], ['cuesta arriba', 'uphill // bergauf // yokuş yukarı // uzbrdo']]),
    x: [
      K('word_categorization', [['verifiable fact // überprüfbare Tatsache // doğrulanabilir olgu // provjerljiva činjenica', ['El proyecto puede consultarse en la web municipal.', 'Quedan cuatro puestos abiertos.']], ['personal impression // persönlicher Eindruck // kişisel izlenim // lični dojam', ['Huele a despedida.', 'O eso es lo que me pareció ver.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('mc_comprehension', '¿Por qué usa el cronista la primera persona («me explica», «me pareció»)?', ['Porque la crónica permite la voz del testigo.', 'Porque es una noticia oficial.', 'Porque es un editorial.'], 0),
    ],
    xa: 'o0 t2',
  },
  3: {
    i: 'Listen to an interview with a (fictional) reporter who has covered armed conflicts. Words: la zona de conflicto, el testimonio, el rigor, imponerse una norma, desconfiar de. // Interview mit einer Kriegsreporterin. // Savaş muhabiriyle röportaj. // Intervju s ratnom reporterkom.',
    r: 'rigor tomar-partido neutralidad sobre-el-terreno cronica reportaje segunda-fuente',
    v: [
      v('zona de conflicto', 'noun', 'conflict zone // das Konfliktgebiet // çatışma bölgesi // zona sukoba', { id: 'zona-de-conflicto', g: 'f', pl: 'zonas de conflicto' }),
      n('testimonio', 'm', 'testimonios', 'testimony|account // das Zeugnis|die Aussage // tanıklık // svjedočanstvo'),
    ],
    s: [
      s('Muchos periodistas han perdido la vida en zonas de conflicto.', 'Many journalists have lost their lives in conflict zones. // Viele Journalisten haben in Konfliktgebieten ihr Leben verloren. // Birçok gazeteci çatışma bölgelerinde hayatını kaybetti. // Mnogi novinari su izgubili život u zonama sukoba.', 'zonas de conflicto'),
      s('Su testimonio fue clave para reconstruir los hechos.', 'Her testimony was key to reconstructing the events. // Ihre Aussage war entscheidend, um die Ereignisse zu rekonstruieren. // Tanıklığı olayları yeniden kurmak için kilit önemdeydi. // Njeno svjedočanstvo bilo je ključno za rekonstrukciju događaja.', 'testimonio'),
      s('El rigor es más importante que la rapidez.', 'Rigour is more important than speed. // Sorgfalt ist wichtiger als Schnelligkeit. // Titizlik hızdan daha önemli. // Preciznost je važnija od brzine.', 'rigor'),
    ],
    x: [
      C('extended_listening', '¿Se puede contar una guerra sin tomar partido, según Lorena?', ['La neutralidad absoluta no existe, pero sí el rigor y la honestidad.', 'Sí, es muy fácil.', 'No, por eso no hay que contarlas.'], 0, { a: A3 }),
      C('extended_listening', '¿Qué norma se impone?', ['No escribir nada que no haya visto o comprobado con dos fuentes.', 'No entrevistar nunca a víctimas.', 'Escribir siempre en primera persona.'], 0, { a: A3 }),
      C('extended_listening', '¿Qué le enseñó un editor?', ['Que si el hecho es terrible, no hacen falta adjetivos para decirlo.', 'Que hay que usar muchos adjetivos.', 'Que las crónicas deben ser cortas.'], 0, { a: A3 }),
      C('extended_listening', '¿Qué diferencia hay entre crónica y reportaje, según ella?', ['La crónica cuenta lo que vivió el periodista; el reportaje investiga un tema con más datos y voces.', 'No hay diferencia.', 'El reportaje es de opinión.'], 0, { a: A3 }),
      C('speaker_intention', '¿Qué quiere transmitir con «Ninguna exclusiva vale más que la seguridad de una persona»?', ['La prioridad ética de proteger a las fuentes.', 'Que no le gustan las exclusivas.', 'Que trabaja para la policía.'], 0, { a: A3 }),
    ],
    xa: 'l0 d1',
  },
  4: {
    i: 'Irony and understatement in columns: no es precisamente barato (it isn’t exactly cheap = it’s expensive), no es que sea un genio (he’s not exactly a genius), un pelín (a tiny bit, ironic for “very”), menudo / vaya + noun (Menudo día = What a (bad) day!), ironic praise (¡Qué puntual! to someone late). Litotes: negating the opposite (no está nada mal = it’s very good). // Ironie und Untertreibung. // İroni ve hafifletme. // Ironija i ublažavanje.',
    v: [
      n('ironía', 'f', 'ironías', 'irony // die Ironie // ironi // ironija', { id: 'ironia' }),
      aj('irónico', 'irónica', 'ironic // ironisch // ironik // ironičan', { id: 'ironico' }),
      v('un pelín', 'expression', 'a tiny bit (often ironic) // ein klein wenig // azıcık // malčice', { id: 'un-pelin', reg: 'informal', region: 'ES' }),
      v('no está nada mal', 'expression', 'it’s not bad at all (= it’s very good) // gar nicht schlecht // hiç fena değil // nije uopšte loše', { id: 'no-esta-nada-mal' }),
    ],
    s: [
      s('El nuevo estadio no es precisamente barato.', 'The new stadium isn’t exactly cheap. // Das neue Stadion ist nicht gerade billig. // Yeni stadyum pek de ucuz sayılmaz. // Novi stadion nije baš jeftin.', 'no es precisamente barato'),
      s('Lo dijo con mucha ironía, pero nadie se dio cuenta.', 'She said it with a lot of irony, but nobody noticed. // Sie sagte es mit viel Ironie, aber niemand merkte es. // Bunu çok ironik bir şekilde söyledi ama kimse fark etmedi. // Rekla je to s mnogo ironije, ali niko nije primijetio.', 'ironía'),
      s('Su tono irónico molestó a algunos lectores.', 'His ironic tone annoyed some readers. // Sein ironischer Ton ärgerte einige Leser. // İronik tonu bazı okurları rahatsız etti. // Njegov ironični ton zasmetao je nekim čitaocima.', 'irónico'),
      s('Llegas un pelín tarde: la reunión terminó hace una hora.', 'You’re a tiny bit late: the meeting ended an hour ago. // Du bist ein klein wenig spät: Die Sitzung endete vor einer Stunde. // Azıcık geç kaldın: toplantı bir saat önce bitti. // Malčice kasniš: sastanak je završio prije sat vremena.', 'un pelín', { reg: 'informal' }),
      s('Para ser su primera novela, no está nada mal.', 'For a first novel, it’s not bad at all. // Für einen ersten Roman ist er gar nicht schlecht. // İlk romanı için hiç fena değil. // Za prvi roman, nije uopšte loš.', 'no está nada mal'),
    ],
    g: gn('es-g-irony-understatement', 'Irony says the opposite or much less than what is meant; context and tone reveal it. Common forms: no es precisamente + positive adj. (= quite negative), no es que sea… (not exactly), un pelín / un poquito + adj. for a big problem, ¡Menudo / Vaya + noun! (exclamation that is often negative), ironic praise (¡Qué rápido! to someone slow). Litotes: no está nada mal, no es ninguna tontería. In columns, irony needs clear signals so that it is not taken literally. // Ironie und Litotes. // İroni ve litotes. // Ironija i litota.',
      [['El nuevo horario del tren no es precisamente cómodo: sale a las 5:40.', 'The new train timetable isn’t exactly convenient: it leaves at 5:40. // Der neue Zugfahrplan ist nicht gerade bequem: Er fährt um 5:40. // Trenin yeni saati pek rahat sayılmaz: 5.40’ta kalkıyor. // Novi red vožnje voza nije baš udoban: polazi u 5:40.']]),
    x: [
      C('mc_comprehension', '«No es precisamente un genio.» ¿Qué quiere decir?', ['Que no es muy inteligente.', 'Que es un genio.', 'Que es muy preciso.'], 0),
      C('mc_comprehension', 'Alguien llega dos horas tarde y le dicen: «¡Qué puntual!». ¿Qué figura es?', ['Ironía.', 'Hipérbole literal.', 'Anáfora.'], 0),
      I('sentence_transformation', 'Say it with understatement: “El hotel es carísimo.” → El hotel no es … // Untertreibung. // Hafifletme. // Ublažavanje.', 'El hotel no es precisamente barato.|El hotel no es lo que se dice barato.'),
    ],
    xa: 'o0 t2 d4',
  },
  5: {
    i: 'Read a (fictional) humorous opinion column about the siesta. Notice the ironic signals, the exaggeration and the serious point behind the humour. Words: el tópico (cliché), desmontar (to debunk), conciliar, el horario partido (split working day). // Eine ironische Kolumne. // İronik bir köşe yazısı. // Ironična kolumna.',
    r: 'siesta columna columnista ironia ironico',
    v: [
      n('tópico', 'm', 'tópicos', 'cliché|stereotype // das Klischee // klişe // klišej', { id: 'topico-cliche' }),
      vb('desmontar', 'desmonto,desmonta', 'to debunk|to dismantle // widerlegen|auseinandernehmen // çürütmek|sökmek // razbiti (mit)|demontirati', { id: 'desmontar-mito' }),
      v('horario partido', 'noun', 'split working day (with a long lunch break) // geteilte Arbeitszeit // bölünmüş mesai // podijeljeno radno vrijeme', { id: 'horario-partido', g: 'm', pl: 'horarios partidos', region: 'ES' }),
    ],
    s: [
      s('El tópico dice que en España todo el mundo duerme la siesta.', 'The cliché says that everybody in Spain takes a siesta. // Das Klischee sagt, dass in Spanien alle Siesta halten. // Klişeye göre İspanya’da herkes öğle uykusu uyur. // Klišej kaže da u Španiji svi spavaju siestu.', 'tópico'),
      s('El reportaje desmonta varios mitos sobre la alimentación.', 'The feature debunks several myths about nutrition. // Die Reportage widerlegt mehrere Ernährungsmythen. // Röportaj beslenmeyle ilgili birçok efsaneyi çürütüyor. // Reportaža razbija nekoliko mitova o ishrani.', 'desmonta'),
      s('Con horario partido, salgo de trabajar a las siete y media.', 'With a split working day, I finish work at half past seven. // Mit geteilter Arbeitszeit komme ich um halb acht aus der Arbeit. // Bölünmüş mesaiyle işten yedi buçukta çıkıyorum. // S podijeljenim radnim vremenom, izlazim s posla u pola osam.', 'horario partido'),
    ],
    rd: rd('In praise of the siesta we never sleep // Lob der Siesta, die wir nie halten // Hiç uyumadığımız öğle uykusuna övgü // Pohvala siesti koju nikad ne spavamo', 'essay',
      'ELOGIO DE LA SIESTA QUE NUNCA DORMIMOS\nColumna de opinión ficticia, firmada por Julio Arrieta (personaje ficticio).\n\nCada vez que viajo al extranjero, alguien me pregunta, con una mezcla de envidia y desprecio, si es verdad que en España dormimos la siesta todos los días. Yo siempre respondo que sí, por supuesto, que a las tres en punto suena una sirena en todo el país y nos tumbamos en el suelo de la oficina, del metro o del quirófano, según nos pille. Algunos se lo creen. No es que me sienta orgulloso, pero tampoco hago nada por desmentirlo.\n\nLa realidad, me temo, es un pelín menos pintoresca. Diversas encuestas publicadas en los últimos años sugieren que solo una minoría de la población duerme la siesta de forma habitual. La mayoría de mis conocidos, desde luego, no la duerme nunca. No por falta de ganas, sino de tiempo: con un horario partido, una hora larga de transporte y la cena a las diez, la siesta se ha convertido en algo así como el unicornio de la vida laboral española. Todos hemos oído hablar de ella; casi nadie la ha visto.\n\nLo curioso es que el tópico sobrevive precisamente porque es falso. Si de verdad durmiéramos la siesta, hablaríamos de ella con la misma indiferencia con que hablamos de lavarnos los dientes. Pero como no la dormimos, la defendemos con la pasión de quien defiende un paraíso perdido. «La siesta es cultura», dice mi cuñado, que trabaja en una empresa donde no le dejan ni salir a por un café.\n\nY sin embargo, detrás de la broma hay una pregunta seria. ¿Por qué seguimos organizando el día como si comer durara dos horas y la noche empezara a las once? No es precisamente un misterio que muchas personas en España duermen menos de lo recomendable. Quizá el debate no debería ser si la siesta es un vicio o una virtud, sino cuándo vamos a tener horarios que nos permitan, simplemente, dormir. De noche. Como el resto de Europa, que, por cierto, tampoco duerme la siesta y no parece echarla de menos.',
      null,
      [
        q('main_idea', '¿Cuál es el punto serio de la columna?', ['Que los horarios en España dificultan descansar y conciliar, más allá del tópico de la siesta.', 'Que la siesta debería ser obligatoria.', 'Que en España todo el mundo duerme la siesta.'], 0),
        q('specific_information', 'Según la columna, ¿por qué la mayoría no duerme la siesta?', ['Por falta de tiempo, no de ganas.', 'Porque es ilegal.', 'Porque no les gusta.'], 0),
        q('mc_comprehension', '¿Qué recurso usa el autor en el primer párrafo (la sirena a las tres)?', ['La ironía y la exageración.', 'Un dato estadístico.', 'Una cita de un experto.'], 0),
        q('true_false', 'El autor afirma que la siesta es un vicio y debe prohibirse.', TF, 1),
        q('contextual_vocabulary', '«El unicornio de la vida laboral» significa que la siesta …', ['es algo del que todos hablan pero casi nadie tiene', 'es muy bonita', 'es un animal'], 0),
      ], [['quirófano', 'operating theatre // OP-Saal // ameliyathane // operaciona sala'], ['según nos pille', 'wherever we happen to be // je nachdem, wo wir gerade sind // nerede yakalanırsak // gdje nas zatekne'], ['pintoresco', 'picturesque // malerisch // pitoresk // slikovit']]),
    x: [
      K('word_categorization', [['ironic or exaggerated // ironisch oder übertrieben // ironik ya da abartılı // ironično ili pretjerano', ['suena una sirena en todo el país', 'el unicornio de la vida laboral']], ['serious statement // ernsthafte Aussage // ciddi ifade // ozbiljna tvrdnja', ['solo una minoría duerme la siesta habitualmente', 'muchas personas duermen menos de lo recomendable']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('mc_comprehension', '«La realidad es un pelín menos pintoresca.» ¿Qué recurso es?', ['Atenuación irónica: la realidad es mucho menos pintoresca.', 'Hipérbole.', 'Pregunta retórica.'], 0),
    ],
    xa: 'o0',
  },
  6: {
    i: 'Information or opinion? Markers of subjectivity: evaluative adjectives (lamentable, brillante), adverbs (afortunadamente, lamentablemente, por desgracia), modal verbs and expressions (debería, es inadmisible que…), first person (creo, a mi juicio), exclamations and rhetorical questions, ironic quotation marks (los «expertos»). News should minimise them; opinion uses them openly. // Information oder Meinung? // Bilgi mi görüş mü? // Informacija ili mišljenje?',
    r: 'inadmisible subjetividad objetividad lamentablemente a-mi-juicio',
    v: [
      v('comillas irónicas', 'noun', 'scare quotes // ironische Anführungszeichen // ironik tırnak // ironični navodnici', { id: 'comillas-ironicas', g: 'f', pl: '-' }),
    ],
    s: [
      s('Es inadmisible que los vecinos no fueran avisados a tiempo.', 'It is unacceptable that residents weren’t warned in time. // Es ist inakzeptabel, dass die Anwohner nicht rechtzeitig gewarnt wurden. // Komşuların zamanında uyarılmaması kabul edilemez. // Nedopustivo je da stanari nisu na vrijeme upozoreni.', 'inadmisible'),
      s('Escribió «expertos» entre comillas irónicas.', 'He wrote “experts” in scare quotes. // Er schrieb „Experten“ in ironischen Anführungszeichen. // «Uzmanlar» kelimesini ironik tırnak içinde yazdı. // Napisao je „stručnjaci“ u ironičnim navodnicima.', 'comillas irónicas'),
    ],
    g: gn('es-g-journalistic-style', 'Subjectivity markers: evaluative adjectives and adverbs (lamentable, afortunadamente), modality (debería, es necesario que, es inadmisible que + subjunctive), first person (creo, a mi juicio), exclamations, rhetorical questions, scare quotes. Objective news uses attribution (según…, declaró…), precise data and neutral verbs. Hedging (al parecer, podría) is not opinion: it signals uncertainty. // Subjektivitätsmarker. // Öznellik belirteçleri. // Markeri subjektivnosti.',
      [['Afortunadamente, nadie resultó herido. (opinión) / No se registraron heridos. (información)', 'Fortunately, nobody was hurt. (opinion) / No injuries were recorded. (information) // Glücklicherweise wurde niemand verletzt. (Meinung) / Es gab keine Verletzten. (Information) // Neyse ki kimse yaralanmadı. (görüş) / Yaralı kaydedilmedi. (bilgi) // Srećom, niko nije povrijeđen. (mišljenje) / Nije bilo povrijeđenih. (informacija)']]),
    x: [
      K('word_categorization', [['opinion // Meinung // görüş // mišljenje', ['Lamentablemente, el pleno rechazó la propuesta.', 'Es inadmisible que se cierre el centro.', 'Los «expertos» volvieron a fallar.']], ['information // Information // bilgi // informacija', ['El pleno rechazó la propuesta por doce votos a nueve.', 'El centro cerrará el 1 de julio, según el ayuntamiento.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      W('text_correction', 'Rewrite this sentence as neutral information (one sentence): “El desastroso concejal, como siempre, volvió a meter la pata con su ridícula propuesta.” // Neutral formulieren. // Nesnel yazın. // Neutralno formulišite.', 10, 40, 'El concejal presentó una propuesta que fue rechazada por el pleno.', ['no evaluative adjectives // keine wertenden Adjektive // değerlendirici sıfat yok // bez vrednujućih pridjeva', 'neutral verb // neutrales Verb // nötr fiil // neutralan glagol'], { src: 'El desastroso concejal, como siempre, volvió a meter la pata con su ridícula propuesta.', rubric: ['formality', 'task'] }),
    ],
    xa: 'o0 t1',
  },
  7: {
    i: 'Dialogue: a freelance journalist pitches a feature to an editor. Words: dar para (to be enough material for), el ángulo (angle), las voces (people interviewed), el encargo, la extensión (length). // Ein Thema vorschlagen. // Bir konu önermek. // Predlaganje teme.',
    r: 'reportaje enfoque encargo sobre-el-terreno testimonio',
    v: [
      v('dar para', 'expression', 'to be enough (material) for // genug hergeben für // … için yeterli olmak // biti dovoljno za', { id: 'dar-para' }),
      n('ángulo', 'm', 'ángulos', 'angle (of a story) // der Blickwinkel // açı|bakış açısı // ugao|perspektiva', { id: 'angulo-enfoque' }),
      n('extensión', 'f', 'extensiones', 'length (of a text) // die Länge|der Umfang // uzunluk // dužina|obim', { id: 'extension-texto' }),
    ],
    s: [
      s('Esta historia da para un reportaje de cuatro páginas.', 'This story is enough for a four-page feature. // Diese Geschichte gibt eine vierseitige Reportage her. // Bu hikâye dört sayfalık bir röportaja yeter. // Ova priča je dovoljna za reportažu od četiri strane.', 'da para'),
      s('Necesitamos un ángulo nuevo: el tema ya se ha tratado mucho.', 'We need a new angle: the topic has already been covered a lot. // Wir brauchen einen neuen Blickwinkel: Das Thema wurde schon oft behandelt. // Yeni bir açı lazım: konu çok işlendi. // Treba nam novi ugao: tema je već mnogo obrađivana.', 'ángulo'),
      s('¿Qué extensión debe tener el artículo?', 'How long should the article be? // Wie lang soll der Artikel sein? // Makale ne uzunlukta olmalı? // Koje dužine treba biti članak?', 'extensión'),
    ],
    d: dl('This could be a feature // Daraus kann man eine Reportage machen // Bundan bir röportaj çıkar // Od ovoga može biti reportaža', 'Mateo, a freelance journalist, pitches an idea to Elisa, editor of a (fictional) magazine. (Fictional characters.) // Mateo schlägt Elisa ein Thema vor. (Fiktiv.) // Mateo, Elisa’ya bir konu öneriyor. (Kurgusal.) // Mateo predlaže Elisi temu. (Izmišljeno.)', [
      ['Mateo', 'Elisa, tengo una idea. ¿Sabes que en la comarca del Arce quedan tres pueblos sin ninguna tienda?', 'Elisa, I have an idea. Did you know that in the Arce area there are three villages without a single shop? // Elisa, ich habe eine Idee. Weißt du, dass es im Arce-Gebiet drei Dörfer ohne einen einzigen Laden gibt? // Elisa, bir fikrim var. Arce bölgesinde hiç dükkânı olmayan üç köy kaldığını biliyor muydun? // Elisa, imam ideju. Znaš li da u području Arce postoje tri sela bez ijedne prodavnice?'],
      ['Elisa', 'El tema de la despoblación ya lo hemos tratado mucho. ¿Qué ángulo tienes?', 'We’ve already covered depopulation a lot. What angle do you have? // Das Thema Landflucht haben wir schon oft behandelt. Welchen Blickwinkel hast du? // Nüfus kaybı konusunu çok işledik. Senin açın ne? // Temu depopulacije smo već mnogo obrađivali. Koji ugao imaš?'],
      ['Mateo', 'El de la furgoneta. Hay una tendera que recorre los tres pueblos dos veces por semana con una tienda ambulante. Quiero pasar una semana con ella.', 'The van. There’s a shopkeeper who drives round the three villages twice a week with a mobile shop. I want to spend a week with her. // Den Lieferwagen. Es gibt eine Händlerin, die zweimal pro Woche mit einem mobilen Laden die drei Dörfer abfährt. Ich will eine Woche mit ihr verbringen. // Minibüs açısı. Haftada iki kez seyyar dükkânla üç köyü dolaşan bir esnaf kadın var. Onunla bir hafta geçirmek istiyorum. // Ugao kombija. Postoji prodavačica koja dvaput sedmično obilazi tri sela s pokretnom prodavnicom. Želim provesti sedmicu s njom.'],
      ['Elisa', 'Eso me gusta más. ¿Da para un reportaje o es una crónica?', 'I like that better. Is it enough for a feature or is it a crónica? // Das gefällt mir besser. Reicht das für eine Reportage oder ist es eine Chronik? // Bu daha çok hoşuma gitti. Röportaja yeter mi yoksa bir olay yazısı mı? // To mi se više sviđa. Je li to dovoljno za reportažu ili je hronika?'],
      ['Mateo', 'Las dos cosas. La semana con ella sería la columna vertebral, y luego añadiría datos sobre comercio rural y otras voces: el alcalde, una experta en desarrollo rural, los vecinos.', 'Both. The week with her would be the backbone, and then I’d add data on rural commerce and other voices: the mayor, an expert in rural development, the residents. // Beides. Die Woche mit ihr wäre das Rückgrat, dazu Daten zum ländlichen Handel und weitere Stimmen: der Bürgermeister, eine Expertin für ländliche Entwicklung, die Bewohner. // İkisi de. Onunla geçen hafta omurga olur, sonra kırsal ticaret verileri ve başka sesler eklerim: belediye başkanı, kırsal kalkınma uzmanı bir kadın, köylüler. // Oboje. Sedmica s njom bila bi okosnica, a onda bih dodao podatke o seoskoj trgovini i druge glasove: gradonačelnika, stručnjakinju za ruralni razvoj, stanovnike.'],
      ['Elisa', 'De acuerdo. Te hago el encargo: unas tres mil palabras y fotos. Eso sí, los datos, contrastados; y si alguien no quiere salir con nombre, lo respetas.', 'Agreed. I’ll commission it: about three thousand words and photos. But the data must be checked; and if someone doesn’t want to appear by name, you respect that. // Einverstanden. Ich gebe es in Auftrag: etwa dreitausend Wörter und Fotos. Aber die Daten geprüft; und wenn jemand nicht namentlich erscheinen will, respektierst du das. // Tamam. Sipariş veriyorum: yaklaşık üç bin kelime ve fotoğraf. Yalnız veriler doğrulanmış olsun; adıyla çıkmak istemeyene saygı göster. // Dogovoreno. Naručujem: oko tri hiljade riječi i fotografije. Ali podaci provjereni; i ako neko ne želi da se pojavi s imenom, to poštuješ.'],
      ['Mateo', 'Por supuesto. Te mando un guion la semana que viene.', 'Of course. I’ll send you an outline next week. // Natürlich. Ich schicke dir nächste Woche ein Konzept. // Tabii ki. Gelecek hafta sana bir taslak gönderirim. // Naravno. Poslat ću ti nacrt sljedeće sedmice.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Por qué duda Elisa al principio?', ['Porque el tema de la despoblación ya se ha tratado mucho.', 'Porque no conoce la comarca.', 'Porque no tiene presupuesto.'], 0),
      C('dialogue_comprehension', '¿Cuál es el ángulo de Mateo?', ['Acompañar una semana a una tendera con una tienda ambulante.', 'Entrevistar al presidente del Gobierno.', 'Analizar solo estadísticas.'], 0),
      C('dialogue_comprehension', '¿Qué condiciones pone Elisa?', ['Datos contrastados y respetar el anonimato de quien lo pida.', 'Publicarlo mañana.', 'Escribirlo sin fotos.'], 0),
    ],
    xa: 'd0 r1',
  },
  8: {
    i: 'Speaking: interview someone. Prepare open questions (¿Cómo…? ¿Qué supuso para usted…? ¿Podría contarnos…?), ask follow-up questions (repreguntar: ¿Qué quiere decir con…?, ¿Por ejemplo?), listen and let silences work, and close (¿Hay algo que quiera añadir?). Words: la pregunta abierta / cerrada, repreguntar. // Ein Interview führen. // Röportaj yapmak. // Voditi intervju.',
    r: 'entrevista entrevistado entrevistador testimonio',
    v: [
      v('pregunta abierta', 'noun', 'open question // die offene Frage // açık uçlu soru // otvoreno pitanje', { id: 'pregunta-abierta', g: 'f', pl: 'preguntas abiertas' }),
      v('pregunta cerrada', 'noun', 'closed (yes/no) question // die geschlossene Frage // kapalı uçlu soru // zatvoreno pitanje', { id: 'pregunta-cerrada', g: 'f', pl: 'preguntas cerradas' }),
      vb('repreguntar', 'repregunto,repregunta', 'to ask a follow-up question // nachfragen // ek soru sormak // postaviti potpitanje'),
    ],
    s: [
      s('Con preguntas abiertas, el entrevistado se explica mejor.', 'With open questions, the interviewee explains himself better. // Mit offenen Fragen erklärt sich der Befragte besser. // Açık uçlu sorularla görüşülen kişi kendini daha iyi anlatır. // S otvorenim pitanjima, sagovornik se bolje objasni.', 'preguntas abiertas'),
      s('Una pregunta cerrada solo admite sí o no.', 'A closed question only allows yes or no. // Eine geschlossene Frage lässt nur Ja oder Nein zu. // Kapalı uçlu soru yalnızca evet ya da hayır kabul eder. // Zatvoreno pitanje dopušta samo da ili ne.', 'pregunta cerrada'),
      s('Cuando la respuesta es vaga, hay que repreguntar.', 'When the answer is vague, you have to ask a follow-up question. // Wenn die Antwort vage ist, muss man nachfragen. // Cevap belirsizse ek soru sormak gerekir. // Kad je odgovor nejasan, treba postaviti potpitanje.', 'repreguntar'),
    ],
    x: [
      R('interactive_conversation', 'Interview the (fictional) mobile shopkeeper from the dialogue. Ask open questions and at least one follow-up. // Interviewe die Händlerin. // Esnaf kadınla röportaj yapın. // Intervjuišite prodavačicu.', [
        ['Tú', '¿Podría contarnos cómo empezó con la tienda ambulante?', true],
        ['Tendera', 'Pues fue casi por casualidad. Cerró la última tienda del pueblo de mi madre y pensé que alguien tenía que hacer algo.', 'Well, it was almost by chance. The last shop in my mother’s village closed and I thought someone had to do something. // Das war fast Zufall. Der letzte Laden im Dorf meiner Mutter machte zu, und ich dachte, jemand muss etwas tun. // Neredeyse tesadüftü. Annemin köyündeki son dükkân kapandı, biri bir şey yapmalı diye düşündüm. // Bilo je skoro slučajno. Zatvorila se posljednja prodavnica u selu moje majke i pomislila sam da neko mora nešto uraditi.'],
        ['Tú', '¿Qué quiere decir con «alguien tenía que hacer algo»?', true],
        ['Tendera', 'Que hay gente mayor que no conduce. Sin la furgoneta, no tendrían ni pan fresco.', 'That there are older people who don’t drive. Without the van, they wouldn’t even have fresh bread. // Dass es ältere Menschen gibt, die nicht Auto fahren. Ohne den Wagen hätten sie nicht einmal frisches Brot. // Araba kullanmayan yaşlılar var. Minibüs olmasa taze ekmekleri bile olmazdı. // Da ima starijih ljudi koji ne voze. Bez kombija, ne bi imali ni svjež hljeb.'],
        ['Tú', '¿Hay algo que quiera añadir?', true],
      ]),
      K('word_categorization', [['open question // offene Frage // açık uçlu soru // otvoreno pitanje', ['¿Cómo vivió aquel momento?', '¿Qué supuso para usted el cierre?']], ['closed question // geschlossene Frage // kapalı uçlu soru // zatvoreno pitanje', ['¿Le gusta su trabajo?', '¿Vive usted aquí?']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'r0 r2',
  },
  9: {
    i: 'Writing: an opinion column with your own voice. Choose an everyday topic, defend a clear thesis, use irony or understatement at least twice (with clear signals), include one serious argument and a memorable ending. // Eine Kolumne schreiben. // Bir köşe yazısı yazmak. // Napisati kolumnu.',
    r: 'columna columnista ironia no-esta-nada-mal topico-cliche subjetividad',
    s: [
      s('No es que odie los lunes; es que los lunes me odian a mí.', 'It’s not that I hate Mondays; it’s that Mondays hate me. // Nicht, dass ich Montage hasse; die Montage hassen mich. // Pazartesilerden nefret ettiğimden değil; pazartesiler benden nefret ediyor. // Nije da ja mrzim ponedjeljke; nego ponedjeljci mrze mene.', 'No es que odie'),
    ],
    x: [
      W('argument', 'Write an opinion column (200–250 words) on an everyday topic (queues, noisy neighbours, group chats, meetings that could have been an email…). Use irony or understatement at least twice, one serious argument, and a strong ending. Give it a title. // Schreibe eine Kolumne. // Bir köşe yazısı yazın. // Napišite kolumnu.', 200, 250, 'EL GRUPO DE WHATSAPP DE LOS PADRES\n\nNo es que tenga nada en contra de los grupos de mensajería. Al contrario: gracias al grupo de padres de la clase de mi hija sé que el jueves hay excursión, que el viernes no hay excursión, que el jueves tampoco había excursión y que alguien ha perdido una bufanda azul. En una sola tarde. Ciento cuarenta y tres mensajes.\n\nEl grupo nació con un propósito noble: organizarnos. Y hay que reconocer que organizar, organiza. Lo que no está tan claro es qué. Entre los avisos importantes se cuelan felicitaciones de cumpleaños, fotos de gatos, audios de cuatro minutos y, de vez en cuando, una discusión sobre los deberes que no es precisamente un ejemplo de diálogo.\n\nY sin embargo, detrás de la broma hay algo serio. Muchos padres sienten que, si no leen cada mensaje, se pierden algo esencial, y esa sensación de estar siempre disponibles cansa más de lo que parece. Quizá el problema no sea la herramienta, sino la falta de normas: un grupo solo para avisos, otro para charlar, y el derecho a silenciar ambos sin sentirse culpable.\n\nMientras tanto, si alguien ha visto una bufanda azul, que no me lo diga por el grupo. Por favor.', ['clear thesis // klare These // net tez // jasna teza', 'irony or understatement twice // zweimal Ironie oder Untertreibung // iki kez ironi ya da hafifletme // dvaput ironija ili ublažavanje', 'serious argument // ernsthaftes Argument // ciddi argüman // ozbiljan argument', 'memorable ending // einprägsames Ende // akılda kalan son // upečatljiv kraj'], { rubric: ['coherence', 'vocabulary', 'task', 'structure'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: journalistic genres, the crónica, reporting from conflict zones, irony and understatement, subjectivity markers and interviews. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('La crónica no es precisamente breve, pero se lee de un tirón.', 'The crónica isn’t exactly short, but you read it in one go. // Die Chronik ist nicht gerade kurz, aber man liest sie in einem Zug. // Olay yazısı pek kısa sayılmaz ama bir solukta okunuyor. // Hronika nije baš kratka, ali se čita u dahu.', 'no es precisamente breve'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('mc_comprehension', '«No está nada mal tu propuesta.» ¿Qué opina el hablante?', ['Que la propuesta es buena.', 'Que es mala.', 'Que no la ha leído.'], 0),
      C('vocabulary_in_context', 'El periódico publicó una ___ firmada por una catedrática invitada.', ['tribuna', 'entradilla', 'clientela'], 0),
      M('definition_matching', [['bajar la persiana', 'cerrar un negocio'], ['repreguntar', 'hacer una pregunta sobre la respuesta anterior'], ['tópico', 'idea repetida y simplificada'], ['ángulo', 'enfoque particular de un tema']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
