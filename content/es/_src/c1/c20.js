const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A5 = 'Programa de radio ficticio «Vivir mejor», de la emisora ficticia Radio Valle. Presentador y una invitada, la psicóloga Nuria Esteban (personaje ficticio). — Presentador: Seguro que lo han oído muchas veces: para crear un hábito hacen falta veintiún días. ¿Es verdad? Nuria: Pues no exactamente. Esa cifra se viene repitiendo desde hace décadas, pero no procede de ningún estudio sólido sobre hábitos. Lo que sí parece claro es que el tiempo varía mucho de una persona a otra y de un hábito a otro. No es lo mismo acostumbrarse a beber un vaso de agua al levantarse que a salir a correr todas las mañanas. Presentador: Entonces, ¿qué podemos hacer los que llevamos años intentando hacer ejercicio? Nuria: Lo primero, empezar por algo pequeño. Mucha gente se propone ir al gimnasio cinco días a la semana y acaba dejándolo al cabo de un mes. Es mejor empezar con diez minutos al día e ir aumentando poco a poco. Lo segundo, asociar el nuevo hábito a algo que ya hacemos: por ejemplo, estirar justo después de lavarse los dientes. La rutina anterior funciona como señal. Presentador: ¿Y si un día fallamos? Nuria: No pasa nada. Saltarse un día no echa por tierra el esfuerzo; lo importante es retomarlo al día siguiente. El problema es pensar «ya lo he estropeado todo» y abandonar. Presentador: ¿Y la fuerza de voluntad? Nuria: Ayuda, pero no conviene depender solo de ella. Es más eficaz organizar el entorno: si quieres leer más, deja el libro en la mesilla y el móvil en otra habitación. Al final, el objetivo es que el hábito acabe haciéndose casi sin pensar.';

