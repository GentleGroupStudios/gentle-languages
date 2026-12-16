using System.Text.Json;
using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Beta.Messages;
using GentleLanguages.Application.Common;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Infrastructure.Providers;

/// <summary>
/// Claude via the official Anthropic C# SDK. The API key is read from server configuration only.
/// Uses structured JSON output when a schema is given, adaptive thinking (the model default),
/// and server-side refusal fallbacks.
/// </summary>
public sealed class AnthropicAiProvider : IAiProvider
{
    private readonly AiOptions _options;
    private readonly ILogger<AnthropicAiProvider> _log;
    private readonly AnthropicClient? _client;

    public AnthropicAiProvider(IOptions<AiOptions> options, ILogger<AnthropicAiProvider> log)
    {
        _options = options.Value;
        _log = log;
        if (_options.Enabled && _options.Provider == "anthropic")
            _client = new AnthropicClient { ApiKey = _options.ApiKey };
    }

    public string Name => "anthropic";
    public bool Enabled => _client is not null;

    public async Task<AiCompletion> CompleteAsync(AiRequest request, CancellationToken ct)
    {
        if (_client is null) throw AppException.Unavailable("ai_unavailable", "AI features are not configured on this server.");
        var model = request.Model ?? _options.Model;

        var messages = new List<BetaMessageParam>();
        foreach (var m in request.Messages)
            messages.Add(m.Role == "assistant"
                ? new BetaAssistantMessageParam { Content = m.Content }
                : new BetaUserMessageParam { Content = m.Content });

        // Chat turns are short and latency-sensitive; writing evaluation benefits from more thinking.
        var effort = request.Feature == "writing" ? Effort.Medium : Effort.Low;
        var outputConfig = request.JsonSchema is { } schema
            ? new BetaOutputConfig { Effort = effort, Format = new BetaJsonOutputFormat { Schema = JsonSerializer.Deserialize<Dictionary<string, JsonElement>>(schema)! } }
            : new BetaOutputConfig { Effort = effort };

        var parameters = new MessageCreateParams
        {
            Model = model,
            MaxTokens = request.MaxTokens,
            System = request.System,
            Messages = messages,
            OutputConfig = outputConfig,
            CacheControl = new BetaCacheControlEphemeral(),
            Betas = ["server-side-fallback-2026-07-01"],
            Fallbacks = new Default(),
        };

        try
        {
            var response = await _client.Beta.Messages.Create(parameters, ct);
            var refused = response.StopReason == "refusal";
            var text = string.Concat(response.Content.Select(b => b.TryPickText(out var t) ? t.Text : ""));
            if (response.StopReason == "max_tokens")
                _log.LogWarning("AI response for {Feature} hit max_tokens ({MaxTokens})", request.Feature, request.MaxTokens);
            return new AiCompletion(text, response.Model, (int)response.Usage.InputTokens + (int)(response.Usage.CacheReadInputTokens ?? 0) + (int)(response.Usage.CacheCreationInputTokens ?? 0),
                (int)response.Usage.OutputTokens, refused);
        }
        catch (AnthropicRateLimitException e)
        {
            _log.LogWarning(e, "AI provider rate limited");
            throw AppException.Unavailable("ai_unavailable", "The AI service is busy. Please try again in a moment.");
        }
        catch (AnthropicApiException e)
        {
            // Never log prompts or learner messages; status and type only.
            _log.LogError("AI provider error {Status} for {Feature}", e.StatusCode, request.Feature);
            throw AppException.Unavailable("ai_unavailable", "The AI service is temporarily unavailable.");
        }
    }
}

/// <summary>Used when no AI provider is configured. The app stays fully usable without AI.</summary>
public sealed class DisabledAiProvider : IAiProvider
{
    public string Name => "none";
    public bool Enabled => false;
    public Task<AiCompletion> CompleteAsync(AiRequest request, CancellationToken ct) =>
        throw AppException.Unavailable("ai_unavailable", "AI features are not configured on this server.");
}
