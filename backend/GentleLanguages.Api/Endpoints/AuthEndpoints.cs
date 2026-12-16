using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;
using GentleLanguages.Application.Common;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Api.Endpoints;

public static class AuthEndpoints
{
    private const string RefreshCookie = "gl_refresh";

    /// <summary>
    /// Web clients send "X-Client: web": the refresh token then travels only in an httpOnly, Secure, SameSite=Strict
    /// cookie scoped to /api/v1/auth and never in the response body, so page scripts cannot read it.
    /// Native clients keep it in SecureStore and send it in the body.
    /// </summary>
    private static bool IsWeb(HttpContext ctx) => string.Equals(ctx.Request.Headers["X-Client"], "web", StringComparison.OrdinalIgnoreCase);

    private static string? Device(HttpContext ctx)
    {
        var d = ctx.Request.Headers["X-Device"].ToString();
        if (string.IsNullOrWhiteSpace(d)) d = ctx.Request.Headers.UserAgent.ToString();
        return string.IsNullOrWhiteSpace(d) ? null : d.Length > 200 ? d[..200] : d;
    }

    private static string? Ip(HttpContext ctx) => ctx.Connection.RemoteIpAddress?.ToString();

    private static AuthResponse Deliver(HttpContext ctx, AuthResponse r)
    {
        if (!IsWeb(ctx) || r.RefreshToken is null) return r;
        ctx.Response.Cookies.Append(RefreshCookie, r.RefreshToken, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Strict,
            Path = "/api/v1/auth",
            Expires = r.RefreshTokenExpiresAt,
            IsEssential = true,
        });
        return r with { RefreshToken = null };
    }

    private static string? RefreshFrom(HttpContext ctx, RefreshRequest? body) =>
        !string.IsNullOrWhiteSpace(body?.RefreshToken) ? body!.RefreshToken : ctx.Request.Cookies[RefreshCookie];

    public static void MapAuthEndpoints(this RouteGroupBuilder api)
    {
        var g = api.MapGroup("/auth").WithTags("Auth");
        var limited = g.MapGroup("").RequireRateLimiting(Policies.AuthRate);

        limited.MapPost("/register", async (RegisterRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
            Results.Json(Deliver(ctx, await auth.RegisterAsync(req, Device(ctx), Ip(ctx), ct)), statusCode: 201));
        limited.MapPost("/login", async (LoginRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
            Deliver(ctx, await auth.LoginAsync(req, Device(ctx), Ip(ctx), ct)));
        limited.MapPost("/guest", async (GuestRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
            Deliver(ctx, await auth.GuestAsync(req, Device(ctx), Ip(ctx), ct)));
        limited.MapPost("/external", async (ExternalLoginRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
            Deliver(ctx, await auth.ExternalAsync(req, Device(ctx), Ip(ctx), ct)));
        limited.MapPost("/forgot-password", async (ForgotPasswordRequest req, AuthService auth, CancellationToken ct) =>
        {
            await auth.ForgotPasswordAsync(req, ct);
            return Results.NoContent();
        });
        limited.MapPost("/reset-password", async (ResetPasswordRequest req, AuthService auth, CancellationToken ct) =>
        {
            await auth.ResetPasswordAsync(req, ct);
            return Results.NoContent();
        });
        limited.MapPost("/verify-email", async (VerifyEmailRequest req, AuthService auth, CancellationToken ct) =>
        {
            await auth.VerifyEmailAsync(req, ct);
            return Results.NoContent();
        });

        g.MapPost("/upgrade-guest", async (UpgradeGuestRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
            Deliver(ctx, await auth.UpgradeGuestAsync(ctx.User.UserId(), req, Device(ctx), Ip(ctx), ct))).RequireAuthorization(Policies.User);

        g.MapPost("/refresh", async ([FromBody] RefreshRequest? req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            var token = RefreshFrom(ctx, req);
            if (string.IsNullOrWhiteSpace(token)) return Results.Problem(statusCode: 401, title: "Unauthorized", extensions: new Dictionary<string, object?> { ["code"] = "invalid_refresh_token" });
            return Results.Ok(Deliver(ctx, await auth.RefreshAsync(token, Device(ctx), Ip(ctx), ct)));
        }).RequireRateLimiting(Policies.AuthRate);

        g.MapPost("/logout", async ([FromBody] RefreshRequest? req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            await auth.LogoutAsync(RefreshFrom(ctx, req), ct);
            ctx.Response.Cookies.Delete(RefreshCookie, new CookieOptions { Path = "/api/v1/auth", Secure = true, SameSite = SameSiteMode.Strict });
            return Results.NoContent();
        });

        g.MapPost("/resend-verification", async (HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            await auth.ResendVerificationAsync(ctx.User.UserId(), ct);
            return Results.NoContent();
        }).RequireAuthorization(Policies.Registered).RequireRateLimiting(Policies.AuthRate);

        g.MapPost("/change-password", async (ChangePasswordRequest req, HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            await auth.ChangePasswordAsync(ctx.User.UserId(), req, ct);
            return Results.NoContent();
        }).RequireAuthorization(Policies.Registered).RequireRateLimiting(Policies.AuthRate);

        // Lets clients show only the sign-in options this server is configured for (no secrets returned).
        g.MapGet("/providers", (IOptions<ExternalAuthOptions> ext, IOptions<EmailOptions> email) => new AuthProvidersDto(
            Password: true,
            Guest: true,
            Google: !string.IsNullOrWhiteSpace(ext.Value.GoogleClientIds),
            Apple: !string.IsNullOrWhiteSpace(ext.Value.AppleBundleIds),
            EmailDelivery: !string.IsNullOrWhiteSpace(email.Value.SmtpHost)));

        g.MapGet("/sessions", async (HttpContext ctx, AuthService auth, [FromHeader(Name = "X-Refresh-Token")] string? current, CancellationToken ct) =>
            await auth.SessionsAsync(ctx.User.UserId(), current ?? ctx.Request.Cookies[RefreshCookie], ct)).RequireAuthorization(Policies.User);
        g.MapDelete("/sessions/{id:guid}", async (Guid id, HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            await auth.RevokeSessionAsync(ctx.User.UserId(), id, ct);
            return Results.NoContent();
        }).RequireAuthorization(Policies.User);
        g.MapDelete("/sessions", async (HttpContext ctx, AuthService auth, CancellationToken ct) =>
        {
            await auth.RevokeAllAsync(ctx.User.UserId(), ct);
            return Results.NoContent();
        }).RequireAuthorization(Policies.User);
    }
}

public record AuthProvidersDto(bool Password, bool Guest, bool Google, bool Apple, bool EmailDelivery);
