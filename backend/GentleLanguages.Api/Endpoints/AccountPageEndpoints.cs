using System.Net;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace GentleLanguages.Api.Endpoints;

/// <summary>
/// Small server-rendered pages that the links in confirmation / password-reset emails open
/// ({App:PublicWebUrl}/verify-email and /reset-password). They work in any browser without the app installed.
/// </summary>
public static class AccountPageEndpoints
{
    private static readonly string[] Langs = ["en", "de", "tr", "bs", "es", "fr"];

    private sealed record T(
        string VerifiedTitle, string VerifiedText, string InvalidTitle, string InvalidText,
        string ResetTitle, string ResetText, string NewPassword, string Repeat, string Save,
        string Mismatch, string TooShort, string ResetDone, string ResetDoneText, string ResetInvalid);

    private static readonly Dictionary<string, T> Texts = new()
    {
        ["en"] = new("Email confirmed", "Thank you! Your email address is confirmed. You can go back to the Gentlingo app now.",
            "This link no longer works", "The link is invalid or has expired. In the app, open Settings → Account and send a new confirmation email.",
            "Set a new password", "Choose a new password for your Gentlingo account.", "New password", "Repeat password", "Save password",
            "The passwords do not match.", "The password must be at least 8 characters long.", "Password changed",
            "Your new password is saved. You can sign in to the Gentlingo app with it now.", "The link is invalid or has expired. Request a new one in the app."),
        ["de"] = new("E-Mail bestätigt", "Danke! Deine E-Mail-Adresse ist bestätigt. Du kannst jetzt zur Gentlingo-App zurückkehren.",
            "Dieser Link funktioniert nicht mehr", "Der Link ist ungültig oder abgelaufen. Öffne in der App Einstellungen → Konto und sende eine neue Bestätigungs-E-Mail.",
            "Neues Passwort festlegen", "Wähle ein neues Passwort für dein Gentlingo-Konto.", "Neues Passwort", "Passwort wiederholen", "Passwort speichern",
            "Die Passwörter stimmen nicht überein.", "Das Passwort muss mindestens 8 Zeichen lang sein.", "Passwort geändert",
            "Dein neues Passwort ist gespeichert. Du kannst dich jetzt damit in der Gentlingo-App anmelden.", "Der Link ist ungültig oder abgelaufen. Fordere in der App einen neuen an."),
        ["tr"] = new("E-posta doğrulandı", "Teşekkürler! E-posta adresiniz doğrulandı. Artık Gentlingo uygulamasına dönebilirsiniz.",
            "Bu bağlantı artık çalışmıyor", "Bağlantı geçersiz veya süresi dolmuş. Uygulamada Ayarlar → Hesap bölümünden yeni bir doğrulama e-postası gönderin.",
            "Yeni şifre belirleyin", "Gentlingo hesabınız için yeni bir şifre seçin.", "Yeni şifre", "Şifreyi tekrarlayın", "Şifreyi kaydet",
            "Şifreler eşleşmiyor.", "Şifre en az 8 karakter olmalıdır.", "Şifre değiştirildi",
            "Yeni şifreniz kaydedildi. Artık Gentlingo uygulamasında bu şifreyle giriş yapabilirsiniz.", "Bağlantı geçersiz veya süresi dolmuş. Uygulamadan yenisini isteyin."),
        ["bs"] = new("E-mail je potvrđen", "Hvala! Tvoja e-mail adresa je potvrđena. Sada se možeš vratiti u Gentlingo aplikaciju.",
            "Ovaj link više ne radi", "Link nije ispravan ili je istekao. U aplikaciji otvori Postavke → Račun i pošalji novi e-mail za potvrdu.",
            "Postavi novu lozinku", "Izaberi novu lozinku za svoj Gentlingo račun.", "Nova lozinka", "Ponovi lozinku", "Sačuvaj lozinku",
            "Lozinke se ne podudaraju.", "Lozinka mora imati najmanje 8 znakova.", "Lozinka je promijenjena",
            "Tvoja nova lozinka je sačuvana. Sada se s njom možeš prijaviti u Gentlingo aplikaciju.", "Link nije ispravan ili je istekao. Zatraži novi u aplikaciji."),
        ["es"] = new("Correo confirmado", "¡Gracias! Tu dirección de correo está confirmada. Ya puedes volver a la app Gentlingo.",
            "Este enlace ya no funciona", "El enlace no es válido o ha caducado. En la app, abre Ajustes → Cuenta y envía un nuevo correo de confirmación.",
            "Crea una contraseña nueva", "Elige una contraseña nueva para tu cuenta de Gentlingo.", "Contraseña nueva", "Repite la contraseña", "Guardar contraseña",
            "Las contraseñas no coinciden.", "La contraseña debe tener al menos 8 caracteres.", "Contraseña cambiada",
            "Tu nueva contraseña está guardada. Ya puedes iniciar sesión con ella en la app Gentlingo.", "El enlace no es válido o ha caducado. Solicita uno nuevo en la app."),
        ["fr"] = new("Adresse e-mail confirmée", "Merci ! Votre adresse e-mail est confirmée. Vous pouvez revenir à l’application Gentlingo.",
            "Ce lien ne fonctionne plus", "Le lien n’est pas valide ou a expiré. Dans l’application, ouvrez Réglages → Compte et envoyez un nouvel e-mail de confirmation.",
            "Choisir un nouveau mot de passe", "Choisissez un nouveau mot de passe pour votre compte Gentlingo.", "Nouveau mot de passe", "Répéter le mot de passe", "Enregistrer",
            "Les mots de passe ne correspondent pas.", "Le mot de passe doit comporter au moins 8 caractères.", "Mot de passe modifié",
            "Votre nouveau mot de passe est enregistré. Vous pouvez maintenant vous connecter à l’application Gentlingo.", "Le lien n’est pas valide ou a expiré. Demandez-en un nouveau dans l’application."),
    };

