const { v, n, vb, aj, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF } = require('../h');

const MT = 'Match. // Ordne zu. // Eşleştirin. // Povežite.';
const A4 = 'Programa de radio ficticio «Salud en la onda», de la emisora ficticia Radio Valle. Habla el médico de familia Andrés Pozo (personaje ficticio). — Hoy quería hablarles del efecto placebo, que es uno de los fenómenos más curiosos de la medicina. Se llama placebo a una sustancia o a un procedimiento sin efecto farmacológico, por ejemplo una pastilla de azúcar. Pues bien, se ha observado que algunas personas que reciben un placebo, creyendo que es un medicamento, notan una mejoría. Esto se ve sobre todo en síntomas subjetivos, como el dolor, las náuseas o el cansancio. ¿Significa eso que el placebo cura? No exactamente. El placebo no hace desaparecer un tumor ni baja una infección, pero puede influir en cómo percibimos los síntomas. Intervienen las expectativas, la confianza en el profesional, el propio ritual de tomar algo. Existe también lo contrario, el efecto nocebo: si alguien espera que un medicamento le siente mal, es más probable que note efectos secundarios, aunque no estén causados por el fármaco. ¿Por qué es importante todo esto? Porque explica por qué los ensayos clínicos comparan siempre el tratamiento con un placebo y, a ser posible, a doble ciego: ni el paciente ni el médico saben quién recibe qué. Si no se hiciera así, no podríamos distinguir el efecto real del medicamento del efecto de las expectativas. Y un último consejo: cuando alguien les diga que un remedio «a mí me funcionó», piensen que quizá sea verdad que se sintió mejor, pero eso no demuestra que fuera por el remedio.';

