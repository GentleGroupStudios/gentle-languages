const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-nominal-style', cat: 'style',
  title: 'Nominal style in academic German // Akademik Almancada ad üslubu (Nominalstil) // Nominalni stil u akademskom njemačkom',
  exp: {
    en: `Academic and administrative German prefers **nouns** where everyday German uses **verbs and clauses**. This is called *Nominalstil*. It makes texts dense, impersonal and precise – and, if overdone, hard to read.

| Verbal style (spoken, narrative) | Nominal style (academic, formal) |
|---|---|
| *Weil die Daten fehlten, …* | *Aufgrund fehlender Daten …* |
| *Nachdem die Umfrage ausgewertet worden war, …* | *Nach Auswertung der Umfrage …* |
| *Wenn man die Ergebnisse vergleicht, …* | *Beim Vergleich der Ergebnisse …* |
| *Um die Hypothese zu prüfen, …* | *Zur Überprüfung der Hypothese …* |
| *Obwohl die Stichprobe klein war, …* | *Trotz der geringen Stichprobengröße …* |

**How the conversion works**
1. The verb becomes a noun (*auswerten → die Auswertung*, *vergleichen → der Vergleich*, *fehlen → das Fehlen*).
2. The conjunction becomes a preposition: *weil → aufgrund/wegen*, *nachdem → nach*, *wenn/als → bei*, *um … zu → zur/zum*, *obwohl → trotz*, *während → während*, *bevor → vor*, *indem → durch*.
3. The subject or object becomes a **genitive attribute** or a *durch*-phrase: *die Forscher werten die Daten aus → die Auswertung der Daten durch die Forscher*.
4. Adverbs become adjectives: *die Daten wurden **sorgfältig** ausgewertet → die **sorgfältige** Auswertung der Daten*.

**Good nominal style** is not "as many nouns as possible". Avoid long genitive chains (*die Ergebnisse der Untersuchung der Wirkung der Maßnahme*) and stacks of *-ung* nouns. A good academic text mixes nominal phrases with clear verbal clauses.`,
    tr: `Akademik ve resmî Almanca, günlük dilin **fiil ve yan cümle** kullandığı yerlerde **isim** kullanmayı tercih eder. Buna *Nominalstil* (ad üslubu) denir. Metni yoğun, kişisiz ve kesin kılar; aşırıya kaçılırsa okunması zorlaşır.

| Fiil üslubu (konuşma) | Ad üslubu (akademik) |
|---|---|
| *Weil die Daten fehlten, …* | *Aufgrund fehlender Daten …* |
| *Nachdem die Umfrage ausgewertet worden war, …* | *Nach Auswertung der Umfrage …* |
| *Wenn man die Ergebnisse vergleicht, …* | *Beim Vergleich der Ergebnisse …* |
| *Um die Hypothese zu prüfen, …* | *Zur Überprüfung der Hypothese …* |
| *Obwohl die Stichprobe klein war, …* | *Trotz der geringen Stichprobengröße …* |

**Dönüştürme adımları**
1. Fiil isme dönüşür (*auswerten → die Auswertung*, *vergleichen → der Vergleich*).
2. Bağlaç edata dönüşür: *weil → aufgrund/wegen*, *nachdem → nach*, *wenn/als → bei*, *um … zu → zur/zum*, *obwohl → trotz*, *bevor → vor*, *indem → durch*.
3. Özne ya da nesne **genitif tamlayan** veya *durch* öbeği olur: *die Auswertung der Daten durch die Forscher*.
4. Zarf sıfata dönüşür: *sorgfältig auswerten → die sorgfältige Auswertung*.

Türkçe de akademik dilde isimleştirmeyi sever (*verilerin değerlendirilmesi*); bu yüzden mantık tanıdık gelecektir. Ancak Almancada uzun genitif zincirlerinden (*die Ergebnisse der Untersuchung der Wirkung der Maßnahme*) kaçının. İyi bir metin ad öbeklerini açık fiil cümleleriyle karıştırır.`,
    bs: `Akademski i službeni njemački radije koristi **imenice** tamo gdje svakodnevni jezik koristi **glagole i zavisne rečenice**. To se zove *Nominalstil* (nominalni stil). Tekst postaje gust, bezličan i precizan – a ako se pretjera, težak za čitanje.

| Glagolski stil (govor) | Nominalni stil (akademski) |
|---|---|
| *Weil die Daten fehlten, …* | *Aufgrund fehlender Daten …* |
| *Nachdem die Umfrage ausgewertet worden war, …* | *Nach Auswertung der Umfrage …* |
| *Wenn man die Ergebnisse vergleicht, …* | *Beim Vergleich der Ergebnisse …* |
| *Um die Hypothese zu prüfen, …* | *Zur Überprüfung der Hypothese …* |
| *Obwohl die Stichprobe klein war, …* | *Trotz der geringen Stichprobengröße …* |

**Kako se pretvara**
1. Glagol postaje imenica (*auswerten → die Auswertung*, *vergleichen → der Vergleich*).
2. Veznik postaje prijedlog: *weil → aufgrund/wegen*, *nachdem → nach*, *wenn/als → bei*, *um … zu → zur/zum*, *obwohl → trotz*, *bevor → vor*, *indem → durch*.
3. Subjekat ili objekat postaje **atribut u genitivu** ili sintagma s *durch*: *die Auswertung der Daten durch die Forscher*.
4. Prilog postaje pridjev: *sorgfältig auswerten → die sorgfältige Auswertung*.

I bosanski akademski jezik voli glagolske imenice (*analiza podataka, provođenje ankete*). Ipak, izbjegavajte duge lance genitiva (*die Ergebnisse der Untersuchung der Wirkung der Maßnahme*). Dobar tekst kombinuje nominalne sintagme s jasnim glagolskim rečenicama.`,
  },
  rules: [
    ['Conjunction → preposition + noun // Bağlaç → edat + isim // Veznik → prijedlog + imenica',
     'weil → aufgrund/wegen; nachdem → nach; wenn/als → bei; um … zu → zur/zum; obwohl → trotz; indem → durch; bevor → vor. // weil → aufgrund; nachdem → nach; wenn → bei; um … zu → zur; obwohl → trotz; indem → durch. // weil → aufgrund; nachdem → nach; wenn → bei; um … zu → zur; obwohl → trotz; indem → durch.',
     [['Durch den Einsatz digitaler Fragebögen ließ sich der Aufwand verringern.', 'Using digital questionnaires reduced the effort. // Dijital anket kullanımıyla iş yükü azaltılabildi. // Upotrebom digitalnih upitnika smanjen je obim posla.']]],
    ['Subject/object → genitive or durch-phrase // Özne/nesne → genitif ya da durch öbeği // Subjekat/objekat → genitiv ili sintagma s durch',
     'The object of the verb becomes a genitive; the agent is added with durch. // Fiilin nesnesi genitif olur; eylemi yapan durch ile eklenir. // Objekat glagola postaje genitiv; vršilac se dodaje s durch.',
     [['die Erhebung der Daten durch das Forschungsteam', 'the collection of the data by the research team // verilerin araştırma ekibi tarafından toplanması // prikupljanje podataka od strane istraživačkog tima']]],
    ['Do not overload // Aşırı yüklemeyin // Ne pretrpavajte',
     'More than two genitives in a row or three -ung nouns per clause make a text opaque. Split it or turn one noun back into a verb. // Art arda ikiden fazla genitif ya da bir cümlede üç -ung ismi metni anlaşılmaz kılar. // Više od dva genitiva zaredom ili tri imenice na -ung u jednoj rečenici čine tekst nejasnim.',
     [['Untersucht wird, wie die Maßnahme wirkt. (statt: die Untersuchung der Wirkung der Maßnahme)', 'We examine how the measure works. // Önlemin nasıl etki ettiği incelenmektedir. // Ispituje se kako mjera djeluje.']]],
  ],
  mist: [
    ['Aufgrund die fehlenden Daten …', 'Aufgrund der fehlenden Daten …', 'aufgrund takes the genitive. // aufgrund genitif ister. // aufgrund traži genitiv.'],
    ['Zur Überprüfen der Hypothese …', 'Zur Überprüfung der Hypothese …', 'After zur you need a noun, not an infinitive. // zur sonrasında mastar değil isim gelir. // Iza zur dolazi imenica, ne infinitiv.'],
    ['Nach der Auswertung von der Umfrage …', 'Nach der Auswertung der Umfrage …', 'Use the genitive in writing; von + dative only without an article (von Daten). // Yazıda genitif kullanın; von + datif yalnızca artikelsiz (von Daten). // U pisanju genitiv; von + dativ samo bez člana (von Daten).'],
  ],
  x: [
    I('sentence_transformation', 'Nominalisieren Sie: Nachdem die Interviews transkribiert worden waren, begann die Analyse.', ['Nach der Transkription der Interviews begann die Analyse.', 'Nach Transkription der Interviews begann die Analyse.']),
    Z('multiple_blanks', '___ der Hypothese wurden zwei Gruppen verglichen. ___ der kleinen Stichprobe sind die Ergebnisse aufschlussreich.', [['Zur Überprüfung', ['Zur Überprüfung', 'Zum Überprüfen', 'Für überprüfen']], ['Trotz', ['Trotz', 'Obwohl', 'Indem']]]),
    M('word_matching', [['weil', 'aufgrund'], ['nachdem', 'nach'], ['indem', 'durch'], ['obwohl', 'trotz'], ['wenn', 'bei']]),
    C('correct_sentence_selection', 'Welche Formulierung ist gut lesbar und trotzdem wissenschaftlich?', ['Untersucht wird, wie sich die Reform auf die Abbruchquote auswirkt.', 'Die Untersuchung der Auswirkung der Einführung der Reform auf die Abbruchquote ist Gegenstand.', 'Wir gucken mal, was die Reform so bringt.'], 0),
  ],
  rel: ['de-g-nominalization', 'de-g-genitive-prepositions-advanced', 'de-g-funktionsverbgefuege'],
},
];
