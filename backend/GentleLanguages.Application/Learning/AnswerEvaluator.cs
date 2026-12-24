using System.Globalization;
using System.Text;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;

namespace GentleLanguages.Application.Learning;

public record MatchOptions(bool AcceptMissingDiacritics = true, bool AllowTypos = true, bool Lenient = false);

public record TextMatch(string Verdict, string? Feedback, string? Matched, double Score);

public record EvaluationResult(string Verdict, double Score, string? CorrectAnswer, string? Feedback, List<BlankDetail>? Details = null)
{
    public bool Accepted => Verdict is "correct" or "almost";
    public bool Graded => Verdict != "ungraded";
}

public record BlankDetail(int Index, bool Correct);

/// <summary>
/// Server-side port of packages/shared-types/src/evaluation.ts. Both are verified against
/// content/tests/answer-normalization.json — keep them behaviourally identical.
/// </summary>
public static partial class AnswerEvaluator
{
    [GeneratedRegex(@"[.,!?;:¡¿""«»„“”‚‘()\[\]{}…–—\-‐/\\*_~]+")]
    private static partial Regex Punct();
    [GeneratedRegex(@"\s+")]
    private static partial Regex Ws();
    [GeneratedRegex(@"(^|\s)'+|'+(?=\s|$)")]
    private static partial Regex EdgeApostrophes();
    [GeneratedRegex(@"[’ʼ`´]")]
    private static partial Regex Apostrophes();
    [GeneratedRegex(@"(\p{L})'\s+(?=\p{L})")]
    private static partial Regex FrenchElisionSpace();

    private static readonly CultureInfo Tr = CultureInfo.GetCultureInfo("tr-TR");
    private static readonly CultureInfo En = CultureInfo.GetCultureInfo("en-US");

    public static readonly Dictionary<string, (string, string)[]> MinimalPairs = new()
    {
        ["de"] = [("schon", "schön"), ("zahlen", "zählen"), ("drucken", "drücken"), ("wurde", "würde"), ("konnte", "könnte"), ("musste", "müsste"), ("mochte", "möchte"), ("fur", "für"), ("hatte", "hätte"), ("backer", "bäcker"), ("bruder", "brüder"), ("mutter", "mütter"), ("vater", "väter"), ("apfel", "äpfel")],
        ["tr"] = [("kiz", "kız"), ("acı", "açı"), ("sık", "şık"), ("kil", "kıl"), ("sis", "şiş"), ("ol", "öl"), ("kor", "kör"), ("us", "üs"), ("cam", "çam"), ("sut", "süt"), ("koy", "köy"), ("yuz", "yüz"), ("bas", "baş"), ("es", "eş")],
        ["bs"] = [("sto", "što"), ("kuca", "kuća"), ("zena", "žena"), ("sesir", "šešir"), ("cas", "čas"), ("sat", "šat"), ("kosa", "koša"), ("zito", "žito"), ("casa", "čaša"), ("lice", "liče")],
        ["es"] = [("ano", "año"), ("anos", "años"), ("papa", "papá"), ("mama", "mamá"), ("si", "sí"), ("tu", "tú"), ("el", "él"), ("mi", "mí"), ("te", "té"), ("se", "sé"), ("mas", "más"), ("esta", "está"), ("hablo", "habló"), ("pena", "peña"), ("cana", "caña"), ("sueno", "sueño")],
        ["fr"] = [("a", "à"), ("ou", "où"), ("la", "là"), ("du", "dû"), ("sur", "sûr"), ("mur", "mûr"), ("des", "dès"), ("cru", "crû"), ("fut", "fût"), ("jeune", "jeûne"), ("tache", "tâche"), ("foret", "forêt"), ("mais", "maïs"), ("notre", "nôtre"), ("votre", "vôtre"), ("prés", "près"), ("pêche", "péché"), ("pécher", "pêcher"), ("cote", "côte"), ("cote", "côté"), ("côte", "côté"), ("roder", "rôder"), ("pale", "pâle"), ("sale", "salé"), ("marche", "marché"), ("parle", "parlé"), ("aime", "aimé"), ("mange", "mangé"), ("travaille", "travaillé"), ("retraite", "retraité")],
        ["en"] = [],
    };

    public static string CaseFold(string s, string lang) => lang == "tr" ? s.ToLower(Tr) : s.ToLower(En);

    public static string Clean(string s) => Ws().Replace(Apostrophes().Replace(s.Normalize(NormalizationForm.FormC), "'"), " ").Trim();

