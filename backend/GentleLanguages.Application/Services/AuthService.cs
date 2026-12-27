using System.Net;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using System.Text;

namespace GentleLanguages.Application.Services;

public interface IExternalTokenValidator
{
    /// <summary>Returns (subject, email, emailVerified) or throws AppException.</summary>
    Task<(string Subject, string? Email, bool EmailVerified)> ValidateAsync(string provider, string idToken, CancellationToken ct);
    bool IsConfigured(string provider);
}

public class AuthService(
    UserManager<AppUser> users,
    IAppDbContext db,
    ITokenService tokens,
    IEmailSender email,
    IExternalTokenValidator external,
    IAuditLogger audit,
    IOptions<JwtOptions> jwt,
    IOptions<AppOptions> app,
    TimeProvider clock,
    ILogger<AuthService> logger)
{
    private DateTime Now => clock.GetUtcNow().UtcDateTime;

    public async Task<UserDto> ToUserDto(AppUser u) =>
        new(u.Id, u.IsGuest ? null : u.Email, u.DisplayName, u.IsGuest, u.EmailConfirmed, (await users.GetRolesAsync(u)).ToList(), u.CreatedAt);

    private static void EnsureLanguage(string lang)
    {
        if (!Languages.IsValid(lang)) throw AppException.Validation("interfaceLanguage", "Unsupported language");
    }

    private static AppException IdentityErrors(IdentityResult r)
    {
        var errors = r.Errors.GroupBy(e => e.Code.Contains("Password") ? "password" : e.Code.Contains("Email") || e.Code.Contains("UserName") ? "email" : "general")
            .ToDictionary(g => g.Key, g => g.Select(e => e.Description).ToArray());
        if (r.Errors.Any(e => e.Code is "DuplicateEmail" or "DuplicateUserName"))
            return new AppException(409, "email_taken", "Email already registered", null, errors);
        return AppException.Validation(errors);
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest req, string? device, string? ip, CancellationToken ct)
    {
        EnsureLanguage(req.InterfaceLanguage);
        if (!req.AcceptTerms) throw AppException.Validation("acceptTerms", "Terms must be accepted");
        var user = new AppUser
        {
            UserName = req.Email.Trim(), Email = req.Email.Trim(), DisplayName = req.DisplayName.Trim(), CreatedAt = Now,
            Settings = new UserSettings { InterfaceLanguage = req.InterfaceLanguage },
        };
        var result = await users.CreateAsync(user, req.Password);
        if (!result.Succeeded) throw IdentityErrors(result);
        await users.AddToRoleAsync(user, Roles.User);
        RecordTermsConsent(user.Id);
        await db.SaveChangesAsync(ct);
        await SendVerificationEmail(user, ct);
        await audit.LogAsync("auth.register", "user", user.Id.ToString(), ct: ct);
        return await IssueAsync(user, device, ip, ct);
    }

    private void RecordTermsConsent(Guid userId)
    {
        db.ConsentRecords.Add(new ConsentRecord { UserId = userId, Type = "terms", Version = LegalService.CurrentVersion, Granted = true });
        db.ConsentRecords.Add(new ConsentRecord { UserId = userId, Type = "privacy", Version = LegalService.CurrentVersion, Granted = true });
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest req, string? device, string? ip, CancellationToken ct)
    {
        var user = await users.FindByEmailAsync(req.Email.Trim());
        if (user is null || user.IsGuest) throw AppException.Unauthorized("invalid_credentials", "Invalid email or password");
        if (await users.IsLockedOutAsync(user)) throw AppException.Unauthorized("account_locked", "Account temporarily locked after failed attempts. Try again later.");
        if (!await users.CheckPasswordAsync(user, req.Password))
        {
            await users.AccessFailedAsync(user);
            throw AppException.Unauthorized("invalid_credentials", "Invalid email or password");
        }
        await users.ResetAccessFailedCountAsync(user);
        if (user.SuspendedAt is not null) throw AppException.Forbidden("Account suspended");
        if (app.Value.RequireEmailVerification && !user.EmailConfirmed) throw AppException.Unauthorized("email_not_verified", "Please verify your email address");
        return await IssueAsync(user, device, ip, ct);
    }

    public async Task<AuthResponse> GuestAsync(GuestRequest req, string? device, string? ip, CancellationToken ct)
    {
        EnsureLanguage(req.InterfaceLanguage);
        var id = Guid.NewGuid();
        var user = new AppUser
        {
            Id = id, UserName = $"guest-{id:N}", IsGuest = true, DisplayName = "Guest", CreatedAt = Now,
            Settings = new UserSettings { InterfaceLanguage = req.InterfaceLanguage },
        };
        var result = await users.CreateAsync(user);
        if (!result.Succeeded) throw IdentityErrors(result);
        await users.AddToRoleAsync(user, Roles.User);
        return await IssueAsync(user, device, ip, ct);
    }

    /// <summary>Converts a guest into a registered account, keeping all progress (same user id).</summary>
    public async Task<AuthResponse> UpgradeGuestAsync(Guid userId, UpgradeGuestRequest req, string? device, string? ip, CancellationToken ct)
    {
        if (!req.AcceptTerms) throw AppException.Validation("acceptTerms", "Terms must be accepted");
        var user = await users.FindByIdAsync(userId.ToString()) ?? throw AppException.NotFound("User");
        if (!user.IsGuest) throw AppException.Conflict("conflict", "Account is already registered");
        if (await users.FindByEmailAsync(req.Email.Trim()) is not null) throw AppException.Conflict("email_taken", "Email already registered");
        user.UserName = req.Email.Trim();
        user.Email = req.Email.Trim();
        user.DisplayName = req.DisplayName.Trim();
        user.IsGuest = false;
        var r = await users.UpdateAsync(user);
        if (!r.Succeeded) throw IdentityErrors(r);
        r = await users.AddPasswordAsync(user, req.Password);
        if (!r.Succeeded) throw IdentityErrors(r);
        RecordTermsConsent(user.Id);
        await db.SaveChangesAsync(ct);
        await SendVerificationEmail(user, ct);
        await audit.LogAsync("auth.upgrade_guest", "user", user.Id.ToString(), ct: ct);
        return await IssueAsync(user, device, ip, ct);
    }

    public async Task<AuthResponse> ExternalAsync(ExternalLoginRequest req, string? device, string? ip, CancellationToken ct)
    {
        if (!external.IsConfigured(req.Provider)) throw AppException.Unavailable("provider_not_configured", $"{req.Provider} sign-in is not configured");
        var (subject, mail, verified) = await external.ValidateAsync(req.Provider, req.IdToken, ct);
        var user = await db.Users.FirstOrDefaultAsync(u => u.ExternalProvider == req.Provider && u.ExternalSubject == subject, ct);
        if (user is null && mail is not null && verified)
        {
            user = await users.FindByEmailAsync(mail);
            if (user is not null) { user.ExternalProvider = req.Provider; user.ExternalSubject = subject; await users.UpdateAsync(user); }
        }
        if (user is null)
        {
            user = new AppUser
            {
                UserName = mail ?? $"{req.Provider}-{subject}", Email = mail, EmailConfirmed = verified, DisplayName = req.DisplayName?.Trim() is { Length: > 0 } n ? n : (mail?.Split('@')[0] ?? "Learner"),
                ExternalProvider = req.Provider, ExternalSubject = subject, CreatedAt = Now, Settings = new UserSettings(),
            };
            var r = await users.CreateAsync(user);
            if (!r.Succeeded) throw IdentityErrors(r);
            await users.AddToRoleAsync(user, Roles.User);
            RecordTermsConsent(user.Id);
            await db.SaveChangesAsync(ct);
        }
        if (user.SuspendedAt is not null) throw AppException.Forbidden("Account suspended");
        return await IssueAsync(user, device, ip, ct);
    }

    private async Task<AuthResponse> IssueAsync(AppUser user, string? device, string? ip, CancellationToken ct, Guid? familyId = null)
    {
        var roles = await users.GetRolesAsync(user);
        var (access, accessExp) = tokens.CreateAccessToken(user, roles);
        var refreshValue = tokens.CreateRefreshTokenValue();
        var refresh = new RefreshToken
        {
            UserId = user.Id, TokenHash = tokens.Hash(refreshValue), FamilyId = familyId ?? Guid.NewGuid(), CreatedAt = Now,
            ExpiresAt = Now.AddDays(jwt.Value.RefreshTokenDays), Device = device is { Length: > 200 } ? device[..200] : device, CreatedByIp = ip,
        };
        db.RefreshTokens.Add(refresh);
        user.LastActiveAt = Now;
        await db.SaveChangesAsync(ct);
        return new AuthResponse(access, accessExp, refreshValue, refresh.ExpiresAt, await ToUserDto(user));
    }

    /// <summary>Rotates the refresh token. Reuse of a rotated token revokes the whole token family.</summary>
    public async Task<AuthResponse> RefreshAsync(string refreshToken, string? device, string? ip, CancellationToken ct)
    {
        var hash = tokens.Hash(refreshToken);
        var token = await db.RefreshTokens.FirstOrDefaultAsync(t => t.TokenHash == hash, ct) ?? throw AppException.Unauthorized("invalid_token", "Invalid refresh token");
        if (token.RevokedAt is not null)
        {
            if (token.ReplacedById is not null)
            {
                // Reuse detected: likely token theft → revoke the entire family.
                var family = await db.RefreshTokens.Where(t => t.FamilyId == token.FamilyId && t.RevokedAt == null).ToListAsync(ct);
                foreach (var t in family) { t.RevokedAt = Now; t.RevokedReason = "reuse_detected"; }
                await db.SaveChangesAsync(ct);
                logger.LogWarning("Refresh token reuse detected for user {UserId}", token.UserId);
            }
            throw AppException.Unauthorized("invalid_token", "Refresh token revoked");
        }
        if (token.ExpiresAt <= Now) throw AppException.Unauthorized("invalid_token", "Refresh token expired");
        var user = await users.FindByIdAsync(token.UserId.ToString()) ?? throw AppException.Unauthorized("invalid_token", "User not found");
        if (user.SuspendedAt is not null) throw AppException.Forbidden("Account suspended");
        var response = await IssueAsync(user, device ?? token.Device, ip, ct, token.FamilyId);
        var newHash = tokens.Hash(response.RefreshToken!);
        var newToken = await db.RefreshTokens.FirstAsync(t => t.TokenHash == newHash, ct);
        token.RevokedAt = Now;
        token.RevokedReason = "rotated";
        token.ReplacedById = newToken.Id;
        token.LastUsedAt = Now;
        await db.SaveChangesAsync(ct);
        return response;
    }

    public async Task LogoutAsync(string? refreshToken, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(refreshToken)) return;
        var hash = tokens.Hash(refreshToken);
        var token = await db.RefreshTokens.FirstOrDefaultAsync(t => t.TokenHash == hash, ct);
        if (token is { RevokedAt: null }) { token.RevokedAt = Now; token.RevokedReason = "logout"; await db.SaveChangesAsync(ct); }
    }

    public async Task<List<SessionDto>> SessionsAsync(Guid userId, string? currentRefreshToken, CancellationToken ct)
    {
        var currentHash = currentRefreshToken is null ? null : tokens.Hash(currentRefreshToken);
        var list = await db.RefreshTokens.Where(t => t.UserId == userId && t.RevokedAt == null && t.ExpiresAt > Now).OrderByDescending(t => t.CreatedAt).ToListAsync(ct);
        return list.Select(t => new SessionDto(t.Id, t.Device, t.CreatedAt, t.LastUsedAt, t.TokenHash == currentHash)).ToList();
    }

    public async Task RevokeSessionAsync(Guid userId, Guid sessionId, CancellationToken ct)
    {
        var t = await db.RefreshTokens.FirstOrDefaultAsync(x => x.Id == sessionId && x.UserId == userId, ct) ?? throw AppException.NotFound("Session");
        t.RevokedAt = Now; t.RevokedReason = "user_revoked";
        await db.SaveChangesAsync(ct);
    }

    public async Task RevokeAllAsync(Guid userId, CancellationToken ct)
    {
        var all = await db.RefreshTokens.Where(t => t.UserId == userId && t.RevokedAt == null).ToListAsync(ct);
        foreach (var t in all) { t.RevokedAt = Now; t.RevokedReason = "revoke_all"; }
        await db.SaveChangesAsync(ct);
    }

    // ------------------------------------------------------------ email flows

    private static string Encode(string token) => WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
    private static string Decode(string token)
    {
        try { return Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(token)); }
        catch (FormatException) { throw AppException.BadRequest("Invalid token", "invalid_token"); }
    }

    public async Task SendVerificationEmail(AppUser user, CancellationToken ct)
    {
        if (user.Email is null || user.EmailConfirmed) return;
        var token = Encode(await users.GenerateEmailConfirmationTokenAsync(user));
        var ui = await db.UserSettings.Where(s => s.UserId == user.Id).Select(s => s.InterfaceLanguage).FirstOrDefaultAsync(ct) ?? "en";
        var link = $"{app.Value.PublicWebUrl.TrimEnd('/')}/verify-email?userId={user.Id}&token={token}&lang={ui}";
        var (subject, body) = EmailTemplates.Verify(ui, app.Value.Name, user.DisplayName, link);
        await email.SendAsync(user.Email, subject, body, ct);
    }

    public async Task ResendVerificationAsync(Guid userId, CancellationToken ct)
    {
        var user = await users.FindByIdAsync(userId.ToString()) ?? throw AppException.NotFound("User");
        await SendVerificationEmail(user, ct);
    }

    public async Task VerifyEmailAsync(VerifyEmailRequest req, CancellationToken ct)
    {
        var user = await users.FindByIdAsync(req.UserId) ?? throw AppException.BadRequest("Invalid token", "invalid_token");
        var r = await users.ConfirmEmailAsync(user, Decode(req.Token));
        if (!r.Succeeded) throw AppException.BadRequest("Invalid or expired token", "invalid_token");
        await audit.LogAsync("auth.email_verified", "user", user.Id.ToString(), ct: ct);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordRequest req, CancellationToken ct)
    {
        var user = await users.FindByEmailAsync(req.Email.Trim());
        if (user is null || user.IsGuest) return; // never reveal whether an account exists
        var token = Encode(await users.GeneratePasswordResetTokenAsync(user));
        var ui = await db.UserSettings.Where(s => s.UserId == user.Id).Select(s => s.InterfaceLanguage).FirstOrDefaultAsync(ct) ?? "en";
        var link = $"{app.Value.PublicWebUrl.TrimEnd('/')}/reset-password?email={WebUtility.UrlEncode(user.Email)}&token={token}&lang={ui}";
        var (subject, body) = EmailTemplates.Reset(ui, app.Value.Name, user.DisplayName, link);
        await email.SendAsync(user.Email!, subject, body, ct);
    }

    public async Task ResetPasswordAsync(ResetPasswordRequest req, CancellationToken ct)
    {
        var user = await users.FindByEmailAsync(req.Email.Trim()) ?? throw AppException.BadRequest("Invalid or expired token", "invalid_token");
        var r = await users.ResetPasswordAsync(user, Decode(req.Token), req.NewPassword);
        if (!r.Succeeded)
        {
            if (r.Errors.Any(e => e.Code == "InvalidToken")) throw AppException.BadRequest("Invalid or expired token", "invalid_token");
            throw IdentityErrors(r);
        }
        await RevokeAllAsync(user.Id, ct);
        await audit.LogAsync("auth.password_reset", "user", user.Id.ToString(), ct: ct);
    }

    public async Task ChangePasswordAsync(Guid userId, ChangePasswordRequest req, CancellationToken ct)
    {
        var user = await users.FindByIdAsync(userId.ToString()) ?? throw AppException.NotFound("User");
        var r = await users.ChangePasswordAsync(user, req.CurrentPassword, req.NewPassword);
        if (!r.Succeeded)
        {
            if (r.Errors.Any(e => e.Code == "PasswordMismatch")) throw AppException.Validation("currentPassword", "Current password is incorrect");
            throw IdentityErrors(r);
        }
        await audit.LogAsync("auth.password_changed", "user", user.Id.ToString(), ct: ct);
    }
}

