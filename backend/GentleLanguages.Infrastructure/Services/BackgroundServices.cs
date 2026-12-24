using System.Net.Http.Json;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Services;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Infrastructure.Services;

public record PushMessage(string Token, string Title, string Body, string? DeepLink);

public interface IPushSender
{
    Task<IReadOnlyList<string>> SendAsync(IReadOnlyList<PushMessage> messages, CancellationToken ct);
}

/// <summary>Expo push service (works for both iOS and Android builds made with EAS). Returns tokens that are no longer valid.</summary>
public sealed class ExpoPushSender(HttpClient http, ILogger<ExpoPushSender> log) : IPushSender
{
    public async Task<IReadOnlyList<string>> SendAsync(IReadOnlyList<PushMessage> messages, CancellationToken ct)
    {
        var invalid = new List<string>();
        foreach (var chunk in messages.Where(m => m.Token.StartsWith("ExponentPushToken[", StringComparison.Ordinal)).Chunk(100))
        {
            var payload = chunk.Select(m => new { to = m.Token, title = m.Title, body = m.Body, sound = "default", data = new { url = m.DeepLink } });
            using var res = await http.PostAsJsonAsync("https://exp.host/--/api/v2/push/send", payload, ct);
            if (!res.IsSuccessStatusCode) { log.LogWarning("Expo push returned {Status}", (int)res.StatusCode); continue; }
            var body = await res.Content.ReadFromJsonAsync<ExpoResponse>(cancellationToken: ct);
            if (body?.Data is null) continue;
            for (var i = 0; i < body.Data.Count && i < chunk.Length; i++)
                if (body.Data[i].Details?.Error == "DeviceNotRegistered") invalid.Add(chunk[i].Token);
        }
        return invalid;
    }

    private sealed record ExpoResponse(List<ExpoTicket>? Data);
    private sealed record ExpoTicket(string? Status, ExpoDetails? Details);
    private sealed record ExpoDetails(string? Error);
}

/// <summary>Imports content packages on startup when Content:AutoImport is on and the package version changed.</summary>
public sealed class ContentAutoImportService(IServiceProvider services, IOptions<ContentOptions> options, ILogger<ContentAutoImportService> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        if (!options.Value.AutoImport) return;
        try
        {
            using var scope = services.CreateScope();
            var importer = scope.ServiceProvider.GetRequiredService<ContentImporter>();
            var available = importer.AvailableVersions();
            var imported = await importer.LastImportedVersionsAsync(stoppingToken);
            if (available.Count == 0 || available.All(kv => imported.GetValueOrDefault(kv.Key) == kv.Value))
            {
                log.LogInformation("Content is up to date");
                return;
            }
            var result = await importer.ImportFromDiskAsync("auto-import", onlyChanged: true, stoppingToken);
            log.LogInformation("Content auto-import finished with status {Status}", result.Status);
        }
        catch (Exception e) when (e is not OperationCanceledException)
        {
            log.LogError(e, "Content auto-import failed");
        }
    }
}

/// <summary>Hourly data retention: AI conversation history, expired refresh tokens, old sync logs.</summary>
public sealed class MaintenanceService(IServiceProvider services, IOptions<AiOptions> ai, TimeProvider clock, ILogger<MaintenanceService> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(1));
        do
        {
            try
            {
                using var scope = services.CreateScope();
                var db = scope.ServiceProvider.GetRequiredService<IAppDbContext>();
                var now = clock.GetUtcNow().UtcDateTime;
                var aiCutoff = now.AddDays(-Math.Max(1, ai.Value.ConversationRetentionDays));
                var conversations = await db.AiConversations.Where(c => c.UpdatedAt < aiCutoff).ExecuteDeleteAsync(stoppingToken);
                var tokens = await db.RefreshTokens.Where(t => t.ExpiresAt < now.AddDays(-30)).ExecuteDeleteAsync(stoppingToken);
                var syncLogs = await db.SyncOperations.Where(s => s.ProcessedAt < now.AddDays(-90)).ExecuteDeleteAsync(stoppingToken);
                if (conversations + tokens + syncLogs > 0)
                    log.LogInformation("Retention: removed {Conversations} AI conversations, {Tokens} refresh tokens, {SyncLogs} sync logs", conversations, tokens, syncLogs);
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                log.LogWarning(e, "Maintenance run failed");
            }
        } while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}

