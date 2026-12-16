using GentleLanguages.Domain;

namespace GentleLanguages.Application.Learning;

/// <summary>
/// FSRS-5 (Free Spaced Repetition Scheduler) — https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-Algorithm
/// Ratings: 1 Again, 2 Hard, 3 Good, 4 Easy. Stability in days; difficulty 1..10.
/// Simplification documented in docs/ARCHITECTURE.md: learning steps are a single 10-minute step for
/// "Again"; all other intervals use FSRS stability at desired retention 0.9 with a 1-day minimum.
/// </summary>
public sealed class Fsrs
{
    public static readonly double[] DefaultWeights =
    [
        0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
        1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
    ];

    private const double Decay = -0.5;
    private static readonly double Factor = Math.Pow(0.9, 1 / Decay) - 1; // = 19/81
    private readonly double[] _w;
    public double DesiredRetention { get; }
    public double MaximumIntervalDays { get; }

    public Fsrs(double desiredRetention = 0.9, double maximumIntervalDays = 36500, double[]? weights = null)
    {
        _w = weights ?? DefaultWeights;
        DesiredRetention = desiredRetention;
        MaximumIntervalDays = maximumIntervalDays;
    }

    public record CardSnapshot(CardState State, double Stability, double Difficulty, int Reps, int Lapses, DateTime? LastReview);
    public record ScheduleResult(CardState State, double Stability, double Difficulty, int Reps, int Lapses, DateTime NextReview, double IntervalDays);

    public double Retrievability(double elapsedDays, double stability) =>
        stability <= 0 ? 0 : Math.Pow(1 + Factor * Math.Max(0, elapsedDays) / stability, Decay);

    public double NextInterval(double stability)
    {
        var interval = stability / Factor * (Math.Pow(DesiredRetention, 1 / Decay) - 1);
        return Math.Clamp(Math.Round(interval), 1, MaximumIntervalDays);
    }

    private double InitStability(int g) => Math.Max(_w[g - 1], 0.1);
    private double InitDifficulty(int g) => Math.Clamp(_w[4] - Math.Exp(_w[5] * (g - 1)) + 1, 1, 10);

    private double NextDifficulty(double d, int g)
    {
        var delta = -_w[6] * (g - 3);
        var damped = d + delta * (10 - d) / 9;
        return Math.Clamp(_w[7] * InitDifficulty(4) + (1 - _w[7]) * damped, 1, 10);
    }

    private double RecallStability(double d, double s, double r, int g)
    {
        var hard = g == 2 ? _w[15] : 1;
        var easy = g == 4 ? _w[16] : 1;
        return s * (Math.Exp(_w[8]) * (11 - d) * Math.Pow(s, -_w[9]) * (Math.Exp(_w[10] * (1 - r)) - 1) * hard * easy + 1);
    }

    private double ForgetStability(double d, double s, double r) =>
        Math.Min(s, _w[11] * Math.Pow(d, -_w[12]) * (Math.Pow(s + 1, _w[13]) - 1) * Math.Exp(_w[14] * (1 - r)));

    private double ShortTermStability(double s, int g) => s * Math.Exp(_w[17] * (g - 3 + _w[18]));

    public ScheduleResult Review(CardSnapshot card, int rating, DateTime now)
    {
        rating = Math.Clamp(rating, 1, 4);
        double s, d;
        var lapses = card.Lapses;
        if (card.State == CardState.New || card.Stability <= 0)
        {
            s = InitStability(rating);
            d = InitDifficulty(rating);
        }
        else
        {
            var elapsed = card.LastReview is { } lr ? (now - lr).TotalDays : 0;
            d = NextDifficulty(card.Difficulty, rating);
            if (elapsed < 1)
            {
                s = ShortTermStability(card.Stability, rating);
            }
            else
            {
                var r = Retrievability(elapsed, card.Stability);
                s = rating == 1 ? ForgetStability(card.Difficulty, card.Stability, r) : RecallStability(card.Difficulty, card.Stability, r, rating);
            }
            if (rating == 1 && card.State == CardState.Review) lapses++;
        }
        s = Math.Max(s, 0.1);

        if (rating == 1)
        {
            var state = card.State is CardState.Review or CardState.Relearning ? CardState.Relearning : CardState.Learning;
            return new(state, s, d, card.Reps + 1, lapses, now.AddMinutes(10), 10 / 1440.0);
        }
        var interval = NextInterval(s);
        return new(CardState.Review, s, d, card.Reps + 1, lapses, now.AddDays(interval), interval);
    }

    /// <summary>0..1 mastery used in UI: stability relative to a 30-day horizon.</summary>
    public static double Mastery(double stability, CardState state) =>
        state == CardState.New ? 0 : Math.Round(Math.Clamp(stability / 30.0, 0, 1), 3);

    /// <summary>Maps an exercise verdict to an FSRS rating.</summary>
    public static int RatingFromVerdict(string verdict, int timeMs) => verdict switch
    {
        "correct" when timeMs is > 0 and < 4000 => 4,
        "correct" => 3,
        "almost" => 2,
        _ => 1,
    };
}
