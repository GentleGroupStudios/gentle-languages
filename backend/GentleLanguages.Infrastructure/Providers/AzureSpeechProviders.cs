using System.Net.Http.Headers;
using System.Security;
using System.Text;
using System.Text.Json;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Infrastructure.Providers;

internal static class AzureLocales
{
    public static string For(string lang) => lang switch
    {
        "en" => "en-GB",
        "de" => "de-DE",
        "tr" => "tr-TR",
        "bs" => "bs-BA",
        "es" => "es-ES",
        "fr" => "fr-FR",
        _ => throw AppException.Validation("lang", "Unsupported language."),
    };

    public static string DefaultVoice(string lang) => lang switch
    {
        "en" => "en-GB-SoniaNeural",
        "de" => "de-DE-KatjaNeural",
        "tr" => "tr-TR-EmelNeural",
        "bs" => "bs-BA-VesnaNeural",
        "es" => "es-ES-ElviraNeural",
        "fr" => "fr-FR-DeniseNeural",
        _ => throw AppException.Validation("lang", "Unsupported language."),
    };
}

/// <summary>
/// Azure AI Speech short-audio REST API. Pronunciation assessment is only requested for languages listed in
/// Speech:PronunciationAssessmentLanguages (verify support with Azure before enabling a language).
/// Audio is streamed to Azure and never stored by this server.
/// </summary>
public sealed class AzureSpeechProvider(HttpClient http, IOptions<SpeechOptions> options, ILogger<AzureSpeechProvider> log) : ISpeechProvider
{
    private readonly SpeechOptions _o = options.Value;
    private static readonly string[] AcceptedTypes = ["audio/wav", "audio/x-wav", "audio/wave", "audio/ogg", "audio/webm"];

    public string Name => "azure";
    public bool Enabled => _o.Enabled && _o.Provider == "azure";
    public bool SupportsRecognition(string lang) => Csv.Split(_o.RecognitionLanguages).Contains(lang);
    public bool SupportsPronunciation(string lang) => Csv.Split(_o.PronunciationAssessmentLanguages).Contains(lang);

    public async Task<SpeechAssessmentDto> AssessAsync(Stream audio, string contentType, string referenceText, string lang, bool pronunciation, CancellationToken ct)
    {
        var baseType = contentType.Split(';')[0].Trim().ToLowerInvariant();
        if (!AcceptedTypes.Contains(baseType))
            throw AppException.Validation("audio", "Audio must be WAV (16 kHz PCM) or Ogg/Opus.");
        var azureType = baseType is "audio/ogg" or "audio/webm" ? "audio/ogg; codecs=opus" : "audio/wav; codecs=audio/pcm; samplerate=16000";

        var url = $"https://{_o.Region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language={AzureLocales.For(lang)}&format=detailed";
        using var req = new HttpRequestMessage(HttpMethod.Post, url);
        req.Headers.Add("Ocp-Apim-Subscription-Key", _o.Key);
        req.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        if (pronunciation)
        {
            var config = JsonSerializer.Serialize(new { ReferenceText = referenceText, GradingSystem = "HundredMark", Granularity = "Word", Dimension = "Comprehensive", EnableMiscue = true });
            req.Headers.Add("Pronunciation-Assessment", Convert.ToBase64String(Encoding.UTF8.GetBytes(config)));
        }
        req.Content = new StreamContent(audio);
        req.Content.Headers.TryAddWithoutValidation("Content-Type", azureType);

        using var res = await http.SendAsync(req, ct);
        if (!res.IsSuccessStatusCode)
        {
            log.LogWarning("Azure speech returned {Status}", (int)res.StatusCode);
            throw AppException.Unavailable("speech_unavailable", "Speech recognition is temporarily unavailable.");
        }
        using var doc = JsonDocument.Parse(await res.Content.ReadAsStringAsync(ct));
        var root = doc.RootElement;
        var status = root.TryGetProperty("RecognitionStatus", out var st) ? st.GetString() : null;
        if (status != "Success" || !root.TryGetProperty("NBest", out var nbest) || nbest.GetArrayLength() == 0)
            return new SpeechAssessmentDto(Name, "", false, null, [], null);

        var best = nbest[0];
        var transcript = best.TryGetProperty("Display", out var d) ? d.GetString() ?? "" : root.TryGetProperty("DisplayText", out var dt) ? dt.GetString() ?? "" : "";
        PronunciationScores? scores = null;
        var words = new List<WordScore>();
        if (pronunciation)
        {
            var pa = best.TryGetProperty("PronunciationAssessment", out var p) ? p : best;
            scores = new PronunciationScores(Num(pa, "AccuracyScore"), Num(pa, "FluencyScore"), Num(pa, "CompletenessScore"), Num(pa, "PronScore"));
        }
        if (best.TryGetProperty("Words", out var ws))
            foreach (var w in ws.EnumerateArray())
            {
                var wpa = w.TryGetProperty("PronunciationAssessment", out var x) ? x : w;
                words.Add(new WordScore(w.GetProperty("Word").GetString() ?? "",
                    pronunciation ? Num(wpa, "AccuracyScore") : null,
                    pronunciation && wpa.TryGetProperty("ErrorType", out var et) && et.GetString() is { } err && err != "None" ? err : null));
            }
        return new SpeechAssessmentDto(Name, transcript, true, scores, words,
            pronunciation ? "Automatic pronunciation feedback for practice. It can be inaccurate and is not an official assessment." : null);
    }

