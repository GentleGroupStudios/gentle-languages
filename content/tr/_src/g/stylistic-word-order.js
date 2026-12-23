const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-stylistic-word-order', level: 'C1', cat: 'word-order',
  t: 'Stylistic word order and inverted sentences // Stilistische Wortstellung und invertierte Sätze // Stilski red riječi i inverzija', tr: 'Devrik cümle ve vurgu',
  e: {
    en: `## Neutral order and the focus position
Neutral Turkish is **SOV**, and the **focus** (new or contrasted information) sits **immediately before the verb**:
- *Ali kitabı **dün** aldı.* (when? yesterday)
- *Kitabı dün **Ali** aldı.* (who? Ali – not someone else)
- *Ali dün **kitabı** aldı.* (what? the book)
Moving a constituent next to the verb is the main grammatical way to emphasise it; stress falls on it.

## Inverted sentences (devrik cümle)
Material **after the verb** is backgrounded: already known, an afterthought, or emotional colouring.
- *Geldi mi **Ahmet**?* – Ahmet is known; the question is about coming.
- *Çok yoruldum **bugün**.* – "today" added as an afterthought.
- *Gidiyorum **ben**, haberin olsun!* – emotional emphasis on the speaker.
Post-verbal elements cannot be the focus and cannot carry the main stress.

## Where you meet it
- everyday speech (very frequent), chat, songs
- columnists writing in a conversational voice
- poetry, for rhythm and emphasis: *İstanbul'u dinliyorum, gözlerim kapalı* (Orhan Veli)
- formal academic and legal prose: **avoid** inversion.`,
    de: `## Neutrale Stellung und Fokus
Neutral ist **SOV**; der **Fokus** (neue/kontrastierte Information) steht **direkt vor dem Verb**:
*Ali kitabı **dün** aldı* (wann?) · *Kitabı dün **Ali** aldı* (wer?) · *Ali dün **kitabı** aldı* (was?).

## Invertierte Sätze (devrik cümle)
Was **nach dem Verb** steht, ist Hintergrund: bekannt, nachgeschoben oder emotional.
*Geldi mi Ahmet? · Çok yoruldum bugün. · Gidiyorum ben, haberin olsun!*
Nachgestellte Elemente können nicht Fokus sein.

## Vorkommen
Alltagssprache, Chat, Lieder, Kolumnen im Plauderton, Lyrik (*İstanbul'u dinliyorum, gözlerim kapalı* – Orhan Veli). In formeller Wissenschafts- und Rechtssprache **vermeiden**.`,
    bs: `## Neutralni red i fokus
Neutralno je **SOV**; **fokus** (nova/kontrastirana informacija) stoji **neposredno ispred glagola**:
*Ali kitabı **dün** aldı* (kada?) · *Kitabı dün **Ali** aldı* (ko?) · *Ali dün **kitabı** aldı* (šta?).

## Inverzija (devrik cümle)
Ono što stoji **iza glagola** je u pozadini: poznato, naknadno dodano ili emotivno.
*Geldi mi Ahmet? · Çok yoruldum bugün. · Gidiyorum ben, haberin olsun!*
Elementi iza glagola ne mogu biti fokus.

## Gdje se javlja
Svakodnevni govor, ćaskanje, pjesme, kolumne u razgovornom tonu, poezija (*İstanbul'u dinliyorum, gözlerim kapalı* – Orhan Veli). U formalnom naučnom i pravnom jeziku **izbjegavati**.`,
  },
  rules: [
    ['Focus before the verb // Fokus vor dem Verb // Fokus ispred glagola', 'S … [FOCUS] V', [
      ['Bu projeyi aslında Elif başlattı.', 'It was actually Elif who started this project. // Eigentlich hat Elif das Projekt begonnen. // Ovaj projekat je zapravo pokrenula Elif.'],
    ]],
    ['After the verb = background // Nach dem Verb = Hintergrund // Iza glagola = pozadina', 'V + known/afterthought', [
      ['Bitti mi o rapor sonunda?', 'Is that report finally finished? // Ist der Bericht endlich fertig? // Je li taj izvještaj konačno gotov?'],
    ]],
  ],
  mist: [
    ['(answering "Kim aradı?") Aradı Ayşe.', 'Ayşe aradı.', 'The answer to a question is focus and must precede the verb. // Die Antwort ist Fokus, vor dem Verb. // Odgovor je fokus, ide ispred glagola.'],
    ['Akademik makalede: Önemlidir bu bulgu.', 'Bu bulgu önemlidir.', 'No inversion in formal academic prose. // Keine Inversion in Fachtexten. // Bez inverzije u naučnim tekstovima.'],
  ],
  x: [
    C('correct_sentence_selection', 'Question: "Bu pastayı kim yaptı?" Best answer? // Beste Antwort? // Najbolji odgovor?', ['Bu pastayı annem yaptı.', 'Annem bu pastayı yaptı.', 'Bu pastayı yaptı annem.'], 0),
    O('word_ordering', 'Answer "Ne zaman taşınıyorsunuz?" with focus on the time. // Fokus auf der Zeit. // Fokus na vremenu.', 'Biz yeni eve gelecek ay taşınıyoruz.'),
    K('word_categorization', [['normal order // normale Stellung // normalan red', ['Ahmet geldi mi?', 'Bugün çok yoruldum.']], ['inverted // invertiert // inverzija', ['Geldi mi Ahmet?', 'Çok yoruldum bugün.']]]),
    I('sentence_transformation', 'Rewrite the inverted sentence in neutral written order: Unutma sakın bu sözümü! → … // Neutral umschreiben. // Prepiši neutralno.', 'Bu sözümü sakın unutma!|Sakın bu sözümü unutma!'),
    Z('fill_blank', 'Who broke the glass? – Bardağı ___ kırdı. (the cat)', ['kedi :: kedi,kediyi,kedinin']),
  ],
  rel: 'word-order-sov emphasis-particles colloquial-forms emphasis-focus',
};