module.exports = {
  1: {
    i: 'Habits and motivation: la fuerza de voluntad (willpower), la autodisciplina, el autocontrol, el impulso, la gratificación inmediata, procrastinar / la procrastinación (more colloquially dejar las cosas para mañana), postergar, el desencadenante (trigger), arraigado (deep-rooted). Revise: el hábito, la rutina, la costumbre, la motivación, la constancia, la tentación. // Gewohnheiten und Motivation. // Alışkanlıklar ve motivasyon. // Navike i motivacija.',
    r: 'habito rutina costumbre motivacion constancia tentacion recompensa',
    v: [
      v('fuerza de voluntad', 'noun', 'willpower // die Willenskraft // irade gücü // snaga volje', { id: 'fuerza-de-voluntad', g: 'f', pl: '-' }),
      n('autodisciplina', 'f', '-', 'self-discipline // die Selbstdisziplin // öz disiplin // samodisciplina'),
      n('autocontrol', 'm', '-', 'self-control // die Selbstbeherrschung // öz denetim // samokontrola'),
      n('impulso', 'm', 'impulsos', 'impulse|urge // der Impuls|Drang // dürtü // impuls|poriv'),
      v('gratificación inmediata', 'noun', 'instant gratification // die sofortige Belohnung // anında haz // trenutno zadovoljstvo', { id: 'gratificacion-inmediata', g: 'f', pl: '-' }),
      vb('procrastinar', 'procrastino,procrastina', 'to procrastinate // prokrastinieren|aufschieben // ertelemek|işi savsaklamak // odugovlačiti|prokrastinirati'),
      n('procrastinación', 'f', '-', 'procrastination // die Prokrastination // erteleme alışkanlığı // prokrastinacija', { id: 'procrastinacion' }),
      vb('postergar', 'postergo,posterga', 'to put off|to postpone // aufschieben // ertelemek // odgoditi'),
      n('desencadenante', 'm', 'desencadenantes', 'trigger // der Auslöser // tetikleyici // okidač'),
      aj('arraigado', 'arraigada', 'deep-rooted|ingrained // tief verwurzelt // kökleşmiş // ukorijenjen'),
    ],
    s: [
      s('No todo depende de la fuerza de voluntad.', 'Not everything depends on willpower. // Nicht alles hängt von der Willenskraft ab. // Her şey irade gücüne bağlı değil. // Ne zavisi sve od snage volje.', 'fuerza de voluntad'),
      s('Trabajar desde casa exige mucha autodisciplina.', 'Working from home requires a lot of self-discipline. // Homeoffice erfordert viel Selbstdisziplin. // Evden çalışmak çok öz disiplin gerektirir. // Rad od kuće zahtijeva mnogo samodiscipline.', 'autodisciplina'),
      s('Perdió el autocontrol y empezó a gritar.', 'He lost his self-control and started shouting. // Er verlor die Selbstbeherrschung und fing an zu schreien. // Kendini kaybetti ve bağırmaya başladı. // Izgubio je samokontrolu i počeo vikati.', 'autocontrol'),
      s('Tuve el impulso de comprarlo, pero me contuve.', 'I had the urge to buy it, but I held back. // Ich hatte den Drang, es zu kaufen, hielt mich aber zurück. // Satın alma dürtüsü duydum ama kendimi tuttum. // Imao sam poriv da to kupim, ali sam se suzdržao.', 'impulso'),
      s('Las redes sociales se basan en la gratificación inmediata.', 'Social networks are based on instant gratification. // Soziale Netzwerke beruhen auf sofortiger Belohnung. // Sosyal ağlar anında haz üzerine kuruludur. // Društvene mreže zasnivaju se na trenutnom zadovoljstvu.', 'gratificación inmediata'),
      s('Llevo toda la tarde procrastinando en vez de escribir el informe.', 'I’ve spent all afternoon procrastinating instead of writing the report. // Ich prokrastiniere schon den ganzen Nachmittag, statt den Bericht zu schreiben. // Rapor yazmak yerine bütün öğleden sonra oyalandım. // Cijelo popodne odugovlačim umjesto da pišem izvještaj.', 'procrastinando'),
      s('La procrastinación no siempre es pereza; a veces es miedo.', 'Procrastination isn’t always laziness; sometimes it’s fear. // Prokrastination ist nicht immer Faulheit; manchmal ist es Angst. // Erteleme her zaman tembellik değildir; bazen korkudur. // Prokrastinacija nije uvijek lijenost; ponekad je strah.', 'procrastinación'),
      s('Hemos postergado la decisión hasta el próximo mes.', 'We have put off the decision until next month. // Wir haben die Entscheidung auf nächsten Monat verschoben. // Kararı gelecek aya erteledik. // Odluku smo odgodili do sljedećeg mjeseca.', 'postergado'),
      s('El estrés es un desencadenante frecuente de malos hábitos.', 'Stress is a frequent trigger of bad habits. // Stress ist ein häufiger Auslöser schlechter Gewohnheiten. // Stres kötü alışkanlıkların sık görülen bir tetikleyicisidir. // Stres je čest okidač loših navika.', 'desencadenante'),
      s('Es una costumbre tan arraigada que nadie la cuestiona.', 'It’s such an ingrained custom that nobody questions it. // Es ist ein so tief verwurzelter Brauch, dass niemand ihn hinterfragt. // O kadar kökleşmiş bir gelenek ki kimse sorgulamıyor. // To je toliko ukorijenjen običaj da ga niko ne dovodi u pitanje.', 'arraigada'),
    ],
    x: [
      M('definition_matching', [['procrastinar', 'dejar para más tarde lo que hay que hacer'], ['desencadenante', 'lo que provoca una reacción o conducta'], ['arraigado', 'muy fijado, difícil de cambiar'], ['autocontrol', 'capacidad de dominar los propios impulsos']], { i: MT }),
      C('synonym_selection', 'Sinónimo de «postergar»:', ['aplazar', 'afianzar', 'arraigar'], 0),
      Z('affix_exercise', 'auto + control → el ___', ['autocontrol :: autocontrol,descontrol,control'], 'self-control // Selbstbeherrschung // öz denetim // samokontrola'),
    ],
    xa: 'o0 t5 d7 a9',
  },
  2: {
    i: 'Periphrases of process: ir + gerund (gradual: Va mejorando poco a poco), venir + gerund (from the past until now, often formal: Venimos observando este problema desde hace años), andar + gerund (here and there, often critical: Anda diciendo que…), llevar + gerund (duration: Llevo un año estudiando). // Verlaufsperiphrasen. // Süreç bildiren fiil öbekleri. // Perifraze procesa.',
    r: 'postergar procrastinar',
    s: [
      s('Desde que duerme más, va mejorando poco a poco.', 'Since she has been sleeping more, she has been gradually improving. // Seit sie mehr schläft, wird es allmählich besser. // Daha çok uyuduğundan beri yavaş yavaş iyileşiyor. // Otkako više spava, postepeno joj je sve bolje.', 'va mejorando'),
      s('Venimos observando este problema desde hace años.', 'We have been observing this problem for years. // Wir beobachten dieses Problem seit Jahren. // Bu sorunu yıllardır gözlemliyoruz. // Ovaj problem pratimo već godinama.', 'Venimos observando'),
      s('Anda diciendo por ahí que va a dejar el trabajo.', 'He’s going around saying he’s going to quit his job. // Er erzählt überall herum, dass er kündigen will. // Ortalıkta işi bırakacağını söyleyip duruyor. // Priča okolo da će dati otkaz.', 'Anda diciendo'),
    ],
    g: gn('es-g-periphrases-c1', 'Process periphrases: ir + gerund = gradual development (Los precios van subiendo); venir + gerund = action that has been going on from the past up to now, typical of formal and journalistic style (La empresa viene registrando pérdidas); andar + gerund = repeated, scattered activity, often with a critical tone (Anda contando mentiras); llevar + time + gerund = duration (Llevamos dos horas esperando). Negative duration: llevar + time + sin + infinitive (Llevo un mes sin fumar). // Verlaufsperiphrasen. // Süreç fiil öbekleri. // Perifraze procesa.',
      [['Llevo tres meses sin tomar azúcar y voy notando la diferencia.', 'I haven’t had sugar for three months and I’m gradually noticing the difference. // Ich esse seit drei Monaten keinen Zucker und merke allmählich den Unterschied. // Üç aydır şeker yemiyorum ve farkı yavaş yavaş hissediyorum. // Već tri mjeseca ne jedem šećer i postepeno primjećujem razliku.']]),
    x: [
      Z('multiple_blanks', 'Los datos ___ (venir) mostrando la misma tendencia. Mi abuela ___ (ir) recuperándose. Mi primo ___ (andar) diciendo que se muda.', ['vienen :: vienen,van,andan', 'va :: va,viene,anda', 'anda :: anda,va,viene'], 'The data have been showing the same trend. My grandmother is gradually recovering. My cousin is going around saying he’s moving. // Die Daten zeigen seit Längerem denselben Trend. Meine Oma erholt sich allmählich. Mein Cousin erzählt herum, dass er umzieht. // Veriler aynı eğilimi gösteriyor. Büyükannem yavaş yavaş iyileşiyor. Kuzenim taşınacağını söyleyip duruyor. // Podaci pokazuju isti trend. Baka se postepeno oporavlja. Rođak priča okolo da se seli.'),
      I('sentence_transformation', 'Use llevar + sin: “No fumo desde hace un año.” → Llevo … // Mit llevar + sin. // llevar + sin ile. // Sa llevar + sin.', 'Llevo un año sin fumar.'),
      C('mc_comprehension', '«Anda diciendo que soy un desastre.» ¿Qué matiz aporta «andar»?', ['Lo dice a varias personas, en distintos sitios, y al hablante le molesta.', 'Lo dice mientras camina.', 'Lo dijo una sola vez.'], 0),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Read an essay in two voices: “In praise and criticism of procrastination”. Notice how the author balances arguments and uses periphrases. // Lob und Kritik des Aufschiebens. // Ertelemeye övgü ve eleştiri. // Pohvala i kritika odugovlačenja.',
    r: 'procrastinar procrastinacion postergar gratificacion-inmediata fuerza-de-voluntad elogio',
    v: [
      v('echar por tierra', 'expression', 'to ruin|to wreck (plans, efforts) // zunichtemachen // boşa çıkarmak // upropastiti', { id: 'echar-por-tierra' }),
    ],
    s: [
      s('El texto empieza con un elogio de la lentitud.', 'The text begins with a praise of slowness. // Der Text beginnt mit einem Lob der Langsamkeit. // Metin yavaşlığa bir övgüyle başlıyor. // Tekst počinje pohvalom sporosti.', 'elogio'),
      s('Un solo error no echa por tierra todo el trabajo.', 'A single mistake doesn’t wreck all the work. // Ein einziger Fehler macht nicht die ganze Arbeit zunichte. // Tek bir hata tüm emeği boşa çıkarmaz. // Jedna greška ne upropaštava sav rad.', 'echa por tierra'),
    ],
    rd: rd('In praise and criticism of procrastination // Lob und Kritik des Aufschiebens // Ertelemeye övgü ve eleştiri // Pohvala i kritika odugovlačenja', 'essay',
      'ELOGIO Y CRÍTICA DE LA PROCRASTINACIÓN\nEnsayo escrito para este curso.\n\nConfieso que llevo media hora procrastinando antes de empezar este texto: he ordenado la mesa, he contestado dos mensajes y he mirado por la ventana. Ninguna de esas actividades era urgente, y sin embargo todas me parecieron, en su momento, más atractivas que escribir sobre la procrastinación. La ironía no se me escapa.\n\nEmpecemos por la crítica, que es la parte fácil. Dejar para mañana lo que podemos hacer hoy tiene costes evidentes: el trabajo se va acumulando, los plazos se acercan y, cuando por fin nos ponemos, lo hacemos con prisas y peor. Quienes estudian el fenómeno suelen señalar que no se trata simplemente de pereza. Muchas veces postergamos una tarea porque nos genera malestar —miedo a hacerlo mal, aburrimiento, inseguridad— y evitarla nos da un alivio inmediato. El problema es que ese alivio dura poco y el malestar acaba volviendo, a menudo multiplicado.\n\nAhora bien, ¿no hay nada que decir a favor de la procrastinación? Algunos autores sostienen que cierto grado de demora puede ser útil. Mientras parecemos no hacer nada, la mente sigue dando vueltas al problema, y no es raro que la solución aparezca mientras paseamos o nos duchamos. Además, no todo lo que se aplaza merecía hacerse: a veces, al dejar pasar unos días, descubrimos que la tarea ya no es necesaria. Esta procrastinación, digamos, estratégica se parece más a la paciencia que a la huida.\n\nLa diferencia, quizá, está en la conciencia. No es lo mismo decidir esperar que no poder empezar. La primera actitud es una elección; la segunda, una trampa. Y la mejor manera de salir de ella no suele ser una gran demostración de fuerza de voluntad, sino algo mucho más modesto: empezar por cinco minutos. Casi siempre, quien da el primer paso acaba dando el segundo.\n\nYo, por mi parte, doy este ensayo por terminado. Y no, no he mirado el móvil ni una sola vez. Bueno, solo dos.',
      null,
      [
        q('main_idea', '¿Qué postura defiende el autor?', ['Que hay una procrastinación dañina y otra estratégica, y que la diferencia está en la conciencia.', 'Que procrastinar siempre es bueno.', 'Que procrastinar es solo pereza.'], 0),
        q('specific_information', 'Según el texto, ¿por qué postergamos muchas tareas?', ['Porque nos generan malestar y evitarlas da un alivio inmediato.', 'Porque somos vagos por naturaleza.', 'Porque los plazos son demasiado largos.'], 0),
        q('mc_comprehension', '¿Qué argumento a favor de la demora menciona el autor?', ['La mente sigue trabajando en el problema y algunas tareas dejan de ser necesarias.', 'Se gana más dinero.', 'Los jefes lo valoran.'], 0),
        q('mc_comprehension', '¿Qué tono tienen el primer y el último párrafo?', ['Humorístico y autoirónico.', 'Solemne y académico.', 'Agresivo.'], 0),
        q('true_false', 'El autor recomienda una gran demostración de fuerza de voluntad para dejar de procrastinar.', TF, 1),
      ], [['demora', 'delay // die Verzögerung // gecikme // odgađanje'], ['huida', 'flight|escape // die Flucht // kaçış // bijeg'], ['dar vueltas a', 'to mull over // grübeln über // üzerinde kafa yormak // premišljati o']]),
    x: [
      C('mc_comprehension', 'En «doy este ensayo por terminado», la perífrasis «dar por + participio» significa…', ['considerar algo terminado.', 'regalar algo.', 'empezar algo.'], 0),
      C('missing_paragraph', 'Which sentence best fits as a conclusion of the fourth paragraph? // Welcher Satz passt? // Hangi cümle uygun? // Koja rečenica odgovara?', ['Casi siempre, quien da el primer paso acaba dando el segundo.', 'Por eso nunca hay que hacer nada.', 'Los plazos son siempre injustos.'], 0),
    ],
    xa: 'o0 t1',
  },
  4: {
    i: 'Periphrases of result: tener + participle (agrees with the object: Tengo escritas diez páginas), llevar + participle (so far: Llevo leídos tres libros este mes), dejar + participle (Lo dejé dicho / preparado), dar por + participle (to consider: Lo doy por terminado; Doy por hecho que vendrás), quedar + participle (Quedó demostrado). // Resultative Periphrasen. // Sonuç bildiren fiil öbekleri. // Rezultativne perifraze.',
    r: 'postergar procrastinar',
    s: [
      s('Tengo escritas diez páginas de las veinte que me pidieron.', 'I’ve got ten of the twenty pages they asked me for written. // Ich habe zehn der zwanzig verlangten Seiten geschrieben. // İstedikleri yirmi sayfanın onunu yazmış durumdayım. // Imam napisanih deset od dvadeset stranica koje su tražili.', 'Tengo escritas'),
      s('Doy por hecho que vendréis a la cena.', 'I take it for granted that you’ll come to dinner. // Ich gehe davon aus, dass ihr zum Essen kommt. // Yemeğe geleceğinizi varsayıyorum. // Podrazumijevam da ćete doći na večeru.', 'Doy por hecho'),
      s('Antes de irse, lo dejó todo preparado.', 'Before leaving, she left everything ready. // Bevor sie ging, hatte sie alles vorbereitet. // Gitmeden önce her şeyi hazır bıraktı. // Prije odlaska, sve je ostavila pripremljeno.', 'dejó todo preparado'),
    ],
    g: gn('es-g-periphrases-c1', 'Result periphrases focus on the state reached: tener / llevar + participle (the participle agrees with the object: Tengo hechas las maletas; Llevo corregidos treinta exámenes); dejar + participle (Dejé la puerta cerrada; Dejó dicho que lo llamaran); dar por + participle (Lo doy por perdido; Damos por concluida la sesión); quedar + participle (formal: Quedó demostrado que…). Compare: He escrito diez páginas (completed action) vs. Tengo escritas diez páginas (result available now, often part of a larger task). // Resultative Periphrasen. // Sonuç fiil öbekleri. // Rezultativne perifraze.',
      [['Damos por concluida la reunión.', 'We consider the meeting closed. // Wir erklären die Sitzung für beendet. // Toplantıyı sona ermiş sayıyoruz. // Sastanak smatramo završenim.']]),
    x: [
      Z('fill_blank', 'Ya tengo ___ (hacer) las maletas.', ['hechas :: hechas,hecho,hechos'], 'I already have the suitcases packed. // Ich habe die Koffer schon gepackt. // Valizleri çoktan hazırladım. // Već imam spakovane kofere.'),
      C('mc_comprehension', '«Lo doy por perdido» significa…', ['Creo que ya no lo recuperaré.', 'Lo he regalado.', 'Lo he encontrado.'], 0),
      Z('verb_conjugation', 'Llevar + participle: Este mes ___ (leer, yo) cuatro novelas.', ['llevo leídas'], 'This month I have read four novels so far. // Diesen Monat habe ich schon vier Romane gelesen. // Bu ay şimdiye kadar dört roman okudum. // Ovog mjeseca sam već pročitao četiri romana.'),
    ],
    xa: 'o0 t1',
  },
  5: {
    i: 'Listen to a (fictional) radio programme on habits. Does it take 21 days to form a habit? Words: retomar, saltarse, la mesilla, echar por tierra. // Eine Radiosendung über Gewohnheiten. // Alışkanlıklar üzerine radyo programı. // Radio emisija o navikama.',
    r: 'habito rutina fuerza-de-voluntad senal entorno acostumbrarse echar-por-tierra retomar saltarse',
    s: [
      s('Después del verano retomé las clases de guitarra.', 'After the summer I took up guitar lessons again. // Nach dem Sommer habe ich den Gitarrenunterricht wieder aufgenommen. // Yazdan sonra gitar derslerine yeniden başladım. // Nakon ljeta sam nastavio časove gitare.', 'retomé'),
      s('Hoy me he saltado el desayuno.', 'Today I skipped breakfast. // Heute habe ich das Frühstück ausgelassen. // Bugün kahvaltıyı atladım. // Danas sam preskočio doručak.', 'me he saltado'),
    ],
    x: [
      C('extended_listening', '¿Qué dice la psicóloga sobre los «veintiún días»?', ['Que la cifra se repite mucho pero no procede de un estudio sólido y el tiempo varía.', 'Que es exactamente el tiempo necesario.', 'Que hacen falta cien días.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué recomienda en primer lugar?', ['Empezar por algo pequeño e ir aumentando.', 'Ir al gimnasio cinco días a la semana.', 'Esperar a tener motivación.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué pasa si un día fallamos, según ella?', ['No pasa nada si lo retomamos al día siguiente.', 'Hay que empezar de cero.', 'Hay que castigarse.'], 0, { a: A5 }),
      C('extended_listening', '¿Qué es más eficaz que depender solo de la fuerza de voluntad?', ['Organizar el entorno.', 'Dormir menos.', 'Hacer muchas cosas a la vez.'], 0, { a: A5 }),
      I('dictation', 'Write what you hear: “Saltarse un día no echa por tierra el esfuerzo.” // Schreibe. // Yazın. // Napišite.', 'Saltarse un día no echa por tierra el esfuerzo.', { a: 'Saltarse un día no echa por tierra el esfuerzo.' }),
    ],
    xa: 'l0 d1',
  },
  6: {
    i: 'Change and willpower: afianzar (to consolidate), la recaída (relapse), perseverar / la perseverancia, ceder (to give in), a rajatabla (strictly), fijarse una meta, desmotivarse, el autosabotaje. Revise: recaer, consolidar, la adicción. // Veränderung und Willenskraft. // Değişim ve irade. // Promjena i snaga volje.',
    r: 'recaer consolidar adiccion perseverar proposito-de-ano-nuevo ceder',
    v: [
      vb('afianzar', 'afianzo,afianza', 'to consolidate|to strengthen // festigen // pekiştirmek // učvrstiti'),
      n('recaída', 'f', 'recaídas', 'relapse // der Rückfall // nüks|eski hale dönme // recidiv|povratak', { id: 'recaida' }),
      n('perseverancia', 'f', '-', 'perseverance // die Ausdauer|Beharrlichkeit // azim // ustrajnost'),
      v('a rajatabla', 'expression', 'strictly|to the letter // strikt|aufs Wort // harfiyen // striktno', { id: 'a-rajatabla' }),
      v('fijarse una meta', 'expression', 'to set oneself a goal // sich ein Ziel setzen // kendine bir hedef koymak // postaviti sebi cilj', { id: 'fijarse-una-meta' }),
      vb('desmotivarse', 'me desmotivo,se desmotiva', 'to lose motivation // die Motivation verlieren // motivasyonunu kaybetmek // izgubiti motivaciju'),
      n('autosabotaje', 'm', '-', 'self-sabotage // die Selbstsabotage // kendini sabote etme // samosabotaža'),
    ],
    s: [
      s('Necesitas unas semanas para afianzar el nuevo hábito.', 'You need a few weeks to consolidate the new habit. // Du brauchst ein paar Wochen, um die neue Gewohnheit zu festigen. // Yeni alışkanlığı pekiştirmek için birkaç haftaya ihtiyacın var. // Treba ti nekoliko sedmica da učvrstiš novu naviku.', 'afianzar'),
      s('Una recaída no significa que hayas fracasado.', 'A relapse doesn’t mean you have failed. // Ein Rückfall bedeutet nicht, dass du gescheitert bist. // Bir nüks başarısız olduğun anlamına gelmez. // Povratak starim navikama ne znači da si propao.', 'recaída'),
      s('Con perseverancia, acabó aprobando la oposición.', 'With perseverance, she ended up passing the civil service exam. // Mit Ausdauer bestand sie schließlich die Beamtenprüfung. // Azimle sonunda devlet sınavını geçti. // Ustrajnošću je na kraju položila državni ispit.', 'perseverancia'),
      s('Al final cedí y me comí el pastel.', 'In the end I gave in and ate the cake. // Am Ende gab ich nach und aß den Kuchen. // Sonunda dayanamadım ve pastayı yedim. // Na kraju sam popustio i pojeo kolač.', 'cedí'),
      s('Sigue la dieta a rajatabla, sin excepciones.', 'She follows the diet strictly, without exceptions. // Sie hält die Diät strikt ein, ohne Ausnahmen. // Diyete harfiyen uyuyor, istisnasız. // Striktno se drži dijete, bez izuzetaka.', 'a rajatabla'),
      s('Me he fijado una meta realista: leer un libro al mes.', 'I’ve set myself a realistic goal: to read one book a month. // Ich habe mir ein realistisches Ziel gesetzt: ein Buch pro Monat. // Kendime gerçekçi bir hedef koydum: ayda bir kitap okumak. // Postavio sam sebi realan cilj: jedna knjiga mjesečno.', 'fijado una meta'),
      s('Si los objetivos son demasiado ambiciosos, es fácil desmotivarse.', 'If the goals are too ambitious, it’s easy to lose motivation. // Wenn die Ziele zu ehrgeizig sind, verliert man leicht die Motivation. // Hedefler çok iddialıysa motivasyonu kaybetmek kolaydır. // Ako su ciljevi preambiciozni, lako je izgubiti motivaciju.', 'desmotivarse'),
      s('Dejarlo todo para el último día es una forma de autosabotaje.', 'Leaving everything until the last day is a form of self-sabotage. // Alles auf den letzten Tag zu verschieben, ist eine Form der Selbstsabotage. // Her şeyi son güne bırakmak bir tür kendini sabote etmedir. // Ostavljati sve za posljednji dan je oblik samosabotaže.', 'autosabotaje'),
    ],
    x: [
      M('definition_matching', [['afianzar', 'hacer algo más firme'], ['recaída', 'volver a caer en un mal hábito'], ['a rajatabla', 'de forma estricta, sin excepciones'], ['ceder', 'dejar de resistir']], { i: MT }),
      C('vocabulary_in_context', 'Después de tres meses sin fumar, tuvo una ___, pero lo volvió a dejar.', ['recaída', 'meta', 'perseverancia'], 0),
      C('antonym_selection', 'Antónimo de «desmotivarse»:', ['motivarse', 'ceder', 'postergar'], 0),
    ],
    xa: 'o0 t2 d4 a6',
  },
  7: {
    i: 'Dialogue: a (fictional) coach and a client who wants to run regularly. Notice culmination periphrases: acabar + gerund (Acabarás haciéndolo sin pensar), llegar a + infinitive (Llegué a correr diez kilómetros), terminar por + infinitive, volver a + infinitive. // Ein Coach und eine Klientin. // Koç ve danışan. // Trener i klijentica.',
    r: 'fuerza-de-voluntad fijarse-una-meta recaida desmotivarse afianzar retomar',
    s: [
      s('Acabarás haciéndolo sin pensar.', 'You’ll end up doing it without thinking. // Am Ende wirst du es tun, ohne nachzudenken. // Sonunda düşünmeden yapacaksın. // Na kraju ćeš to raditi bez razmišljanja.', 'Acabarás haciéndolo'),
      s('Llegué a correr diez kilómetros seguidos.', 'I even managed to run ten kilometres non-stop. // Ich schaffte es sogar, zehn Kilometer am Stück zu laufen. // On kilometreyi aralıksız koşmayı bile başardım. // Uspio sam čak trčati deset kilometara bez prestanka.', 'Llegué a correr'),
    ],
    d: dl('You’ll end up doing it without thinking // Am Ende machst du es ohne nachzudenken // Sonunda düşünmeden yapacaksın // Na kraju ćeš to raditi bez razmišljanja', 'Raquel wants to start running; her coach Andrés helps her plan. (Fictional characters.) // Raquel will laufen; Coach Andrés hilft. (Fiktiv.) // Raquel koşmak istiyor; koçu Andrés yardım ediyor. (Kurgusal.) // Raquel želi trčati; trener Andrés pomaže. (Izmišljeno.)', [
      ['Raquel', 'Ya lo he intentado tres veces. Empiezo con muchas ganas y, a las dos semanas, lo dejo.', 'I’ve already tried three times. I start very keen and after two weeks I give up. // Ich habe es schon dreimal versucht. Ich fange mit viel Lust an und höre nach zwei Wochen auf. // Üç kez denedim. Hevesle başlıyorum, iki hafta sonra bırakıyorum. // Već sam pokušala tri puta. Počnem s mnogo volje i nakon dvije sedmice odustanem.'],
      ['Andrés', '¿Y cómo empezabas?', 'And how did you start? // Und wie hast du angefangen? // Peki nasıl başlıyordun? // A kako si počinjala?'],
      ['Raquel', 'Pues corriendo media hora todos los días. Llegué a hacer cinco kilómetros la primera semana.', 'Running half an hour every day. I even did five kilometres the first week. // Jeden Tag eine halbe Stunde laufen. In der ersten Woche schaffte ich sogar fünf Kilometer. // Her gün yarım saat koşarak. İlk hafta beş kilometre bile koştum. // Trčala sam pola sata svaki dan. Prve sedmice sam čak istrčala pet kilometara.'],
      ['Andrés', 'Ahí está el problema: te fijabas metas demasiado altas y acababas agotada. Esta vez vamos a hacerlo al revés: tres días por semana, alternando andar y correr.', 'There’s the problem: you set yourself goals that were too high and ended up exhausted. This time we’ll do it the other way round: three days a week, alternating walking and running. // Da liegt das Problem: Du hast dir zu hohe Ziele gesetzt und warst am Ende erschöpft. Diesmal machen wir es umgekehrt: drei Tage pro Woche, Gehen und Laufen im Wechsel. // Sorun şu: kendine çok yüksek hedefler koyuyor ve sonunda tükeniyordun. Bu sefer tersini yapacağız: haftada üç gün, yürüme ve koşmayı değiştirerek. // Tu je problem: postavljala si previsoke ciljeve i na kraju bila iscrpljena. Ovaj put ćemo obrnuto: tri dana sedmično, naizmjenično hodanje i trčanje.'],
      ['Raquel', '¿Solo eso? Me parece muy poco.', 'Just that? It seems very little. // Nur das? Das kommt mir sehr wenig vor. // Sadece bu mu? Bana çok az geliyor. // Samo to? Čini mi se premalo.'],
      ['Andrés', 'Al principio, sí. Pero lo importante es afianzar el hábito. Iremos subiendo poco a poco, y si un día te lo saltas, lo retomas al siguiente sin dramas.', 'At first, yes. But the important thing is to consolidate the habit. We’ll increase gradually, and if you skip a day, you resume the next one without drama. // Anfangs ja. Aber wichtig ist, die Gewohnheit zu festigen. Wir steigern uns allmählich, und wenn du einen Tag auslässt, machst du am nächsten ohne Drama weiter. // Başta evet. Ama önemli olan alışkanlığı pekiştirmek. Yavaş yavaş artıracağız ve bir gün atlarsan ertesi gün dram yapmadan devam edersin. // Na početku da. Ali važno je učvrstiti naviku. Postepeno ćemo povećavati, a ako jedan dan preskočiš, nastaviš sljedeći bez drame.'],
      ['Raquel', '¿Y si vuelvo a dejarlo?', 'And what if I give up again? // Und wenn ich wieder aufhöre? // Ya yine bırakırsam? // A ako opet odustanem?'],
      ['Andrés', 'Entonces analizaremos por qué. Pero ya verás: si lo haces siempre a la misma hora, acabarás haciéndolo sin pensar, como lavarte los dientes.', 'Then we’ll analyse why. But you’ll see: if you always do it at the same time, you’ll end up doing it without thinking, like brushing your teeth. // Dann analysieren wir, warum. Aber du wirst sehen: Wenn du es immer zur selben Zeit machst, wirst du es irgendwann ohne nachzudenken tun, wie Zähneputzen. // O zaman nedenini inceleriz. Ama göreceksin: hep aynı saatte yaparsan sonunda diş fırçalamak gibi düşünmeden yapacaksın. // Onda ćemo analizirati zašto. Ali vidjet ćeš: ako to radiš uvijek u isto vrijeme, na kraju ćeš to raditi bez razmišljanja, kao pranje zuba.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Cuál era el error de Raquel, según Andrés?', ['Fijarse metas demasiado altas y acabar agotada.', 'No tener zapatillas adecuadas.', 'Correr de noche.'], 0),
      C('dialogue_comprehension', '¿Qué plan le propone Andrés?', ['Tres días por semana, alternando andar y correr, e ir subiendo poco a poco.', 'Correr una hora todos los días.', 'Apuntarse a una maratón.'], 0),
      C('mc_comprehension', '«Llegué a hacer cinco kilómetros» expresa…', ['que alcanzó un punto alto o sorprendente.', 'que llegó a un lugar.', 'que empezó a hacerlo.'], 0),
      I('sentence_transformation', 'Use acabar + gerund: “Al final dejarás de pensar en ello.” → Acabarás … // Mit acabar + Gerundium. // acabar + ulaç ile. // Sa acabar + gerund.', 'Acabarás dejando de pensar en ello.|Acabarás olvidándolo.'),
    ],
    xa: 'd0 r1',
  },
  8: {
    i: 'Speaking: talk about a habit you changed (or tried to change). Use periphrases: Llevaba años intentando…, Llegué a…, Fui dejándolo poco a poco, Acabé…, Ahora llevo X sin…, Lo doy por superado. // Über eine geänderte Gewohnheit sprechen. // Değiştirdiğiniz bir alışkanlık. // Govoriti o promijenjenoj navici.',
    r: 'habito afianzar recaida perseverancia ceder fijarse-una-meta',
    s: [
      s('Fui dejando el café poco a poco hasta que dejé de echarlo de menos.', 'I gradually gave up coffee until I stopped missing it. // Ich habe den Kaffee nach und nach weggelassen, bis ich ihn nicht mehr vermisste. // Kahveyi yavaş yavaş bıraktım, ta ki özlemeyene kadar. // Postepeno sam ostavljala kafu dok mi nije prestala nedostajati.', 'Fui dejando'),
      s('Ya lo doy por superado.', 'I now consider it overcome. // Ich betrachte es jetzt als überwunden. // Artık atlatılmış sayıyorum. // Sada to smatram prevaziđenim.', 'lo doy por superado'),
    ],
    x: [
      P('presentation', { q: 'Speak for 2 minutes about a habit you changed or tried to change: what it was, how you did it, difficulties, result. Use at least four periphrases. // Sprich 2 Minuten. // 2 dakika konuşun. // Govorite 2 minute.', m: 'Llevaba años intentando acostarme antes de medianoche, pero siempre acababa viendo series hasta las dos. Hace un año decidí cambiar. Primero fui adelantando la hora poco a poco, quince minutos cada semana. Llegué a dejar el móvil en la cocina para no tener la tentación. Tuve alguna recaída, sobre todo los fines de semana, pero siempre lo retomaba al día siguiente. Ahora llevo ocho meses acostándome a las once y media, y lo doy prácticamente por afianzado.' }),
      R('free_conversation', 'Chat with a friend about New Year’s resolutions. Ask about hers and tell her about yours. // Unterhaltet euch über Vorsätze. // Yeni yıl kararları hakkında sohbet edin. // Razgovarajte o novogodišnjim odlukama.', [
        ['Amiga', '¿Este año te has hecho algún propósito de Año Nuevo?', 'Have you made any New Year’s resolution this year? // Hast du dir dieses Jahr einen Vorsatz gemacht? // Bu yıl bir yeni yıl kararı aldın mı? // Jesi li ove godine donio neku novogodišnju odluku?'],
        ['Tú', 'Sí, aprender a cocinar. Llevo tres semanas y ya tengo probadas cinco recetas.', true],
        ['Amiga', '¡Qué bien! Yo me propuse ir al gimnasio y lo dejé a los diez días…', 'Great! I resolved to go to the gym and gave up after ten days… // Toll! Ich nahm mir vor, ins Fitnessstudio zu gehen, und hörte nach zehn Tagen auf… // Harika! Ben spor salonuna gitmeye karar verdim, on gün sonra bıraktım… // Super! Ja sam odlučila ići u teretanu i odustala nakon deset dana…'],
        ['Tú', 'Quizá te fijaste una meta demasiado alta. ¿Por qué no lo retomas con algo más pequeño?', true],
      ]),
    ],
    xa: 'r0 r1',
  },
  9: {
    i: 'Writing: an advice column (consultorio). Read a (fictional) letter from someone who cannot get started on their thesis and write the reply: empathy, analysis, concrete advice, encouraging close. Use periphrases, the subjunctive in advice (Te recomiendo que…), and a warm but respectful register. // Eine Ratgeberkolumne. // Bir danışma köşesi. // Savjetodavna rubrika.',
    r: 'procrastinar postergar autosabotaje fijarse-una-meta fuerza-de-voluntad desmotivarse',
    s: [
      s('Te recomiendo que empieces por algo tan pequeño que no puedas decir que no.', 'I recommend you start with something so small that you can’t say no. // Ich empfehle dir, mit etwas so Kleinem anzufangen, dass du nicht Nein sagen kannst. // Hayır diyemeyeceğin kadar küçük bir şeyle başlamanı öneririm. // Preporučujem ti da počneš s nečim toliko malim da ne možeš reći ne.', 'Te recomiendo que empieces'),
    ],
    x: [
      W('informal_email', 'Read the letter and write the reply for the advice column (180–220 words). Letter (fictional): “Tengo que entregar el trabajo de fin de máster en dos meses y llevo tres sin escribir ni una línea. Cada día me digo que mañana empiezo, pero no lo consigo. Me siento fatal. — Marta, 27 años (nombre ficticio)”. Include empathy, an explanation, three concrete pieces of advice and an encouraging close. // Antworte. // Yanıt yazın. // Odgovorite.', 180, 220, 'Querida Marta:\n\nAntes de nada, quiero decirte que no eres la única: lo que describes le pasa a muchísima gente, y no tiene nada que ver con la falta de capacidad. Cuando una tarea es grande e importante, es normal que nos genere tanta presión que acabemos evitándola. El problema es que cada día que pasa la presión va aumentando, y con ella las ganas de huir.\n\nTe propongo tres cosas. En primer lugar, divide el trabajo en tareas muy concretas: no «escribir el TFM», sino «escribir el primer párrafo de la introducción». En segundo lugar, te recomiendo que trabajes cada día a la misma hora, aunque solo sean veinte minutos; lo importante ahora no es avanzar mucho, sino volver a empezar. Por último, aleja las distracciones: deja el móvil en otra habitación mientras escribes.\n\nY, sobre todo, no te castigues por los meses que llevas parada. Ese tiempo ya ha pasado; lo único que puedes cambiar es lo que hagas a partir de hoy. Verás que, cuando tengas escritas las primeras páginas, el resto irá saliendo con más facilidad.\n\nÁnimo, y cuéntanos cómo te va.\n\nUn abrazo,\nLa consultora', ['empathy // Empathie // empati // empatija', 'three concrete tips // drei konkrete Tipps // üç somut öneri // tri konkretna savjeta', 'periphrases // Periphrasen // fiil öbekleri // perifraze', 'encouraging close // ermutigender Schluss // cesaretlendirici kapanış // ohrabrujući završetak'], { rubric: ['task', 'coherence', 'grammar', 'formality'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: habits and motivation, process periphrases (ir / venir / andar / llevar + gerund), result periphrases (tener / llevar / dejar / dar por + participle), culmination (acabar + gerund, llegar a + infinitive). // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Llevo un mes sin procrastinar y voy notando la diferencia.', 'I haven’t procrastinated for a month and I’m gradually noticing the difference. // Ich prokrastiniere seit einem Monat nicht mehr und merke allmählich den Unterschied. // Bir aydır ertelemiyorum ve farkı yavaş yavaş hissediyorum. // Mjesec dana ne odugovlačim i postepeno primjećujem razliku.', 'voy notando'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('mc_comprehension', '«La empresa viene registrando pérdidas desde 2020 (empresa ficticia).» ¿Qué expresa «venir + gerundio»?', ['Una acción que empezó en el pasado y continúa hasta ahora.', 'Una acción futura.', 'Una acción terminada.'], 0),
      Z('fill_blank', 'Tengo ___ (corregir) treinta exámenes; me quedan diez.', ['corregidos :: corregidos,corregido,corregidas'], 'I’ve got thirty exams marked; I have ten left. // Ich habe dreißig Prüfungen korrigiert; zehn fehlen noch. // Otuz sınav okudum; on tane kaldı. // Ispravio sam trideset testova; ostalo mi je deset.'),
      M('definition_matching', [['dar por hecho', 'considerar seguro'], ['fuerza de voluntad', 'capacidad de hacer algo aunque cueste'], ['gratificación inmediata', 'placer que se obtiene enseguida'], ['saltarse', 'no hacer algo que tocaba']], { i: MT }),
    ],
    xa: 'd0 o0 l0',
  },
};
