const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-ottoman-loan-patterns', level: 'C1', cat: 'vocabulary',
  t: 'Ottoman heritage: izafet, Arabic plurals and -î adjectives // Osmanisches Erbe: Izafet, arabische Plurale, -î-Adjektive // Osmansko naslijeđe: izafet, arapske množine, pridjevi na -î', tr: 'Osmanlıca kalıplar',
  e: {
    en: `## Why it matters
Modern Turkish still contains many Arabic and Persian words and fixed patterns from Ottoman Turkish. You meet them in names of institutions, law, religion, literature, old buildings and formal speech. You don't need to *produce* Ottoman, but a C1 reader must *recognise* the patterns.

## 1. Persian izafet (-ı / -i / -u / -ü)
Persian genitive construction: **head + -ı + modifier** (the reverse of Turkish order).
| izafet | literal | modern |
|---|---|---|
| *Türkiye-i Cedid* | Türkiye of new | new Türkiye |
| *Bab-ı Ali* | gate high | the Sublime Porte |
| *hüsn-ü hat* | beauty of writing | calligraphy |
| *ehl-i vukuf* | people of knowledge | expert witness |
| *hüsnükuruntu* | (fused) | wishful thinking |
Many izafets are fused into single words today: *hüsnükuruntu, ehlikeyif, alelade*.

## 2. Arabic article al- → -ül-, -üş-, -ün-…
*Darülfünun* (house of sciences = university), *Darüşşafaka*, *Darülaceze*, *Beytülmal*. The *l* assimilates to "sun letters": *-üş-, -üs-, -ün-*.

## 3. Arabic plurals
- sound feminine **-At**: *edebiyat, tafsilat, malumat, teşkilat, hayvanat*
- sound masculine **-In**: *memurin, müfettişin* (only in old texts)
- broken plurals: *hal → ahval, alim → ulema, varak → evrak, cet → ecdat, şey → eşya, sınıf → esnaf, kitap → kütüp (kütüphane)*.
Many broken plurals are now **singular** in meaning: *eşya* "item(s)", *esnaf* "shopkeepers", *evrak* "documents" – and take Turkish *-lAr* only rarely.

## 4. Arabic roots and patterns
One root, many words: **k-t-b** → *kitap* (book), *kâtip* (clerk), *mektup* (letter), *mektep* (school), *kütüphane*. Patterns: *fâil* = doer (*kâtip, hâkim, âlim*), *mef'ul* = done (*mektup, mahkûm*), *mef'al* = place (*mektep, mahkeme, meclis*).

## 5. -î adjectives (nisbe)
*askerî* (military), *iktisadi* (economic), *ilmî* (scholarly), *millî* (national), *resmî* (official), *edebî* (literary). The circumflex distinguishes **resmî** (official) from **resmi** (his picture), **ilmî** (scholarly) from **ilmi** (his knowledge).

## 6. Persian affixes still alive
*-hane* (place: hastane, kütüphane), *-dar* (holder: hissedar, bayraktar), *-kâr* (doer: sanatkâr, hilekâr), *-perver* (loving: misafirperver), *-name* (document: beyanname, seyahatname), *-âne* (manner: dostane, şahane), *bî-/nâ-* (without/not: bîçare, nâçiz).`,
    de: `## Warum wichtig
Das moderne Türkisch enthält viele arabische und persische Wörter und Muster. Auf C1 muss man sie **erkennen**.
1. **Persische Izafet** (Kopf + -ı + Attribut): *Türkiye-i Cedid, Bab-ı Ali, hüsn-ü hat*; oft verschmolzen: *hüsnükuruntu, alelade*.
2. **Arabischer Artikel** -ül-/-üş-: *Darülfünun, Darüşşafaka*.
3. **Arabische Plurale:** -At (*edebiyat, tafsilat, malumat*), -In (*memurin*), gebrochene Plurale (*ahval, ulema, evrak, ecdat, eşya, esnaf*), oft heute singularisch gebraucht.
4. **Wurzel + Muster:** k-t-b → *kitap, kâtip, mektup, mektep*; Muster fâil (Täter), mef'ul (Getanes), mef'al (Ort).
5. **-î-Adjektive:** *askerî, iktisadi, ilmî, millî, resmî*; Zirkumflex: *resmî* (amtlich) ≠ *resmi* (sein Bild).
6. **Persische Affixe:** -hane, -dar, -kâr, -perver, -name, -âne, bî-/nâ-.`,
    bs: `## Zašto je važno
Savremeni turski sadrži mnogo arapskih i perzijskih riječi i obrazaca. Na C1 ih treba **prepoznati**.
1. **Perzijski izafet** (glava + -ı + atribut): *Türkiye-i Cedid, Bab-ı Ali, hüsn-ü hat*; često spojeno: *hüsnükuruntu, alelade*.
2. **Arapski član** -ül-/-üş-: *Darülfünun, Darüşşafaka*.
3. **Arapske množine:** -At (*edebiyat, tafsilat, malumat*), -In (*memurin*), prelomljene množine (*ahval, ulema, evrak, ecdat, eşya, esnaf*), danas često u značenju jednine.
4. **Korijen + obrazac:** k-t-b → *kitap, kâtip, mektup, mektep*; obrasci fâil (vršilac), mef'ul (ono što je učinjeno), mef'al (mjesto). Uporedi bosanski *kitab, mekteb, ćatib*.
5. **Pridjevi na -î:** *askerî, iktisadi, ilmî, millî, resmî*; cirkumfleks: *resmî* (službeni) ≠ *resmi* (njegova slika).
6. **Perzijski afiksi:** -hane, -dar, -kâr, -perver, -name, -âne, bî-/nâ-. Uporedi bosanski *-hana* (kafana, mejhana) i *-džija*.`,
  },
  rules: [
    ['Persian izafet // Persische Izafet // Perzijski izafet', 'head-ı modifier', [
      ['Bab-ı Ali, Osmanlı hükümetinin merkezini ifade ederdi.', 'The Sublime Porte referred to the seat of the Ottoman government. // Die Hohe Pforte bezeichnete … // Bab-ı Ali (Visoka Porta) označavala je sjedište osmanske vlade.'],
    ]],
    ['Arabic broken plural // Gebrochener Plural // Prelomljena množina', 'hal → ahval, alim → ulema', [
      ['Dedem her mektubunda ahvalimizi sorardı.', 'In every letter my grandfather asked about our circumstances. // Er fragte nach unserem Befinden. // Djed je u svakom pismu pitao za naše stanje.'],
    ]],
    ['-î adjective // -î-Adjektiv // pridjev na -î', 'resmî, ilmî, iktisadi', [
      ['Bu, resmî bir davet değil, sadece bir hatırlatma.', 'This is not an official invitation, just a reminder. // Keine offizielle Einladung. // Ovo nije službeni poziv, samo podsjetnik.'],
    ]],
  ],
  mist: [
    ['Bu konuda bize daha fazla malumatlar verin.', 'Bu konuda bize daha fazla malumat verin.', 'malumat is already plural (-At); avoid adding -lAr. // malumat ist schon Plural. // malumat je već množina.'],
    ['Okulun resmi web sitesi (meaning "official")', 'Okulun resmî web sitesi', 'Write the circumflex when "official" could be misread as "his picture". // Zirkumflex setzen. // Pisati cirkumfleks.'],
  ],
  x: [
    M('word_matching', [['ahval', 'hal'], ['ulema', 'alim'], ['evrak', 'varak'], ['ecdat', 'cet']]),
    K('word_categorization', [['izafet', ['Bab-ı Ali', 'hüsn-ü hat', 'Türkiye-i Cedid']], ['-At plural', ['edebiyat', 'tafsilat', 'malumat']], ['-î adjective', ['askerî', 'iktisadi', 'ilmî']]]),
    C('mc_comprehension', 'Which word does NOT come from the root k-t-b? // Welches Wort gehört nicht zu k-t-b? // Koja riječ nije od korijena k-t-b?', ['mahkeme', 'mektep', 'kâtip'], 0),
    Z('fill_blank', 'Bu bir ___ yazı; özel bir mektup değil. (official)', ['resmî :: resmî,resmin,resimli']),
    I('vocabulary_recall', 'Modern Turkish for "Darülfünun"? // Modernes Wort? // Moderna riječ?', 'üniversite'),
  ],
  rel: 'loan-adverbs-en academic-nominalization register-variation word-formation',
};
