const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-passive-voice', level: 'B1', cat: 'voice',
  t: 'The passive: -Il, -In, -nIl (açıldı, yapılır, okunur) // Das Passiv: -Il, -In, -nIl (açıldı, yapılır, okunur) // Pasiv: -Il, -In, -nIl (açıldı, yapılır, okunur)', tr: 'Edilgen çatı',
  e: {
    en: `## The passive

The passive suffix goes **directly on the verb stem**, before any tense or person suffix.

| stem ends in | suffix | examples |
|---|---|---|
| a consonant (not l) | **-Il** | aç → aç**ıl**, yap → yap**ıl**, gönder → gönder**il**, kur → kur**ul** |
| **l** | **-In** | al → al**ın**, bil → bil**in**, bul → bul**un** |
| a vowel | **-n** | oku → oku**n**, ye → ye**n**, söyle → söyle**n**, bekle → bekle**n** |

Then add any tense: *açıldı, açılıyor, açılacak, açılır, açılmış*; negative *açılmadı*; with ability *açılabilir*.

- *Hesabınız **açıldı**.* – Your account has been opened.
- *Kartınız üç gün içinde **gönderilecek**.* – Your card will be sent within three days.
- *Bu formda büyük harf **kullanılır**.* – Capital letters are used on this form.

### etmek / olmak verbs
Compound verbs with **etmek** use **edilmek**: *iptal etmek → iptal edilmek, bloke etmek → bloke edilmek, kabul etmek → kabul edilmek*. Verbs with **yapmak** use **yapılmak**: *ödeme yapılmak*.

### The agent: tarafından
*Kartınız banka **tarafından** bloke edildi.* – Your card was blocked by the bank. Often the agent is simply left out – that is the point of the passive.

### Impersonal passive
Intransitive verbs can be passivised too, meaning "one / people": *Burada sigara içilmez.* – Smoking is not allowed here. *Bankaya nasıl gidilir?* – How does one get to the bank? Recipes and instructions use the impersonal passive constantly: *Soğan doğranır.*

### Don't confuse
-In is also the reflexive suffix (*yıkanmak* = to wash oneself). Context decides: *Araba yıkandı* (the car was washed), *Ali yıkandı* (Ali washed himself / had a wash).`,
    de: `## Das Passiv

Die Passivendung steht **direkt am Verbstamm**, vor Zeit- und Personalendungen.

| Stamm endet auf | Endung | Beispiele |
|---|---|---|
| Konsonant (außer l) | **-Il** | açıl, yapıl, gönderil, kurul |
| **l** | **-In** | alın, bilin, bulun |
| Vokal | **-n** | okun, yen, söylen, beklen |

Danach jede Zeit: *açıldı, açılıyor, açılacak, açılır, açılmış*; Verneinung *açılmadı*.

- *Hesabınız açıldı.* – Ihr Konto wurde eröffnet.
- *Kartınız üç gün içinde gönderilecek.* – Ihre Karte wird innerhalb von drei Tagen verschickt.

### etmek-Verben
*iptal etmek → iptal edilmek, bloke etmek → bloke edilmek.*

### Der Handelnde: tarafından
*Kartınız banka tarafından bloke edildi.* – Ihre Karte wurde von der Bank gesperrt.

### Unpersönliches Passiv
Auch intransitive Verben: *Burada sigara içilmez.* – Hier wird nicht geraucht. *Bankaya nasıl gidilir?* – Wie kommt man zur Bank? Typisch für Rezepte: *Soğan doğranır.*

-In ist auch die Reflexivendung (*yıkanmak* = sich waschen) – der Kontext entscheidet.`,
    bs: `## Pasiv

Nastavak za pasiv dolazi **odmah na osnovu glagola**, prije nastavaka za vrijeme i lice.

| osnova završava na | nastavak | primjeri |
|---|---|---|
| suglasnik (osim l) | **-Il** | açıl, yapıl, gönderil, kurul |
| **l** | **-In** | alın, bilin, bulun |
| vokal | **-n** | okun, yen, söylen, beklen |

Zatim bilo koje vrijeme: *açıldı, açılıyor, açılacak, açılır, açılmış*; negacija *açılmadı*.

- *Hesabınız açıldı.* – Vaš račun je otvoren.
- *Kartınız üç gün içinde gönderilecek.* – Kartica će vam biti poslana u roku od tri dana.

### Glagoli s etmek
*iptal etmek → iptal edilmek, bloke etmek → bloke edilmek.*

### Vršilac radnje: tarafından
*Kartınız banka tarafından bloke edildi.* – Kartica vam je blokirana od strane banke. Bosanski često koristi *se*-konstrukciju: *Kartica se blokirala / je blokirana.*

### Bezlični pasiv
I neprelazni glagoli: *Burada sigara içilmez.* – Ovdje se ne puši. *Bankaya nasıl gidilir?* – Kako se ide do banke? Tipično za recepte: *Soğan doğranır.* – Luk se sitno isječe.

-In je i povratni nastavak (*yıkanmak* = oprati se) – odlučuje kontekst.`,
  },
  rules: [
    ['-Il / -In / -n', 'Consonant → -Il; l → -In; vowel → -n. // Konsonant → -Il; l → -In; Vokal → -n. // Suglasnik → -Il; l → -In; vokal → -n.', [
      ['Banka saat dokuzda açılır.', 'The bank opens (is opened) at nine. // Die Bank öffnet um neun. // Banka se otvara u devet.'],
      ['Para hesabınızdan alındı.', 'The money was taken from your account. // Das Geld wurde von Ihrem Konto abgebucht. // Novac je skinut s vašeg računa.'],
      ['Bu kitap çok okunuyor.', 'This book is read a lot. // Dieses Buch wird viel gelesen. // Ova knjiga se mnogo čita.'],
    ]],
    ['etmek → edilmek', 'iptal edildi, kabul edildi, bloke edildi, teslim edildi. // iptal edildi, kabul edildi … // iptal edildi, kabul edildi …', [
      ['Başvurunuz kabul edildi.', 'Your application has been accepted. // Ihr Antrag wurde angenommen. // Vaš zahtjev je prihvaćen.'],
    ]],
    ['Impersonal passive // Unpersönliches Passiv // Bezlični pasiv', 'One / people do …: Burada nasıl yaşanır? Oraya otobüsle gidilir. // Man …: Oraya otobüsle gidilir. // Ide se …, živi se …: Oraya otobüsle gidilir.', [
      ['Bayramda büyüklerin eli öpülür.', 'At bayram one kisses the hands of the elders. // An Bayram küsst man den Älteren die Hand. // Za bajram se ljubi ruka starijima.'],
    ]],
  ],
  mist: [
    ['Kart alıldı.', 'Kart alındı.', 'Stems in l take -In. // Stämme auf l: -In. // Osnove na l: -In.'],
    ['Hesap açtı. (meaning "was opened")', 'Hesap açıldı.', 'The passive suffix is needed. // Die Passivendung fehlt. // Nedostaje nastavak za pasiv.'],
    ['İptal etildi.', 'İptal edildi.', 'etmek → edilmek (t → d). // etmek → edilmek. // etmek → edilmek.'],
  ],
  x: [
    Z('affix_exercise', 'Kart gönder___di. · Para al___dı. · Form doldur___du. · Mektup oku___du.', ['il :: il,in,n', 'ın :: ın,ıl,n', 'ul :: ul,un,n', 'n :: n,il,ın']),
    C('correct_sentence_selection', 'The meeting was cancelled. // Die Besprechung wurde abgesagt. // Sastanak je otkazan.', ['Toplantı iptal edildi.', 'Toplantı iptal etildi.', 'Toplantı iptal etti.'], 0),
    I('sentence_transformation', 'Passive: Banka hesabımı açtı. → Hesabım … // Ins Passiv. // U pasiv.', 'Hesabım açıldı.|Hesabım banka tarafından açıldı.'),
    M('word_matching', [['yapmak', 'yapılmak'], ['almak', 'alınmak'], ['okumak', 'okunmak'], ['iptal etmek', 'iptal edilmek']]),
  ],
  rel: 'causative reflexive-reciprocal aorist',
};
