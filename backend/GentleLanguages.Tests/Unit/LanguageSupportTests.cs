using System.Text.Json.Nodes;
using FluentAssertions;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;

namespace GentleLanguages.Tests.Unit;

/// <summary>Language registry, optional Spanish/French translations with English fallback, and Spanish/French answer normalisation.</summary>
public class LanguageSupportTests
{
    [Fact]
    public void Six_languages_are_supported()
    {
        Languages.All.Should().Equal("en", "de", "tr", "bs", "es", "fr");
        Languages.IsValid("es").Should().BeTrue();
        Languages.IsValid("fr").Should().BeTrue();
        Languages.IsValid("hr").Should().BeFalse();
    }

    [Fact]
    public void Spanish_translations_are_required()
    {
        Languages.RequiredTranslations.Should().Contain("es");
        var map = new JsonObject { ["en"] = "Hello", ["tr"] = "Merhaba", ["bs"] = "Zdravo", ["fr"] = "Bonjour" };
        L10n.Missing(map, "de").Should().Equal("es");
        map["es"] = "Hola";
        L10n.Missing(map, "de").Should().BeEmpty();
        L10n.Missing(new JsonObject { ["de"] = "Hallo", ["tr"] = "Merhaba", ["bs"] = "Zdravo", ["fr"] = "Bonjour" }, "es").Should().Equal("en");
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

    [Fact]
    public void French_translations_are_required()
    {
        Languages.RequiredTranslations.Should().Equal("en", "de", "tr", "bs", "es", "fr");
        var map = new JsonObject { ["en"] = "Hello", ["tr"] = "Merhaba", ["bs"] = "Zdravo", ["es"] = "Hola" };
        L10n.Missing(map, "de").Should().Equal("fr");
        map["fr"] = "Bonjour";
        L10n.Missing(map, "de").Should().BeEmpty();
        L10n.Missing(new JsonObject { ["de"] = "Hallo", ["tr"] = "Merhaba", ["bs"] = "Zdravo", ["es"] = "Hola" }, "fr").Should().Equal("en");
    }

    [Theory]
    [InlineData("""{"en":"Hello","de":"Hallo"}""")]
    [InlineData("""{"en":"Hello","de":"Hallo","fr":""}""")]
    [InlineData("""{"en":"Hello","de":"Hallo","fr":null}""")]
    public void Missing_french_falls_back_to_english(string json) =>
        L10n.Get(json, "fr").Should().Be("Hello");

    [Fact]
    public void French_is_used_when_present() =>
        L10n.Get("""{"en":"Hello","fr":"Bonjour"}""", "fr").Should().Be("Bonjour");

    [Theory]
    [InlineData("Bonjour\u00a0!", "bonjour")]
    [InlineData("« Ça va\u202f? »", "ça va")]
    [InlineData("J’ai faim ; et toi ?", "j'ai faim et toi")]
    [InlineData("L' école", "l'école")]
    [InlineData("Un ŒUF, une sœur", "un oeuf une soeur")]
    public void French_typography_is_normalised(string input, string expected) =>
        AnswerEvaluator.Normalize(input, "fr").Should().Be(expected);

    [Theory]
    [InlineData("Il va à Lyon.", "il va a lyon", "incorrect")]       // a/à is a minimal pair
    [InlineData("Où habites-tu ?", "ou habites-tu", "incorrect")]    // ou/où
    [InlineData("Je suis sûr.", "je suis sur", "incorrect")]         // sûr/sur
    [InlineData("Le garçon est très gentil.", "le garcon est tres gentil", "almost")]
    [InlineData("C’est un œuf.", "c'est un oeuf", "correct")]
    [InlineData("J’habite à Paris.", "J' habite à Paris !", "correct")]
    public void French_accents_are_handled_leniently_except_minimal_pairs(string expected, string input, string verdict) =>
        AnswerEvaluator.MatchText(input, [expected], "fr", new MatchOptions()).Verdict.Should().Be(verdict);

    [Fact]
    public void French_only_rules_do_not_change_other_languages() =>
        AnswerEvaluator.Normalize("L' œuf", "en").Should().Be("l œuf");
}
