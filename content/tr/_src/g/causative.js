const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-causative', level: 'B1', cat: 'verb-voice',
  t: 'The causative: yaptırmak, boyatmak, taşıtmak – having something done // Das Kausativ: etwas machen lassen // Kauzativ: dati nešto uraditi', tr: 'ettirgen çatı',
  e: {
    en: `## Causative: making or having someone do something

Turkish adds a suffix to the verb stem to say **someone else does the action for you** (*I have the wall painted*) or **you make someone do something** (*the teacher makes us write*).

| stem ends in | suffix | example |
|---|---|---|
| most consonants | **-DIr** | yap → yap**tır**mak (have done), öl → öl**dür**mek |
| a vowel | **-t** | boya → boya**t**mak (have painted), oku → oku**t**mak |
| -l / -r (many polysyllabic verbs) | **-t** | taşı → taşı**t**mak; otur → otur**t**mak; kısal → kısal**t**mak |
| some one-syllable verbs | **-Ir / -Ar** | iç → iç**ir**mek, düş → düş**ür**mek, çık → çık**ar**mak |
| a few irregulars | | gör → göstermek, gel → getirmek |

The causative verb is a normal verb: *boyatıyorum, yaptırdık, taşıtacağız, tamir ettirmek*. With **etmek**-verbs, the causative goes on etmek: *tamir et**tir**mek* (have repaired), *kontrol et**tir**mek*.

### Who does the work?
- The thing done is the **object** (accusative if definite): *Duvar**ı** boyattık.*
- The person who does it is in the **dative** (or with *-A*): *Duvarı **ustaya** boyattık.* – We had the craftsman paint the wall.
- If the original verb has no object (*gülmek*, *beklemek*), the person becomes the **accusative object**: *Beni güldürdün.* – You made me laugh. *Bizi bekletti.* – He kept us waiting.

### Double causative
Some verbs take two suffixes: *yap → yaptır → yaptırt-* (have someone get it done). You mostly need to recognise this.

### "Kendim yaptım" vs "yaptırdım"
- *Evi kendim boyadım.* – I painted the flat myself.
- *Evi boyattım.* – I had the flat painted.`,
    de: `## Kausativ: jemanden etwas tun lassen

Ein Suffix am Verbstamm zeigt, dass **jemand anderes die Handlung für dich ausführt** (*ich lasse die Wand streichen*) oder dass **du jemanden etwas tun lässt/machst**.

| Stamm endet auf | Suffix | Beispiel |
|---|---|---|
| meist Konsonant | **-DIr** | yap → yaptırmak |
| Vokal | **-t** | boya → boyatmak, oku → okutmak |
| -l / -r (mehrsilbig) | **-t** | otur → oturtmak |
| manche einsilbige Verben | **-Ir / -Ar** | iç → içirmek, çık → çıkarmak |
| unregelmäßig | | gör → göstermek, gel → getirmek |

Bei etmek-Verben: *tamir ettirmek* (reparieren lassen).

### Wer macht es?
- Das Objekt: *Duvarı boyattık.*
- Die ausführende Person im **Dativ**: *Duvarı ustaya boyattık.* – Wir ließen den Handwerker die Wand streichen.
- Verben ohne Objekt: Person im **Akkusativ**: *Beni güldürdün.* – Du hast mich zum Lachen gebracht.

### kendim yaptım vs. yaptırdım
*Evi kendim boyadım.* (selbst) – *Evi boyattım.* (streichen lassen)`,
    bs: `## Kauzativ: dati da neko nešto uradi / natjerati nekoga

Sufiks na glagolskoj osnovi pokazuje da **neko drugi radnju obavlja za tebe** (*dao sam okrečiti zid*) ili da **ti nekoga tjeraš da nešto uradi**.

| osnova se završava na | sufiks | primjer |
|---|---|---|
| većina suglasnika | **-DIr** | yap → yaptırmak |
| vokal | **-t** | boya → boyatmak, oku → okutmak |
| -l / -r (višesložni) | **-t** | otur → oturtmak |
| neki jednosložni glagoli | **-Ir / -Ar** | iç → içirmek, çık → çıkarmak |
| nepravilni | | gör → göstermek, gel → getirmek |

Kod glagola s etmek: *tamir ettirmek* (dati popraviti).

### Ko radi?
- Objekat: *Duvarı boyattık.*
- Vršilac u **dativu**: *Duvarı ustaya boyattık.* – Dali smo majstoru da okreči zid.
- Glagoli bez objekta: osoba u **akuzativu**: *Beni güldürdün.* – Nasmijao si me.

### kendim yaptım ili yaptırdım
*Evi kendim boyadım.* (sam) – *Evi boyattım.* (dao sam okrečiti)`,
  },
  rules: [
    ['-DIr after consonants // -DIr nach Konsonant // -DIr iza suglasnika', 'yaptırmak, kestirmek, değiştirtmek. // … // …', [
      ['Saçımı kısa kestirdim.', 'I had my hair cut short. // Ich habe mir die Haare kurz schneiden lassen. // Ošišao sam se kratko (dao sam kosu skratiti).'],
      ['Arabayı yıkattık.', 'We had the car washed. // Wir haben das Auto waschen lassen. // Dali smo oprati auto.'],
    ]],
    ['-t after vowels and -l/-r // -t nach Vokal und -l/-r // -t iza vokala i -l/-r', 'boyatmak, okutmak, taşıtmak, oturtmak. // … // …', [
      ['Eşyaları nakliyat firmasına taşıttık.', 'We had a removal company move our things. // Wir haben die Sachen von einer Umzugsfirma transportieren lassen. // Stvari nam je preselila firma za selidbe.'],
    ]],
    ['Doer in the dative // Ausführender im Dativ // Vršilac u dativu', 'X\'e Y\'yi yaptırmak. // X\'e Y\'yi yaptırmak. // X\'e Y\'yi yaptırmak.', [
      ['Musluğu tesisatçıya tamir ettirdim.', 'I had the plumber fix the tap. // Ich habe den Wasserhahn vom Installateur reparieren lassen. // Dao sam vodoinstalateru da popravi slavinu.'],
    ]],
  ],
  mist: [
    ['Evi boyadım (meaning: a painter did it)', 'Evi boyattım.', 'If someone else did it, use the causative. // Wenn jemand anderes es tat: Kausativ. // Ako je neko drugi uradio: kauzativ.'],
    ['Ustayı duvarı boyattım.', 'Ustaya duvarı boyattım.', 'The doer is dative when there is an object. // Ausführender im Dativ, wenn es ein Objekt gibt. // Vršilac je u dativu kad postoji objekat.'],
    ['tamir yaptırdım', 'tamir ettirdim', 'With etmek-verbs the causative goes on etmek. // Bei etmek-Verben: ettirmek. // Kod etmek-glagola: ettirmek.'],
  ],
  x: [
    Z('affix_exercise', 'Duvarı boya___ (I had it painted). · Kombiyi kontrol et___ (we had it checked). · Mektubu oku___ (I had it read).', ['ttım :: ttım,dım,dırdım', 'tirdik :: tirdik,tik,tırdık', 'ttum :: ttum,dum,turdum']),
    C('correct_sentence_selection', 'I had the plumber fix the tap. // Ich ließ den Installateur den Hahn reparieren. // Dao sam vodoinstalateru da popravi slavinu.', ['Musluğu tesisatçıya tamir ettirdim.', 'Musluğu tesisatçıyı tamir ettim.', 'Tesisatçı musluğu tamir ettirdim.'], 0),
    I('sentence_transformation', 'Make causative: Arabayı yıkadım. (someone else washed it) → … // Kausativ. // Kauzativ.', 'Arabayı yıkattım.'),
    M('word_matching', [['yapmak → yaptırmak', 'to do → to have done // tun → tun lassen // raditi → dati uraditi'], ['içmek → içirmek', 'to drink → to make drink // trinken → zu trinken geben // piti → napojiti'], ['görmek → göstermek', 'to see → to show // sehen → zeigen // vidjeti → pokazati'], ['beklemek → bekletmek', 'to wait → to keep waiting // warten → warten lassen // čekati → pustiti da čeka']]),
  ],
  rel: 'passive-voice reflexive-reciprocal',
};
