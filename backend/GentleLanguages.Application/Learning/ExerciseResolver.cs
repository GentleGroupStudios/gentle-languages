using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;

namespace GentleLanguages.Application.Learning;

/// <summary>
/// Converts a stored multilingual exercise document (dist format, see scripts/content/build.ts) into the
/// API ExerciseDto shape (packages/shared-types/src/api.ts) for a given instruction language.
/// </summary>
public static class ExerciseResolver
{
    public static JsonObject Resolve(JsonObject dist, string targetLanguage, string instructionLanguage, string? audioBaseUrl = null)
    {
        var lang = instructionLanguage;
        var archetype = dist["archetype"]?.GetValue<string>() ?? "choice";
        var data = dist["data"] as JsonObject ?? new JsonObject();
        var audioText = dist["audio"]?["text"]?.GetValue<string>();

        var dto = new JsonObject
        {
            ["id"] = dist["id"]?.GetValue<string>(),
            ["type"] = dist["type"]?.GetValue<string>(),
            ["archetype"] = archetype,
            ["skill"] = dist["skill"]?.GetValue<string>(),
            ["difficulty"] = dist["difficulty"]?.GetValue<int>() ?? 1,
            ["xp"] = dist["xp"]?.GetValue<int>() ?? 5,
            ["level"] = dist["level"]?.GetValue<string>(),
            ["targetLanguage"] = targetLanguage,
            ["instructionLanguage"] = instructionLanguage,
            ["instruction"] = L10n.Text(dist["instruction"], lang),
            ["hint"] = L10n.Text(dist["hint"], lang),
            ["explanation"] = L10n.Text(dist["explanation"], lang),
            ["audio"] = audioText is null ? null : new JsonObject { ["text"] = audioText, ["lang"] = targetLanguage, ["url"] = null },
            ["image"] = dist["image"]?.GetValue<string>(),
            ["timeLimitSec"] = dist["timeLimitSec"]?.GetValue<int?>(),
            ["vocabularyIds"] = new JsonArray((dist["vocabularyIds"] as JsonArray ?? []).Select(x => (JsonNode?)JsonValue.Create(x?.GetValue<string>())).ToArray()),
            ["generated"] = dist["generated"]?.GetValue<bool>() ?? false,
            ["data"] = ResolveData(archetype, data, targetLanguage, lang),
        };
        return dto;
    }

    private static JsonArray Arr(IEnumerable<string> items) => new(items.Select(s => (JsonNode?)JsonValue.Create(s)).ToArray());
    private static bool IsTarget(JsonNode? n) => n is JsonValue;