    private static double Num(JsonElement e, string name) => e.TryGetProperty(name, out var v) && v.TryGetDouble(out var d) ? Math.Round(d, 1) : 0;
}

/// <summary>Azure neural text-to-speech. The audio is synthetic and is labelled as such in every response.</summary>
public sealed class AzureTtsProvider(HttpClient http, IOptions<SpeechOptions> options, ILogger<AzureTtsProvider> log) : ITtsProvider
{
    private readonly SpeechOptions _o = options.Value;

    public string Name => "azure";
    public bool Enabled => _o.Enabled && _o.Provider == "azure";
    public bool Supports(string lang) => Csv.Split(_o.TtsLanguages).Contains(lang);

    public async Task<TtsAudio> SynthesizeAsync(string text, string lang, string? voice, double rate, CancellationToken ct)
    {
        var locale = AzureLocales.For(lang);
        var v = string.IsNullOrWhiteSpace(voice) || !voice.StartsWith(locale, StringComparison.OrdinalIgnoreCase) ? AzureLocales.DefaultVoice(lang) : voice;
        var pct = (int)Math.Round((rate - 1.0) * 100);
        var ssml = $"<speak version='1.0' xml:lang='{locale}'><voice name='{SecurityElement.Escape(v)}'><prosody rate='{(pct >= 0 ? "+" : "")}{pct}%'>{SecurityElement.Escape(text)}</prosody></voice></speak>";

        using var req = new HttpRequestMessage(HttpMethod.Post, $"https://{_o.Region}.tts.speech.microsoft.com/cognitiveservices/v1");
        req.Headers.Add("Ocp-Apim-Subscription-Key", _o.Key);
        req.Headers.Add("X-Microsoft-OutputFormat", "audio-24khz-48kbitrate-mono-mp3");
        req.Headers.UserAgent.ParseAdd("gentle-languages");
        req.Content = new StringContent(ssml, Encoding.UTF8, "application/ssml+xml");
        using var res = await http.SendAsync(req, ct);
        if (!res.IsSuccessStatusCode)
        {
            log.LogWarning("Azure TTS returned {Status}", (int)res.StatusCode);
            throw AppException.Unavailable("tts_unavailable", "Cloud text-to-speech is temporarily unavailable. Use device speech instead.");
        }
        return new TtsAudio(await res.Content.ReadAsByteArrayAsync(ct), "audio/mpeg", v);
    }
}

public sealed class DisabledSpeechProvider : ISpeechProvider
{
    public string Name => "none";
    public bool Enabled => false;
    public bool SupportsRecognition(string lang) => false;
    public bool SupportsPronunciation(string lang) => false;
    public Task<SpeechAssessmentDto> AssessAsync(Stream audio, string contentType, string referenceText, string lang, bool pronunciation, CancellationToken ct) =>
        throw AppException.Unavailable("speech_unavailable", "Speech recognition is not configured.");
}

public sealed class DisabledTtsProvider : ITtsProvider
{
    public string Name => "none";
    public bool Enabled => false;
    public bool Supports(string lang) => false;
    public Task<TtsAudio> SynthesizeAsync(string text, string lang, string? voice, double rate, CancellationToken ct) =>
        throw AppException.Unavailable("tts_unavailable", "Cloud text-to-speech is not configured. Use device speech instead.");
}
