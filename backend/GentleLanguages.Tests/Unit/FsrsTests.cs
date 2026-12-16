using FluentAssertions;
using GentleLanguages.Application.Learning;
using GentleLanguages.Domain;

namespace GentleLanguages.Tests.Unit;

public class FsrsTests
{
    private readonly Fsrs _fsrs = new();
    private static readonly DateTime Now = new(2026, 1, 1, 12, 0, 0, DateTimeKind.Utc);
    private static readonly Fsrs.CardSnapshot New = new(CardState.New, 0, 0, 0, 0, null);

    [Fact]
    public void Retrievability_is_desired_retention_after_one_interval()
    {
        var stability = 10.0;
        _fsrs.Retrievability(stability, stability).Should().BeApproximately(0.9, 1e-9);
        _fsrs.Retrievability(0, stability).Should().Be(1);
    }

    [Fact]
    public void First_review_intervals_increase_with_rating()
    {
        var intervals = Enumerable.Range(1, 4).Select(r => _fsrs.Review(New, r, Now).IntervalDays).ToList();
        intervals.Should().BeInAscendingOrder();
        intervals[3].Should().BeGreaterThan(intervals[0]);
    }

    [Fact]
    public void Successful_reviews_grow_stability_and_interval()
    {
        var first = _fsrs.Review(New, 3, Now);
        var card = new Fsrs.CardSnapshot(first.State, first.Stability, first.Difficulty, first.Reps, first.Lapses, Now);
        var due = first.NextReview;
        var second = _fsrs.Review(card, 3, due);
        second.Stability.Should().BeGreaterThan(first.Stability);
        second.IntervalDays.Should().BeGreaterThan(first.IntervalDays);
        second.NextReview.Should().BeAfter(due);
    }

    [Fact]
    public void Forgetting_a_review_card_counts_a_lapse_and_shrinks_stability()
    {
        var card = new Fsrs.CardSnapshot(CardState.Review, 30, 5, 6, 0, Now.AddDays(-30));
        var result = _fsrs.Review(card, 1, Now);
        result.Lapses.Should().Be(1);
        result.Stability.Should().BeLessThan(30);
        result.State.Should().Be(CardState.Relearning);
    }

    [Fact]
    public void Difficulty_stays_in_range()
    {
        var card = New;
        var t = Now;
        for (var i = 0; i < 20; i++)
        {
            var r = _fsrs.Review(card, 1, t);
            r.Difficulty.Should().BeInRange(1, 10);
            card = new Fsrs.CardSnapshot(r.State, r.Stability, r.Difficulty, r.Reps, r.Lapses, t);
            t = r.NextReview;
        }
    }

    [Theory]
    [InlineData("incorrect", 3000, 1)]
    [InlineData("correct", 2000, 4)]
    public void Ratings_follow_verdicts(string verdict, int ms, int expected) =>
        Fsrs.RatingFromVerdict(verdict, ms).Should().Be(expected);
}
