using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Headers;

using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Services;
using GentleLanguages.Domain;
using Google.Apis.Auth;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Protocols;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;
using Microsoft.IdentityModel.Tokens;

namespace GentleLanguages.Infrastructure.Services;

public static class AppClaims
{
    public const string Guest = "guest";
}

/// <summary>JWT access tokens (HMAC-SHA256) and opaque refresh tokens stored only as SHA-256 hashes.</summary>
public sealed class TokenService(IOptions<JwtOptions> options, TimeProvider clock) : ITokenService
{
    private readonly JwtOptions _o = options.Value;

    public (string Token, DateTime ExpiresAt) CreateAccessToken(AppUser user, IList<string> roles)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var expires = now.AddMinutes(_o.AccessTokenMinutes);
        var claims = new List<Claim>
        {
            new(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString("N")),
            new(AppClaims.Guest, user.IsGuest ? "true" : "false"),
            new("sstamp", user.SecurityStamp ?? ""),
        };
        if (!string.IsNullOrEmpty(user.Email)) claims.Add(new Claim(JwtRegisteredClaimNames.Email, user.Email));
        claims.AddRange(roles.Select(r => new Claim(ClaimTypes.Role, r)));
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_o.SigningKey));
        var token = new JwtSecurityToken(_o.Issuer, _o.Audience, claims, now, expires, new SigningCredentials(key, SecurityAlgorithms.HmacSha256));
        return (new JwtSecurityTokenHandler().WriteToken(token), expires);
    }

    public string CreateRefreshTokenValue() => Base64UrlEncoder.Encode(RandomNumberGenerator.GetBytes(48));

    public string Hash(string value) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(value)));
}

public sealed class CurrentUser(IHttpContextAccessor accessor) : ICurrentUser
{
    private ClaimsPrincipal? Principal => accessor.HttpContext?.User;

    public Guid? Id
    {
        get
        {
            var sub = Principal?.FindFirstValue(JwtRegisteredClaimNames.Sub) ?? Principal?.FindFirstValue(ClaimTypes.NameIdentifier);
            return Guid.TryParse(sub, out var id) ? id : null;
        }
    }

    public bool IsAuthenticated => Principal?.Identity?.IsAuthenticated == true && Id is not null;
    public bool IsGuest => Principal?.FindFirstValue(AppClaims.Guest) == "true";
    public string? Email => Principal?.FindFirstValue(JwtRegisteredClaimNames.Email) ?? Principal?.FindFirstValue(ClaimTypes.Email);
    public IReadOnlyList<string> Roles => Principal?.FindAll(ClaimTypes.Role).Select(c => c.Value).ToList() ?? [];
    public string? Ip => accessor.HttpContext?.Connection.RemoteIpAddress?.ToString();
    public bool IsInRole(string role) => Principal?.IsInRole(role) == true;
    public Guid RequireId() => Id ?? throw AppException.Unauthorized();
}

/// <summary>Writes administrative actions to the AuditLogs table. Details must never contain secrets or tokens.</summary>
public sealed class AuditLogger(IAppDbContext db, ICurrentUser user, TimeProvider clock) : IAuditLogger
{
    public async Task LogAsync(string action, string? entityType = null, string? entityId = null, object? details = null, CancellationToken ct = default)
    {
        var json = details is null ? null : JsonSerializer.Serialize(details, L10n.Json);
        db.AuditLogs.Add(new AuditLog
        {
            At = clock.GetUtcNow().UtcDateTime,
            UserId = user.Id,
            UserEmail = user.Email,
            Action = action,
            EntityType = entityType,
            EntityId = entityId?[..Math.Min(entityId.Length, 128)],
            Details = json is { Length: > 4000 } ? json[..4000] : json,
            Ip = user.Ip,
        });
        await db.SaveChangesAsync(ct);
    }
}

/// <summary>SMTP email. Without SMTP settings, emails are not sent and only the recipient domain and subject are logged.</summary>
public sealed class SmtpEmailSender(IOptions<EmailOptions> options, ILogger<SmtpEmailSender> log) : IEmailSender
{
    private readonly EmailOptions _o = options.Value;
    public bool IsConfigured => !string.IsNullOrWhiteSpace(_o.SmtpHost);

    public async Task SendAsync(string to, string subject, string htmlBody, CancellationToken ct = default)
    {
        if (!IsConfigured)
        {
            var domain = to.Contains('@') ? to[(to.IndexOf('@') + 1)..] : "?";
            log.LogWarning("Email not sent (SMTP not configured): to *@{Domain}, subject '{Subject}'", domain, subject);
            return;
        }
        // MailKit: port 465 = implicit TLS (SslOnConnect), otherwise STARTTLS when UseSsl (e.g. 587).
        var msg = new MimeKit.MimeMessage();
        msg.From.Add(new MimeKit.MailboxAddress(_o.FromName, _o.From));
        msg.To.Add(MimeKit.MailboxAddress.Parse(to));
        msg.Subject = subject;
        msg.Body = new MimeKit.BodyBuilder { HtmlBody = htmlBody, TextBody = HtmlToText(htmlBody) }.ToMessageBody();
        var security = _o.SmtpPort == 465 ? MailKit.Security.SecureSocketOptions.SslOnConnect
            : _o.UseSsl ? MailKit.Security.SecureSocketOptions.StartTls : MailKit.Security.SecureSocketOptions.None;
        using var client = new MailKit.Net.Smtp.SmtpClient { Timeout = 20000 };
        await client.ConnectAsync(_o.SmtpHost!, _o.SmtpPort, security, ct);
        if (!string.IsNullOrEmpty(_o.Username)) await client.AuthenticateAsync(_o.Username, _o.Password ?? "", ct);
        await client.SendAsync(new MailKit.SendRequest(msg), ct);
        await client.DisconnectAsync(true, ct);
        log.LogInformation("Email sent to *@{Domain}, subject '{Subject}'", to[(to.IndexOf('@') + 1)..], subject);
    }

