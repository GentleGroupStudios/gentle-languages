using System.Text.Json.Nodes;
using FluentAssertions;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;

namespace GentleLanguages.Tests.Unit;

/// <summary>Language registry, optional Spanish translations with English fallback, and Spanish answer normalisation.</summary>
public class LanguageSupportTests
{
    [Fact]
    public void Five_languages_are_supported()
    {
        Languages.All.Should().Equal("en", "de", "tr", "bs", "es");
        Languages.IsValid("es").Should().BeTrue();
        Languages.IsValid("hr").Should().BeFalse();
    }

    [Fact]
    public void Spanish_translations_are_optional_for_existing_content()
    {
        Languages.RequiredTranslations.Should().NotContain("es");
        var map = new JsonObject { ["en"] = "Hello", ["tr"] = "Merhaba", ["bs"] = "Zdravo" };
        L10n.Missing(map, "de").Should().BeEmpty();
        L10n.Missing(new JsonObject { ["de"] = "Hallo", ["tr"] = "Merhaba", ["bs"] = "Zdravo" }, "es").Should().Equal("en");
    }

    [Theory]
    [InlineData("""{"en":"Hello","de":"Hallo"}""")]
    [InlineData("""{"en":"Hello","de":"Hallo","es":""}""")]
    [InlineData("""{"en":"Hello","de":"Hallo","es":null}""")]
    public void Missing_spanish_falls_back_to_english(string json) =>
        L10n.Get(json, "es").Should().Be("Hello");

    [Fact]
    public void Spanish_is_used_when_present() =>
        L10n.Get("""{"en":"Hello","es":"Hola"}""", "es").Should().Be("Hola");

    [Theory]
    [InlineData("¿Cómo estás?", "cómo estás")]
    [InlineData("¡HOLA, MAÑANA!", "hola mañana")]
    [InlineData("  ¿Qué   tal?  ", "qué tal")]
    public void Spanish_inverted_punctuation_is_ignored(string input, string expected) =>
        AnswerEvaluator.Normalize(input, "es").Should().Be(expected);

    [Theory]
    [InlineData("¿Cuándo empieza la canción?", "cuando empieza la cancion", "almost")]
    [InlineData("¿Dónde está el baño?", "donde esta el baño", "incorrect")] // está/esta is a minimal pair
    [InlineData("Me gusta el pingüino.", "me gusta el pinguino", "almost")]
    [InlineData("Tengo un año.", "tengo un ano", "incorrect")] // año/ano is a minimal pair
    [InlineData("Sí, quiero.", "si quiero", "incorrect")]       // sí/si change meaning
    [InlineData("Sí, quiero.", "Sí quiero", "correct")]
    public void Spanish_accents_are_handled_leniently_except_minimal_pairs(string expected, string input, string verdict) =>
        AnswerEvaluator.MatchText(input, [expected], "es", new MatchOptions()).Verdict.Should().Be(verdict);
}
