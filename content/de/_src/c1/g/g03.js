const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-textual-cohesion', cat: 'text',
  title: 'Textual cohesion: dieser/jener, Letzterer, hierbei, theme–rheme // Metin bağdaşıklığı: dieser/jener, Letzterer, hierbei, tema–rema // Kohezija teksta: dieser/jener, Letzterer, hierbei, tema–rema',
  exp: {
    en: `A C1 text is not a list of sentences: each sentence **picks up** something from the previous one. German has several tools for this.

**1. Referring words**
- *dieser / diese / dieses* – refers back to something just mentioned: *Es wurde ein neues Verfahren entwickelt. **Dieses** Verfahren …*
- *jener* – formal, "that (one)", often in contrast to *dieser*: ***Dieser** Ansatz ist neu, **jener** längst bekannt.*
- *Ersterer / Letzterer* – "the former / the latter", declined like adjectives: *Man unterscheidet Kurz- und Langzeitgedächtnis. **Letzteres** speichert …*
- *derartig, solch-* – "such": ***Derartige** Fehler / **Solche** Fehler lassen sich vermeiden.*

**2. Pronominal adverbs** (*da-/hier-/wo-* + preposition) replace a whole idea: *Die Daten wurden anonymisiert. **Hierbei** / **Dabei** gingen keine Informationen verloren.* *Hierzu, hierfür, hiervon* sound more formal than *dazu, dafür, davon*.

**3. Theme–rheme** (*Thema–Rhema*): Known information (theme) usually comes first, new information (rheme) at the end. The rheme of one sentence becomes the theme of the next:
*Die Stadt plant **ein neues Radwegenetz**. **Dieses Netz** soll **bis 2030** fertig sein. **Bis dahin** …*
This is why German often begins a sentence with an object or adverbial – the position before the verb (*Vorfeld*) links the sentence to the previous one.

**4. Connectors** structure the argument: *zunächst – darüber hinaus – demgegenüber – folglich – zusammenfassend*.`,
    tr: `C1 düzeyindeki bir metin cümle listesi değildir: her cümle bir öncekinden bir şeyi **devralır**. Almancada bunun için birkaç araç vardır.

**1. Gönderim sözcükleri**
- *dieser / diese / dieses* – az önce söz edilene gönderme yapar: *Es wurde ein neues Verfahren entwickelt. **Dieses** Verfahren …*
- *jener* – resmî, "o", çoğunlukla *dieser* ile karşıtlık içinde.
- *Ersterer / Letzterer* – "ilki / sonuncusu", sıfat gibi çekimlenir: *… Kurz- und Langzeitgedächtnis. **Letzteres** speichert …*
- *derartig, solch-* – "böyle, bu tür": ***Derartige** Fehler lassen sich vermeiden.*

**2. Edat zarfları** (*da-/hier-/wo-* + edat) bütün bir düşüncenin yerini tutar: *Die Daten wurden anonymisiert. **Hierbei** gingen keine Informationen verloren.* *Hierzu, hierfür, hiervon*, *dazu, dafür, davon*'dan daha resmîdir.

**3. Tema–rema**: Bilinen bilgi (tema) genellikle başta, yeni bilgi (rema) sonda yer alır. Bir cümlenin reması bir sonrakinin teması olur. Bu nedenle Almanca cümleler sık sık nesne ya da zarfla başlar: fiilden önceki konum (*Vorfeld*) cümleyi öncekine bağlar. Türkçede de bilinen bilgi başa, vurgulanan bilgi yükleme yakın konur; mantık benzerdir.

**4. Bağlaçlar** akıl yürütmeyi yapılandırır: *zunächst – darüber hinaus – demgegenüber – folglich – zusammenfassend*.`,
    bs: `Tekst na nivou C1 nije niz rečenica: svaka rečenica **preuzima** nešto iz prethodne. Njemački za to ima nekoliko sredstava.

**1. Riječi za upućivanje**
- *dieser / diese / dieses* – upućuje na upravo spomenuto: *Es wurde ein neues Verfahren entwickelt. **Dieses** Verfahren …*
- *jener* – formalno, "onaj", često u suprotnosti s *dieser*.
- *Ersterer / Letzterer* – "prvi / potonji", deklinira se kao pridjev: *… Kurz- und Langzeitgedächtnis. **Letzteres** speichert …*
- *derartig, solch-* – "takav": ***Derartige** Fehler lassen sich vermeiden.*

**2. Zamjenički prilozi** (*da-/hier-/wo-* + prijedlog) zamjenjuju cijelu misao: *Die Daten wurden anonymisiert. **Hierbei** gingen keine Informationen verloren.* *Hierzu, hierfür, hiervon* zvuče formalnije od *dazu, dafür, davon*.

**3. Tema–rema**: Poznata informacija (tema) obično dolazi na početak, nova (rema) na kraj. Rema jedne rečenice postaje tema sljedeće. Zato njemačke rečenice često počinju objektom ili priložnom oznakom: mjesto ispred glagola (*Vorfeld*) povezuje rečenicu s prethodnom. I u bosanskom poznato obično ide naprijed, a novo na kraj.

**4. Veznici** strukturiraju argumentaciju: *zunächst – darüber hinaus – demgegenüber – folglich – zusammenfassend*.`,
  },
  rules: [
    ['Ersterer / Letzterer // Ersterer / Letzterer // Ersterer / Letzterer',
     'Refers to the first or last of two items; gender and case follow the noun referred to. // İki öğeden ilkine ya da sonuncusuna gönderme yapar; cinsiyet ve hâl gönderilen isme uyar. // Upućuje na prvi ili posljednji od dva pojma; rod i padež prate imenicu.',
     [['Es gibt Präsenz- und Onlinekurse. Letztere sind flexibler, Erstere fördern den Austausch.', 'There are in-person and online courses. The latter are more flexible, the former encourage exchange. // Yüz yüze ve çevrim içi kurslar var. İkincisi daha esnek, ilki etkileşimi destekliyor. // Postoje kursevi uživo i online. Potonji su fleksibilniji, prvi podstiču razmjenu.']]],
    ['hier- + preposition // hier- + edat // hier- + prijedlog',
     'hierbei, hierzu, hierfür, hiermit, hierdurch refer back to the previous statement in formal texts. // hierbei, hierzu, hierfür resmî metinlerde önceki ifadeye gönderme yapar. // hierbei, hierzu, hierfür u formalnim tekstovima upućuju na prethodnu tvrdnju.',
     [['Die Befragung fand online statt. Hierdurch konnten auch ländliche Regionen erreicht werden.', 'The survey took place online. This also made it possible to reach rural areas. // Anket çevrim içi yapıldı. Bu sayede kırsal bölgelere de ulaşılabildi. // Anketa je provedena online. Time su se mogla dosegnuti i ruralna područja.']]],
    ['Theme first, rheme last // Önce tema, sonra rema // Prvo tema, zatim rema',
     'Put the link to the previous sentence in the Vorfeld; put new, important information at the end. // Önceki cümleyle bağı Vorfeld\'e, yeni ve önemli bilgiyi sona koyun. // Vezu s prethodnom rečenicom stavite u Vorfeld, a novu važnu informaciju na kraj.',
     [['Bei der Auswertung zeigte sich ein überraschendes Muster.', 'The evaluation revealed a surprising pattern. // Değerlendirmede şaşırtıcı bir örüntü ortaya çıktı. // Pri analizi se pokazao iznenađujući obrazac.']]],
  ],
  mist: [
    ['Es gibt zwei Modelle. Letzter ist günstiger.', 'Es gibt zwei Modelle. Letzteres ist günstiger.', 'Letzter- takes adjective endings and the gender of the noun (das Modell). // Letzter- sıfat ekleri ve ismin cinsiyetini alır. // Letzter- ima pridjevske nastavke i rod imenice.'],
    ['Die Daten wurden geprüft. Hier bei fiel ein Fehler auf.', 'Die Daten wurden geprüft. Hierbei fiel ein Fehler auf.', 'Pronominal adverbs are written as one word. // Edat zarfları bitişik yazılır. // Zamjenički prilozi pišu se zajedno.'],
    ['Ein derartiger Fehler darf nicht mehr passieren solcher.', 'Ein derartiger Fehler darf nicht mehr passieren.', 'Use either derartig or solch, not both. // derartig ya da solch, ikisi birden değil. // Ili derartig ili solch, ne oboje.'],
  ],
  x: [
    Z('multiple_blanks', 'Man unterscheidet Wind- und Solarenergie. ___ ist vom Wetter abhängig, ___ von der Tageszeit.', [['Erstere', ['Erstere', 'Ersterer', 'Erstes']], ['Letztere', ['Letztere', 'Letzterer', 'Letztes']]]),
    C('correct_sentence_selection', 'Welcher Anschluss passt am besten? „Die Befragung wurde anonym durchgeführt. …“', ['Hierdurch sollten ehrliche Antworten gefördert werden.', 'Ehrliche Antworten sollten hierdurch irgendwann gefördert werden.', 'Gefördert werden sollten ehrliche Antworten.'], 0),
    O('sentence_ordering', 'Bringen Sie die Sätze in eine kohärente Reihenfolge.', 'Die Stadt plant ein neues Radwegenetz. || Dieses Netz soll bis 2030 fertiggestellt werden. || Bis dahin müssen zahlreiche Straßen umgebaut werden. || Hierfür stehen Mittel des Landes bereit.', { unit: 'sentence' }),
    M('word_matching', [['dabei / hierbei', 'bei diesem Vorgang'], ['hierfür', 'für diesen Zweck'], ['derartig', 'so beschaffen'], ['Letzteres', 'das zuletzt Genannte']]),
  ],
  rel: ['de-g-argumentation-connectors', 'de-g-vorfeld-emphasis', 'de-g-nominal-style'],
},
];
