const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A4 = 'Charla en unas jornadas de periodismo ficticias. Habla la periodista de datos Alba Quintana (personaje ficticio). — Los gráficos no mienten, se suele decir. Yo diría que los gráficos no mienten, pero se puede mentir con ellos, y a veces sin querer. Les doy tres ejemplos. El primero es el eje vertical truncado. Si un gráfico de barras no empieza en cero, sino en un valor cercano a los datos, una diferencia pequeña parece enorme. Dos barras que representan valores muy parecidos pueden dar la impresión de que una es el doble que la otra. Por eso, lo primero que miro en un gráfico es dónde empieza el eje. El segundo es la elección del periodo. Si quiero demostrar que algo sube, elijo un año en que estaba especialmente bajo como punto de partida. Si quiero demostrar que baja, elijo un pico. Los mismos datos cuentan historias opuestas según dónde empecemos. Por eso conviene mirar series largas y preguntarse por qué se ha elegido ese periodo y no otro. El tercero es confundir cifras absolutas y relativas. Que en una ciudad grande haya más robos que en un pueblo no significa que sea más peligrosa: habría que compararlo con el número de habitantes, es decir, calcular una tasa. Y un último consejo: desconfíen de los gráficos sin fuente. Si no sé de dónde vienen los datos, no puedo comprobar nada. En resumen, ante un gráfico, hagan cuatro preguntas: ¿dónde empieza el eje?, ¿qué periodo se muestra?, ¿son cifras absolutas o relativas?, ¿cuál es la fuente?';

