const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-conditional-formal', level: 'C1', cat: 'syntax',
  t: 'Formal conditionals: takdirde, hâlinde, şartıyla, aksi hâlde, meğerki, yeter ki // Formelle Bedingungssätze // Formalne pogodbene rečenice', tr: 'Resmî şart yapıları',
  e: {
    en: `## Beyond -sA
Everyday Turkish uses **-sA** (*gelirsen*). Contracts, regulations, reports and careful speech prefer explicit, nominal condition markers:

| marker | meaning | register | example |
|---|---|---|---|
| **-DIğI takdirde** | in the event that | legal | *Kira ödenmediği takdirde …* |
| **-mAsI hâlinde / durumunda** | in case of | formal | *Arıza olması hâlinde …* |
| **-mAk şartıyla / kaydıyla** | on condition that / provided that | formal | *Önceden haber vermek şartıyla …* |
| **-DIğI sürece** | as long as | neutral | *Kurallara uyduğunuz sürece …* |
| **-mAdIkçA** | unless / as long as not | neutral–formal | *Yazılı izin alınmadıkça …* |
| **şayet … -sA** | if (formal) | formal | *Şayet ödeme gecikirse …* |
| **aksi hâlde / aksi takdirde** | otherwise | formal | *Aksi hâlde sözleşme sona erer.* |
| **meğerki … -sIn / -mIş olsun** | unless (literary/old) | literary | *Meğerki taraflar aksini kararlaştırmış olsun.* |
| **yeter ki … -sIn / -sA** | as long as, provided only that | spoken–neutral | *Yeter ki sağlık olsun.* |
| **olur da … -sA** | if by any chance | spoken | *Olur da gecikirsem, beni bekleme.* |
| **-sA bile / -sA dahi** | even if | neutral / formal | *Gecikse dahi …* |

## Notes
- **takdirde / hâlinde** need a nominalised verb: *-DIğI takdirde*, *-mAsI hâlinde*; the subject takes the genitive when expressed: *kiracının ödeme yapmaması hâlinde*.
- **şartıyla / kaydıyla** attach to the short infinitive *-mAk*; subject usually = main-clause subject.
- **-mAdIkçA** is already negative in meaning: *Yazılı izin alınmadıkça* = unless written permission is obtained.
- **meğerki** sounds old-fashioned; you will read it in older laws and literature, rarely write it.
- **yeter ki** is warm and colloquial: *Sen iste, yeter ki!*`,
    de: `## Jenseits von -sA
In Verträgen und Vorschriften: **-DIğI takdirde** (im Falle), **-mAsI hâlinde/durumunda** (bei), **-mAk şartıyla/kaydıyla** (unter der Bedingung), **-DIğI sürece** (solange), **-mAdIkçA** (sofern nicht), **şayet … -sA** (falls, formell), **aksi hâlde/takdirde** (andernfalls), **meğerki … -sIn** (es sei denn, veraltet), **yeter ki** (Hauptsache, umgangssprachlich), **olur da … -sA** (falls zufällig), **-sA bile/dahi** (selbst wenn).
Hinweise: takdirde/hâlinde verlangen Nominalisierung (Subjekt im Genitiv); şartıyla/kaydıyla an -mAk; -mAdIkçA ist schon negativ; meğerki altmodisch.`,
    bs: `## Više od -sA
U ugovorima i propisima: **-DIğI takdirde** (u slučaju da), **-mAsI hâlinde/durumunda** (u slučaju), **-mAk şartıyla/kaydıyla** (pod uslovom), **-DIğI sürece** (dok god), **-mAdIkçA** (osim ako), **şayet … -sA** (ako, formalno), **aksi hâlde/takdirde** (u suprotnom), **meğerki … -sIn** (osim ako, zastarjelo), **yeter ki** (samo da, kolokvijalno), **olur da … -sA** (ako slučajno), **-sA bile/dahi** (čak i ako).
Napomene: takdirde/hâlinde traže nominalizaciju (subjekt u genitivu); şartıyla/kaydıyla uz -mAk; -mAdIkçA je već negativno; meğerki je zastarjelo.`,
  },
  rules: [
    ['Nominal condition // Nominale Bedingung // Nominalni uslov', '(X-In) V-mAsI hâlinde / V-DIğI takdirde', [
      ['Kiracının iki ay üst üste ödeme yapmaması hâlinde sözleşme feshedilebilir.', 'If the tenant fails to pay for two consecutive months, the contract may be terminated. // Zahlt der Mieter zwei Monate nicht … // Ako zakupac dva mjeseca zaredom ne plati, ugovor se može raskinuti.'],
    ]],
    ['Unless // Sofern nicht // Osim ako', 'V-mAdIkçA', [
      ['Yazılı izin alınmadıkça daire başkasına kiralanamaz.', 'Unless written permission is obtained, the flat may not be sublet. // Ohne schriftliche Erlaubnis … // Bez pismene dozvole stan se ne može izdati drugome.'],
    ]],
    ['As long as (spoken) // Hauptsache // Samo da', 'yeter ki … -sIn', [
      ['Ne iş olursa yaparım, yeter ki ailem rahat etsin.', 'I\'ll do any job, as long as my family is comfortable. // Hauptsache, meiner Familie geht es gut. // Radit ću bilo kakav posao, samo da mojoj porodici bude dobro.'],
    ]],
  ],
  mist: [
    ['Kiracı ödeme yapmaz hâlinde …', 'Kiracının ödeme yapmaması hâlinde …', 'hâlinde needs -mAsI (+ genitive subject). // hâlinde braucht -mAsI. // hâlinde traži -mAsI.'],
    ['Yazılı izin alınmadıkça değilse …', 'Yazılı izin alınmadıkça …', '-mAdIkçA is already negative. // schon negativ. // već negativno.'],
  ],
  x: [
    Z('fill_blank', 'Arıza olması ___ servisi arayın. · Önceden haber vermek ___ evcil hayvan beslenebilir.', ['hâlinde :: hâlinde,kaydıyla,sürece', 'şartıyla :: şartıyla,hâlinde,takdirde']),
    I('sentence_transformation', 'Use -mAdIkçA: Eğer yazılı onay alınmazsa ödeme yapılmaz. → Yazılı onay … ödeme yapılmaz. // Mit -mAdIkçA. // S -mAdIkçA.', 'alınmadıkça|Yazılı onay alınmadıkça ödeme yapılmaz.'),
    K('word_categorization', [['legal / formal // juristisch // pravno', ['-DIğI takdirde', '-mAsI hâlinde', 'meğerki']], ['spoken // gesprochen // govorno', ['yeter ki', 'olur da … -sA']]]),
    C('correct_sentence_selection', 'Which sentence is correct? // Welcher ist korrekt? // Koja je ispravna?', ['Kurallara uyduğunuz sürece sorun yok.', 'Kurallara uyarsanız sürece sorun yok.', 'Kurallara uymak sürece sorun yok.'], 0),
    M('word_matching', [['aksi hâlde', 'otherwise // andernfalls // u suprotnom'], ['-DIğI sürece', 'as long as // solange // dok god'], ['-sA dahi', 'even if // selbst wenn // čak i ako'], ['şayet', 'if (formal) // falls // ako (formalno)']]),
  ],
  rel: 'conditional-se conditional-ise hypothetical-conditional legal-administrative-language concessive-advanced',
};
