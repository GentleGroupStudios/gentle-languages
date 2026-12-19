const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-hypothetical-conditional', level: 'B1', cat: 'conditionals',
  t: 'Hypothetical and unreal conditions: param olsa gezerdim, erken çıksaydık kaçırmazdık // Hypothetische und irreale Bedingungen // Hipotetični i nestvarni uslovi', tr: 'Dilek-şart: -sA … -Ir(dI), -sAydI … -ArdI',
  e: {
    en: `## Three kinds of "if"

| type | condition | main clause | example |
|---|---|---|---|
| real / possible | aorist + **-sA** | any tense | Erken çık**arsan** treni yakal**arsın**. – If you leave early, you'll catch the train. |
| hypothetical (now / future) | bare stem + **-sA** | aorist (**-Ir**) or aorist + past (**-IrdI**) | Param **olsa** dünyayı gez**erdim**. – If I had money, I'd travel the world. |
| unreal past | stem + **-sAydI** | aorist + past (**-IrdI / -mAzdI**) | Erken çık**saydık** treni kaçır**mazdık**. – If we had left early, we wouldn't have missed the train. |

### 1. Hypothetical: -sA (without the aorist)
The suffix goes **directly on the verb stem**: *gel-se-m, gel-se-n, gel-se, gel-se-k, gel-se-niz, gel-se-ler*; negative *gel-me-se-m*. With nouns and adjectives use **olsa**: *zengin olsam, vaktim olsa, senin yerinde olsam*.

The main clause is usually **-IrdI** (*yapardım, gitmezdim*) – clearly unreal. In everyday speech the plain aorist (*gezerim*) is also used, especially when the situation still seems possible: *Vaktim olsa gelirim.* – If I had time (and maybe I will) I'd come.

- *Uçak bileti bu kadar pahalı olmasa ailemi daha sık ziyaret ederdim.* – If plane tickets weren't so expensive, I'd visit my family more often.
- *Senin yerinde olsam havayolunu arardım.* – If I were you, I'd call the airline.

### 2. Unreal past: -sAydI … -ArdI
For things that **did not happen**: stem + **-sAydI** + person ending: *gel-seydi-m, gel-seydi-n, gel-seydi, gel-seydi-k, gel-seydi-niz, gel-seler-di / gel-seydi-ler*. The main clause has aorist + past: *gelirdim, kaçırmazdık*.

- *Bagaja etiket taksaydın bavulu daha kolay bulurlardı.* – If you had put a label on your luggage, they'd have found the suitcase more easily.
- *Uçuş iptal edilmeseydi şimdi Saraybosna'daydık.* – If the flight hadn't been cancelled, we'd be in Sarajevo now.

### 3. Compare
| | |
|---|---|
| Vaktin **olursa** ara. | If you have time, call. (real) |
| Vaktin **olsa** arardın. | If you had time, you'd call. (hypothetical) |
| Vaktin **olsaydı** arardın. | If you had had time, you'd have called. (unreal past) |

### Extra: -sA as a soft suggestion
A question with -sA alone is a polite suggestion: *Biraz dinlen**sen**?* – Why don't you rest a bit? *Bir de diğer kapıya bak**sak**?* – Shall we check the other gate too?
`,
    de: `## Drei Arten von „wenn“

| Typ | Bedingung | Hauptsatz | Beispiel |
|---|---|---|---|
| real | Aorist + **-sA** | beliebig | Erken çık**arsan** treni yakal**arsın**. |
| hypothetisch (jetzt/Zukunft) | Stamm + **-sA** | **-Ir** oder **-IrdI** | Param **olsa** dünyayı gez**erdim**. – Wenn ich Geld hätte, würde ich die Welt bereisen. |
| irreal (Vergangenheit) | Stamm + **-sAydI** | **-IrdI / -mAzdI** | Erken çık**saydık** treni kaçır**mazdık**. – Wären wir früher losgegangen, hätten wir den Zug nicht verpasst. |

- **-sA** kommt direkt an den Stamm: *gelsem, gelsen, gelse, gelsek, gelseniz, gelseler*; verneint *gelmesem*. Bei Nomen: *zengin olsam, senin yerinde olsam* (an deiner Stelle).
- Hauptsatz meist **-IrdI** (*yapardım*); umgangssprachlich auch Aorist (*gelirim*), wenn es noch möglich scheint.
- **-sAydI**: *gelseydim, gelseydin, gelseydi, gelseydik, gelseydiniz, gelselerdi* – für Dinge, die nicht passiert sind.
- Vergleich: *Vaktin olursa ara* (real) – *olsa arardın* (hypothetisch) – *olsaydı arardın* (irreal Vergangenheit).
- **-sA** als Frage = höflicher Vorschlag: *Biraz dinlensen?* – Wie wäre es, wenn du dich ausruhst?`,
    bs: `## Tri vrste „ako“

| tip | uslov | glavna rečenica | primjer |
|---|---|---|---|
| stvarni | aorist + **-sA** | bilo koje vrijeme | Erken çık**arsan** treni yakal**arsın**. |
| hipotetični (sad/budućnost) | osnova + **-sA** | **-Ir** ili **-IrdI** | Param **olsa** dünyayı gez**erdim**. – Da imam novca, putovao bih svijetom. |
| nestvarni u prošlosti | osnova + **-sAydI** | **-IrdI / -mAzdI** | Erken çık**saydık** treni kaçır**mazdık**. – Da smo ranije krenuli, ne bismo propustili voz. |

- **-sA** ide direktno na osnovu: *gelsem, gelsen, gelse, gelsek, gelseniz, gelseler*; odrično *gelmesem*. Uz imenice: *zengin olsam, senin yerinde olsam* (da sam na tvom mjestu).
- Glavna rečenica obično **-IrdI** (*yapardım*); u govoru i aorist (*gelirim*) kad se čini još mogućim.
- **-sAydI**: *gelseydim, gelseydin, gelseydi, gelseydik, gelseydiniz, gelselerdi* – za ono što se nije desilo.
- Poređenje: *Vaktin olursa ara* (stvarno) – *olsa arardın* (hipotetično) – *olsaydı arardın* (nestvarna prošlost).
- **-sA** u pitanju = ljubazan prijedlog: *Biraz dinlensen?* – Što se malo ne odmoriš?`,
  },
  rules: [
    ['Hypothetical: stem + -sA … -IrdI // Hypothetisch // Hipotetično', 'gelsem, olsa, senin yerinde olsam … yapardım', [
      ['Vaktim olsa seninle gelirdim.', 'If I had time, I\'d come with you. // Wenn ich Zeit hätte, käme ich mit. // Da imam vremena, došao bih s tobom.'],
      ['Senin yerinde olsam bilet değiştirirdim.', 'If I were you, I\'d change the ticket. // An deiner Stelle würde ich das Ticket umbuchen. // Da sam na tvom mjestu, promijenio bih kartu.'],
    ]],
    ['Unreal past: -sAydI … -IrdI // Irreale Vergangenheit // Nestvarna prošlost', 'gelseydim … gelirdim / gelmezdim', [
      ['Taksiye binseydik uçağa yetişirdik.', 'If we had taken a taxi, we would have made the plane. // Hätten wir ein Taxi genommen, hätten wir den Flug erreicht. // Da smo uzeli taksi, stigli bismo na avion.'],
      ['Haber verseydin seni havalimanında karşılardım.', 'If you had let me know, I\'d have met you at the airport. // Hättest du Bescheid gesagt, hätte ich dich abgeholt. // Da si mi javio, dočekao bih te na aerodromu.'],
    ]],
    ['-sA as a suggestion // -sA als Vorschlag // -sA kao prijedlog', 'Biraz dinlensen? Bir sorsak?', [
      ['Danışmaya bir sorsak?', 'Shall we ask at the information desk? // Sollen wir an der Info fragen? // Da pitamo na informacijama?'],
    ]],
  ],
  mist: [
    ['Param olursa dünyayı gezerdim.', 'Param olsa dünyayı gezerdim.', 'Hypothetical condition: -sA on the stem (olsa), not the aorist (olursa). // Hypothetisch: olsa, nicht olursa. // Hipotetično: olsa, ne olursa.'],
    ['Erken çıksaydık treni kaçırmayacaktık.', 'Erken çıksaydık treni kaçırmazdık.', 'Unreal past main clause: -mAzdI / -IrdI. // Hauptsatz: -mAzdI. // Glavna rečenica: -mAzdI.'],
    ['Senin yerinde olsaydım şimdi arardım.', 'Senin yerinde olsam şimdi arardım.', 'For a present situation use -sA, not -sAydI. // Für die Gegenwart -sA. // Za sadašnjost -sA.'],
  ],
  x: [
    C('tense_selection', 'Param ___ yeni bir araba alırdım.', ['olsa', 'olursa', 'olacak'], 0, { x: 'Hypothetical: stem + -sA. // Hypothetisch: Stamm + -sA. // Hipotetično: osnova + -sA.' }),
    Z('verb_conjugation', 'Erken (çıkmak) ___ treni kaçırmazdık. · O zaman bilseydim sana (söylemek) ___ .', ['çıksaydık :: çıksaydık,çıkarsak,çıksak', 'söylerdim :: söylerdim,söyleyeceğim,söylüyorum'], 'If we had left early, we wouldn\'t have missed the train. · If I had known then, I would have told you. // Wären wir früher los, hätten wir den Zug nicht verpasst. · Hätte ich es gewusst, hätte ich es dir gesagt. // Da smo ranije krenuli, ne bismo propustili voz. · Da sam tada znao, rekao bih ti.'),
    I('sentence_transformation', 'Make it unreal past: Vaktim olsa gelirdim. → // Mach daraus irreale Vergangenheit. // Pretvori u nestvarnu prošlost.', 'Vaktim olsaydı gelirdim.'),
    M('word_matching', [['Vaktin olursa ara.', 'real // real // stvarno'], ['Vaktin olsa arardın.', 'hypothetical // hypothetisch // hipotetično'], ['Vaktin olsaydı arardın.', 'unreal past // irreal Vergangenheit // nestvarna prošlost']]),
  ],
  rel: 'conditional-se conditional-ise wish-keske aorist',
};
