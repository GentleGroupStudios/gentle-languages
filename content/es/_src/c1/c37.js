const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A3 = 'Grabación para el curso: cuatro hablantes ficticios se presentan y describen su manera de hablar. — Rocío, de Sevilla: Hola, soy Rocío y soy de Sevilla. En mi casa decimos «lo' + "'" + ' amigo» aspirando la ese, y muchas veces nos comemos la «d» de «cansado» y decimos «cansao». Mucha gente de fuera cree que hablamos deprisa, pero es que somos así de expresivos. — Aitor, de Bilbao: Soy Aitor, de Bilbao. Mi familia habla euskera y castellano, y yo uso los dos cada día. Mi acento en castellano es bastante neutro, aunque me dicen que tengo una entonación un poco particular, y que digo «¿eh?» al final de muchas frases. — Yaiza, de Las Palmas de Gran Canaria: Me llamo Yaiza y soy canaria. Nosotros no usamos «vosotros»: decimos «ustedes» también entre amigos. Pronunciamos la zeta como ese, igual que en América, y cogemos la guagua, no el autobús. Mucha gente dice que sonamos un poco caribeños, y tiene sentido, porque la relación entre Canarias y el Caribe ha sido muy estrecha. — Javier, de Valladolid: Yo soy Javier, de Valladolid. Dicen que en mi tierra se habla el castellano «más puro», pero eso es un mito. Aquí también tenemos rasgos propios: por ejemplo, mucha gente dice «le vi» en lugar de «lo vi» cuando habla de un hombre, y algunos dicen «la dije», que no se considera correcto. Ningún acento es mejor que otro; simplemente, cada uno tiene su historia.';