    /// <summary>
    /// Mirrors normalizeAnswer in evaluation.ts. French: typographic spaces before ; : ! ? and inside « » vanish with the
    /// punctuation, "l' homme" equals "l'homme", and the ligatures œ/æ equal oe/ae.
    /// </summary>
    public static string Normalize(string s, string lang)
    {
        var t = Clean(s);
        if (lang == "fr") t = FrenchElisionSpace().Replace(t, "${1}'");
        t = Punct().Replace(t, " ");
        t = EdgeApostrophes().Replace(t, "$1");
        t = CaseFold(t, lang);
        if (lang == "fr") t = t.Replace("œ", "oe").Replace("æ", "ae");
        return Ws().Replace(t, " ").Trim();
    }

    public static string StripDiacritics(string s)
    {
        var t = s.Replace("ß", "ss").Replace("ı", "i").Replace("đ", "dj").Replace("Đ", "Dj").Normalize(NormalizationForm.FormD);
        var sb = new StringBuilder(t.Length);
        foreach (var ch in t)
        {
            var cat = CharUnicodeInfo.GetUnicodeCategory(ch);
            if (cat is not (UnicodeCategory.NonSpacingMark or UnicodeCategory.SpacingCombiningMark or UnicodeCategory.EnclosingMark)) sb.Append(ch);
        }
        return sb.ToString().Normalize(NormalizationForm.FormC);
    }

    private static int[] Runes(string s) => s.EnumerateRunes().Select(r => r.Value).ToArray();

    public static int EditDistance(string a, string b)
    {
        var A = Runes(a); var B = Runes(b);
        var d = new int[A.Length + 1, B.Length + 1];
        for (var i = 0; i <= A.Length; i++) d[i, 0] = i;
        for (var j = 0; j <= B.Length; j++) d[0, j] = j;
        for (var i = 1; i <= A.Length; i++)
        for (var j = 1; j <= B.Length; j++)
        {
            var cost = A[i - 1] == B[j - 1] ? 0 : 1;
            d[i, j] = Math.Min(Math.Min(d[i - 1, j] + 1, d[i, j - 1] + 1), d[i - 1, j - 1] + cost);
            if (i > 1 && j > 1 && A[i - 1] == B[j - 2] && A[i - 2] == B[j - 1]) d[i, j] = Math.Min(d[i, j], d[i - 2, j - 2] + 1);
        }
        return d[A.Length, B.Length];
    }

    private static int FirstDiff(string a, string b)
    {
        var A = Runes(a); var B = Runes(b);
        var i = 0;
        while (i < A.Length && i < B.Length && A[i] == B[i]) i++;
        return i;
    }

    private static bool IsTolerableTypo(string input, string expected)
    {
        var len = Runes(expected).Length;
        if (len < 5 || Runes(input).Length < 4) return false;
        if (EditDistance(input, expected) != 1) return false;
        return FirstDiff(input, expected) < len - 2;
    }

    private static bool IsMinimalPair(string a, string b, string lang) =>
        MinimalPairs.TryGetValue(lang, out var pairs) && pairs.Any(p => (a == p.Item1 && b == p.Item2) || (a == p.Item2 && b == p.Item1));

    private static string StripPunctKeepCase(string s) => Ws().Replace(Punct().Replace(s, ""), " ").Trim();

    private static TextMatch CompareOne(string input, string expected, string lang, MatchOptions o)
    {
        var nIn = Normalize(input, lang); var nEx = Normalize(expected, lang);
        if (nIn.Length == 0) return new("incorrect", null, expected, 0);
        if (nIn == nEx)
        {
            string? feedback = null;
            var pIn = StripPunctKeepCase(Clean(input)); var pEx = StripPunctKeepCase(Clean(expected));
            if (pIn != pEx && CaseFold(pIn, lang) == CaseFold(pEx, lang)) feedback = "case";
            return new("correct", feedback, expected, 1);
        }
        var tIn = nIn.Split(' '); var tEx = nEx.Split(' ');
        if (tIn.Length != tEx.Length) return new("incorrect", null, expected, 0);
        int diacritic = 0, typos = 0;
        for (var i = 0; i < tEx.Length; i++)
        {
            var a = tIn[i]; var b = tEx[i];
            if (a == b) continue;
            if (IsMinimalPair(a, b, lang)) return new("incorrect", null, expected, 0);
            if (StripDiacritics(a) == StripDiacritics(b))
            {
                if (o.Lenient || o.AcceptMissingDiacritics) { diacritic++; continue; }
                return new("incorrect", "missing_diacritic", expected, 0);
            }
            if ((o.AllowTypos || o.Lenient) && IsTolerableTypo(StripDiacritics(a), StripDiacritics(b))) { typos++; continue; }
            return new("incorrect", null, expected, 0);
        }
        var maxTypos = tEx.Length > 6 ? 2 : 1;
        if (typos > maxTypos) return new("incorrect", null, expected, 0);
        if (o.Lenient) return new("correct", null, expected, 1);
        return new("almost", typos > 0 ? "typo" : "missing_diacritic", expected, 0.9);
    }

