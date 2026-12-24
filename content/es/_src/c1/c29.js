const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const ID = (t, tr, id, o) => v(t, 'expression', tr, Object.assign({ id, reg: 'colloquial' }, o || {}));
const A5 = 'Conversación grabada para el curso entre dos compañeros de piso, Irene y Mario (personajes ficticios). — Irene: Mario, ¿qué te pasa? Tienes una cara… Mario: Nada, que el nuevo jefe me tiene frito. Hoy me ha vuelto a cambiar el proyecto a última hora. Irene: ¿Otra vez? Ese hombre le busca tres pies al gato a todo. Mario: Y lo peor es que no da su brazo a torcer. Le expliqué que así no llegábamos al plazo y se hizo el sueco, como si no me hubiera oído. Irene: Pues habla con tu jefa de departamento. Tú tienes mano izquierda, seguro que sabes plantearlo sin que parezca una queja. Mario: Ya, pero no quiero quedar como el que siempre protesta. Además, la última vez que dije algo metí la pata y me puse como un tomate delante de todos. Irene: Bueno, eso fue hace meses. No le des más vueltas. Mira, mañana te pones las pilas, preparas los datos y se lo cuentas con calma. Y si no te hace caso, por lo menos lo has intentado. Mario: Tienes razón. Es que estoy hecho polvo. Esta semana no he pegado ojo. Irene: Pues hoy, nada de trabajo. Pedimos algo de cenar, vemos una película y mañana será otro día. Mario: Hecho. Pero invito yo, que te he dado la lata toda la tarde.';

