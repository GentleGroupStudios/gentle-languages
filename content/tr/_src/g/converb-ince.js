const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-ince', level: 'B1', cat: 'converbs',
  t: 'The converb -(y)IncA: when, as soon as // Das Konverb -(y)IncA: wenn, sobald // Glagolski prilog -(y)IncA: kad, čim', tr: '-(y)ınca zarf-fiili',
  e: {
    en: `## -(y)IncA: "when / as soon as" (one event triggers the next)

**-(y)IncA** is attached to a verb stem and links two events: the first happens, and then (because of it) the second one happens. It follows four-way harmony: **-ınca, -ince, -unca, -ünce**; after a vowel **-yınca …**.

| verb | form | example |
|---|---|---|
| gel- | gel**ince** | Eve gel**ince** seni ararım. – When I get home I'll call you. |
| bit- | bit**ince** | Şarj bit**ince** telefon kapanıyor. – When the battery runs out the phone switches off. |
| oku- | oku**yunca** | Mesajı oku**yunca** güldüm. – When I read the message I laughed. |
| aç- | aç**ınca** | Uygulamayı aç**ınca** bir hata çıkıyor. – When I open the app an error appears. |

### No person, no tense
-(y)IncA has no personal ending and no tense: the main verb at the end decides both. *Gelince ararım* (future/habitual), *Gelince aradım* (past).
If the subjects differ, the first subject is simply stated: *Sen gel**ince** çıkarız.* – When you come, we'll leave.

### Negative
*-mAyIncA* = "when … doesn't / if … not": *Telefon açıl**mayınca** servise götürdüm.* – When the phone wouldn't switch on, I took it to the repair shop.

### -(y)IncAyA kadar = until
*Güncelleme bit**inceye kadar** bilgisayarı kapatmayın.* – Don't switch the computer off until the update has finished. (Also common: *-An kadar*: *bitene kadar*.)

### -(y)IncA vs. -DIğIndA
Both mean *when*. -(y)IncA stresses sequence/cause (*as soon as, once*); -DIğIndA is a neutral time clause with person marking (*geldiğimde*). In everyday speech they are often interchangeable.

### Fixed uses
*… deyince* – when one says …, speaking of …: *İstanbul deyince akla Boğaz gelir.* *… olunca* – when it comes to …`,
    de: `## -(y)IncA: „wenn / sobald“

**-(y)IncA** verbindet zwei Ereignisse: Das erste tritt ein, dann (dadurch) das zweite. Vierfache Harmonie: -ınca, -ince, -unca, -ünce; nach Vokal -yınca.

*Eve gelince seni ararım.* – Wenn ich nach Hause komme, rufe ich dich an.
*Şarj bitince telefon kapanıyor.* – Wenn der Akku leer ist, geht das Handy aus.

Kein Personal- und Zeitsuffix: Das Hauptverb bestimmt beides. Unterschiedliche Subjekte werden einfach genannt: *Sen gelince çıkarız.*

**Verneinung:** -mAyIncA: *Telefon açılmayınca servise götürdüm.* – Als das Handy nicht anging, …

**-(y)IncAyA kadar = bis:** *Güncelleme bitinceye kadar bilgisayarı kapatmayın.* (auch: *bitene kadar*)

-(y)IncA betont Abfolge/Ursache („sobald“); -DIğIndA ist ein neutraler Zeitsatz mit Person (*geldiğimde*).

Feste Wendung: *İstanbul deyince akla Boğaz gelir.* – Bei „Istanbul“ denkt man an den Bosporus.`,
    bs: `## -(y)IncA: „kad / čim“

**-(y)IncA** povezuje dva događaja: prvi se desi, a onda (zbog njega) drugi. Četverostruka harmonija: -ınca, -ince, -unca, -ünce; iza vokala -yınca.

*Eve gelince seni ararım.* – Kad dođem kući, nazvat ću te.
*Şarj bitince telefon kapanıyor.* – Kad se baterija isprazni, telefon se ugasi.

Nema nastavka za lice ni vrijeme: glavni glagol određuje oboje. Različiti subjekti se samo navedu: *Sen gelince çıkarız.*

**Negacija:** -mAyIncA: *Telefon açılmayınca servise götürdüm.* – Kad se telefon nije htio upaliti, …

**-(y)IncAyA kadar = dok ne:** *Güncelleme bitinceye kadar bilgisayarı kapatmayın.* (i: *bitene kadar*)

-(y)IncA naglašava slijed/uzrok („čim“); -DIğIndA je neutralna vremenska rečenica s licem (*geldiğimde*).

Ustaljeno: *İstanbul deyince akla Boğaz gelir.* – Kad se kaže „Istanbul“, pomisliš na Bosfor.`,
  },
  rules: [
    ['-(y)IncA: when / as soon as // wenn / sobald // kad / čim', 'Four-way harmony; -y- after vowels. // Vierfache Harmonie; -y- nach Vokal. // Četverostruka harmonija; -y- iza vokala.', [
      ['Toplantı bitince sana yazarım.', 'When the meeting ends I\'ll write to you. // Wenn das Meeting vorbei ist, schreibe ich dir. // Kad se sastanak završi, pisat ću ti.'],
      ['Haberi duyunca çok sevindim.', 'When I heard the news I was very happy. // Als ich die Nachricht hörte, freute ich mich sehr. // Kad sam čuo vijest, jako sam se obradovao.'],
    ]],
    ['Negative -mAyIncA // Verneint // Odrično', 'when … not / because … not // wenn … nicht // kad … ne', [
      ['İnternet çalışmayınca modemi yeniden başlattım.', 'When the internet didn\'t work, I restarted the modem. // Als das Internet nicht ging, startete ich das Modem neu. // Kad internet nije radio, ponovo sam pokrenuo modem.'],
    ]],
    ['-(y)IncAyA kadar: until // bis // dok ne', 'Formal; colloquially -An kadar. // Gehoben; umgangssprachlich -An kadar. // Formalno; kolokvijalno -An kadar.', [
      ['Işık yeşil oluncaya kadar bekleyin.', 'Wait until the light turns green. // Warten Sie, bis das Licht grün wird. // Čekajte dok svjetlo ne postane zeleno.'],
    ]],
  ],
  mist: [
    ['Eve gelincem seni ararım.', 'Eve gelince seni ararım.', 'No personal ending on -(y)IncA. // Keine Personalendung. // Bez nastavka za lice.'],
    ['Okuince', 'Okuyunca', 'Buffer -y- after a vowel. // Bindekonsonant -y-. // Glas -y- iza vokala.'],
    ['Şarj bitmeyince kadar', 'Şarj bitinceye kadar', '"until" is -(y)IncAyA kadar, positive verb. // „bis“ mit bejahtem Verb. // „dok ne“ s potvrdnim glagolom.'],
  ],
  x: [
    Z('affix_exercise', 'Eve gel___ ararım. · Mesajı oku___ güldüm. · Telefon açıl___ servise gittim (neg.).', ['ince :: ince,ınca,eyince', 'yunca :: yunca,unca,yınca', 'mayınca :: mayınca,ınca,mazsa']),
    C('correct_sentence_selection', 'As soon as the update finished, the phone restarted. // Sobald das Update fertig war, startete das Handy neu. // Čim je ažuriranje završilo, telefon se ponovo pokrenuo.', ['Güncelleme bitince telefon yeniden başladı.', 'Güncelleme bitincem telefon yeniden başladı.', 'Güncelleme bitti ince telefon yeniden başladı.'], 0),
    I('sentence_transformation', 'Combine with -(y)IncA: Şarj bitti. Telefon kapandı. → … // Verbinde. // Spoji.', 'Şarj bitince telefon kapandı.'),
    M('word_matching', [['gelince', 'when (he) comes // wenn er kommt // kad dođe'], ['gelmeyince', 'when (he) doesn\'t come // wenn er nicht kommt // kad ne dođe'], ['gelinceye kadar', 'until (he) comes // bis er kommt // dok ne dođe']]),
  ],
  rel: 'temporal-clauses converb-ken before-after-clauses',
};
