namespace GentleLanguages.Application.Common;

/// <summary>Domain/application error mapped to RFC 7807 Problem Details by the API.</summary>
public class AppException(int status, string code, string title, string? detail = null, IDictionary<string, string[]>? errors = null)
    : Exception(detail ?? title)
{
    public int Status { get; } = status;
    public string Code { get; } = code;
    public string Title { get; } = title;
    public string? Detail { get; } = detail;
    public IDictionary<string, string[]>? Errors { get; } = errors;

    public static AppException NotFound(string what = "Resource") => new(404, "not_found", $"{what} not found");
    public static AppException Forbidden(string? detail = null) => new(403, "forbidden", "Forbidden", detail);
    public static AppException Unauthorized(string code = "unauthorized", string? detail = null) => new(401, code, "Unauthorized", detail);
    public static AppException Conflict(string code, string detail) => new(409, code, "Conflict", detail);
    public static AppException BadRequest(string detail, string code = "validation_failed") => new(400, code, "Bad request", detail);
    public static AppException Validation(IDictionary<string, string[]> errors) => new(400, "validation_failed", "Validation failed", null, errors);
    public static AppException Validation(string field, string message) => Validation(new Dictionary<string, string[]> { [field] = [message] });
    public static AppException Unavailable(string code, string detail) => new(503, code, "Service unavailable", detail);
    public static AppException TooMany(string code, string detail) => new(429, code, "Too many requests", detail);
    public static AppException PremiumRequired(string detail) => new(402, "premium_required", "Premium required", detail);
}