module.exports = {
  1: {
    i: 'Charts and figures: el gráfico de barras / de líneas / circular (de tarta / de sectores), la leyenda, la escala, el eje vertical / horizontal, el punto porcentual, la proporción, la cuarta parte, fluctuar, estabilizarse, alcanzar un máximo / un mínimo. Revise: el gráfico, el eje, el porcentaje, la cifra, el tercio, oscilar, duplicarse. // Diagramme und Zahlen. // Grafikler ve rakamlar. // Grafikoni i brojke.',
    r: 'grafico eje porcentaje cifra tercio oscilar duplicarse triplicarse pico-grafico',
    v: [
      v('gráfico de barras', 'noun', 'bar chart // das Balkendiagramm // sütun grafiği // stubičasti grafikon', { id: 'grafico-de-barras', g: 'm', pl: 'gráficos de barras' }),
      v('gráfico de líneas', 'noun', 'line chart // das Liniendiagramm // çizgi grafiği // linijski grafikon', { id: 'grafico-de-lineas', g: 'm', pl: 'gráficos de líneas' }),
      v('gráfico circular', 'noun', 'pie chart // das Kreisdiagramm // pasta grafiği // kružni grafikon', { id: 'grafico-circular', g: 'm', pl: 'gráficos circulares', syn: ['gráfico de tarta', 'gráfico de sectores'] }),
      n('leyenda', 'f', 'leyendas', 'legend|key (of a chart) // die Legende // açıklama (grafik) // legenda', { id: 'leyenda-grafico' }),
      n('escala', 'f', 'escalas', 'scale // die Skala|der Maßstab // ölçek // skala', { id: 'escala-grafico' }),
      v('punto porcentual', 'noun', 'percentage point // der Prozentpunkt // yüzde puan // procentni poen', { id: 'punto-porcentual', g: 'm', pl: 'puntos porcentuales' }),
      n('proporción', 'f', 'proporciones', 'proportion|share // der Anteil // oran // udio|proporcija', { id: 'proporcion' }),
      v('cuarta parte', 'noun', 'quarter // das Viertel // dörtte bir // četvrtina', { id: 'cuarta-parte', g: 'f', pl: 'cuartas partes' }),
      vb('fluctuar', 'fluctúo,fluctúa', 'to fluctuate // schwanken // dalgalanmak // fluktuirati'),
      vb('estabilizarse', 'me estabilizo,se estabiliza', 'to stabilise // sich stabilisieren // istikrara kavuşmak // stabilizirati se'),
      v('alcanzar un máximo', 'expression', 'to reach a peak // einen Höchststand erreichen // zirveye ulaşmak // dostići maksimum', { id: 'alcanzar-un-maximo' }),
    ],
    s: [
      s('Un gráfico de barras sirve para comparar categorías.', 'A bar chart is used to compare categories. // Ein Balkendiagramm dient zum Vergleich von Kategorien. // Sütun grafiği kategorileri karşılaştırmaya yarar. // Stubičasti grafikon služi za poređenje kategorija.', 'gráfico de barras'),
      s('Para mostrar una evolución en el tiempo, mejor un gráfico de líneas.', 'To show change over time, a line chart is better. // Um eine zeitliche Entwicklung zu zeigen, ist ein Liniendiagramm besser. // Zaman içindeki değişimi göstermek için çizgi grafiği daha iyi. // Za prikaz razvoja kroz vrijeme bolji je linijski grafikon.', 'gráfico de líneas'),
      s('El gráfico circular muestra cómo se reparte el presupuesto.', 'The pie chart shows how the budget is distributed. // Das Kreisdiagramm zeigt, wie das Budget verteilt ist. // Pasta grafiği bütçenin nasıl dağıldığını gösteriyor. // Kružni grafikon pokazuje kako je raspodijeljen budžet.', 'gráfico circular'),
      s('Sin leyenda, no sé qué representa cada color.', 'Without a legend, I don’t know what each colour represents. // Ohne Legende weiß ich nicht, was jede Farbe bedeutet. // Açıklama olmadan her rengin neyi temsil ettiğini bilmiyorum. // Bez legende ne znam šta predstavlja koja boja.', 'leyenda'),
      s('Ojo con la escala: no empieza en cero.', 'Careful with the scale: it doesn’t start at zero. // Vorsicht mit der Skala: Sie beginnt nicht bei null. // Ölçeğe dikkat: sıfırdan başlamıyor. // Pazi na skalu: ne počinje od nule.', 'escala'),
      s('El paro bajó dos puntos porcentuales, no un dos por ciento.', 'Unemployment fell by two percentage points, not by two per cent. // Die Arbeitslosigkeit sank um zwei Prozentpunkte, nicht um zwei Prozent. // İşsizlik yüzde iki değil, iki yüzde puan düştü. // Nezaposlenost je pala za dva procentna poena, a ne za dva posto.', 'puntos porcentuales'),
      s('La proporción de mujeres en el sector ha aumentado.', 'The proportion of women in the sector has increased. // Der Frauenanteil in der Branche ist gestiegen. // Sektördeki kadınların oranı arttı. // Udio žena u sektoru je porastao.', 'proporción'),
      s('Casi la cuarta parte de los encuestados no respondió.', 'Almost a quarter of the respondents didn’t answer. // Fast ein Viertel der Befragten antwortete nicht. // Ankete katılanların neredeyse dörtte biri yanıt vermedi. // Gotovo četvrtina ispitanika nije odgovorila.', 'cuarta parte'),
      s('Las ventas fluctúan según la temporada.', 'Sales fluctuate with the season. // Die Verkäufe schwanken je nach Saison. // Satışlar mevsime göre dalgalanıyor. // Prodaja fluktuira u zavisnosti od sezone.', 'fluctúan'),
      s('Tras varios años de subidas, los precios se estabilizaron.', 'After several years of rises, prices stabilised. // Nach mehreren Jahren mit Anstiegen stabilisierten sich die Preise. // Birkaç yıllık artıştan sonra fiyatlar istikrara kavuştu. // Nakon nekoliko godina rasta, cijene su se stabilizirale.', 'se estabilizaron'),
      s('Las visitas alcanzaron un máximo en agosto.', 'Visits reached a peak in August. // Die Besuche erreichten im August einen Höchststand. // Ziyaretler ağustosta zirveye ulaştı. // Posjete su dostigle maksimum u avgustu.', 'alcanzaron un máximo'),
    ],
    x: [
      M('word_matching', [['gráfico de barras', 'comparar categorías'], ['gráfico de líneas', 'mostrar una evolución en el tiempo'], ['gráfico circular', 'mostrar el reparto de un total'], ['leyenda', 'explicar colores y símbolos']], { i: MT }),
      C('mc_comprehension', 'El paro pasa del 10 % al 8 %. ¿Cuál es la forma correcta?', ['Baja dos puntos porcentuales.', 'Baja un dos por ciento.', 'Baja un ocho por ciento.'], 0),
      C('synonym_selection', 'Sinónimo de «fluctuar»:', ['oscilar', 'estabilizarse', 'duplicarse'], 0),
    ],
    xa: 'o0 t5 d7 a10',
  },
  2: {
    i: 'Describing a chart in academic style: Como se aprecia / se observa en el gráfico…; El gráfico muestra / recoge / refleja…; Cabe destacar que…; En cuanto a…; Por lo que respecta a…; Llama la atención que + subjunctive; En términos absolutos / relativos; Le sigue(n)…; En último lugar…; En contraste con… // Ein Diagramm beschreiben. // Bir grafiği betimlemek. // Opisati grafikon.',
    r: 'grafico tasa',
    v: [
      v('en términos absolutos', 'expression', 'in absolute terms // absolut gesehen // mutlak olarak // u apsolutnim brojkama', { id: 'en-terminos-absolutos' }),
      v('en términos relativos', 'expression', 'in relative terms // relativ gesehen // göreli olarak // u relativnom smislu', { id: 'en-terminos-relativos' }),
    ],
    s: [
      s('Como se aprecia en el gráfico, la tendencia es claramente ascendente.', 'As can be seen in the chart, the trend is clearly upward. // Wie im Diagramm zu sehen ist, ist der Trend deutlich steigend. // Grafikte görüldüğü gibi eğilim açıkça yükseliyor. // Kao što se vidi na grafikonu, trend je jasno uzlazan.', 'Como se aprecia'),
      s('Llama la atención que el grupo más joven sea el que menos lee.', 'It is striking that the youngest group reads the least. // Auffällig ist, dass die jüngste Gruppe am wenigsten liest. // En genç grubun en az okuyan grup olması dikkat çekici. // Upada u oči da najmlađa grupa najmanje čita.', 'Llama la atención que'),
      s('En términos absolutos hay más usuarios, pero en términos relativos el porcentaje ha bajado.', 'In absolute terms there are more users, but in relative terms the percentage has fallen. // Absolut gibt es mehr Nutzer, relativ ist der Anteil aber gesunken. // Mutlak olarak daha fazla kullanıcı var ama göreli olarak yüzde düştü. // U apsolutnim brojkama ima više korisnika, ali relativno je procenat pao.', 'En términos absolutos'),
    ],
    g: gn('es-g-markers-academic', 'Chart language: introduce (El gráfico muestra / recoge la evolución de…), point to the main trend (Como se observa, … ha aumentado de forma sostenida), highlight (Cabe destacar / Conviene subrayar que…; Llama la atención que + subjunctive), compare (En cuanto a…, Por lo que respecta a…, En contraste con…, mientras que…), rank (Encabeza la lista…, Le sigue…, En último lugar figura…), conclude (En definitiva, los datos reflejan…). Use the present tense to describe what the chart shows. // Diagrammsprache. // Grafik dili. // Jezik grafikona.',
      [['Encabeza la lista el transporte, le sigue la vivienda y en último lugar figura el ocio.', 'Transport tops the list, followed by housing, and leisure comes last. // An der Spitze steht der Verkehr, gefolgt vom Wohnen; an letzter Stelle die Freizeit. // Listenin başında ulaşım var, ardından konut geliyor, en sonda eğlence. // Na vrhu liste je prevoz, slijedi stanovanje, a na posljednjem mjestu je slobodno vrijeme.']]),
    x: [
      C('tense_selection', 'Llama la atención que los datos ___ (ser) tan parecidos.', ['sean', 'son', 'serán'], 0),
      O('sentence_ordering', 'Order a short chart description. // Ordne die Beschreibung. // Betimlemeyi sıralayın. // Poredajte opis.', 'El gráfico recoge el gasto medio de los hogares (datos ficticios). || Encabeza la lista la vivienda. || Le siguen la alimentación y el transporte. || En último lugar figura la cultura. || En definitiva, los gastos básicos concentran la mayor parte del presupuesto.'),
      C('correct_sentence_selection', 'Which sentence is the most academic? // Welcher Satz ist am akademischsten? // Hangi cümle en akademik? // Koja rečenica je najakademskija?', ['Como se observa en el gráfico, el consumo ha aumentado de forma sostenida.', 'Mira, el consumo ha subido un montón.', 'El gráfico dice que la gente compra más y ya.'], 0),
    ],
    xa: 'o0 t2',
  },
  3: {
    i: 'Read an article on why correlation does not imply causation, with the classic ice cream and drowning example. Words: la variable de confusión (confounding variable), la causa común, el ahogamiento, la coincidencia, la causalidad inversa. // Korrelation ist nicht Kausalität. // Korelasyon nedensellik değildir. // Korelacija nije uzročnost.',
    r: 'correlacion causalidad variable helado dato',
    v: [
      v('variable de confusión', 'noun', 'confounding variable // die Störvariable // karıştırıcı değişken // zbunjujuća varijabla', { id: 'variable-de-confusion', g: 'f', pl: 'variables de confusión' }),
      v('causa común', 'noun', 'common cause // die gemeinsame Ursache // ortak neden // zajednički uzrok', { id: 'causa-comun', g: 'f', pl: 'causas comunes' }),
      n('ahogamiento', 'm', 'ahogamientos', 'drowning // das Ertrinken // boğulma // utapanje'),
      n('coincidencia', 'f', 'coincidencias', 'coincidence // der Zufall|das Zusammentreffen // tesadüf // slučajnost'),
      v('causalidad inversa', 'noun', 'reverse causation // die umgekehrte Kausalität // ters nedensellik // obrnuta uzročnost', { id: 'causalidad-inversa', g: 'f', pl: '-' }),
    ],
    s: [
      s('La edad puede ser una variable de confusión en este estudio.', 'Age may be a confounding variable in this study. // Das Alter könnte in dieser Studie eine Störvariable sein. // Yaş bu çalışmada karıştırıcı bir değişken olabilir. // Starost može biti zbunjujuća varijabla u ovoj studiji.', 'variable de confusión'),
      s('Ambos fenómenos podrían tener una causa común.', 'Both phenomena could have a common cause. // Beide Phänomene könnten eine gemeinsame Ursache haben. // Her iki olgunun ortak bir nedeni olabilir. // Obje pojave mogle bi imati zajednički uzrok.', 'causa común'),
      s('En verano aumentan los ahogamientos en playas y ríos.', 'In summer, drownings increase on beaches and in rivers. // Im Sommer nehmen Ertrinkungsunfälle an Stränden und Flüssen zu. // Yazın plaj ve nehirlerde boğulmalar artar. // Ljeti se povećava broj utapanja na plažama i rijekama.', 'ahogamientos'),
      s('Puede que sea una simple coincidencia.', 'It may be a mere coincidence. // Es könnte bloßer Zufall sein. // Basit bir tesadüf olabilir. // Možda je to obična slučajnost.', 'coincidencia'),
      s('A veces hay causalidad inversa: el efecto es en realidad la causa.', 'Sometimes there is reverse causation: the effect is actually the cause. // Manchmal gibt es umgekehrte Kausalität: Die Wirkung ist eigentlich die Ursache. // Bazen ters nedensellik vardır: sonuç aslında nedendir. // Ponekad postoji obrnuta uzročnost: posljedica je zapravo uzrok.', 'causalidad inversa'),
    ],
    rd: rd('Ice creams and drownings // Eis und Ertrinken // Dondurma ve boğulmalar // Sladoledi i utapanja', 'academic',
      'HELADOS Y AHOGAMIENTOS: POR QUÉ CORRELACIÓN NO IMPLICA CAUSALIDAD\nTexto divulgativo escrito para este curso.\n\nEn las clases de estadística se repite un ejemplo clásico: si comparamos, mes a mes, las ventas de helados y el número de ahogamientos, es probable que ambas cifras suban y bajen a la vez. ¿Significa esto que comer helado provoca ahogamientos? Evidentemente, no. Lo que ocurre es que las dos variables dependen de una causa común: el calor. Cuando hace más calor, se venden más helados y más gente se baña, y cuanta más gente se baña, más accidentes se producen.\n\nEl ejemplo es tan absurdo que nadie se deja engañar. El problema es que, en la vida real, las correlaciones engañosas rara vez son tan evidentes. Supongamos que un estudio encuentra que las personas que desayunan a diario tienen mejor salud. Sería tentador concluir que desayunar mejora la salud. Sin embargo, cabe la posibilidad de que quienes desayunan tengan también horarios más regulares, duerman más o tengan más tiempo por las mañanas, y que sean esos factores —las llamadas variables de confusión— los que expliquen la diferencia.\n\nA ello se suman otros dos riesgos. El primero es la causalidad inversa: puede que no sea A lo que causa B, sino B lo que causa A. Si observamos que las personas que hacen deporte están más contentas, ¿es el deporte lo que las hace felices o es que quienes ya están bien tienen más ánimo para hacer deporte? El segundo es la pura coincidencia: si comparamos suficientes series de datos, algunas coincidirán por azar, sin ninguna relación real entre ellas.\n\n¿Cómo se puede, entonces, demostrar una relación causal? La herramienta más sólida es el experimento controlado, en el que se asigna al azar a los participantes a un grupo que recibe un tratamiento y a otro que no. Al repartirlos al azar, las variables de confusión tienden a distribuirse por igual en ambos grupos. Cuando no es posible hacer un experimento, los investigadores recurren a otros métodos, pero sus conclusiones suelen formularse con más cautela.\n\nPara el lector no especialista, la lección es sencilla: ante un titular que afirma que algo «causa» otra cosa, conviene preguntarse si se trata de un experimento o de una simple asociación, y si hay alguna causa común que pueda explicar ambas.',
      null,
      [
        q('main_idea', '¿Cuál es el mensaje principal?', ['Que una correlación entre dos variables no demuestra que una cause la otra.', 'Que comer helado es peligroso.', 'Que la estadística no sirve para nada.'], 0),
        q('specific_information', '¿Cuál es la causa común en el ejemplo de los helados?', ['El calor.', 'El azúcar.', 'Las vacaciones escolares.'], 0),
        q('mc_comprehension', '¿Qué es la causalidad inversa, según el texto?', ['Que B cause A en lugar de que A cause B.', 'Que no haya causa.', 'Que dos causas se sumen.'], 0),
        q('specific_information', '¿Cuál es, según el texto, la herramienta más sólida para demostrar causalidad?', ['El experimento controlado con asignación al azar.', 'La encuesta en línea.', 'La opinión de expertos.'], 0),
        q('true_false', 'El texto afirma que desayunar a diario mejora la salud.', TF, 1),
      ], [['dejarse engañar', 'to be fooled // sich täuschen lassen // kanmak // dati se prevariti'], ['asignar al azar', 'to assign at random // zufällig zuteilen // rastgele atamak // nasumično rasporediti'], ['recurrir a', 'to resort to // zurückgreifen auf // başvurmak // pribjeći']]),
    x: [
      C('scenario_decision', 'Un titular dice: «Los niños que tienen más libros en casa sacan mejores notas». ¿Qué pregunta crítica es más pertinente?', ['¿Hay una causa común, como el nivel educativo de la familia?', '¿De qué color son los libros?', '¿Cuántas páginas tienen?'], 0),
      W('open_question', 'Invent a misleading correlation (clearly fictional) and explain in 60–80 words why it does not prove causation. // Erfinde eine irreführende Korrelation. // Yanıltıcı bir korelasyon uydurun. // Izmislite obmanjujuću korelaciju.', 60, 80, 'En un pueblo ficticio, los años en que se venden más paraguas también hay más resfriados. Alguien podría pensar que los paraguas provocan resfriados, pero sería absurdo. Lo más probable es que ambas cosas dependan de una causa común: el tiempo lluvioso y frío. Cuando llueve, la gente compra paraguas y, al mismo tiempo, pasa más tiempo en interiores, donde los virus se transmiten con más facilidad.', ['fictional example // fiktives Beispiel // kurgusal örnek // izmišljen primjer', 'common cause or other explanation // gemeinsame Ursache // ortak neden // zajednički uzrok'], { rubric: ['coherence', 'clarity', 'task'] }),
    ],
    xa: 'o0 t3',
  },
  4: {
    i: 'Listen to a (fictional) data journalist explaining how charts can mislead: truncated axes, cherry-picked periods, absolute vs. relative figures, missing sources. Words: truncado, el punto de partida, sin querer. // Wie Diagramme täuschen. // Grafikler nasıl yanıltır. // Kako grafikoni obmanjuju.',
    r: 'grafico-de-barras eje escala-grafico tasa fuente',
    v: [
      aj('truncado', 'truncada', 'truncated // abgeschnitten // kesik|kırpılmış // skraćen|odsječen'),
      v('punto de partida', 'noun', 'starting point // der Ausgangspunkt // başlangıç noktası // polazna tačka', { id: 'punto-de-partida', g: 'm', pl: 'puntos de partida' }),
    ],
    s: [
      s('Un eje truncado exagera las diferencias.', 'A truncated axis exaggerates differences. // Eine abgeschnittene Achse übertreibt Unterschiede. // Kesik bir eksen farkları abartır. // Skraćena osa preuveličava razlike.', 'truncado'),
      s('El punto de partida cambia toda la historia.', 'The starting point changes the whole story. // Der Ausgangspunkt verändert die ganze Geschichte. // Başlangıç noktası tüm hikâyeyi değiştirir. // Polazna tačka mijenja cijelu priču.', 'punto de partida'),
    ],
    x: [
      C('extended_listening', '¿Qué es lo primero que mira la periodista en un gráfico?', ['Dónde empieza el eje vertical.', 'Los colores.', 'El título.'], 0, { a: A4 }),
      C('extended_listening', '¿Por qué es importante el periodo elegido?', ['Porque los mismos datos cuentan historias opuestas según dónde se empiece.', 'Porque los datos antiguos no sirven.', 'Porque los gráficos solo muestran un año.'], 0, { a: A4 }),
      C('extended_listening', '¿Qué ejemplo da sobre cifras absolutas y relativas?', ['Que una ciudad grande tenga más robos que un pueblo no significa que sea más peligrosa.', 'Que los pueblos son más seguros.', 'Que hay que contar los robos uno a uno.'], 0, { a: A4 }),
      O('sentence_ordering', 'Order the four questions as the speaker lists them. // Ordne die vier Fragen. // Dört soruyu sıralayın. // Poredajte četiri pitanja.', '¿Dónde empieza el eje? || ¿Qué periodo se muestra? || ¿Son cifras absolutas o relativas? || ¿Cuál es la fuente?'),
      I('dictation', 'Write what you hear: “Los gráficos no mienten, pero se puede mentir con ellos.” // Schreibe. // Yazın. // Napišite.', 'Los gráficos no mienten, pero se puede mentir con ellos.', { a: 'Los gráficos no mienten, pero se puede mentir con ellos.' }),
    ],
    xa: 'l0 d1',
  },
  5: {
    i: 'Interpreting data cautiously: Los datos apuntan a que… (indicative), No está claro que… / No puede afirmarse que… (subjunctive), Todo indica que…, Habría que contrastarlo con…, A falta de datos más recientes…, con la debida cautela, en principio. Scale claims to evidence: a single survey ≠ a law. // Daten vorsichtig deuten. // Verileri temkinle yorumlamak. // Oprezno tumačiti podatke.',
    r: 'apuntar-a no-se-puede-descartar margen-de-error representativo extrapolar',
    v: [
      v('a falta de', 'expression', 'in the absence of // mangels // … olmadığından // u nedostatku', { id: 'a-falta-de' }),
      v('con la debida cautela', 'expression', 'with due caution // mit der gebotenen Vorsicht // gereken dikkatle // s dužnim oprezom', { id: 'con-la-debida-cautela' }),
    ],
    s: [
      s('A falta de datos más recientes, usamos los del último informe.', 'In the absence of more recent data, we use those from the last report. // Mangels neuerer Daten verwenden wir die des letzten Berichts. // Daha güncel veri olmadığından son raporunkileri kullanıyoruz. // U nedostatku novijih podataka, koristimo one iz posljednjeg izvještaja.', 'A falta de'),
      s('Estos resultados deben interpretarse con la debida cautela.', 'These results must be interpreted with due caution. // Diese Ergebnisse sind mit der gebotenen Vorsicht zu deuten. // Bu sonuçlar gereken dikkatle yorumlanmalı. // Ove rezultate treba tumačiti s dužnim oprezom.', 'con la debida cautela'),
      s('No puede afirmarse que la medida haya funcionado.', 'It cannot be claimed that the measure has worked. // Man kann nicht behaupten, dass die Maßnahme gewirkt hat. // Önlemin işe yaradığı söylenemez. // Ne može se tvrditi da je mjera uspjela.', 'No puede afirmarse que'),
    ],
    g: gn('es-g-hedging', 'Cautious interpretation: positive evidence verbs take the indicative (Los datos apuntan a que / indican que / Todo indica que la tendencia continúa), but negated or doubtful framing takes the subjunctive (No está claro / No puede afirmarse / Es prematuro afirmar que la tendencia continúe). Limit the scope: con los datos disponibles, en la muestra analizada, al menos en este periodo. Signal the margin of error and representativeness: Con un margen de error de…, la muestra no es representativa de… // Vorsichtig interpretieren. // Temkinli yorum. // Oprezno tumačenje.',
      [['Es prematuro afirmar que la caída se deba a la nueva ley.', 'It is premature to claim that the fall is due to the new law. // Es ist verfrüht zu behaupten, der Rückgang sei auf das neue Gesetz zurückzuführen. // Düşüşün yeni yasadan kaynaklandığını söylemek için erken. // Prerano je tvrditi da je pad posljedica novog zakona.']]),
    x: [
      C('tense_selection', 'No está claro que la campaña ___ (tener) efecto.', ['haya tenido', 'ha tenido', 'tuvo'], 0),
      C('tense_selection', 'Todo indica que la tendencia ___ (continuar).', ['continuará', 'continúe', 'continuara'], 0),
      W('text_correction', 'Rewrite with due caution (one or two sentences): “La encuesta a 50 vecinos demuestra que toda la ciudad quiere el tranvía.” // Vorsichtiger. // Daha temkinli. // Opreznije.', 10, 50, 'La encuesta, realizada a cincuenta vecinos, apunta a que existe interés por el tranvía, aunque la muestra es pequeña y no puede extrapolarse a toda la ciudad.', ['cautious verb // vorsichtiges Verb // temkinli fiil // oprezan glagol', 'sample limitation // Grenze der Stichprobe // örneklem sınırı // ograničenje uzorka'], { rubric: ['clarity', 'task'] }),
    ],
    xa: 'o0 t2',
  },
  6: {
    i: 'Statistics words: la moda (mode), la desviación típica (standard deviation), el valor atípico (outlier), el desglose / desglosar (breakdown), la serie temporal, interanual (year-on-year), redondear, la franja de edad, el sesgo de selección. Revise: la media, la mediana, la muestra, el margen de error. // Statistikwortschatz. // İstatistik sözcükleri. // Statistički rječnik.',
    r: 'media-aritmetica mediana muestra margen-de-error representativo encuestado desglose desglosar',
    v: [
      n('moda', 'f', '-', 'mode (statistics) // der Modus (Statistik) // tepe değer|mod // mod (statistika)', { id: 'moda-estadistica' }),
      v('desviación típica', 'noun', 'standard deviation // die Standardabweichung // standart sapma // standardna devijacija', { id: 'desviacion-tipica', g: 'f', pl: 'desviaciones típicas' }),
      v('valor atípico', 'noun', 'outlier // der Ausreißer // aykırı değer // ekstremna vrijednost', { id: 'valor-atipico', g: 'm', pl: 'valores atípicos' }),
      v('serie temporal', 'noun', 'time series // die Zeitreihe // zaman serisi // vremenska serija', { id: 'serie-temporal', g: 'f', pl: 'series temporales' }),
      aj('interanual', 'interanual', 'year-on-year // im Jahresvergleich // yıllık bazda // međugodišnji'),
      vb('redondear', 'redondeo,redondea', 'to round (a number) // runden // yuvarlamak // zaokružiti'),
      v('franja de edad', 'noun', 'age group|age bracket // die Altersgruppe // yaş grubu // starosna grupa', { id: 'franja-de-edad', g: 'f', pl: 'franjas de edad' }),
      v('sesgo de selección', 'noun', 'selection bias // die Selektionsverzerrung // seçim yanlılığı // pristrasnost uzorkovanja', { id: 'sesgo-de-seleccion', g: 'm', pl: '-' }),
    ],
    s: [
      s('La moda es el valor que más se repite.', 'The mode is the value that occurs most often. // Der Modus ist der am häufigsten vorkommende Wert. // Mod en sık tekrarlanan değerdir. // Mod je vrijednost koja se najčešće ponavlja.', 'moda'),
      s('Una desviación típica alta indica mucha dispersión.', 'A high standard deviation indicates a lot of dispersion. // Eine hohe Standardabweichung deutet auf große Streuung hin. // Yüksek standart sapma büyük dağılım gösterir. // Visoka standardna devijacija ukazuje na veliku raspršenost.', 'desviación típica'),
      s('Un solo valor atípico puede alterar mucho la media.', 'A single outlier can change the mean a lot. // Ein einziger Ausreißer kann den Mittelwert stark verändern. // Tek bir aykırı değer ortalamayı çok değiştirebilir. // Jedna ekstremna vrijednost može mnogo promijeniti prosjek.', 'valor atípico'),
      s('Necesitamos el desglose por regiones.', 'We need the breakdown by region. // Wir brauchen die Aufschlüsselung nach Regionen. // Bölgelere göre dökümü lazım. // Treba nam raščlamba po regijama.', 'desglose'),
      s('¿Podrías desglosar los gastos por meses?', 'Could you break down the expenses by month? // Könntest du die Ausgaben nach Monaten aufschlüsseln? // Harcamaları aylara göre ayırabilir misin? // Možeš li raščlaniti troškove po mjesecima?', 'desglosar'),
      s('Para ver la tendencia, hay que analizar una serie temporal larga.', 'To see the trend, you need to analyse a long time series. // Um den Trend zu sehen, muss man eine lange Zeitreihe analysieren. // Eğilimi görmek için uzun bir zaman serisi incelenmeli. // Da bi se vidio trend, treba analizirati dugu vremensku seriju.', 'serie temporal'),
      s('La variación interanual compara un mes con el mismo mes del año anterior.', 'Year-on-year change compares a month with the same month of the previous year. // Die Veränderung zum Vorjahr vergleicht einen Monat mit demselben Monat des Vorjahres. // Yıllık değişim bir ayı önceki yılın aynı ayıyla karşılaştırır. // Međugodišnja promjena poredi mjesec s istim mjesecom prethodne godine.', 'interanual'),
      s('He redondeado las cifras para que se lean mejor.', 'I have rounded the figures so they are easier to read. // Ich habe die Zahlen gerundet, damit sie besser lesbar sind. // Rakamları daha kolay okunsun diye yuvarladım. // Zaokružio sam brojke da se lakše čitaju.', 'redondeado'),
      s('La franja de edad entre 18 y 24 años es la que más usa el móvil.', 'The 18–24 age group uses mobile phones the most. // Die Altersgruppe zwischen 18 und 24 nutzt das Handy am meisten. // 18-24 yaş grubu cep telefonunu en çok kullanan gruptur. // Starosna grupa od 18 do 24 godine najviše koristi mobitel.', 'franja de edad'),
      s('Una encuesta solo en línea puede tener sesgo de selección.', 'An online-only survey may suffer from selection bias. // Eine reine Online-Umfrage kann eine Selektionsverzerrung haben. // Yalnızca çevrimiçi bir ankette seçim yanlılığı olabilir. // Anketa samo putem interneta može imati pristrasnost uzorkovanja.', 'sesgo de selección'),
    ],
    x: [
      M('definition_matching', [['media', 'suma de valores dividida por su número'], ['mediana', 'valor central de una serie ordenada'], ['moda', 'valor más frecuente'], ['valor atípico', 'dato muy alejado del resto']], { i: MT }),
      C('scenario_decision', 'Unos ingresos de un barrio incluyen a un millonario. ¿Qué medida representa mejor al vecino típico?', ['La mediana.', 'La media.', 'El máximo.'], 0),
      C('vocabulary_in_context', 'Los precios subieron un 3 % en tasa ___, es decir, respecto al mismo mes del año pasado (dato ficticio).', ['interanual', 'atípica', 'redondeada'], 0),
    ],
    xa: 'o0 t2 d6 a9',
  },
  7: {
    i: 'Dialogue: two colleagues prepare a presentation with (fictional) survey data. One of them spots a misleading axis. // Eine Präsentation mit Daten vorbereiten. // Verilerle sunum hazırlamak. // Priprema prezentacije s podacima.',
    r: 'eje truncado grafico-de-barras escala-grafico muestra margen-de-error en-terminos-relativos',
    v: [
      v('inducir a error', 'expression', 'to mislead // irreführen // yanıltmak // dovesti u zabludu', { id: 'inducir-a-error' }),
    ],
    s: [
      s('Este gráfico puede inducir a error.', 'This chart can be misleading. // Dieses Diagramm kann irreführen. // Bu grafik yanıltıcı olabilir. // Ovaj grafikon može dovesti u zabludu.', 'inducir a error'),
    ],
    d: dl('This axis is misleading // Diese Achse täuscht // Bu eksen yanıltıyor // Ova osa obmanjuje', 'Claudia and Javier prepare a presentation for the board of Ecomar (fictional company), using fictional survey data. (Fictional characters.) // Claudia und Javier bereiten eine Präsentation vor (Ecomar, fiktiv). // Claudia ve Javier bir sunum hazırlıyor (Ecomar, kurgusal). // Claudia i Javier pripremaju prezentaciju (Ecomar, izmišljeno).', [
      ['Javier', 'Mira qué bien queda este gráfico: la satisfacción de los clientes se ha disparado.', 'Look how good this chart looks: customer satisfaction has shot up. // Schau, wie gut das Diagramm aussieht: Die Kundenzufriedenheit ist in die Höhe geschossen. // Bak bu grafik ne güzel görünüyor: müşteri memnuniyeti fırlamış. // Vidi kako dobro izgleda ovaj grafikon: zadovoljstvo klijenata je skočilo.'],
      ['Claudia', 'A ver… Espera, el eje empieza en setenta. Si lo pones desde cero, la diferencia es de dos puntos. Así induce a error.', 'Let’s see… Wait, the axis starts at seventy. If you start it at zero, the difference is two points. Like this it’s misleading. // Mal sehen… Moment, die Achse beginnt bei siebzig. Ab null ist der Unterschied zwei Punkte. So ist es irreführend. // Bakalım… Dur, eksen yetmişten başlıyor. Sıfırdan başlatırsan fark iki puan. Bu haliyle yanıltıcı. // Da vidim… Čekaj, osa počinje od sedamdeset. Ako je staviš od nule, razlika je dva poena. Ovako dovodi u zabludu.'],
      ['Javier', 'Ya, pero si lo pongo desde cero no se ve nada.', 'Yes, but if I start at zero you can’t see anything. // Ja, aber ab null sieht man nichts. // Evet ama sıfırdan başlatırsam hiçbir şey görünmüyor. // Da, ali ako krenem od nule ništa se ne vidi.'],
      ['Claudia', 'Es que a lo mejor no hay mucho que ver. Además, la encuesta tiene un margen de error de tres puntos: la subida podría no ser real.', 'Maybe there isn’t much to see. Besides, the survey has a margin of error of three points: the rise might not be real. // Vielleicht gibt es nicht viel zu sehen. Außerdem hat die Umfrage eine Fehlermarge von drei Punkten: Der Anstieg könnte gar nicht real sein. // Belki de görülecek pek bir şey yok. Üstelik anketin üç puanlık hata payı var: artış gerçek olmayabilir. // Možda i nema mnogo toga da se vidi. Osim toga, anketa ima marginu greške od tri poena: rast možda nije stvaran.'],
      ['Javier', 'Entonces, ¿qué digo? ¿Que no ha cambiado nada?', 'So what do I say? That nothing has changed? // Was sage ich dann? Dass sich nichts geändert hat? // O zaman ne diyeyim? Hiçbir şey değişmedi mi? // Pa šta da kažem? Da se ništa nije promijenilo?'],
      ['Claudia', 'Que la satisfacción se mantiene estable en un nivel alto, lo cual también es una buena noticia. Y si quieres mostrar algo que sí ha cambiado, enseña el desglose por franjas de edad: entre los jóvenes ha subido bastante más.', 'That satisfaction remains stable at a high level, which is also good news. And if you want to show something that has changed, show the breakdown by age group: among young people it has risen quite a lot more. // Dass die Zufriedenheit auf hohem Niveau stabil bleibt, was auch eine gute Nachricht ist. Und wenn du etwas zeigen willst, das sich geändert hat, zeig die Aufschlüsselung nach Altersgruppen: Bei den Jungen ist sie deutlich gestiegen. // Memnuniyetin yüksek bir seviyede istikrarlı kaldığını; bu da iyi bir haber. Değişen bir şey göstermek istersen yaş gruplarına göre dökümü göster: gençlerde çok daha fazla arttı. // Da je zadovoljstvo stabilno na visokom nivou, što je također dobra vijest. A ako želiš pokazati nešto što se promijenilo, pokaži raščlambu po starosnim grupama: kod mladih je znatno više porastao.'],
      ['Javier', 'Tienes razón. Mejor un mensaje honesto que un gráfico espectacular que alguien desmonte en dos minutos.', 'You’re right. Better an honest message than a spectacular chart that someone takes apart in two minutes. // Du hast recht. Besser eine ehrliche Botschaft als ein spektakuläres Diagramm, das jemand in zwei Minuten zerlegt. // Haklısın. İki dakikada biri tarafından çürütülecek gösterişli bir grafikten dürüst bir mesaj daha iyi. // U pravu si. Bolje iskrena poruka nego spektakularan grafikon koji neko obori za dvije minute.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué problema detecta Claudia en el gráfico?', ['El eje no empieza en cero y exagera la diferencia.', 'Faltan colores.', 'Los datos son de otra empresa.'], 0),
      C('dialogue_comprehension', '¿Por qué la subida podría no ser real?', ['Porque es menor que el margen de error de la encuesta.', 'Porque la encuesta es falsa.', 'Porque los clientes mintieron.'], 0),
      C('dialogue_comprehension', '¿Qué propone Claudia para mostrar un cambio real?', ['El desglose por franjas de edad.', 'Cambiar el título.', 'Eliminar la encuesta.'], 0),
    ],
    xa: 'd0 r0',
  },
  8: {
    i: 'Speaking: present a chart. Introduce it (En este gráfico vemos…), describe the main trend, highlight one or two details, interpret cautiously and conclude. Use fictional data only. // Ein Diagramm präsentieren. // Bir grafik sunmak. // Predstaviti grafikon.',
    r: 'grafico-de-lineas alcanzar-un-maximo estabilizarse fluctuar',
    s: [
      s('En este gráfico vemos la evolución de los usuarios de la biblioteca a lo largo de diez años.', 'In this chart we see how library users have evolved over ten years. // In diesem Diagramm sehen wir die Entwicklung der Bibliotheksnutzer über zehn Jahre. // Bu grafikte kütüphane kullanıcılarının on yıl içindeki değişimini görüyoruz. // Na ovom grafikonu vidimo kretanje korisnika biblioteke tokom deset godina.', 'En este gráfico vemos'),
    ],
    x: [
      P('describe_image', { q: 'Present a (fictional) line chart: “Usuarios de la biblioteca municipal de Sotoalto (ficticia), 2015–2024: subida constante hasta 2019, fuerte caída en 2020, recuperación gradual desde 2021, sin llegar al nivel de 2019.” Speak for 1–2 minutes using chart language and cautious interpretation. // Präsentiere das Diagramm. // Grafiği sunun. // Predstavite grafikon.', m: 'En este gráfico vemos la evolución de los usuarios de la biblioteca municipal de Sotoalto, una biblioteca ficticia, entre 2015 y 2024. Como se aprecia, el número de usuarios aumentó de forma constante hasta alcanzar un máximo en 2019. En 2020 se produjo una fuerte caída, que probablemente se explica por el cierre temporal durante la pandemia. A partir de 2021 se observa una recuperación gradual, aunque sin llegar todavía al nivel anterior. Cabe destacar que la recuperación parece haberse estabilizado en los dos últimos años. En definitiva, los datos apuntan a que la biblioteca ha recuperado buena parte de su público, pero habría que analizar si han cambiado los hábitos de lectura.' }),
      P('answer_spoken_question', { q: 'Answer orally: “¿Qué gráfico usarías para mostrar cómo se reparte el tiempo libre de los jóvenes? ¿Por qué?” // Antworte mündlich. // Sözlü cevap verin. // Odgovorite usmeno.', m: 'Usaría un gráfico circular, porque se trata de mostrar cómo se reparte un total, en este caso el tiempo libre, entre distintas actividades. Si quisiera comparar varios grupos de edad, en cambio, elegiría un gráfico de barras.' }),
    ],
    xa: 'r0',
  },
  9: {
    i: 'Writing: a short report describing and interpreting (fictional) data. Present the data, describe the main trends with academic markers, interpret with hedging, mention limitations and use nominal style where appropriate. // Einen Datenbericht schreiben. // Veri raporu yazmak. // Napisati izvještaj s podacima.',
    r: 'desglose interanual franja-de-edad muestra margen-de-error a-falta-de con-la-debida-cautela',
    s: [
      s('Los datos, aunque limitados, permiten extraer algunas conclusiones provisionales.', 'The data, although limited, allow some provisional conclusions to be drawn. // Die Daten erlauben, wenn auch begrenzt, einige vorläufige Schlüsse. // Veriler sınırlı olsa da bazı geçici sonuçlar çıkarmaya izin veriyor. // Podaci, iako ograničeni, omogućavaju neke privremene zaključke.', 'conclusiones provisionales'),
    ],
    x: [
      W('description', 'Write a report (180–230 words) on these FICTIONAL survey data about how students at the (fictional) Universidad de Montealto get to campus — Año 1: coche 45 %, autobús 30 %, bici 10 %, a pie 15 %. Año 3: coche 35 %, autobús 32 %, bici 18 %, a pie 15 %. Muestra: 400 estudiantes, margen de error ±5 puntos. Describe, compare, interpret cautiously and mention limitations. // Schreibe einen Bericht. // Bir rapor yazın. // Napišite izvještaj.', 180, 230, 'INFORME: MEDIOS DE TRANSPORTE DE LOS ESTUDIANTES (DATOS FICTICIOS)\n\nEl presente informe analiza los resultados de dos encuestas realizadas a estudiantes de la Universidad de Montealto (ficticia) sobre el medio de transporte que utilizan para llegar al campus.\n\nComo se observa en los datos, el coche sigue siendo el medio más utilizado, aunque su peso ha descendido diez puntos porcentuales, del 45 % al 35 %. En contraste, el uso de la bicicleta ha pasado del 10 % al 18 %, lo que supone el mayor aumento. El autobús se mantiene prácticamente estable (del 30 % al 32 %), una variación que se sitúa dentro del margen de error, al igual que los desplazamientos a pie, que no varían.\n\nLos datos apuntan, por tanto, a un cierto trasvase del coche a la bicicleta. No obstante, conviene interpretar este resultado con la debida cautela. En primer lugar, el margen de error de la encuesta es de cinco puntos, de modo que solo los cambios del coche y de la bicicleta parecen claramente significativos. En segundo lugar, la encuesta no permite saber qué ha motivado el cambio: podría deberse a la construcción de carriles bici, al precio del combustible o a otros factores.\n\nEn definitiva, se recomienda repetir la encuesta con un desglose por franjas de edad y distancia al campus para confirmar la tendencia.', ['describes data // beschreibt Daten // verileri betimler // opisuje podatke', 'percentage points // Prozentpunkte // yüzde puan // procentni poeni', 'cautious interpretation + limitations // vorsichtige Deutung + Grenzen // temkinli yorum + sınırlar // oprezno tumačenje + ograničenja', 'fictional labels // fiktiv markiert // kurgu belirtilmiş // označeno kao izmišljeno'], { rubric: ['formality', 'structure', 'clarity', 'task'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: chart and statistics vocabulary, describing charts, correlation vs. causation, cautious interpretation, misleading graphs. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Una correlación, por fuerte que sea, no demuestra una causa.', 'A correlation, however strong, does not prove a cause. // Eine Korrelation, so stark sie auch sei, beweist keine Ursache. // Bir korelasyon ne kadar güçlü olursa olsun bir nedeni kanıtlamaz. // Korelacija, koliko god bila jaka, ne dokazuje uzrok.', 'por fuerte que sea'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('mc_comprehension', 'La tasa de paro pasa del 12 % al 9 % (dato ficticio). ¿Qué es correcto?', ['Baja tres puntos porcentuales.', 'Baja un tres por ciento.', 'Baja un nueve por ciento.'], 0),
      M('definition_matching', [['variable de confusión', 'factor que influye en las dos variables estudiadas'], ['causalidad inversa', 'el supuesto efecto es la causa'], ['sesgo de selección', 'la muestra no representa a la población'], ['eje truncado', 'eje que no empieza en cero']], { i: MT }),
      C('tense_selection', 'No puede afirmarse que la subida ___ (deberse) a la campaña.', ['se deba', 'se debe', 'se deberá'], 0),
    ],
    xa: 'd0 o0 l0',
  },
};
