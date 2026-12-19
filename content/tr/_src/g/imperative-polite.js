const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-imperative-polite', level: 'A2', cat: 'verbs',
  t: 'Polite and formal imperatives: gidin, gidiniz, girmeyiniz // Höflicher und formeller Imperativ: gidin, gidiniz, girmeyiniz // Ljubazni i formalni imperativ: gidin, gidiniz, girmeyiniz', tr: 'Kibar emir',
  e: {
    en: `## Telling strangers what to do – politely

| level | form | example |
|---|---|---|
| friend (sen) | stem | *Düz git, sağa dön.* |
| polite (siz) | **-(y)In** | *Düz gid**in**, sağa dön**ün**.* |
| formal / signs | **-(y)InIz** | *Lütfen bekley**iniz**.* |
| negative polite | **-mAyIn** | *Bura**ya** park etme**yin**.* |
| negative formal | **-mAyInIz** | *Sigara içme**yiniz**.* |

### Giving directions (siz)
*Düz gidin. İkinci sokaktan sağa dönün. Karşıya geçin. Köprüyü geçin. Trafik ışıklarından sola sapın.*

Note the cases: *sağa / sola* (dative = direction), *ikinci sokaktan* (ablative = by way of), *köprüyü geçin* (accusative).

### Sound changes (as in A1)
*git → gidin, et → edin, ye → yiyin, de → deyin*.

### Softening a request further
- add **lütfen**: *Lütfen bekleyin.*
- use the aorist question: *Bekler misiniz?*
- use -(y)Abil-: *Bekleyebilir misiniz?*

### Signs
*İtiniz* (push) – *Çekiniz* (pull) – *Girmeyiniz* (no entry) – *Lütfen ayakkabılarınızı çıkarınız* (please take off your shoes).`,
    de: `## Fremden höflich sagen, was sie tun sollen

| Stufe | Form | Beispiel |
|---|---|---|
| Freund (sen) | Stamm | *Düz git, sağa dön.* |
| höflich (siz) | **-(y)In** | *Düz gidin, sağa dönün.* |
| formell / Schilder | **-(y)InIz** | *Lütfen bekleyiniz.* |
| verneint höflich | **-mAyIn** | *Buraya park etmeyin.* |
| verneint formell | **-mAyInIz** | *Sigara içmeyiniz.* |

### Wegbeschreibung (Sie-Form)
*Düz gidin. İkinci sokaktan sağa dönün. Karşıya geçin. Trafik ışıklarından sola sapın.*

Fälle beachten: *sağa / sola* (Dativ = Richtung), *ikinci sokaktan* (Ablativ = über/durch), *köprüyü geçin* (Akkusativ).

### Noch höflicher
*Lütfen bekleyin. – Bekler misiniz? – Bekleyebilir misiniz?*

### Schilder
*İtiniz* (Drücken), *Çekiniz* (Ziehen), *Girmeyiniz* (Kein Zutritt).`,
    bs: `## Ljubazno reći nepoznatima šta da rade

| nivo | oblik | primjer |
|---|---|---|
| prijatelj (sen) | osnova | *Düz git, sağa dön.* |
| ljubazno (siz) | **-(y)In** | *Düz gidin, sağa dönün.* |
| formalno / natpisi | **-(y)InIz** | *Lütfen bekleyiniz.* |
| odrično ljubazno | **-mAyIn** | *Buraya park etmeyin.* |
| odrično formalno | **-mAyInIz** | *Sigara içmeyiniz.* |

### Opis puta (Vi-oblik)
*Düz gidin.* (Idite pravo.) *İkinci sokaktan sağa dönün.* (Kod druge ulice skrenite desno.) *Karşıya geçin.* (Pređite na drugu stranu.)

Pazite na padeže: *sağa / sola* (dativ = smjer), *ikinci sokaktan* (ablativ = kroz/kod), *köprüyü geçin* (akuzativ).

### Još ljubaznije
*Lütfen bekleyin. – Bekler misiniz? – Bekleyebilir misiniz?*

### Natpisi
*İtiniz* (Gurni), *Çekiniz* (Povuci), *Girmeyiniz* (Zabranjen ulaz).`,
  },
  rules: [
    ['-(y)In and -(y)InIz // -(y)In und -(y)InIz // -(y)In i -(y)InIz', 'Four-way harmony; y after a vowel. // Vierfache Harmonie; y nach Vokal. // Četverostruka harmonija; y iza vokala.', [
      ['Lütfen kemerlerinizi bağlayınız.', 'Please fasten your seat belts. // Bitte schnallen Sie sich an. // Molimo, vežite pojaseve.'],
      ['Köprüyü geçin, sonra sola dönün.', 'Cross the bridge, then turn left. // Gehen Sie über die Brücke, dann links. // Pređite most, pa skrenite lijevo.'],
    ]],
    ['Negative // Verneinung // Odrično', '-mAyIn / -mAyInIz. // -mAyIn / -mAyInIz. // -mAyIn / -mAyInIz.', [
      ['Kapının önüne park etmeyin.', 'Don\'t park in front of the door. // Parken Sie nicht vor der Tür. // Ne parkirajte ispred vrata.'],
    ]],
  ],
  mist: [
    ['Gitin!', 'Gidin!', 't → d before a vowel. // t → d vor Vokal. // t → d ispred vokala.'],
    ['Sağda dönün.', 'Sağa dönün.', 'Direction = dative. // Richtung = Dativ. // Smjer = dativ.'],
    ['Beklemeyın!', 'Beklemeyin!', 'Harmony: e → -yin. // Harmonie: e → -yin. // Harmonija: e → -yin.'],
  ],
  x: [
    Z('affix_exercise', 'Düz git___. · Sola dön___. · Lütfen bekle___. · Buraya gir___.', ['in :: in,ın,iniz', 'ün :: ün,un,in', 'yiniz :: yiniz,iniz,yınız', 'meyin :: meyin,mayın,meyiniz']),
    C('appropriate_response', 'A stranger asks you the way. You say: // Ein Fremder fragt nach dem Weg. Du sagst: // Nepoznata osoba pita za put. Kažeš:', ['Düz gidin, sonra sağa dönün.', 'Düz git, sonra sağa dön, kanka.', 'Düz gidiyorsun.'], 0),
    I('translate_sentence', 'Translate (polite): Please don\'t smoke here. // Übersetze (höflich): Bitte rauchen Sie hier nicht. // Prevedi (ljubazno): Molim vas, ne pušite ovdje.', 'Lütfen burada sigara içmeyin.|Lütfen burada sigara içmeyiniz.|Burada sigara içmeyin, lütfen.'),
  ],
  rel: 'imperative polite-requests dative-case ablative-case spatial-nouns',
};