    private static string Lang(HttpContext ctx, string? q)
    {
        if (q is not null && Langs.Contains(q)) return q;
        foreach (var part in ctx.Request.Headers.AcceptLanguage.ToString().Split(','))
        {
            var code = part.Split(';')[0].Trim().Split('-')[0].ToLowerInvariant();
            if (code is "hr" or "sr") code = "bs";
            if (Langs.Contains(code)) return code;
        }
        return "en";
    }

    private static IResult Page(string lang, string title, string bodyHtml, int status = 200)
    {
        var html = $$"""
            <!DOCTYPE html>
            <html lang="{{lang}}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
            <meta name="robots" content="noindex"><title>{{WebUtility.HtmlEncode(title)}} · Gentlingo</title>
            <style>
              body{margin:0;background:#FBF3E6;color:#3A211D;font:17px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:20px;box-sizing:border-box}
              main{background:#FFFDF8;border:1.5px solid #E8D6BD;border-radius:22px;max-width:440px;width:100%;padding:32px 28px;box-shadow:0 4px 0 #E8D6BD}
              .brand{font-family:Georgia,serif;font-size:22px;color:#1F5660;margin:0 0 18px}
              h1{font-family:Georgia,serif;font-weight:400;font-size:28px;line-height:1.2;margin:0 0 10px}
              p{margin:0 0 16px;color:#5B4540}
              label{display:block;font-weight:600;margin:14px 0 6px}
              input{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #D9C3A5;border-radius:12px;font:inherit;background:#fff}
              button{margin-top:20px;width:100%;padding:14px;border:0;border-radius:999px;background:#1F5660;color:#fff;font:600 17px system-ui,sans-serif;cursor:pointer}
              .err{color:#AE4326;font-weight:600}
              footer{margin-top:24px;font-size:12px;color:#8A7670}
            </style></head>
            <body><main><p class="brand">Gentlingo</p>{{bodyHtml}}<footer>Gentle Group · Wuppertal</footer></main></body></html>
            """;
        return Results.Content(html, "text/html; charset=utf-8", statusCode: status);
    }

    private static string H(string s) => WebUtility.HtmlEncode(s);

