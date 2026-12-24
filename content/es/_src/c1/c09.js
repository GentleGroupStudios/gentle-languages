const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A6 = 'Crónica radiofónica de una negociación entre la empresa Conservas del Cantábrico y el comité de empresa (empresa y personas ficticias). — Periodista: Tras más de diez horas de reunión, empresa y sindicatos han salido sin acuerdo, aunque ambas partes aseguran que se ha avanzado. Hablamos con la portavoz del comité, Amaia Etxeberria. — Amaia: La empresa ha mejorado su oferta, eso hay que reconocerlo. Pero la subida que plantea sigue por debajo de lo que pierden los trabajadores con la subida de precios. Nosotros estamos dispuestos a firmar un convenio de tres años, siempre y cuando la subida se revise cada año. Esa es nuestra línea roja. — Periodista: Y la empresa, por boca de su director de recursos humanos, Jorge Salcedo. — Jorge: Entendemos la preocupación de la plantilla. Ahora bien, la empresa no puede comprometerse a revisiones automáticas en un mercado tan incierto. Lo que proponemos es una subida fija más una bonificación ligada a los resultados. De aceptarse esta fórmula, los trabajadores se beneficiarían directamente si el año es bueno. — Periodista: ¿Hay riesgo de huelga? — Amaia: No queremos llegar a eso. Pero como la empresa no se mueva de su postura, la asamblea decidirá. — Jorge: Nosotros no hablamos de ultimátums. Creemos que hay margen de maniobra y volveremos a sentarnos el lunes. — Periodista: Las negociaciones, por tanto, no se rompen; se aplazan. Seguiremos informando.';