module.exports = {
  1: {
    i: 'Talking about language varieties: la variedad, el dialecto, el habla, el acento, el estándar (standard), el prestigio (prestige), el deje (a slight accent, a lilt), peninsular, insular. Linguists see all varieties as equally valid; the “standard” is a shared reference, not the “correct” accent. Revise: el dialecto, la entonación, la pronunciación, la norma, normativo. // Über Sprachvarietäten sprechen. // Dil çeşitleri hakkında konuşmak. // Govoriti o jezičkim varijetetima.',
    r: 'dialecto variedad-lengua acento-habla entonacion pronunciacion norma normativo habla',
    v: [
      n('estándar', 'm', 'estándares', 'standard (language) // der Standard|die Standardsprache // standart dil // standard', { id: 'estandar' }),
      n('prestigio', 'm', '-', 'prestige // das Prestige|das Ansehen // prestij|itibar // prestiž|ugled', { id: 'prestigio' }),
      n('deje', 'm', 'dejes', 'slight accent|lilt // der Anklang|der Akzent // şive|ağız // naglasak|prizvuk', { id: 'deje' }),
      aj('peninsular', 'peninsular', 'peninsular (mainland Spain) // auf der Halbinsel|festländisch // yarımadaya ait // poluotočki (kopnena Španija)', { id: 'peninsular' }),
      aj('insular', 'insular', 'insular|island // Insel- // adaya ait // otočki', { id: 'insular' }),
    ],
    s: [
      s('El estándar es una referencia común, no el único modo correcto de hablar.', 'The standard is a common reference, not the only correct way to speak. // Der Standard ist eine gemeinsame Referenz, nicht die einzig richtige Sprechweise. // Standart dil ortak bir referanstır, tek doğru konuşma biçimi değil. // Standard je zajednička referenca, a ne jedini ispravan način govora.', 'estándar'),
      s('Durante siglos, algunas variedades tuvieron más prestigio que otras.', 'For centuries, some varieties had more prestige than others. // Jahrhundertelang hatten manche Varietäten mehr Prestige als andere. // Yüzyıllar boyunca bazı çeşitler diğerlerinden daha prestijliydi. // Stoljećima su neki varijeteti imali veći prestiž od drugih.', 'prestigio'),
      s('Lleva años en Madrid, pero conserva un deje gallego.', 'She’s been in Madrid for years, but she keeps a slight Galician lilt. // Sie lebt seit Jahren in Madrid, hat aber noch einen galicischen Anklang. // Yıllardır Madrid’de ama Galiçya şivesini koruyor. // Godinama je u Madridu, ali čuva galicijski prizvuk.', 'deje'),
      s('El español peninsular y el canario comparten muchas cosas.', 'Peninsular Spanish and Canarian Spanish share a lot. // Das Spanisch der Halbinsel und das kanarische teilen vieles. // Yarımada İspanyolcası ile Kanarya İspanyolcasının birçok ortak yönü var. // Poluotočki i kanarski španski dijele mnogo toga.', 'peninsular'),
      s('El habla insular tiene rasgos propios.', 'Island speech has its own features. // Die Inselsprache hat eigene Merkmale. // Adalardaki konuşmanın kendine özgü özellikleri var. // Otočki govor ima vlastite osobine.', 'insular'),
    ],
    x: [
      M('definition_matching', [['estándar', 'variedad de referencia común'], ['deje', 'rasgos ligeros de un acento'], ['dialecto', 'variedad de una lengua propia de una zona'], ['prestigio', 'buena reputación o valoración social']], { i: MT }),
      C('mc_comprehension', 'Desde la lingüística, ¿qué afirmación es correcta?', ['Todas las variedades son igualmente válidas; el estándar es una referencia compartida.', 'Solo el acento de una ciudad es correcto.', 'Los dialectos son errores.'], 0),
      C('vocabulary_in_context', 'Aunque vive en Londres desde niño, todavía tiene un ___ andaluz.', ['deje', 'estándar', 'prestigio'], 0),
    ],
    xa: 'o0 t2 d3',
  },
  2: {
    i: 'Northern and southern pronunciation in Spain: la distinción (s ≠ z/c: casa ≠ caza; most of Spain), el seseo (z/c pronounced as s; Canary Islands, parts of Andalusia, and all of Latin America), el ceceo (s pronounced like z; parts of Andalusia), la aspiración of final -s (los amigos [loh amigoh]; south, Canaries, Extremadura, Murcia…), loss of intervocalic -d- (cansao; widespread in informal speech), el yeísmo (ll = y; the majority in Spain and America). // Aussprache im Norden und Süden. // Kuzey ve güney telaffuzu. // Izgovor na sjeveru i jugu.',
    r: 'seseo ceceo yeismo pronunciacion acento-habla aspirar-sonido',
    v: [
      n('distinción', 'f', '-', 'distinction (s ≠ z in pronunciation) // die Unterscheidung (s ≠ z) // ayrım (s ≠ z telaffuzu) // razlikovanje (s ≠ z)', { id: 'distincion-fonetica' }),
      n('aspiración', 'f', 'aspiraciones', 'aspiration (of a sound) // die Aspiration|Behauchung // (sesi) hırıltılı söyleme // aspiracija', { id: 'aspiracion' }),
      v('rasgo fonético', 'noun', 'phonetic feature // das lautliche Merkmal // ses özelliği // fonetska osobina', { id: 'rasgo-fonetico', g: 'm', pl: 'rasgos fonéticos' }),
    ],
    s: [
      s('En la mayor parte de España se mantiene la distinción entre «casa» y «caza».', 'In most of Spain the distinction between “casa” and “caza” is maintained. // In den meisten Teilen Spaniens wird zwischen „casa“ und „caza“ unterschieden. // İspanya’nın büyük bölümünde «casa» ile «caza» arasındaki ayrım korunur. // U većem dijelu Španije zadržava se razlika između «casa» i «caza».', 'distinción'),
      s('La aspiración de la ese final es típica del sur de España.', 'The aspiration of final s is typical of southern Spain. // Die Aspiration des s am Wortende ist typisch für Südspanien. // Sözcük sonundaki s’nin h gibi söylenmesi güney İspanya’ya özgüdür. // Aspiracija završnog s tipična je za jug Španije.', 'aspiración'),
      s('En Andalucía muchos hablantes aspiran la ese de «los».', 'In Andalusia many speakers aspirate the s of “los”. // In Andalusien behauchen viele Sprecher das s von „los“. // Endülüs’te birçok konuşucu «los»daki s’yi h gibi söyler. // U Andaluziji mnogi govornici aspiriraju s u «los».', 'aspiran'),
      s('El seseo es un rasgo fonético compartido por Canarias y América.', 'Seseo is a phonetic feature shared by the Canary Islands and Latin America. // Der Seseo ist ein lautliches Merkmal, das die Kanaren und Amerika teilen. // Seseo, Kanarya Adaları ile Amerika’nın paylaştığı bir ses özelliğidir. // Seseo je fonetska osobina zajednička Kanarima i Americi.', 'rasgo fonético'),
    ],
    g: gn('es-g-variation-spain', 'Main pronunciation features in Spain (recognise them; all are legitimate in their areas): (1) Distinción: casa [s] vs caza [θ] — central and northern Spain and parts of the south. (2) Seseo: z and c (before e, i) pronounced [s] (caza = casa) — Canary Islands, parts of Andalusia, and all of Latin America. (3) Ceceo: s pronounced [θ] — parts of Andalusia (less prestigious socially, though linguistically just another option). (4) Aspiration or loss of syllable-final -s: los amigos [loh amigoh], mismo [mihmo] — Andalusia, Extremadura, Murcia, Canaries and other southern areas; often the following vowel opens to mark the plural. (5) Loss of intervocalic -d-: cansao, terminao — widespread in informal speech across Spain, stronger in the south. (6) Yeísmo: ll and y pronounced alike — the majority in Spain and America. (7) Vowel and intonation differences: Canarian intonation close to Caribbean varieties; Galician, Basque and Catalan bilingual areas have characteristic intonations. Grammar: ustedes as the only plural “you” in parts of western Andalusia and the Canaries; Galicia, Asturias, León and the Canaries prefer the simple past (Hoy comí) to the present perfect. In parts of the Basque Country and nearby areas, some speakers use the conditional in si-clauses (Si tendría…), which is not standard. // Regionale Aussprache in Spanien. // İspanya’da bölgesel telaffuz. // Regionalni izgovor u Španiji.', [
      ['En Canarias se dice «ustedes» también entre amigos.', 'In the Canaries people say “ustedes” among friends too. // Auf den Kanaren sagt man auch unter Freunden „ustedes“. // Kanarya’da arkadaşlar arasında da «ustedes» denir. // Na Kanarima se i među prijateljima kaže «ustedes».'],
      ['En Galicia es habitual oír «Hoy comí con mi madre».', 'In Galicia it is common to hear “Hoy comí con mi madre”. // In Galicien hört man oft „Hoy comí con mi madre“. // Galiçya’da «Hoy comí con mi madre» duymak yaygındır. // U Galiciji se često čuje «Hoy comí con mi madre».'],
      ['La forma estándar es «Si tuviera tiempo, iría».', 'The standard form is “Si tuviera tiempo, iría”. // Die Standardform ist „Si tuviera tiempo, iría“. // Standart biçim «Si tuviera tiempo, iría»dır. // Standardni oblik je «Si tuviera tiempo, iría».'],
    ]),
    x: [
      K('word_categorization', [['Seseo // Seseo // Seseo // Seseo', ['«caza» suena como «casa»', 'Canarias y América']], ['Ceceo // Ceceo // Ceceo // Ceceo', ['«casa» suena como «caza»', 'algunas zonas de Andalucía']], ['Aspiración // Aspiration // Aspirasyon // Aspiracija', ['«los amigos» → [loh amigoh]', 'sur de España']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('mc_comprehension', '¿Qué rasgo comparten la mayoría de los hablantes de España y de América?', ['El yeísmo: pronunciar igual «ll» e «y».', 'El ceceo.', 'La distinción entre s y z.'], 0),
      C('true_false', 'El seseo es un error de pronunciación.', TF, 1),
      I('grammar_correction', 'Make the conditional sentence standard: “Si tendría tiempo, te ayudaría.” // Korrigiere. // Düzeltin. // Ispravite.', 'Si tuviera tiempo, te ayudaría.|Si tuviese tiempo, te ayudaría.'),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Listen: four fictional speakers from Seville, Bilbao, Las Palmas de Gran Canaria and Valladolid describe how they speak: aspiration and -d- loss, bilingualism and intonation, ustedes and seseo in the Canaries, leísmo and the myth of the “purest” Spanish. Words: guagua (bus, Canaries and Caribbean), canario, andaluz, el mito. // Vier Akzente, eine Sprache. // Dört ağız, bir dil. // Četiri akcenta, jedan jezik.',
    r: 'seseo aspiracion euskera castellano bilingue entonacion acento-habla',
    v: [
      n('guagua', 'f', 'guaguas', 'bus (Canary Islands, Caribbean) // der Bus (Kanaren, Karibik) // otobüs (Kanarya, Karayipler) // autobus (Kanari, Karibi)', { id: 'guagua', region: 'Canary Islands, Caribbean' }),
      aj('canario', 'canaria', 'Canarian // kanarisch // Kanaryalı // kanarski', { id: 'canario' }),
      aj('andaluz', 'andaluza', 'Andalusian // andalusisch // Endülüslü // andaluzijski', { id: 'andaluz' }),
      n('mito', 'm', 'mitos', 'myth // der Mythos // efsane|mit // mit', { id: 'mito' }),
    ],
    s: [
      s('En Las Palmas cogimos la guagua hasta la playa.', 'In Las Palmas we took the bus to the beach. // In Las Palmas nahmen wir den Bus zum Strand. // Las Palmas’ta plaja otobüsle gittik. // U Las Palmasu smo autobusom otišli do plaže.', 'guagua'),
      s('La cocina canaria usa mucho el gofio y las papas.', 'Canarian cuisine uses a lot of gofio and potatoes. // Die kanarische Küche verwendet viel Gofio und Kartoffeln. // Kanarya mutfağında gofio ve patates çok kullanılır. // Kanarska kuhinja mnogo koristi gofio i krompir.', 'canaria'),
      s('El acento andaluz tiene muchas variantes.', 'The Andalusian accent has many variants. // Der andalusische Akzent hat viele Varianten. // Endülüs ağzının birçok çeşidi var. // Andaluzijski akcent ima mnogo varijanti.', 'andaluz'),
      s('Que en una región se hable «mejor» que en otra es un mito.', 'That people speak “better” in one region than in another is a myth. // Dass man in einer Region „besser“ spricht als in einer anderen, ist ein Mythos. // Bir bölgede diğerinden «daha iyi» konuşulduğu bir efsanedir. // Da se u jednoj regiji govori «bolje» nego u drugoj je mit.', 'mito'),
    ],
    x: [
      C('extended_listening', '¿Qué rasgos de su habla menciona Rocío?', ['La aspiración de la ese y la pérdida de la «d» en palabras como «cansado».', 'El uso de «ustedes».', 'El leísmo.'], 0, { a: A3 }),
      C('extended_listening', '¿Qué cuenta Aitor de su situación lingüística?', ['Que usa euskera y castellano cada día.', 'Que solo habla castellano.', 'Que no entiende el euskera.'], 0, { a: A3 }),
      C('extended_listening', '¿Qué rasgos del habla canaria explica Yaiza?', ['El uso de «ustedes» en lugar de «vosotros», el seseo y palabras como «guagua».', 'La aspiración de la jota.', 'El uso de «vos».'], 0, { a: A3 }),
      C('extended_listening', '¿Qué dice Javier sobre el castellano «más puro»?', ['Que es un mito: Valladolid también tiene rasgos propios.', 'Que se habla en Valladolid.', 'Que se habla en Bilbao.'], 0, { a: A3 }),
      C('speaker_intention', '¿Por qué menciona Yaiza la relación entre Canarias y el Caribe?', ['Para explicar por qué los canarios suenan algo caribeños.', 'Para hablar de vacaciones.', 'Para criticar el Caribe.'], 0, { a: A3 }),
    ],
    xa: 'l0 d1',
  },
  4: {
    i: 'Le, la, lo: leísmo, laísmo and loísmo. Standard: lo/la for direct objects, le for indirect objects. Leísmo: le as a direct object (Le vi ayer for “I saw him”) — common in central and northern Spain; with masculine singular persons it is accepted by the RAE (Le vi / Lo vi). Courtesy leísmo with usted (Le saludo atentamente) is also widespread. Laísmo (*La dije la verdad) and loísmo (*Lo di un regalo) are not accepted in the standard. Latin America and most of Andalusia and the Canaries keep the etymological system (lo/la/le). // Leísmo, laísmo, loísmo. // Leísmo, laísmo, loísmo. // Leísmo, laísmo, loísmo.',
    r: 'castellano norma normativo',
    v: [
      n('leísmo', 'm', '-', 'leísmo (le as direct object) // der Leísmo // leísmo (le’nin düz nesne olarak kullanımı) // leísmo', { id: 'leismo' }),
      n('laísmo', 'm', '-', 'laísmo (la as indirect object) // der Laísmo // laísmo // laísmo', { id: 'laismo' }),
      n('loísmo', 'm', '-', 'loísmo (lo as indirect object) // der Loísmo // loísmo // loísmo', { id: 'loismo' }),
      v('complemento directo', 'noun', 'direct object // das Akkusativobjekt // düz nesne // direktni objekat', { id: 'complemento-directo', g: 'm', pl: 'complementos directos' }),
      v('complemento indirecto', 'noun', 'indirect object // das Dativobjekt // dolaylı nesne // indirektni objekat', { id: 'complemento-indirecto', g: 'm', pl: 'complementos indirectos' }),
    ],
    s: [
      s('Decir «A Juan le vi ayer» es un caso de leísmo aceptado.', 'Saying “A Juan le vi ayer” is a case of accepted leísmo. // „A Juan le vi ayer“ ist ein akzeptierter Leísmo. // «A Juan le vi ayer» demek kabul gören bir leísmo örneğidir. // Reći «A Juan le vi ayer» je slučaj prihvaćenog leísma.', 'leísmo'),
      s('«La dije que viniera» es un ejemplo de laísmo.', '“La dije que viniera” is an example of laísmo. // „La dije que viniera“ ist ein Beispiel für Laísmo. // «La dije que viniera» bir laísmo örneğidir. // «La dije que viniera» je primjer laísma.', 'laísmo'),
      s('El loísmo es poco frecuente y no se acepta en la norma.', 'Loísmo is rare and not accepted in the standard. // Der Loísmo ist selten und in der Norm nicht akzeptiert. // Loísmo nadirdir ve normda kabul edilmez. // Loísmo je rijedak i nije prihvaćen u normi.', 'loísmo'),
      s('En «Compré el pan», «el pan» es el complemento directo.', 'In “I bought the bread”, “the bread” is the direct object. // In „Compré el pan“ ist „el pan“ das Akkusativobjekt. // «Compré el pan» cümlesinde «el pan» düz nesnedir. // U «Compré el pan», «el pan» je direktni objekat.', 'complemento directo'),
      s('En «Le di el libro a Marta», «a Marta» es el complemento indirecto.', 'In “I gave Marta the book”, “a Marta” is the indirect object. // In „Le di el libro a Marta“ ist „a Marta“ das Dativobjekt. // «Le di el libro a Marta» cümlesinde «a Marta» dolaylı nesnedir. // U «Le di el libro a Marta», «a Marta» je indirektni objekat.', 'complemento indirecto'),
    ],
    g: gn('es-g-leismo-laismo-loismo', 'Standard (etymological) system: direct object lo/la/los/las (Vi a Juan → Lo vi; Vi a Ana → La vi; Compré el pan → Lo compré); indirect object le/les, regardless of gender (Le di el libro a Ana; Les escribí a mis padres). Leísmo = using le/les for direct objects. (1) Leísmo with a masculine singular person (Le vi ayer = Lo vi ayer, referring to a man) is widespread in central and northern Spain and accepted by the RAE. (2) Leísmo of courtesy with usted (Le acompaño a la salida; Le saludo atentamente) is common and tolerated. (3) Leísmo with things (*El libro, le compré) or in the plural (Les vi) is discouraged. Laísmo = la/las as indirect object for women (*La dije la verdad → Le dije la verdad), typical of parts of central Castile; not accepted in the standard. Loísmo = lo/los as indirect object (*Lo di un regalo → Le di un regalo); rare and not accepted. Latin America and most of Andalusia and the Canaries keep the etymological system. For learners: the safest choice is the etymological system (lo/la for direct objects), which is correct everywhere. // Leísmo, Laísmo, Loísmo. // Leísmo, laísmo, loísmo. // Leísmo, laísmo, loísmo.', [
      ['A tu hermano lo vi en el parque.', 'I saw your brother in the park. // Deinen Bruder habe ich im Park gesehen. // Kardeşini parkta gördüm. // Tvog brata sam vidio u parku.'],
      ['A tu hermana le dije que la esperábamos.', 'I told your sister we were waiting for her. // Deiner Schwester sagte ich, dass wir auf sie warteten. // Kız kardeşine onu beklediğimizi söyledim. // Tvojoj sestri sam rekao da je čekamo.'],
      ['Le saludo atentamente.', 'Yours faithfully (lit. I greet you attentively). // Mit freundlichen Grüßen. // Saygılarımla. // S poštovanjem.'],
    ]),
    x: [
      C('correct_sentence_selection', 'Which sentence is correct in the standard? // Welcher Satz ist standardsprachlich? // Hangisi standart dilde doğru? // Koja je standardna?', ['A María le regalé un libro.', 'A María la regalé un libro.', 'A María lo regalé un libro.'], 0),
      C('correct_sentence_selection', 'Which sentence is correct in the standard? // Welcher Satz ist richtig? // Hangisi doğru? // Koja je tačna?', ['Los documentos, los firmé ayer.', 'Los documentos, les firmé ayer.', 'Los documentos, le firmé ayer.'], 0),
      K('word_categorization', [['Accepted // Akzeptiert // Kabul görür // Prihvaćeno', ['A Pedro le vi ayer.', 'A Pedro lo vi ayer.', 'Le di las llaves a Ana.']], ['Not standard // Nicht Standard // Standart dışı // Nije standardno', ['La dije a Ana la verdad.', 'Lo di a Pedro un regalo.']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      Z('fill_blank', 'A mi abuela ___ escribí una carta por su cumpleaños.', ['le :: le,la,lo'], 'I wrote my grandmother a letter for her birthday. // Meiner Großmutter schrieb ich einen Brief zum Geburtstag. // Büyükanneme doğum günü için bir mektup yazdım. // Baki sam napisao pismo za rođendan.'),
    ],
    xa: 'o0 t1',
  },
  5: {
    i: 'Read: “Un puente entre dos orillas” — Canarian Spanish as a bridge between Spain and America: seseo, ustedes, the simple past, vocabulary like guagua, papa and millo (maize), and the historical ties between the islands and the Caribbean through emigration and return. Words: el vínculo, la emigración, el retorno, el millo. // Kanarisches Spanisch. // Kanarya İspanyolcası. // Kanarski španski.',
    r: 'guagua canario papa seseo insular peninsular emigracion vinculo retorno',
    v: [
      n('millo', 'm', '-', 'maize|corn (Canary Islands) // der Mais (Kanaren) // mısır (Kanarya) // kukuruz (Kanari)', { id: 'millo', region: 'Canary Islands' }),
    ],
    s: [
      s('En Canarias, el millo es la palabra habitual para el maíz.', 'In the Canaries, “millo” is the usual word for maize. // Auf den Kanaren ist „millo“ das übliche Wort für Mais. // Kanarya’da «millo» mısır için kullanılan olağan sözcüktür. // Na Kanarima je «millo» uobičajena riječ za kukuruz.', 'millo'),
      s('Los vínculos entre las islas y Venezuela siguen vivos.', 'The links between the islands and Venezuela are still alive. // Die Verbindungen zwischen den Inseln und Venezuela leben weiter. // Adalar ile Venezuela arasındaki bağlar hâlâ canlı. // Veze između otoka i Venecuele još su žive.', 'vínculos'),
      s('Tras años en Cuba, su abuelo emprendió el retorno a Tenerife.', 'After years in Cuba, his grandfather made the return journey to Tenerife. // Nach Jahren in Kuba kehrte sein Großvater nach Teneriffa zurück. // Küba’da geçen yıllardan sonra dedesi Tenerife’ye dönüş yoluna çıktı. // Nakon godina na Kubi, njegov djed se vratio na Tenerife.', 'retorno'),
    ],
    rd: rd('A bridge between two shores // Eine Brücke zwischen zwei Ufern // İki kıyı arasında bir köprü // Most između dvije obale', 'article',
      'UN PUENTE ENTRE DOS ORILLAS\nTexto divulgativo escrito para el curso.\n\nQuien llega a Canarias desde la Península nota enseguida que algo suena distinto. No es solo el clima ni el paisaje volcánico: es la manera de hablar. Y quien llega desde Cuba, Venezuela o Puerto Rico suele notar lo contrario: que algo suena familiar.\n\nEl español de Canarias comparte rasgos con el de Andalucía occidental, de donde procedía una parte importante de los primeros pobladores castellanos tras la conquista de las islas en el siglo XV. Como en buena parte de Andalucía, en Canarias se practica el seseo: «caza» y «casa» suenan igual. También es habitual aspirar o debilitar la ese final de sílaba. Y, en lugar de «vosotros», se usa «ustedes» en todos los contextos, incluso entre amigos o con niños, igual que en América.\n\nEn la gramática, los canarios prefieren con frecuencia el pretérito indefinido para hablar de hechos recientes: «Hoy desayuné temprano», donde en Madrid se diría «Hoy he desayunado temprano». En el vocabulario, además de palabras compartidas con América, como «papa» o «guagua», hay términos propios o de origen portugués, reflejo del contacto histórico con navegantes y comerciantes de esa lengua, y algunos restos de las lenguas de la población aborigen, sobre todo en topónimos.\n\nPero el rasgo que más llama la atención es la cercanía con el español del Caribe. Esa cercanía no es casual. Durante siglos, las islas fueron escala obligada en las rutas entre Europa y América, y muchos canarios emigraron a Cuba, Venezuela o Puerto Rico. Algunos regresaron; otros mantuvieron el vínculo a través de cartas, visitas y negocios familiares. En las últimas décadas, el movimiento también se ha producido en sentido contrario, con la llegada a las islas de personas procedentes de Venezuela y Cuba, muchas de ellas descendientes de canarios. Ese ir y venir ha dejado huella en la entonación, en el vocabulario y en la música.\n\nPor eso se dice a menudo que el español de Canarias es un puente entre dos orillas. No es una variedad «a medio camino», ni una mezcla imperfecta, sino una modalidad con personalidad propia, que recuerda que el español es, desde hace siglos, una lengua atlántica.',
      null,
      [
        q('main_idea', '¿Cuál es la idea principal del texto?', ['El español de Canarias tiene rasgos propios y una estrecha relación histórica con el español del Caribe.', 'En Canarias se habla igual que en Madrid.', 'El español de Canarias es una mezcla imperfecta.'], 0),
        q('specific_information', '¿De dónde procedía una parte importante de los primeros pobladores castellanos?', ['De Andalucía occidental.', 'De Galicia.', 'De Cuba.'], 0),
        q('mc_comprehension', '¿Qué tiempo verbal prefieren con frecuencia los canarios para hechos recientes?', ['El pretérito indefinido: «Hoy desayuné temprano».', 'El pretérito perfecto: «Hoy he desayunado».', 'El futuro.'], 0),
        q('true_false', 'Según el texto, la cercanía con el español del Caribe es casual.', TF, 1),
        q('mc_comprehension', '¿Qué quiere decir que el español es «una lengua atlántica»?', ['Que se ha formado y extendido a ambos lados del océano a través del contacto entre continentes.', 'Que solo se habla en las islas.', 'Que nació en el mar.'], 0),
      ], [['escala', 'stopover // der Zwischenhalt // ara durak // usputna stanica'], ['topónimo', 'place name // der Ortsname // yer adı // toponim'], ['aborigen', 'aboriginal|native // eingeboren // yerli // starosjedilački']]),
    x: [
      C('long_reading', '¿Qué dos movimientos de población menciona el texto?', ['La emigración de canarios a América y, más recientemente, la llegada a las islas de personas de Venezuela y Cuba.', 'Solo el turismo europeo.', 'La emigración a Alemania.'], 0),
      M('definition_matching', [['guagua', 'autobús'], ['papa', 'patata'], ['millo', 'maíz'], ['ustedes', 'plural de «tú» y de «usted»']], { i: 'Match the Canarian and peninsular words. // Ordne zu. // Eşleştirin. // Povežite.' }),
      C('mc_comprehension', '¿Cómo describe el autor el español de Canarias al final?', ['Como una modalidad con personalidad propia.', 'Como un dialecto en peligro.', 'Como una mezcla sin reglas.'], 0),
    ],
    xa: 'r0 o0',
  },
  6: {
    i: 'Bilingual Spain: under the 1978 Constitution, Spanish (castellano) is the official language of the State, and the other languages of Spain are also official in their autonomous communities according to their statutes: Catalan (Catalonia, Balearic Islands; called valenciano in the Valencian Community), Galician (Galicia), Basque/euskera (Basque Country and the Basque-speaking area of Navarre); Aranese (Occitan) in the Val d’Aran. Words: la lengua cooficial, el bilingüismo, la inmersión lingüística, la lengua propia, el estatuto de autonomía, la diversidad lingüística. Sensitive topic: language policies are debated; present views as views. // Zweisprachiges Spanien. // İki dilli İspanya. // Dvojezična Španija.',
    r: 'cooficial bilinguismo bilingue castellano euskera catalan-lengua gallego-lengua valenciano-lengua lengua-materna inmersion-linguistica estatuto-de-autonomia',
    v: [
      v('lengua cooficial', 'noun', 'co-official language // die kooffizielle Sprache // eş resmî dil // suslužbeni jezik', { id: 'lengua-cooficial', g: 'f', pl: 'lenguas cooficiales' }),
      v('lengua propia', 'noun', 'own language (of a region) // die eigene Sprache (einer Region) // (bir bölgenin) kendi dili // vlastiti jezik (regije)', { id: 'lengua-propia', g: 'f', pl: 'lenguas propias' }),
      v('diversidad lingüística', 'noun', 'linguistic diversity // die sprachliche Vielfalt // dil çeşitliliği // jezička raznolikost', { id: 'diversidad-linguistica', g: 'f', pl: '-' }),
    ],
    s: [
      s('El gallego es lengua cooficial en Galicia.', 'Galician is a co-official language in Galicia. // Galicisch ist in Galicien kooffizielle Sprache. // Galiçyaca Galiçya’da eş resmî dildir. // Galicijski je suslužbeni jezik u Galiciji.', 'lengua cooficial'),
      s('El modelo de inmersión lingüística genera debate entre las familias.', 'The language immersion model generates debate among families. // Das Immersionsmodell löst unter Familien Debatten aus. // Dil içine dalma modeli aileler arasında tartışma yaratıyor. // Model jezičke imerzije izaziva raspravu među porodicama.', 'inmersión lingüística'),
      s('Cada estatuto de autonomía regula el uso de la lengua propia.', 'Each statute of autonomy regulates the use of the region’s own language. // Jedes Autonomiestatut regelt den Gebrauch der eigenen Sprache. // Her özerklik statüsü bölgenin kendi dilinin kullanımını düzenler. // Svaki statut autonomije uređuje upotrebu vlastitog jezika.', 'estatuto de autonomía'),
      s('La diversidad lingüística es parte del patrimonio cultural.', 'Linguistic diversity is part of the cultural heritage. // Sprachliche Vielfalt ist Teil des kulturellen Erbes. // Dil çeşitliliği kültürel mirasın bir parçasıdır. // Jezička raznolikost dio je kulturnog naslijeđa.', 'diversidad lingüística'),
    ],
    x: [
      M('word_matching', [['gallego', 'Galicia'], ['euskera', 'País Vasco y zona vascófona de Navarra'], ['catalán / valenciano', 'Cataluña, Baleares, Comunidad Valenciana'], ['aranés', 'Valle de Arán']], { i: 'Match languages and areas. // Ordne Sprachen und Gebiete zu. // Dilleri ve bölgeleri eşleştirin. // Povežite jezike i područja.' }),
      C('mc_comprehension', 'Según la Constitución de 1978, ¿qué estatus tienen las otras lenguas de España?', ['Son también oficiales en sus comunidades autónomas, según sus estatutos.', 'No tienen ningún reconocimiento.', 'Son oficiales en todo el Estado.'], 0),
      C('appropriate_response', 'A classmate asks: “¿Es bueno o malo el modelo de inmersión?” A neutral, balanced answer? // Eine ausgewogene Antwort? // Dengeli bir cevap? // Uravnotežen odgovor?', ['Hay opiniones muy distintas: unos destacan que garantiza el conocimiento de ambas lenguas; otros piden más presencia del castellano.', 'Es malo, y punto.', 'Es perfecto y nadie lo discute.'], 0),
    ],
    xa: 'o0 t1',
  },
  7: {
    i: 'Read: “Préstamos, calcos y convivencia” — Spanish in contact with Catalan, Galician and Basque: everyday words that entered general Spanish (paella and capicúa from Catalan/Valencian, morriña from Galician, órdago from Basque according to the most widely accepted etymology), and influence in intonation and some constructions. Words: el contacto de lenguas, la interferencia, el préstamo, capicúa, órdago. Revise: el calco, la morriña, la paella. // Spanisch im Kontakt. // Temas hâlindeki İspanyolca. // Španski u kontaktu.',
    r: 'calco prestamo-palabra morrina paella lengua-cooficial diversidad-linguistica bilinguismo',
    v: [
      v('contacto de lenguas', 'noun', 'language contact // der Sprachkontakt // dil teması // jezički kontakt', { id: 'contacto-de-lenguas', g: 'm', pl: '-' }),
      n('interferencia', 'f', 'interferencias', 'interference (linguistic) // die Interferenz // girişim (dilbilim) // interferencija', { id: 'interferencia' }),
      aj('capicúa', 'capicúa', 'palindromic (number) // spiegelbildlich (Zahl) // tersten de aynı okunan (sayı) // palindromski (broj)', { id: 'capicua' }),
      n('órdago', 'm', 'órdagos', 'all-in bet (card game mus)|bold challenge // der Alles-oder-nichts-Einsatz // her şeyi ortaya koyma // sve ili ništa (ulog)', { id: 'ordago' }),
    ],
    s: [
      s('El contacto de lenguas es una fuente constante de palabras nuevas.', 'Language contact is a constant source of new words. // Sprachkontakt ist eine ständige Quelle neuer Wörter. // Dil teması sürekli bir yeni sözcük kaynağıdır. // Jezički kontakt stalan je izvor novih riječi.', 'contacto de lenguas'),
      s('Algunas interferencias se notan sobre todo en la entonación.', 'Some interference is noticeable above all in intonation. // Manche Interferenzen bemerkt man vor allem an der Intonation. // Bazı girişimler en çok tonlamada fark edilir. // Neke interferencije primjećuju se prije svega u intonaciji.', 'interferencias'),
      s('El 12321 es un número capicúa.', '12321 is a palindromic number. // 12321 ist eine spiegelbildliche Zahl. // 12321 tersten de aynı okunan bir sayıdır. // 12321 je palindromski broj.', 'capicúa'),
      s('El sindicato lanzó un órdago a la empresa.', 'The union threw down a bold challenge to the company. // Die Gewerkschaft stellte das Unternehmen vor ein Alles-oder-nichts. // Sendika şirkete her şeyi ortaya koyan bir meydan okuma yaptı. // Sindikat je firmi postavio ultimatum sve ili ništa.', 'órdago'),
    ],
    rd: rd('Loans, calques and coexistence // Lehnwörter, Lehnübersetzungen und Zusammenleben // Alıntılar, çeviri alıntılar ve bir arada yaşam // Posuđenice, kalkovi i suživot', 'article',
      'PRÉSTAMOS, CALCOS Y CONVIVENCIA\nTexto divulgativo escrito para el curso.\n\nCuando dos lenguas conviven durante siglos en el mismo territorio, es inevitable que se influyan. Es lo que ocurre en España entre el castellano y las demás lenguas peninsulares: el catalán (llamado valenciano en la Comunidad Valenciana), el gallego y el euskera. Los lingüistas llaman a este fenómeno contacto de lenguas, y estudian sus efectos sin juzgarlos.\n\nEl efecto más visible es el préstamo de palabras. Muchas personas que usan a diario «paella» o «capicúa» no saben que proceden del valenciano y del catalán, respectivamente: «capicúa» viene de una expresión que significa, más o menos, «cabeza y cola». Del gallego ha pasado al español general «morriña», esa nostalgia suave de la tierra que tantos emigrantes gallegos llevaron por el mundo. Y del vasco procede, según la etimología más aceptada, «órdago», la apuesta máxima en el mus, un juego de cartas muy popular, que hoy usamos también para hablar de cualquier desafío arriesgado.\n\nLa influencia no se limita al vocabulario. En las zonas bilingües, el castellano adquiere a menudo una entonación característica, y aparecen construcciones influidas por la otra lengua, que los especialistas llaman interferencias. Algunas pasan desapercibidas; otras se consideran ajenas al estándar y se corrigen en la escuela. Del mismo modo, las otras lenguas también han recibido, durante siglos, una gran cantidad de préstamos y calcos del castellano.\n\nConviene subrayar que el contacto no significa necesariamente conflicto ni empobrecimiento. Muchas lenguas del mundo se han enriquecido gracias a sus vecinas, y la mayoría de las personas bilingües pasan de una lengua a otra con naturalidad. Otra cuestión distinta son los debates políticos y educativos sobre el uso de cada lengua, en los que existen posturas muy diversas y que conviene abordar con respeto a todas ellas.\n\nPara quien aprende español, el contacto de lenguas es, sobre todo, una invitación a la curiosidad: detrás de una palabra tan cotidiana como «paella» hay siglos de historia compartida.',
      null,
      [
        q('main_idea', '¿De qué trata el texto?', ['De los efectos del contacto entre el castellano y las demás lenguas de España, especialmente los préstamos.', 'De la historia política de España.', 'De cómo se cocina la paella.'], 0),
        q('specific_information', '¿De qué lengua procede «morriña»?', ['Del gallego.', 'Del vasco.', 'Del catalán.'], 0),
        q('mc_comprehension', '¿Qué es una interferencia, según el texto?', ['Una construcción influida por otra lengua en zonas bilingües.', 'Un error de ortografía.', 'Un tipo de préstamo del inglés.'], 0),
        q('true_false', 'Según el texto, el contacto de lenguas siempre empobrece a las lenguas.', TF, 1),
        q('mc_comprehension', '¿Cómo trata el texto los debates políticos sobre las lenguas?', ['Los distingue del fenómeno lingüístico y pide abordarlos con respeto a todas las posturas.', 'Toma partido por una postura.', 'Dice que no existen.'], 0),
      ], [['mus', 'mus (Spanish card game) // Mus (spanisches Kartenspiel) // mus (İspanyol kâğıt oyunu) // mus (španska kartaška igra)'], ['desapercibido', 'unnoticed // unbemerkt // fark edilmeyen // neprimijećen'], ['ajeno', 'alien to|outside // fremd // yabancı|dışında // stran']]),
    x: [
      M('word_matching', [['paella', 'valenciano'], ['capicúa', 'catalán'], ['morriña', 'gallego'], ['órdago', 'vasco (según la etimología más aceptada)']], { i: 'Match the word and its origin. // Ordne Wort und Herkunft zu. // Sözcük ve kökenini eşleştirin. // Povežite riječ i porijeklo.' }),
      C('long_reading', '¿Qué significa aproximadamente la expresión de la que viene «capicúa»?', ['«Cabeza y cola».', '«Número feliz».', '«Ida y vuelta».'], 0),
      C('mc_comprehension', 'Según el texto, ¿las otras lenguas de España han recibido préstamos del castellano?', ['Sí, también durante siglos.', 'No, nunca.', 'Solo en el siglo XXI.'], 0),
    ],
    xa: 'r0 o0',
  },
  8: {
    i: 'Dialogue: Lucía, a student from Cádiz who has moved to Salamanca (fictional), worries that her accent is “wrong” after a classmate’s comment; her linguistics lecturer reassures her. Key ideas: no hay acentos mejores; adapt register, not identity. Phrases: hablar fino (to speak “posh”, colloquial), acomplejarse (to feel self-conscious). // Ist mein Akzent falsch? // Aksanım yanlış mı? // Je li moj akcent pogrešan?',
    r: 'acento-habla andaluz aspiracion seseo ceceo prestigio estandar mito',
    v: [
      vb('acomplejarse', 'me acomplejo,se acompleja', 'to feel self-conscious // Komplexe bekommen // kompleks yapmak|utanmak // dobiti kompleks', { id: 'acomplejarse' }),
      v('hablar fino', 'expression', 'to speak “posh” (colloquial) // vornehm reden // kibar konuşmak (gündelik) // govoriti otmjeno', { id: 'hablar-fino', reg: 'colloquial' }),
    ],
    s: [
      s('No tienes que acomplejarte por tu forma de hablar.', 'You don’t have to feel self-conscious about the way you speak. // Du musst wegen deiner Sprechweise keine Komplexe haben. // Konuşma şeklin yüzünden kompleks yapmana gerek yok. // Ne trebaš imati komplekse zbog načina na koji govoriš.', 'acomplejarte'),
      s('Mi prima dice que en la capital todos hablan fino.', 'My cousin says that in the capital everyone speaks posh. // Meine Cousine sagt, in der Hauptstadt redet jeder vornehm. // Kuzenim başkentte herkesin kibar konuştuğunu söylüyor. // Moja rođaka kaže da u glavnom gradu svi govore otmjeno.', 'hablan fino', { reg: 'colloquial' }),
    ],
    d: dl('Is my accent wrong? // Ist mein Akzent falsch? // Aksanım yanlış mı? // Je li moj akcent pogrešan?', 'After class at the University of Salamanca, Lucía, from Cádiz, talks to her linguistics lecturer, Dr Herrero. (Fictional characters.) // Lucía spricht mit ihrem Linguistikdozenten. (Fiktiv.) // Lucía dilbilim hocasıyla konuşuyor. (Kurgusal.) // Lucía razgovara s profesorom lingvistike. (Izmišljeni likovi.)', [
      ['Lucía', 'Profesor, ¿tiene un minuto? Es que un compañero me ha dicho que hablo «mal» porque me como las eses. Y ahora me da corte participar en clase.', 'Professor, have you got a minute? A classmate told me I speak “badly” because I swallow my s’s. And now I feel embarrassed to take part in class. // Herr Professor, haben Sie eine Minute? Ein Kommilitone sagte, ich spreche „schlecht“, weil ich die s verschlucke. Jetzt traue ich mich nicht mehr, mich zu melden. // Hocam, bir dakikanız var mı? Bir arkadaşım s’leri yuttuğum için «kötü» konuştuğumu söyledi. Şimdi derste konuşmaya utanıyorum. // Profesore, imate li minut? Kolega mi je rekao da govorim «loše» jer gutam s. Sad me je sramota javljati se na času.'],
      ['Dr. Herrero', 'Siéntate, Lucía. Lo primero: no hablas mal. Hablas andaluz. La aspiración de la ese es un rasgo de una variedad con siglos de historia y millones de hablantes.', 'Sit down, Lucía. First of all: you don’t speak badly. You speak Andalusian. Aspirating the s is a feature of a variety with centuries of history and millions of speakers. // Setz dich, Lucía. Erstens: Du sprichst nicht schlecht. Du sprichst Andalusisch. Die Aspiration des s ist ein Merkmal einer Varietät mit jahrhundertelanger Geschichte und Millionen Sprechern. // Otur, Lucía. Her şeyden önce: kötü konuşmuyorsun. Endülüs ağzıyla konuşuyorsun. S’nin h gibi söylenmesi yüzyıllık tarihi ve milyonlarca konuşucusu olan bir çeşidin özelliğidir. // Sjedi, Lucía. Prvo: ne govoriš loše. Govoriš andaluzijski. Aspiracija s je osobina varijeteta sa stoljećima historije i milionima govornika.'],
      ['Lucía', 'Ya, pero en los medios casi todos hablan como aquí, ¿no? Como si ese fuera el bueno.', 'Yes, but in the media almost everyone speaks like here, don’t they? As if that were the right one. // Ja, aber in den Medien sprechen fast alle wie hier, oder? Als ob das das richtige wäre. // Evet ama medyada neredeyse herkes buradaki gibi konuşuyor, değil mi? Sanki doğrusu oymuş gibi. // Da, ali u medijima skoro svi govore kao ovdje, zar ne? Kao da je to ono pravo.'],
      ['Dr. Herrero', 'Eso tiene que ver con el prestigio, no con la corrección. El estándar es útil como referencia común, pero que un acento sea más frecuente en la televisión no lo convierte en mejor. De hecho, cada vez se oyen más acentos en los medios.', 'That has to do with prestige, not correctness. The standard is useful as a common reference, but an accent being more frequent on television doesn’t make it better. In fact, more and more accents are heard in the media. // Das hat mit Prestige zu tun, nicht mit Korrektheit. Der Standard ist als gemeinsame Referenz nützlich, aber dass ein Akzent im Fernsehen häufiger ist, macht ihn nicht besser. Tatsächlich hört man in den Medien immer mehr Akzente. // Bunun prestijle ilgisi var, doğrulukla değil. Standart dil ortak referans olarak yararlıdır ama bir aksanın televizyonda daha sık duyulması onu daha iyi yapmaz. Aslında medyada giderek daha fazla aksan duyuluyor. // To ima veze s prestižom, a ne s ispravnošću. Standard je koristan kao zajednička referenca, ali to što je neki akcent češći na televiziji ne čini ga boljim. Zapravo, u medijima se čuje sve više akcenata.'],
      ['Lucía', '¿Y debería intentar cambiar mi acento? ¿Hablar más fino?', 'And should I try to change my accent? Speak more posh? // Und sollte ich versuchen, meinen Akzent zu ändern? Vornehmer reden? // Aksanımı değiştirmeye mi çalışmalıyım? Daha kibar mı konuşmalıyım? // I trebam li pokušati promijeniti akcent? Govoriti otmjenije?'],
      ['Dr. Herrero', 'Eso es decisión tuya. Lo que sí te recomiendo es adaptar el registro: en una exposición académica, cuidar la claridad, el vocabulario y el ritmo. Pero adaptar el registro no significa renunciar a tu identidad. No tienes por qué acomplejarte.', 'That’s your decision. What I do recommend is adapting your register: in an academic presentation, take care of clarity, vocabulary and pace. But adapting your register doesn’t mean giving up your identity. You don’t need to feel self-conscious. // Das ist deine Entscheidung. Was ich empfehle, ist das Register anzupassen: bei einem Referat auf Klarheit, Wortschatz und Tempo achten. Aber das Register anzupassen heißt nicht, auf deine Identität zu verzichten. // Bu senin kararın. Benim önerim üslubu uyarlaman: akademik bir sunumda açıklığa, kelime seçimine ve hıza dikkat etmek. Ama üslubu uyarlamak kimliğinden vazgeçmek demek değil. Kompleks yapmana gerek yok. // To je tvoja odluka. Ono što preporučujem jeste da prilagodiš registar: u akademskom izlaganju paziš na jasnoću, vokabular i tempo. Ali prilagoditi registar ne znači odreći se identiteta. Ne trebaš imati komplekse.'],
      ['Lucía', 'Gracias. Me quedo mucho más tranquila. Y la próxima vez que me lo digan, les explico lo de la aspiración.', 'Thank you. I feel much calmer. And next time someone says it, I’ll explain the aspiration thing to them. // Danke. Jetzt bin ich viel ruhiger. Und wenn es mir wieder jemand sagt, erkläre ich ihm die Sache mit der Aspiration. // Teşekkürler. Çok rahatladım. Bir dahaki sefere biri söylerse ona aspirasyonu anlatırım. // Hvala. Mnogo sam mirnija. A sljedeći put kad mi neko to kaže, objasnit ću mu stvar s aspiracijom.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Por qué está preocupada Lucía?', ['Porque un compañero le dijo que habla mal por aspirar las eses.', 'Porque ha suspendido un examen.', 'Porque no entiende al profesor.'], 0),
      C('dialogue_comprehension', '¿Qué diferencia hace el profesor entre prestigio y corrección?', ['Que un acento más frecuente en los medios tiene más prestigio, pero no es más correcto.', 'Que el prestigio y la corrección son lo mismo.', 'Que el acento andaluz no tiene prestigio.'], 0),
      C('dialogue_comprehension', '¿Qué le recomienda el profesor?', ['Adaptar el registro en situaciones académicas sin renunciar a su identidad.', 'Cambiar completamente su acento.', 'No hablar en clase.'], 0),
      C('appropriate_response', 'Someone says: “Los canarios hablan mal porque no usan vosotros.” A respectful, informed answer? // Eine respektvolle Antwort? // Saygılı bir cevap? // Uljudan odgovor?', ['No es hablar mal: es un rasgo de su variedad, igual que en toda América.', 'Tienes razón, hablan fatal.', 'Me da igual.'], 0),
    ],
    xa: 'd0 o0',
  },
  9: {
    i: 'Speaking: describe a variety — “Así se habla en mi región” (or a variety of Spanish you know). Describe two or three features (pronunciation, grammar, vocabulary), give examples, mention a myth or prejudice and explain why it is not accurate. Use neutral, descriptive language: se caracteriza por, es frecuente que, se tiende a. // Eine Varietät beschreiben. // Bir dil çeşidini anlatmak. // Opisati varijetet.',
    r: 'variedad-lengua rasgo-fonetico entonacion deje estandar prestigio mito bilinguismo',
    s: [
      s('Esta variedad se caracteriza, sobre todo, por su entonación.', 'This variety is characterised, above all, by its intonation. // Diese Varietät zeichnet sich vor allem durch ihre Intonation aus. // Bu çeşit her şeyden önce tonlamasıyla öne çıkar. // Ovaj varijetet se karakteriše prije svega intonacijom.', 'se caracteriza'),
    ],
    x: [
      P('presentation', { q: 'Describe a variety (2 minutes): your region’s way of speaking (in Spanish or your language) or a Spanish variety you know. Include 2–3 features with examples, one myth or prejudice, and why it is not accurate. // Beschreibe eine Varietät. // Bir dil çeşidini anlatın. // Opišite varijetet.', m: 'Voy a hablar del español de Canarias, que conozco porque viví dos años en Tenerife. Se caracteriza, en primer lugar, por el seseo: «caza» y «casa» se pronuncian igual. En segundo lugar, se usa «ustedes» en lugar de «vosotros», incluso entre amigos: «¿Ustedes vienen esta noche?». Y, en el vocabulario, es frecuente oír palabras como «guagua» para el autobús o «papa» para la patata. Un prejuicio bastante extendido es que los canarios hablan «como los de América» porque no saben hablar «el español de verdad». Es un mito: el español de Canarias tiene su propia historia, ligada a Andalucía y al Caribe, y es tan correcto como cualquier otra variedad. A mí, personalmente, me encanta su entonación, tranquila y melódica.' }),
      P('answer_spoken_question', { q: '¿Crees que los medios de comunicación deberían reflejar más acentos? ¿Por qué? // Sollten die Medien mehr Akzente zeigen? // Medya daha fazla aksan yansıtmalı mı? // Trebaju li mediji prikazivati više akcenata?', m: 'Creo que sí, porque los medios influyen en lo que consideramos prestigioso. Si se oyen distintos acentos, la gente entiende que todos son válidos. Eso sí, lo importante es que el mensaje sea claro, sea cual sea el acento.' }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: varieties and standard, pronunciation in Spain (distinción, seseo, ceceo, aspiración, yeísmo), leísmo/laísmo/loísmo, Canarian Spanish, bilingual Spain and languages in contact. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Ningún acento es mejor que otro; cada uno cuenta una historia.', 'No accent is better than another; each one tells a story. // Kein Akzent ist besser als ein anderer; jeder erzählt eine Geschichte. // Hiçbir aksan diğerinden üstün değildir; her biri bir hikâye anlatır. // Nijedan akcent nije bolji od drugog; svaki priča neku priču.', 'Ningún acento es mejor que otro'),
    ],
    xm: 6, xmAll: true,
    x: [
      M('definition_matching', [['seseo', 'pronunciar la z como s'], ['laísmo', 'usar «la» como complemento indirecto'], ['lengua cooficial', 'lengua oficial junto al castellano en una comunidad'], ['guagua', 'autobús en Canarias y el Caribe']], { i: MT }),
      C('correct_sentence_selection', 'Which sentence follows the standard? // Welcher Satz ist Standard? // Hangisi standart? // Koja je standardna?', ['A mi madre le compré flores.', 'A mi madre la compré flores.', 'A mi madre lo compré flores.'], 0),
      C('mc_comprehension', '¿Qué palabra procede del gallego?', ['morriña', 'órdago', 'capicúa'], 0),
    ],
    xa: 'd0 o0 l0',
  },
};