public static class EmailTemplates
{
    private static string Wrap(string title, string text, string link, string button) => $"""
        <div style="background:#FBF3E6;padding:24px 12px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif">
          <div style="max-width:520px;margin:auto;background:#FFFDF8;border:1px solid #E8D6BD;border-radius:18px;padding:28px 24px;color:#3A211D">
            <p style="font-family:Georgia,serif;font-size:20px;color:#1F5660;margin:0 0 16px">Gentlingo</p>
            <h2 style="font-family:Georgia,serif;font-weight:400;font-size:24px;margin:0 0 10px">{WebUtility.HtmlEncode(title)}</h2>
            <p style="margin:0 0 20px;line-height:1.5">{WebUtility.HtmlEncode(text)}</p>
            <p style="margin:0 0 20px"><a href="{link}" style="display:inline-block;background:#1F5660;color:#ffffff;padding:13px 22px;border-radius:999px;text-decoration:none;font-weight:600">{WebUtility.HtmlEncode(button)}</a></p>
            <p style="font-size:12px;color:#8A7670;word-break:break-all;margin:0">{WebUtility.HtmlEncode(link)}</p>
          </div>
          <p style="max-width:520px;margin:14px auto 0;font-size:11px;line-height:1.5;color:#8A7670;text-align:center">Gentle Group · Girardetstraße 17 · 42109 Wuppertal · Deutschland · office@gentlegroup.de</p>
        </div>
        """;

