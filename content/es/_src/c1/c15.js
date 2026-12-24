const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Boletín informativo de Radio Valle (emisora ficticia). Todas las noticias son ficticias. — Son las ocho de la mañana. Estas son las noticias. Riosol recupera poco a poco la normalidad tras las inundaciones del fin de semana. Los últimos vecinos evacuados han podido volver esta mañana a sus casas, aunque el ayuntamiento mantiene cerrado el puente viejo hasta que los técnicos revisen su estructura. — En otro orden de cosas, la consejera de Sanidad de la región ficticia de Valdemar ha comparecido esta mañana para explicar el retraso en la apertura del nuevo centro de salud. La consejera ha reiterado que las obras terminarán antes de verano y ha negado que exista un problema de financiación, como había adelantado ayer un diario local. — Según fuentes cercanas a la empresa Textiles del Norte, la dirección estaría estudiando trasladar parte de la producción a otra comunidad. La compañía no ha confirmado ni desmentido la información. El comité de empresa ha pedido una reunión urgente. — Y en deportes, el equipo femenino del Riosol se ha clasificado para la final de la copa regional tras ganar por dos goles a uno. — El tiempo: tras las lluvias de los últimos días, se esperan cielos despejados y temperaturas en ascenso. Les seguiremos informando a las nueve.';