module.exports = {
  1: {
    i: 'Idioms with the body: tener mano izquierda (to be tactful), no dar su brazo a torcer (not to give in), estar hasta las narices (to be fed up, colloquial), poner los pelos de punta (to make one’s hair stand on end), con el corazón en un puño (with one’s heart in one’s mouth), ser uña y carne (to be inseparable), costar un ojo de la cara. Revise: tomar el pelo, no tener pelos en la lengua, echar una mano, hablar por los codos, meter la pata. // Redewendungen mit Körperteilen. // Vücutla ilgili deyimler. // Idiomi s dijelovima tijela.',
    r: 'tomar-el-pelo no-tener-pelos-en-la-lengua echar-una-mano hablar-por-los-codos meter-la-pata costar-un-ojo-de-la-cara',
    v: [
      ID('tener mano izquierda', 'to be tactful|to have a light touch // Fingerspitzengefühl haben // nazik ve becerikli olmak // imati takta', 'tener-mano-izquierda', { reg: undefined }),
      ID('no dar su brazo a torcer', 'not to give in|to stick to one’s guns // nicht nachgeben // inadından vazgeçmemek // ne popustiti', 'no-dar-su-brazo-a-torcer'),
      ID('estar hasta las narices', 'to be fed up // die Nase voll haben // bıkmak|burnundan gelmek // biti sit do grla', 'estar-hasta-las-narices'),
      ID('poner los pelos de punta', 'to make one’s hair stand on end // die Haare zu Berge stehen lassen // tüylerini diken diken etmek // naježiti', 'poner-los-pelos-de-punta'),
      ID('con el corazón en un puño', 'with one’s heart in one’s mouth // mit klopfendem Herzen // yüreği ağzında // sa srcem u petama', 'con-el-corazon-en-un-puno'),
      ID('ser uña y carne', 'to be inseparable // ein Herz und eine Seele sein // ayrılmaz ikili olmak // biti nerazdvojni', 'ser-una-y-carne'),
    ],
    s: [
      s('Para tratar con clientes difíciles hay que tener mano izquierda.', 'To deal with difficult clients you need tact. // Mit schwierigen Kunden braucht man Fingerspitzengefühl. // Zor müşterilerle uğraşmak için nazik ve becerikli olmak gerekir. // Za rad s teškim klijentima treba imati takta.', 'tener mano izquierda'),
      s('Sabe que se ha equivocado, pero no da su brazo a torcer.', 'He knows he’s wrong, but he won’t give in. // Er weiß, dass er sich geirrt hat, gibt aber nicht nach. // Yanıldığını biliyor ama inadından vazgeçmiyor. // Zna da je pogriješio, ali ne popušta.', 'no da su brazo a torcer'),
      s('Estoy hasta las narices de tanto ruido.', 'I’m fed up with so much noise. // Ich habe die Nase voll von dem ganzen Lärm. // Bu kadar gürültüden bıktım. // Sita sam do grla tolike buke.', 'hasta las narices', { reg: 'colloquial' }),
      s('Esa película de miedo me puso los pelos de punta.', 'That horror film made my hair stand on end. // Bei diesem Horrorfilm standen mir die Haare zu Berge. // O korku filmi tüylerimi diken diken etti. // Taj horor film me naježio.', 'puso los pelos de punta'),
      s('Esperamos los resultados con el corazón en un puño.', 'We waited for the results with our hearts in our mouths. // Wir warteten mit klopfendem Herzen auf die Ergebnisse. // Sonuçları yüreğimiz ağzımızda bekledik. // Čekali smo rezultate sa srcem u petama.', 'con el corazón en un puño'),
      s('Mi hermana y su mejor amiga son uña y carne.', 'My sister and her best friend are inseparable. // Meine Schwester und ihre beste Freundin sind ein Herz und eine Seele. // Kız kardeşim ve en iyi arkadaşı ayrılmaz ikili. // Moja sestra i njena najbolja prijateljica su nerazdvojne.', 'uña y carne'),
    ],
    x: [
      M('definition_matching', [['tener mano izquierda', 'saber tratar a la gente con tacto'], ['no dar su brazo a torcer', 'no ceder'], ['ser uña y carne', 'estar siempre juntos, muy unidos'], ['poner los pelos de punta', 'dar mucho miedo']], { i: MT }),
      C('vocabulary_in_context', 'Siempre dice lo que piensa: no tiene ___ en la lengua.', ['pelos', 'manos', 'ojos'], 0),
      C('multiple_choice_translation', '“She’s very tactful with her team.” // Sie hat viel Fingerspitzengefühl mit ihrem Team. // Ekibine karşı çok nazik ve becerikli. // Ima mnogo takta sa svojim timom.', ['Tiene mucha mano izquierda con su equipo.', 'Tiene mucha mano derecha con su equipo.', 'Tiene mucho pelo con su equipo.'], 0),
    ],
    xa: 'o0 t1 d4',
  },
  2: {
    i: 'Idioms with animals: ser un gallina (to be a coward, colloquial), estar como una cabra (to be crazy, jokingly), ser la oveja negra, dar gato por liebre (to con someone), ser un pez gordo (a big shot), ver las orejas al lobo (to sense the danger coming), hacerse el sueco (to play dumb — no animal, but common!). Revise: ser un lince, estar como pez en el agua, buscarle tres pies al gato, llevarse como el perro y el gato, pagar el pato. // Redewendungen mit Tieren. // Hayvanlarla ilgili deyimler. // Idiomi sa životinjama.',
    r: 'ser-un-lince estar-como-pez-en-el-agua buscarle-tres-pies-al-gato llevarse-como-el-perro-y-el-gato pagar-el-pato',
    v: [
      ID('ser un gallina', 'to be a chicken (coward) // ein Angsthase sein // korkak olmak // biti kukavica', 'ser-un-gallina'),
      ID('estar como una cabra', 'to be nuts (jokingly) // nicht ganz dicht sein // kafayı yemiş olmak (şakayla) // biti lud (u šali)', 'estar-como-una-cabra'),
      ID('ser la oveja negra', 'to be the black sheep // das schwarze Schaf sein // yüz karası olmak // biti crna ovca', 'ser-la-oveja-negra', { reg: undefined }),
      ID('dar gato por liebre', 'to con someone (sell something inferior) // jemanden übers Ohr hauen // birini kazıklamak // podvaliti', 'dar-gato-por-liebre'),
      ID('ser un pez gordo', 'to be a big shot // ein hohes Tier sein // büyük balık olmak // biti velika zvjerka', 'ser-un-pez-gordo'),
      ID('verle las orejas al lobo', 'to see the danger coming // die Gefahr erkennen // tehlikeyi sezmek // nanjušiti opasnost', 'verle-las-orejas-al-lobo'),
      ID('hacerse el sueco', 'to play dumb // sich dumm stellen // duymazdan gelmek // praviti se lud', 'hacerse-el-sueco'),
    ],
    s: [
      s('No seas gallina y salta al agua.', 'Don’t be a chicken and jump into the water. // Sei kein Angsthase und spring ins Wasser. // Korkak olma da suya atla. // Ne budi kukavica, skoči u vodu.', 'gallina', { reg: 'colloquial' }),
      s('Mi tío está como una cabra: quiere cruzar el Atlántico en velero.', 'My uncle is nuts: he wants to cross the Atlantic in a sailboat. // Mein Onkel ist nicht ganz dicht: Er will mit dem Segelboot über den Atlantik. // Amcam kafayı yemiş: yelkenliyle Atlantik’i geçmek istiyor. // Moj ujak je lud: hoće jedrilicom preći Atlantik.', 'como una cabra', { reg: 'colloquial' }),
      s('Siempre fui la oveja negra de la familia: la única que no estudió Derecho.', 'I was always the black sheep of the family: the only one who didn’t study law. // Ich war immer das schwarze Schaf der Familie: die Einzige, die nicht Jura studierte. // Ailenin hep yüz karasıydım: hukuk okumayan tek kişi. // Uvijek sam bila crna ovca porodice: jedina koja nije studirala pravo.', 'oveja negra'),
      s('Compré un reloj de marca por internet y me dieron gato por liebre.', 'I bought a brand-name watch online and they conned me. // Ich kaufte online eine Markenuhr und wurde übers Ohr gehauen. // İnternetten markalı bir saat aldım ve beni kazıkladılar. // Kupio sam markirani sat preko interneta i podvalili su mi.', 'gato por liebre', { reg: 'colloquial' }),
      s('En la cena había varios peces gordos del sector.', 'At the dinner there were several big shots from the sector. // Beim Abendessen waren mehrere hohe Tiere der Branche. // Yemekte sektörün birkaç büyük balığı vardı. // Na večeri je bilo nekoliko velikih zvjerki iz sektora.', 'peces gordos', { reg: 'colloquial' }),
      s('Cuando vio las orejas al lobo, empezó a ahorrar.', 'When he saw the danger coming, he started saving. // Als er die Gefahr erkannte, begann er zu sparen. // Tehlikeyi sezince para biriktirmeye başladı. // Kad je nanjušio opasnost, počeo je štedjeti.', 'vio las orejas al lobo', { reg: 'colloquial' }),
      s('Le pregunté por el dinero y se hizo el sueco.', 'I asked him about the money and he played dumb. // Ich fragte ihn nach dem Geld, und er stellte sich dumm. // Ona parayı sordum, duymazdan geldi. // Pitao sam ga za novac, a on se pravio lud.', 'se hizo el sueco', { reg: 'colloquial' }),
    ],
    x: [
      M('definition_matching', [['dar gato por liebre', 'engañar dando algo de menor calidad'], ['hacerse el sueco', 'fingir que no se entiende o no se oye'], ['ser un pez gordo', 'ser una persona importante o poderosa'], ['verle las orejas al lobo', 'darse cuenta de un peligro cercano']], { i: MT }),
      K('word_categorization', [['positive // positiv // olumlu // pozitivno', ['ser un lince', 'estar como pez en el agua']], ['negative or critical // negativ // olumsuz // negativno', ['ser un gallina', 'dar gato por liebre', 'hacerse el sueco']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('vocabulary_in_context', 'Mis hermanos se llevan como el perro y el ___: siempre discuten.', ['gato', 'lobo', 'pez'], 0),
    ],
    xa: 'o0 t3 d6',
  },
  3: {
    i: 'Using idioms naturally: conjugate the verb and adapt pronouns (Me tomaste el pelo; Le dieron gato por liebre), but keep the rest fixed; some are only negative (no pegar ojo, no dar su brazo a torcer); watch the register (most are colloquial: avoid them in essays and formal emails); do not translate word for word from your language; one idiom per sentence is enough. // Redewendungen natürlich verwenden. // Deyimleri doğal kullanmak. // Prirodna upotreba idioma.',
    r: 'tomar-el-pelo no-pegar-ojo meter-la-pata',
    s: [
      s('Nos estuvieron tomando el pelo toda la tarde.', 'They were pulling our leg all afternoon. // Sie haben uns den ganzen Nachmittag auf den Arm genommen. // Bütün öğleden sonra bizimle dalga geçtiler. // Cijelo popodne su nas zafrkavali.', 'tomando el pelo'),
      s('Anoche no pegué ojo por el calor.', 'Last night I didn’t sleep a wink because of the heat. // Letzte Nacht habe ich wegen der Hitze kein Auge zugetan. // Dün gece sıcaktan gözümü kırpmadım. // Sinoć nisam oka sklopio zbog vrućine.', 'no pegué ojo'),
    ],
    g: gn('es-g-idioms-c1', 'Grammar of idioms: the verb is conjugated (metí / meterás la pata), object and reflexive pronouns change (Me / Te / Nos tomaron el pelo), possessives agree with the subject (No dio su brazo a torcer; No dimos nuestro brazo a torcer), but the nouns and their number are fixed (*tomar los pelos, *meter las patas is only possible jokingly). Some idioms only work in the negative (no pegar ojo, no tener ni idea, no dar su brazo a torcer). Register: idioms are mostly colloquial; in formal writing use neutral equivalents (ser muy fácil instead of ser pan comido; equivocarse instead of meter la pata). // Grammatik der Redewendungen. // Deyimlerin dilbilgisi. // Gramatika idioma.',
      [['La ministra no dio su brazo a torcer. → (formal) La ministra mantuvo su postura.', 'The minister did not give in. → The minister maintained her position. // Die Ministerin gab nicht nach. → Die Ministerin blieb bei ihrer Position. // Bakan geri adım atmadı. → Bakan tutumunu korudu. // Ministrica nije popustila. → Ministrica je ostala pri svom stavu.']]),
    x: [
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Al final no dimos nuestro brazo a torcer.', 'Al final no dimos su brazo a torcer.', 'Al final no dimos nuestros brazos a torcer.'], 0),
      K('word_categorization', [['colloquial // umgangssprachlich // günlük dil // kolokvijalno', ['ser pan comido', 'meter la pata', 'estar hasta las narices']], ['neutral equivalent // neutral // tarafsız karşılık // neutralni ekvivalent', ['ser muy fácil', 'equivocarse', 'estar harto']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      W('text_correction', 'This sentence is from a formal report. Rewrite it in a neutral register: “El nuevo sistema es pan comido, pero el proveedor nos dio gato por liebre con el mantenimiento.” // Neutral formulieren. // Tarafsız yazın. // Neutralno formulišite.', 10, 40, 'El nuevo sistema es muy sencillo de utilizar, pero el servicio de mantenimiento del proveedor no ha cumplido lo acordado.', ['no idioms // keine Redewendungen // deyim yok // bez idioma', 'formal register // formell // resmî üslup // formalni registar'], { rubric: ['formality', 'task'] }),
    ],
    xa: 'o0 t1',
  },
  4: {
    i: 'Read an article on where some Spanish idioms come from. Many explanations are popular stories rather than documented facts — the text says so. Words: la locución, el origen incierto, la leyenda, la muralla, el mesonero. // Woher Redewendungen kommen. // Deyimlerin kökeni. // Porijeklo idioma.',
    r: 'pagar-el-pato dar-gato-por-liebre irse-por-los-cerros-de-ubeda',
    v: [
      n('locución', 'f', 'locuciones', 'set phrase|idiom // die Redewendung // deyim|kalıp söz // izraz|frazem', { id: 'locucion' }),
      ID('estar en la luna de Valencia', 'to be miles away (daydreaming) // mit den Gedanken woanders sein // aklı başka yerde olmak // biti u oblacima', 'estar-en-la-luna-de-valencia'),
      ID('ser del año de la pera', 'to be ancient|very old-fashioned // uralt sein // çok eski olmak // biti iz pamtivijeka', 'ser-del-ano-de-la-pera'),
    ],
    s: [
      s('«Pan comido» es una locución muy frecuente.', '“Pan comido” is a very frequent set phrase. // „Pan comido“ ist eine sehr häufige Redewendung. // «Pan comido» çok sık kullanılan bir deyimdir. // «Pan comido» je vrlo čest izraz.', 'locución'),
      s('Perdona, ¿qué decías? Estaba en la luna de Valencia.', 'Sorry, what were you saying? I was miles away. // Entschuldige, was hast du gesagt? Ich war mit den Gedanken woanders. // Pardon, ne diyordun? Aklım başka yerdeydi. // Izvini, šta si rekao? Bio sam u oblacima.', 'en la luna de Valencia', { reg: 'colloquial' }),
      s('Le pregunté por el presupuesto y se fue por los cerros de Úbeda.', 'I asked him about the budget and he went off on a tangent. // Ich fragte nach dem Budget, und er schweifte ab. // Ona bütçeyi sordum, konudan saptı. // Pitao sam ga za budžet, a on je skrenuo s teme.', 'se fue por los cerros de Úbeda', { reg: 'colloquial' }),
      s('Ese móvil es del año de la pera.', 'That phone is ancient. // Das Handy ist uralt. // O telefon çok eski. // Taj mobitel je iz pamtivijeka.', 'del año de la pera', { reg: 'colloquial' }),
    ],
    rd: rd('Stories behind the phrases // Geschichten hinter den Redewendungen // Deyimlerin ardındaki hikâyeler // Priče iza izraza', 'culture',
      'HISTORIAS DETRÁS DE LAS FRASES\nArtículo escrito para este curso.\n\nUsamos cada día expresiones cuyo sentido literal no tiene nada que ver con lo que queremos decir. Nadie piensa en un gato cuando se queja de que le han dado gato por liebre, ni en la luna cuando confiesa que estaba en la luna de Valencia. Pero detrás de muchas de estas locuciones hay una historia, aunque conviene advertir desde el principio que no siempre está documentada: a menudo se trata de explicaciones populares que se repiten de generación en generación.\n\n«Dar gato por liebre» es uno de los casos más claros. La explicación más extendida remite a las antiguas posadas y mesones, donde algunos mesoneros poco honrados habrían servido carne de gato a viajeros que habían pedido liebre, aprovechando que, una vez guisadas, era difícil distinguirlas. Sea o no del todo cierta, la imagen funciona: hoy la usamos para cualquier engaño en el que se nos vende algo de peor calidad.\n\n«Estar en la luna de Valencia» se explica a menudo por las murallas de la ciudad. Según se cuenta, las puertas se cerraban a una hora determinada, y quienes llegaban tarde tenían que pasar la noche fuera, al raso, bajo la luna. De ahí habría pasado a significar estar distraído o fuera de la realidad.\n\nEl caso de «irse por los cerros de Úbeda» se vincula con una leyenda de la época medieval, según la cual un noble que debía participar en la toma de la ciudad llegó tarde y se justificó diciendo que se había perdido por aquellos cerros. Que la historia sea verdadera o no es lo de menos: la expresión sirve hoy para describir a quien se desvía del tema.\n\nOtras locuciones, en cambio, tienen un origen incierto. «Ser del año de la pera», para algo muy antiguo, o «pagar el pato», para quien sufre las consecuencias de lo que han hecho otros, cuentan con varias explicaciones posibles, ninguna definitiva. Y quizá eso forme parte de su encanto: las frases hechas viajan en el tiempo, pierden su origen y conservan su fuerza.',
      null,
      [
        q('main_idea', '¿Qué advierte el autor desde el principio?', ['Que muchas explicaciones sobre el origen de las locuciones son populares y no están documentadas.', 'Que todas las locuciones tienen un origen claro.', 'Que no se deben usar locuciones.'], 0),
        q('specific_information', '¿Qué explicación popular se da para «dar gato por liebre»?', ['Mesoneros que servían gato en lugar de liebre.', 'Un gato que cazaba liebres.', 'Una fábula de animales.'], 0),
        q('mc_comprehension', '¿Con qué se relaciona «estar en la luna de Valencia», según se cuenta?', ['Con quienes se quedaban fuera de las murallas cuando cerraban las puertas.', 'Con un eclipse.', 'Con un poeta valenciano.'], 0),
        q('true_false', 'Según el texto, el origen de «pagar el pato» está claramente demostrado.', TF, 1),
        q('contextual_vocabulary', '«Que la historia sea verdadera o no es lo de menos» significa…', ['no es lo importante', 'es lo más importante', 'es falsa'], 0),
      ], [['posada', 'inn // Gasthaus // han|konaklama yeri // gostionica'], ['al raso', 'in the open air // unter freiem Himmel // açık havada // pod vedrim nebom'], ['encanto', 'charm // Reiz // çekicilik // šarm']]),
    x: [
      C('mc_comprehension', '¿Por qué el autor usa expresiones como «según se cuenta» o «habría servido»?', ['Para no presentar como hechos seguros explicaciones no documentadas.', 'Porque no sabe gramática.', 'Para hablar del futuro.'], 0),
      W('open_question', 'Explain an idiom from your own language in 60–80 words: its meaning, an example and, if you know it, a possible origin (say if it is uncertain). Then give the closest Spanish equivalent. // Erkläre eine Redewendung deiner Sprache. // Kendi dilinizden bir deyimi açıklayın. // Objasnite idiom iz svog jezika.', 60, 80, 'En bosnio decimos «ni luk jeo, ni luk mirisao», que literalmente significa «ni comió cebolla ni la olió». Se usa cuando alguien finge no tener nada que ver con un asunto. Por ejemplo, si un niño ha roto un vaso y pone cara de inocente. No conozco su origen con seguridad. En español, lo más parecido sería «hacerse el sueco» o decir que alguien «se hace el inocente».', ['meaning + example // Bedeutung + Beispiel // anlam + örnek // značenje + primjer', 'origin with hedging // Herkunft vorsichtig // köken temkinli // porijeklo oprezno', 'Spanish equivalent // spanische Entsprechung // İspanyolca karşılık // španski ekvivalent'], { rubric: ['task', 'clarity', 'vocabulary'] }),
    ],
    xa: 'o0 t2',
  },
  5: {
    i: 'Listen to a conversation between two flatmates full of idioms. Identify the meaning of each idiom in context. Words: tener frito a alguien (to wear someone out, colloquial), ponerse las pilas (to get one’s act together), no darle más vueltas, mañana será otro día. // Ein Gespräch voller Redewendungen. // Deyimlerle dolu bir konuşma. // Razgovor pun idioma.',
    r: 'buscarle-tres-pies-al-gato no-dar-su-brazo-a-torcer hacerse-el-sueco tener-mano-izquierda meter-la-pata estar-hecho-polvo no-pegar-ojo dar-la-lata',
    v: [
      ID('tener frito a alguien', 'to wear someone out|to drive someone mad // jemanden fertigmachen // birinin canına okumak|bezdirmek // izluditi nekoga', 'tener-frito-a-alguien'),
      ID('ponerse las pilas', 'to get one’s act together // sich ranhalten // kendine gelmek|harekete geçmek // uozbiljiti se|pokrenuti se', 'ponerse-las-pilas'),
      ID('estar como un tomate', 'to be as red as a beetroot // knallrot sein // domates gibi kızarmak // pocrvenjeti kao rak', 'estar-como-un-tomate'),
      ID('mañana será otro día', 'tomorrow is another day // morgen ist auch noch ein Tag // yarın başka bir gün // sutra je novi dan', 'manana-sera-otro-dia', { reg: undefined }),
    ],
    s: [
      s('Los vecinos me tienen frito con las obras.', 'The neighbours are driving me mad with their building work. // Die Nachbarn machen mich mit ihren Bauarbeiten fertig. // Komşular tadilatla canıma okuyor. // Komšije me izluđuju radovima.', 'me tienen frito'),
      s('Si quieres aprobar, tendrás que ponerte las pilas.', 'If you want to pass, you’ll have to get your act together. // Wenn du bestehen willst, musst du dich ranhalten. // Geçmek istiyorsan kendine gelmen gerekecek. // Ako želiš proći, morat ćeš se uozbiljiti.', 'ponerte las pilas'),
      s('Cuando me felicitaron en público, me puse como un tomate.', 'When they congratulated me in public, I went as red as a beetroot. // Als sie mir öffentlich gratulierten, wurde ich knallrot. // Herkesin önünde tebrik edilince domates gibi kızardım. // Kad su mi javno čestitali, pocrvenio sam kao rak.', 'como un tomate'),
      s('Venga, a dormir, que mañana será otro día.', 'Come on, off to bed; tomorrow is another day. // Komm, ab ins Bett, morgen ist auch noch ein Tag. // Hadi, yatalım, yarın başka bir gün. // Ajde, na spavanje, sutra je novi dan.', 'mañana será otro día'),
    ],
    x: [
      M('listen_match', [['me tiene frito', 'me agota, me tiene harto'], ['no da su brazo a torcer', 'no cede'], ['se hizo el sueco', 'fingió no oír'], ['me puse como un tomate', 'me puse muy rojo']], { i: 'Match the idioms with their meaning. // Ordne zu. // Eşleştirin. // Povežite.', a: A5 }),
      C('extended_listening', '¿Qué le aconseja Irene a Mario?', ['Hablar con su jefa de departamento con calma y con datos.', 'Dejar el trabajo.', 'Gritarle al jefe.'], 0, { a: A5 }),
      C('extended_listening', '¿Por qué invita Mario a cenar?', ['Porque le ha dado la lata a Irene toda la tarde.', 'Porque es su cumpleaños.', 'Porque ha ganado dinero.'], 0, { a: A5 }),
      C('extended_listening', '¿Cómo está Mario físicamente?', ['Agotado: no ha dormido en toda la semana.', 'Muy descansado.', 'Enfermo de gripe.'], 0, { a: A5 }),
    ],
    xa: 'l0 d1',
  },
  6: {
    i: 'Idioms with food: ser harina de otro costal (to be a different matter), dar en el clavo (no food, but common: to hit the nail on the head), ponerse morado (to stuff oneself, colloquial), estar en el ajo (to be in the know), importarle a uno un pimiento / un rábano (not to care at all, colloquial), sacarle las castañas del fuego a alguien (to get someone out of trouble). Revise: ser pan comido, dar calabazas, pedir peras al olmo, importar un pimiento. // Redewendungen mit Essen. // Yiyecekle ilgili deyimler. // Idiomi s hranom.',
    r: 'ser-pan-comido dar-calabazas pedir-peras-al-olmo importar-un-pimiento',
    v: [
      ID('ser harina de otro costal', 'to be a different kettle of fish // eine ganz andere Sache sein // apayrı bir konu olmak // biti sasvim druga priča', 'ser-harina-de-otro-costal', { reg: undefined }),
      ID('dar en el clavo', 'to hit the nail on the head // den Nagel auf den Kopf treffen // tam üstüne basmak // pogoditi u sridu', 'dar-en-el-clavo', { reg: undefined }),
      ID('ponerse morado', 'to stuff oneself // sich vollstopfen // tıka basa yemek // prejesti se', 'ponerse-morado'),
      ID('estar en el ajo', 'to be in the know // eingeweiht sein // işin içinde olmak // biti upućen', 'estar-en-el-ajo'),
      ID('importar un rábano', 'not to care at all // völlig egal sein // hiç umurunda olmamak // baš nimalo ne zanimati', 'importar-un-rabano'),
      ID('sacar las castañas del fuego', 'to pull someone’s chestnuts out of the fire // für jemanden die Kastanien aus dem Feuer holen // birini zor durumdan kurtarmak // vaditi nekome kestenje iz vatre', 'sacar-las-castanas-del-fuego'),
    ],
    s: [
      s('Aprender a cocinar es fácil; cocinar para cien personas es harina de otro costal.', 'Learning to cook is easy; cooking for a hundred people is a different matter. // Kochen lernen ist leicht; für hundert Leute zu kochen, ist eine ganz andere Sache. // Yemek yapmayı öğrenmek kolay; yüz kişiye yemek yapmak apayrı bir konu. // Naučiti kuhati je lako; kuhati za stotinu ljudi je sasvim druga priča.', 'harina de otro costal'),
      s('Con ese comentario diste en el clavo.', 'With that comment you hit the nail on the head. // Mit diesem Kommentar hast du den Nagel auf den Kopf getroffen. // O yorumla tam üstüne bastın. // Tim komentarom si pogodio u sridu.', 'diste en el clavo'),
      s('En la boda nos pusimos morados de jamón.', 'At the wedding we stuffed ourselves with ham. // Auf der Hochzeit haben wir uns mit Schinken vollgestopft. // Düğünde jambonla tıka basa doyduk. // Na svadbi smo se prejeli šunke.', 'nos pusimos morados', { reg: 'colloquial' }),
      s('Pregúntale a Lola, que ella está en el ajo.', 'Ask Lola, she’s in the know. // Frag Lola, sie ist eingeweiht. // Lola’ya sor, o işin içinde. // Pitaj Lolu, ona je upućena.', 'está en el ajo', { reg: 'colloquial' }),
      s('A mi hermano el fútbol le importa un rábano.', 'My brother couldn’t care less about football. // Meinem Bruder ist Fußball völlig egal. // Kardeşimin futbol hiç umurunda değil. // Mog brata fudbal baš nimalo ne zanima.', 'le importa un rábano', { reg: 'colloquial' }),
      s('Siempre tengo que sacarle las castañas del fuego a mi socio.', 'I always have to pull my partner’s chestnuts out of the fire. // Ich muss für meinen Partner immer die Kastanien aus dem Feuer holen. // Ortağımı hep zor durumdan ben kurtarmak zorundayım. // Uvijek moram svom partneru vaditi kestenje iz vatre.', 'sacarle las castañas del fuego', { reg: 'colloquial' }),
    ],
    x: [
      M('definition_matching', [['ser harina de otro costal', 'ser un asunto completamente distinto'], ['dar en el clavo', 'acertar'], ['estar en el ajo', 'estar enterado de algo secreto'], ['sacar las castañas del fuego', 'resolverle a alguien un problema']], { i: MT }),
      C('synonym_selection', '¿Qué expresión significa lo mismo que «importar un rábano»?', ['importar un pimiento', 'dar en el clavo', 'ser pan comido'], 0),
      C('vocabulary_in_context', 'Para él, este examen es pan ___.', ['comido', 'duro', 'blanco'], 0),
    ],
    xa: 'o0 t1 d3',
  },
  7: {
    i: 'Idioms with colours: verlo todo negro (to be very pessimistic), poner verde a alguien (to criticise someone behind their back), estar verde (to be inexperienced or not ready), quedarse de piedra (no colour: to be stunned), tener la negra (to have bad luck, colloquial), ponerse rojo (revise). Revise: quedarse en blanco, estar sin blanca. // Redewendungen mit Farben. // Renklerle ilgili deyimler. // Idiomi s bojama.',
    r: 'ponerse-rojo quedarse-en-blanco estar-sin-blanca',
    v: [
      ID('verlo todo negro', 'to be very pessimistic // schwarzsehen // her şeyi kara görmek // sve crno vidjeti', 'verlo-todo-negro'),
      ID('poner verde a alguien', 'to badmouth someone // über jemanden herziehen // birini yerden yere vurmak (arkasından) // ogovarati nekoga', 'poner-verde-a-alguien'),
      ID('estar verde', 'to be inexperienced|not ready yet // grün hinter den Ohren sein // acemi olmak|hazır olmamak // biti zelen|neiskusan', 'estar-verde'),
      ID('quedarse de piedra', 'to be stunned // wie versteinert sein // donakalmak // skameniti se', 'quedarse-de-piedra'),
      ID('tener la negra', 'to have a run of bad luck // vom Pech verfolgt sein // şansı yaver gitmemek // imati peh', 'tener-la-negra'),
    ],
    s: [
      s('No lo veas todo negro: seguro que encuentras otro trabajo.', 'Don’t be so pessimistic: I’m sure you’ll find another job. // Sieh nicht so schwarz: Du findest bestimmt eine andere Arbeit. // Her şeyi kara görme: eminim başka bir iş bulursun. // Ne vidi sve crno: sigurno ćeš naći drugi posao.', 'No lo veas todo negro'),
      s('En la reunión pusieron verde al director en cuanto salió.', 'In the meeting they badmouthed the director as soon as he left. // In der Sitzung zogen sie über den Direktor her, sobald er gegangen war. // Toplantıda müdür çıkar çıkmaz arkasından yerden yere vurdular. // Na sastanku su ogovarali direktora čim je izašao.', 'pusieron verde'),
      s('Todavía estoy verde en contabilidad.', 'I’m still inexperienced in accounting. // In Buchhaltung bin ich noch grün hinter den Ohren. // Muhasebede hâlâ acemiyim. // Još sam zelen u računovodstvu.', 'estoy verde'),
      s('Cuando me dijeron que me había tocado el premio, me quedé de piedra.', 'When they told me I had won the prize, I was stunned. // Als man mir sagte, dass ich den Preis gewonnen hatte, war ich wie versteinert. // Ödülü kazandığımı söylediklerinde donakaldım. // Kad su mi rekli da sam dobio nagradu, skamenio sam se.', 'me quedé de piedra'),
      s('Esta semana tengo la negra: se me ha roto el coche y el móvil.', 'This week I have bad luck: my car and my phone have broken. // Diese Woche verfolgt mich das Pech: Auto und Handy sind kaputt. // Bu hafta şansım yaver gitmiyor: hem arabam hem telefonum bozuldu. // Ove sedmice imam peh: pokvarili su mi se i auto i mobitel.', 'tengo la negra', { reg: 'colloquial' }),
    ],
    x: [
      M('word_matching', [['ponerse rojo', 'sentir vergüenza'], ['quedarse en blanco', 'no recordar nada de repente'], ['estar sin blanca', 'no tener dinero'], ['estar verde', 'no tener experiencia']], { i: MT }),
      C('mc_comprehension', '«Me quedé de piedra» expresa…', ['una gran sorpresa.', 'mucho cansancio.', 'mucho frío.'], 0),
      Z('fill_blank', 'Desde que perdió el trabajo, lo ve todo ___.', ['negro :: negro,verde,blanco'], 'Since he lost his job, he sees everything in a negative light. // Seit er seine Arbeit verloren hat, sieht er alles schwarz. // İşini kaybettiğinden beri her şeyi kara görüyor. // Otkako je izgubio posao, sve vidi crno.'),
    ],
    xa: 'o0 t3',
  },
  8: {
    i: 'Culture: the same meaning, another image. Across the Spanish-speaking world many idioms are shared (echar una mano, tomar el pelo), but colloquial expressions change from country to country: in Rioplatense Spanish people say dar una mano; “no money” may be estar sin blanca (Spain) or estar sin un mango (Argentina, colloquial); “cool” is guay (Spain), padre (Mexico), chévere (Venezuela, Colombia, the Caribbean), bacán (Chile, Peru), copado (Argentina). // Gleiche Bedeutung, anderes Bild. // Aynı anlam, başka imge. // Isto značenje, druga slika.',
    r: 'echar-una-mano estar-sin-blanca tomar-el-pelo chevere bacan copado',
    v: [
      ID('dar una mano', 'to give a hand (Rioplatense) // helfen (Río de la Plata) // yardım etmek (Río de la Plata) // pomoći (Río de la Plata)', 'dar-una-mano', { region: 'AR' }),
      ID('estar sin un mango', 'to be broke (Argentina) // pleite sein (Argentinien) // meteliksiz olmak (Arjantin) // biti švorc (Argentina)', 'estar-sin-un-mango', { region: 'AR' }),
      aj('padre', 'padre', 'cool|great (Mexico, colloquial) // toll (Mexiko) // harika (Meksika) // super (Meksiko)', { id: 'padre-genial', reg: 'colloquial', region: 'MX' }),
    ],
    s: [
      s('¿Me das una mano con la mudanza?', 'Can you give me a hand with the move? // Hilfst du mir beim Umzug? // Taşınmada bana yardım eder misin? // Hoćeš li mi pomoći oko selidbe?', 'das una mano'),
      s('Este mes estoy sin un mango, así que no salgo.', 'This month I’m broke, so I’m not going out. // Diesen Monat bin ich pleite, also gehe ich nicht aus. // Bu ay meteliksizim, o yüzden dışarı çıkmıyorum. // Ovaj mjesec sam švorc, pa ne izlazim.', 'sin un mango', { reg: 'colloquial' }),
      s('¡Qué padre está tu casa nueva!', 'Your new house is so cool! // Dein neues Haus ist ja toll! // Yeni evin ne harika! // Kako ti je super nova kuća!', 'padre', { reg: 'colloquial' }),
      s('El viaje con tus primos fue chévere.', 'The trip with your cousins was great. // Die Reise mit deinen Cousins war toll. // Kuzenlerinle yolculuk harikaydı. // Putovanje s tvojim rođacima bilo je super.', 'chévere', { reg: 'colloquial' }),
      s('Tu idea me parece bacán.', 'I think your idea is great. // Deine Idee finde ich toll. // Fikrin bence harika. // Tvoja ideja mi je super.', 'bacán', { reg: 'colloquial' }),
      s('Fue un concierto re copado.', 'It was a really cool concert. // Es war ein echt tolles Konzert. // Çok harika bir konserdi. // Bio je baš super koncert.', 'copado', { reg: 'colloquial' }),
    ],
    c: 'Spanish idioms are a good example of unity and diversity. A large common core is understood everywhere: echar una mano, tomar el pelo, costar un ojo de la cara, ser pan comido. But colloquial vocabulary, especially words for evaluating things (“cool”, “great”) and for money, changes a lot from one country to another: guay in Spain, padre or chido in Mexico, chévere in Venezuela, Colombia and much of the Caribbean, bacán in Chile and Peru, copado or genial in Argentina. Rioplatense Spanish uses dar una mano where Spain says echar una mano, and lunfardo, the traditional slang of Buenos Aires and Montevideo, has given words like mango (peso, money). Learners do not need to use all these forms, but recognising them helps a lot with films, series and conversations. A good rule: use the general form, and adopt local expressions when you live in or talk with people from a particular place. // Redewendungen in der spanischsprachigen Welt. // İspanyolca konuşulan dünyada deyimler. // Idiomi u španskom govornom svijetu.',
    x: [
      K('word_categorization', [['Spain // Spanien // İspanya // Španija', ['guay', 'echar una mano', 'estar sin blanca']], ['Latin America (various) // Lateinamerika // Latin Amerika // Latinska Amerika', ['padre', 'chévere', 'bacán', 'dar una mano']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('mc_comprehension', '¿Qué recomienda el texto a los estudiantes?', ['Usar la forma general y adoptar las locales según el lugar y las personas.', 'Usar solo expresiones argentinas.', 'Evitar todas las expresiones coloquiales.'], 0),
      C('appropriate_response', 'Una amiga mexicana te enseña su piso nuevo. ¿Qué respuesta suena natural para ella?', ['¡Qué padre está!', '¡Qué bacán, huevón!', '¡Estoy sin blanca!'], 0),
    ],
    xa: 'o0 t1',
  },
  9: {
    i: 'Speaking: tell a short anecdote using idioms naturally — not one in every sentence! Choose a real or invented situation (a job interview, a trip that went wrong…), use 4–6 idioms from this chapter, and keep the register informal. // Eine Anekdote mit Redewendungen erzählen. // Deyimlerle bir anı anlatmak. // Ispričati anegdotu s idiomima.',
    r: 'quedarse-de-piedra meter-la-pata ponerse-las-pilas estar-como-un-tomate con-el-corazon-en-un-puno no-pegar-ojo',
    s: [
      s('Me quedé de piedra cuando vi quién era el entrevistador.', 'I was stunned when I saw who the interviewer was. // Ich war wie versteinert, als ich sah, wer der Interviewer war. // Görüşmecinin kim olduğunu görünce donakaldım. // Skamenio sam se kad sam vidio ko je ispitivač.', 'Me quedé de piedra'),
    ],
    x: [
      P('presentation', { q: 'Tell an anecdote (1.5–2 minutes) about a day when everything went wrong, using 4–6 idioms naturally. // Erzähle eine Anekdote. // Bir anı anlatın. // Ispričajte anegdotu.', m: 'Os cuento lo que me pasó el día de mi primera entrevista de trabajo. La noche anterior no pegué ojo, así que me levanté hecho polvo. Llegué con el corazón en un puño y, al entrar, me quedé de piedra: el entrevistador era el vecino al que yo había puesto verde en una reunión de la comunidad. Me puse como un tomate. Para colmo, al presentarme, metí la pata y dije mal el nombre de la empresa. Pensé que no tenía nada que hacer, pero me puse las pilas, hablé de mis proyectos y, al final, él se rio y me dijo que yo tenía razón sobre el ruido. Me dieron el puesto. Desde entonces, cuando veo todo negro, me acuerdo de aquel día.' }),
      R('free_conversation', 'Chat with a friend about your week. React to her news with idioms where natural. // Plaudert über eure Woche. // Haftanız hakkında sohbet edin. // Razgovarajte o sedmici.', [
        ['Amiga', '¡No te lo vas a creer! Me han ofrecido el puesto en Valencia.', 'You won’t believe it! They’ve offered me the job in Valencia. // Du wirst es nicht glauben! Mir wurde die Stelle in Valencia angeboten. // İnanmayacaksın! Bana Valencia’daki işi teklif ettiler. // Nećeš vjerovati! Ponudili su mi posao u Valenciji.'],
        ['Tú', '¡Me quedo de piedra! ¡Enhorabuena! ¿Y cómo te sientes?', true],
        ['Amiga', 'Contenta, pero con el corazón en un puño. Allí no conozco a nadie.', 'Happy, but with my heart in my mouth. I don’t know anyone there. // Froh, aber mit klopfendem Herzen. Ich kenne dort niemanden. // Mutluyum ama yüreğim ağzımda. Orada kimseyi tanımıyorum. // Sretna, ali sa srcem u petama. Tamo nikoga ne poznajem.'],
        ['Tú', 'Tú tienes mano izquierda con la gente; en dos semanas estarás como pez en el agua.', true],
      ]),
    ],
    xa: 'r0',
  },
  10: {
    i: 'Review: idioms with body parts, animals, food and colours; grammar and register of idioms; regional variation. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Dio en el clavo: el problema no era el precio, sino el servicio.', 'She hit the nail on the head: the problem wasn’t the price but the service. // Sie traf den Nagel auf den Kopf: Das Problem war nicht der Preis, sondern der Service. // Tam üstüne bastı: sorun fiyat değil hizmetti. // Pogodila je u sridu: problem nije bila cijena, nego usluga.', 'Dio en el clavo'),
    ],
    xm: 6, xmAll: true,
    x: [
      M('definition_matching', [['ponerse las pilas', 'empezar a esforzarse'], ['tener frito a alguien', 'agotar o molestar mucho a alguien'], ['ser del año de la pera', 'ser muy antiguo'], ['irse por los cerros de Úbeda', 'desviarse del tema']], { i: MT }),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Me estáis tomando el pelo, ¿verdad?', 'Me estáis tomando los pelos, ¿verdad?', 'Me estáis tomando mi pelo, ¿verdad?'], 0),
      C('mc_comprehension', '¿Qué expresión NO es adecuada en un informe formal?', ['Fue pan comido.', 'Resultó sencillo.', 'No presentó dificultades.'], 0),
    ],
    xa: 'd0 o0 l0',
  },
};
