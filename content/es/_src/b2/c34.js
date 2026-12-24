const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const A6 = 'Consultorio laboral de una radio ficticia. El experto y la oyente son personajes ficticios. — Oyente: Hola, buenas. Llevo meses con mal ambiente en la oficina. Un compañero se atribuyó un informe que había hecho yo, y yo no dije nada. Ahora me arrepiento. — Experto: Entiendo. Mirando atrás, habría sido mejor aclararlo en el momento, pero no se lo reproche: en una situación así es normal bloquearse. Ahora todavía puede hacer algo. — Oyente: ¿Debería haber hablado con mi jefa directamente? — Experto: Quizás, aunque yo le recomendaría hablar primero con el compañero, en privado y sin ponerse a la defensiva. Explíquele cómo se sintió y qué espera a partir de ahora. Si no funciona, entonces sí, hable con su jefa, con datos: fechas, correos, versiones del documento. — Oyente: Me da miedo que piense que soy rencorosa. — Experto: Defender su trabajo no es guardar rencor. Es ser asertiva. Y si el conflicto continúa, muchas empresas tienen protocolos o servicios de mediación. Lo importante es no dejar que el malestar crezca.';

module.exports = {
  1: {
    i: 'Conflict vocabulary: la mediación, el reproche, el rencor (resentment) / rencoroso, guardar rencor, ofenderse / ofendido, dolido (hurt), echar en cara (to reproach someone for), hacer las paces (to make up), el enfrentamiento (confrontation). Revise: el conflicto, el malentendido, reprochar, el mediador, la tensión, ceder. // Konflikte. // Çatışma. // Sukob.',
    r: 'conflicto malentendido reprochar mediador tension ceder convivencia',
    v: [
      n('mediación', 'f', '-', 'mediation // die Mediation|die Vermittlung // arabuluculuk // medijacija|posredovanje', { id: 'mediacion' }),
      n('reproche', 'm', 'reproches', 'reproach // der Vorwurf // sitem // prijekor'),
      n('rencor', 'm', '-', 'resentment|grudge // der Groll // kin // kivnost|zamjeranje'),
      aj('rencoroso', 'rencorosa', 'resentful|one who holds grudges // nachtragend // kinci // zlopamtilo|osvetoljubiv'),
      v('guardar rencor', 'expression', 'to bear a grudge // nachtragend sein // kin tutmak // zamjerati|gajiti kivnost', { id: 'guardar-rencor' }),
      vb('ofenderse', 'me ofendo,se ofende', 'to take offence // beleidigt sein // alınmak|gücenmek // uvrijediti se'),
      aj('dolido', 'dolida', 'hurt (emotionally) // gekränkt // kırgın // povrijeđen'),
      v('echar en cara', 'expression', 'to throw something in someone’s face|to reproach // vorwerfen|unter die Nase reiben // yüzüne vurmak // prebaciti nekome nešto', { id: 'echar-en-cara', reg: 'informal' }),
      v('hacer las paces', 'expression', 'to make up|to make peace // sich versöhnen // barışmak // pomiriti se', { id: 'hacer-las-paces' }),
      n('enfrentamiento', 'm', 'enfrentamientos', 'confrontation|clash // die Auseinandersetzung // çatışma|karşı karşıya gelme // sukob|okršaj'),
    ],
    s: [
      s('La mediación ayudó a los vecinos a llegar a un acuerdo.', 'Mediation helped the neighbours reach an agreement. // Die Mediation half den Nachbarn, sich zu einigen. // Arabuluculuk komşuların anlaşmasına yardımcı oldu. // Medijacija je pomogla komšijama da postignu dogovor.', 'mediación'),
      s('No quiero reproches; quiero soluciones.', 'I don’t want reproaches; I want solutions. // Ich will keine Vorwürfe, sondern Lösungen. // Sitem değil, çözüm istiyorum. // Ne želim prijekore; želim rješenja.', 'reproches'),
      s('Después de tantos años, no le guardo rencor.', 'After so many years, I don’t bear him a grudge. // Nach so vielen Jahren bin ich ihm nicht mehr böse. // Bunca yıldan sonra ona kin tutmuyorum. // Nakon toliko godina, ne zamjeram mu.', 'guardo rencor'),
      s('El rencor solo hace daño a quien lo siente.', 'Resentment only hurts the person who feels it. // Groll schadet nur dem, der ihn hegt. // Kin sadece onu taşıyana zarar verir. // Kivnost šteti samo onome ko je osjeća.', 'rencor'),
      s('No es rencorosa: se le pasa enseguida.', 'She doesn’t hold grudges: she gets over it quickly. // Sie ist nicht nachtragend: Es geht ihr schnell vorbei. // Kinci değil: hemen geçer. // Nije zlopamtilo: brzo joj prođe.', 'rencorosa'),
      s('Se ofendió porque no lo invitamos.', 'He took offence because we didn’t invite him. // Er war beleidigt, weil wir ihn nicht eingeladen hatten. // Onu davet etmediğimiz için alındı. // Uvrijedio se jer ga nismo pozvali.', 'Se ofendió'),
      s('Estoy dolida por lo que dijiste.', 'I’m hurt by what you said. // Ich bin gekränkt über das, was du gesagt hast. // Söylediklerine kırgınım. // Povrijeđena sam onim što si rekao.', 'dolida'),
      s('Siempre me echa en cara que llegué tarde a su boda.', 'He always throws it in my face that I was late for his wedding. // Er wirft mir immer vor, dass ich zu spät zu seiner Hochzeit kam. // Düğününe geç kaldığımı hep yüzüme vuruyor. // Uvijek mi prebacuje što sam zakasnio na njegovo vjenčanje.', 'echa en cara', { reg: 'informal' }),
      s('Al final, los dos hermanos hicieron las paces.', 'In the end, the two brothers made up. // Am Ende versöhnten sich die beiden Brüder. // Sonunda iki kardeş barıştı. // Na kraju su se dva brata pomirila.', 'hicieron las paces'),
      s('Hubo un enfrentamiento entre los dos equipos de trabajo.', 'There was a clash between the two work teams. // Es gab eine Auseinandersetzung zwischen den beiden Teams. // İki çalışma ekibi arasında çatışma çıktı. // Došlo je do sukoba između dva radna tima.', 'enfrentamiento'),
    ],
    x: [
      M('definition_matching', [['guardar rencor', 'no olvidar una ofensa'], ['hacer las paces', 'reconciliarse'], ['echar en cara', 'recordar a alguien algo negativo para reprochárselo'], ['mediación', 'intervención de una tercera persona para resolver un conflicto']], { i: 'Match. // Ordne zu. // Eşleştirin. // Povežite.' }),
      K('word_categorization', [['escalating // verschärfend // tırmandıran // pogoršava', ['echar en cara', 'el reproche', 'el enfrentamiento']], ['resolving // lösend // çözen // rješava', ['hacer las paces', 'la mediación', 'ceder']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('vocabulary_in_context', 'No se lo digas así, que es muy sensible y se va a ___.', ['ofender', 'mediar', 'hacer las paces'], 0),
    ],
    xa: 'o0 t3 d6 a9',
  },
  2: {
    i: 'Dialogue: a misunderstanding between friends. Sequence of tenses: past main verb → imperfect subjunctive (No quería que te sintieras así; Te pedí que me llamaras); present → present subjunctive (No quiero que pienses…). Words: no era mi intención, sentirse herido, a la defensiva. // Ein Missverständnis unter Freunden. // Arkadaşlar arasında yanlış anlama. // Nesporazum među prijateljima.',
    r: 'malentendido dolido ofenderse',
    v: [
      v('no era mi intención', 'expression', 'it wasn’t my intention // das war nicht meine Absicht // niyetim bu değildi // nije mi bila namjera', { id: 'no-era-mi-intencion' }),
      v('a la defensiva', 'expression', 'on the defensive // in der Defensive // savunmaya geçmiş // u defanzivi', { id: 'a-la-defensiva' }),
    ],
    s: [
      s('No era mi intención molestarte.', 'It wasn’t my intention to upset you. // Ich wollte dich nicht verärgern. // Seni kırmak niyetinde değildim. // Nije mi bila namjera da te uznemirim.', 'No era mi intención'),
      s('Cada vez que le hago una crítica, se pone a la defensiva.', 'Every time I criticise him, he gets defensive. // Jedes Mal, wenn ich ihn kritisiere, geht er in die Defensive. // Ne zaman eleştirsem savunmaya geçiyor. // Svaki put kad ga kritikujem, postane defanzivan.', 'a la defensiva'),
    ],
    d: dl('A misunderstanding between friends // Ein Missverständnis // Bir yanlış anlama // Nesporazum', 'Irene didn’t invite Pablo to her birthday dinner; he found out on social media. (Fictional characters.) // Irene hat Pablo nicht eingeladen. (Fiktiv.) // Irene Pablo’yu davet etmedi. (Kurgusal.) // Irene nije pozvala Pabla. (Izmišljeni likovi.)', [
      ['Pablo', 'Irene, ¿tienes un minuto? Quería hablar contigo de lo del sábado.', 'Irene, have you got a minute? I wanted to talk to you about Saturday. // Irene, hast du kurz Zeit? Ich wollte mit dir über Samstag reden. // Irene, bir dakikan var mı? Cumartesi meselesini konuşmak istiyordum. // Irene, imaš li minut? Htio sam s tobom razgovarati o suboti.'],
      ['Irene', 'Ya me imagino… Lo de mi cumpleaños, ¿no?', 'I can imagine… My birthday, right? // Kann ich mir denken … Mein Geburtstag, oder? // Tahmin ediyorum… Doğum günüm, değil mi? // Mogu zamisliti… Moj rođendan, je li?'],
      ['Pablo', 'Sí. Vi las fotos y me sentó fatal. No entiendo por qué no me dijiste nada.', 'Yes. I saw the photos and it really upset me. I don’t understand why you didn’t tell me anything. // Ja. Ich habe die Fotos gesehen, und es hat mich sehr getroffen. Ich verstehe nicht, warum du nichts gesagt hast. // Evet. Fotoğrafları gördüm ve çok kötü oldum. Neden bana bir şey söylemediğini anlamıyorum. // Da. Vidio sam slike i jako mi je bilo krivo. Ne razumijem zašto mi ništa nisi rekla.'],
      ['Irene', 'Lo siento muchísimo, de verdad. No quería que te sintieras excluido. Era una cena pequeña con la familia y pensé que no te apetecería.', 'I’m really, truly sorry. I didn’t want you to feel left out. It was a small dinner with family and I thought you wouldn’t feel like it. // Es tut mir wirklich leid. Ich wollte nicht, dass du dich ausgeschlossen fühlst. Es war ein kleines Essen mit der Familie, und ich dachte, du hättest keine Lust. // Gerçekten çok üzgünüm. Dışlanmış hissetmeni istemedim. Aileyle küçük bir akşam yemeğiydi, canın istemez diye düşündüm. // Stvarno mi je jako žao. Nisam htjela da se osjećaš isključeno. Bila je mala večera s porodicom i mislila sam da ti se neće ići.'],
      ['Pablo', 'Ya, pero me habría gustado que me lo preguntaras. No te estoy echando nada en cara, ¿eh? Solo quería que lo supieras.', 'I see, but I would have liked you to ask me. I’m not reproaching you, OK? I just wanted you to know. // Ja, aber ich hätte mir gewünscht, dass du mich fragst. Ich werfe dir nichts vor, ja? Ich wollte nur, dass du es weißt. // Anlıyorum ama bana sormanı isterdim. Seni suçlamıyorum, tamam mı? Sadece bilmeni istedim. // Da, ali volio bih da si me pitala. Ništa ti ne prebacujem, je li? Samo sam htio da znaš.'],
      ['Irene', 'Tienes toda la razón. Debería habértelo preguntado. No era mi intención hacerte daño.', 'You’re completely right. I should have asked you. It wasn’t my intention to hurt you. // Du hast völlig recht. Ich hätte dich fragen sollen. Ich wollte dich nicht verletzen. // Çok haklısın. Sana sormalıydım. Seni incitmek niyetinde değildim. // Potpuno si u pravu. Trebala sam te pitati. Nije mi bila namjera da te povrijedim.'],
      ['Pablo', 'Gracias por entenderlo. ¿Hacemos las paces con un café?', 'Thanks for understanding. Shall we make up over a coffee? // Danke für dein Verständnis. Versöhnen wir uns bei einem Kaffee? // Anladığın için teşekkürler. Bir kahveyle barışalım mı? // Hvala što razumiješ. Hoćemo li se pomiriti uz kafu?'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Cómo se enteró Pablo de la cena?', ['Por las fotos.', 'Se lo dijo la familia de Irene.', 'Irene lo llamó.'], 0),
      C('dialogue_comprehension', '¿Qué le habría gustado a Pablo?', ['Que Irene se lo preguntara.', 'Ir a un restaurante caro.', 'Que Irene no celebrara su cumpleaños.'], 0),
      C('tense_selection', 'No quería que te ___ (sentir) excluido.', ['sintieras', 'sientas', 'sentiste'], 0),
      C('tense_selection', 'Me habría gustado que me lo ___ (preguntar).', ['preguntaras', 'preguntes', 'preguntabas'], 0),
    ],
    xa: 'd0 r1',
  },
  3: {
    i: 'You should have…: deber / tener que / poder + compound infinitive in the conditional: Deberías haberme avisado (you should have told me); Podrías haberlo dicho antes (you could have said so before); Tendría que haber llamado (I should have called). Also: Habría sido mejor + infinitive / que + pluperfect subjunctive. Revise: conditional perfect. // Du hättest … sollen. // … malıydın. // Trebao si …',
    r: 'reproche reprochar',
    v: [
      v('mirando atrás', 'expression', 'looking back // im Rückblick // geriye dönüp bakınca // gledajući unazad', { id: 'mirando-atras' }),
    ],
    s: [
      s('Mirando atrás, habría hecho las cosas de otra manera.', 'Looking back, I would have done things differently. // Im Rückblick hätte ich vieles anders gemacht. // Geriye dönüp bakınca işleri farklı yapardım. // Gledajući unazad, uradio bih stvari drugačije.', 'Mirando atrás'),
      s('Deberías haberme avisado de que llegabas tarde.', 'You should have told me you were going to be late. // Du hättest mir sagen sollen, dass du später kommst. // Geç kalacağını bana haber vermeliydin. // Trebao si mi javiti da kasniš.', 'Deberías haberme avisado'),
      s('Podrías haberlo dicho antes, ¿no?', 'You could have said so before, couldn’t you? // Das hättest du auch früher sagen können, oder? // Bunu daha önce söyleyebilirdin, değil mi? // Mogao si to i ranije reći, zar ne?', 'Podrías haberlo dicho', { reg: 'informal' }),
    ],
    g: gn('es-g-conditional-perfect', 'Reproach and regret about the past: modal verb in the conditional + perfect infinitive. Deberías haber + participle (you should have); Podrías haber + participle (you could have – often a reproach); Tendría que haber + participle (I/you should have, necessity). Equivalent forms: Habrías debido + infinitive (less common). Regret: Habría sido mejor + infinitive / que + pluperfect subjunctive (Habría sido mejor que me lo hubieras dicho). Softening a reproach: Quizás habría sido mejor…; Creo que podríamos haberlo hablado antes. Object pronouns attach to haber: deberías habérmelo dicho. // Vorwurf und Bedauern. // Sitem ve pişmanlık. // Prijekor i žaljenje.',
      [['Tendría que haber estudiado más.', 'I should have studied more. // Ich hätte mehr lernen sollen. // Daha çok çalışmalıydım. // Trebao sam više učiti.'], ['Habría sido mejor que nos lo hubieras contado.', 'It would have been better if you had told us. // Es wäre besser gewesen, wenn du es uns erzählt hättest. // Bize anlatsaydın daha iyi olurdu. // Bilo bi bolje da si nam rekao.']]),
    x: [
      I('sentence_transformation', 'Rewrite as a reproach with “deberías”: “No me avisaste.” → Deberías … // Als Vorwurf. // Sitem olarak. // Kao prijekor.', 'Deberías haberme avisado.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangisi doğru? // Koja je tačna?', ['Deberías habérmelo dicho.', 'Deberías haberme lo dicho.', 'Deberías me lo haber dicho.'], 0),
      C('appropriate_response', 'Which is the softest way to reproach a colleague? // Welche Formulierung ist am sanftesten? // En yumuşak sitem hangisi? // Koji je najblaži prijekor?', ['Creo que quizás habría sido mejor consultarlo con el equipo.', '¡Tendrías que haberlo consultado, hombre!', 'Lo hiciste fatal.'], 0),
      Z('multiple_blanks', 'Tendría que ___ salido antes. Habría sido mejor que ___ (tú, llamar).', ['haber :: haber,he,había', 'hubieras llamado :: hubieras llamado,habías llamado,llamaras'], 'I should have left earlier. It would have been better if you had called. // Ich hätte früher losgehen sollen. Es wäre besser gewesen, wenn du angerufen hättest. // Daha erken çıkmalıydım. Arasaydın daha iyi olurdu. // Trebao sam ranije krenuti. Bilo bi bolje da si nazvao.'),
    ],
    xa: 'o0 t1',
  },
  4: {
    i: 'Read an informative article about neighbourhood mediation. Words: la mediación vecinal, la confidencialidad, voluntario/a, la escucha activa, el acuerdo mutuo. Notice conditional connectors (siempre que, en caso de que). // Nachbarschaftsmediation. // Komşuluk arabuluculuğu. // Komšijska medijacija.',
    r: 'mediacion mediador convivencia conflicto',
    v: [
      v('escucha activa', 'noun', 'active listening // das aktive Zuhören // aktif dinleme // aktivno slušanje', { id: 'escucha-activa', g: 'f', pl: '-' }),
      v('acuerdo mutuo', 'noun', 'mutual agreement // die gegenseitige Vereinbarung // karşılıklı anlaşma // obostrani dogovor', { id: 'acuerdo-mutuo', g: 'm', pl: 'acuerdos mutuos' }),
      n('confidencialidad', 'f', '-', 'confidentiality // die Vertraulichkeit // gizlilik // povjerljivost'),
    ],
    s: [
      s('La escucha activa consiste en escuchar sin interrumpir y comprobar que se ha entendido.', 'Active listening means listening without interrupting and checking you’ve understood. // Aktives Zuhören heißt, ohne Unterbrechung zuzuhören und zu prüfen, ob man verstanden hat. // Aktif dinleme, sözü kesmeden dinlemek ve anlaşıldığını kontrol etmektir. // Aktivno slušanje znači slušati bez prekidanja i provjeriti je li se razumjelo.', 'escucha activa'),
      s('Rescindieron el contrato de mutuo acuerdo.', 'They terminated the contract by mutual agreement. // Sie lösten den Vertrag im gegenseitigen Einvernehmen auf. // Sözleşmeyi karşılıklı anlaşmayla feshettiler. // Raskinuli su ugovor sporazumno.', 'mutuo acuerdo'),
      s('La mediación garantiza la confidencialidad de lo que se dice.', 'Mediation guarantees the confidentiality of what is said. // Die Mediation garantiert die Vertraulichkeit des Gesagten. // Arabuluculuk söylenenlerin gizliliğini güvence altına alır. // Medijacija garantuje povjerljivost onoga što se kaže.', 'confidencialidad'),
    ],
    rd: rd('How mediation works // Wie Mediation funktioniert // Arabuluculuk nasıl işler // Kako funkcioniše medijacija', 'article',
      'LA MEDIACIÓN VECINAL: HABLAR ANTES DE DENUNCIAR\n\nRuidos a deshoras, olores, una gotera que nadie arregla, el perro que ladra todo el día… Los conflictos entre vecinos son tan antiguos como las ciudades. Muchas veces acaban en discusiones en la escalera o, en el peor de los casos, en los tribunales. Pero existe otra vía: la mediación.\n\nEn la mediación, una persona neutral e imparcial —el mediador o la mediadora— ayuda a las partes a hablar y a buscar por sí mismas una solución. No es un juez: no decide quién tiene razón ni impone nada. Su papel es facilitar la comunicación, por ejemplo mediante la escucha activa, y ayudar a que cada parte entienda el punto de vista de la otra.\n\nEl proceso se basa en varios principios. Es voluntario: nadie puede ser obligado a llegar a un acuerdo. Es confidencial: lo que se dice en las sesiones no puede usarse después en un juicio, salvo excepciones previstas por la ley. Y busca un acuerdo mutuo, en el que ambas partes ganen algo. En España existe desde 2012 una ley de mediación en asuntos civiles y mercantiles, y muchos ayuntamientos ofrecen servicios de mediación comunitaria, a menudo gratuitos.\n\n¿Funciona? Los mediadores señalan que, siempre que las dos partes acudan con buena voluntad, es frecuente que se encuentren soluciones sencillas: cambiar el horario de la lavadora, poner fieltro en las patas de las sillas, acordar un calendario de limpieza. Pero también reconocen sus límites: en caso de que haya violencia o un gran desequilibrio de poder entre las partes, la mediación no es la vía adecuada.\n\nEn resumen, la mediación no sustituye a la justicia, pero puede evitar que un pequeño problema se convierta en un enfrentamiento que dure años.',
      null,
      [
        q('main_idea', '¿Cuál es la idea principal del texto?', ['La mediación es una vía para resolver conflictos vecinales hablando, con ventajas y límites.', 'Los vecinos siempre acaban en los tribunales.', 'Los mediadores deciden quién tiene razón.'], 0),
        q('specific_information', '¿Desde cuándo existe en España una ley de mediación en asuntos civiles y mercantiles?', ['Desde 2012.', 'Desde 1978.', 'Desde 2020.'], 0),
        q('true_false', 'Según el texto, el mediador impone la solución a las partes.', TF, 1),
        q('mc_comprehension', '¿En qué casos no es adecuada la mediación?', ['Cuando hay violencia o un gran desequilibrio de poder.', 'Cuando el problema es el ruido.', 'Cuando los vecinos viven en el mismo edificio.'], 0),
        q('contextual_vocabulary', '«A deshoras» significa …', ['en momentos inadecuados, como de noche', 'cada hora', 'a la hora exacta'], 0),
      ], [['el fieltro', 'felt // der Filz // keçe // filc'], ['el desequilibrio', 'imbalance // das Ungleichgewicht // dengesizlik // neravnoteža'], ['facilitar', 'to facilitate // erleichtern // kolaylaştırmak // olakšati']]),
    x: [
      K('word_categorization', [['principles of mediation // Prinzipien // ilkeler // načela', ['voluntaria', 'confidencial', 'imparcial']], ['not part of mediation // nicht Teil // dahil değil // nije dio', ['impone la solución', 'decide quién tiene razón', 'es obligatoria']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
    ],
    xa: 'o0 t1',
  },
  5: {
    i: 'Apologising and softening: Siento mucho que + subj. (Siento que te hayas sentido mal / Siento que te sintieras mal); No era mi intención que + imperfect subj.; Lamento + noun/que + subj.; Te pido perdón por + infinitive (compound for the past: por haberte hablado así). Sequence of tenses with emotions: present main verb + present/perfect subj.; past main verb + imperfect/pluperfect subj. // Sich entschuldigen. // Özür dilemek. // Izvinjavanje.',
    r: 'disculparse disculpa no-era-mi-intencion lamentar',
    v: [
      v('pedir perdón', 'expression', 'to apologise|to ask for forgiveness // um Verzeihung bitten // özür dilemek // izviniti se|zamoliti za oproštaj', { id: 'pedir-perdon' }),
      vb('perdonar', 'perdono,perdona', 'to forgive // verzeihen // affetmek // oprostiti'),
    ],
    s: [
      s('Te pido perdón por haberte hablado así.', 'I apologise for having spoken to you like that. // Ich bitte dich um Verzeihung, dass ich so mit dir gesprochen habe. // Seninle öyle konuştuğum için özür dilerim. // Izvinjavam se što sam ti se tako obratio.', 'pido perdón por haberte'),
      s('Me costó, pero al final la perdoné.', 'It was hard, but in the end I forgave her. // Es fiel mir schwer, aber am Ende habe ich ihr verziehen. // Zor oldu ama sonunda onu affettim. // Bilo mi je teško, ali sam joj na kraju oprostio.', 'perdoné'),
      s('Lamentamos las molestias que hayamos podido causarle.', 'We regret any inconvenience we may have caused you. // Wir bedauern etwaige Unannehmlichkeiten. // Size verebileceğimiz rahatsızlıktan dolayı üzgünüz. // Žao nam je zbog neugodnosti koje smo Vam možda prouzrokovali.', 'Lamentamos', { reg: 'formal' }),
    ],
    g: gn('es-g-sequence-of-tenses', 'Apologising with the sequence of tenses. Present main verb (siento, lamento, me molesta, no es mi intención) + present subjunctive for present/future (Siento que estés enfadado) or perfect subjunctive for a past event (Siento que te hayas sentido excluido). Past main verb (sentí, no era mi intención, no quería) + imperfect subjunctive (No quería que te molestaras) or pluperfect subjunctive for an earlier past (Sentí mucho que no hubieras podido venir). Same subject → infinitive: Siento haber llegado tarde; Te pido perdón por haberte gritado. // Zeitenfolge beim Entschuldigen. // Özür dilerken zaman uyumu. // Slaganje vremena pri izvinjavanju.',
      [['Siento mucho que hayas tenido que esperar.', 'I’m very sorry you had to wait. // Es tut mir sehr leid, dass du warten musstest. // Beklemek zorunda kaldığın için çok üzgünüm. // Jako mi je žao što si morao čekati.'], ['No era mi intención que nadie se ofendiera.', 'I didn’t intend anyone to take offence. // Ich wollte niemanden beleidigen. // Kimsenin alınmasını istemedim. // Nisam htio da se iko uvrijedi.']]),
    x: [
      C('tense_selection', 'Siento que ayer ___ (tú, tener) que esperar tanto.', ['hayas tenido', 'tengas', 'tuviste'], 0),
      C('tense_selection', 'No era mi intención que te ___ (ofender).', ['ofendieras', 'ofendas', 'ofendiste'], 0),
      I('sentence_transformation', 'Same subject → infinitive: “Siento que yo haya llegado tarde.” → Siento … // Gleiches Subjekt → Infinitiv. // Aynı özne → mastar. // Isti subjekt → infinitiv.', 'Siento haber llegado tarde.'),
      C('appropriate_response', 'Which apology is the most sincere? // Welche Entschuldigung ist am aufrichtigsten? // En içten özür hangisi? // Koje izvinjenje je najiskrenije?', ['Te pido perdón por lo que dije. No era mi intención hacerte daño.', 'Perdona, pero tú también tienes la culpa.', 'Bueno, si te molestó, lo siento.'], 0),
    ],
    xa: 'o0 t1',
  },
  6: {
    i: 'Listen to a (fictional) radio workplace advice slot: a colleague took credit for someone’s report. Notice the conditional perfect for advice about the past (habría sido mejor…) and the language of assertiveness. Words: asertivo/a / la asertividad, el malestar, el clima laboral. // Konflikte am Arbeitsplatz im Radio. // Radyoda iş yeri çatışmaları. // Sukobi na poslu na radiju.',
    r: 'rencoroso guardar-rencor a-la-defensiva mediacion',
    v: [
      aj('asertivo', 'asertiva', 'assertive // selbstbewusst|durchsetzungsfähig // kendine güvenen|atılgan // asertivan'),
      n('asertividad', 'f', '-', 'assertiveness // die Durchsetzungsfähigkeit // atılganlık // asertivnost'),
      n('malestar', 'm', '-', 'unease|discomfort // das Unbehagen // huzursuzluk // nelagoda'),
      v('clima laboral', 'noun', 'working atmosphere // das Betriebsklima // iş ortamı // radna atmosfera', { id: 'clima-laboral', g: 'm', pl: '-' }),
    ],
    s: [
      s('Ser asertivo es defender tus derechos sin atacar a los demás.', 'Being assertive means defending your rights without attacking others. // Selbstbewusst sein heißt, seine Rechte zu verteidigen, ohne andere anzugreifen. // Atılgan olmak, başkalarına saldırmadan haklarını savunmaktır. // Biti asertivan znači braniti svoja prava bez napadanja drugih.', 'asertivo'),
      s('La asertividad se puede aprender.', 'Assertiveness can be learnt. // Durchsetzungsfähigkeit kann man lernen. // Atılganlık öğrenilebilir. // Asertivnost se može naučiti.', 'asertividad'),
      s('Hay mucho malestar en la plantilla por los nuevos horarios.', 'There is a lot of unease among staff about the new timetables. // Wegen der neuen Arbeitszeiten herrscht viel Unmut in der Belegschaft. // Yeni çalışma saatleri yüzünden personelde çok huzursuzluk var. // Među zaposlenima vlada velika nelagoda zbog novog radnog vremena.', 'malestar'),
      s('Un buen clima laboral mejora la productividad.', 'A good working atmosphere improves productivity. // Ein gutes Betriebsklima steigert die Produktivität. // İyi bir iş ortamı verimliliği artırır. // Dobra radna atmosfera povećava produktivnost.', 'clima laboral'),
    ],
    x: [
      C('extended_listening', '¿Qué problema tiene la oyente?', ['Un compañero se atribuyó un informe que había hecho ella.', 'Su jefa la despidió.', 'No le pagan las horas extra.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué le recomienda primero el experto?', ['Hablar con el compañero en privado, sin ponerse a la defensiva.', 'Denunciarlo inmediatamente.', 'Cambiar de trabajo.'], 0, { a: A6 }),
      C('extended_listening', '¿Qué debe llevar si habla con su jefa?', ['Datos: fechas, correos, versiones del documento.', 'Un abogado.', 'Testigos de otra empresa.'], 0, { a: A6 }),
      C('extended_listening', 'Según el experto, defender su trabajo …', ['no es guardar rencor, sino ser asertiva', 'es una forma de venganza', 'no sirve de nada'], 0, { a: A6 }),
      Z('listen_complete', 'Mirando atrás, ___ sido mejor aclararlo en el momento.', ['habría'], 'Looking back, it would have been better to clear it up at the time. // Im Rückblick wäre es besser gewesen, es sofort zu klären. // Geriye dönüp bakınca o an açıklığa kavuşturmak daha iyi olurdu. // Gledajući unazad, bilo bi bolje to odmah razjasniti.', { a: 'Mirando atrás, habría sido mejor aclararlo en el momento.' }),
    ],
    xa: 'l0 d2',
  },
  7: {
    i: 'Emotions in conflict: la empatía (revise), resentido/a, susceptible (revise), desahogarse (revise: to let off steam), sobrellevar (to cope with), la frustración, reconciliarse (revise), herir los sentimientos. Use conditional perfect to imagine alternatives: Si me hubiera puesto en su lugar, habría entendido… // Gefühle im Konflikt. // Çatışmada duygular. // Emocije u sukobu.',
    r: 'empatia susceptible desahogarse reconciliarse frustracion',
    v: [
      aj('resentido', 'resentida', 'resentful|bitter // verbittert|gekränkt // kırgın|küskün // ogorčen'),
      vb('sobrellevar', 'sobrellevo,sobrelleva', 'to cope with|to bear // ertragen // katlanmak // podnositi'),
      v('herir los sentimientos', 'expression', 'to hurt someone’s feelings // jemandes Gefühle verletzen // birinin duygularını incitmek // povrijediti osjećaje', { id: 'herir-los-sentimientos' }),
    ],
    s: [
      s('Sigue resentido por lo que pasó en la boda.', 'He’s still resentful about what happened at the wedding. // Er ist immer noch gekränkt wegen der Hochzeit. // Düğünde olanlar yüzünden hâlâ küskün. // Još je ogorčen zbog onoga što se desilo na vjenčanju.', 'resentido'),
      s('Hablar con amigos me ayudó a sobrellevar la situación.', 'Talking to friends helped me cope with the situation. // Mit Freunden zu reden half mir, die Situation zu ertragen. // Arkadaşlarla konuşmak duruma katlanmama yardım etti. // Razgovor s prijateljima pomogao mi je da podnesem situaciju.', 'sobrellevar'),
      s('Es normal sentir frustración cuando no te escuchan.', 'It’s normal to feel frustration when you’re not listened to. // Es ist normal, frustriert zu sein, wenn man nicht gehört wird. // Dinlenmediğinde hayal kırıklığı hissetmek normal. // Normalno je osjećati frustraciju kad te ne slušaju.', 'frustración'),
      s('No quería herir tus sentimientos.', 'I didn’t want to hurt your feelings. // Ich wollte deine Gefühle nicht verletzen. // Duygularını incitmek istemedim. // Nisam htio povrijediti tvoja osjećanja.', 'herir tus sentimientos'),
    ],
    x: [
      M('definition_matching', [['resentido', 'que sigue dolido por algo del pasado'], ['sobrellevar', 'soportar una situación difícil'], ['empatía', 'capacidad de ponerse en el lugar del otro'], ['desahogarse', 'expresar lo que se siente para aliviarse']], { i: 'Match. // Ordne zu. // Eşleştirin. // Povežite.' }),
      Z('multiple_blanks', 'Si me ___ puesto en su lugar, ___ entendido su reacción.', ['hubiera :: hubiera,habría,había', 'habría :: habría,hubiera,había'], 'If I had put myself in his place, I would have understood his reaction. // Hätte ich mich in seine Lage versetzt, hätte ich seine Reaktion verstanden. // Kendimi onun yerine koysaydım tepkisini anlardım. // Da sam se stavio u njegovu poziciju, razumio bih njegovu reakciju.'),
      P('answer_spoken_question', { q: 'Piensa en un conflicto del pasado (real o inventado). ¿Qué hiciste? ¿Qué habrías hecho de otra manera? Usa el condicional compuesto y una oración con «si + pluscuamperfecto de subjuntivo». // Denke an einen Konflikt. // Bir çatışmayı düşünün. // Sjetite se sukoba.', m: 'Hace unos años discutí con mi hermana por la herencia de unos muebles de mi abuela. Yo me puse a la defensiva y le eché en cara cosas del pasado. Mirando atrás, habría sido mejor escucharla primero. Si me hubiera puesto en su lugar, habría entendido que para ella esos muebles tenían un valor sentimental. Al final hicimos las paces, pero tardamos meses.' }),
    ],
    xa: 'o0 t1 d3',
  },
  8: {
    i: 'Speaking: mediate a conflict. You act as a mediator between two flatmates (or colleagues). Follow the steps: welcome and rules, each party explains, active listening (paraphrase: Si no le he entendido mal…), identify interests, look for options, agree. Use conditional connectors: siempre que, en caso de que, a no ser que. // Einen Konflikt vermitteln. // Bir çatışmada arabuluculuk. // Posredovati u sukobu.',
    r: 'mediador mediacion escucha-activa acuerdo-mutuo siempre-y-cuando',
    v: [
      v('si no le he entendido mal', 'expression', 'if I’ve understood you correctly // wenn ich Sie richtig verstanden habe // sizi yanlış anlamadıysam // ako sam Vas dobro razumio', { id: 'si-no-le-he-entendido-mal', reg: 'formal' }),
    ],
    s: [
      s('Si no le he entendido mal, lo que le molesta es el ruido por la noche.', 'If I’ve understood you correctly, what bothers you is the noise at night. // Wenn ich Sie richtig verstanden habe, stört Sie der Lärm in der Nacht. // Sizi yanlış anlamadıysam, sizi rahatsız eden gece gürültüsü. // Ako sam Vas dobro razumio, smeta Vam buka noću.', 'Si no le he entendido mal', { reg: 'formal' }),
    ],
    x: [
      R('interactive_conversation', 'You are the mediator between two flatmates: Clara complains that Leo never cleans the kitchen; Leo says Clara has guests every night. Lead the conversation: set rules, paraphrase each side, propose options, reach an agreement. // Du bist Mediator zwischen zwei Mitbewohnern. // İki ev arkadaşı arasında arabulucusunuz. // Vi ste medijator između dvoje cimera.', [
        ['Clara', 'Yo ya no puedo más. Leo nunca limpia la cocina y siempre me toca a mí.', 'I can’t take any more. Leo never cleans the kitchen and it’s always me who does it. // Ich kann nicht mehr. Leo putzt nie die Küche, und immer muss ich es machen. // Artık dayanamıyorum. Leo mutfağı hiç temizlemiyor, hep bana kalıyor. // Ne mogu više. Leo nikad ne čisti kuhinju i uvijek je na meni.'],
        ['Tú', 'Gracias, Clara. Antes de seguir, propongo una norma: que cada uno hable sin interrumpir. Si no te he entendido mal, …', true],
        ['Leo', 'Ya, pero es que Clara trae amigos casi todas las noches y ensucian ellos.', 'Yes, but Clara brings friends almost every night and they make the mess. // Ja, aber Clara bringt fast jeden Abend Freunde mit, und die machen Dreck. // Evet ama Clara neredeyse her akşam arkadaş getiriyor ve kirletenler onlar. // Da, ali Clara dovodi prijatelje skoro svako veče i oni prljaju.'],
        ['Tú', 'Entiendo, Leo. Entonces, para los dos es importante … ¿Qué os parecería si …?', true],
        ['Clara', 'Bueno, podría ser, siempre que Leo cumpla su parte.', 'Well, maybe, as long as Leo does his part. // Na ja, vielleicht, solange Leo seinen Teil erledigt. // Olabilir, Leo kendi payına düşeni yaptığı sürece. // Pa, moglo bi, pod uslovom da Leo uradi svoj dio.'],
        ['Tú', 'Perfecto. Entonces, en caso de que …, …', true],
      ]),
    ],
    xa: 'o0',
  },
  9: {
    i: 'Writing: an apology letter (carta de disculpa) to a friend or relative after a conflict. Structure: opening, acknowledging what happened, taking responsibility without excuses, expressing feelings, what you would have done differently, a proposal to repair the relationship, closing. Use sequence of tenses, conditional perfect and emotional vocabulary. // Ein Entschuldigungsbrief. // Bir özür mektubu. // Pismo izvinjenja.',
    r: 'pedir-perdon perdonar no-era-mi-intencion herir-los-sentimientos hacer-las-paces',
    v: [
      v('te debo una disculpa', 'expression', 'I owe you an apology // ich schulde dir eine Entschuldigung // sana bir özür borçluyum // dugujem ti izvinjenje', { id: 'te-debo-una-disculpa' }),
    ],
    s: [
      s('Te debo una disculpa por lo del otro día.', 'I owe you an apology for the other day. // Ich schulde dir eine Entschuldigung für neulich. // Geçen günkü olay için sana bir özür borçluyum. // Dugujem ti izvinjenje za onaj dan.', 'Te debo una disculpa'),
    ],
    x: [
      W('informal_email', 'Write an apology letter (150–180 words) to a friend after an argument (invented situation, fictional names). Acknowledge what happened, take responsibility without excuses, use at least two subjunctive structures with the sequence of tenses (siento que…, no era mi intención que…), one conditional perfect (debería haber…, habría sido mejor…) and propose a way to make up. // Schreibe einen Entschuldigungsbrief. // Bir özür mektubu yazın. // Napišite pismo izvinjenja.', 150, 180, 'Querida Nadia:\n\nTe debo una disculpa por lo que pasó el sábado en tu fiesta. He pensado mucho en ello y quiero escribirte con calma.\n\nCuando hiciste aquel comentario sobre mi trabajo, me sentí herida y reaccioné fatal: levanté la voz delante de todos y me fui sin despedirme. No era mi intención que la fiesta terminara así, y siento mucho que tus invitados tuvieran que presenciar aquella escena.\n\nMirando atrás, debería haberte dicho en privado que el comentario me había molestado, en lugar de montar un número. Habría sido mucho mejor hablarlo tranquilamente al día siguiente.\n\nNo quiero buscar excusas: me equivoqué y lo asumo. Nuestra amistad es muy importante para mí, y me daría mucha pena que algo así la estropeara.\n\n¿Te parece que quedemos el jueves para tomar algo y hablarlo? Invito yo, por supuesto.\n\nUn abrazo muy fuerte,\nSara (nombres ficticios)', ['acknowledge + responsibility // anerkennen + Verantwortung // kabul + sorumluluk // priznanje + odgovornost', 'sequence of tenses + conditional perfect // Zeitenfolge + Konditional II // zaman uyumu + geçmiş şart // slaganje vremena + kondicional II', 'proposal to make up // Versöhnungsvorschlag // barışma önerisi // prijedlog pomirenja'], { rubric: ['task', 'grammar', 'coherence', 'vocabulary'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: conflict and emotion vocabulary; sequence of tenses in apologies; conditional perfect for reproach and regret; mediation. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Habría sido mejor que lo hubiéramos hablado antes.', 'It would have been better if we had talked about it before. // Es wäre besser gewesen, wenn wir vorher darüber gesprochen hätten. // Daha önce konuşsaydık daha iyi olurdu. // Bilo bi bolje da smo o tome ranije razgovarali.', 'hubiéramos hablado'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('tense_selection', 'Le pedí que no ___ (decir) nada a nadie.', ['dijera', 'diga', 'dijo'], 0),
      I('sentence_transformation', 'Reproach: “No me llamaste.” → Podrías … // Vorwurf. // Sitem. // Prijekor.', 'Podrías haberme llamado.'),
      M('definition_matching', [['rencor', 'resentimiento duradero'], ['hacer las paces', 'reconciliarse'], ['asertividad', 'defender los propios derechos con respeto'], ['malestar', 'sensación de incomodidad']], { i: 'Match. // Ordne zu. // Eşleştirin. // Povežite.' }),
    ],
    xa: 'd0 o0 l0',
  },
};
