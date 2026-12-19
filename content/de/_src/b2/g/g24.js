const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-extended-participial-attributes', cat: 'adjectives',
  title: 'Extended participial attributes: die seit Jahren steigenden Mieten // Genişletilmiş ortaç sıfatları: die seit Jahren steigenden Mieten // Prošireni participski atributi: die seit Jahren steigenden Mieten',
  exp: {
    en: `In academic, legal and journalistic German, a **participle used as an adjective** can carry its own objects and adverbials – all placed **between the article and the noun**. This packs a whole relative clause into the noun phrase.

*die Mieten, **die seit Jahren steigen*** → *die **seit Jahren steigenden** Mieten*
*die Studie, **die vom Ministerium veröffentlicht wurde*** → *die **vom Ministerium veröffentlichte** Studie*

**Participle I** (-end) = active, simultaneous: *die **steigenden** Mieten* (the rents that are rising)
**Participle II** = passive or completed: *die **veröffentlichte** Studie* (the study that was published); with *sein*-verbs: *der **gestern angekommene** Zug* (that arrived)
**zu + Participle I** = must/can be done (formal): *die **zu prüfenden** Daten* (the data that must be checked)

**How to decode (reading strategy)**
1. Find the article … and look for the **noun** it belongs to (skip everything in between).
2. The word directly before the noun is the **participle** (with adjective ending).
3. Everything between the article and the participle belongs to the participle.
4. Rebuild a relative clause: *die [von vielen Forschern lange unterschätzte] Gefahr* → *die Gefahr, **die von vielen Forschern lange unterschätzt wurde***.

The attribute often contains: time (*seit Jahren*), agent (*von …*), place (*in Berlin*), manner (*stark*).
In speech, relative clauses are more natural; in writing, extended attributes are concise but should not be overloaded.`,
    tr: `Akademik, hukuki ve gazetecilik Almancasında **sıfat olarak kullanılan bir ortaç** kendi nesne ve tümleçlerini taşıyabilir – hepsi **artikel ile isim arasına** yerleşir. Bu, Türkçedeki sıfat-fiil yapılarına çok benzer!

*die Mieten, die seit Jahren steigen* → *die **seit Jahren steigenden** Mieten* — yıllardır artan kiralar
*die Studie, die vom Ministerium veröffentlicht wurde* → *die **vom Ministerium veröffentlichte** Studie* — bakanlık tarafından yayımlanan çalışma

**Partizip I** (-end) = etken, eşzamanlı: *die steigenden Mieten* (artan)
**Partizip II** = edilgen ya da tamamlanmış: *die veröffentlichte Studie* (yayımlanan); *sein* fiilleriyle: *der gestern angekommene Zug* (dün gelen tren)
**zu + Partizip I** = yapılmalı/yapılabilir (resmî): *die **zu prüfenden** Daten* — kontrol edilmesi gereken veriler

**Çözme stratejisi**
1. Artikeli bulun ve ait olduğu **ismi** arayın (aradakileri atlayın).
2. İsmin hemen önündeki sözcük **ortaçtır**.
3. Artikel ile ortaç arasındaki her şey ortaca aittir.
4. İlgi cümlesi kurun: *die von vielen Forschern lange unterschätzte Gefahr* → *die Gefahr, die von vielen Forschern lange unterschätzt wurde* — birçok araştırmacının uzun süre hafife aldığı tehlike.

Türkçe konuşanlar için iyi haber: Türkçede de bilgi ismin önüne yığılır (*yıllardır artan kiralar*).`,
    bs: `U akademskom, pravnom i novinarskom njemačkom, **particip upotrijebljen kao pridjev** može imati vlastite dopune i odredbe – sve stoji **između člana i imenice**. Tako se cijela odnosna rečenica sažima u imeničku frazu.

*die Mieten, die seit Jahren steigen* → *die **seit Jahren steigenden** Mieten* — stanarine koje već godinama rastu
*die Studie, die vom Ministerium veröffentlicht wurde* → *die **vom Ministerium veröffentlichte** Studie* — studija koju je objavilo ministarstvo

**Particip I** (-end) = aktivno, istovremeno: *die steigenden Mieten* (rastuće)
**Particip II** = pasivno ili završeno: *die veröffentlichte Studie* (objavljena); kod *sein*-glagola: *der gestern angekommene Zug* (voz koji je stigao juče)
**zu + particip I** = mora/može se (formalno): *die **zu prüfenden** Daten* — podaci koje treba provjeriti

**Strategija dešifrovanja**
1. Nađite član i potražite **imenicu** kojoj pripada (preskočite sve između).
2. Riječ neposredno ispred imenice je **particip**.
3. Sve između člana i participa pripada participu.
4. Napravite odnosnu rečenicu: *die von vielen Forschern lange unterschätzte Gefahr* → *die Gefahr, die von vielen Forschern lange unterschätzt wurde* — opasnost koju su mnogi istraživači dugo potcjenjivali.

Slično postoji i u bosanskom (*godinama rastuće stanarine*), ali njemački u tome ide mnogo dalje.`,
  },
  rules: [
    [t3('Artikel + [Ergänzungen] + Partizip I + Nomen'), 'active, ongoing // etken, süregelen // aktivno, u toku',
     [['Die seit Monaten anhaltende Diskussion hat das Thema bekannt gemacht.', "The discussion, which has been going on for months, has made the topic well known. // Aylardır süren tartışma konuyu tanınır hale getirdi. // Diskusija koja traje mjesecima učinila je temu poznatom."]]],
    [t3('Artikel + [Ergänzungen] + Partizip II + Nomen'), 'passive or completed // edilgen ya da tamamlanmış // pasivno ili završeno',
     [['Die im Herbst vorgestellten Ergebnisse wurden inzwischen bestätigt.', "The results presented in the autumn have since been confirmed. // Sonbaharda sunulan sonuçlar bu arada doğrulandı. // Rezultati predstavljeni na jesen u međuvremenu su potvrđeni."]]],
    [t3('zu + Partizip I'), 'must/can be done // yapılmalı/yapılabilir // mora/može se',
     [['Die bis Freitag einzureichenden Unterlagen liegen bei.', "The documents to be submitted by Friday are enclosed. // Cumaya kadar teslim edilmesi gereken belgeler ektedir. // Dokumenti koje treba predati do petka su u prilogu."]]],
  ],
  mist: [
    ['die seit Jahren steigende Mieten', 'die seit Jahren steigenden Mieten', 'Adjective ending on the participle! // Ortaçta sıfat eki! // Pridjevski nastavak na participu!'],
    ['die veröffentlichte vom Ministerium Studie', 'die vom Ministerium veröffentlichte Studie', 'Participle directly before the noun. // Ortaç ismin hemen önünde. // Particip neposredno ispred imenice.'],
  ],
  x: [
    I('sentence_transformation', 'Lösen Sie auf (Relativsatz): die von der Stadt geplante Brücke', ['die Brücke, die von der Stadt geplant wird', 'die Brücke, die von der Stadt geplant wurde', 'die Brücke, die die Stadt plant', 'die Brücke, die die Stadt geplant hat']),
    I('sentence_transformation', 'Bilden Sie ein Partizipialattribut: die Kinder, die im Garten spielen', ['die im Garten spielenden Kinder']),
    C('correct_sentence_selection', 'Welche Form ist korrekt?', ['die in Berlin lebenden Studierenden', 'die in Berlin lebende Studierenden', 'die lebenden in Berlin Studierenden'], 0),
    C('mc_comprehension', '„die noch zu klärenden Fragen“ bedeutet:', ['die Fragen, die noch geklärt werden müssen', 'die Fragen, die schon geklärt sind', 'die Fragen, die klären'], 0),
  ],
  rel: ['de-g-participles-as-adjectives', 'de-g-relative-clauses-advanced', 'de-g-passive-alternatives'],
},
];