    public static TextMatch MatchText(string input, IReadOnlyList<string> answers, string lang, MatchOptions? options = null)
    {
        var o = options ?? new MatchOptions();
        TextMatch best = new("incorrect", null, answers.FirstOrDefault(), 0);
        foreach (var a in answers)
        {
            var r = CompareOne(input, a, lang, o);
            if (r.Verdict == "correct") return r;
            if (r.Verdict == "almost" && best.Verdict != "almost") best = r;
        }
        return best;
    }

    private static List<string> Strings(JsonNode? n) => n is JsonArray a ? a.Select(x => x?.GetValue<string>() ?? "").ToList() : [];
    private static List<int> Ints(JsonNode? n) => n is JsonArray a ? a.Select(x => x?.GetValue<int>() ?? -1).ToList() : [];

    /// <summary>Evaluates a learner response (ExerciseResponse JSON) against a resolved ExerciseDto JSON.</summary>
    public static EvaluationResult Evaluate(JsonObject ex, JsonObject response, MatchOptions? options = null)
    {
        var o = options ?? new MatchOptions();
        var kind = response["kind"]?.GetValue<string>() ?? "";
        if (kind == "skipped") return new("ungraded", 0, null, null);
        var archetype = ex["archetype"]?.GetValue<string>();
        var target = ex["targetLanguage"]?.GetValue<string>() ?? "en";
        var d = ex["data"] as JsonObject ?? [];
        if (kind != archetype) return new("incorrect", 0, null, null);

        switch (archetype)
        {
            case "choice":
            {
                var correct = Ints(d["correct"]);
                var selected = Ints(response["selected"]);
                var ok = selected.Count == correct.Count && selected.OrderBy(x => x).SequenceEqual(correct.OrderBy(x => x));
                var opts = d["options"] as JsonArray ?? [];
                var answer = string.Join(", ", correct.Where(i => i >= 0 && i < opts.Count).Select(i => opts[i]?["text"]?.GetValue<string>()));
                return new(ok ? "correct" : "incorrect", ok ? 1 : 0, answer, null);
            }
            case "cloze":
            {
                var blanks = d["blanks"] as JsonArray ?? [];
                var values = Strings(response["values"]);
                var details = new List<(int Index, bool Correct, bool Almost)>();
                for (var i = 0; i < blanks.Count; i++)
                {
                    var answers = Strings(blanks[i]?["answers"]);
                    var v = i < values.Count ? values[i] : "";
                    if (blanks[i]?["options"] is JsonArray)
                    {
                        var ok = answers.Any(a => Normalize(a, target) == Normalize(v, target));
                        details.Add((i, ok, false));
                    }
                    else
                    {
                        var m = MatchText(v, answers, target, o);
                        details.Add((i, m.Verdict != "incorrect", m.Verdict == "almost"));
                    }
                }
                var okCount = details.Count(x => x.Correct);
                var text = d["text"]?.GetValue<string>() ?? "";
                for (var i = 0; i < blanks.Count; i++)
                {
                    var idx = text.IndexOf("___", StringComparison.Ordinal);
                    if (idx < 0) break;
                    text = text[..idx] + (Strings(blanks[i]?["answers"]).FirstOrDefault() ?? "") + text[(idx + 3)..];
                }
                var all = okCount == details.Count && details.Count > 0;
                var verdict = all ? (details.Any(x => x.Almost) ? "almost" : "correct") : "incorrect";
                var score = verdict == "almost" ? 0.9 : details.Count == 0 ? 0 : (double)okCount / details.Count;
                return new(verdict, score, text, okCount > 0 && !all ? "partial" : null, details.Select(x => new BlankDetail(x.Index, x.Correct)).ToList());
            }
            case "input":
            {
                var answers = Strings(d["answers"]);
                var lang = d["answerLang"]?.GetValue<string>() ?? target;
                var m = MatchText(response["value"]?.GetValue<string>() ?? "", answers, lang, o);
                return new(m.Verdict, m.Score, answers.FirstOrDefault(), m.Feedback);
            }
            case "order":
            {
                var seq = Normalize(string.Join(' ', Strings(response["sequence"])), target);
                var valid = new List<List<string>> { Strings(d["items"]) };
                if (d["alternatives"] is JsonArray alts) valid.AddRange(alts.Select(Strings));
                var ok = valid.Any(v => Normalize(string.Join(' ', v), target) == seq);
                var unit = d["unit"]?.GetValue<string>() ?? "word";
                return new(ok ? "correct" : "incorrect", ok ? 1 : 0, string.Join(unit == "word" ? " " : "\n", Strings(d["items"])), ok ? null : "word_order");
            }
            case "match":
            {
                var n = (d["pairs"] as JsonArray)?.Count ?? 0;
                var pairs = response["pairs"] as JsonArray ?? [];
                var seen = new HashSet<int>();
                var correct = 0;
                foreach (var p in pairs.OfType<JsonArray>())
                {
                    if (p.Count != 2) continue;
                    var l = p[0]!.GetValue<int>(); var r = p[1]!.GetValue<int>();
                    if (l == r && seen.Add(l)) correct++;
                }
                if (n == 0) return new("incorrect", 0, null, null);
                return new(correct == n ? "correct" : "incorrect", (double)correct / n, null, correct > 0 && correct < n ? "partial" : null);
            }
            case "categorize":
            {
                var assignments = response["assignments"] as JsonObject ?? [];
                int total = 0, ok = 0;
                var cats = d["categories"] as JsonArray ?? [];
                for (var ci = 0; ci < cats.Count; ci++)
                    foreach (var item in Strings(cats[ci]?["items"]))
                    {
                        total++;
                        if (assignments[item]?.GetValue<int>() == ci) ok++;
                    }
                return new(total > 0 && ok == total ? "correct" : "incorrect", total > 0 ? (double)ok / total : 0, null, ok > 0 && ok < total ? "partial" : null);
            }
            case "open":
            {
                var text = response["text"]?.GetValue<string>() ?? "";
                var words = text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length;
                var min = d["minWords"]?.GetValue<int?>() ?? 1;
                var model = d["modelAnswer"]?.GetValue<string>();
                if (words < Math.Max(1, min / 2)) return new("incorrect", 0, model, null);
                var checks = (d["checklist"] as JsonArray)?.Count ?? 0;
                var self = (response["selfAssessment"] as JsonArray)?.Count ?? 0;
                return new("ungraded", checks > 0 ? Math.Min(1, (double)self / checks) : 1, model, null);
            }
            case "speak":
            {
                var expected = Strings(d["expected"]);
                var t = d["text"]?.GetValue<string>();
                if (t is not null) expected.Add(t);
                var transcript = response["transcript"]?.GetValue<string>();
                var selfRating = response["selfRating"]?.GetValue<int?>();
                var assessment = response["assessmentScore"]?.GetValue<double?>();
                if (!string.IsNullOrWhiteSpace(transcript) && expected.Count > 0)
                {
                    var m = MatchText(transcript, expected, target, new MatchOptions(Lenient: true));
                    if (m.Verdict == "correct") return new("correct", assessment is { } a ? Math.Max(0.6, a / 100) : 1, expected[0], null);
                    return new(selfRating >= 3 ? "almost" : "incorrect", 0.5, expected[0], null);
                }
                if (selfRating is { } sr) return new(sr >= 3 ? "correct" : sr == 2 ? "almost" : "incorrect", (sr - 1) / 3.0, expected.FirstOrDefault() ?? d["modelAnswer"]?.GetValue<string>(), null);
                return new("ungraded", 0, expected.FirstOrDefault(), null);
            }
            case "roleplay":
            {
                var turns = (d["turns"] as JsonArray ?? []).Where(t => t?["learner"]?.GetValue<bool>() == true && t["options"] is JsonArray).ToList();
                var choices = Ints(response["choices"]);
                var ok = turns.Select((t, i) => i < choices.Count && choices[i] == t!["correct"]?.GetValue<int?>()).Count(x => x);
                var n = Math.Max(1, turns.Count);
                return new(ok == turns.Count ? "correct" : "incorrect", (double)ok / n, null, ok > 0 && ok < turns.Count ? "partial" : null);
            }
            case "flashcard":
            {
                var r = response["rating"]?.GetValue<int>() ?? 1;
                r = Math.Clamp(r, 1, 4);
                return new(r >= 3 ? "correct" : r == 2 ? "almost" : "incorrect", (r - 1) / 3.0, d["back"]?.GetValue<string>(), null);
            }
        }
        return new("incorrect", 0, null, null);
    }
}
