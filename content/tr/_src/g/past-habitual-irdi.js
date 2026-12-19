const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-past-habitual-irdi', level: 'A2', cat: 'verbs',
  t: 'Past habits: aorist + -DI (giderdim – I used to go) // Gewohnheiten in der Vergangenheit: Aorist + -DI (giderdim – ich ging immer) // Navike u prošlosti: aorist + -DI (giderdim – išao sam / znao sam ići)', tr: 'Geniş zamanın hikâyesi: -(A/I)rdI',
  e: {
    en: `## "I used to…"

To talk about habits and repeated actions in the past, take the **aorist** (*gider, okur, gelir, yapar*) and add the past copula **-DI** + person:

| aorist | + -DI |
|---|---|
| gid**er** | gider**dim**, gider**din**, gider**di**, gider**dik**, gider**diniz**, gider**lerdi** |
| oku**r** | okur**dum**, okur**dun**, okur**du** … |
| yap**ar** | yapar**dım**, yapar**dın**, yapar**dı** … |
| gel**ir** | gelir**dim** … |

The aorist forms you learned keep their irregularities: *ol → olurdu, al → alırdı, gel → gelirdi, bil → bilirdi, kal → kalırdı*.

### Negative: -mAzdI
> Eskiden kahve **içmezdim**. – I didn't use to drink coffee.
> Babam hiç televizyon **izlemezdi**. – My father never used to watch TV.

### Question
> Çocukken ne **yapardın?** – What did you use to do as a child?

### -ArdI vs. -IyordU vs. -DI
- **-ArdI**: general habit in the past – *Her yaz köye giderdik.* (We used to go to the village every summer.)
- **-IyordU**: an action in progress at a past moment – *Dün saat sekizde yemek yiyordum.*
- **-DI**: a single completed event – *1998'de köye gittik.*

Typical time words: **eskiden** (in the past), **o zamanlar** (back then), **çocukken** (as a child), **her yaz**, **genellikle**.`,
    de: `## „Früher habe ich immer …“

Für Gewohnheiten in der Vergangenheit: **Aorist** (*gider, okur, yapar, gelir*) + **-DI** + Person:
*giderdim, giderdin, giderdi, giderdik, giderdiniz, giderlerdi* · *okurdum, yapardım, gelirdim*.
Unregelmäßige Aoriste bleiben: *olurdu, alırdı, gelirdi, bilirdi, kalırdı*.

**Verneinung -mAzdI:** *Eskiden kahve içmezdim.* – Früher trank ich keinen Kaffee.
**Frage:** *Çocukken ne yapardın?* – Was hast du als Kind gemacht?

**-ArdI** = allgemeine Gewohnheit früher · **-IyordU** = Verlauf in der Vergangenheit · **-DI** = einmaliges Ereignis.
Zeitwörter: *eskiden, o zamanlar, çocukken, her yaz, genellikle*.`,
    bs: `## „Nekad sam…“ / „Znao sam…“

Za navike u prošlosti: **aorist** (*gider, okur, yapar, gelir*) + **-DI** + lice:
*giderdim, giderdin, giderdi, giderdik, giderdiniz, giderlerdi* · *okurdum, yapardım, gelirdim*.
Nepravilni aoristi ostaju: *olurdu, alırdı, gelirdi, bilirdi, kalırdı*.

**Odrično -mAzdI:** *Eskiden kahve içmezdim.* – Nekad nisam pio kafu.
**Pitanje:** *Çocukken ne yapardın?* – Šta si radio kao dijete?

Slično bosanskom „znao sam ići“ ili „išao bih (svako ljeto)“.

**-ArdI** = opća navika nekad · **-IyordU** = radnja u toku u prošlosti · **-DI** = jednokratan događaj.
Vremenske riječi: *eskiden, o zamanlar, çocukken, her yaz, genellikle*.`,
  },
  rules: [
    ['Form // Bildung // Tvorba', 'aorist + -DI + person; negative -mAzdI. // Aorist + -DI; Verneinung -mAzdI. // aorist + -DI; odrično -mAzdI.', [
      ['Dedem her sabah gazete okurdu.', 'My grandfather used to read the newspaper every morning. // Mein Opa las jeden Morgen Zeitung. // Djed je svako jutro čitao novine.'],
      ['Eskiden burada hiç araba olmazdı.', 'There never used to be any cars here. // Früher gab es hier nie Autos. // Nekad ovdje nikad nije bilo auta.'],
    ]],
    ['Habit vs. single event // Gewohnheit vs. Einzelereignis // Navika i jednokratan događaj', '-ArdI for habits, -DI for one time. // -ArdI für Gewohnheiten, -DI für einmal. // -ArdI za navike, -DI za jednom.', [
      ['Her yaz Ohri\'ye giderdik; bir yaz da İstanbul\'a gittik.', 'We used to go to Ohrid every summer; one summer we went to Istanbul. // Jeden Sommer fuhren wir nach Ohrid; einmal nach Istanbul. // Svako ljeto smo išli u Ohrid; jednog ljeta smo otišli u Istanbul.'],
    ]],
  ],
  mist: [
    ['Eskiden kahve içmiyordum.', 'Eskiden kahve içmezdim.', 'Negative habitual: -mAzdI. // Verneinung -mAzdI. // Odrično -mAzdI.'],
    ['Gelerdim.', 'Gelirdim.', 'gelmek has the aorist gelir. // Aorist gelir. // Aorist gelir.'],
    ['Alardı.', 'Alırdı.', 'almak has the aorist alır. // Aorist alır. // Aorist alır.'],
  ],
  x: [
    Z('affix_exercise', 'Çocukken her gün sokakta oyna___. · Annem bize masal anlat___. · Babam hiç sigara iç___.', ['rdım :: rdım,rdim,dım', 'ırdı :: ırdı,ardı,ıyor', 'mezdi :: mezdi,mazdı,miyordu']),
    C('tense_selection', 'As a child I ___ to my grandmother\'s every Sunday. // Als Kind … ich jeden Sonntag zu Oma. // Kao dijete … svake nedjelje kod nane.', ['giderdim', 'gittim', 'gideceğim'], 0),
    I('sentence_transformation', 'Make it a past habit: Her akşam yürüyüş yaparız. → Eskiden … // Als frühere Gewohnheit. // Kao navika u prošlosti.', 'Eskiden her akşam yürüyüş yapardık.'),
  ],
  rel: 'aorist past-continuous past-tense-di past-copula',
};