    private static JsonObject ResolveData(string archetype, JsonObject d, string target, string lang)
    {
        switch (archetype)
        {
            case "choice":
            {
                var options = d["options"] as JsonArray ?? [];
                var correctNode = d["correct"];
                var correct = correctNode is JsonArray ca ? ca.Select(x => x!.GetValue<int>()).ToList() : [correctNode?.GetValue<int>() ?? 0];
                return new JsonObject
                {
                    ["question"] = L10n.Text(d["question"], lang),
                    ["questionIsTarget"] = IsTarget(d["question"]),
                    ["passage"] = L10n.Text(d["passage"], lang),
                    ["options"] = new JsonArray(options.Select(o => (JsonNode?)new JsonObject { ["text"] = L10n.Text(o, lang) ?? "", ["image"] = null }).ToArray()),
                    ["optionsAreTarget"] = options.Count > 0 && IsTarget(options[0]),
                    ["correct"] = new JsonArray(correct.Select(i => (JsonNode?)JsonValue.Create(i)).ToArray()),
                    ["multiple"] = correctNode is JsonArray { Count: > 1 },
                };
            }
            case "cloze":
                return new JsonObject
                {
                    ["text"] = d["text"]?.GetValue<string>() ?? "",
                    ["translation"] = L10n.Text(d["translation"], lang),
                    ["blanks"] = new JsonArray((d["blanks"] as JsonArray ?? []).Select(b => (JsonNode?)new JsonObject
                    {
                        ["answers"] = Arr(L10n.List(b?["answers"], lang)),
                        ["options"] = b?["options"] is JsonArray opts ? Arr(L10n.List(opts, lang)) : null,
                    }).ToArray()),
                };
            case "input":
            {
                var answersNode = d["answers"];
                var answerLangKind = d["answerLang"]?.GetValue<string>() ?? "target";
                var answerIsInstruction = answerLangKind == "instruction" || L10n.IsLocalized(answersNode);
                return new JsonObject
                {
                    ["question"] = L10n.Text(d["question"], lang) ?? "",
                    ["questionIsTarget"] = IsTarget(d["question"]),
                    ["answers"] = Arr(L10n.List(answersNode, lang)),
                    ["answerLang"] = answerIsInstruction ? lang : target,
                };
            }
            case "order":
                return new JsonObject
                {
                    ["question"] = L10n.Text(d["question"], lang),
                    ["items"] = Arr(L10n.List(d["items"], lang)),
                    ["distractors"] = Arr(L10n.List(d["distractors"], lang)),
                    ["unit"] = d["unit"]?.GetValue<string>() ?? "word",
                    ["alternatives"] = new JsonArray((d["alternatives"] as JsonArray ?? []).Select(a => (JsonNode?)Arr(L10n.List(a, lang))).ToArray()),
                };
            case "match":
            {
                var pairs = d["pairs"] as JsonArray ?? [];
                return new JsonObject
                {
                    ["pairs"] = new JsonArray(pairs.Select(p => (JsonNode?)new JsonObject
                    {
                        ["left"] = L10n.Text(p?["left"], lang) ?? "",
                        ["right"] = L10n.Text(p?["right"], lang) ?? "",
                    }).ToArray()),
                    ["leftIsTarget"] = pairs.Count > 0 && IsTarget(pairs[0]?["left"]),
                    ["rightIsTarget"] = pairs.Count > 0 && IsTarget(pairs[0]?["right"]),
                };
            }
            case "categorize":
                return new JsonObject
                {
                    ["categories"] = new JsonArray((d["categories"] as JsonArray ?? []).Select(c => (JsonNode?)new JsonObject
                    {
                        ["label"] = L10n.Text(c?["label"], lang) ?? "",
                        ["items"] = Arr(L10n.List(c?["items"], lang)),
                    }).ToArray()),
                };
            case "open":
                return new JsonObject
                {
                    ["task"] = L10n.Text(d["task"], lang) ?? "",
                    ["minWords"] = d["minWords"]?.GetValue<int?>(),
                    ["maxWords"] = d["maxWords"]?.GetValue<int?>(),
                    ["rubric"] = Arr(L10n.List(d["rubric"], lang)),
                    ["modelAnswer"] = d["modelAnswer"]?.GetValue<string>(),
                    ["sourceText"] = d["sourceText"]?.GetValue<string>(),
                    ["checklist"] = Arr((d["checklist"] as JsonArray ?? []).Select(x => L10n.Text(x, lang) ?? "").Where(s => s.Length > 0)),
                };
            case "speak":
                return new JsonObject
                {
                    ["text"] = d["text"]?.GetValue<string>(),
                    ["question"] = L10n.Text(d["question"], lang),
                    ["modelAnswer"] = d["modelAnswer"]?.GetValue<string>(),
                    ["expected"] = Arr(L10n.List(d["expected"], lang)),
                };
            case "roleplay":
                return new JsonObject
                {
                    ["setup"] = L10n.Text(d["setup"], lang) ?? "",
                    ["scenarioId"] = d["scenarioId"]?.GetValue<string>(),
                    ["turns"] = new JsonArray((d["turns"] as JsonArray ?? []).Select(t => (JsonNode?)new JsonObject
                    {
                        ["speaker"] = t?["speaker"]?.GetValue<string>() ?? "",
                        ["t"] = t?["t"]?.GetValue<string>() ?? "",
                        ["translation"] = L10n.Text(t?["translations"], lang),
                        ["learner"] = t?["learner"]?.GetValue<bool>() ?? false,
                        ["options"] = t?["options"] is JsonArray o ? Arr(L10n.List(o, lang)) : null,
                        ["correct"] = t?["correct"]?.GetValue<int?>(),
                    }).ToArray()),
                };
            case "flashcard":
                return new JsonObject
                {
                    ["front"] = L10n.Text(d["front"], lang) ?? "",
                    ["back"] = L10n.Text(d["back"], lang) ?? "",
                    ["vocabularyId"] = d["vocabularyId"]?.GetValue<string>(),
                    ["gender"] = d["gender"]?.GetValue<string>(),
                    ["plural"] = d["plural"]?.GetValue<string>(),
                    ["ipa"] = d["ipa"]?.GetValue<string>(),
                    ["example"] = d["example"]?.GetValue<string>(),
                    ["exampleTranslation"] = L10n.Text(d["exampleTranslation"], lang),
                };
            default:
                return (JsonObject)d.DeepClone();
        }
    }

    /// <summary>Short human-readable prompt for mistake lists.</summary>
    public static string PromptOf(JsonObject dto)
    {
        var d = dto["data"] as JsonObject;
        string? s = dto["archetype"]?.GetValue<string>() switch
        {
            "choice" => d?["question"]?.GetValue<string>() ?? d?["passage"]?.GetValue<string>(),
            "cloze" => d?["text"]?.GetValue<string>(),
            "input" => d?["question"]?.GetValue<string>(),
            "order" => d?["question"]?.GetValue<string>() ?? string.Join(" ", (d?["items"] as JsonArray ?? []).Select(x => x?.GetValue<string>())),
            "flashcard" => d?["front"]?.GetValue<string>(),
            "speak" => d?["text"]?.GetValue<string>() ?? d?["question"]?.GetValue<string>(),
            "open" => d?["task"]?.GetValue<string>(),
            _ => null,
        };
        s ??= dto["audio"]?["text"]?.GetValue<string>() ?? dto["type"]?.GetValue<string>() ?? "";
        return s.Length > 300 ? s[..300] + "…" : s;
    }
}
