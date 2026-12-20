// B2 authoring helper module: re-exports the B1 helpers (../b1/x.js -> ../a2/x.js -> ../h.js) and adds B2 templates.
// B2 readings: glossary + comprehension questions written in Bosnian (no parallel translation).
const x = require('../b1/x');
const { q, rd, L } = x;
// Reading questions in Bosnian (plain strings = target language)
const TN = ['tačno', 'netačno'];
const qt = (question, c, e) => q('true_false', question, TN, c, e);
const qm = (question, opts, c, e) => q('mc_comprehension', question, opts, c, e);
const qi = (question, opts, c, e) => q('main_idea', question, opts, c, e);
const qs = (question, opts, c, e) => q('specific_information', question, opts, c, e);
const qv = (question, opts, c, e) => q('contextual_vocabulary', question, opts, c, e);
// B2 reading: rd2(title, genre, text, glossary [[t, 'en // de // tr']], questions)
const rd2 = (title, genre, text, glossary, questions) => rd(title, genre, text, null, questions, glossary);
// Marker for invented texts (must appear in the Bosnian text itself)
const FIC = '(Ovo je izmišljen primjer.)';
const FICL = 'This is an invented example. // Das ist ein erfundenes Beispiel. // Bu uydurma bir örnektir.';
// Instruction templates
const I2 = {
  read: 'Read the text and answer the questions in Bosnian. // Lies den Text und beantworte die Fragen auf Bosnisch. // Metni okuyun ve soruları Boşnakça cevaplayın.',
  listen: 'Listen and answer. // Hör zu und antworte. // Dinleyin ve cevaplayın.',
  reg: 'Choose the more formal option. // Wähle die formellere Variante. // Daha resmî olanı seçin.',
  syn: 'Choose the word with the closest meaning. // Wähle das Wort mit der ähnlichsten Bedeutung. // Anlamca en yakın kelimeyi seçin.',
  ant: 'Choose the opposite. // Wähle das Gegenteil. // Zıt anlamlısını seçin.',
  def: 'Match the words with their definitions. // Ordne die Wörter den Definitionen zu. // Kelimeleri tanımlarıyla eşleştirin.',
  gap: 'Fill in the gaps. // Ergänze die Lücken. // Boşlukları doldurun.',
  head: 'Match the paragraphs with the headings. // Ordne die Absätze den Überschriften zu. // Paragrafları başlıklarla eşleştirin.',
  miss: 'Which sentence fits the gap in the text? // Welcher Satz passt in die Lücke? // Metindeki boşluğa hangi cümle uyar?',
  word: 'Write the Bosnian word. // Schreib das bosnische Wort. // Boşnakça kelimeyi yazın.',
  pron: 'Pay attention to stress and the sounds č/ć, dž/đ. // Achte auf Betonung und die Laute č/ć, dž/đ. // Vurguya ve č/ć, dž/đ seslerine dikkat edin.',
  spot: 'Which word do you hear? // Welches Wort hörst du? // Hangi kelimeyi duyuyorsunuz?',
  dcomp: 'Complete the dialogue. // Ergänze den Dialog. // Diyaloğu tamamlayın.',
};
const SUMM = 'Summarise the text in Bosnian. // Fasse den Text auf Bosnisch zusammen. // Metni Boşnakça özetleyin.';
// Extra checklist items for B2
const CK2 = {
  hedge: 'I softened my claims (možda, čini se, rekao bih …). // Ich habe Aussagen abgeschwächt (možda, čini se …). // İddialarımı yumuşattım (možda, čini se …).',
  struct: 'Introduction, body with arguments, conclusion. // Einleitung, Hauptteil mit Argumenten, Schluss. // Giriş, gerekçeli gelişme, sonuç.',
  both: 'I presented both sides fairly before giving my view. // Ich habe beide Seiten fair dargestellt. // Kendi görüşümden önce iki tarafı da adil biçimde sundum.',
  formal: 'I kept a formal register throughout. // Ich bin durchgehend formell geblieben. // Baştan sona resmî üslubu korudum.',
  ex: 'I supported my points with examples. // Ich habe meine Punkte mit Beispielen gestützt. // Görüşlerimi örneklerle destekledim.',
  conn2: 'I used B2 connectors (međutim, ipak, s druge strane, stoga, naime …). // Ich habe B2-Konnektoren verwendet. // B2 bağlaçları kullandım (međutim, ipak, stoga …).',
  facts: 'I did not present invented numbers as facts. // Ich habe keine erfundenen Zahlen als Fakten dargestellt. // Uydurma rakamları gerçekmiş gibi sunmadım.',
};
const ck2 = (...keys) => keys.map((k) => CK2[k] || x.CK[k] || k);
module.exports = { ...x, TN, qt, qm, qi, qs, qv, rd2, FIC, FICL, I2, SUMM, CK2, ck2 };