module.exports = {
  1: {
    i: 'Clinical research: el doble ciego, aleatorizado, el estudio observacional, la cohorte, el metaanálisis, la revisión sistemática, el comité ético, la mortalidad, la prevalencia, el diagnóstico, el cribado (screening), la contraindicación. Revise: el ensayo clínico, el placebo, el grupo de control, la eficacia, el efecto secundario, el consentimiento informado. // Klinische Forschung. // Klinik araştırma. // Kliničko istraživanje.',
    r: 'ensayo-clinico placebo grupo-de-control eficacia efecto-secundario consentimiento-informado farmaco dosis incidencia',
    v: [
      v('doble ciego', 'noun', 'double-blind // die Doppelblindstudie // çift kör // dvostruko slijepo', { id: 'doble-ciego', g: 'm', pl: '-' }),
      aj('aleatorizado', 'aleatorizada', 'randomised // randomisiert // rastgele seçilmiş // randomizovan'),
      v('estudio observacional', 'noun', 'observational study // die Beobachtungsstudie // gözlemsel çalışma // opservaciona studija', { id: 'estudio-observacional', g: 'm', pl: 'estudios observacionales' }),
      n('cohorte', 'f', 'cohortes', 'cohort // die Kohorte // kohort // kohorta'),
      n('metaanálisis', 'm', 'metaanálisis', 'meta-analysis // die Metaanalyse // meta-analiz // metaanaliza', { id: 'metaanalisis' }),
      v('revisión sistemática', 'noun', 'systematic review // die systematische Übersichtsarbeit // sistematik derleme // sistematski pregled', { id: 'revision-sistematica', g: 'f', pl: 'revisiones sistemáticas' }),
      v('comité ético', 'noun', 'ethics committee // die Ethikkommission // etik kurul // etički odbor', { id: 'comite-etico', g: 'm', pl: 'comités éticos' }),
      n('mortalidad', 'f', '-', 'mortality // die Sterblichkeit // ölüm oranı // smrtnost'),
      n('prevalencia', 'f', '-', 'prevalence // die Prävalenz // yaygınlık // prevalencija'),
      n('diagnóstico', 'm', 'diagnósticos', 'diagnosis // die Diagnose // teşhis // dijagnoza', { id: 'diagnostico' }),
      n('cribado', 'm', 'cribados', 'screening // das Screening|die Vorsorgeuntersuchung // tarama // skrining'),
      n('contraindicación', 'f', 'contraindicaciones', 'contraindication // die Gegenanzeige // kontrendikasyon // kontraindikacija', { id: 'contraindicacion' }),
    ],
    s: [
      s('En un estudio a doble ciego, ni el paciente ni el médico saben qué recibe cada uno.', 'In a double-blind study, neither patient nor doctor knows who receives what. // In einer Doppelblindstudie wissen weder Patient noch Arzt, wer was erhält. // Çift kör bir çalışmada ne hasta ne de doktor kimin ne aldığını bilir. // U dvostruko slijepoj studiji ni pacijent ni ljekar ne znaju ko šta prima.', 'doble ciego'),
      s('Se trata de un ensayo aleatorizado con dos grupos.', 'It is a randomised trial with two groups. // Es handelt sich um eine randomisierte Studie mit zwei Gruppen. // İki gruplu rastgele bir deneydir. // Riječ je o randomizovanom ispitivanju s dvije grupe.', 'aleatorizado'),
      s('Un estudio observacional no puede demostrar causalidad por sí solo.', 'An observational study cannot prove causation by itself. // Eine Beobachtungsstudie allein kann keine Kausalität beweisen. // Gözlemsel bir çalışma tek başına nedenselliği kanıtlayamaz. // Opservaciona studija sama po sebi ne može dokazati uzročnost.', 'estudio observacional'),
      s('Siguieron a una cohorte de enfermeras durante años.', 'They followed a cohort of nurses for years. // Sie begleiteten eine Kohorte von Krankenschwestern jahrelang. // Bir hemşire kohortunu yıllarca takip ettiler. // Godinama su pratili kohortu medicinskih sestara.', 'cohorte'),
      s('El metaanálisis reúne los datos de muchos estudios.', 'The meta-analysis brings together data from many studies. // Die Metaanalyse fasst die Daten vieler Studien zusammen. // Meta-analiz birçok çalışmanın verilerini bir araya getirir. // Metaanaliza objedinjuje podatke iz mnogih studija.', 'metaanálisis'),
      s('Una revisión sistemática busca toda la evidencia disponible sobre una pregunta.', 'A systematic review looks for all the available evidence on a question. // Eine systematische Übersichtsarbeit sucht alle verfügbaren Belege zu einer Frage. // Sistematik derleme bir soru hakkındaki tüm kanıtları arar. // Sistematski pregled traži sve dostupne dokaze o jednom pitanju.', 'revisión sistemática'),
      s('El comité ético debe aprobar el estudio antes de empezar.', 'The ethics committee must approve the study before it starts. // Die Ethikkommission muss die Studie vor Beginn genehmigen. // Etik kurul çalışmayı başlamadan önce onaylamalı. // Etički odbor mora odobriti studiju prije početka.', 'comité ético'),
      s('La mortalidad infantil ha bajado mucho en el último siglo.', 'Infant mortality has fallen greatly in the last century. // Die Kindersterblichkeit ist im letzten Jahrhundert stark gesunken. // Bebek ölüm oranı son yüzyılda çok düştü. // Smrtnost novorođenčadi mnogo je opala u posljednjem vijeku.', 'mortalidad'),
      s('La prevalencia de la alergia varía según la región.', 'The prevalence of the allergy varies by region. // Die Prävalenz der Allergie ist regional unterschiedlich. // Alerjinin yaygınlığı bölgeye göre değişir. // Prevalencija alergije razlikuje se po regijama.', 'prevalencia'),
      s('Un diagnóstico precoz mejora el pronóstico.', 'An early diagnosis improves the prognosis. // Eine frühe Diagnose verbessert die Prognose. // Erken teşhis gidişatı iyileştirir. // Rana dijagnoza poboljšava prognozu.', 'diagnóstico'),
      s('El programa de cribado se ofrece a partir de cierta edad.', 'The screening programme is offered from a certain age. // Das Screeningprogramm wird ab einem bestimmten Alter angeboten. // Tarama programı belli bir yaştan itibaren sunuluyor. // Program skrininga nudi se od određene dobi.', 'cribado'),
      s('Lea las contraindicaciones antes de tomar el medicamento.', 'Read the contraindications before taking the medicine. // Lesen Sie die Gegenanzeigen, bevor Sie das Medikament einnehmen. // İlacı almadan önce kontrendikasyonları okuyun. // Pročitajte kontraindikacije prije uzimanja lijeka.', 'contraindicaciones'),
    ],
    x: [
      M('definition_matching', [['doble ciego', 'ni pacientes ni investigadores saben quién recibe el tratamiento'], ['metaanálisis', 'análisis estadístico que combina varios estudios'], ['cribado', 'prueba a personas sanas para detectar una enfermedad pronto'], ['prevalencia', 'proporción de personas que tienen una enfermedad en un momento dado']], { i: MT }),
      K('word_categorization', [['experimental // experimentell // deneysel // eksperimentalno', ['el ensayo aleatorizado', 'el doble ciego', 'el grupo de control']], ['observational or summary // Beobachtung oder Übersicht // gözlem ya da derleme // opservaciono ili pregled', ['la cohorte', 'el estudio observacional', 'el metaanálisis']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      C('vocabulary_in_context', 'Antes de empezar, el estudio tuvo que ser aprobado por el ___.', ['comité ético', 'cribado', 'diagnóstico'], 0),
    ],
    xa: 'o0 t2 d9 a11',
  },
  2: {
    i: 'Read an explanatory text: how a clinical trial works, from the idea to the approval of a medicine. Phases, randomisation, double-blind, ethics. Impersonal style and hedging. Words: la fase, el voluntario, la agencia reguladora, la aprobación, a ciegas. // Wie eine klinische Studie funktioniert. // Klinik bir deney nasıl yapılır. // Kako funkcioniše kliničko ispitivanje.',
    r: 'ensayo-clinico doble-ciego aleatorizado placebo voluntario comite-etico consentimiento-informado efecto-secundario aprobacion',
    v: [
      v('agencia reguladora', 'noun', 'regulatory agency // die Zulassungsbehörde // düzenleyici kurum // regulatorna agencija', { id: 'agencia-reguladora', g: 'f', pl: 'agencias reguladoras' }),
      v('a ciegas', 'expression', 'blindly|without knowing // blind // körü körüne|bilmeden // naslijepo', { id: 'a-ciegas' }),
    ],
    s: [
      s('La agencia reguladora revisa todos los datos antes de autorizar un fármaco.', 'The regulatory agency reviews all the data before authorising a drug. // Die Zulassungsbehörde prüft alle Daten, bevor sie ein Medikament zulässt. // Düzenleyici kurum bir ilaca izin vermeden önce tüm verileri inceler. // Regulatorna agencija pregleda sve podatke prije odobravanja lijeka.', 'agencia reguladora'),
      s('La aprobación de un medicamento puede tardar años.', 'The approval of a medicine can take years. // Die Zulassung eines Medikaments kann Jahre dauern. // Bir ilacın onayı yıllar sürebilir. // Odobrenje lijeka može trajati godinama.', 'aprobación'),
      s('Los participantes reciben el tratamiento a ciegas.', 'Participants receive the treatment without knowing which it is. // Die Teilnehmer erhalten die Behandlung verblindet. // Katılımcılar tedaviyi neyin ne olduğunu bilmeden alır. // Učesnici primaju tretman naslijepo.', 'a ciegas'),
    ],
    rd: rd('Double-blind // Doppelblind // Çift kör // Dvostruko slijepo', 'academic',
      'DOBLE CIEGO: CÓMO SE PRUEBA UN MEDICAMENTO\nTexto divulgativo escrito para este curso.\n\nCuando un medicamento llega a la farmacia, detrás suele haber muchos años de investigación. Antes de probarse en personas, una sustancia se estudia en el laboratorio. Solo si los resultados son prometedores y el riesgo parece aceptable, se plantea un ensayo clínico, que debe ser aprobado por un comité ético y en el que los participantes firman un consentimiento informado.\n\nLos ensayos clínicos se suelen organizar en fases. En las primeras, con pocos voluntarios, se estudia sobre todo la seguridad del fármaco y la dosis adecuada. En las siguientes, con más participantes, se evalúa si el tratamiento es eficaz. Las fases más avanzadas pueden incluir a miles de personas y comparar el nuevo medicamento con el tratamiento habitual o con un placebo.\n\nDos herramientas son fundamentales para que los resultados sean fiables. La primera es la aleatorización: los participantes se asignan al azar a uno u otro grupo, de modo que las diferencias entre las personas —edad, hábitos, estado de salud— tiendan a repartirse por igual. La segunda es el enmascaramiento, que en su forma más estricta se llama doble ciego: ni los participantes ni los investigadores que los atienden saben quién recibe el medicamento y quién el placebo. Así se evita que las expectativas de unos y otros influyan en los resultados.\n\nUna vez concluido el ensayo, los datos se analizan y, si los beneficios superan a los riesgos, se presentan a las agencias reguladoras, que deciden si autorizan el medicamento. Pero el seguimiento no termina ahí: después de la aprobación, se siguen vigilando los posibles efectos secundarios, ya que algunos, muy poco frecuentes, solo aparecen cuando el fármaco lo usan muchísimas personas.\n\nEste proceso es largo y costoso, y a veces se critica por su lentitud. Sin embargo, la mayoría de los especialistas coincide en que es la mejor forma conocida de saber, con razonable seguridad, si un tratamiento funciona y a qué precio en términos de riesgos.',
      null,
      [
        q('main_idea', '¿Qué describe el texto?', ['El proceso por el que se prueba y autoriza un medicamento.', 'La historia de la farmacia.', 'Cómo fabricar medicamentos en casa.'], 0),
        q('specific_information', '¿Qué se estudia sobre todo en las primeras fases?', ['La seguridad y la dosis adecuada.', 'El precio.', 'La publicidad.'], 0),
        q('mc_comprehension', '¿Para qué sirve la aleatorización?', ['Para que las diferencias entre participantes se repartan por igual entre grupos.', 'Para elegir a los más sanos.', 'Para acelerar el ensayo.'], 0),
        q('true_false', 'Según el texto, después de la aprobación ya no se vigilan los efectos secundarios.', TF, 1),
        q('mc_comprehension', '¿Por qué algunos efectos secundarios solo aparecen tras la aprobación?', ['Porque son muy poco frecuentes y solo se detectan cuando el fármaco lo usan muchísimas personas.', 'Porque los ensayos son falsos.', 'Porque cambian la fórmula.'], 0),
      ], [['prometedor', 'promising // vielversprechend // umut verici // obećavajući'], ['enmascaramiento', 'blinding (in trials) // die Verblindung // körleme // maskiranje'], ['seguimiento', 'follow-up|monitoring // die Nachbeobachtung // takip // praćenje']]),
    x: [
      O('sentence_ordering', 'Order the stages. // Ordne die Phasen. // Aşamaları sıralayın. // Poredajte faze.', 'estudio en laboratorio || aprobación del comité ético || ensayo con pocos voluntarios || ensayo con miles de participantes || evaluación por la agencia reguladora || vigilancia tras la aprobación'),
      C('mc_comprehension', 'En «Una vez concluido el ensayo, los datos se analizan», «una vez concluido» expresa…', ['una acción anterior terminada.', 'una condición imposible.', 'una finalidad.'], 0),
    ],
    xa: 'o0 t1',
  },
  3: {
    i: 'Cautious health claims: podría reducir (may reduce), se asocia con (is associated with), parece proteger, en algunos casos, en determinadas personas, contribuir a, favorecer, no se ha demostrado que + subjunctive, los datos son insuficientes para… Contrast with overclaiming: cura, previene, elimina, garantiza. // Vorsichtige Gesundheitsaussagen. // Temkinli sağlık iddiaları. // Oprezne zdravstvene tvrdnje.',
    r: 'en-cierta-medida no-se-puede-descartar apuntar-a',
    v: [
      vb('favorecer', 'favorezco,favorece', 'to favour|to promote // begünstigen|fördern // kolaylaştırmak|desteklemek // pogodovati'),
      v('contribuir a', 'verb', 'to contribute to // beitragen zu // katkıda bulunmak // doprinijeti', { id: 'contribuir-a' }),
    ],
    s: [
      s('El ejercicio regular podría reducir el riesgo de algunas enfermedades.', 'Regular exercise may reduce the risk of some diseases. // Regelmäßige Bewegung könnte das Risiko einiger Krankheiten senken. // Düzenli egzersiz bazı hastalıkların riskini azaltabilir. // Redovno vježbanje moglo bi smanjiti rizik od nekih bolesti.', 'podría reducir'),
      s('Dormir poco se asocia con más problemas de concentración.', 'Sleeping little is associated with more concentration problems. // Wenig Schlaf geht mit mehr Konzentrationsproblemen einher. // Az uyumak daha fazla konsantrasyon sorunuyla ilişkilidir. // Malo sna povezano je s više problema s koncentracijom.', 'se asocia con'),
      s('Una dieta variada favorece la salud intestinal.', 'A varied diet promotes gut health. // Eine abwechslungsreiche Ernährung fördert die Darmgesundheit. // Çeşitli bir beslenme bağırsak sağlığını destekler. // Raznovrsna ishrana pogoduje zdravlju crijeva.', 'favorece'),
      s('No se ha demostrado que ese suplemento sirva para nada.', 'It has not been shown that this supplement does anything. // Es ist nicht nachgewiesen, dass dieses Präparat irgendetwas bewirkt. // O takviyenin bir işe yaradığı kanıtlanmadı. // Nije dokazano da taj dodatak išta pomaže.', 'No se ha demostrado que'),
    ],
    g: gn('es-g-hedging', 'In health communication, choose verbs that match the evidence. Strong (only with solid trials): reduce, previene, es eficaz para. Moderate: podría reducir, parece proteger, contribuye a, favorece. Weak or observational: se asocia con, se relaciona con, se ha observado que. Negative evidence: No se ha demostrado que + subjunctive; los datos disponibles no permiten afirmar que + subjunctive. Scope: en algunas personas, en determinadas dosis, en adultos sanos. Avoid absolute words (milagroso, garantiza, cura) unless strictly true. // Vorsichtige Gesundheitsaussagen. // Temkinli sağlık dili. // Oprezan zdravstveni jezik.',
      [['Los datos disponibles no permiten afirmar que la vitamina prevenga los resfriados.', 'The available data do not allow us to claim that the vitamin prevents colds. // Die verfügbaren Daten erlauben nicht die Aussage, dass das Vitamin Erkältungen vorbeugt. // Mevcut veriler vitaminin soğuk algınlığını önlediğini söylemeye izin vermiyor. // Dostupni podaci ne dozvoljavaju tvrdnju da vitamin sprečava prehlade.']]),
    x: [
      C('tense_selection', 'No se ha demostrado que este té ___ (adelgazar).', ['adelgace', 'adelgaza', 'adelgazará'], 0),
      K('word_categorization', [['cautious // vorsichtig // temkinli // oprezno', ['podría reducir', 'se asocia con', 'parece favorecer']], ['overclaiming // übertrieben // abartılı // pretjerano', ['cura definitivamente', 'garantiza', 'elimina por completo']]], { i: 'Sort. // Ordne. // Sınıflandırın. // Razvrstajte.' }),
      W('text_correction', 'Rewrite cautiously (one sentence): “Comer nueces cura la depresión.” // Vorsichtiger. // Temkinli yazın. // Opreznije.', 8, 35, 'Algunos estudios observacionales asocian el consumo de nueces con un mejor estado de ánimo, pero no se ha demostrado que curen la depresión.', ['cautious verb // vorsichtiges Verb // temkinli fiil // oprezan glagol', 'no cure claim // keine Heilsaussage // tedavi iddiası yok // bez tvrdnje o izlječenju'], { rubric: ['clarity', 'task'] }),
    ],
    xa: 'o0 t2',
  },
  4: {
    i: 'Listen to a (fictional) family doctor on the radio explaining the placebo and nocebo effects. Words: el efecto placebo, el efecto nocebo, la mejoría, sentar mal (to disagree with), subjetivo. // Der Placeboeffekt. // Plasebo etkisi. // Placebo efekat.',
    r: 'placebo ensayo-clinico doble-ciego efecto-secundario sintoma remedio-casero sentar-mal',
    v: [
      v('efecto placebo', 'noun', 'placebo effect // der Placeboeffekt // plasebo etkisi // placebo efekat', { id: 'efecto-placebo', g: 'm', pl: '-' }),
      v('efecto nocebo', 'noun', 'nocebo effect // der Noceboeffekt // nosebo etkisi // nocebo efekat', { id: 'efecto-nocebo', g: 'm', pl: '-' }),
      n('mejoría', 'f', 'mejorías', 'improvement (in health) // die Besserung // iyileşme // poboljšanje', { id: 'mejoria' }),
    ],
    s: [
      s('El efecto placebo se nota sobre todo en el dolor.', 'The placebo effect is noticeable above all in pain. // Der Placeboeffekt zeigt sich vor allem bei Schmerzen. // Plasebo etkisi özellikle ağrıda hissedilir. // Placebo efekat se primjećuje naročito kod bola.', 'efecto placebo'),
      s('Con el efecto nocebo, esperar efectos secundarios hace que los notemos más.', 'With the nocebo effect, expecting side effects makes us notice them more. // Beim Noceboeffekt führt die Erwartung von Nebenwirkungen dazu, dass wir sie stärker bemerken. // Nosebo etkisinde yan etki beklemek onları daha çok hissetmemize yol açar. // Kod nocebo efekta, očekivanje nuspojava čini da ih više primjećujemo.', 'efecto nocebo'),
      s('El paciente experimentó una ligera mejoría.', 'The patient experienced a slight improvement. // Der Patient erfuhr eine leichte Besserung. // Hastada hafif bir iyileşme görüldü. // Pacijent je osjetio blago poboljšanje.', 'mejoría'),
      s('El antibiótico me sentó mal y tuve que dejarlo.', 'The antibiotic disagreed with me and I had to stop it. // Das Antibiotikum ist mir nicht bekommen, und ich musste es absetzen. // Antibiyotik bana dokundu ve bırakmak zorunda kaldım. // Antibiotik mi nije prijao i morao sam ga prekinuti.', 'sentó mal'),
    ],
    x: [
      C('extended_listening', '¿Qué es un placebo, según el médico?', ['Una sustancia o procedimiento sin efecto farmacológico.', 'Un medicamento muy fuerte.', 'Una vacuna.'], 0, { a: A4 }),
      C('extended_listening', '¿En qué síntomas se observa sobre todo el efecto placebo?', ['En síntomas subjetivos como el dolor, las náuseas o el cansancio.', 'En las infecciones graves.', 'En los tumores.'], 0, { a: A4 }),
      C('extended_listening', '¿Qué es el efecto nocebo?', ['Notar efectos negativos por esperar que algo siente mal.', 'Un placebo más fuerte.', 'Una alergia.'], 0, { a: A4 }),
      C('extended_listening', '¿Por qué los ensayos usan placebo y doble ciego?', ['Para distinguir el efecto real del fármaco del efecto de las expectativas.', 'Para ahorrar dinero.', 'Para que los pacientes no se quejen.'], 0, { a: A4 }),
      C('speaker_intention', '¿Qué advierte sobre la frase «a mí me funcionó»?', ['Que sentirse mejor no demuestra que fuera por el remedio.', 'Que siempre es mentira.', 'Que hay que probar todos los remedios.'], 0, { a: A4 }),
    ],
    xa: 'l0 d1',
  },
  5: {
    i: 'Risk: el riesgo relativo vs. el riesgo absoluto, la probabilidad, el factor de riesgo, duplicar el riesgo, la inmunidad, la epidemiología. Why “doubles the risk” can mean very little: if a rare effect goes from 1 in 10,000 to 2 in 10,000 (fictional example), the relative risk doubles but the absolute risk rises by only 1 in 10,000. // Risiko. // Risk. // Rizik.',
    r: 'riesgo duplicarse porcentaje tasa',
    v: [
      v('riesgo relativo', 'noun', 'relative risk // das relative Risiko // göreli risk // relativni rizik', { id: 'riesgo-relativo', g: 'm', pl: '-' }),
      v('riesgo absoluto', 'noun', 'absolute risk // das absolute Risiko // mutlak risk // apsolutni rizik', { id: 'riesgo-absoluto', g: 'm', pl: '-' }),
      n('probabilidad', 'f', 'probabilidades', 'probability|likelihood // die Wahrscheinlichkeit // olasılık // vjerovatnoća'),
      v('factor de riesgo', 'noun', 'risk factor // der Risikofaktor // risk etkeni // faktor rizika', { id: 'factor-de-riesgo', g: 'm', pl: 'factores de riesgo' }),
      n('inmunidad', 'f', '-', 'immunity // die Immunität // bağışıklık // imunitet'),
      n('epidemiología', 'f', '-', 'epidemiology // die Epidemiologie // epidemiyoloji // epidemiologija', { id: 'epidemiologia' }),
    ],
    s: [
      s('Un aumento del riesgo relativo puede sonar alarmante sin serlo.', 'An increase in relative risk can sound alarming without being so. // Ein Anstieg des relativen Risikos kann alarmierend klingen, ohne es zu sein. // Göreli riskteki bir artış alarm verici görünebilir ama olmayabilir. // Povećanje relativnog rizika može zvučati alarmantno, a da nije.', 'riesgo relativo'),
      s('Lo que de verdad importa al paciente es el riesgo absoluto.', 'What really matters to the patient is the absolute risk. // Was für den Patienten wirklich zählt, ist das absolute Risiko. // Hasta için gerçekten önemli olan mutlak risktir. // Ono što je pacijentu zaista važno je apsolutni rizik.', 'riesgo absoluto'),
      s('La probabilidad de que ocurra es muy baja.', 'The likelihood of it happening is very low. // Die Wahrscheinlichkeit, dass es passiert, ist sehr gering. // Bunun olma olasılığı çok düşük. // Vjerovatnoća da se to desi je vrlo mala.', 'probabilidad'),
      s('El tabaco es un factor de riesgo de muchas enfermedades.', 'Tobacco is a risk factor for many diseases. // Tabak ist ein Risikofaktor für viele Krankheiten. // Tütün birçok hastalık için risk etkenidir. // Duhan je faktor rizika za mnoge bolesti.', 'factor de riesgo'),
      s('Algunas vacunas proporcionan inmunidad durante años.', 'Some vaccines provide immunity for years. // Einige Impfstoffe bieten jahrelange Immunität. // Bazı aşılar yıllarca bağışıklık sağlar. // Neke vakcine pružaju imunitet godinama.', 'inmunidad'),
      s('La epidemiología estudia cómo se distribuyen las enfermedades en la población.', 'Epidemiology studies how diseases are distributed in the population. // Die Epidemiologie untersucht, wie sich Krankheiten in der Bevölkerung verteilen. // Epidemiyoloji hastalıkların toplumda nasıl dağıldığını inceler. // Epidemiologija proučava kako se bolesti raspoređuju u populaciji.', 'epidemiología'),
    ],
    x: [
      C('mc_comprehension', 'Un efecto pasa de 1 de cada 10 000 personas a 2 de cada 10 000 (ejemplo ficticio). ¿Qué es correcto?', ['El riesgo relativo se duplica, pero el absoluto solo sube 1 de cada 10 000.', 'El riesgo absoluto se duplica hasta el 50 %.', 'No ha cambiado nada.'], 0),
      M('definition_matching', [['riesgo relativo', 'comparación del riesgo entre dos grupos'], ['riesgo absoluto', 'probabilidad real de que algo le pase a una persona'], ['factor de riesgo', 'característica que aumenta la probabilidad de enfermar'], ['inmunidad', 'resistencia del organismo a una enfermedad']], { i: MT }),
      C('scenario_decision', 'Un titular dice: «Este medicamento duplica el riesgo de mareos». ¿Qué pregunta es más útil?', ['¿Duplica de cuánto a cuánto? ¿Cuál es el riesgo absoluto?', '¿De qué color es la pastilla?', '¿Quién fabrica el medicamento?'], 0),
    ],
    xa: 'o0 t1 d3',
  },
  6: {
    i: 'Read an article on exaggerated health headlines, using a fictional example: «El café alarga la vida». How a cautious study becomes a sensational headline, step by step. Words: sensacionalista, el titular, la nota de prensa, extrapolar, matizar. // Übertriebene Schlagzeilen. // Abartılı manşetler. // Pretjerani naslovi.',
    r: 'titular estudio-observacional cohorte extrapolar alarmista sensacionalista nota-de-prensa matizar',
    s: [
      s('Ese titular es sensacionalista: promete más de lo que dice el estudio.', 'That headline is sensationalist: it promises more than the study says. // Diese Schlagzeile ist reißerisch: Sie verspricht mehr, als die Studie sagt. // O manşet sansasyonel: çalışmanın söylediğinden fazlasını vaat ediyor. // Taj naslov je senzacionalistički: obećava više nego što studija kaže.', 'sensacionalista'),
      s('La universidad publicó una nota de prensa sobre el estudio.', 'The university published a press release about the study. // Die Universität veröffentlichte eine Pressemitteilung zur Studie. // Üniversite çalışma hakkında bir basın bülteni yayımladı. // Univerzitet je objavio saopćenje za medije o studiji.', 'nota de prensa'),
      s('La autora quiso matizar sus declaraciones.', 'The author wanted to qualify her statements. // Die Autorin wollte ihre Aussagen präzisieren. // Yazar açıklamalarına açıklık getirmek istedi. // Autorica je željela precizirati svoje izjave.', 'matizar'),
    ],
    rd: rd('“Coffee prolongs life” (fictional headline) // „Kaffee verlängert das Leben“ (fiktiv) // «Kahve ömrü uzatır» (kurgusal) // «Kafa produžava život» (izmišljeno)', 'article',
      '«EL CAFÉ ALARGA LA VIDA»: ANATOMÍA DE UN TITULAR\nArtículo escrito para este curso. El estudio, la universidad y los medios citados son ficticios.\n\nImaginemos que un equipo de la Universidad de Montealto (ficticia) publica un estudio observacional en el que se sigue durante diez años a una cohorte de adultos. Los autores observan que quienes declaraban tomar entre dos y tres cafés al día presentaban una mortalidad algo menor que quienes no tomaban café. En sus conclusiones, escriben con cautela: «El consumo moderado de café se asocia con una menor mortalidad en esta población. Al tratarse de un estudio observacional, no puede establecerse una relación causal. Serían necesarios estudios adicionales».\n\nPrimer paso: la nota de prensa. El gabinete de comunicación de la universidad, que quiere dar visibilidad al trabajo, la titula así: «Tomar café podría estar relacionado con una vida más larga». Ya ha desaparecido la palabra «moderado» y se ha suavizado la advertencia sobre la causalidad, aunque el condicional mantiene cierta prudencia.\n\nSegundo paso: el primer medio. Un diario digital (ficticio) publica la noticia con el titular: «El café, aliado de la longevidad». El texto cita la nota de prensa, pero no el estudio original, y añade una foto de una taza humeante.\n\nTercer paso: las redes. La noticia se comparte miles de veces con un mensaje aún más simple: «¡Está demostrado! El café alarga la vida». En este punto, nadie menciona que se trata de una asociación, que el estudio se hizo en un solo país, ni que los bebedores de café podrían diferenciarse en otros aspectos: más ingresos, otros hábitos, mejor acceso a la sanidad.\n\nEl resultado es una afirmación que los propios autores no suscribirían. No hace falta que nadie mienta: basta con que, en cada paso, se pierda un matiz. Por eso, ante un titular de salud, conviene hacerse algunas preguntas: ¿qué tipo de estudio es?, ¿en quién se hizo?, ¿qué dicen exactamente los autores? A menudo, la respuesta está en la letra pequeña: «se asocia con» no es lo mismo que «causa».',
      null,
      [
        q('main_idea', '¿Qué muestra el artículo?', ['Cómo una conclusión prudente se convierte, paso a paso, en un titular exagerado.', 'Que el café es peligroso.', 'Que los científicos mienten.'], 0),
        q('specific_information', '¿Qué decían realmente los autores del estudio ficticio?', ['Que el consumo moderado se asociaba con menor mortalidad, sin poder establecer causalidad.', 'Que el café alarga la vida.', 'Que el café no tiene efectos.'], 0),
        q('mc_comprehension', '¿Qué se pierde en la nota de prensa?', ['La palabra «moderado» y parte de la advertencia sobre la causalidad.', 'El nombre de la universidad.', 'Todos los datos.'], 0),
        q('true_false', 'Según el texto, para que el mensaje se distorsione es necesario que alguien mienta.', TF, 1),
        q('mc_comprehension', '¿Qué posibles variables de confusión menciona el texto?', ['Ingresos, otros hábitos y acceso a la sanidad.', 'El color de la taza.', 'La hora del día.'], 0),
      ], [['gabinete de comunicación', 'press office // die Pressestelle // iletişim ofisi // služba za komunikacije'], ['suavizar', 'to soften // abschwächen // yumuşatmak // ublažiti'], ['suscribir', 'to endorse // unterschreiben|befürworten // onaylamak // potpisati|podržati']]),
    x: [
      O('sentence_ordering', 'Order the versions from the most cautious to the most exaggerated. // Ordne von vorsichtig bis übertrieben. // En temkinliden en abartılıya sıralayın. // Poredajte od najopreznijeg do najpretjeranijeg.', 'El consumo moderado de café se asocia con una menor mortalidad en esta población. || Tomar café podría estar relacionado con una vida más larga. || El café, aliado de la longevidad. || ¡Está demostrado! El café alarga la vida.'),
      C('mc_comprehension', '¿Qué función tiene el condicional «podría estar relacionado»?', ['Mantener cierta prudencia.', 'Expresar una orden.', 'Hablar del pasado.'], 0),
    ],
    xa: 'o0 t2',
  },
  7: {
    i: 'Reporting a study: Según un estudio publicado en (la revista ficticia) …; Los autores concluyen / señalan / advierten que…; El trabajo, realizado con…, sugiere que…; De acuerdo con los resultados…; Tal y como reconocen los propios investigadores…; Cita textual vs. paráfrasis. Always name the type of study and its limits. Use fictional journals for practice. // Über eine Studie berichten. // Bir çalışmayı aktarmak. // Izvještavanje o studiji.',
    r: 'revision-por-pares tal-y-como',
    v: [
      vb('advertir', 'advierto,advierte', 'to warn|to point out // warnen|darauf hinweisen // uyarmak // upozoriti', { id: 'advertir-senalar' }),
    ],
    s: [
      s('Según un estudio publicado en la revista Salud y Datos (ficticia), …', 'According to a study published in the journal Salud y Datos (fictional), … // Laut einer in der Zeitschrift Salud y Datos (fiktiv) veröffentlichten Studie … // Salud y Datos (kurgusal) dergisinde yayımlanan bir çalışmaya göre … // Prema studiji objavljenoj u časopisu Salud y Datos (izmišljen), …', 'Según un estudio publicado en'),
      s('Tal y como reconocen los propios autores, la muestra es pequeña.', 'As the authors themselves acknowledge, the sample is small. // Wie die Autoren selbst einräumen, ist die Stichprobe klein. // Yazarların kendilerinin de kabul ettiği gibi örneklem küçük. // Kao što i sami autori priznaju, uzorak je mali.', 'Tal y como'),
      s('Los investigadores advierten de que los resultados son preliminares.', 'The researchers warn that the results are preliminary. // Die Forscher weisen darauf hin, dass die Ergebnisse vorläufig sind. // Araştırmacılar sonuçların ön sonuçlar olduğu konusunda uyarıyor. // Istraživači upozoravaju da su rezultati preliminarni.', 'advierten de que'),
    ],
    g: gn('es-g-citation-paraphrase', 'Reporting research in journalism or essays: introduce the source (Según un estudio publicado en…; Un trabajo de la Universidad de… concluye que…), identify the type of study and sample (realizado con 2.000 adultos; un estudio observacional), report the main finding with a reporting verb matching its strength (sugiere, apunta, concluye, confirma), and give the limitations (Tal y como reconocen los autores…; Los investigadores advierten de que…). Paraphrase in your own words; use quotation marks for exact words. Advertir de que (warn that) takes de; advertir que (notice / point out) also exists. // Über Studien berichten. // Çalışmaları aktarmak. // Izvještavanje o studijama.',
      [['El estudio, realizado con 800 voluntarios (dato ficticio), sugiere que caminar a diario podría mejorar el sueño, aunque sus autores advierten de que se necesitan más datos.', 'The study, carried out with 800 volunteers (fictional figure), suggests that walking daily might improve sleep, although its authors warn that more data are needed. // Die Studie mit 800 Freiwilligen (fiktive Zahl) legt nahe, dass tägliches Gehen den Schlaf verbessern könnte, doch die Autoren warnen, dass mehr Daten nötig sind. // 800 gönüllüyle (kurgusal) yapılan çalışma her gün yürümenin uykuyu iyileştirebileceğini öne sürüyor, ancak yazarlar daha fazla veriye ihtiyaç olduğu konusunda uyarıyor. // Studija sa 800 dobrovoljaca (izmišljen podatak) sugeriše da bi svakodnevno hodanje moglo poboljšati san, iako autori upozoravaju da je potrebno više podataka.']]),
    x: [
      C('correct_sentence_selection', 'Which sentence reports the study most accurately? // Welcher Satz berichtet am genauesten? // Hangi cümle en doğru aktarıyor? // Koja rečenica najtačnije izvještava?', ['Un estudio observacional con 500 adultos (ficticio) asocia el té verde con menos resfriados, aunque los autores advierten de que no prueba causalidad.', 'La ciencia demuestra que el té verde evita los resfriados.', 'Un estudio dice que el té verde es milagroso.'], 0),
      Z('fill_blank', 'Los autores advierten ___ que la muestra no es representativa.', ['de :: de,a,en'], 'The authors warn that the sample is not representative. // Die Autoren warnen, dass die Stichprobe nicht repräsentativ ist. // Yazarlar örneklemin temsili olmadığı konusunda uyarıyor. // Autori upozoravaju da uzorak nije reprezentativan.'),
      I('sentence_transformation', 'Paraphrase in reported speech: Los autores: «Nuestros datos no permiten establecer una relación causal.» → Los autores reconocen que … // Indirekte Rede. // Dolaylı anlatım. // Indirektni govor.', 'Los autores reconocen que sus datos no permiten establecer una relación causal.'),
    ],
    xa: 'o0 t1',
  },
  8: {
    i: 'Dialogue: a family discusses a health story someone read online. One person shares it enthusiastically; another asks critical questions politely. Words: Lo he leído en internet, ¿De dónde lo has sacado?, la fuente fiable, el remedio milagroso. // Familiengespräch über eine Gesundheitsnachricht. // Bir sağlık haberi üzerine aile sohbeti. // Porodični razgovor o zdravstvenoj vijesti.',
    r: 'bulo desinformacion remedio-casero sensacionalista fiable estudio-observacional',
    v: [
      aj('milagroso', 'milagrosa', 'miraculous // wundersam|Wunder- // mucizevi // čudotvoran'),
    ],
    s: [
      s('Desconfía de cualquier producto que se anuncie como milagroso.', 'Be wary of any product advertised as miraculous. // Misstraue jedem Produkt, das als Wundermittel beworben wird. // Mucizevi olarak tanıtılan her ürüne şüpheyle yaklaş. // Ne vjeruj nijednom proizvodu koji se reklamira kao čudotvoran.', 'milagroso'),
    ],
    d: dl('I read it on the internet // Ich hab’s im Internet gelesen // İnternette okudum // Pročitao sam na internetu', 'Tía Pilar shares a health story at a family lunch; her nephew Raúl, a nursing student, asks questions. (Fictional characters.) // Tante Pilar teilt eine Gesundheitsnachricht; Neffe Raúl fragt nach. (Fiktiv.) // Pilar teyze bir sağlık haberini paylaşıyor; yeğeni Raúl soru soruyor. (Kurgusal.) // Tetka Pilar dijeli zdravstvenu vijest; nećak Raúl postavlja pitanja. (Izmišljeno.)', [
      ['Tía Pilar', '¿Sabéis que el vinagre de manzana quema la grasa? Lo he leído en internet. Desde mañana me tomo una cucharada en ayunas.', 'Did you know that apple vinegar burns fat? I read it on the internet. From tomorrow I’m taking a spoonful on an empty stomach. // Wusstet ihr, dass Apfelessig Fett verbrennt? Hab ich im Internet gelesen. Ab morgen nehme ich nüchtern einen Löffel. // Elma sirkesinin yağ yaktığını biliyor muydunuz? İnternette okudum. Yarından itibaren aç karnına bir kaşık içeceğim. // Znate li da jabukovo sirće sagorijeva masti? Pročitala sam na internetu. Od sutra uzimam kašiku natašte.'],
      ['Raúl', '¿Ah, sí? ¿Y de dónde lo has sacado, tía?', 'Oh really? And where did you get that from, Auntie? // Ach ja? Und woher hast du das, Tante? // Öyle mi? Nereden buldun bunu teyze? // Ma da? A odakle ti to, tetka?'],
      ['Tía Pilar', 'De una página que me pasó una amiga. Ponía que un estudio lo había demostrado.', 'From a page a friend sent me. It said a study had proved it. // Von einer Seite, die mir eine Freundin geschickt hat. Da stand, eine Studie habe es bewiesen. // Bir arkadaşımın gönderdiği bir sayfadan. Bir çalışmanın bunu kanıtladığı yazıyordu. // Sa stranice koju mi je poslala prijateljica. Pisalo je da je to dokazala jedna studija.'],
      ['Raúl', '¿Y decía qué estudio era? Porque muchas veces se trata de estudios con muy pocas personas, o hechos en animales, y luego en internet parece que es un milagro.', 'And did it say which study? Because often they are studies with very few people, or done on animals, and then on the internet it looks like a miracle. // Und stand da, welche Studie? Oft sind das Studien mit sehr wenigen Personen oder an Tieren, und im Internet sieht es dann wie ein Wunder aus. // Hangi çalışma olduğunu yazıyor muydu? Çünkü çoğu zaman çok az kişiyle ya da hayvanlar üzerinde yapılmış çalışmalar oluyor, sonra internette mucize gibi görünüyor. // A je li pisalo koja studija? Jer često su to studije s vrlo malo ljudi, ili rađene na životinjama, a onda na internetu izgleda kao čudo.'],
      ['Tía Pilar', 'Pues no lo sé. Pero tampoco hace daño, ¿no?', 'Well, I don’t know. But it doesn’t do any harm either, does it? // Weiß ich nicht. Aber es schadet doch auch nicht, oder? // Bilmiyorum. Ama zararı da yok, değil mi? // Pa ne znam. Ali ni ne šteti, zar ne?'],
      ['Raúl', 'En pequeñas cantidades, probablemente no, aunque a algunas personas el vinagre en ayunas les sienta mal al estómago. Lo que me preocupa es que pienses que con eso basta. Si quieres, buscamos juntos qué dicen fuentes fiables, como tu centro de salud.', 'In small amounts, probably not, although vinegar on an empty stomach upsets some people’s stomachs. What worries me is that you might think that’s enough. If you like, we can look together at what reliable sources say, like your health centre. // In kleinen Mengen wahrscheinlich nicht, obwohl manchen nüchtern genommener Essig auf den Magen schlägt. Was mich beunruhigt, ist, dass du denken könntest, das reiche. Wenn du willst, schauen wir zusammen, was verlässliche Quellen sagen, etwa dein Gesundheitszentrum. // Az miktarda muhtemelen yok, ama bazı insanların midesine aç karnına sirke dokunuyor. Beni endişelendiren bunun yeterli olduğunu düşünmen. İstersen sağlık ocağın gibi güvenilir kaynakların ne dediğine birlikte bakalım. // U malim količinama vjerovatno ne, iako nekima sirće natašte ne prija stomaku. Brine me da ne pomisliš da je to dovoljno. Ako hoćeš, zajedno ćemo pogledati šta kažu pouzdani izvori, kao tvoj dom zdravlja.'],
      ['Tía Pilar', 'Vale, vale, señor enfermero. Pero si al final resulta que funciona, me debes una cena.', 'OK, OK, Mister Nurse. But if it turns out it works, you owe me a dinner. // Schon gut, Herr Krankenpfleger. Aber wenn es am Ende doch wirkt, schuldest du mir ein Abendessen. // Tamam tamam, hemşire bey. Ama sonunda işe yararsa bana bir akşam yemeği borçlusun. // Dobro, dobro, gospodine medicinski tehničaru. Ali ako se na kraju pokaže da djeluje, duguješ mi večeru.'],
    ]),
    x: [
      C('dialogue_comprehension', '¿Qué preguntas hace Raúl para comprobar la información?', ['De dónde la ha sacado y qué estudio era.', 'Cuánto cuesta el vinagre.', 'Quién es la amiga.'], 0),
      C('dialogue_comprehension', '¿Qué le preocupa a Raúl?', ['Que su tía piense que con eso basta.', 'Que el vinagre sea caro.', 'Que su tía use internet.'], 0),
      C('appropriate_response', 'Un amigo comparte: «Un estudio demuestra que el chocolate adelgaza». ¿Qué respuesta es crítica y respetuosa?', ['¿Sabes qué tipo de estudio era y con cuántas personas? Me gustaría leerlo.', '¡Qué tontería, no te creas nada!', '¡Genial, voy a comer chocolate todo el día!'], 0),
    ],
    xa: 'd0',
  },
  9: {
    i: 'Writing: correct an exaggerated headline. Given a (fictional) sensational health headline and the cautious conclusion of the (fictional) study, write a short article (150–200 words) that reports the study accurately: correct headline, type of study, sample, main finding with hedging, limitations, and advice for readers. // Eine übertriebene Schlagzeile korrigieren. // Abartılı bir manşeti düzeltmek. // Ispraviti pretjeran naslov.',
    r: 'sensacionalista nota-de-prensa estudio-observacional riesgo-relativo riesgo-absoluto tal-y-como matizar',
    s: [
      s('El titular original exageraba lo que decía el estudio.', 'The original headline exaggerated what the study said. // Die ursprüngliche Schlagzeile übertrieb, was die Studie sagte. // Orijinal manşet çalışmanın söylediğini abartıyordu. // Originalni naslov preuveličavao je ono što je studija rekla.', 'exageraba'),
    ],
    x: [
      W('description', 'Fictional headline: «¡Comer pan blanco duplica el riesgo de diabetes!». Fictional study conclusion (Universidad de Montealto, ficticia): «En esta cohorte de 3.000 adultos seguidos ocho años, un consumo elevado de pan blanco se asoció con un riesgo ligeramente mayor de diabetes tipo 2 (el riesgo absoluto pasó de 4 a 5 casos por cada 100 personas). Al ser un estudio observacional, no podemos afirmar causalidad». Write a corrected article (150–200 words). // Schreibe einen korrigierten Artikel. // Düzeltilmiş bir makale yazın. // Napišite ispravljeni članak.', 150, 200, 'Un estudio asocia el consumo elevado de pan blanco con un riesgo algo mayor de diabetes\n(Noticia ficticia: la universidad y el estudio son ficticios.)\n\nUn estudio de la Universidad de Montealto ha analizado durante ocho años los hábitos de 3.000 adultos y ha observado que quienes consumían más pan blanco presentaban un riesgo ligeramente mayor de desarrollar diabetes tipo 2.\n\nConviene, sin embargo, matizar algunos titulares que han circulado estos días. El riesgo no se duplica: en términos absolutos, pasó de 4 a 5 casos por cada 100 personas, es decir, un aumento de un caso por cada cien. Además, tal y como reconocen los propios autores, se trata de un estudio observacional, por lo que no puede afirmarse que el pan blanco sea la causa. Podrían influir otros factores, como el resto de la dieta, la actividad física o el nivel de ingresos.\n\nLos investigadores consideran que los resultados son coherentes con otras recomendaciones de alimentación variada, pero advierten de que se necesitan más estudios. Para los lectores, el mensaje es más modesto que el de los titulares: no hay motivo de alarma, pero sí para cuidar el conjunto de la dieta.', ['corrected headline // korrigierte Schlagzeile // düzeltilmiş manşet // ispravljen naslov', 'absolute vs. relative risk // absolutes vs. relatives Risiko // mutlak ve göreli risk // apsolutni i relativni rizik', 'study type and limits // Studientyp und Grenzen // çalışma türü ve sınırlar // vrsta studije i ograničenja', 'fictional labels // fiktiv markiert // kurgu belirtilmiş // označeno kao izmišljeno'], { rubric: ['clarity', 'task', 'formality', 'coherence'] }),
    ],
    xa: 'o0',
  },
  10: {
    i: 'Review: clinical research vocabulary, cautious health claims, placebo and nocebo, relative vs. absolute risk, reporting studies, exaggerated headlines. // Wiederholung. // Tekrar. // Ponavljanje.',
    r: '*',
    s: [
      s('Que algo se asocie con un riesgo no significa que lo cause.', 'That something is associated with a risk doesn’t mean it causes it. // Dass etwas mit einem Risiko zusammenhängt, heißt nicht, dass es es verursacht. // Bir şeyin bir riskle ilişkili olması onu neden olduğu anlamına gelmez. // To što je nešto povezano s rizikom ne znači da ga uzrokuje.', 'Que algo se asocie'),
    ],
    xm: 6, xmAll: true,
    x: [
      C('tense_selection', 'No se ha demostrado que el suplemento ___ (mejorar) la memoria.', ['mejore', 'mejora', 'mejorará'], 0),
      M('definition_matching', [['efecto nocebo', 'notar efectos negativos por expectativas'], ['nota de prensa', 'comunicado que una institución envía a los medios'], ['sensacionalista', 'que exagera para llamar la atención'], ['cohorte', 'grupo de personas seguidas en el tiempo']], { i: MT }),
      C('mc_comprehension', 'Un riesgo pasa de 2 de cada 1 000 a 3 de cada 1 000 (ejemplo ficticio). El riesgo relativo…', ['aumenta un 50 %.', 'se triplica.', 'no cambia.'], 0),
    ],
    xa: 'd0 o0 l0',
  },
};