module.exports = {
  1: {
    i: 'Negotiation vocabulary: el tira y afloja (give and take), el punto muerto (deadlock), pactar, la contrapartida (something in return), la horquilla-rango (range), el margen de maniobra (room for manoeuvre), la línea roja, innegociable, inflexible, cerrar un trato, romper las negociaciones, apremiar (to press, to hurry). Revise: la contraoferta, ceder, el margen, la concesión, regatear. // Verhandeln. // Pazarlık. // Pregovaranje.',
    r: 'contraoferta ceder margen concesion negociar exigencia regatear postura flexible',
    v: [
      v('tira y afloja', 'noun', 'give and take|tug of war // das Hin und Her|Tauziehen // çekişme|al-ver // natezanje', { id: 'tira-y-afloja', g: 'm', pl: '-' }),
      v('punto muerto', 'noun', 'deadlock|stalemate // die Pattsituation|der Stillstand // çıkmaz // mrtva tačka', { id: 'punto-muerto', g: 'm', pl: 'puntos muertos' }),
      vb('pactar', 'pacto,pacta', 'to agree|to make a pact // vereinbaren|paktieren // anlaşmak // dogovoriti|sklopiti pakt'),
      n('contrapartida', 'f', 'contrapartidas', 'something in return|compensation // die Gegenleistung // karşılık|telafi // protuusluga'),
      n('horquilla', 'f', 'horquillas', 'range (of figures) // die Spanne|Bandbreite // aralık (rakam) // raspon', { id: 'horquilla-rango' }),
      v('margen de maniobra', 'noun', 'room for manoeuvre // der Handlungsspielraum // hareket alanı // manevarski prostor', { id: 'margen-de-maniobra', g: 'm', pl: '-' }),
      v('línea roja', 'noun', 'red line // die rote Linie // kırmızı çizgi // crvena linija', { id: 'linea-roja', g: 'f', pl: 'líneas rojas' }),
      aj('innegociable', 'innegociable', 'non-negotiable // nicht verhandelbar // pazarlık dışı // nepregovarački|o kojem se ne pregovara'),
      aj('inflexible', 'inflexible', 'inflexible|rigid // unnachgiebig // katı|esnek olmayan // nepopustljiv'),
      v('cerrar un trato', 'expression', 'to close a deal // einen Deal abschließen // anlaşmayı kapatmak // zaključiti posao', { id: 'cerrar-un-trato' }),
      v('romper las negociaciones', 'expression', 'to break off negotiations // die Verhandlungen abbrechen // müzakereleri kesmek // prekinuti pregovore', { id: 'romper-las-negociaciones' }),
      vb('apremiar', 'apremio,apremia', 'to press|to be urgent // drängen|eilen // sıkıştırmak|acil olmak // požurivati|biti hitno', { n: 'El tiempo apremia = time is pressing. // Die Zeit drängt. // Zaman daralıyor. // Vrijeme pritiska.' }),
    ],
    s: [
      s('Después de semanas de tira y afloja, firmaron el acuerdo.', 'After weeks of give and take, they signed the agreement. // Nach wochenlangem Hin und Her unterzeichneten sie die Vereinbarung. // Haftalarca süren çekişmeden sonra anlaşmayı imzaladılar. // Nakon sedmica natezanja, potpisali su sporazum.', 'tira y afloja'),
      s('Las conversaciones están en un punto muerto.', 'The talks are at a deadlock. // Die Gespräche stecken in einer Sackgasse. // Görüşmeler çıkmazda. // Razgovori su na mrtvoj tački.', 'punto muerto'),
      s('Pactaron una subida escalonada en tres años.', 'They agreed on a staggered increase over three years. // Sie vereinbarten eine gestaffelte Erhöhung über drei Jahre. // Üç yıla yayılan kademeli bir artışta anlaştılar. // Dogovorili su postepeno povećanje kroz tri godine.', 'Pactaron'),
      s('Aceptamos el plazo, pero queremos una contrapartida.', 'We accept the deadline, but we want something in return. // Wir akzeptieren die Frist, wollen aber eine Gegenleistung. // Süreyi kabul ediyoruz ama bir karşılık istiyoruz. // Prihvatamo rok, ali želimo protuuslugu.', 'contrapartida'),
      s('Nos movemos en una horquilla-rango de precios bastante estrecha.', 'We are working within a fairly narrow price range. // Wir bewegen uns in einer ziemlich engen Preisspanne. // Oldukça dar bir fiyat aralığında hareket ediyoruz. // Krećemo se u prilično uskom rasponu cijena.', 'horquilla'),
      s('Con este presupuesto, el margen de maniobra es mínimo.', 'With this budget, the room for manoeuvre is minimal. // Mit diesem Budget ist der Spielraum minimal. // Bu bütçeyle hareket alanı çok dar. // S ovim budžetom, manevarski prostor je minimalan.', 'margen de maniobra'),
      s('Los despidos son nuestra línea roja.', 'Redundancies are our red line. // Entlassungen sind unsere rote Linie. // İşten çıkarmalar bizim kırmızı çizgimiz. // Otpuštanja su naša crvena linija.', 'línea roja'),
      s('La seguridad de los trabajadores es innegociable.', 'Workers’ safety is non-negotiable. // Die Sicherheit der Arbeiter ist nicht verhandelbar. // İşçilerin güvenliği pazarlık konusu değil. // Sigurnost radnika nije predmet pregovora.', 'innegociable'),
      s('Si te muestras tan inflexible, no llegaremos a ningún sitio.', 'If you are so inflexible, we won’t get anywhere. // Wenn du so unnachgiebig bist, kommen wir nicht weiter. // Bu kadar katı olursan hiçbir yere varamayız. // Ako budeš tako nepopustljiv, nećemo nikud stići.', 'inflexible'),
      s('Cerramos el trato con un apretón de manos.', 'We closed the deal with a handshake. // Wir besiegelten den Deal per Handschlag. // Anlaşmayı el sıkışarak kapattık. // Posao smo zaključili rukovanjem.', 'Cerramos el trato'),
      s('Ninguna de las partes quiere romper las negociaciones.', 'Neither side wants to break off negotiations. // Keine Seite will die Verhandlungen abbrechen. // Taraflardan hiçbiri müzakereleri kesmek istemiyor. // Nijedna strana ne želi prekinuti pregovore.', 'romper las negociaciones'),
      s('El tiempo apremia: el contrato vence el viernes.', 'Time is pressing: the contract expires on Friday. // Die Zeit drängt: Der Vertrag läuft am Freitag aus. // Zaman daralıyor: sözleşme cuma sona eriyor. // Vrijeme pritiska: ugovor ističe u petak.', 'apremia'),
    ],
    x: [
      M('definition_matching', [['punto muerto', 'situación en la que no se avanza'], ['contrapartida', 'lo que se recibe a cambio'], ['línea roja', 'límite que no se está dispuesto a cruzar'], ['horquilla', 'margen entre una cifra mínima y otra máxima']], { i: MT }),
      C('synonym_selection', '¿Qué palabra es sinónimo de «inflexible»?', ['intransigente', 'innegociable', 'flexible'], 0),
      K('word_categorization', [['progress // Fortschritt // ilerleme // napredak', ['cerrar un trato', 'pactar', 'ceder']], ['blockage // Blockade // tıkanma // blokada', ['el punto muerto', 'romper las negociaciones', 'mostrarse inflexible']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t1 d6 a11',
  },
  2: {
    i: 'Conditions with precision: siempre y cuando / siempre que (provided that), con tal de que (as long as, so that), a condición de que (on condition that), a no ser que / a menos que / salvo que (unless), en caso de que (in case) — all + subjunctive. Excepto si / salvo si + indicative. // Bedingungen. // Koşullar. // Uslovi.',
    r: 'siempre-y-cuando con-tal-de-que a-condicion-de-que en-caso-de-que salvo-que',
    v: [
      v('a menos que', 'conjunction', 'unless // es sei denn|außer wenn // … -medikçe // osim ako', { id: 'a-menos-que' }),
    ],
    s: [
      s('Firmaremos siempre y cuando se revise la subida cada año.', 'We will sign provided that the increase is reviewed every year. // Wir unterschreiben, sofern die Erhöhung jedes Jahr überprüft wird. // Artış her yıl gözden geçirildiği sürece imzalarız. // Potpisat ćemo pod uslovom da se povećanje revidira svake godine.', 'siempre y cuando'),
      s('No habrá acuerdo a menos que ambas partes cedan.', 'There will be no agreement unless both sides give way. // Es gibt keine Einigung, es sei denn, beide Seiten geben nach. // İki taraf da taviz vermedikçe anlaşma olmayacak. // Neće biti dogovora osim ako obje strane ne popuste.', 'a menos que'),
      s('Te lo dejo más barato con tal de que me pagues al contado.', 'I’ll let you have it cheaper as long as you pay me in cash. // Ich gebe es dir billiger, solange du bar zahlst. // Peşin ödersen sana daha ucuza bırakırım. // Dat ću ti jeftinije pod uslovom da platiš gotovinom.', 'con tal de que'),
    ],
    g: gn('es-g-conditional-advanced', 'Conditional conjunctions with subjunctive: siempre y cuando / siempre que, con tal de que, a condición de que (restrictive: only if), a no ser que / a menos que / salvo que (exception: unless), en caso de que (possibility). Past reference: imperfect subjunctive (Aceptó siempre que le pagaran antes). Note: siempre que + indicative = whenever (Siempre que viene, trae flores). // Bedingungskonjunktionen mit Subjunktiv. // Dilek kipli koşul bağlaçları. // Uslovni veznici sa subjunktivom.',
      [['Aceptaron la propuesta a condición de que el contrato se firmara antes de junio.', 'They accepted the proposal on condition that the contract was signed before June. // Sie nahmen den Vorschlag unter der Bedingung an, dass der Vertrag vor Juni unterschrieben würde. // Sözleşmenin hazirandan önce imzalanması koşuluyla öneriyi kabul ettiler. // Prihvatili su prijedlog pod uslovom da se ugovor potpiše prije juna.']]),
    x: [
      C('tense_selection', 'Te ayudo con el informe siempre que me ___ los datos hoy.', ['envíes', 'envías', 'enviarás'], 0),
      C('mc_comprehension', '«Siempre que viene, trae pasteles.» ¿Qué significa «siempre que» aquí?', ['Cada vez que.', 'Con la condición de que.', 'A menos que.'], 0),
      Z('multiple_blanks', 'No firmaremos a ___ que mejoren la oferta. En ___ de que no lo hagan, convocaremos una asamblea.', ['menos :: menos,no,condición', 'caso :: caso,cuanto,vez'], 'We won’t sign unless they improve the offer. If they don’t, we’ll call a general meeting. // Wir unterschreiben nicht, es sei denn, sie verbessern das Angebot. Falls nicht, berufen wir eine Versammlung ein. // Teklifi iyileştirmedikçe imzalamayacağız. İyileştirmezlerse bir toplantı çağıracağız. // Nećemo potpisati osim ako ne poboljšaju ponudu. U slučaju da to ne urade, sazvat ćemo skupštinu.'),
      C('tense_selection', 'Dijo que nos haría descuento con tal de que ___ antes del lunes.', ['pagáramos', 'paguemos', 'pagamos'], 0),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Dialogue: a supplier and a client negotiate the terms of a contract. Notice the hypothetical conditional to explore options (Podríamos ceder en el plazo si…), the conditions and the trade-offs. // Einen Vertrag verhandeln. // Sözleşme pazarlığı. // Pregovaranje o ugovoru.',
    r: 'ceder contraoferta plazo margen-de-maniobra contrapartida horquilla-rango siempre-y-cuando',
    v: [
      n('pedido mínimo', 'm', 'pedidos mínimos', 'minimum order // die Mindestbestellmenge // asgari sipariş // minimalna narudžba', { id: 'pedido-minimo' }),
    ],
    s: [
      s('El pedido mínimo es de quinientas unidades.', 'The minimum order is five hundred units. // Die Mindestbestellmenge beträgt fünfhundert Stück. // Asgari sipariş beş yüz adet. // Minimalna narudžba je petsto komada.', 'pedido mínimo'),
      s('Podríamos ceder en el plazo si ustedes aumentan el pedido.', 'We could give way on the deadline if you increase the order. // Wir könnten bei der Frist nachgeben, wenn Sie die Bestellung erhöhen. // Siparişi artırırsanız süre konusunda taviz verebiliriz. // Mogli bismo popustiti oko roka ako povećate narudžbu.', 'Podríamos ceder'),
    ],
    d: dl('We could give way on the deadline // Wir könnten bei der Frist nachgeben // Süre konusunda taviz verebiliriz // Mogli bismo popustiti oko roka', 'Carmen, sales manager of a (fictional) furniture company, negotiates with Andrés, buyer for a (fictional) hotel chain. // Carmen verhandelt mit dem Einkäufer Andrés. (Fiktiv.) // Carmen, alıcı Andrés ile pazarlık ediyor. (Kurgusal.) // Carmen pregovara s kupcem Andrésom. (Izmišljeno.)', [
      ['Andrés', 'Hemos estudiado su oferta. Los muebles nos gustan, pero el precio y el plazo de entrega no nos encajan.', 'We have studied your offer. We like the furniture, but the price and the delivery time don’t suit us. // Wir haben Ihr Angebot geprüft. Die Möbel gefallen uns, aber Preis und Lieferzeit passen nicht. // Teklifinizi inceledik. Mobilyaları beğendik ama fiyat ve teslim süresi bize uymuyor. // Proučili smo Vašu ponudu. Namještaj nam se sviđa, ali cijena i rok isporuke nam ne odgovaraju.'],
      ['Carmen', 'Entiendo. ¿Qué horquilla-rango de precios manejan ustedes?', 'I understand. What price range are you working with? // Verstehe. Mit welcher Preisspanne rechnen Sie? // Anlıyorum. Hangi fiyat aralığında düşünüyorsunuz? // Razumijem. S kojim rasponom cijena računate?'],
      ['Andrés', 'Necesitaríamos un diez por ciento menos y la entrega en ocho semanas, no en doce.', 'We would need ten per cent less and delivery in eight weeks, not twelve. // Wir bräuchten zehn Prozent weniger und Lieferung in acht statt zwölf Wochen. // Yüzde on daha ucuz ve on iki değil sekiz haftada teslim gerekir. // Trebalo bi nam deset posto manje i isporuka za osam sedmica, a ne dvanaest.'],
      ['Carmen', 'Las dos cosas a la vez son difíciles. Podríamos ceder en el plazo si ustedes aumentaran el pedido: con un pedido mayor reorganizamos la producción.', 'Both at once is difficult. We could give way on the deadline if you increased the order: with a bigger order we would reorganise production. // Beides zugleich ist schwierig. Bei der Frist könnten wir nachgeben, wenn Sie die Bestellung erhöhten: Bei einer größeren Bestellung stellen wir die Produktion um. // İkisi birden zor. Siparişi artırırsanız süreden taviz verebiliriz: daha büyük siparişle üretimi yeniden düzenleriz. // Oboje odjednom je teško. Mogli bismo popustiti oko roka kad biste povećali narudžbu: s većom narudžbom reorganizujemo proizvodnju.'],
      ['Andrés', '¿Y el precio?', 'And the price? // Und der Preis? // Peki fiyat? // A cijena?'],
      ['Carmen', 'En precio, nuestro margen de maniobra es pequeño. Un cinco por ciento, siempre y cuando el pago sea a treinta días.', 'On price, our room for manoeuvre is small. Five per cent, provided that payment is within thirty days. // Beim Preis ist unser Spielraum klein. Fünf Prozent, sofern innerhalb von dreißig Tagen gezahlt wird. // Fiyatta hareket alanımız dar. Ödeme otuz gün içinde olursa yüzde beş. // Kod cijene, naš manevarski prostor je mali. Pet posto, pod uslovom da se plati u roku od trideset dana.'],
      ['Andrés', 'Si aceptamos el pago a treinta días y subimos el pedido, ¿llegarían al siete?', 'If we accept payment in thirty days and increase the order, would you go to seven? // Wenn wir die Zahlung in dreißig Tagen akzeptieren und mehr bestellen, würden Sie auf sieben gehen? // Otuz günde ödemeyi kabul edip siparişi artırırsak yediye çıkar mısınız? // Ako prihvatimo plaćanje za trideset dana i povećamo narudžbu, biste li išli na sedam?'],
      ['Carmen', 'Tendría que consultarlo, pero no lo descarto. Le propongo que lo dejemos por escrito y le respondo mañana.', 'I would have to check, but I don’t rule it out. I suggest we put it in writing and I’ll answer you tomorrow. // Das müsste ich klären, aber ich schließe es nicht aus. Ich schlage vor, wir halten es schriftlich fest, und ich antworte Ihnen morgen. // Danışmam gerekir ama ihtimal dışı değil. Yazıya dökelim, yarın size yanıt veririm. // Morala bih to provjeriti, ali ne isključujem. Predlažem da to stavimo na papir, a ja Vam odgovaram sutra.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué ofrece Carmen a cambio de un pedido mayor?', ['Reducir el plazo de entrega.', 'Un descuento del diez por ciento.', 'Muebles gratis.'], 0),
      C('dialogue_comprehension', '¿Con qué condición acepta un cinco por ciento de descuento?', ['Que el pago sea a treinta días.', 'Que el pedido sea menor.', 'Que la entrega sea en doce semanas.'], 0),
      C('dialogue_comprehension', '¿Cómo termina la negociación?', ['Sin cerrar el trato: Carmen lo consultará y responderá al día siguiente.', 'Con el trato cerrado al siete por ciento.', 'Rompiendo las negociaciones.'], 0),
      C('speaker_intention', '¿Para qué usa Carmen el condicional en «Podríamos ceder en el plazo si…»?', ['Para explorar una opción sin comprometerse todavía.', 'Para rechazar la propuesta.', 'Para expresar una orden.'], 0),
    ],
    xa: 'd0 r1',
  },
  4: {
    i: 'De + infinitive as a condition (formal): De aceptarse la propuesta, … (If the proposal is accepted, …); De haberlo sabido, no habría venido (Had I known…). It replaces si + indicative or si + pluperfect subjunctive. Also: en caso de + infinitive / noun (En caso de duda, consulte…). // De + Infinitiv als Bedingung. // Koşul olarak de + mastar. // De + infinitiv kao uslov.',
    r: 'en-caso-de-que',
    v: [
      v('en caso de', 'expression', 'in case of|in the event of // im Falle von // … durumunda // u slučaju', { id: 'en-caso-de' }),
    ],
    s: [
      s('De aceptarse la propuesta, las obras empezarían en enero.', 'If the proposal were accepted, the works would start in January. // Sollte der Vorschlag angenommen werden, begännen die Arbeiten im Januar. // Öneri kabul edilirse çalışmalar ocakta başlar. // Ako se prijedlog prihvati, radovi bi počeli u januaru.', 'De aceptarse'),
      s('De haberlo sabido antes, habríamos cambiado el billete.', 'Had we known earlier, we would have changed the ticket. // Hätten wir es früher gewusst, hätten wir das Ticket umgetauscht. // Daha önce bilseydik bileti değiştirirdik. // Da smo ranije znali, promijenili bismo kartu.', 'De haberlo sabido'),
      s('En caso de incendio, no utilice el ascensor.', 'In the event of fire, do not use the lift. // Im Brandfall den Aufzug nicht benutzen. // Yangın durumunda asansörü kullanmayın. // U slučaju požara, ne koristite lift.', 'En caso de'),
    ],
    g: gn('es-g-conditional-advanced', 'De + simple infinitive = open or hypothetical condition (De seguir así, quebraremos = Si seguimos así…; De ganar, lo invertiría todo = Si ganara…). De + compound infinitive = past unreal condition (De haber llegado antes, lo habríamos visto = Si hubiéramos llegado antes…). Formal and written; the subject usually follows (De ser cierto el rumor…). // De + Infinitiv = Bedingung. // De + mastar = koşul. // De + infinitiv = uslov.',
      [['De ser cierta la noticia, la empresa tendría que rectificar.', 'If the news is true, the company would have to backtrack. // Sollte die Nachricht stimmen, müsste das Unternehmen zurückrudern. // Haber doğruysa şirketin geri adım atması gerekir. // Ako je vijest tačna, kompanija bi morala ispraviti stav.']]),
    x: [
      I('sentence_transformation', 'Rewrite with de + infinitive: “Si hubiera sabido el precio, no lo habría comprado.” // Mit de + Infinitiv. // de + mastar ile. // S de + infinitiv.', 'De haber sabido el precio, no lo habría comprado.'),
      I('sentence_transformation', 'Rewrite with de + infinitive: “Si seguimos así, no terminaremos a tiempo.” // Mit de + Infinitiv. // de + mastar ile. // S de + infinitiv.', 'De seguir así, no terminaremos a tiempo.'),
      C('mc_comprehension', '«De haberlo sabido, te habría llamado.» ¿Qué significa?', ['Si lo hubiera sabido, te habría llamado.', 'Como lo sabía, te llamé.', 'Aunque lo sabía, no te llamé.'], 0),
    ],
    xa: 'o0 t1 d2',
  },
  5: {
    i: 'Read an article on the psychology of negotiation: anchoring, the first offer and the alternative to an agreement. Words: el ancla (anchor), anclar, la contraparte (the other side), la alternativa, la percepción. // Psychologie des Verhandelns. // Pazarlığın psikolojisi. // Psihologija pregovaranja.',
    r: 'negociacion contraoferta horquilla-rango margen-de-maniobra ceder sesgo interlocutor',
    v: [
      n('ancla', 'f', 'anclas', 'anchor // der Anker // çapa // sidro', { n: 'el ancla (feminine noun with el). // el ancla (feminin). // el ancla (dişil). // el ancla (ženski rod).' }),
      vb('anclar', 'anclo,ancla', 'to anchor // verankern // demirlemek|sabitlemek // usidriti'),
      n('contraparte', 'f', 'contrapartes', 'counterpart|the other party // die Gegenseite // karşı taraf // druga strana'),
    ],
    s: [
      s('La primera cifra funciona como un ancla para toda la negociación.', 'The first figure works as an anchor for the whole negotiation. // Die erste Zahl wirkt wie ein Anker für die ganze Verhandlung. // İlk rakam tüm pazarlık için bir çapa işlevi görür. // Prva cifra funkcioniše kao sidro za cijele pregovore.', 'ancla'),
      s('Nuestra mente tiende a anclarse en el primer dato que recibe.', 'Our mind tends to anchor itself to the first piece of data it receives. // Unser Verstand neigt dazu, sich am ersten Wert festzuhalten. // Zihnimiz aldığı ilk veriye takılma eğilimindedir. // Naš um sklon je da se usidri u prvom podatku koji primi.', 'anclarse'),
      s('Conviene conocer bien los intereses de la contraparte.', 'It is wise to know the other side’s interests well. // Man sollte die Interessen der Gegenseite gut kennen. // Karşı tarafın çıkarlarını iyi bilmek gerekir. // Treba dobro poznavati interese druge strane.', 'contraparte'),
    ],
    rd: rd('Anchors and first offers // Anker und erste Angebote // Çapalar ve ilk teklifler // Sidra i prve ponude', 'article',
      'EL ANCLA Y LA PRIMERA CIFRA\nArtículo de divulgación publicado en una revista ficticia de economía.\n\n¿Quién debe hablar primero en una negociación, quien compra o quien vende? La pregunta parece trivial, pero la psicología lleva décadas estudiándola. Uno de los fenómenos mejor documentados es el llamado efecto ancla: cuando tenemos que estimar un valor incierto, tendemos a quedarnos cerca de la primera cifra que hemos oído, aunque sepamos que es arbitraria. En experimentos clásicos de psicología cognitiva, por ejemplo, las estimaciones de los participantes se desplazaban hacia números que se les habían mostrado previamente y que no tenían relación alguna con la pregunta.\n\nEn una negociación, esto significa que la primera oferta no es un simple punto de partida: condiciona el terreno sobre el que se va a discutir. De ahí que muchos manuales recomienden, siempre y cuando se disponga de buena información, ser quien abre con una cifra ambiciosa pero defendible. Una cifra desorbitada, en cambio, puede volverse en contra: la contraparte puede interpretarla como falta de seriedad y levantarse de la mesa.\n\n¿Y si es la otra parte quien ancla primero? Los especialistas aconsejan no responder de inmediato con una contraoferta, que tendería a quedar cerca del ancla, sino desplazar la conversación hacia otros criterios —precios de mercado, costes, alternativas— antes de dar ninguna cifra.\n\nPrecisamente las alternativas son el otro gran factor. Quien sabe qué hará si no hay acuerdo negocia con más tranquilidad, porque conoce su límite. Quien no lo sabe tiende a ceder más de lo necesario por miedo a quedarse sin nada. En el ámbito anglosajón esta idea se conoce con unas siglas en inglés; en español suele hablarse, sencillamente, de la mejor alternativa a un acuerdo negociado.\n\nNada de esto convierte la negociación en una ciencia exacta. Las personas no son calculadoras, y la confianza, la reputación o la relación a largo plazo pesan tanto como las cifras. Pero conocer estos mecanismos ayuda, al menos, a no ser víctima de ellos sin darse cuenta.',
      null,
      [
        q('main_idea', '¿De qué trata principalmente el artículo?', ['De cómo la primera cifra y las alternativas influyen en una negociación.', 'De cómo ganar siempre una negociación.', 'De la historia de los mercados.'], 0),
        q('specific_information', 'Según el texto, ¿qué riesgo tiene una primera cifra desorbitada?', ['Que la otra parte lo interprete como falta de seriedad y se vaya.', 'Que la otra parte la acepte enseguida.', 'Que no tenga ningún efecto.'], 0),
        q('mc_comprehension', '¿Qué se aconseja si la otra parte ancla primero?', ['No responder enseguida con una contraoferta y llevar la conversación a otros criterios.', 'Aceptar la cifra.', 'Hacer una contraoferta inmediata muy cercana.'], 0),
        q('true_false', 'El artículo presenta la negociación como una ciencia exacta.', TF, 1),
        q('contextual_vocabulary', '«Volverse en contra» significa …', ['tener el efecto contrario al deseado', 'cambiar de opinión', 'pasar al otro lado de la mesa'], 0),
      ], [['desorbitado', 'exorbitant // maßlos überhöht // fahiş // pretjeran'], ['de ahí que', 'hence // daher // bu yüzden // otuda'], ['siglas', 'acronym|initials // Abkürzung // kısaltma // skraćenica']]),
    x: [
      W('open_question', 'Have you ever negotiated something (a price, a salary, a deadline)? In 70–90 words, explain what happened and whether the anchor effect played a role. Use at least one conditional clause. // Hast du schon verhandelt? // Hiç pazarlık yaptınız mı? // Jeste li ikad pregovarali?', 70, 90, 'Hace unos años compré un coche de segunda mano. El vendedor pidió un precio bastante alto y, aunque yo había mirado precios en internet, mi contraoferta fue demasiado cercana a su cifra: creo que el ancla funcionó. De haber leído este artículo antes, habría hablado primero de los precios del mercado. Al final pagué un poco más de lo que quería, aunque, siempre que el coche funcione bien, no me arrepiento.', ['situation // Situation // durum // situacija', 'anchor effect // Ankereffekt // çapa etkisi // efekat sidra', 'conditional clause // Bedingungssatz // koşul cümlesi // uslovna rečenica'], { rubric: ['coherence', 'grammar', 'task'] }),
    ],
    xa: 'o0 t1',
  },
  6: {
    i: 'Listen to a radio report on wage negotiations between a (fictional) company and the works council. Words: el comité de empresa, la portavoz, el convenio colectivo, la bonificación, la asamblea, el ultimátum. // Tarifverhandlungen. // Toplu sözleşme pazarlığı. // Kolektivno pregovaranje.',
    r: 'sindicato convenio huelga plantilla salario linea-roja margen-de-maniobra romper-las-negociaciones',
    v: [
      v('comité de empresa', 'noun', 'works council // der Betriebsrat // işyeri temsilciler kurulu // radničko vijeće', { id: 'comite-de-empresa', g: 'm', pl: 'comités de empresa' }),
      v('convenio colectivo', 'noun', 'collective agreement // der Tarifvertrag // toplu iş sözleşmesi // kolektivni ugovor', { id: 'convenio-colectivo', g: 'm', pl: 'convenios colectivos' }),
      n('bonificación', 'f', 'bonificaciones', 'bonus|discount // die Prämie|der Bonus // prim|ikramiye // bonus|popust', { id: 'bonificacion' }),
      n('asamblea', 'f', 'asambleas', 'general meeting|assembly // die Versammlung // genel kurul|meclis // skupština'),
      n('ultimátum', 'm', 'ultimátums', 'ultimatum // das Ultimatum // ültimatom // ultimatum', { id: 'ultimatum' }),
      n('patronal', 'f', 'patronales', 'employers’ association // der Arbeitgeberverband // işveren örgütü // udruženje poslodavaca'),
    ],
    s: [
      s('El comité de empresa representa a toda la plantilla.', 'The works council represents the whole workforce. // Der Betriebsrat vertritt die gesamte Belegschaft. // İşyeri temsilciler kurulu tüm çalışanları temsil eder. // Radničko vijeće predstavlja sve zaposlene.', 'comité de empresa'),
      s('El nuevo convenio colectivo regula la jornada y los salarios.', 'The new collective agreement regulates working hours and wages. // Der neue Tarifvertrag regelt Arbeitszeit und Löhne. // Yeni toplu sözleşme çalışma süresini ve ücretleri düzenliyor. // Novi kolektivni ugovor uređuje radno vrijeme i plate.', 'convenio colectivo'),
      s('Además del sueldo fijo, hay una bonificación por objetivos.', 'In addition to the fixed salary, there is a bonus for targets. // Zusätzlich zum Fixgehalt gibt es eine Zielprämie. // Sabit maaşın yanında hedef primi de var. // Pored fiksne plate, postoji bonus za ciljeve.', 'bonificación'),
      s('La asamblea votará mañana la propuesta de la empresa.', 'The general meeting will vote on the company’s proposal tomorrow. // Die Versammlung stimmt morgen über den Vorschlag des Unternehmens ab. // Genel kurul yarın şirketin önerisini oylayacak. // Skupština će sutra glasati o prijedlogu kompanije.', 'asamblea'),
      s('No aceptamos ultimátums: queremos negociar.', 'We don’t accept ultimatums: we want to negotiate. // Wir akzeptieren keine Ultimaten: Wir wollen verhandeln. // Ültimatom kabul etmiyoruz: müzakere etmek istiyoruz. // Ne prihvatamo ultimatume: želimo pregovarati.', 'ultimátums'),
      s('Sindicatos y patronal firmaron un acuerdo sobre formación.', 'Unions and employers signed an agreement on training. // Gewerkschaften und Arbeitgeber unterzeichneten ein Abkommen zur Weiterbildung. // Sendikalar ve işverenler eğitim konusunda bir anlaşma imzaladı. // Sindikati i poslodavci potpisali su sporazum o obuci.', 'patronal'),
    ],
    x: [
      C('extended_listening', '¿Cómo terminó la reunión?', ['Sin acuerdo, pero con avances y una nueva reunión el lunes.', 'Con el convenio firmado.', 'Con una huelga convocada.'], 0, { a: A6 }),
      C('extended_listening', '¿Cuál es la línea roja del comité?', ['Que la subida se revise cada año.', 'Que no haya bonificaciones.', 'Que el convenio dure un año.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué propone la empresa?', ['Una subida fija más una bonificación ligada a los resultados.', 'Revisiones automáticas cada año.', 'Congelar los salarios.'], 0, { a: A6 }),
      C('speaker_intention', '¿Qué expresa Amaia con «como la empresa no se mueva de su postura, la asamblea decidirá»?', ['Una advertencia.', 'Una felicitación.', 'Un acuerdo.'], 0, { a: A6 }),
      M('listen_match', [['Amaia Etxeberria', 'revisión anual de la subida'], ['Jorge Salcedo', 'bonificación por resultados'], ['El periodista', 'las negociaciones se aplazan']], { a: A6, i: 'Match. // Ordne zu. // Eşleştirin. // Povežite.' }),
    ],
    xa: 'l0 d2',
  },
  7: {
    i: 'Como + subjunctive as a warning or threat: Como no lleguemos a un acuerdo, iremos a la huelga (If we don’t reach…). Como + subjunctive at the start of the sentence = condition (usually negative consequence); como + indicative = cause (Como no llegaban, nos fuimos). Also: ¡Como vuelvas a llegar tarde…! (colloquial warning). // Como + Subjunktiv als Warnung. // Uyarı olarak como + dilek kipi. // Como + subjunktiv kao upozorenje.',
    r: 'ultimatum',
    s: [
      s('Como no lleguemos a un acuerdo, convocaremos una huelga.', 'If we don’t reach an agreement, we’ll call a strike. // Wenn wir uns nicht einigen, rufen wir einen Streik aus. // Anlaşmaya varamazsak greve gideceğiz. // Ako ne postignemo dogovor, sazvat ćemo štrajk.', 'Como no lleguemos'),
      s('Como no salgamos ya, perderemos el tren.', 'If we don’t leave now, we’ll miss the train. // Wenn wir nicht sofort gehen, verpassen wir den Zug. // Hemen çıkmazsak treni kaçıracağız. // Ako odmah ne krenemo, propustit ćemo voz.', 'Como no salgamos'),
      s('Como no llegaban, empezamos la reunión sin ellos.', 'As they weren’t arriving, we started the meeting without them. // Da sie nicht kamen, fingen wir ohne sie an. // Gelmedikleri için toplantıya onlarsız başladık. // Pošto nisu stizali, počeli smo sastanak bez njih.', 'Como no llegaban'),
    ],
    g: gn('es-g-conditional-advanced', 'Como + present subjunctive at the beginning of a sentence = condition with a warning tone (Como sigas así, te vas a quedar sin amigos). Compare como + indicative = cause (Como seguías así, me fui). Typical in speech and in tense negotiations; in formal texts use si or en caso de que. // Como + Subjunktiv = warnende Bedingung; + Indikativ = Grund. // Como + dilek kipi = uyarı; + bildirme = neden. // Como + subjunktiv = upozorenje; + indikativ = razlog.',
      [['Como no nos paguen este mes, tendremos que cerrar.', 'If they don’t pay us this month, we will have to close. // Wenn sie uns diesen Monat nicht bezahlen, müssen wir schließen. // Bu ay bize ödeme yapmazlarsa kapatmak zorunda kalacağız. // Ako nam ne plate ovog mjeseca, morat ćemo zatvoriti.']]),
    x: [
      K('word_categorization', [['condition / warning // Bedingung / Warnung // koşul / uyarı // uslov / upozorenje', ['Como no estudies, suspenderás.', 'Como pierdas las llaves, no entramos.']], ['cause // Grund // neden // razlog', ['Como no estudió, suspendió.', 'Como perdiste las llaves, no entramos.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('tense_selection', 'Como no ___ (bajar) los precios, perderemos clientes.', ['bajemos', 'bajamos', 'bajábamos'], 0),
      I('sentence_transformation', 'Rewrite with “como” as a warning: “Si no firman hoy, retiraremos la oferta.” // Mit como. // como ile. // S como.', 'Como no firmen hoy, retiraremos la oferta.'),
    ],
    xa: 'o0 t2',
  },
  8: {
    i: 'Speaking: negotiate a deal. Open with your proposal (Le propongo lo siguiente…), ask about interests (¿Qué es lo más importante para ustedes?), link concessions to conditions (Si ustedes…, nosotros podríamos…), protect your red lines and summarise (Entonces, si lo he entendido bien…). // Ein Geschäft verhandeln. // Bir anlaşma pazarlığı. // Pregovarati posao.',
    r: 'contrapartida siempre-y-cuando a-menos-que margen-de-maniobra cerrar-un-trato linea-roja',
    v: [
      v('si lo he entendido bien', 'expression', 'if I have understood correctly // wenn ich das richtig verstanden habe // doğru anladıysam // ako sam dobro razumio', { id: 'si-lo-he-entendido-bien' }),
    ],
    s: [
      s('Entonces, si lo he entendido bien, aceptan el precio pero no el plazo.', 'So, if I have understood correctly, you accept the price but not the deadline. // Wenn ich das richtig verstanden habe, akzeptieren Sie den Preis, aber nicht die Frist. // Doğru anladıysam fiyatı kabul ediyorsunuz ama süreyi değil. // Dakle, ako sam dobro razumio, prihvatate cijenu, ali ne i rok.', 'si lo he entendido bien'),
      s('Le propongo lo siguiente: mantenemos el precio y adelantamos la entrega.', 'I propose the following: we keep the price and bring the delivery forward. // Ich schlage Folgendes vor: Wir behalten den Preis und liefern früher. // Şunu öneriyorum: fiyatı koruyup teslimatı öne alalım. // Predlažem sljedeće: zadržimo cijenu i ubrzamo isporuku.', 'Le propongo lo siguiente'),
    ],
    x: [
      R('roleplay', 'You rent out a (fictional) flat. A prospective tenant wants a lower rent. Your red line: no lower than a certain amount. Negotiate using conditions. // Verhandle die Miete. // Kirayı pazarlık edin. // Pregovarajte o kiriji.', [
        ['Inquilina', 'El piso me encanta, pero el alquiler se me va un poco de presupuesto. ¿Habría alguna posibilidad de bajarlo?', 'I love the flat, but the rent is a bit over my budget. Would there be any chance of lowering it? // Die Wohnung gefällt mir sehr, aber die Miete ist etwas über meinem Budget. Gäbe es eine Möglichkeit, sie zu senken? // Daireye bayıldım ama kira bütçemi biraz aşıyor. İndirme ihtimali var mı? // Stan mi se jako sviđa, ali kirija je malo iznad mog budžeta. Postoji li mogućnost da se smanji?'],
        ['Tú', 'Le propongo lo siguiente: …', true],
        ['Inquilina', '¿Y si firmara un contrato de dos años en lugar de uno?', 'And if I signed a two-year contract instead of one? // Und wenn ich einen Vertrag über zwei Jahre statt einem unterschreibe? // Bir yerine iki yıllık sözleşme imzalasam? // A kad bih potpisala ugovor na dvije godine umjesto jedne?'],
        ['Tú', 'En ese caso, podría … siempre y cuando …', true],
        ['Inquilina', 'Me parece razonable. ¿Lo dejamos por escrito?', 'That seems reasonable. Shall we put it in writing? // Das klingt vernünftig. Halten wir es schriftlich fest? // Makul görünüyor. Yazıya dökelim mi? // Čini mi se razumnim. Hoćemo li to staviti na papir?'],
        ['Tú', 'Entonces, si lo he entendido bien, …', true],
      ]),
      P('answer_spoken_question', { q: 'Explica en un minuto qué estrategias usarías en una negociación salarial. Usa al menos dos conectores condicionales (siempre que, a menos que, en caso de que…).', m: 'Primero me informaría bien sobre los salarios del sector, para no dejarme anclar por la primera cifra. Pediría una cantidad ambiciosa pero defendible. Estaría dispuesto a ceder en el sueldo fijo siempre que me ofrecieran más días de teletrabajo o formación. Y, en caso de que no hubiera margen, preguntaría cuándo se podría revisar. A menos que la oferta fuera muy baja, no rompería la negociación el primer día.' }),
    ],
    xa: 'r0 r1',
  },
  9: {
    i: 'Writing: a formal letter confirming an agreement. Refer to the meeting, list the agreed points clearly, state conditions, deadlines and next steps, and ask for confirmation. Phrases: Por la presente, Tal y como acordamos, Les rogamos que nos confirmen… // Ein Bestätigungsschreiben. // Teyit mektubu. // Pismo potvrde dogovora.',
    r: 'por-la-presente tal-y-como siempre-y-cuando a-condicion-de-que plazo contrapartida un-cordial-saludo en-caso-de',
    s: [
      s('Por la presente les confirmamos las condiciones acordadas.', 'We hereby confirm the agreed conditions. // Hiermit bestätigen wir Ihnen die vereinbarten Bedingungen. // İşbu yazıyla kararlaştırılan koşulları teyit ederiz. // Ovim putem Vam potvrđujemo dogovorene uslove.', 'Por la presente', { reg: 'formal' }),
      s('Tal y como acordamos en la reunión, el pago será a treinta días.', 'As agreed at the meeting, payment will be within thirty days. // Wie in der Besprechung vereinbart, erfolgt die Zahlung innerhalb von dreißig Tagen. // Toplantıda kararlaştırdığımız gibi ödeme otuz gün içinde olacak. // Kao što smo dogovorili na sastanku, plaćanje će biti u roku od trideset dana.', 'Tal y como'),
    ],
    x: [
      W('formal_email', 'Write a formal letter (150–180 words) from Carmen (the fictional furniture company) to Andrés (the fictional hotel chain) confirming the agreement: order size, discount, payment terms, delivery time and one condition. Ask for written confirmation. // Bestätige die Vereinbarung. // Anlaşmayı teyit edin. // Potvrdite dogovor.', 150, 180, 'Asunto: Confirmación de acuerdo – pedido de mobiliario\n\nEstimado Sr. Gómez:\n\nTal y como acordamos en nuestra reunión del pasado martes, por la presente le confirmo las condiciones del pedido de mobiliario para sus hoteles (empresas ficticias):\n\n1. Volumen: el pedido será de 1.200 unidades, en lugar de las 900 previstas inicialmente.\n2. Precio: se aplicará un descuento del 7 % sobre la tarifa ofertada, siempre y cuando el pago se realice a treinta días desde la entrega.\n3. Plazo: la entrega se efectuará en un plazo de nueve semanas a partir de la firma del contrato.\n4. En caso de retraso imputable a nuestra empresa, se aplicará la penalización prevista en la cláusula 8.\n\nLe ruego que nos confirme su conformidad por escrito antes del próximo viernes, de modo que podamos reservar la capacidad de producción necesaria.\n\nQuedo a su disposición para cualquier aclaración.\n\nUn cordial saludo,\n\nCarmen Ortega\nDirectora comercial', ['reference to the meeting // Bezug auf das Treffen // toplantıya atıf // osvrt na sastanak', 'numbered points // nummerierte Punkte // numaralı maddeler // numerisane tačke', 'at least one condition with subjunctive // mindestens eine Bedingung mit Subjunktiv // dilek kipli en az bir koşul // barem jedan uslov sa subjunktivom', 'request for confirmation // Bitte um Bestätigung // teyit talebi // zahtjev za potvrdu'], { rubric: ['formality', 'structure', 'grammar', 'task'] }),
      I('grammar_correction', 'Correct the mood: “Aceptamos el descuento a condición de que el pago se realiza a treinta días.” // Korrigiere. // Düzeltin. // Ispravite.', 'Aceptamos el descuento a condición de que el pago se realice a treinta días.'),
    ],
    xa: 'o0 t1',
  },
  10: {
    i: 'Review: negotiation vocabulary, conditional conjunctions, de + infinitive, como + subjunctive and formal confirmation. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('De mantenerse el punto muerto, ambas partes saldrían perdiendo.', 'If the deadlock continues, both sides would lose out. // Sollte die Pattsituation anhalten, würden beide Seiten verlieren. // Çıkmaz sürerse iki taraf da kaybeder. // Ako se mrtva tačka zadrži, obje strane bi izgubile.', 'De mantenerse'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('tense_selection', 'Te lo presto con tal de que me lo ___ el lunes.', ['devuelvas', 'devuelves', 'devolverás'], 0),
      I('sentence_transformation', 'De + infinitive: “Si se confirma la noticia, la bolsa caerá.” // De + Infinitiv. // de + mastar. // De + infinitiv.', 'De confirmarse la noticia, la bolsa caerá.'),
      M('definition_matching', [['tira y afloja', 'negociación con concesiones mutuas'], ['ultimátum', 'última exigencia antes de una ruptura'], ['ancla', 'primera cifra que condiciona la negociación'], ['margen de maniobra', 'libertad para actuar o ceder']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
