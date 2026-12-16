namespace GentleLanguages.Tests;

public static class TestPaths
{
    /// <summary>Walks up from the test output folder to the repository root (the folder containing content/).</summary>
    public static string RepoRoot
    {
        get
        {
            var dir = new DirectoryInfo(AppContext.BaseDirectory);
            while (dir is not null && !Directory.Exists(Path.Combine(dir.FullName, "content", "tests"))) dir = dir.Parent;
            return dir?.FullName ?? throw new InvalidOperationException("Repository root not found");
        }
    }
}
