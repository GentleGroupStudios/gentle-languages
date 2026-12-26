using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;

namespace GentleLanguages.Application.Learning;

/// <summary>Maps stored multilingual content JSON into localized DTOs.</summary>
public static class ContentMapper
{
    public static int WordCount(string text) => text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries).Length;

    public static int ReadingMinutes(int words, string level) =>
        Math.Max(1, (int)Math.Ceiling(words / (level switch { "A1" => 60.0, "A2" => 80.0, "B1" => 110.0, "B2" => 140.0, _ => 170.0 })));

    public static DialogueDto? Dialogue(JsonNode? n, string lang)
    {
        if (n is not JsonObject d) return null;
        return new DialogueDto(L10n.Text(d["title"], lang) ?? "", L10n.Text(d["context"], lang),
            (d["lines"] as JsonArray ?? []).Select(l => new DialogueLineDto(l?["speaker"]?.GetValue<string>() ?? "", l?["t"]?.GetValue<string>() ?? "", L10n.Text(l?["translations"], lang) ?? "")).ToList());
    }

    public static List<ReadingQuestionDto> Questions(JsonNode? n, string lang) =>
        (n as JsonArray ?? []).Select(q => new ReadingQuestionDto(q?["type"]?.GetValue<string>() ?? "mc_comprehension", L10n.Text(q?["question"], lang) ?? "",
            (q?["options"] as JsonArray ?? []).Select(o => L10n.Text(o, lang) ?? "").ToList(), q?["correct"]?.GetValue<int>() ?? 0, L10n.Text(q?["explanation"], lang))).ToList();

    public static ReadingDto? Reading(JsonNode? n, string lang, string level, string? id = null)
    {
        if (n is not JsonObject r) return null;
        var text = r["text"]?.GetValue<string>() ?? "";
        var words = WordCount(text);
        return new ReadingDto(id ?? r["id"]?.GetValue<string>(), L10n.Text(r["title"], lang) ?? "", r["genre"]?.GetValue<string>() ?? "story", text, L10n.Text(r["translation"], lang),
            (r["glossary"] as JsonArray ?? []).Select(g => new GlossaryDto(g?["t"]?.GetValue<string>() ?? "", L10n.Text(g?["translations"], lang) ?? "")).ToList(),
            Questions(r["questions"], lang), words, ReadingMinutes(words, level));
    }

    public static List<ExampleDto> Examples(JsonNode? n, string lang) =>
        (n as JsonArray ?? []).Select(e => new ExampleDto(e?["t"]?.GetValue<string>() ?? "", L10n.Text(e?["translations"], lang) ?? "")).ToList();

    public static VocabularyBriefDto Brief(VocabularyEntry v, string lang)
    {
        var data = L10n.Parse(v.DataJson) as JsonObject ?? [];
        var tr = v.Translations.Where(t => t.Language == lang).OrderBy(t => t.Order).Select(t => t.Text).ToList();
        if (tr.Count == 0) tr = v.Translations.Where(t => t.Language == "en").OrderBy(t => t.Order).Select(t => t.Text).ToList();
        return new VocabularyBriefDto(v.Id, v.Text, tr.FirstOrDefault() ?? "", tr, v.Pos, v.Gender, v.Plural, v.Ipa,
            data["example"]?["t"]?.GetValue<string>(), L10n.Text(data["example"]?["translations"], lang), v.Register, L10n.Text(data["notes"], lang), v.Image);
    }

    public static JsonObject ResolveExercise(Exercise e, string target, string instruction) =>
        ExerciseResolver.Resolve((JsonObject)JsonNode.Parse(e.PayloadJson)!, target, instruction);

    /// <summary>Builds a flashcard/recall exercise for a vocabulary entry (reviews, practice).</summary>
    public static JsonObject VocabularyExercise(VocabularyEntry v, IReadOnlyList<VocabularyEntry> distractorPool, string instruction, string mode, Random rnd)
    {
        var brief = Brief(v, instruction);
        string Tr(VocabularyEntry e) => Brief(e, instruction).Translation;
        // Distractors must not look like the answer or like each other, neither as target word nor as translation
        // (e.g. fr "salut" for both "Hallo" and "Tschüss", or "Hallo" vs "hallo").
        var seenText = new HashSet<string> { AnswerEvaluator.Normalize(v.Text, v.Language) };
        // all accepted translations count: "hi" (fr salut, coucou) must not be a distractor for "hello" (bonjour, salut)
        var seenTr = new HashSet<string>(brief.Translations.Append(brief.Translation).Select(x => AnswerEvaluator.Normalize(x, instruction)));
        var others = new List<VocabularyEntry>();
        foreach (var o in distractorPool.Where(o => o.Id != v.Id).OrderBy(_ => rnd.Next()))
        {
            if (others.Count == 3) break;
            var nt = AnswerEvaluator.Normalize(o.Text, v.Language);
            var ob = Brief(o, instruction);
            var ntrs = ob.Translations.Append(ob.Translation).Select(x => AnswerEvaluator.Normalize(x, instruction)).Where(x => x.Length > 0).ToList();
            if (nt.Length == 0 || ntrs.Count == 0 || seenText.Contains(nt) || ntrs.Any(seenTr.Contains)) continue;
            seenText.Add(nt); seenTr.UnionWith(ntrs); others.Add(o);
        }
        JsonObject dist;
        if (mode == "recall" || others.Count < 2)
        {
            dist = new JsonObject
            {
                ["id"] = $"rv-{v.Id}-recall", ["type"] = "vocabulary_recall", ["archetype"] = "input", ["skill"] = "vocabulary", ["difficulty"] = 2, ["xp"] = 3, ["level"] = v.Level,
                ["generated"] = true, ["vocabularyIds"] = new JsonArray(v.Id),
                ["data"] = new JsonObject { ["question"] = brief.Translation, ["answers"] = new JsonArray(v.Text), ["answerLang"] = "target" },
            };
            // Translation text is instruction-language: mark it localized so resolver flags questionIsTarget=false
            dist["data"]!["question"] = new JsonObject { [instruction] = brief.Translation };
        }
        else
        {
            var reverse = mode == "reverse";
            var options = others.Prepend(v).OrderBy(_ => rnd.Next()).ToList();
            var correct = options.IndexOf(v);
            dist = new JsonObject
            {
                ["id"] = $"rv-{v.Id}-{(reverse ? "rev" : "mc")}", ["type"] = reverse ? "reverse_translation" : "multiple_choice_translation", ["archetype"] = "choice",
                ["skill"] = "vocabulary", ["difficulty"] = 1, ["xp"] = 2, ["level"] = v.Level, ["generated"] = true, ["vocabularyIds"] = new JsonArray(v.Id),
                ["audio"] = reverse ? null : new JsonObject { ["text"] = v.Text },
                ["data"] = new JsonObject
                {
                    ["question"] = reverse ? new JsonObject { [instruction] = brief.Translation } : JsonValue.Create(v.Text),
                    ["options"] = new JsonArray(options.Select(o => reverse ? (JsonNode)JsonValue.Create(o.Text)! : new JsonObject { [instruction] = Tr(o) }).ToArray()),
                    ["correct"] = correct,
                },
            };
        }
        return ExerciseResolver.Resolve(dist, v.Language, instruction);
    }
}