    public static (string, string) Verify(string lang, string app, string name, string link) => lang switch
    {
        "de" => ($"{app}: E-Mail bestätigen", Wrap($"Hallo {name}!", "Bitte bestätige deine E-Mail-Adresse.", link, "E-Mail bestätigen")),
        "tr" => ($"{app}: E-postanızı doğrulayın", Wrap($"Merhaba {name}!", "Lütfen e-posta adresinizi doğrulayın.", link, "E-postayı doğrula")),
        "bs" => ($"{app}: Potvrdite e-mail", Wrap($"Zdravo, {name}!", "Molimo potvrdite svoju e-mail adresu.", link, "Potvrdi e-mail")),
        "es" => ($"{app}: Confirma tu correo electrónico", Wrap($"¡Hola, {name}!", "Confirma tu dirección de correo electrónico.", link, "Confirmar correo")),
        "fr" => ($"{app} : confirmez votre adresse e-mail", Wrap($"Bonjour {name} !", "Veuillez confirmer votre adresse e-mail.", link, "Confirmer l’adresse e-mail")),
        _ => ($"{app}: Confirm your email", Wrap($"Hi {name}!", "Please confirm your email address.", link, "Confirm email")),
    };

    public static (string, string) Reset(string lang, string app, string name, string link) => lang switch
    {
        "de" => ($"{app}: Passwort zurücksetzen", Wrap($"Hallo {name}!", "Du hast angefordert, dein Passwort zurückzusetzen. Falls nicht, ignoriere diese E-Mail.", link, "Neues Passwort festlegen")),
        "tr" => ($"{app}: Şifre sıfırlama", Wrap($"Merhaba {name}!", "Şifrenizi sıfırlamak istediniz. Siz istemediyseniz bu e-postayı dikkate almayın.", link, "Yeni şifre belirle")),
        "bs" => ($"{app}: Resetovanje lozinke", Wrap($"Zdravo, {name}!", "Zatražili ste resetovanje lozinke. Ako niste, zanemarite ovaj e-mail.", link, "Postavi novu lozinku")),
        "es" => ($"{app}: Restablecer la contraseña", Wrap($"¡Hola, {name}!", "Has solicitado restablecer tu contraseña. Si no has sido tú, ignora este correo.", link, "Crear una contraseña nueva")),
        "fr" => ($"{app} : réinitialisation du mot de passe", Wrap($"Bonjour {name} !", "Vous avez demandé à réinitialiser votre mot de passe. Si ce n’est pas le cas, ignorez cet e-mail.", link, "Choisir un nouveau mot de passe")),
        _ => ($"{app}: Reset your password", Wrap($"Hi {name}!", "You asked to reset your password. If you didn't, ignore this email.", link, "Set a new password")),
    };
}