/// <summary>
/// Sends at most one gentle reminder per day to opted-in learners who have not practised yet,
/// at their chosen local time and never during quiet hours.
/// </summary>
public sealed class ReminderService(IServiceProvider services, TimeProvider clock, ILogger<ReminderService> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(10));
        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            try { await RunOnceAsync(stoppingToken); }
            catch (Exception e) when (e is not OperationCanceledException) { log.LogWarning(e, "Reminder run failed"); }
        }
    }

    public async Task RunOnceAsync(CancellationToken ct)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<IAppDbContext>();
        var push = scope.ServiceProvider.GetRequiredService<IPushSender>();
        var now = clock.GetUtcNow().UtcDateTime;

        var candidates = await db.UserSettings
            .Where(s => s.NotificationsEnabled && s.ReminderTime != null && db.UserDevices.Any(d => d.UserId == s.UserId))
            .ToListAsync(ct);
        var messages = new List<PushMessage>();
        foreach (var s in candidates)
        {
            var tz = TimeZoneInfo.TryFindSystemTimeZoneById(s.TimeZone, out var z) ? z : TimeZoneInfo.Utc;
            var local = TimeZoneInfo.ConvertTimeFromUtc(now, tz);
            var today = DateOnly.FromDateTime(local);
            if (s.LastReminderDate == today) continue;
            if (!TimeOnly.TryParse(s.ReminderTime, out var at)) continue;
            var nowTime = TimeOnly.FromDateTime(local);
            if (nowTime < at || nowTime > at.AddMinutes(30)) continue;
            if (InQuietHours(nowTime, s.QuietHoursStart, s.QuietHoursEnd)) continue;
            var practised = await db.DailyActivities.AnyAsync(a => a.UserId == s.UserId && a.Date == today && a.Xp > 0, ct);
            if (practised) continue;

            var streak = await db.UserStreaks.AsNoTracking().FirstOrDefaultAsync(x => x.UserId == s.UserId, ct);
            var (title, body) = Text(s.InterfaceLanguage, s.NotifyStreak && streak?.Current > 0 ? streak.Current : 0);
            var tokens = await db.UserDevices.Where(d => d.UserId == s.UserId).Select(d => d.Token).ToListAsync(ct);
            messages.AddRange(tokens.Select(t => new PushMessage(t, title, body, "gentle://learn")));
            s.LastReminderDate = today;
        }
        await db.SaveChangesAsync(ct);
        if (messages.Count == 0) return;
        var invalid = await push.SendAsync(messages, ct);
        if (invalid.Count > 0) await db.UserDevices.Where(d => invalid.Contains(d.Token)).ExecuteDeleteAsync(ct);
        log.LogInformation("Sent {Count} reminder notifications", messages.Count);
    }

    private static bool InQuietHours(TimeOnly now, string? start, string? end)
    {
        if (!TimeOnly.TryParse(start, out var s) || !TimeOnly.TryParse(end, out var e)) return false;
        return s <= e ? now >= s && now < e : now >= s || now < e;
    }

    private static (string Title, string Body) Text(string lang, int streak) => (lang, streak > 0) switch
    {
        ("de", true) => ("Deine Serie wartet", $"{streak} Tage in Folge – ein paar Minuten reichen heute schon."),
        ("de", false) => ("Zeit für eine kurze Lektion", "Ein paar Minuten heute bringen dich weiter."),
        ("tr", true) => ("Serin seni bekliyor", $"{streak} gündür devam ediyorsun – bugün birkaç dakika yeterli."),
        ("tr", false) => ("Kısa bir ders zamanı", "Bugün birkaç dakika bile seni ileri taşır."),
        ("bs", true) => ("Tvoj niz te čeka", $"{streak} dana zaredom – danas je dovoljno nekoliko minuta."),
        ("bs", false) => ("Vrijeme za kratku lekciju", "Već nekoliko minuta danas vodi te naprijed."),
        ("es", true) => ("Tu racha te espera", $"{streak} días seguidos: hoy bastan unos minutos."),
        ("es", false) => ("Hora de una lección corta", "Unos minutos hoy te harán avanzar."),
        ("fr", true) => ("Votre série vous attend", $"{streak} jours d’affilée : quelques minutes suffisent aujourd’hui."),
        ("fr", false) => ("C’est l’heure d’une courte leçon", "Quelques minutes aujourd’hui vous feront progresser."),
        (_, true) => ("Your streak is waiting", $"{streak} days in a row – a few minutes today is enough."),
        _ => ("Time for a short lesson", "A few minutes today will move you forward."),
    };
}
