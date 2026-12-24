const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A6 = 'Mensaje de voz de Beatriz Lago, responsable de selección de la empresa Hidrotec (personaje y empresa ficticios), a un candidato. — Buenas tardes, Javier. Le llamo de Hidrotec en relación con el proceso de selección para el puesto de técnico de proyectos. En primer lugar, quería agradecerle de nuevo el tiempo que nos dedicó en la entrevista y el interés que ha mostrado por la empresa. Lamentablemente, tengo que comunicarle que en esta ocasión hemos optado por otra candidatura, cuyo perfil se ajustaba algo más a las necesidades concretas del equipo. Quiero subrayar que la decisión no ha sido fácil: su experiencia en gestión del agua nos pareció muy interesante y el comité valoró especialmente la claridad de su presentación. Si le parece bien, nos gustaría conservar su currículum para futuros procesos, ya que es probable que abramos nuevas vacantes a lo largo del año. Y, por supuesto, si desea recibir comentarios más detallados sobre la entrevista, puede escribirme y le respondo con mucho gusto. De nuevo, gracias, y le deseo mucha suerte en su búsqueda.';

module.exports = {
  1: {
    i: 'Register at work: cordial, escueto (curt, very brief), protocolario (formal, by protocol), campechano (down-to-earth, hearty), cortante (curt, sharp), brusco (abrupt), distendido (relaxed), cercano (approachable), la jerarquía, el tratamiento (form of address), la diplomacia. Revise: seco, el trato, el tacto, tutear, tratar de usted. // Register im Beruf. // İş yerinde üslup. // Registar na poslu.',
    r: 'cordial seco trato tacto tutear tratar-de-usted',
    v: [
      aj('escueto', 'escueta', 'curt|very brief // knapp|kurz angebunden // kısa ve kuru // šturo|kratak'),
      aj('protocolario', 'protocolaria', 'formal|ceremonial // protokollarisch|förmlich // protokole uygun|resmî // protokolaran'),
      aj('campechano', 'campechana', 'down-to-earth|hearty // leutselig|bodenständig // samimi|halktan // srdačan|neusiljen'),
      aj('cortante', 'cortante', 'curt|sharp (tone) // schroff // ters|sert (ton) // osoran|oštar'),
      aj('brusco', 'brusca', 'abrupt|brusque // schroff|abrupt // kaba|ani // grub|nagao'),
      aj('distendido', 'distendida', 'relaxed (atmosphere) // entspannt|locker // rahat|gevşek // opušten'),
      aj('cercano', 'cercana', 'approachable|friendly // nahbar // samimi|yakın // pristupačan|blizak', { id: 'cercano-trato' }),
      n('jerarquía', 'f', 'jerarquías', 'hierarchy // die Hierarchie // hiyerarşi // hijerarhija', { id: 'jerarquia' }),
      n('tratamiento', 'm', 'tratamientos', 'form of address // die Anrede // hitap biçimi // oslovljavanje', { id: 'tratamiento-cortesia' }),
      n('diplomacia', 'f', '-', 'diplomacy|tact // die Diplomatie // diplomasi // diplomatija'),
    ],
    s: [
      s('Su respuesta fue tan escueta que no supe si estaba enfadado.', 'His reply was so curt that I didn’t know if he was angry. // Seine Antwort war so knapp, dass ich nicht wusste, ob er verärgert war. // Cevabı o kadar kısaydı ki kızgın mı bilemedim. // Njegov odgovor bio je toliko štur da nisam znao je li ljut.', 'escueta'),
      s('El acto fue muy protocolario: discursos, saludos y fotos.', 'The event was very formal: speeches, greetings and photos. // Die Veranstaltung war sehr förmlich: Reden, Begrüßungen und Fotos. // Tören çok resmîydi: konuşmalar, selamlar ve fotoğraflar. // Događaj je bio vrlo protokolaran: govori, pozdravi i fotografije.', 'protocolario'),
      s('El director es muy campechano y saluda a todo el mundo por su nombre.', 'The director is very down-to-earth and greets everyone by name. // Der Direktor ist sehr leutselig und grüßt alle mit Namen. // Müdür çok samimi, herkesi adıyla selamlıyor. // Direktor je vrlo srdačan i svakoga pozdravlja po imenu.', 'campechano'),
      s('No hace falta ser tan cortante con los clientes.', 'There’s no need to be so curt with customers. // Man muss mit den Kunden nicht so schroff sein. // Müşterilere bu kadar ters davranmaya gerek yok. // Nema potrebe biti tako osoran s klijentima.', 'cortante'),
      s('Me molestó su tono brusco en la reunión.', 'His abrupt tone in the meeting bothered me. // Sein schroffer Ton in der Besprechung hat mich gestört. // Toplantıdaki kaba tonu beni rahatsız etti. // Smetao mi je njegov grub ton na sastanku.', 'brusco'),
      s('La comida de equipo fue muy distendida.', 'The team lunch was very relaxed. // Das Teamessen war sehr locker. // Ekip yemeği çok rahat geçti. // Timski ručak bio je vrlo opušten.', 'distendida'),
      s('Mi nueva jefa es exigente, pero muy cercana.', 'My new boss is demanding but very approachable. // Meine neue Chefin ist anspruchsvoll, aber sehr nahbar. // Yeni müdürüm titiz ama çok samimi. // Moja nova šefica je zahtjevna, ali vrlo pristupačna.', 'cercana'),
      s('En esta empresa la jerarquía se nota hasta en el ascensor.', 'In this company you notice the hierarchy even in the lift. // In dieser Firma spürt man die Hierarchie sogar im Aufzug. // Bu şirkette hiyerarşi asansörde bile hissediliyor. // U ovoj firmi hijerarhija se primjećuje čak i u liftu.', 'jerarquía'),
      s('En las cartas oficiales se usa un tratamiento más formal.', 'A more formal form of address is used in official letters. // In offiziellen Briefen verwendet man eine förmlichere Anrede. // Resmî mektuplarda daha resmî bir hitap kullanılır. // U službenim pismima koristi se formalnije oslovljavanje.', 'tratamiento'),
      s('Hizo falta mucha diplomacia para resolver el conflicto.', 'A lot of diplomacy was needed to resolve the conflict. // Es brauchte viel Diplomatie, um den Konflikt zu lösen. // Çatışmayı çözmek için çok diplomasi gerekti. // Trebalo je mnogo diplomatije da se riješi sukob.', 'diplomacia'),
    ],
    x: [
      K('word_categorization', [['positive // positiv // olumlu // pozitivno', ['cercano', 'campechano', 'distendido', 'cordial']], ['negative // negativ // olumsuz // negativno', ['cortante', 'brusco', 'seco']], ['neutral, formal // neutral, förmlich // nötr, resmî // neutralno, formalno', ['protocolario', 'escueto']]], { i: 'Sort the adjectives. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('synonym_selection', '¿Qué palabra es sinónimo de «cortante» referido al tono?', ['brusco', 'distendido', 'cercano'], 0),
      M('definition_matching', [['escueto', 'breve, sin nada de más'], ['protocolario', 'que sigue las normas formales de un acto'], ['campechano', 'sencillo y abierto en el trato'], ['jerarquía', 'orden de mando en una organización']], { i: MT }),
    ],
    xa: 'o0 t2 d6 a8',
  },
  2: {
    i: 'Changing register: the same message can be informal (Oye, ¿me pasas el informe?), neutral (¿Me podrías pasar el informe?) or formal (Le agradecería que me enviara el informe). Formal features: usted, conditional and imperfect subjunctive, nominal style, full sentences, no slang. Phrases: un cordial saludo, quedo a su disposición, en nombre de. // Registerwechsel. // Üslup değişimi. // Promjena registra.',
    r: 'estimado atentamente sin-otro-particular de-antemano agradecer',
    v: [
      v('un cordial saludo', 'expression', 'kind regards // mit freundlichen Grüßen // saygılarımla // srdačan pozdrav', { id: 'un-cordial-saludo' }),
      v('quedo a su disposición', 'expression', 'I remain at your disposal // ich stehe Ihnen zur Verfügung // emrinizdeyim|hizmetinizdeyim // stojim Vam na raspolaganju', { id: 'quedo-a-su-disposicion', reg: 'formal' }),
      v('en nombre de', 'expression', 'on behalf of // im Namen von // … adına // u ime', { id: 'en-nombre-de' }),
    ],
    s: [
      s('Un cordial saludo y gracias por su atención.', 'Kind regards and thank you for your attention. // Mit freundlichen Grüßen und danke für Ihre Aufmerksamkeit. // Saygılarımla, ilginiz için teşekkürler. // Srdačan pozdrav i hvala na pažnji.', 'Un cordial saludo'),
      s('Para cualquier duda, quedo a su disposición.', 'For any questions, I remain at your disposal. // Bei Fragen stehe ich Ihnen gern zur Verfügung. // Herhangi bir sorunuz için emrinizdeyim. // Za sva pitanja stojim Vam na raspolaganju.', 'quedo a su disposición', { reg: 'formal' }),
      s('Le escribo en nombre de la asociación de vecinos.', 'I am writing to you on behalf of the residents’ association. // Ich schreibe Ihnen im Namen des Anwohnervereins. // Size mahalle derneği adına yazıyorum. // Pišem Vam u ime udruženja stanara.', 'en nombre de'),
      s('Le agradecería que me enviara el informe antes del viernes.', 'I would be grateful if you could send me the report before Friday. // Ich wäre Ihnen dankbar, wenn Sie mir den Bericht vor Freitag schicken könnten. // Raporu cumadan önce gönderirseniz minnettar olurum. // Bio bih Vam zahvalan da mi pošaljete izvještaj prije petka.', 'Le agradecería que'),
    ],
    g: gn('es-g-register-shifts', 'Register shifts change several features at once: address (tú → usted), verb forms (imperative → ¿podría…? / le agradecería que + imperfect subjunctive), vocabulary (mandar → enviar, arreglar → solucionar, pedir → solicitar), structure (short sentences → nominal style) and openings and closings (Hola → Estimada Sra. …; Un abrazo → Un cordial saludo). Mixing registers in one text sounds odd. // Registerwechsel auf mehreren Ebenen. // Üslup değişimi birçok düzeyde. // Promjena registra na više razina.',
      [['Oye, mándame el archivo. → ¿Podría enviarme el archivo, por favor? → Le agradecería que me remitiera el archivo.', 'Hey, send me the file. → Could you send me the file, please? → I would be grateful if you could forward the file to me. // Schick mir mal die Datei. → Könnten Sie mir die Datei schicken? → Ich wäre Ihnen dankbar, wenn Sie mir die Datei übermittelten. // Dosyayı yollasana. → Dosyayı gönderebilir misiniz? → Dosyayı iletirseniz minnettar olurum. // Pošalji mi fajl. → Biste li mi mogli poslati fajl? → Bio bih Vam zahvalan da mi proslijedite fajl.']]),
    x: [
      O('sentence_ordering', 'Order from most informal to most formal. // Ordne von informell bis formell. // En samimiden en resmîye sıralayın. // Poredajte od najneformalnijeg do najformalnijeg.', 'Oye, ¿me pasas el informe? || ¿Me podrías pasar el informe? || ¿Podría enviarme el informe? || Le agradecería que me remitiera el informe.'),
      I('sentence_transformation', 'Make it formal: “Oye, arréglame esto cuanto antes.” → Le agradecería que … // Formell. // Resmîleştirin. // Formalno.', 'Le agradecería que lo solucionara a la mayor brevedad.|Le agradecería que lo solucionara cuanto antes.|Le agradecería que lo solucionase a la mayor brevedad.'),
      M('word_matching', [['mandar', 'enviar'], ['pedir', 'solicitar'], ['arreglar', 'solucionar'], ['decir', 'comunicar'], ['dar', 'facilitar']], { i: 'Match informal and formal verbs. // Ordne informell und formell zu. // Samimi ve resmî fiilleri eşleştirin. // Povežite neformalne i formalne glagole.' }),
    ],
    xa: 'o0 t3',
  },
  3: {
    i: 'Dialogue: a phone call in which an employee must tell an important client that a delivery will be late. Notice the softening strategies: preparing the ground (Quería comentarle una cosa), explaining, apologising and offering solutions. // Ein schwieriges Telefonat. // Zor bir telefon görüşmesi. // Težak telefonski razgovor.',
    r: 'retraso disculpa tacto plazo malentendido lamentablemente',
    v: [
      v('me temo que', 'expression', 'I’m afraid that // ich fürchte, dass // korkarım ki // bojim se da', { id: 'me-temo-que' }),
      v('quedar mal', 'expression', 'to make a bad impression|to let someone down // schlecht dastehen|einen schlechten Eindruck machen // mahcup olmak|kötü izlenim bırakmak // ispasti loš|obrukati se', { id: 'quedar-mal' }),
    ],
    s: [
      s('Me temo que no podremos entregarlo el lunes.', 'I’m afraid we won’t be able to deliver it on Monday. // Ich fürchte, wir können es nicht am Montag liefern. // Korkarım pazartesi teslim edemeyeceğiz. // Bojim se da to nećemo moći isporučiti u ponedjeljak.', 'Me temo que'),
      s('No quiero quedar mal con un cliente tan importante.', 'I don’t want to let down such an important client. // Ich will bei einem so wichtigen Kunden nicht schlecht dastehen. // Bu kadar önemli bir müşteriye mahcup olmak istemiyorum. // Ne želim ispasti loše pred tako važnim klijentom.', 'quedar mal'),
    ],
    d: dl('I wanted to mention something // Ich wollte Ihnen etwas sagen // Size bir şey söylemek istiyordum // Htjela sam Vam nešto reći', 'Nerea, from a (fictional) printing company, calls the client Mr Valverde. (Fictional characters and companies.) // Nerea ruft den Kunden Herrn Valverde an. (Fiktiv.) // Nerea, müşteri Bay Valverde’yi arıyor. (Kurgusal.) // Nerea zove klijenta g. Valverdea. (Izmišljeno.)', [
      ['Nerea', 'Buenos días, señor Valverde. Soy Nerea, de Gráficas Albar. ¿Tiene un momento? Quería comentarle una cosa sobre su pedido.', 'Good morning, Mr Valverde. This is Nerea from Gráficas Albar. Do you have a moment? I wanted to mention something about your order. // Guten Morgen, Herr Valverde. Hier Nerea von Gráficas Albar. Haben Sie einen Moment? Ich wollte Ihnen etwas zu Ihrer Bestellung sagen. // Günaydın Bay Valverde. Ben Gráficas Albar’dan Nerea. Bir dakikanız var mı? Siparişinizle ilgili bir şey söylemek istiyordum. // Dobro jutro, gospodine Valverde. Ovdje Nerea iz Gráficas Albar. Imate li trenutak? Htjela sam Vam nešto reći o Vašoj narudžbi.'],
      ['Sr. Valverde', 'Dígame. ¿Algún problema con los catálogos?', 'Go ahead. Any problem with the catalogues? // Bitte. Gibt es ein Problem mit den Katalogen? // Buyurun. Kataloglarla ilgili bir sorun mu var? // Izvolite. Ima li problema s katalozima?'],
      ['Nerea', 'Me temo que sí. Una de las máquinas se averió ayer y, aunque ya la están reparando, no podremos entregarlos el lunes, como habíamos acordado.', 'I’m afraid so. One of the machines broke down yesterday and, although it is already being repaired, we won’t be able to deliver them on Monday as agreed. // Leider ja. Eine Maschine ist gestern ausgefallen, und obwohl sie schon repariert wird, können wir sie nicht wie vereinbart am Montag liefern. // Korkarım evet. Makinelerden biri dün bozuldu; tamir ediliyor ama anlaştığımız gibi pazartesi teslim edemeyeceğiz. // Bojim se da da. Jedna mašina se jučer pokvarila i, iako se već popravlja, nećemo ih moći isporučiti u ponedjeljak, kako smo se dogovorili.'],
      ['Sr. Valverde', 'Vaya, eso me complica mucho las cosas. La feria empieza el miércoles.', 'Oh dear, that makes things very difficult for me. The fair starts on Wednesday. // Oje, das macht es mir sehr schwer. Die Messe beginnt am Mittwoch. // Eyvah, bu işimi çok zorlaştırıyor. Fuar çarşamba başlıyor. // Joj, to mi mnogo komplikuje stvari. Sajam počinje u srijedu.'],
      ['Nerea', 'Lo entiendo perfectamente y le pido disculpas. Por eso le llamo con tiempo: podemos tener la mitad el martes a primera hora y el resto el martes por la tarde. ¿Le serviría?', 'I understand perfectly and I apologise. That’s why I’m calling in good time: we can have half on Tuesday first thing and the rest on Tuesday afternoon. Would that work for you? // Das verstehe ich vollkommen und entschuldige mich. Deshalb rufe ich rechtzeitig an: Die Hälfte können wir Dienstag früh liefern, den Rest Dienstagnachmittag. Würde Ihnen das passen? // Çok iyi anlıyorum, özür dilerim. Bu yüzden erkenden arıyorum: yarısını salı sabah erken, kalanını salı öğleden sonra teslim edebiliriz. İşinizi görür mü? // Potpuno razumijem i izvinjavam se. Zato Vas zovem na vrijeme: polovinu možemo imati u utorak rano ujutro, a ostatak u utorak poslijepodne. Bi li Vam to odgovaralo?'],
      ['Sr. Valverde', 'Si me lo garantiza, me vale. No puedo quedar mal con los expositores.', 'If you guarantee it, that’s fine. I can’t let the exhibitors down. // Wenn Sie es garantieren, passt es. Ich darf bei den Ausstellern nicht schlecht dastehen. // Garanti ederseniz olur. Katılımcılara mahcup olamam. // Ako mi to garantujete, može. Ne smijem se obrukati pred izlagačima.'],
      ['Nerea', 'Se lo garantizo. Además, como compensación, no le cobraremos el transporte. Le confirmo todo por correo esta misma mañana.', 'I guarantee it. Also, by way of compensation, we won’t charge you for transport. I’ll confirm everything by email this very morning. // Das garantiere ich. Außerdem berechnen wir Ihnen als Ausgleich den Transport nicht. Ich bestätige alles heute Vormittag per E-Mail. // Garanti ediyorum. Ayrıca telafi olarak nakliye ücreti almayacağız. Her şeyi bu sabah e-postayla teyit ediyorum. // Garantujem. Osim toga, kao kompenzaciju, nećemo Vam naplatiti prevoz. Sve ću Vam potvrditi mejlom još jutros.'],
      ['Sr. Valverde', 'Se lo agradezco. Y gracias por avisar con tiempo.', 'I appreciate it. And thank you for letting me know in good time. // Danke. Und danke, dass Sie rechtzeitig Bescheid gegeben haben. // Teşekkür ederim. Erkenden haber verdiğiniz için de sağ olun. // Hvala Vam. I hvala što ste javili na vrijeme.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Cómo prepara Nerea la mala noticia?', ['Pregunta si tiene un momento y anuncia que quiere comentarle algo.', 'Da la noticia sin saludar.', 'Envía un mensaje de texto.'], 0),
      C('dialogue_comprehension', '¿Qué compensación ofrece la empresa?', ['No cobrar el transporte.', 'Un descuento del cincuenta por ciento.', 'Regalar más catálogos.'], 0),
      C('speaker_intention', '¿Para qué dice Nerea «Por eso le llamo con tiempo»?', ['Para mostrar responsabilidad y reducir el impacto de la noticia.', 'Para quejarse del cliente.', 'Para terminar la llamada.'], 0),
      O('sentence_ordering', 'Order the steps Nerea follows. // Ordne die Schritte. // Adımları sıralayın. // Poredajte korake.', 'Preparar el terreno || Explicar el problema || Pedir disculpas || Ofrecer una solución || Compensar y confirmar por escrito'),
    ],
    xa: 'd0 r1',
  },
  4: {
    i: 'Softening requests and refusals: ¿Le importaría + infinitive / que + subjunctive?, ¿Sería posible que…?, ¿Tendría inconveniente en…?; refusals: Me temo que no va a ser posible, Lo siento, pero en este momento no me es posible, Me encantaría, pero…; declinar (una invitación), rehusar (formal). // Bitten und Absagen abmildern. // Rica ve reddi yumuşatmak. // Ublažavanje molbi i odbijanja.',
    r: 'en-este-momento lamentablemente por-desgracia me-temo-que',
    v: [
      vb('declinar', 'declino,declina', 'to decline (an invitation, an offer) // ablehnen (Einladung) // (davet, teklif) geri çevirmek // odbiti (poziv)', { reg: 'formal' }),
      vb('rehusar', 'rehúso,rehúsa', 'to refuse|to decline // verweigern|ablehnen // reddetmek // odbiti', { reg: 'formal' }),
      v('no me es posible', 'expression', 'I am unable to // es ist mir nicht möglich // mümkün değil // nije mi moguće', { id: 'no-me-es-posible', reg: 'formal' }),
      v('tener inconveniente', 'expression', 'to mind|to have an objection // etwas dagegen haben // sakınca görmek // imati nešto protiv', { id: 'tener-inconveniente' }),
    ],
    s: [
      s('Lamentablemente, tengo que declinar su amable invitación.', 'Unfortunately, I have to decline your kind invitation. // Leider muss ich Ihre freundliche Einladung ablehnen. // Ne yazık ki nazik davetinizi geri çevirmek zorundayım. // Nažalost, moram odbiti Vaš ljubazni poziv.', 'declinar', { reg: 'formal' }),
      s('El ministro rehusó hacer declaraciones.', 'The minister declined to make any statement. // Der Minister lehnte es ab, Erklärungen abzugeben. // Bakan açıklama yapmayı reddetti. // Ministar je odbio dati izjavu.', 'rehusó', { reg: 'formal' }),
      s('Lo siento, pero esta semana no me es posible asistir.', 'I’m sorry, but I am unable to attend this week. // Es tut mir leid, aber diese Woche ist es mir nicht möglich teilzunehmen. // Üzgünüm ama bu hafta katılmam mümkün değil. // Žao mi je, ali ove sedmice mi nije moguće prisustvovati.', 'no me es posible', { reg: 'formal' }),
      s('¿Tendría inconveniente en cambiar la reunión al jueves?', 'Would you mind moving the meeting to Thursday? // Hätten Sie etwas dagegen, das Treffen auf Donnerstag zu verlegen? // Toplantıyı perşembeye almakta bir sakınca görür müsünüz? // Biste li imali nešto protiv da sastanak pomjerimo na četvrtak?', 'Tendría inconveniente'),
      s('¿Le importaría que grabáramos la reunión?', 'Would you mind if we recorded the meeting? // Hätten Sie etwas dagegen, wenn wir die Besprechung aufzeichnen? // Toplantıyı kaydetmemizin sakıncası var mı? // Smeta li Vam da snimimo sastanak?', 'Le importaría que'),
    ],
    g: gn('es-g-politeness-strategies', 'Polite requests: ¿Le importaría + inf. / que + imperfect subj.?, ¿Sería posible que + imperfect subj.?, ¿Tendría inconveniente en + inf.?, ¿Podría…? Refusals in three steps: thanks or appreciation, a softened “no” (me temo que, lamentablemente, en este momento no me es posible) and an alternative (¿Qué le parece si…?). Avoid a bare “no” in formal contexts. // Höfliche Bitten und Absagen. // Kibar rica ve ret. // Učtive molbe i odbijanja.',
      [['Le agradezco mucho la propuesta; me temo que en este momento no me es posible, pero ¿qué le parece si lo vemos en septiembre?', 'Thank you very much for the proposal; I’m afraid that at the moment I am unable to, but what if we look at it in September? // Vielen Dank für den Vorschlag; ich fürchte, im Moment ist es mir nicht möglich, aber wie wäre es, wenn wir es im September angehen? // Öneriniz için çok teşekkürler; korkarım şu an mümkün değil, ama eylülde ele alsak nasıl olur? // Hvala Vam na prijedlogu; bojim se da mi trenutno nije moguće, ali šta kažete da to razmotrimo u septembru?']]),
    x: [
      C('appropriate_response', 'Your boss asks you to work on Saturday and you can’t. What is the most polite answer? // Was ist die höflichste Antwort? // En kibar cevap hangisi? // Koji je najučtiviji odgovor?', ['Me encantaría ayudar, pero me temo que el sábado no me es posible. ¿Le vendría bien que lo terminara el lunes a primera hora?', 'No, el sábado no trabajo.', 'Eso no es mi problema.'], 0),
      C('tense_selection', '¿Le importaría que ___ la ventana?', ['abriéramos', 'abrimos', 'abriremos'], 0),
      Z('multiple_blanks', '¿Tendría ___ en enviarme los datos? Me ___ que el plazo es muy corto.', ['inconveniente :: inconveniente,importancia,problema', 'temo :: temo,teme,temía'], 'Would you mind sending me the data? I’m afraid the deadline is very short. // Hätten Sie etwas dagegen, mir die Daten zu schicken? Ich fürchte, die Frist ist sehr kurz. // Verileri göndermekte sakınca görür müsünüz? Korkarım süre çok kısa. // Biste li imali nešto protiv da mi pošaljete podatke? Bojim se da je rok vrlo kratak.'),
    ],
    xa: 'o0 t2',
  },
  5: {
    i: 'Read a (fictional) guide to professional emails. Words: el remitente, el asunto, la bandeja de entrada (inbox), el hilo (thread), con copia, el destinatario, ir al grano. // Ein Leitfaden für berufliche E-Mails. // Mesleki e-posta rehberi. // Vodič za poslovne mejlove.',
    r: 'remitente asunto destinatario copia-oculta reenviar adjuntar ir-al-grano un-cordial-saludo',
    v: [
      v('bandeja de entrada', 'noun', 'inbox // der Posteingang // gelen kutusu // inbox|prijemno sanduče', { id: 'bandeja-de-entrada', g: 'f', pl: 'bandejas de entrada' }),
      n('hilo', 'm', 'hilos', 'thread (of messages) // der Verlauf|Thread // ileti dizisi // nit (poruka)', { id: 'hilo-correo' }),
    ],
    s: [
      s('Tengo la bandeja de entrada llena de correos sin leer.', 'My inbox is full of unread emails. // Mein Posteingang ist voller ungelesener E-Mails. // Gelen kutum okunmamış e-postalarla dolu. // Prijemno sanduče mi je puno nepročitanih mejlova.', 'bandeja de entrada'),
      s('Responde en el mismo hilo para que no se pierda la información.', 'Reply in the same thread so that the information isn’t lost. // Antworte im selben Verlauf, damit die Information nicht verloren geht. // Bilgi kaybolmasın diye aynı ileti dizisinde yanıtla. // Odgovori u istoj niti da se informacija ne izgubi.', 'hilo'),
    ],
    rd: rd('The email nobody wants to read // Die E-Mail, die niemand lesen will // Kimsenin okumak istemediği e-posta // Mejl koji niko ne želi čitati', 'professional',
      'EL CORREO QUE NADIE QUIERE LEER\nGuía breve de la consultora ficticia Palabra Clara para escribir correos profesionales.\n\nTodos hemos recibido alguna vez ese correo: un asunto vacío o que dice «Consulta», cinco párrafos sin estructura, una petición escondida en la penúltima línea y, para rematar, diez personas en copia que no sabían por qué estaban ahí. Escribir bien un correo no es una cuestión de estilo, sino de respeto por el tiempo ajeno.\n\n1. El asunto es la puerta. Debe decir de qué trata el mensaje y, si es posible, qué se espera del destinatario: «Presupuesto feria Valencia: aprobación antes del jueves» funciona mucho mejor que «Presupuesto».\n\n2. Lo importante, arriba. Quien abre un correo decide en pocos segundos si lo lee entero. Por eso conviene empezar por la petición o la información clave y dejar los antecedentes para después. Ir al grano no es ser brusco: se puede ser directo y cordial a la vez.\n\n3. Un correo, un tema. Si hay que tratar tres asuntos distintos, suele ser mejor enviar tres mensajes o, al menos, numerar los puntos. Los correos que lo mezclan todo generan hilos interminables.\n\n4. El registro, adaptado. No es lo mismo escribir a un compañero de equipo que a un cliente al que no conocemos. En caso de duda, mejor pecar de formal que de confianzudo: siempre es más fácil pasar al tuteo cuando el otro lo propone que rectificar una familiaridad excesiva.\n\n5. Las copias, con criterio. Poner a alguien en copia significa pedirle que lea algo. Antes de añadir a una persona, conviene preguntarse si de verdad necesita esa información. Y el «responder a todos» debería usarse con moderación.\n\n6. Relee antes de enviar. Sobre todo si el mensaje contiene una crítica o una mala noticia. Un correo escrito en caliente puede leerse de forma mucho más dura de lo que pretendíamos, porque el lector no oye nuestro tono de voz ni ve nuestra cara.\n\nEn definitiva, el buen correo es aquel que el destinatario puede entender, y responder, a la primera.',
      null,
      [
        q('main_idea', '¿Cuál es la idea central de la guía?', ['Un buen correo respeta el tiempo del destinatario y se entiende a la primera.', 'Los correos deben ser siempre muy largos.', 'Hay que usar siempre el tuteo.'], 0),
        q('specific_information', '¿Qué recomienda la guía en caso de duda sobre el registro?', ['Ser más formal que informal.', 'Usar siempre el tuteo.', 'No saludar.'], 0),
        q('true_false', 'Según la guía, ir al grano es lo mismo que ser brusco.', TF, 1),
        q('mc_comprehension', '¿Por qué hay que releer un correo con una crítica?', ['Porque el lector no oye nuestro tono y puede leerlo de forma más dura.', 'Porque los correos largos no se envían.', 'Porque hay que añadir más personas en copia.'], 0),
        q('contextual_vocabulary', '«Pecar de confianzudo» significa …', ['tratar al otro con demasiada familiaridad', 'ser demasiado formal', 'escribir con faltas de ortografía'], 0),
      ], [['para rematar', 'to top it all // um dem Ganzen die Krone aufzusetzen // üstüne üstlük // povrh svega'], ['antecedentes', 'background // Hintergrund // geçmiş bilgiler // pozadina'], ['en caliente', 'in the heat of the moment // im Affekt // sıcağı sıcağına|öfkeyle // u afektu']]),
    x: [
      M('match_headings', [['Punto 1', 'El asunto es la puerta'], ['Punto 2', 'Lo importante, arriba'], ['Punto 5', 'Las copias, con criterio'], ['Punto 6', 'Relee antes de enviar']], { i: 'Match each point with its heading. // Ordne die Überschriften zu. // Başlıkları eşleştirin. // Povežite naslove.' }),
      C('scenario_decision', 'You need approval for a budget by Thursday. Which subject line is best? // Welche Betreffzeile ist am besten? // Hangi konu satırı en iyi? // Koji naslov je najbolji?', ['Presupuesto feria: aprobación antes del jueves', 'Hola', 'Consulta urgente!!!'], 0),
    ],
    xa: 'o0',
  },
  6: {
    i: 'Listen to a voicemail in which a (fictional) recruiter gives a candidate bad news. Notice the structure: thanks, news, reasons, positive points and an open door. Words: optar por, ajustarse a, la vacante, el perfil. // Schlechte Nachrichten überbringen. // Kötü haber vermek. // Prenošenje loših vijesti.',
    r: 'optar-por vacante proceso-de-seleccion candidatura lamentablemente comunicar agradecer descartar',
    v: [
      vb('ajustarse a', 'me ajusto a,se ajusta a', 'to fit|to match // entsprechen|passen zu // … -e uymak // odgovarati|uklapati se', { id: 'ajustarse-a' }),
    ],
    s: [
      s('Al final optamos por la propuesta más sencilla.', 'In the end we opted for the simplest proposal. // Am Ende entschieden wir uns für den einfachsten Vorschlag. // Sonunda en basit öneriyi seçtik. // Na kraju smo se odlučili za najjednostavniji prijedlog.', 'optamos por'),
      s('Su perfil se ajusta perfectamente a lo que buscamos.', 'Your profile fits perfectly with what we are looking for. // Ihr Profil entspricht genau dem, was wir suchen. // Profiliniz aradığımıza tam uyuyor. // Vaš profil savršeno odgovara onome što tražimo.', 'se ajusta'),
      s('La vacante se publicará en la web la próxima semana.', 'The vacancy will be published on the website next week. // Die Stelle wird nächste Woche auf der Website ausgeschrieben. // Açık pozisyon gelecek hafta web sitesinde yayımlanacak. // Oglas za radno mjesto bit će objavljen na sajtu sljedeće sedmice.', 'vacante'),
    ],
    x: [
      C('extended_listening', '¿Cuál es la noticia principal del mensaje?', ['Que la empresa ha elegido a otra persona para el puesto.', 'Que Javier ha conseguido el puesto.', 'Que la entrevista se ha aplazado.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué valoró especialmente el comité?', ['La claridad de su presentación.', 'Su nivel de inglés.', 'Su puntualidad.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué le propone Beatriz al final?', ['Conservar su currículum y darle comentarios si los pide.', 'Una segunda entrevista mañana.', 'Un puesto en otro departamento.'], 0, { a: A6 }),
      C('speaker_intention', '¿Para qué menciona Beatriz los puntos positivos del candidato?', ['Para suavizar la mala noticia y mantener una buena relación.', 'Para cambiar la decisión.', 'Para pedirle más documentos.'], 0, { a: A6 }),
      O('sentence_ordering', 'Order the parts of the message. // Ordne die Teile. // Bölümleri sıralayın. // Poredajte dijelove.', 'Saludo y motivo de la llamada || Agradecimiento || La mala noticia || Puntos positivos || Ofrecimiento para el futuro'),
    ],
    xa: 'l0 d1',
  },
  7: {
    i: 'Culture: tú or usted at work? In Spain, tuteo is very widespread at work, also with bosses, especially among younger people and in many private companies; usted remains common with older people, customers you do not know, in formal and administrative contexts and in some sectors. In Latin America usage varies greatly by country and region: usted is often more frequent at work, and in some areas (for example parts of Colombia or Central America) it is also used among friends and family. Where vos is used (e.g. Argentina, Uruguay), the informal pronoun at work is vos. Best strategy: observe and follow the other person’s lead. // Duzen oder Siezen? // Sen mi siz mi? // Ti ili Vi?',
    r: 'tuteo tutear tratar-de-usted trato jerarquia',
    v: [
      n('ustedeo', 'm', '-', 'use of “usted” // das Siezen (mit usted) // “usted” ile hitap // persiranje (usted)'),
      vb('ningunear', 'ninguneo,ningunea', 'to ignore|to belittle // ignorieren|herabsetzen // hiçe saymak|yok saymak // ignorisati|omalovažavati', { reg: 'informal' }),
    ],
    s: [
      s('En algunas zonas de Colombia el ustedeo se usa también entre amigos.', 'In some areas of Colombia “usted” is also used among friends. // In manchen Gegenden Kolumbiens siezt man sich auch unter Freunden. // Kolombiya’nın bazı bölgelerinde arkadaşlar arasında da “usted” kullanılır. // U nekim krajevima Kolumbije persiranje se koristi i među prijateljima.', 'ustedeo'),
      s('Se sintió ninguneado porque nadie le pidió su opinión.', 'He felt ignored because nobody asked for his opinion. // Er fühlte sich übergangen, weil niemand ihn nach seiner Meinung fragte. // Kimse fikrini sormadığı için hiçe sayıldığını hissetti. // Osjećao se ignorisanim jer ga niko nije pitao za mišljenje.', 'ninguneado', { reg: 'informal' }),
    ],
    c: 'Forms of address are one of the clearest differences between Spanish-speaking countries. In Spain, tuteo at work has spread a great deal in recent decades: in many offices everyone uses tú, including with managers, and usted can sound distant. It is still normal with older people, in official documents, with customers in some sectors and in formal ceremonies. In much of Latin America usted is more frequent at work and with people you do not know, and in some regions (parts of Colombia, Costa Rica or Central America, for example) usted can also express closeness within families. In voseo areas such as Argentina, Uruguay or Paraguay, the informal pronoun is vos. No rule fits everyone: the safest strategy is to start with usted in formal contexts and switch when the other person suggests it (¿Nos tuteamos? / Puedes tutearme). The verb ningunear, frequent in Mexico and also used in Spain, describes treating someone as if they did not count. // Anredeformen: Spanien eher tú, Lateinamerika häufiger usted, in Voseo-Gebieten vos. Am besten beobachten und folgen. // Hitap biçimleri: İspanya’da daha çok tú, Latin Amerika’da daha sık usted, voseo bölgelerinde vos. En iyisi gözlemleyip uymak. // Oslovljavanje: Španija češće tú, Latinska Amerika češće usted, u voseo područjima vos. Najbolje je posmatrati i slijediti.',
    x: [
      C('mc_comprehension', 'Según el texto cultural, ¿cuál es la estrategia más segura?', ['Empezar con usted en contextos formales y cambiar cuando el otro lo proponga.', 'Tutear siempre a todo el mundo.', 'Usar vos en todos los países.'], 0),
      C('true_false', 'En algunas regiones de América Latina, «usted» también puede expresar cercanía en la familia.', TF, 0),
      C('appropriate_response', 'A new (older) client from Bogotá writes to you using usted. How do you answer? // Wie antwortest du? // Nasıl yanıtlarsınız? // Kako odgovarate?', ['Con usted, hasta que él proponga otra cosa.', 'Con vos.', 'Con tú, para ser cercano.'], 0),
    ],
    xa: 'o0 t1',
  },
  8: {
    i: 'Speaking: say no politely. Thank, refuse with a softener, give a brief reason (not too many excuses) and offer an alternative. // Höflich ablehnen. // Kibarca reddetmek. // Učtivo odbiti.',
    r: 'me-temo-que no-me-es-posible declinar tener-inconveniente lamentablemente',
    s: [
      s('Me encantaría, pero esta semana voy desbordado.', 'I’d love to, but I’m swamped this week. // Sehr gern, aber diese Woche bin ich völlig überlastet. // Çok isterdim ama bu hafta işten başımı kaşıyacak vaktim yok. // Volio bih, ali ove sedmice sam zatrpan poslom.', 'Me encantaría, pero'),
    ],
    x: [
      R('roleplay', 'A colleague asks you to take over his presentation tomorrow. You can’t. Refuse politely and offer an alternative. // Lehne ab und biete eine Alternative an. // Reddedin ve alternatif önerin. // Odbijte i ponudite alternativu.', [
        ['Colega', 'Oye, ¿te importaría hacer tú mi presentación mañana? Me ha surgido un viaje.', 'Hey, would you mind doing my presentation tomorrow? A trip has come up. // Sag mal, würdest du morgen meine Präsentation übernehmen? Mir ist eine Reise dazwischengekommen. // Baksana, yarın sunumumu sen yapar mısın? Bir seyahat çıktı. // Slušaj, bi li ti sutra održala moju prezentaciju? Iskrsnulo mi je putovanje.'],
        ['Tú', 'Me encantaría ayudarte, pero…', { o: ['Me encantaría ayudarte, pero me temo que mañana no me es posible: tengo dos reuniones con clientes. ¿Y si se lo pedimos a Laura o la aplazamos un día?', 'No.', 'Haz tú tu trabajo.'], c: 0 }],
        ['Colega', 'Ya, lo entiendo. ¿Crees que Laura podría?', 'Right, I understand. Do you think Laura could? // Verstehe. Meinst du, Laura könnte? // Anlıyorum. Sence Laura yapabilir mi? // Jasno, razumijem. Misliš li da bi Laura mogla?'],
        ['Tú', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Tu jefa te invita a una cena de empresa el viernes, pero ya tienes un compromiso familiar. ¿Qué le dices? (cuatro o cinco frases, registro formal o neutro)', m: 'Muchas gracias por la invitación, de verdad. Me temo que el viernes no me va a ser posible, porque tengo un compromiso familiar que tenía previsto desde hace tiempo. Lo siento mucho, porque me apetecía compartir la cena con el equipo. Si organizáis algo más adelante, contad conmigo.' }),
      P('pronunciation', { q: 'Read aloud with a friendly, falling intonation: “Me encantaría, pero me temo que no va a ser posible.” // Lies freundlich vor. // Kibar bir tonla okuyun. // Pročitajte ljubaznim tonom.', m: 'Me encantaría, pero me temo que no va a ser posible.' }),
    ],
    xa: 'r0',
  },
  9: {
    i: 'Writing: a formal email communicating a negative decision. Structure: reference to the request, thanks, decision with softener, brief reasons, positive elements or alternatives, polite closing. // Eine formelle E-Mail mit einer schlechten Nachricht. // Kötü haber içeren resmî e-posta. // Formalni mejl s lošom viješću.',
    r: 'en-respuesta-a lamentar desestimar un-cordial-saludo quedo-a-su-disposicion optar-por ajustarse-a',
    s: [
      s('En respuesta a su solicitud, lamentamos comunicarle que no ha sido aceptada.', 'In response to your application, we regret to inform you that it has not been accepted. // Auf Ihren Antrag hin bedauern wir, Ihnen mitteilen zu müssen, dass er nicht angenommen wurde. // Başvurunuza yanıt olarak, kabul edilmediğini bildirmekten üzüntü duyuyoruz. // Kao odgovor na Vaš zahtjev, sa žaljenjem Vas obavještavamo da nije prihvaćen.', 'lamentamos comunicarle'),
    ],
    x: [
      W('formal_email', 'You work for a (fictional) cultural centre. A local association asked to use the main hall free of charge for a festival. Write a formal email (150–180 words) refusing the request for this date, explaining why briefly and offering an alternative. // Schreibe eine formelle Absage. // Resmî bir ret e-postası yazın. // Napišite formalno odbijanje.', 150, 180, 'Asunto: Solicitud de uso del salón de actos – 14 de mayo\n\nEstimada Sra. Ruiz:\n\nEn respuesta a su solicitud del pasado 2 de abril, en nombre del Centro Cultural Los Olmos (centro ficticio) quisiera, en primer lugar, agradecerle el interés de su asociación por colaborar con nosotros.\n\nLamentablemente, me temo que no nos es posible ceder el salón de actos el 14 de mayo, ya que en esa fecha está reservado para un ciclo de conferencias programado desde principios de año. Por otra parte, según las normas del centro, la cesión gratuita solo puede concederse a actividades abiertas a todo el público.\n\nNo obstante, nos gustaría ofrecerle dos alternativas: el salón está disponible el 21 de mayo y, si el festival es de entrada libre, podríamos estudiar la cesión sin coste. Asimismo, la sala polivalente estaría libre el día 14.\n\nQuedo a su disposición para cualquier aclaración.\n\nUn cordial saludo,\n\nMarcos Gil\nCoordinación de actividades', ['subject line // Betreff // konu satırı // naslov', 'thanks and softened refusal // Dank und abgeschwächte Absage // teşekkür ve yumuşatılmış ret // zahvala i ublaženo odbijanje', 'brief reasons // kurze Gründe // kısa gerekçeler // kratki razlozi', 'alternative // Alternative // alternatif // alternativa', 'formal closing // formeller Schluss // resmî kapanış // formalni završetak'], { rubric: ['formality', 'structure', 'task', 'grammar'] }),
      C('correct_sentence_selection', 'Which closing is appropriate for this email? // Welcher Schluss passt? // Hangi kapanış uygun? // Koji završetak odgovara?', ['Quedo a su disposición para cualquier aclaración. Un cordial saludo.', 'Venga, un abrazo.', 'Eso es todo. Adiós.'], 0),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: register at work, formal phrases, softening requests and refusals, delivering bad news and forms of address. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Fue escueto, pero no cortante: dijo lo necesario con amabilidad.', 'He was brief but not curt: he said what was necessary, kindly. // Er war knapp, aber nicht schroff: Er sagte das Nötige freundlich. // Kısaydı ama ters değildi: gerekeni nazikçe söyledi. // Bio je kratak, ali ne osoran: rekao je potrebno ljubazno.', 'escueto'),
    ],
    xm: 6, xmAll: true,
    x: [
      I('sentence_transformation', 'Make it formal: “No puedo ir a la reunión, lo siento.” → Lamentablemente, … // Formell. // Resmî. // Formalno.', 'Lamentablemente, no me es posible asistir a la reunión.|Lamentablemente, me temo que no me es posible asistir a la reunión.'),
      C('vocabulary_in_context', 'Tuvo que ___ la invitación porque estaba de viaje.', ['declinar', 'ningunear', 'ajustar'], 0),
      M('definition_matching', [['quedar mal', 'dar una mala impresión'], ['vacante', 'puesto de trabajo libre'], ['optar por', 'elegir una opción'], ['diplomacia', 'habilidad para tratar asuntos delicados']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
