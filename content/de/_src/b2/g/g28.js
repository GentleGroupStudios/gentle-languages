const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-relative-clauses-genitive', cat: 'clauses',
  title: 'Relative clauses with dessen and deren // dessen ve deren ile ilgi cümleleri // Odnosne rečenice s dessen i deren',
  exp: {
    en: `The genitive relative pronouns **dessen** and **deren** express possession: *whose*.

| antecedent | relative pronoun |
|---|---|
| masculine / neuter singular | **dessen** |
| feminine singular | **deren** |
| plural (all genders) | **deren** |

- *Der Maler, **dessen** Bilder hier hängen, lebt in Wien.* (the painter whose pictures …)
- *Das Museum, **dessen** Sammlung berühmt ist, …*
- *Die Künstlerin, **deren** Werke wir sehen, …*
- *Die Besucher, **deren** Taschen zu groß sind, …*

**Important**
1. dessen/deren refer back to the **owner** (the antecedent), not to the thing owned. *Der Maler, dessen **Frau** …* – dessen because *der Maler* is masculine, even though *Frau* is feminine.
2. The noun after dessen/deren takes **no article** and its adjective takes **strong endings**: *die Autorin, deren **neuer** Roman …*, *der Regisseur, mit dessen **neuem** Film …*
3. With prepositions, the preposition comes first: *die Stadt, **in deren** Zentrum das Museum liegt*; *der Künstler, **von dessen** Werken ich viel gelernt habe*.
4. The verb goes to the end, as in every relative clause.

Spoken German often avoids dessen/deren (*der Maler, von dem die Bilder sind*), but in writing they are standard.`,
    tr: `Genitif ilgi zamirleri **dessen** ve **deren** iyelik bildirir: Türkçedeki *-in … -i olan* yapısına karşılık gelir.

- eril / nötr tekil → **dessen**: *Der Maler, **dessen** Bilder hier hängen, lebt in Wien.* (Resimleri burada asılı olan ressam Viyana'da yaşıyor.)
- dişil tekil ve tüm çoğullar → **deren**: *Die Künstlerin, **deren** Werke wir sehen, …* (Eserlerini gördüğümüz sanatçı …)

**Önemli**
1. dessen/deren **sahibe** (öncül isme) göre seçilir, sahip olunan şeye göre değil: *Der Maler, dessen **Frau** …* (der Maler eril olduğu için dessen).
2. dessen/deren'den sonraki isim **artikel almaz**, sıfatı **güçlü çekim** alır: *die Autorin, deren **neuer** Roman …*
3. Edatla: edat önce gelir: *die Stadt, **in deren** Zentrum das Museum liegt* (müzenin merkezinde bulunduğu şehir).
4. Fiil, her ilgi cümlesinde olduğu gibi sona gider.

Konuşmada dessen/deren'den sık kaçınılır, ama yazı dilinde standarttır.`,
    bs: `Genitivne odnosne zamjenice **dessen** i **deren** izražavaju pripadnost: odgovaraju bosanskom *čiji, čija, čije*.

- muški / srednji rod jednine → **dessen**: *Der Maler, **dessen** Bilder hier hängen, lebt in Wien.* (Slikar čije slike ovdje vise živi u Beču.)
- ženski rod jednine i svi oblici množine → **deren**: *Die Künstlerin, **deren** Werke wir sehen, …* (Umjetnica čija djela vidimo …)

**Važno**
1. dessen/deren se biraju prema **vlasniku** (antecedentu), ne prema onome što se posjeduje – kao *čiji* u bosanskom: *Der Maler, dessen **Frau** …* (slikar čija žena …).
2. Imenica poslije dessen/deren **nema člana**, a pridjev ima **jaku deklinaciju**: *die Autorin, deren **neuer** Roman …*
3. S prijedlozima: prijedlog dolazi prvi: *die Stadt, **in deren** Zentrum das Museum liegt* (grad u čijem centru se nalazi muzej).
4. Glagol ide na kraj, kao u svakoj odnosnoj rečenici.

U govoru se dessen/deren često izbjegavaju, ali u pisanom jeziku su standard.`,
  },
  rules: [
    [t3('der/das … , dessen …'), 'masculine/neuter owner → dessen // eril/nötr sahip → dessen // vlasnik muškog/srednjeg roda → dessen',
     [['Der Regisseur, dessen Film gestern Premiere hatte, gibt heute ein Interview.', "The director whose film premiered yesterday is giving an interview today. // Filmi dün gösterime giren yönetmen bugün röportaj veriyor. // Režiser čiji je film jučer imao premijeru danas daje intervju."]]],
    [t3('die … , deren … (Sg. f / Pl.)'), 'feminine or plural owner → deren // dişil veya çoğul sahip → deren // vlasnik ženskog roda ili množina → deren',
     [['Die Musikerinnen, deren Konzert ausverkauft war, spielen eine Zusatzvorstellung.', "The musicians whose concert was sold out are playing an extra show. // Konseri tükenen müzisyenler ek bir gösteri yapıyor. // Muzičarke čiji je koncert bio rasprodan sviraju dodatnu predstavu."]]],
    [t3('Präposition + dessen/deren'), 'preposition first, noun without article // edat önce, isim artikelsiz // prijedlog prvi, imenica bez člana',
     [['Das ist die Galerie, in deren oberem Stock die Fotografien hängen.', "That is the gallery on whose upper floor the photographs hang. // Bu, üst katında fotoğrafların asılı olduğu galeri. // To je galerija na čijem gornjem spratu vise fotografije."]]],
  ],
  mist: [
    ['Der Maler, deren Frau Sängerin ist, …', 'Der Maler, dessen Frau Sängerin ist, …', 'Choose by the owner (der Maler), not by Frau. // Sahibe göre seçin (der Maler). // Birajte prema vlasniku (der Maler).'],
    ['die Autorin, deren der neue Roman …', 'die Autorin, deren neuer Roman …', 'No article after dessen/deren; strong adjective ending. // dessen/deren sonrası artikel yok. // Poslije dessen/deren nema člana.'],
  ],
  x: [
    C('case_selection', 'Das Museum, ___ Sammlung weltberühmt ist, liegt am Fluss.', ['dessen', 'deren', 'dem'], 0),
    C('case_selection', 'Die Sängerin, ___ Stimme alle begeistert, kommt aus Graz.', ['deren', 'dessen', 'der'], 0),
    Z('fill_blank', 'Der Schriftsteller, von ___ Romanen ich alle gelesen habe, kommt zur Lesung.', [['dessen', ['dessen', 'deren', 'denen']]]),
    I('sentence_transformation', 'Verbinden Sie mit „dessen/deren“: Ich kenne die Künstlerin. Ihre Bilder hängen im Rathaus.', ['Ich kenne die Künstlerin, deren Bilder im Rathaus hängen.']),
  ],
  rel: ['de-g-relative-clauses', 'de-g-relative-clauses-advanced', 'de-g-adjective-declension-full'],
},
];
