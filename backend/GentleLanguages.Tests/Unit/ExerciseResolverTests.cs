using System.Text.Json.Nodes;
using FluentAssertions;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;

namespace GentleLanguages.Tests.Unit;

public class ExerciseResolverTests
{
    private static JsonObject Choice(string options, string correct) => JsonNode.Parse($$"""
        { "id": "x", "type": "multiple_choice_translation", "archetype": "choice", "skill": "vocabulary", "generated": true,
          "data": { "question": "Tschüss", "options": {{options}}, "correct": {{correct}} } }
        """)!.AsObject();

    [Fact]
    public void Choice_options_that_look_the_same_in_the_instruction_language_are_merged()
    {
        // fr "salut" is the primary gloss of both "Hallo" and "Tschüss".
        var dist = Choice("""[{"en":"hello","fr":"salut"},{"en":"thanks","fr":"merci"},{"en":"bye","fr":"Salut !"},{"en":"yes","fr":"oui"}]""", "2");

        var fr = ExerciseResolver.Resolve(dist, "de", "fr");
        var texts = fr["data"]!["options"]!.AsArray().Select(o => o!["text"]!.GetValue<string>()).ToList();
        texts.Should().Equal("salut", "merci", "oui");
        fr["data"]!["correct"]!.AsArray().Select(x => x!.GetValue<int>()).Should().Equal(0);
        AnswerEvaluator.Evaluate(fr, JsonNode.Parse("""{"kind":"choice","selected":[0]}""")!.AsObject()).Verdict.Should().Be("correct");

        var en = ExerciseResolver.Resolve(dist, "de", "en");
        en["data"]!["options"]!.AsArray().Should().HaveCount(4);
        en["data"]!["correct"]!.AsArray().Select(x => x!.GetValue<int>()).Should().Equal(2);
    }

    [Fact]
    public void Target_language_options_differing_only_in_case_are_merged_and_the_answer_is_not_shown_twice()
    {
        var dist = Choice("""["Hallo","Danke","hallo","Bitte"]""", "0");
        var r = ExerciseResolver.Resolve(dist, "de", "en");
        r["data"]!["options"]!.AsArray().Select(o => o!["text"]!.GetValue<string>()).Should().Equal("Hallo", "Danke", "Bitte");
        r["data"]!["correct"]!.AsArray().Select(x => x!.GetValue<int>()).Should().Equal(0);
    }

    private static VocabularyEntry Word(string id, string text, string fr) => new()
    {
        Id = id, Language = "de", Text = text, Pos = "interjection",
        Translations = [new VocabularyTranslation { VocabularyEntryId = id, Language = "fr", Text = fr, IsPrimary = true }],
    };

    [Fact]
    public void Review_vocabulary_quiz_never_shows_the_same_option_twice_and_keeps_four_options()
    {
        var hallo = Word("hallo", "Hallo", "salut");
        var pool = new List<VocabularyEntry>
        {
            hallo, Word("hallo2", "hallo", "bonjour"), Word("tschuess", "Tschüss", "Salut !"), Word("servus", "Servus", "bonjour"),
            Word("danke", "Danke", "merci"), Word("bitte", "Bitte", "s'il te plaît"), Word("ja", "ja", "oui"), Word("nein", "nein", "non"),
        };
        for (var seed = 0; seed < 100; seed++)
        {
            foreach (var mode in new[] { "mc", "reverse" })
            {
                var ex = ContentMapper.VocabularyExercise(hallo, pool, "fr", mode, new Random(seed));
                var texts = ex["data"]!["options"]!.AsArray().Select(o => AnswerEvaluator.Normalize(o!["text"]!.GetValue<string>(), "fr")).ToList();
                texts.Should().HaveCount(4).And.OnlyHaveUniqueItems();
            }
        }
    }

    [Fact]
    public void Review_quiz_skips_a_distractor_that_shares_an_accepted_translation()
    {
        static VocabularyEntry W(string id, string text, params string[] fr) => new()
        {
            Id = id, Language = "en", Text = text, Pos = "interjection",
            Translations = fr.Select((t, i) => new VocabularyTranslation { VocabularyEntryId = id, Language = "fr", Text = t, IsPrimary = i == 0, Order = i }).ToList(),
        };
        var hello = W("hello", "hello", "bonjour", "salut");
        var pool = new List<VocabularyEntry> { hello, W("hi", "hi", "salut", "coucou"), W("bye", "bye", "au revoir"), W("thanks", "thanks", "merci"), W("yes", "yes", "oui") };
        for (var seed = 0; seed < 50; seed++)
        {
            var ex = ContentMapper.VocabularyExercise(hello, pool, "fr", "reverse", new Random(seed));
            ex["data"]!["options"]!.AsArray().Select(o => o!["text"]!.GetValue<string>()).Should().NotContain("hi").And.HaveCount(4);
        }
    }

    [Fact]
    public void Distinct_options_remaps_multiple_correct_indices()
    {
        var (options, correct) = ExerciseResolver.DistinctOptions(["a", "b", "A", "c", " b "], [3, 4], "en");
        options.Should().Equal("a", "b", "c");
        correct.Should().Equal(1, 2);
    }
}
