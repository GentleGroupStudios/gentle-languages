using GentleLanguages.Application.Contracts;

namespace GentleLanguages.Application.Common;

public record AiChatMessage(string Role, string Content);

/// <summary>A single completion request. When <see cref="JsonSchema"/> is set the provider must return JSON matching it.</summary>
public record AiRequest(
    string Feature,
    string System,
    IReadOnlyList<AiChatMessage> Messages,
    int MaxTokens,
    string? JsonSchema = null,
    string? Model = null);

public record AiCompletion(string Text, string Model, int InputTokens, int OutputTokens, bool Refused);

/// <summary>Large-language-model provider. Implementations live in Infrastructure; keys never leave the server.</summary>
public interface IAiProvider
{
    string Name { get; }
    bool Enabled { get; }
    Task<AiCompletion> CompleteAsync(AiRequest request, CancellationToken ct);
}

/// <summary>Speech recognition and (where verified) pronunciation assessment.</summary>
public interface ISpeechProvider
{
    string Name { get; }
    bool Enabled { get; }
    bool SupportsRecognition(string lang);
    bool SupportsPronunciation(string lang);
    Task<SpeechAssessmentDto> AssessAsync(Stream audio, string contentType, string referenceText, string lang, bool pronunciation, CancellationToken ct);
}

public record TtsAudio(byte[] Data, string ContentType, string Voice);

/// <summary>Cloud text-to-speech. Output is always synthetic and labelled as such.</summary>
public interface ITtsProvider
{
    string Name { get; }
    bool Enabled { get; }
    bool Supports(string lang);
    Task<TtsAudio> SynthesizeAsync(string text, string lang, string? voice, double rate, CancellationToken ct);
}

/// <summary>Blob storage for cached audio (local disk by default).</summary>
public interface IFileStore
{
    Task<bool> ExistsAsync(string key, CancellationToken ct);
    Task SaveAsync(string key, byte[] data, CancellationToken ct);
    Task<Stream?> OpenAsync(string key, CancellationToken ct);
    string UrlFor(string key);
}

public static class LanguageNames
{
    public static string English(string code) => code switch
    {
        "en" => "English",
        "de" => "German",
        "tr" => "Turkish",
        "bs" => "Bosnian",
        "es" => "Spanish",
        "fr" => "French",
        _ => code,
    };
}
