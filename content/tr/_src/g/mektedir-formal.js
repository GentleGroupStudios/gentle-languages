const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-mektedir-formal', level: 'C1', cat: 'verbs',
  t: 'Formal -mAktAdIr, -mIştIr, -AcAktIr // Formelles -mAktAdIr, -mIştIr, -AcAktIr // Formalno -mAktAdIr, -mIştIr, -AcAktIr', tr: '-mAktAdIr, -mIştIr, -AcAktIr',
  e: {
    en: `## The formal "report" tenses
Written institutional Turkish (press releases, reports, academic papers, news agencies) replaces everyday tenses with forms ending in **-DIr**:

| everyday | formal written | use |
|---|---|---|
| inceliyor | incele**mektedir** | ongoing / general present |
| inceledi | incele**miştir** | completed result |
| inceleyecek | inceley**ecektir** | planned future, announcements |
| incelenir | incelen**ir** / incelen**mektedir** | rule, procedure |

- **-mAktAdIr** = -mAk + locative + -DIr: *Araştırma iki yıldır sürdürül**mektedir**.*
- **-mIştIr** states a completed, established fact; it does **not** carry hearsay here: *Sonuçlar dergide yayımlan**mıştır**.*
- **-AcAktIr** in announcements: *Toplantı saat 10.00'da başla**yacaktır**.*
- Plural agreement **-lAr** is usually dropped with inanimate subjects: *Veriler toplan**mıştır*** (not *toplanmışlardır*).

## Where it does not belong
In speech -mAktAdIr sounds stiff. In a podcast or interview say *inceliyoruz*, *bulduk*. In writing for the public, mix: formal for facts, plain for explanation.

## -DIr: certainty vs. assumption
With -mIştIr after a *time expression of now*, -DIr can mean assumption: *Şimdiye kadar varmışlardır* (they must have arrived by now). Context decides.`,
    de: `## Die formellen „Berichtstempora“
Schriftliches Institutionstürkisch (Pressemitteilungen, Berichte, wissenschaftliche Texte) verwendet Formen auf **-DIr**:
- **-mAktAdIr** (laufend/allgemein): *Araştırma iki yıldır sürdürülmektedir.*
- **-mIştIr** (abgeschlossenes Ergebnis, hier **keine** Hörensagen-Bedeutung): *Sonuçlar dergide yayımlanmıştır.*
- **-AcAktIr** (Ankündigung): *Toplantı saat 10.00'da başlayacaktır.*
- Bei unbelebtem Subjekt meist kein Plural -lAr: *Veriler toplanmıştır.*

## Wo es nicht passt
Mündlich wirkt -mAktAdIr steif. Im Podcast: *inceliyoruz, bulduk*.

## -DIr: Gewissheit oder Vermutung
*Şimdiye kadar varmışlardır* = sie dürften inzwischen angekommen sein. Der Kontext entscheidet.`,
    bs: `## Formalna „izvještajna“ vremena
Pisani institucionalni turski (saopćenja, izvještaji, naučni radovi) koristi oblike na **-DIr**:
- **-mAktAdIr** (trajno/općenito): *Araştırma iki yıldır sürdürülmektedir.*
- **-mIştIr** (završen rezultat, ovdje **bez** značenja prepričavanja): *Sonuçlar dergide yayımlanmıştır.*
- **-AcAktIr** (najava): *Toplantı saat 10.00'da başlayacaktır.*
- Uz neživi subjekat množina -lAr se obično izostavlja: *Veriler toplanmıştır.*

## Gdje ne pripada
U govoru -mAktAdIr zvuči ukočeno. U podcastu: *inceliyoruz, bulduk*.

## -DIr: sigurnost ili pretpostavka
*Şimdiye kadar varmışlardır* = mora da su već stigli. Kontekst odlučuje.`,
  },
  rules: [
    ['Formal present // Formelles Präsens // Formalni prezent', 'V-mAktA + -DIr', [
      ['Proje, üç üniversitenin ortaklığıyla yürütülmektedir.', 'The project is being carried out as a partnership of three universities. // Das Projekt wird von drei Universitäten gemeinsam durchgeführt. // Projekat se provodi u partnerstvu tri univerziteta.'],
    ]],
    ['Established result // Feststehendes Ergebnis // Utvrđen rezultat', 'V-mIş + -DIr', [
      ['Çalışmanın bulguları uluslararası bir dergide yayımlanmıştır.', 'The study\'s findings have been published in an international journal. // Die Ergebnisse wurden in einer internationalen Zeitschrift veröffentlicht. // Nalazi studije objavljeni su u međunarodnom časopisu.'],
    ]],
    ['Announcement // Ankündigung // Najava', 'V-(y)AcAk + -DIr', [
      ['Sonuçlar önümüzdeki ay kamuoyuyla paylaşılacaktır.', 'The results will be shared with the public next month. // Die Ergebnisse werden nächsten Monat veröffentlicht. // Rezultati će biti podijeljeni s javnošću sljedećeg mjeseca.'],
    ]],
  ],
  mist: [
    ['Veriler toplanmışlardır.', 'Veriler toplanmıştır.', 'Inanimate plural subjects normally take singular agreement. // Unbelebte Subjekte: Singular. // Neživi subjekti: jednina.'],
    ['Podcast\'te: "Bu konuyu incelemekteyiz efendim."', 'Podcast\'te: "Bu konuyu inceliyoruz."', '-mAktAdIr is for formal writing, not relaxed speech. // Nur für formelle Schriftsprache. // Samo za formalni pisani jezik.'],
    ['Araştırma 2020\'de başlamaktadır.', 'Araştırma 2020\'de başlamıştır.', 'A completed past event needs -mIştIr. // Abgeschlossenes braucht -mIştIr. // Završeno zahtijeva -mIştIr.'],
  ],
  x: [
    M('word_matching', [['inceliyor', 'incelemektedir'], ['inceledi', 'incelemiştir'], ['inceleyecek', 'inceleyecektir'], ['yayımlandı', 'yayımlanmıştır']]),
    Z('fill_blank', 'Kongre 12 Mayıs\'ta saat 9.30\'da ___. (başlamak, announcement)', ['başlayacaktır :: başlayacaktır,başlamaktadır,başlamıştır']),
    I('sentence_transformation', 'Make it formal: Ekip iki yıldır bu hastalığı araştırıyor. → Ekip … // Formell. // Formalno.', 'Ekip iki yıldır bu hastalığı araştırmaktadır.'),
    K('word_categorization', [['press release // Pressemitteilung // saopćenje', ['yürütülmektedir', 'tespit edilmiştir', 'paylaşılacaktır']], ['podcast // Podcast // podcast', ['araştırıyoruz', 'bulduk', 'paylaşacağız']]]),
    C('correct_sentence_selection', 'Which sentence is correct formal written Turkish? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Veriler 2023 yılında toplanmıştır.', 'Veriler 2023 yılında toplanmaktadır.', 'Veriler 2023 yılında toplanmışlardır efendim.'], 0),
  ],
  rel: 'sentence-final-dir supposition-dir formal-register passive-voice impersonal-passive academic-nominalization',
};