    private static string HtmlToText(string html) =>
        WebUtility.HtmlDecode(System.Text.RegularExpressions.Regex.Replace(
            System.Text.RegularExpressions.Regex.Replace(html, @"<(br|/p|/h\d|/li)\s*/?>", "\n", System.Text.RegularExpressions.RegexOptions.IgnoreCase),
            "<[^>]+>", "")).Trim();
}

/// <summary>Validates Google and Apple identity tokens against the providers' published keys.</summary>
public sealed class ExternalTokenValidator(IOptions<ExternalAuthOptions> options, ILogger<ExternalTokenValidator> log) : IExternalTokenValidator
{
    private readonly ExternalAuthOptions _o = options.Value;
    private static readonly ConfigurationManager<OpenIdConnectConfiguration> AppleConfig = new(
        "https://appleid.apple.com/.well-known/openid-configuration", new OpenIdConnectConfigurationRetriever(), new HttpDocumentRetriever());

    public bool IsConfigured(string provider) => provider switch
    {
        "google" => !string.IsNullOrWhiteSpace(_o.GoogleClientIds),
        "apple" => !string.IsNullOrWhiteSpace(_o.AppleBundleIds),
        _ => false,
    };

    public async Task<(string Subject, string? Email, bool EmailVerified)> ValidateAsync(string provider, string idToken, CancellationToken ct)
    {
        if (!IsConfigured(provider)) throw AppException.Unavailable("provider_not_configured", $"Sign-in with {provider} is not configured.");
        try
        {
            if (provider == "google")
            {
                var payload = await GoogleJsonWebSignature.ValidateAsync(idToken, new GoogleJsonWebSignature.ValidationSettings { Audience = Csv.Split(_o.GoogleClientIds) });
                return (payload.Subject, payload.Email, payload.EmailVerified);
            }
            var config = await AppleConfig.GetConfigurationAsync(ct);
            var result = await new JwtSecurityTokenHandler().ValidateTokenAsync(idToken, new TokenValidationParameters
            {
                ValidIssuer = "https://appleid.apple.com",
                ValidAudiences = Csv.Split(_o.AppleBundleIds),
                IssuerSigningKeys = config.SigningKeys,
                ValidateLifetime = true,
            });
            if (!result.IsValid) throw result.Exception ?? new SecurityTokenException("invalid");
            var claims = result.ClaimsIdentity;
            var verified = claims.FindFirst("email_verified")?.Value is "true" or "True";
            return (claims.FindFirst(JwtRegisteredClaimNames.Sub)?.Value ?? claims.FindFirst(ClaimTypes.NameIdentifier)!.Value,
                claims.FindFirst(JwtRegisteredClaimNames.Email)?.Value ?? claims.FindFirst(ClaimTypes.Email)?.Value, verified);
        }
        catch (Exception e) when (e is InvalidJwtException or SecurityTokenException or ArgumentException)
        {
            log.LogInformation("Rejected {Provider} identity token: {Reason}", provider, e.GetType().Name);
            throw AppException.Unauthorized("invalid_external_token", "The sign-in token could not be verified.");
        }
    }
}

/// <summary>Stores cached audio on local disk below a configured folder; served by the API under /media.</summary>
public sealed class LocalFileStore(IOptions<SpeechOptions> options, IHostEnvironment env, IOptions<AppOptions> app) : IFileStore
{
    private string Root => Path.GetFullPath(Path.IsPathRooted(options.Value.AudioCachePath) ? options.Value.AudioCachePath : Path.Combine(env.ContentRootPath, options.Value.AudioCachePath));

    private string PathFor(string key)
    {
        var full = Path.GetFullPath(Path.Combine(Root, key.Replace('/', Path.DirectorySeparatorChar)));
        if (!full.StartsWith(Root, StringComparison.Ordinal)) throw AppException.Validation("key", "Invalid path.");
        return full;
    }

    public Task<bool> ExistsAsync(string key, CancellationToken ct) => Task.FromResult(File.Exists(PathFor(key)));

    public async Task SaveAsync(string key, byte[] data, CancellationToken ct)
    {
        var path = PathFor(key);
        Directory.CreateDirectory(Path.GetDirectoryName(path)!);
        var tmp = path + ".tmp";
        await File.WriteAllBytesAsync(tmp, data, ct);
        File.Move(tmp, path, overwrite: true);
    }

    public Task<Stream?> OpenAsync(string key, CancellationToken ct)
    {
        var path = PathFor(key);
        return Task.FromResult<Stream?>(File.Exists(path) ? File.OpenRead(path) : null);
    }

    public string UrlFor(string key) => $"{(app.Value.PublicApiUrl ?? "").TrimEnd('/')}/media/{key}";
}

public sealed class ProviderStatus(IEmailSender email, IHostEnvironment env, IAppDbContext db) : IProviderStatus
{
    public bool EmailConfigured => email.IsConfigured;
    public string EnvironmentName => env.EnvironmentName;
    public async Task<IReadOnlyList<string>> PendingMigrationsAsync(CancellationToken ct) =>
        db.Database.IsRelational() ? (await db.Database.GetPendingMigrationsAsync(ct)).ToList() : [];
}
