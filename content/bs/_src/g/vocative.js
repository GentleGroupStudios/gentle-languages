const { C, Z } = require('../h');
module.exports = {
  id: 'bs-g-vocative', cat: 'cases',
  t: 'The vocative: calling and addressing people // Der Vokativ: rufen und anreden // Vokatif: seslenme ve hitap',
  e: [
    'Bosnian has **seven cases** — different endings that show a noun’s role in the sentence. The easiest to start with is the **vocative**, the form used to call or address someone.\n\n| Type | Nominative | Vocative |\n|---|---|---|\n| masculine, hard consonant | Emir, gospodin, Haris | **Emire, gospodine, Harise** |\n| masculine, soft consonant (j, lj, nj, č, ć, š, ž, dž, đ) | prijatelj | **prijatelju** |\n| masculine in -k / -g / -h | Tarik, Bog | **Tariče, Bože** |\n| masculine in -ac | Bosanac | **Bosanče** |\n| feminine in -a | gospođa, sestra, Bosna | **gospođo, sestro, Bosno** |\n| feminine in -ica | profesorica | **profesorice** |\n| two-syllable female names | Amra, Lejla, Selma | **Amra, Lejla, Selma** (usually unchanged) |\n| neuter | dijete | **dijete** (same) |\n\nIn everyday speech male names are often left unchanged too (*Tarik!*), especially foreign names (*Tom!*). Surnames after *gospodine* also take the vocative: *gospodine Kovačeviću*.',
    'Das Bosnische hat **sieben Fälle**. Der **Vokativ** ist die Form, mit der man jemanden ruft oder anredet — im Deutschen gibt es dafür keine eigene Form.\n\n| Typ | Nominativ | Vokativ |\n|---|---|---|\n| maskulin, harter Konsonant | Emir, gospodin, Haris | **Emire, gospodine, Harise** |\n| maskulin, weicher Konsonant (j, lj, nj, č, ć, š, ž, dž, đ) | prijatelj | **prijatelju** |\n| maskulin auf -k / -g / -h | Tarik, Bog | **Tariče, Bože** |\n| maskulin auf -ac | Bosanac | **Bosanče** |\n| feminin auf -a | gospođa, sestra | **gospođo, sestro** |\n| feminin auf -ica | profesorica | **profesorice** |\n| zweisilbige Frauennamen | Amra, Lejla | **Amra, Lejla** (meist gleich) |\n| neutral | dijete | **dijete** |\n\nIn der Umgangssprache bleiben Männernamen oft unverändert (*Tarik!*), besonders ausländische Namen (*Tom!*). Nachnamen nach *gospodine* stehen ebenfalls im Vokativ: *gospodine Kovačeviću*.',
    'Boşnakçada **yedi hâl** vardır. **Vokatif** (seslenme hâli) birine seslenirken kullanılan biçimdir. Türkçede ayrı bir seslenme eki yoktur (“Emir!”, “Hanımefendi!”), Boşnakçada ise isim sonek alır:\n\n| Tür | Yalın | Vokatif |\n|---|---|---|\n| eril, sert ünsüz | Emir, gospodin, Haris | **Emire, gospodine, Harise** |\n| eril, yumuşak ünsüz (j, lj, nj, č, ć, š, ž, dž, đ) | prijatelj | **prijatelju** |\n| eril, -k / -g / -h | Tarik, Bog | **Tariče, Bože** |\n| eril, -ac | Bosanac | **Bosanče** |\n| dişil, -a | gospođa, sestra | **gospođo, sestro** |\n| dişil, -ica | profesorica | **profesorice** |\n| iki heceli kadın adları | Amra, Lejla | **Amra, Lejla** (çoğu zaman aynı) |\n| nötr | dijete | **dijete** |\n\nGünlük konuşmada erkek adları da sık sık değişmeden kalır (*Tarik!*), özellikle yabancı adlar (*Mehmet!*). *Bože moj!* (Aman Allahım!) gibi kalıplarda vokatifi sık duyarsınız.',
  ],
  rules: [
    ['Masculine: -e or -u // Maskulin: -e oder -u // Eril: -e ya da -u', 'Hard consonant → -e; soft consonant → -u. // Harter Konsonant → -e; weicher → -u. // Sert ünsüz → -e; yumuşak ünsüz → -u.', [['Dobro jutro, gospodine! Zdravo, prijatelju!', 'Good morning, sir! Hi, friend! // Guten Morgen! Hallo, Freund! // Günaydın beyefendi! Selam dostum!']]],
    ['Feminine: -a → -o // Feminin: -a → -o // Dişil: -a → -o', 'gospođa → gospođo, but -ica → -ice. // gospođa → gospođo, aber -ica → -ice. // gospođa → gospođo, ama -ica → -ice.', [['Hvala, gospođo! Izvinite, profesorice!', 'Thank you, madam! Excuse me, teacher! // Danke! Entschuldigung, Frau Lehrerin! // Teşekkürler hanımefendi! Affedersiniz hocam!']]],
  ],
  mist: [
    ['Dobar dan, gospodin!', 'Dobar dan, gospodine!', 'Addressing someone requires the vocative. // Bei der Anrede steht der Vokativ. // Hitapta vokatif gerekir.'],
    ['Hvala, profesorico!', 'Hvala, profesorice!', 'Nouns in -ica have the vocative -ice. // Nomen auf -ica haben den Vokativ -ice. // -ica ile biten isimlerin vokatifi -ice’dir.'],
  ],
  x: [
    Z('affix_exercise', 'Izvinite, gospodin___! Hvala, sestr___!', ['e', 'o'], 'Excuse me, sir! Thanks, sister! // Entschuldigung, mein Herr! Danke, Schwester! // Affedersiniz beyefendi! Sağ ol kardeşim!'),
    C('case_selection', 'Dobro jutro, ___!', ['prijatelju', 'prijatelje', 'prijatelj'], 0, { x: 'prijatelj ends in soft lj → -u. // prijatelj endet auf weiches lj → -u. // prijatelj yumuşak lj ile biter → -u.' }),
  ],
  rel: ['bs-g-ti-vi', 'bs-g-noun-gender'],
};
