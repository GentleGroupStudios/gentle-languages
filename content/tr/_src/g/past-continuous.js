const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-past-continuous', level: 'A2', cat: 'verbs',
  t: 'Past continuous: -(I)yordu (geliyordum) // Verlaufsform der Vergangenheit: -(I)yordu (geliyordum) // Prošlo trajno vrijeme: -(I)yordu (geliyordum)', tr: 'Şimdiki zamanın hikâyesi: -(I)yordu',
  e: {
    en: `## "I was studying when the phone rang"

Take the present continuous **-(I)yor** and add the past copula **-DI** (always **-du**, because *yor* never changes):

| | gelmek | okumak |
|---|---|---|
| ben | gel**iyordum** | oku**yordum** |
| sen | gel**iyordun** | oku**yordun** |
| o | gel**iyordu** | oku**yordu** |
| biz | gel**iyorduk** | oku**yorduk** |
| siz | gel**iyordunuz** | oku**yordunuz** |
| onlar | gel**iyorlardı** | oku**yorlardı** |

Negative: *gel**miyordum***, *oku**muyordum***. Question: *geliyor **muydun**?*, *okuyor **muydunuz**?*

### When do we use it?
1. **An action in progress at a moment in the past** (often interrupted by a -DI action):
   > Ders **çalışıyordum**, telefon **çaldı**. – I was studying when the phone rang.
2. **Background description** in stories:
   > Yağmur **yağıyordu**, sokakta kimse **yoktu**. – It was raining; there was nobody in the street.
3. **Past plans or repeated actions** (sometimes like *used to*):
   > Lisede her gün otobüsle **gidiyordum**. – In high school I went by bus every day.

### -DI or -Iyordu?
- -DI = a complete, single event: *Saat yedide **kalktım**.*
- -Iyordu = in progress / background: *Saat yedide hâlâ **uyuyordum**.*`,
    de: `## „Ich lernte gerade, als das Telefon klingelte“

Präsens **-(I)yor** + Vergangenheitskopula **-DI** (immer **-du**):
*geliyordum, geliyordun, geliyordu, geliyorduk, geliyordunuz, geliyorlardı*.
Verneint: *gelmiyordum*. Frage: *geliyor muydun?*

### Gebrauch
1. **Eine Handlung, die in der Vergangenheit gerade ablief** (oft unterbrochen von -DI):
   > Ders çalışıyordum, telefon çaldı. – Ich lernte gerade, da klingelte das Telefon.
2. **Hintergrundbeschreibung** in Erzählungen:
   > Yağmur yağıyordu. – Es regnete.
3. **Wiederholte Handlungen** in der Vergangenheit:
   > Lisede her gün otobüsle gidiyordum.

### -DI oder -Iyordu?
-DI = abgeschlossenes Ereignis; -Iyordu = im Verlauf / Hintergrund. Das Deutsche hat keine eigene Form – man sagt „gerade“ oder „damals“.`,
    bs: `## „Učio sam kad je zazvonio telefon“

Sadašnje vrijeme **-(I)yor** + prošla kopula **-DI** (uvijek **-du**):
*geliyordum, geliyordun, geliyordu, geliyorduk, geliyordunuz, geliyorlardı*.
Odrično: *gelmiyordum*. Pitanje: *geliyor muydun?*

### Upotreba
1. **Radnja koja je trajala u prošlosti** (često prekinuta radnjom u -DI) – kao bosanski nesvršeni glagol:
   > Ders çalışıyordum, telefon çaldı. – Učio sam, (kad je) zazvonio telefon.
2. **Opis pozadine** u pričama:
   > Yağmur yağıyordu. – Padala je kiša.
3. **Ponavljane radnje** u prošlosti:
   > Lisede her gün otobüsle gidiyordum. – U srednjoj sam svaki dan išao autobusom.

### -DI ili -Iyordu?
-DI ≈ završen događaj; -Iyordu ≈ nesvršeni glagol (trajanje / pozadina).`,
  },
  rules: [
    ['Form // Bildung // Tvorba', 'stem + -(I)yor + -du + person; onlar: -(I)yorlardı. // Stamm + -(I)yor + -du + Person. // osnova + -(I)yor + -du + lice.', [
      ['Sen o saatte ne yapıyordun?', 'What were you doing at that time? // Was hast du um diese Zeit gemacht? // Šta si radio u to vrijeme?'],
      ['Çocuklar bahçede oynuyorlardı.', 'The children were playing in the garden. // Die Kinder spielten im Garten. // Djeca su se igrala u bašti.'],
    ]],
    ['Interrupted action // Unterbrochene Handlung // Prekinuta radnja', 'background -Iyordu + event -DI. // Hintergrund -Iyordu + Ereignis -DI. // pozadina -Iyordu + događaj -DI.', [
      ['Öğretmen konuşuyordu, birden zil çaldı.', 'The teacher was speaking when suddenly the bell rang. // Die Lehrerin sprach, plötzlich klingelte es. // Nastavnica je govorila, odjednom je zazvonilo zvono.'],
      ['Ben eve geldim, annem yemek yapıyordu.', 'I came home; my mother was cooking. // Ich kam nach Hause, meine Mutter kochte gerade. // Došao sam kući, mama je kuhala.'],
    ]],
  ],
  mist: [
    ['geliyordım', 'geliyordum', 'After yor always -du-. // Nach yor immer -du-. // Iza yor uvijek -du-.'],
    ['Telefon çalıyordu, ben cevap veriyordum.', 'Telefon çaldı, ben cevap verdim.', 'Single complete events use -DI. // Einzelne abgeschlossene Ereignisse mit -DI. // Pojedinačni završeni događaji s -DI.'],
    ['geliyor muydum mu?', 'geliyor muydum?', 'Only one mI. // Nur ein mI. // Samo jedno mI.'],
  ],
  x: [
    Z('affix_exercise', 'Dün akşam ben televizyon izl___. · Siz ne yap___? · Biz ders çalış___.', ['iyordum :: iyordum,iyordım,dim', 'ıyordunuz :: ıyordunuz,ıyordınız,tınız', 'ıyorduk :: ıyorduk,ıyordık,tık']),
    C('tense_selection', 'Ben kitap ___, kardeşim içeri girdi. // Ich las gerade ein Buch, als mein Bruder hereinkam. // Čitao sam knjigu kad je brat ušao.', ['okuyordum', 'okudum', 'okuyacağım'], 0),
    I('translate_sentence', 'Translate: It was snowing and we were drinking tea. // Übersetze: Es schneite und wir tranken Tee. // Prevedi: Padao je snijeg, a mi smo pili čaj.', 'Kar yağıyordu ve biz çay içiyorduk.|Kar yağıyordu, biz çay içiyorduk.|Kar yağıyordu ve çay içiyorduk.'),
  ],
  rel: 'present-continuous past-tense-di past-copula past-habitual-irdi',
};
