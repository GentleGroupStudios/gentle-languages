using System.Text.Json;
using System.Text.Json.Nodes;
using GentleLanguages.Domain;

namespace GentleLanguages.Application.Common;

/// <summary>Helpers for multilingual JSON maps ({"en": "...", "de": "..."}).</summary>
public static class L10n
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { WriteIndented = false };

    /// <summary>True for an object whose keys are all supported language codes.</summary>
    public static bool IsLocalized(JsonNode? node) =>
        node is JsonObject o && o.Count > 0 && o.All(kv => Languages.IsValid(kv.Key));

    /// <summary>
    /// Picks the value for <paramref name="lang"/>, falling back to English, then any value. A missing, null or
    /// blank entry counts as absent (e.g. Spanish or French strings not yet added to older content fall back to English).
    /// </summary>
    public static JsonNode? Pick(JsonObject o, string lang)
    {
        if (o.TryGetPropertyValue(lang, out var v) && Present(v)) return v;
        if (o.TryGetPropertyValue("en", out var en) && Present(en)) return en;
        return o.Select(kv => kv.Value).FirstOrDefault(Present) ?? o.Select(kv => kv.Value).FirstOrDefault(x => x is not null);
    }

    private static bool Present(JsonNode? n) => n switch
    {
        null => false,
        // "…" alone is an authoring placeholder for "not translated yet": fall back like a missing value.
        JsonValue jv when jv.TryGetValue<string>(out var s) => !string.IsNullOrWhiteSpace(s) && s.Trim() is not ("…" or "..."),
        JsonArray a => a.Count > 0,
        _ => true,
    };

    /// <summary>Resolves a Text field (plain string or localized map) to a string.</summary>
    public static string? Text(JsonNode? node, string lang) => node switch
    {
        null => null,
        JsonValue v when v.TryGetValue<string>(out var s) => s,
        JsonObject o when IsLocalized(o) => Pick(o, lang) is JsonValue pv && pv.TryGetValue<string>(out var ps) ? ps
            : Pick(o, lang) is JsonArray pa ? pa.FirstOrDefault()?.GetValue<string>() : null,
        _ => null,
    };

    /// <summary>Resolves a list: plain string array, or localized map of arrays.</summary>
    public static List<string> List(JsonNode? node, string lang) => node switch
    {
        JsonArray a => a.Select(x => Text(x, lang)).Where(x => x is not null).Select(x => x!).ToList(),
        JsonObject o when IsLocalized(o) => Pick(o, lang) switch
        {
            JsonArray pa => pa.Select(x => x?.GetValue<string>()).Where(x => x is not null).Select(x => x!).ToList(),
            JsonValue pv when pv.TryGetValue<string>(out var s) => [s],
            _ => [],
        },
        JsonValue v when v.TryGetValue<string>(out var s) => [s],
        _ => [],
    };

    public static string Get(string? json, string lang)
    {
        if (string.IsNullOrWhiteSpace(json)) return "";
        try { return Text(JsonNode.Parse(json), lang) ?? ""; } catch (JsonException) { return ""; }
    }

    public static List<string> GetList(string? json, string lang)
    {
        if (string.IsNullOrWhiteSpace(json)) return [];
        try
        {
            return JsonNode.Parse(json) is JsonArray arr ? arr.Select(x => Text(x, lang) ?? "").Where(s => s.Length > 0).ToList() : [];
        }
        catch (JsonException) { return []; }
    }

    public static string Serialize(object? value) => JsonSerializer.Serialize(value, Json);
    public static JsonNode? Parse(string? json) => string.IsNullOrWhiteSpace(json) ? null : JsonNode.Parse(json);

    /// <summary>Returns required instruction languages missing from a localized map (see Languages.RequiredTranslations).</summary>
    public static IEnumerable<string> Missing(JsonObject o, string targetLanguage) =>
        Languages.RequiredTranslations.Where(l => l != targetLanguage && !o.ContainsKey(l));
}

public static class Csv
{
    public static List<string> Split(string? s) => string.IsNullOrWhiteSpace(s) ? [] : s.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
    public static string Join(IEnumerable<string> items) => string.Join(',', items);
}
