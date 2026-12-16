using System.Text.Json;
using FluentAssertions;
using GentleLanguages.Application.Learning;

namespace GentleLanguages.Tests.Unit;

/// <summary>Runs the shared vectors in content/tests/answer-normalization.json (also used by the TypeScript evaluator).</summary>
public class AnswerEvaluatorTests
{
    public static IEnumerable<object[]> Vectors()
    {
        using var doc = JsonDocument.Parse(File.ReadAllText(Path.Combine(TestPaths.RepoRoot, "content", "tests", "answer-normalization.json")));
        var i = 0;
        foreach (var c in doc.RootElement.GetProperty("cases").EnumerateArray())
            yield return [i++, c.GetRawText()];
    }

    [Theory]
    [MemberData(nameof(Vectors))]
    public void Shared_vector_matches(int index, string json)
    {
        using var doc = JsonDocument.Parse(json);
        var c = doc.RootElement;
        var answers = c.GetProperty("answers").EnumerateArray().Select(a => a.GetString()!).ToList();
        var options = new MatchOptions();
        if (c.TryGetProperty("options", out var o))
        {
            if (o.TryGetProperty("acceptMissingDiacritics", out var d)) options = options with { AcceptMissingDiacritics = d.GetBoolean() };
            if (o.TryGetProperty("allowTypos", out var t)) options = options with { AllowTypos = t.GetBoolean() };
            if (o.TryGetProperty("lenient", out var l)) options = options with { Lenient = l.GetBoolean() };
        }
        var result = AnswerEvaluator.MatchText(c.GetProperty("input").GetString()!, answers, c.GetProperty("lang").GetString()!, options);
        result.Verdict.Should().Be(c.GetProperty("verdict").GetString(), $"case #{index}: {json}");
        if (c.TryGetProperty("feedback", out var f))
            result.Feedback.Should().Be(f.ValueKind == JsonValueKind.Null ? null : f.GetString(), $"case #{index}");
    }

    [Theory]
    [InlineData("İstanbul", "tr", "istanbul")]
    [InlineData("IRMAK", "tr", "ırmak")]
    [InlineData("STRASSE", "de", "strasse")]
    public void Case_folding_respects_language(string input, string lang, string expected) =>
        AnswerEvaluator.CaseFold(input, lang).Should().Be(expected);

    [Fact]
    public void Edit_distance_is_symmetric_and_correct()
    {
        AnswerEvaluator.EditDistance("kitten", "sitting").Should().Be(3);
        AnswerEvaluator.EditDistance("sitting", "kitten").Should().Be(3);
        AnswerEvaluator.EditDistance("", "abc").Should().Be(3);
    }
}