module.exports = {
  1: {
    i: 'The newsroom and the parts of a news story: el antetítulo (kicker, line above the headline), el titular, el subtítulo, la entradilla (lead), el cuerpo de la noticia, el teletipo (wire story), la fuente oficial, la línea editorial, la cabecera (masthead, also the newspaper itself), la nota de prensa, la imparcialidad, el sensacionalismo. Revise: la redacción, la pirámide invertida, el corresponsal, la primicia, contrastar. // Die Redaktion. // Haber merkezi. // Redakcija.',
    r: 'redaccion titular entradilla piramide-invertida subtitulo corresponsal primicia contrastar agencia-de-noticias pie-de-foto',
    v: [
      n('antetítulo', 'm', 'antetítulos', 'kicker (line above the headline) // die Dachzeile // üst başlık // nadnaslov', { id: 'antetitulo' }),
      v('cuerpo de la noticia', 'noun', 'body of the news story // der Haupttext der Meldung // haberin gövdesi // tijelo vijesti', { id: 'cuerpo-de-la-noticia', g: 'm', pl: '-' }),
      n('teletipo', 'm', 'teletipos', 'wire story|news agency dispatch // die Agenturmeldung // ajans haberi // agencijska vijest'),
      v('fuente oficial', 'noun', 'official source // die offizielle Quelle // resmî kaynak // zvanični izvor', { id: 'fuente-oficial', g: 'f', pl: 'fuentes oficiales' }),
      v('línea editorial', 'noun', 'editorial line // die redaktionelle Linie // yayın politikası // uređivačka politika', { id: 'linea-editorial', g: 'f', pl: 'líneas editoriales' }),
      n('cabecera', 'f', 'cabeceras', 'masthead|newspaper title // der Zeitungskopf|das Blatt // gazete başlığı|logo // zaglavlje|list', { id: 'cabecera-periodico' }),
      v('nota de prensa', 'noun', 'press release // die Pressemitteilung // basın bülteni // saopštenje za medije', { id: 'nota-de-prensa', g: 'f', pl: 'notas de prensa' }),
      n('imparcialidad', 'f', '-', 'impartiality // die Unparteilichkeit // tarafsızlık // nepristrasnost'),
      n('sensacionalismo', 'm', '-', 'sensationalism // die Sensationsgier // sansasyonculuk // senzacionalizam'),
    ],
    s: [
      s('El antetítulo sitúa la noticia: «Crisis en el sector textil».', 'The kicker sets the context of the story: “Crisis in the textile sector”. // Die Dachzeile ordnet die Meldung ein: „Krise in der Textilbranche“. // Üst başlık haberi konumlandırır: «Tekstil sektöründe kriz». // Nadnaslov smješta vijest: „Kriza u tekstilnom sektoru“.', 'antetítulo'),
      s('Los detalles menos importantes van al final del cuerpo de la noticia.', 'The less important details go at the end of the body of the story. // Die weniger wichtigen Details kommen ans Ende des Haupttextes. // Daha az önemli ayrıntılar haber gövdesinin sonuna gider. // Manje važni detalji idu na kraj tijela vijesti.', 'cuerpo de la noticia'),
      s('La noticia llegó a la redacción por un teletipo.', 'The news reached the newsroom via a wire story. // Die Nachricht kam per Agenturmeldung in die Redaktion. // Haber merkeze bir ajans haberiyle ulaştı. // Vijest je stigla u redakciju putem agencije.', 'teletipo'),
      s('Ninguna fuente oficial ha confirmado la cifra de afectados.', 'No official source has confirmed the number of people affected. // Keine offizielle Quelle hat die Zahl der Betroffenen bestätigt. // Hiçbir resmî kaynak etkilenen sayısını doğrulamadı. // Nijedan zvanični izvor nije potvrdio broj pogođenih.', 'fuente oficial'),
      s('Cada periódico tiene su propia línea editorial.', 'Every newspaper has its own editorial line. // Jede Zeitung hat ihre eigene redaktionelle Linie. // Her gazetenin kendi yayın politikası vardır. // Svaki list ima vlastitu uređivačku politiku.', 'línea editorial'),
      s('Es una de las cabeceras más antiguas del país.', 'It is one of the oldest newspapers in the country. // Es ist eines der ältesten Blätter des Landes. // Ülkenin en eski gazetelerinden biri. // To je jedan od najstarijih listova u zemlji.', 'cabeceras'),
      s('La empresa envió una nota de prensa a todos los medios.', 'The company sent a press release to all the media. // Das Unternehmen schickte eine Pressemitteilung an alle Medien. // Şirket tüm medyaya bir basın bülteni gönderdi. // Kompanija je poslala saopštenje svim medijima.', 'nota de prensa'),
      s('La imparcialidad es uno de los principios del periodismo.', 'Impartiality is one of the principles of journalism. // Unparteilichkeit ist ein Grundsatz des Journalismus. // Tarafsızlık gazeteciliğin ilkelerinden biridir. // Nepristrasnost je jedno od načela novinarstva.', 'imparcialidad'),
      s('Ese programa cae a menudo en el sensacionalismo.', 'That programme often falls into sensationalism. // Diese Sendung verfällt oft in Sensationsgier. // O program sık sık sansasyonculuğa düşüyor. // Taj program često upada u senzacionalizam.', 'sensacionalismo'),
    ],
    x: [
      O('sentence_ordering', 'Order the parts of a printed news story from top to bottom. // Ordne die Teile von oben nach unten. // Haberin bölümlerini yukarıdan aşağı sıralayın. // Poredajte dijelove vijesti odozgo prema dolje.', 'antetítulo || titular || subtítulo || entradilla || cuerpo de la noticia'),
      M('definition_matching', [['teletipo', 'noticia enviada por una agencia'], ['nota de prensa', 'texto que una institución envía a los medios'], ['línea editorial', 'orientación ideológica de un medio'], ['sensacionalismo', 'tendencia a exagerar para impresionar']], { i: MT }),
      C('vocabulary_in_context', 'Antes de publicar, el periodista quiso consultar una ___ para confirmar la cifra.', ['fuente oficial', 'cabecera', 'línea editorial'], 0),
    ],
    xa: 'o0 t3 d6 a8',
  },
  2: {
    i: 'Headlines: present tense for past events (El Gobierno aprueba…), past participle without auxiliary (Detenido un hombre tras…), infinitive for future (El ayuntamiento, a reducir el tráfico — rare) or a + infinitive, nominal style (Cierre del puente viejo por las lluvias), omission of articles and the verb ser, colon for attribution (Ministra: «…»). // Schlagzeilen. // Manşetler. // Naslovi.',
    r: 'titular detenido',
    s: [
      s('Detenido un hombre tras robar en tres farmacias.', 'Man arrested after robbing three pharmacies. // Mann nach Raub in drei Apotheken festgenommen. // Üç eczaneyi soyan bir adam gözaltına alındı. // Uhapšen muškarac nakon pljačke tri apoteke.', 'Detenido'),
      s('El Gobierno aprueba el nuevo plan de vivienda.', 'Government approves new housing plan. // Regierung billigt neuen Wohnungsplan. // Hükümet yeni konut planını onayladı. // Vlada usvaja novi stambeni plan.', 'aprueba'),
      s('Cierre del puente viejo por el riesgo de derrumbe.', 'Old bridge closed due to risk of collapse. // Alte Brücke wegen Einsturzgefahr gesperrt. // Eski köprü çökme riski nedeniyle kapatıldı. // Stari most zatvoren zbog opasnosti od urušavanja.', 'Cierre del puente'),
    ],
    g: gn('es-g-journalistic-style', 'Headline conventions: present for recent past (La selección gana…), participle alone (Hallado…, Aprobada la ley…), nominalisation (Subida del paro en…), no articles where possible, ser omitted (Felices los vecinos tras…), colon + quotation for attribution (Alcaldesa: «No habrá más cortes»). The lead (entradilla) answers who, what, when, where (and often why / how) in one or two sentences; the body follows the inverted pyramid. // Schlagzeilen und Lead. // Manşet ve giriş. // Naslovi i uvod.',
      [['Aprobada la ampliación del parque natural tras dos años de debate.', 'Extension of the nature park approved after two years of debate. // Erweiterung des Naturparks nach zwei Jahren Debatte gebilligt. // Doğal parkın genişletilmesi iki yıllık tartışmadan sonra onaylandı. // Odobreno proširenje parka prirode nakon dvije godine rasprave.']]),
    x: [
      I('sentence_transformation', 'Turn into a headline with a participle: “La policía ha encontrado el cuadro robado en un garaje.” // Als Schlagzeile. // Manşete çevirin. // Pretvorite u naslov.', 'Encontrado en un garaje el cuadro robado.|Hallado en un garaje el cuadro robado.|Encontrado el cuadro robado en un garaje.|Hallado el cuadro robado en un garaje.'),
      I('sentence_transformation', 'Turn into a headline with a noun: “Han subido los precios del alquiler en la costa.” // Mit Nomen. // Adla. // S imenicom.', 'Subida de los precios del alquiler en la costa.|Subida del alquiler en la costa.'),
      C('correct_sentence_selection', 'Which is the most typical headline? // Welche ist die typischste Schlagzeile? // En tipik manşet hangisi? // Koji je najtipičniji naslov?', ['Rescatados dos montañeros en la sierra de Gredos.', 'Ayer los bomberos han rescatado a dos montañeros que estaban en la sierra.', 'Los montañeros fueron rescatados, ¿sabéis?'], 0),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Read a (fictional) news story about floods in a fictional town. Notice the lead, the inverted pyramid, the attribution of every piece of information and the neutral tone. Words: desbordarse (to overflow), el cauce (riverbed), el caudal (flow), evacuar, el damnificado (victim, person affected), la alerta roja. // Eine Nachricht. // Bir haber. // Vijest.',
    r: 'inundacion fuente-oficial entradilla cuerpo-de-la-noticia afectado-persona portavoz',
    v: [
      vb('desbordarse', 'me desbordo,se desborda', 'to overflow|to burst its banks // über die Ufer treten // taşmak // izliti se'),
      n('cauce', 'm', 'cauces', 'riverbed|channel // das Flussbett // nehir yatağı // korito rijeke'),
      n('caudal', 'm', 'caudales', 'flow (of a river) // die Wassermenge|Durchflussmenge // debi|akış miktarı // protok|vodostaj'),
      vb('evacuar', 'evacuo,evacua', 'to evacuate // evakuieren // tahliye etmek // evakuisati'),
      n('damnificado', 'm', 'damnificados', 'victim|person affected (by a disaster) // der Geschädigte // afetzede // nastradali', { f: { feminine: 'damnificada' } }),
      v('alerta roja', 'noun', 'red alert // die Alarmstufe Rot // kırmızı alarm // crveno upozorenje', { id: 'alerta-roja', g: 'f', pl: 'alertas rojas' }),
    ],
    s: [
      s('El río se desbordó a primera hora de la mañana.', 'The river burst its banks early in the morning. // Der Fluss trat am frühen Morgen über die Ufer. // Nehir sabahın erken saatlerinde taştı. // Rijeka se izlila rano ujutro.', 'se desbordó'),
      s('El agua volvió a su cauce dos días después.', 'The water returned to its bed two days later. // Das Wasser kehrte zwei Tage später in sein Bett zurück. // Su iki gün sonra yatağına döndü. // Voda se vratila u korito dva dana kasnije.', 'cauce'),
      s('El caudal del río se triplicó en pocas horas.', 'The river’s flow tripled in a few hours. // Die Wassermenge des Flusses verdreifachte sich in wenigen Stunden. // Nehrin debisi birkaç saatte üçe katlandı. // Protok rijeke utrostručio se za nekoliko sati.', 'caudal'),
      s('Los bomberos evacuaron a los vecinos de la planta baja.', 'Firefighters evacuated the ground-floor residents. // Die Feuerwehr evakuierte die Bewohner des Erdgeschosses. // İtfaiye zemin kattaki sakinleri tahliye etti. // Vatrogasci su evakuisali stanare prizemlja.', 'evacuaron'),
      s('Los damnificados podrán pedir ayudas al ayuntamiento.', 'Those affected will be able to apply to the council for aid. // Die Geschädigten können bei der Gemeinde Hilfen beantragen. // Afetzedeler belediyeden yardım isteyebilecek. // Nastradali će moći tražiti pomoć od općine.', 'damnificados'),
      s('Las autoridades decretaron la alerta roja por lluvias.', 'The authorities declared a red alert for rain. // Die Behörden riefen wegen Regen die Alarmstufe Rot aus. // Yetkililer yağış nedeniyle kırmızı alarm ilan etti. // Vlasti su proglasile crveno upozorenje zbog kiše.', 'alerta roja'),
    ],
    rd: rd('Floods in Riosol // Überschwemmungen in Riosol // Riosol’da sel // Poplave u Riosolu', 'news',
      'SUCESOS · VALLE DEL ARCE\nInundaciones en Riosol: más de doscientos vecinos evacuados\nEl desbordamiento del río Arce obliga a cortar el puente viejo; no hay heridos\n(Noticia ficticia. Riosol, el río Arce y todas las personas citadas son ficticios.)\n\nRIOSOL. Más de doscientos vecinos de Riosol tuvieron que ser evacuados en la madrugada del domingo después de que el río Arce se desbordara a su paso por el casco urbano, según informó el ayuntamiento en una nota de prensa. No se han registrado heridos, aunque los daños materiales son cuantiosos.\n\nEl agua alcanzó cerca de un metro de altura en las calles más próximas al cauce, principalmente en el barrio de La Ribera. Los bomberos y voluntarios de Protección Civil trabajaron durante toda la noche para trasladar a los afectados al polideportivo municipal, donde se habilitó un albergue provisional.\n\nLa alcaldesa, Remedios Cano, declaró a este diario que «la respuesta ha sido rápida y coordinada» y anunció que el consistorio pedirá ayudas a la administración regional para los damnificados. Por su parte, varios vecinos de La Ribera criticaron que el aviso llegara «demasiado tarde». «A las dos de la mañana ya teníamos el agua en la puerta», explicó Juan Pastor, propietario de una panadería.\n\nSegún los técnicos de la confederación hidrográfica, el caudal del Arce llegó a triplicarse en menos de seis horas debido a las intensas lluvias registradas en la cabecera del río. La región se encontraba en alerta roja desde el sábado por la tarde.\n\nEl puente viejo permanecerá cerrado al tráfico hasta que se revise su estructura. Las autoridades recomiendan a la población evitar desplazamientos innecesarios y seguir la información oficial.',
      null,
      [
        q('main_idea', '¿Qué información da la entradilla?', ['Más de doscientos vecinos de Riosol fueron evacuados el domingo de madrugada por el desbordamiento del Arce, sin heridos.', 'La alcaldesa ha dimitido.', 'El puente viejo se ha derrumbado.'], 0),
        q('specific_information', '¿Dónde se alojó a los evacuados?', ['En el polideportivo municipal.', 'En un hotel.', 'En la panadería.'], 0),
        q('mc_comprehension', '¿Qué critican algunos vecinos?', ['Que el aviso llegó demasiado tarde.', 'Que no había bomberos.', 'Que el albergue estaba lejos.'], 0),
        q('true_false', 'La noticia presenta solo la versión del ayuntamiento.', TF, 1),
        q('contextual_vocabulary', '«Daños cuantiosos» significa …', ['daños importantes, numerosos', 'daños leves', 'daños imaginarios'], 0),
      ], [['albergue', 'shelter // Notunterkunft // barınak // sklonište'], ['habilitar', 'to set up // einrichten // hazırlamak // osposobiti'], ['confederación hidrográfica', 'river basin authority // Flussgebietsbehörde // havza idaresi // uprava za sliv rijeke']]),
    x: [
      K('word_categorization', [['facts // Fakten // olgular // činjenice', ['El agua alcanzó cerca de un metro.', 'No se han registrado heridos.']], ['attributed statements // zugeschriebene Aussagen // atfedilen ifadeler // pripisane izjave', ['La alcaldesa declaró que la respuesta fue rápida.', 'Varios vecinos criticaron el aviso tardío.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('mc_comprehension', '¿Por qué incluye el periodista la opinión de los vecinos?', ['Para contrastar la versión oficial y ofrecer varias fuentes.', 'Para atacar a la alcaldesa.', 'Para alargar la noticia.'], 0),
    ],
    xa: 'o0 t2',
  },
  4: {
    i: 'The conditional of rumour (condicional de rumor): in journalism, the conditional presents unconfirmed information: Según fuentes cercanas, el ministro habría dimitido (reportedly resigned). It shows distance from the information. Style guides of many media recommend caution with it or prefer explicit attribution (según…, al parecer…). // Konditional des Gerüchts. // Söylenti şart kipi. // Kondicional glasina.',
    r: 'al-parecer rumor supuestamente presunto dimitir',
    v: [
      v('fuentes cercanas a', 'expression', 'sources close to // Kreise um|aus dem Umfeld von // … yakın kaynaklar // izvori bliski', { id: 'fuentes-cercanas-a' }),
    ],
    s: [
      s('Según fuentes cercanas al club, el entrenador habría presentado su dimisión.', 'According to sources close to the club, the coach has reportedly resigned. // Laut Kreisen aus dem Umfeld des Vereins soll der Trainer zurückgetreten sein. // Kulübe yakın kaynaklara göre teknik direktör istifasını sunmuş. // Prema izvorima bliskim klubu, trener je navodno podnio ostavku.', 'habría presentado'),
      s('Al parecer, el incendio empezó en la cocina.', 'Apparently, the fire started in the kitchen. // Anscheinend begann das Feuer in der Küche. // Görünüşe göre yangın mutfakta başladı. // Izgleda da je požar počeo u kuhinji.', 'Al parecer'),
      s('La empresa estaría negociando la venta de una filial.', 'The company is reportedly negotiating the sale of a subsidiary. // Das Unternehmen soll über den Verkauf einer Tochter verhandeln. // Şirketin bir yan kuruluşun satışını müzakere ettiği belirtiliyor. // Kompanija navodno pregovara o prodaji podružnice.', 'estaría negociando'),
    ],
    g: gn('es-g-tense-nuances-c1', 'Conditional of rumour: simple conditional for present / simultaneous (El presidente estaría enfermo = reportedly is ill), compound conditional for past (habría dimitido = reportedly resigned). Always attribute the source (según fuentes de…, de acuerdo con…). In careful style, many style guides prefer al parecer / supuestamente + indicative, or say clearly that the information is not confirmed. Do not use it for facts that are confirmed. // Konditional des Gerüchts. // Söylenti şart kipi. // Kondicional glasina.',
      [['Según el diario (ficticio) La Voz del Arce, la alcaldesa habría recibido un informe de riesgo meses antes.', 'According to the (fictional) newspaper La Voz del Arce, the mayor had reportedly received a risk report months before. // Laut der (fiktiven) Zeitung La Voz del Arce soll die Bürgermeisterin Monate zuvor einen Risikobericht erhalten haben. // (Kurgusal) La Voz del Arce gazetesine göre belediye başkanı aylar önce bir risk raporu almış. // Prema (izmišljenom) listu La Voz del Arce, gradonačelnica je navodno mjesecima ranije dobila izvještaj o riziku.']]),
    x: [
      I('sentence_transformation', 'Present as unconfirmed with the conditional: “El ministro ha dimitido.” → Según fuentes del partido, … // Als unbestätigt. // Doğrulanmamış olarak. // Kao nepotvrđeno.', 'Según fuentes del partido, el ministro habría dimitido.'),
      C('mc_comprehension', '«La empresa habría despedido a cien personas.» ¿Qué indica el condicional?', ['Que la información no está confirmada.', 'Una condición.', 'Cortesía.'], 0),
      C('correct_sentence_selection', 'Which sentence is a confirmed fact? // Welcher Satz ist eine bestätigte Tatsache? // Hangisi doğrulanmış bir olgu? // Koja rečenica je potvrđena činjenica?', ['El ayuntamiento ha confirmado el cierre del puente.', 'El puente estaría cerrado, según algunos vecinos.', 'Al parecer, cerrarían el puente.'], 0),
    ],
    xa: 'o0 t1 d2',
  },
  5: {
    i: 'Listen to a (fictional) radio news bulletin. Notice the formulas: Estas son las noticias, En otro orden de cosas, Según fuentes…, Les seguiremos informando. Words: comparecer (to appear before the press / a committee), la comparecencia, adelantar (to report in advance), ni confirmar ni desmentir. // Nachrichtensendung. // Haber bülteni. // Informativni bilten.',
    r: 'boletin informativo reiterar negar desmentir confirmar fuentes-cercanas-a',
    v: [
      vb('comparecer', 'comparezco,comparece', 'to appear (before the press, a court, a committee) // erscheinen|auftreten (vor) // huzura çıkmak|açıklama yapmak // pojaviti se (pred)', { reg: 'formal' }),
      n('comparecencia', 'f', 'comparecencias', 'appearance (before the press, parliament) // der Auftritt|die Anhörung // basın karşısına çıkma // pojavljivanje|saslušanje', { reg: 'formal' }),
      vb('adelantar', 'adelanto,adelanta', 'to report in advance|to reveal // vorab berichten // önceden haber vermek // unaprijed objaviti', { id: 'adelantar-noticia' }),
      v('en otro orden de cosas', 'expression', 'in other news|on another subject // in anderen Nachrichten // diğer haberlerde // u drugim vijestima', { id: 'en-otro-orden-de-cosas' }),
    ],
    s: [
      s('La ministra comparecerá mañana ante la comisión.', 'The minister will appear before the committee tomorrow. // Die Ministerin wird morgen vor dem Ausschuss erscheinen. // Bakan yarın komisyonun huzuruna çıkacak. // Ministrica će se sutra pojaviti pred komisijom.', 'comparecerá', { reg: 'formal' }),
      s('En su comparecencia, el alcalde no respondió a preguntas.', 'In his appearance, the mayor didn’t answer questions. // Bei seinem Auftritt beantwortete der Bürgermeister keine Fragen. // Basın karşısına çıktığında belediye başkanı soruları yanıtlamadı. // Na svom obraćanju, gradonačelnik nije odgovarao na pitanja.', 'comparecencia', { reg: 'formal' }),
      s('Como adelantó ayer este periódico, la fábrica cerrará en marzo.', 'As this newspaper reported yesterday, the factory will close in March. // Wie diese Zeitung gestern vorab berichtete, schließt die Fabrik im März. // Bu gazetenin dün haber verdiği gibi fabrika martta kapanacak. // Kao što je ovaj list jučer najavio, fabrika će se zatvoriti u martu.', 'adelantó'),
      s('En otro orden de cosas, mañana se celebra el día del libro.', 'In other news, tomorrow is book day. // In anderen Nachrichten: Morgen ist Welttag des Buches. // Diğer haberlerde, yarın kitap günü kutlanıyor. // U drugim vijestima, sutra se obilježava dan knjige.', 'En otro orden de cosas'),
    ],
    x: [
      C('extended_listening', '¿Qué ocurre hoy en Riosol?', ['Los últimos evacuados vuelven a casa, pero el puente viejo sigue cerrado.', 'Hay nuevas inundaciones.', 'Se ha derrumbado el puente.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué ha negado la consejera de Sanidad?', ['Que haya un problema de financiación.', 'Que exista el centro de salud.', 'Que vaya a comparecer.'], 0, { a: A5 }),
      C('extended_listening', '¿Por qué se usa «estaría estudiando» en la noticia sobre Textiles del Norte?', ['Porque la información no está confirmada por la empresa.', 'Porque es una pregunta.', 'Porque es una orden.'], 0, { a: A5 }),
      C('listen_select', 'What is the weather forecast? // Wie ist die Wettervorhersage? // Hava tahmini nasıl? // Kakva je vremenska prognoza?', ['Clear skies and rising temperatures. // Klarer Himmel und steigende Temperaturen. // Açık gökyüzü ve yükselen sıcaklıklar. // Vedro i rast temperature.', 'More rain. // Mehr Regen. // Daha çok yağmur. // Još kiše.', 'Snow. // Schnee. // Kar. // Snijeg.'], 0, { a: A5 }),
      O('sentence_ordering', 'Order the news items as they appear in the bulletin. // Ordne die Meldungen. // Haberleri bültendeki sıraya koyun. // Poredajte vijesti.', 'Riosol recupera la normalidad || Comparecencia de la consejera de Sanidad || Rumores sobre Textiles del Norte || Deportes || El tiempo'),
    ],
    xa: 'l0 d2',
  },
  6: {
    i: 'Attribution verbs in the press, with their nuance: asegurar, afirmar (neutral-firm), apuntar (suggest), reconocer / admitir (concede), negar, desmentir (deny a report), tildar de / calificar de (to describe as, often negative), reiterar, advertir, hacerse eco de (to echo, to report what others said), trascender (to become known). Choosing the verb is choosing a stance. // Redeverben in der Presse. // Basında aktarma fiilleri. // Glagoli navođenja u štampi.',
    r: 'asegurar apuntar desmentir reiterar negar admitir reconocer advertir',
    v: [
      vb('tildar', 'tildo,tilda', 'to brand|to label (as) (tildar de) // bezeichnen als|abstempeln // … diye nitelemek // okarakterisati kao', { n: 'Usually negative: Lo tildaron de mentiroso. // Meist negativ. // Genellikle olumsuz. // Obično negativno.' }),
      vb('calificar', 'califico,califica', 'to describe as (calificar de) // bezeichnen als // … olarak nitelendirmek // okarakterisati kao', { id: 'calificar-de' }),
      v('hacerse eco de', 'expression', 'to echo|to report (what others say) // aufgreifen|berichten über // … yansıtmak|aktarmak // prenijeti|osvrnuti se na', { id: 'hacerse-eco-de' }),
      vb('trascender', 'trasciendo,trasciende', 'to become known|to leak out // bekannt werden // duyulmak|sızmak // procuriti|postati poznato', { id: 'trascender-noticia' }),
    ],
    s: [
      s('La oposición tildó el plan de improvisado.', 'The opposition branded the plan improvised. // Die Opposition bezeichnete den Plan als improvisiert. // Muhalefet planı derme çatma olarak niteledi. // Opozicija je plan okarakterisala kao improvizovan.', 'tildó'),
      s('El sindicato calificó el acuerdo de histórico.', 'The union described the agreement as historic. // Die Gewerkschaft bezeichnete die Vereinbarung als historisch. // Sendika anlaşmayı tarihî olarak nitelendirdi. // Sindikat je sporazum okarakterisao kao historijski.', 'calificó'),
      s('Varios medios internacionales se hicieron eco de la noticia.', 'Several international media reported the news. // Mehrere internationale Medien griffen die Nachricht auf. // Birçok uluslararası medya haberi aktardı. // Nekoliko međunarodnih medija prenijelo je vijest.', 'se hicieron eco'),
      s('El contenido de la reunión no ha trascendido.', 'The content of the meeting has not become known. // Der Inhalt des Treffens ist nicht bekannt geworden. // Toplantının içeriği duyulmadı. // Sadržaj sastanka nije procurio.', 'trascendido'),
    ],
    g: gn('es-g-reporting-verbs', 'In news, the reporting verb conveys stance: neutral (decir, declarar, afirmar, explicar), tentative (apuntar, sugerir), concessive (reconocer, admitir), contradiction (negar, desmentir — the latter for a published report), evaluative (tildar de — usually pejorative; calificar de — neutral), repetition (reiterar, insistir en), warning (advertir). Prefer neutral verbs in news; evaluative verbs belong to opinion. // Redeverben und Haltung. // Aktarma fiilleri ve tutum. // Glagoli navođenja i stav.',
      [['El portavoz negó las acusaciones y reiteró que la empresa cumple la ley.', 'The spokesperson denied the accusations and reiterated that the company complies with the law. // Der Sprecher wies die Vorwürfe zurück und bekräftigte, dass das Unternehmen sich an das Gesetz halte. // Sözcü suçlamaları reddetti ve şirketin yasaya uyduğunu yineledi. // Portparol je negirao optužbe i ponovio da kompanija poštuje zakon.']]),
    x: [
      K('word_categorization', [['neutral // neutral // nötr // neutralno', ['declarar', 'explicar', 'afirmar']], ['deny // bestreiten // yalanlamak // negirati', ['negar', 'desmentir']], ['evaluative // wertend // değerlendirici // vrednujuće', ['tildar de', 'calificar de']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('vocabulary_in_context', 'El ministerio ___ la información publicada ayer: «Es completamente falsa».', ['desmintió', 'se hizo eco de', 'apuntó'], 0),
      C('mc_comprehension', '¿Qué verbo es más adecuado en una noticia neutral?', ['declaró', 'tildó de ridículo', 'se quejó amargamente'], 0),
    ],
    xa: 'o0 t1',
  },
  7: {
    i: 'Dialogue: an editorial meeting in a (fictional) newspaper. The editor asks whether a story has been checked with enough sources. Words: tener contrastado, la segunda fuente, el plazo de cierre (deadline), publicar en abierto. // Redaktionskonferenz. // Yayın toplantısı. // Redakcijski sastanak.',
    r: 'contrastar fuente-oficial fuentes-cercanas-a primicia desmentir verificar redaccion',
    v: [
      v('hora de cierre', 'noun', 'deadline (newspaper) // der Redaktionsschluss // baskı saati // rok za zaključenje broja', { id: 'hora-de-cierre', g: 'f', pl: 'horas de cierre' }),
      v('segunda fuente', 'noun', 'second source // die zweite Quelle // ikinci kaynak // drugi izvor', { id: 'segunda-fuente', g: 'f', pl: 'segundas fuentes' }),
    ],
    s: [
      s('Tenemos que entregar el texto antes de la hora de cierre.', 'We have to hand in the text before the deadline. // Wir müssen den Text vor Redaktionsschluss abgeben. // Metni baskı saatinden önce teslim etmeliyiz. // Moramo predati tekst prije zaključenja broja.', 'hora de cierre'),
      s('Sin una segunda fuente, no podemos publicarlo.', 'Without a second source, we can’t publish it. // Ohne zweite Quelle können wir es nicht veröffentlichen. // İkinci bir kaynak olmadan yayımlayamayız. // Bez drugog izvora, ne možemo to objaviti.', 'segunda fuente'),
    ],
    d: dl('Have we checked it? // Haben wir es geprüft? // Doğruladık mı? // Jesmo li to provjerili?', 'Editorial meeting at a (fictional) newspaper, La Voz del Arce. (Fictional characters.) // Redaktionskonferenz. (Fiktiv.) // Yayın toplantısı. (Kurgusal.) // Redakcijski sastanak. (Izmišljeno.)', [
      ['Directora', 'Vamos con la portada. Pablo, ¿cómo va lo de Textiles del Norte?', 'Let’s do the front page. Pablo, how’s the Textiles del Norte story going? // Kommen wir zur Titelseite. Pablo, wie steht es mit Textiles del Norte? // Kapak sayfasıyla başlayalım. Pablo, Textiles del Norte haberi ne durumda? // Idemo na naslovnu. Pablo, kako ide priča o Textiles del Norte?'],
      ['Pablo', 'Tengo a un trabajador que me asegura que la empresa va a trasladar la producción. Sería una primicia.', 'I have a worker who assures me that the company is going to move production. It would be a scoop. // Ich habe einen Arbeiter, der mir versichert, dass das Unternehmen die Produktion verlagern wird. Das wäre ein Knüller. // Şirketin üretimi taşıyacağına beni temin eden bir çalışan var. Bu bir atlatma haber olur. // Imam radnika koji me uvjerava da će kompanija premjestiti proizvodnju. To bi bila ekskluziva.'],
      ['Directora', '¿Y lo tenemos contrastado? Un trabajador es una fuente, no una confirmación.', 'And have we checked it? One worker is a source, not a confirmation. // Und haben wir das geprüft? Ein Arbeiter ist eine Quelle, keine Bestätigung. // Peki doğruladık mı? Bir çalışan bir kaynaktır, doğrulama değil. // A jesmo li to provjerili? Jedan radnik je izvor, a ne potvrda.'],
      ['Pablo', 'Llamé a la empresa y no quisieron ni confirmar ni desmentir.', 'I called the company and they didn’t want to confirm or deny it. // Ich habe das Unternehmen angerufen, sie wollten weder bestätigen noch dementieren. // Şirketi aradım, ne doğruladılar ne yalanladılar. // Zvao sam kompaniju i nisu htjeli ni potvrditi ni demantovati.'],
      ['Directora', 'Entonces no basta. Necesitamos una segunda fuente independiente antes de la hora de cierre. Si no, lo publicamos con el condicional y bien atribuido, o lo dejamos para mañana.', 'Then it’s not enough. We need a second independent source before the deadline. Otherwise, we publish it with the conditional and properly attributed, or we leave it for tomorrow. // Dann reicht das nicht. Wir brauchen vor Redaktionsschluss eine zweite unabhängige Quelle. Sonst bringen wir es im Konditional und sauber zugeordnet, oder wir verschieben es auf morgen. // O zaman yetmez. Baskı saatinden önce bağımsız ikinci bir kaynak lazım. Yoksa şart kipiyle ve kaynağını belirterek yayımlarız ya da yarına bırakırız. // Onda nije dovoljno. Treba nam drugi nezavisan izvor prije zaključenja broja. Inače, objavljujemo to u kondicionalu i jasno pripisano, ili ostavljamo za sutra.'],
      ['Pablo', 'El comité de empresa tiene una reunión esta tarde. Puedo intentar hablar con la portavoz.', 'The works council has a meeting this afternoon. I can try to talk to the spokeswoman. // Der Betriebsrat hat heute Nachmittag eine Sitzung. Ich kann versuchen, mit der Sprecherin zu reden. // İşyeri temsilcileri bu öğleden sonra toplanıyor. Sözcüyle konuşmayı deneyebilirim. // Radničko vijeće ima sastanak poslijepodne. Mogu pokušati razgovarati s portparolkom.'],
      ['Directora', 'Hazlo. Prefiero llegar un día tarde que tener que rectificar. Una exclusiva que hay que desmentir no es una exclusiva, es un problema.', 'Do it. I’d rather be a day late than have to correct it. An exclusive that has to be denied isn’t an exclusive, it’s a problem. // Mach das. Lieber einen Tag später als eine Richtigstellung. Ein Exklusivbericht, der dementiert werden muss, ist kein Exklusivbericht, sondern ein Problem. // Yap. Düzeltme yapmaktansa bir gün geç kalmayı tercih ederim. Yalanlanması gereken bir özel haber, özel haber değil, sorundur. // Uradi to. Radije ću zakasniti dan nego morati ispravljati. Ekskluziva koju treba demantovati nije ekskluziva, nego problem.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Por qué no está segura la directora de publicar la noticia?', ['Porque solo hay una fuente y la empresa no confirma.', 'Porque no le interesa el tema.', 'Porque ya la publicó otro diario.'], 0),
      C('dialogue_comprehension', '¿Qué opciones da la directora?', ['Conseguir una segunda fuente, publicar con condicional atribuido o esperar.', 'Publicar sin más.', 'Inventar una fuente oficial.'], 0),
      C('dialogue_comprehension', '¿Qué quiere decir la directora con su última frase?', ['Que la exactitud es más importante que la rapidez.', 'Que las exclusivas no sirven.', 'Que Pablo debe dejar el periódico.'], 0),
    ],
    xa: 'd0 r1',
  },
  8: {
    i: 'Culture: the press in Spain and Latin America — news agencies, newspapers and fact-checkers. Words: la agencia, el verificador / la verificadora de datos, el bulo (hoax, Spain), la noticia falsa, el muro de pago (paywall). // Presse in Spanien und Lateinamerika. // İspanya ve Latin Amerika’da basın. // Štampa u Španiji i Latinskoj Americi.',
    r: 'agencia-de-noticias verificador bulo noticia-falsa suscriptor tirada hemeroteca',
    v: [
      v('muro de pago', 'noun', 'paywall // die Bezahlschranke // ödeme duvarı // zid za plaćanje (paywall)', { id: 'muro-de-pago', g: 'm', pl: 'muros de pago' }),
      n('verificación', 'f', 'verificaciones', 'fact-checking|verification // die Faktenprüfung // doğrulama // provjera činjenica', { id: 'verificacion' }),
    ],
    s: [
      s('Cada vez más diarios digitales tienen muro de pago.', 'More and more digital newspapers have a paywall. // Immer mehr Online-Zeitungen haben eine Bezahlschranke. // Giderek daha fazla dijital gazetede ödeme duvarı var. // Sve više digitalnih listova ima zid za plaćanje.', 'muro de pago'),
      s('La verificación de datos se ha convertido en una especialidad periodística.', 'Fact-checking has become a journalistic specialisation. // Faktenprüfung ist zu einer journalistischen Spezialisierung geworden. // Veri doğrulama bir gazetecilik uzmanlığı haline geldi. // Provjera činjenica postala je novinarska specijalnost.', 'verificación'),
    ],
    c: 'Spanish-language journalism relies heavily on news agencies: in Spain, the agency EFE is one of the main sources of news for media in Spain and Latin America, alongside international agencies. Spain has several national newspapers with different editorial lines, regional newspapers that are very influential in their areas, and a growing number of digital-only media; many have introduced paywalls and subscriptions. In Latin America, large newspapers in capital cities coexist with local media, community radio and digital outlets. In recent years, fact-checking organisations have grown on both sides of the Atlantic, for example Maldita.es and Newtral in Spain or Chequeado in Argentina; they check public statements and viral content and publish their methods. In Spain the word bulo is very common for a hoax or false rumour, while many Latin American countries prefer noticia falsa or the English fake news. A good habit in any country: look at the source, the date and whether other independent media confirm the information. // Agenturen (z. B. EFE), Zeitungen mit unterschiedlicher Linie, Faktenchecker (z. B. Maldita.es, Newtral, Chequeado), „bulo“ in Spanien. // Ajanslar (örn. EFE), farklı yayın politikalı gazeteler, doğrulama kuruluşları (örn. Maldita.es, Newtral, Chequeado), İspanya’da “bulo”. // Agencije (npr. EFE), listovi različite politike, provjeravači (npr. Maldita.es, Newtral, Chequeado), „bulo“ u Španiji.',
    x: [
      C('mc_comprehension', 'Según el texto, ¿qué hacen los verificadores?', ['Comprueban declaraciones públicas y contenidos virales y publican sus métodos.', 'Escriben columnas de opinión.', 'Venden suscripciones.'], 0),
      C('mc_comprehension', '¿Qué palabra se usa mucho en España para una noticia falsa?', ['bulo', 'primicia', 'teletipo'], 0),
      O('sentence_ordering', 'Order the steps to check a piece of news. // Ordne die Schritte. // Adımları sıralayın. // Poredajte korake.', 'Mirar quién lo publica || Comprobar la fecha || Buscar si otros medios independientes lo confirman || Consultar a un verificador si hay dudas'),
    ],
    xa: 'o0 t1',
  },
  9: {
    i: 'Writing: a news story about a (fictional) local event. Headline, subtitle, lead with the 5 W’s, inverted pyramid, at least two attributed sources with neutral reporting verbs, no opinion. Mark all names and places as fictional. // Eine Nachricht schreiben. // Bir haber yazmak. // Napisati vijest.',
    r: 'titular entradilla piramide-invertida fuente-oficial declarar segunda-fuente',
    s: [
      s('Según informó la Policía Local, el accidente no causó heridos.', 'According to the local police, the accident caused no injuries. // Wie die Ortspolizei mitteilte, gab es bei dem Unfall keine Verletzten. // Yerel polisin bildirdiğine göre kazada yaralanan olmadı. // Kako je saopštila lokalna policija, u nesreći nije bilo povrijeđenih.', 'Según informó'),
    ],
    x: [
      W('description', 'Write a news story (150–200 words) about a (fictional) local event: a festival cancelled because of the weather, a new library opening, a power cut… Include headline, subtitle, lead, inverted pyramid, two attributed sources and no opinion. // Schreibe eine Nachricht. // Bir haber yazın. // Napišite vijest.', 150, 200, 'Abre la nueva biblioteca de Sotoalto tras dos años de obras\nEl edificio, una antigua fábrica de harinas, tendrá horario ampliado en época de exámenes\n(Noticia ficticia: Sotoalto y las personas citadas son ficticios.)\n\nSOTOALTO. La nueva biblioteca municipal de Sotoalto abrió ayer sus puertas en la antigua fábrica de harinas del barrio de San Roque, tras dos años de obras, según informó el ayuntamiento en una nota de prensa.\n\nEl edificio cuenta con una sala de estudio de ochenta puestos, una zona infantil y un espacio para actividades culturales. En época de exámenes, la sala de estudio abrirá hasta medianoche.\n\nLa concejala de Cultura, Marta Pons, explicó durante la inauguración que el proyecto ha recuperado «un edificio que forma parte de la memoria del barrio». Por su parte, la presidenta de la asociación de vecinos, Ana Ruiz, valoró positivamente la apertura, aunque recordó que los vecinos habían pedido también un aparcamiento para bicicletas, que todavía no se ha instalado.\n\nEl ayuntamiento prevé organizar visitas guiadas durante el primer mes. La biblioteca abrirá de lunes a sábado.', ['headline and subtitle // Schlagzeile und Untertitel // manşet ve alt başlık // naslov i podnaslov', 'lead with 5 W’s // Lead mit W-Fragen // 5N’li giriş // uvod s 5 pitanja', 'two attributed sources // zwei zugeordnete Quellen // atıflı iki kaynak // dva pripisana izvora', 'no opinion // keine Meinung // görüş yok // bez mišljenja'], { rubric: ['structure', 'task', 'formality', 'grammar'] }),
      C('correct_sentence_selection', 'Which sentence is appropriate in a news story? // Welcher Satz passt in eine Nachricht? // Hangi cümle habere uygun? // Koja rečenica odgovara vijesti?', ['La concejala explicó que la obra había costado más de lo previsto.', 'La concejala, como siempre, se equivocó otra vez.', 'Por fin una biblioteca bonita, ¡ya era hora!'], 0),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: parts of a news story, headlines, the conditional of rumour, attribution verbs and verification. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Según fuentes cercanas al ayuntamiento, la obra se habría retrasado por falta de fondos.', 'According to sources close to the council, the work was reportedly delayed for lack of funds. // Laut Kreisen aus dem Rathaus soll sich der Bau wegen fehlender Mittel verzögert haben. // Belediyeye yakın kaynaklara göre çalışma fon eksikliği nedeniyle gecikmiş. // Prema izvorima bliskim općini, radovi su navodno kasnili zbog nedostatka sredstava.', 'se habría retrasado'),
    ],
    xm: 6, xmAll: true,
    x: [
      I('sentence_transformation', 'Headline with participle: “Los bomberos han rescatado a un niño en el río.” // Schlagzeile. // Manşet. // Naslov.', 'Rescatado un niño en el río.|Rescatado un niño en el río por los bomberos.'),
      C('vocabulary_in_context', 'Las familias ___ por la riada recibirán ayudas.', ['damnificadas', 'imparciales', 'tildadas'], 0),
      M('definition_matching', [['comparecer', 'presentarse ante la prensa o una autoridad'], ['trascender', 'llegar a saberse algo'], ['caudal', 'cantidad de agua que lleva un río'], ['hora de cierre', 'momento límite para entregar los textos']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
