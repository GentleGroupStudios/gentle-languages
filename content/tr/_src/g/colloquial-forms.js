const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-colloquial-forms', level: 'B1', cat: 'register',
  t: 'Spoken Turkish: napıyosun, gelcem, bi; particles ya, işte, hani, be // Gesprochenes Türkisch // Govorni turski', tr: 'konuşma dili',
  e: {
    en: `## Spoken (colloquial) Turkish

In everyday speech and in chat messages, many forms are shortened. You should **understand** them; use them only with friends, never in formal writing.

### 1. Shortened forms
| written | spoken / chat | meaning |
|---|---|---|
| Ne yapıyorsun? | **Napıyosun?** | What are you doing? |
| Ne haber? | **Naber?** | What's up? |
| Ne oldu? | **Noldu?** | What happened? |
| geliyor, biliyor musun | **geliyo, biliyo musun** | -Iyor → -Iyo |
| geleceğim, yapacağım | **gelcem, yapcam** (also *gelicem*) | future shortened |
| bir | **bi** | a, one / just |
| değil mi? | **di mi?** | isn't it? |
- **bi** also softens a request: *Bi bakar mısın?* – Could you just have a look?
- -Iyor in the 1st person is often *-Iyom* in some regions (*geliyom*), but *geliyorum* is understood everywhere.

### 2. Chat abbreviations
*slm* (selam), *nbr* (naber), *tmm* (tamam), *tşk / tşkler* (teşekkürler), *kib* (kendine iyi bak), *mrb* (merhaba), *bnm* (benim), *sn* (sen, also Sayın in formal lists!).

### 3. Particles that give colour
| particle | function | example |
|---|---|---|
| **ya** | emphasis, softening, reproach | *Gel **ya**!* – Oh come on! *Yok **ya**!* – No way! |
| **ki** (end) | emphasis, doubt | *Bilmem **ki**.* – I don't really know. |
| **işte** | "there you go, well, you see" | ***İşte** böyle oldu.* – That's how it happened. |
| **hani** | "you know", "remember", "where is?" | ***Hani** sana söylemiştim **ya**!* – Remember, I told you! *Hani çay?* – So where's the tea? |
| **be** | "hey, man" (strong, familiar) | *Yapma **be**!* – Don't, man! |
| **yahu** | surprise, impatience | *Ne oluyor **yahu**?* – What on earth is going on? |
| **falan** | "and so on, or something" | *Çay falan içtik.* – We had tea and stuff. |
| **şey** | "um, thingy" | ***Şey**… nasıl desem…* – Um… how shall I put it… |

**Register warning:** *be* and *yahu* can sound rude to strangers or older people. Words like *lan* are vulgar and should be avoided.`,
    de: `## Gesprochenes Türkisch

Im Alltag und in Chats wird viel verkürzt. Verstehen ja – benutzen nur unter Freunden, nie in formellen Texten.

**Kurzformen:** *Napıyosun?* (= Ne yapıyorsun?), *Naber?* (= Ne haber?), *Noldu?* (= Ne oldu?), *geliyo* (= geliyor), *gelcem* (= geleceğim), *bi* (= bir; auch abmildernd: *Bi bakar mısın?*), *di mi?* (= değil mi?).

**Chat:** slm, nbr, tmm, tşk, kib (kendine iyi bak), mrb.

**Partikeln:** **ya** (Betonung, Vorwurf: *Gel ya!*), **ki** (*Bilmem ki*), **işte** (*İşte böyle oldu*), **hani** („weißt du noch“, „wo ist …?“: *Hani sana söylemiştim ya!*, *Hani çay?*), **be** (*Yapma be!* – vertraut, kann grob wirken), **yahu** (Ungeduld), **falan** („und so“), **şey** („äh“).

Vorsicht: *be* und *yahu* wirken gegenüber Fremden/Älteren unhöflich; *lan* ist vulgär.`,
    bs: `## Govorni turski

U svakodnevnom govoru i porukama mnogo toga se skraćuje. Treba razumjeti – koristiti samo s prijateljima, nikad u formalnom pisanju.

**Skraćeni oblici:** *Napıyosun?* (= Ne yapıyorsun?), *Naber?* (= Ne haber?), *Noldu?* (= Ne oldu?), *geliyo* (= geliyor), *gelcem* (= geleceğim), *bi* (= bir; i ublažava: *Bi bakar mısın?*), *di mi?* (= değil mi?).

**Chat:** slm, nbr, tmm, tşk, kib (kendine iyi bak), mrb.

**Čestice:** **ya** (naglasak, prijekor: *Gel ya!*), **ki** (*Bilmem ki*), **işte** (*İşte böyle oldu* – eto tako), **hani** („sjećaš se“, „gdje je …?“: *Hani sana söylemiştim ya!*, *Hani çay?*), **be** (*Yapma be!* – familijarno, može zvučati grubo), **yahu** (nestrpljenje), **falan** („i tako to“), **şey** („ovaj…“).

Oprez: *be* i *yahu* prema strancima/starijima zvuče nepristojno; *lan* je vulgarno.`,
  },
  rules: [
    ['Spoken short forms // Kurzformen // Skraćeni oblici', 'napıyosun, naber, noldu, gelcem, bi, di mi', [
      ['Akşam napıyosun? Bi kahve içelim mi?', 'What are you doing tonight? Shall we have a coffee? // Was machst du heute Abend? Trinken wir einen Kaffee? // Šta radiš večeras? Hoćemo li na kafu?'],
      ['Tamam, yarın gelcem, söz.', 'OK, I\'ll come tomorrow, promise. // Okay, ich komme morgen, versprochen. // Dobro, doći ću sutra, obećavam.'],
    ]],
    ['Particles: ya, işte, hani, be // Partikeln // Čestice', 'ya, ki, işte, hani, be, yahu', [
      ['Hani bana kitap getirecektin?', 'So where\'s the book you were going to bring me? // Wo ist denn das Buch, das du mir bringen wolltest? // Pa gdje je knjiga koju si mi trebao donijeti?'],
      ['İşte böyle, her şey bir anda oldu.', 'Well, that\'s how it was – everything happened in a flash. // Tja, so war es, alles ging ganz schnell. // Eto tako, sve se desilo u trenu.'],
    ]],
  ],
  mist: [
    ['(in a job application) Size yazıyom çünkü işi istiyom.', 'Size yazıyorum, çünkü bu işe başvurmak istiyorum.', 'No colloquial forms in formal writing. // Keine Umgangsformen im Formellen. // Bez kolokvijalnih oblika u formalnom.'],
    ['Napiyorsun?', 'Napıyosun? / Ne yapıyorsun?', 'Either the full form or the spoken one, not a mix. // Ganz oder kurz, nicht gemischt. // Ili puni ili kratki oblik.'],
    ['(to your grandma\'s friend) Yapma be!', 'Yapmayın lütfen! / Aman, öyle demeyin!', 'be is too familiar for elders. // be ist zu vertraut. // be je previše familijarno.'],
  ],
  x: [
    M('word_matching', [['Napıyosun?', 'Ne yapıyorsun?'], ['Noldu?', 'Ne oldu?'], ['gelcem', 'geleceğim'], ['di mi?', 'değil mi?'], ['tmm', 'tamam']]),
    I('sentence_transformation', 'Write in standard form: Yarın napcaz? → … // Schreib in Standardform. // Napiši standardno.', 'Yarın ne yapacağız?'),
    Z('fill_blank', '___ sana söylemiştim ya, o çok tembel! · ___ böyle oldu, şimdi ne yapalım?', ['Hani :: Hani,İşte,Be', 'İşte :: İşte,Hani,Ki']),
    K('word_categorization', [['OK with friends // unter Freunden okay // u redu s prijateljima', ['Naber kanka?', 'Gel ya!', 'Bi bakar mısın?']], ['formal // förmlich // formalno', ['Nasılsınız?', 'Bakabilir misiniz?', 'Lütfen gelir misiniz?']]]),
    C('appropriate_response', 'Your friend texts "nbr?" What does it mean? // Was bedeutet „nbr?“? // Šta znači „nbr?“?', ['Naber? (What\'s up?)', 'Nerede? (Where?)', 'Numara? (Number?)'], 0),
  ],
  rel: 'formal-register address-forms ki-conjunction',
};
