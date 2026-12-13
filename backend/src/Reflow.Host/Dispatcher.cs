using Reflow.Core.API;

namespace Reflow.Host;

/// <summary>
/// Maps protocol method names to ReflowController endpoints. Only the names listed here can be called.
/// </summary>
public sealed class Dispatcher
{
    private readonly Dictionary<string, Func<object?, Task<object>>> _methods;

    public Dispatcher(ReflowController controller)
    {
        _methods = new(StringComparer.Ordinal)
        {
            ["GetFilesInDirectory"] = p => controller.GetFilesInDirectory(p ?? ""),
            ["GetFilesCount"] = controller.GetFilesCount,
            ["GetFiles"] = controller.GetFiles,
            ["SetFileOrder"] = p => controller.SetFileOrder(p ?? "[]"),
            ["SyncFiles"] = p => controller.SyncFiles(p ?? "[]"),
            ["GetTags"] = controller.GetTags,
            ["GetFilters"] = controller.GetFilters,
            ["GetSettings"] = controller.GetSettings,
            ["UpdateTagsStructure"] = p => controller.UpdateTagsStructure(p ?? "[]"),
            ["UpdateTagsData"] = p => controller.UpdateTagsData(p ?? "{}"),
            ["AddTag"] = p => controller.AddTag(p ?? "{}"),
            ["RenameFiles"] = p => controller.RenameFiles(p ?? "{}"),
            ["GetProgress"] = controller.GetProgress,
        };
    }

    public IReadOnlyCollection<string> Methods => _methods.Keys;

    /// <summary>Runs a method and returns the JSON text Reflow.Core produced ({"Response": ..., "Error": ...}).</summary>
    public async Task<string> InvokeAsync(string method, string? param)
    {
        if (!_methods.TryGetValue(method, out var call))
            throw new InvalidOperationException($"Unknown method '{method}'.");
        var result = await call(param);
        return result?.ToString() ?? "null";
    }
}
