const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-futur-ii', cat: 'tenses',
  title: 'Futur II: completed future and assumptions about the past // Futur II: gelecekte tamamlanmış eylem ve geçmişe dair tahmin // Futur II: završena buduća radnja i pretpostavke o prošlosti',
  exp: {
    en: `**Form:** *werden* (conjugated) + **participle II** + **haben/sein** (at the end)
*Bis 2040 **werden** Maschinen viele Aufgaben **übernommen haben**.*
*Bis Freitag **wird** das Paket **angekommen sein**.*

**Use 1 – an action completed at a point in the future**
Typical time phrases: *bis (morgen / 2040), bis dahin, in zehn Jahren, wenn …*
*In zehn Jahren **werden** wir uns an selbstfahrende Autos **gewöhnt haben**.*
In everyday speech the perfect + time phrase is often enough: *Bis Freitag habe ich das erledigt.*

**Use 2 – an assumption about the past** (very common!) – often with *wohl, sicher, bestimmt, vermutlich*
*Er **wird** den Termin **wohl vergessen haben**.* (= He has probably forgotten the appointment.)
*Sie **wird** schon zu Hause **angekommen sein**.*
Compare Futur I for assumptions about the present: *Er **wird** wohl krank **sein**.*

**Word order in subordinate clauses:** *werden* goes to the very end: *Ich glaube, dass er den Termin vergessen haben **wird**.* (rare – in subordinate clauses speakers prefer *dass er den Termin wohl vergessen hat*).
**Passive:** *Bis 2030 wird das Gesetz geändert worden sein.* (formal, rare)`,
    tr: `**Yapı:** *werden* (çekimli) + **Partizip II** + **haben/sein** (sonda)
*Bis 2040 **werden** Maschinen viele Aufgaben **übernommen haben**.* — 2040'a kadar makineler birçok görevi üstlenmiş olacak.

**Kullanım 1 – gelecekte belli bir noktada tamamlanmış eylem** — Türkçede *-miş olacak*
Tipik zaman ifadeleri: *bis (morgen / 2040), bis dahin, in zehn Jahren*
*In zehn Jahren **werden** wir uns an selbstfahrende Autos **gewöhnt haben**.* — On yıl sonra sürücüsüz arabalara alışmış olacağız.
Günlük dilde Perfekt + zaman ifadesi çoğu zaman yeterlidir: *Bis Freitag habe ich das erledigt.*

**Kullanım 2 – geçmişe dair tahmin** (çok yaygın!) – genellikle *wohl, sicher, bestimmt* ile — Türkçede *-mıştır / -miş olmalı*
*Er **wird** den Termin **wohl vergessen haben**.* — Randevuyu herhalde unutmuştur.
Şimdiye dair tahmin için Futur I: *Er **wird** wohl krank **sein**.* — Herhalde hastadır.

**Yan cümlede:** *werden* en sona gider: *…, dass er den Termin vergessen haben **wird**.* (nadir). **Edilgen:** *Bis 2030 wird das Gesetz geändert worden sein.* (resmî, nadir)`,
    bs: `**Oblik:** *werden* (konjugirano) + **particip II** + **haben/sein** (na kraju)
*Bis 2040 **werden** Maschinen viele Aufgaben **übernommen haben**.* — Do 2040. mašine će preuzeti mnoge zadatke.

**Upotreba 1 – radnja završena do nekog trenutka u budućnosti** — u bosanskom svršeni oblik futura ili futur II u zavisnim rečenicama (*kad budem završio*)
Tipični vremenski izrazi: *bis (morgen / 2040), bis dahin, in zehn Jahren*
*In zehn Jahren **werden** wir uns an selbstfahrende Autos **gewöhnt haben**.* — Za deset godina ćemo se navići na samovozeće automobile.
U svakodnevnom govoru često je dovoljan perfekt + vremenski izraz: *Bis Freitag habe ich das erledigt.*

**Upotreba 2 – pretpostavka o prošlosti** (vrlo česta!) – često s *wohl, sicher, bestimmt*
*Er **wird** den Termin **wohl vergessen haben**.* — Mora da je zaboravio termin. / Vjerovatno je zaboravio termin.
Za pretpostavku o sadašnjosti Futur I: *Er **wird** wohl krank **sein**.* — Vjerovatno je bolestan.

**U zavisnoj rečenici:** *werden* ide na sam kraj: *…, dass er den Termin vergessen haben **wird**.* (rijetko). **Pasiv:** *Bis 2030 wird das Gesetz geändert worden sein.* (formalno, rijetko)`,
  },
  rules: [
    ['werden + participle II + haben/sein // werden + Partizip II + haben/sein // werden + particip II + haben/sein', 'completed by a future time // gelecekte tamamlanmış // završeno do budućeg trenutka',
     [['Bis zum Sommer wird die Firma das neue System eingeführt haben.', "By the summer the company will have introduced the new system. // Yaza kadar şirket yeni sistemi uygulamaya koymuş olacak. // Do ljeta će firma uvesti novi sistem."]]],
    ['wohl / sicher / bestimmt + Futur II // wohl / sicher / bestimmt + Futur II // wohl / sicher / bestimmt + Futur II', 'assumption about the past // geçmişe dair tahmin // pretpostavka o prošlosti',
     [['Das Paket wird wohl im Stau stecken geblieben sein.', "The parcel has probably got stuck in a traffic jam. // Paket herhalde trafikte takılıp kalmıştır. // Paket je vjerovatno zapeo u gužvi."]]],
  ],
  mist: [
    ['Bis morgen werde ich den Bericht schreiben haben.', 'Bis morgen werde ich den Bericht geschrieben haben.', 'Participle II, not infinitive. // Mastar değil ortaç. // Particip, ne infinitiv.'],
    ['Sie wird schon angekommen haben.', 'Sie wird schon angekommen sein.', 'ankommen → sein. // ankommen → sein. // ankommen → sein.'],
  ],
  x: [
    I('sentence_transformation', 'Futur II (Vermutung): Er hat den Zug wahrscheinlich verpasst.', ['Er wird den Zug wohl verpasst haben.', 'Er wird den Zug verpasst haben.', 'Er wird wohl den Zug verpasst haben.']),
    I('sentence_transformation', 'Futur II (Zukunft): Bis 2035 – viele Städte bauen Radwege aus.', ['Bis 2035 werden viele Städte Radwege ausgebaut haben.']),
    C('tense_selection', '„Sie wird wohl schon schlafen.“ – Worauf bezieht sich die Vermutung?', ['auf die Gegenwart (Futur I)', 'auf die Vergangenheit (Futur II)', 'auf eine sichere Zukunft'], 0),
    Z('fill_blank', 'Keine Sorge, sie wird den Weg schon gefunden ___.', [['haben', ['haben', 'sein', 'werden']]]),
  ],
  rel: ['de-g-futur-i', 'de-g-futur-i-assumptions', 'de-g-modal-verbs-perfect'],
},
];