    private static IResult ResetForm(string lang, string email, string token, string? error, int status = 200)
    {
        var t = Texts[lang];
        var err = error is null ? "" : $"<p class=\"err\">{H(error)}</p>";
        return Page(lang, t.ResetTitle, $"""
            <h1>{H(t.ResetTitle)}</h1><p>{H(t.ResetText)}</p>{err}
            <form method="post" action="reset-password">
              <input type="hidden" name="email" value="{H(email)}"><input type="hidden" name="token" value="{H(token)}"><input type="hidden" name="lang" value="{lang}">
              <label for="p1">{H(t.NewPassword)}</label><input id="p1" name="password" type="password" autocomplete="new-password" minlength="8" required>
              <label for="p2">{H(t.Repeat)}</label><input id="p2" name="repeat" type="password" autocomplete="new-password" minlength="8" required>
              <button type="submit">{H(t.Save)}</button>
            </form>
            """, status);
    }

    public static void MapAccountPageEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/verify-email", async (HttpContext ctx, AuthService auth, string? userId, string? token, string? lang, CancellationToken ct) =>
        {
            var l = Lang(ctx, lang);
            var t = Texts[l];
            ctx.Response.Headers.CacheControl = "no-store";
            if (!Guid.TryParse(userId, out _) || string.IsNullOrWhiteSpace(token))
                return Page(l, t.InvalidTitle, $"<h1>{H(t.InvalidTitle)}</h1><p>{H(t.InvalidText)}</p>", 400);
            try
            {
                await auth.VerifyEmailAsync(new VerifyEmailRequest(userId, token), ct);
                return Page(l, t.VerifiedTitle, $"<h1>{H(t.VerifiedTitle)}</h1><p>{H(t.VerifiedText)}</p>");
            }
            catch (AppException)
            {
                return Page(l, t.InvalidTitle, $"<h1>{H(t.InvalidTitle)}</h1><p>{H(t.InvalidText)}</p>", 400);
            }
        }).ExcludeFromDescription().RequireRateLimiting(Policies.AuthRate);

        app.MapGet("/reset-password", (HttpContext ctx, string? email, string? token, string? lang) =>
        {
            var l = Lang(ctx, lang);
            ctx.Response.Headers.CacheControl = "no-store";
            if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(token))
                return Page(l, Texts[l].InvalidTitle, $"<h1>{H(Texts[l].InvalidTitle)}</h1><p>{H(Texts[l].ResetInvalid)}</p>", 400);
            return ResetForm(l, email, token, null);
        }).ExcludeFromDescription();

        app.MapPost("/reset-password", async (HttpContext ctx, AuthService auth, [FromForm] string? email, [FromForm] string? token,
            [FromForm] string? password, [FromForm] string? repeat, [FromForm] string? lang, CancellationToken ct) =>
        {
            var l = Lang(ctx, lang);
            var t = Texts[l];
            ctx.Response.Headers.CacheControl = "no-store";
            if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(token))
                return Page(l, t.InvalidTitle, $"<h1>{H(t.InvalidTitle)}</h1><p>{H(t.ResetInvalid)}</p>", 400);
            if ((password ?? "").Length < 8) return ResetForm(l, email, token, t.TooShort, 400);
            if (password != repeat) return ResetForm(l, email, token, t.Mismatch, 400);
            try
            {
                await auth.ResetPasswordAsync(new ResetPasswordRequest(email, token, password!), ct);
                return Page(l, t.ResetDone, $"<h1>{H(t.ResetDone)}</h1><p>{H(t.ResetDoneText)}</p>");
            }
            catch (AppException e) when (e.Code == "invalid_token")
            {
                return Page(l, t.InvalidTitle, $"<h1>{H(t.InvalidTitle)}</h1><p>{H(t.ResetInvalid)}</p>", 400);
            }
            catch (AppException e)
            {
                // e.g. password policy failure: show the server's message on the form
                return ResetForm(l, email, token, e.Message, 400);
            }
        }).ExcludeFromDescription().DisableAntiforgery().RequireRateLimiting(Policies.AuthRate);
    }
}
