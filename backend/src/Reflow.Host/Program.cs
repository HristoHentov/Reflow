using System.Text;
using System.Text.Json;
using Reflow.Core.API;
using Reflow.Host;

// Protocol: one JSON object per line.
//   request:  {"id": 1, "method": "GetTags", "params": <string | null>}
//   response: {"id": 1, "result": <Reflow.Core JSON>}  or  {"id": 1, "error": "message"}
// The host exits when stdin closes, so it never outlives the Electron app.

var protocolOut = new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false)) { AutoFlush = true };

// Reflow.Core logs with Console.WriteLine; keep stdout for the protocol only.
Console.SetOut(Console.Error);

var dispatcher = new Dispatcher(new ReflowController());
var writeLock = new SemaphoreSlim(1, 1);
var pending = new List<Task>();

await WriteAsync(new { ready = true, version = typeof(Dispatcher).Assembly.GetName().Version?.ToString() });

using var input = new StreamReader(Console.OpenStandardInput(), Encoding.UTF8);
string? line;
while ((line = await input.ReadLineAsync()) is not null)
{
    if (string.IsNullOrWhiteSpace(line)) continue;
    var request = line;
    // Requests run concurrently: the client polls GetProgress while RenameFiles runs.
    pending.Add(Task.Run(() => HandleAsync(request)));
    pending.RemoveAll(t => t.IsCompleted);
}

await Task.WhenAll(pending);
return 0;

async Task HandleAsync(string raw)
{
    JsonElement id = default;
    try
    {
        using var doc = JsonDocument.Parse(raw);
        var root = doc.RootElement;
        id = root.TryGetProperty("id", out var idEl) ? idEl.Clone() : default;
        var method = root.GetProperty("method").GetString() ?? "";
        string? param = root.TryGetProperty("params", out var p) ? ParamToString(p) : null;

        var resultJson = await dispatcher.InvokeAsync(method, param);
        await WriteRawResultAsync(id, resultJson);
    }
    catch (Exception e)
    {
        await WriteAsync(new { id = id.ValueKind == JsonValueKind.Undefined ? (object?)null : id, error = e.Message });
    }
}

// Reflow.Core takes JSON strings: accept either a string or an object/array and pass it through as text.
static string? ParamToString(JsonElement p) => p.ValueKind switch
{
    JsonValueKind.Null or JsonValueKind.Undefined => null,
    JsonValueKind.String => p.GetString(),
    _ => p.GetRawText(),
};

async Task WriteRawResultAsync(JsonElement id, string resultJson)
{
    var buffer = new MemoryStream();
    using (var w = new Utf8JsonWriter(buffer))
    {
        w.WriteStartObject();
        w.WritePropertyName("id");
        if (id.ValueKind == JsonValueKind.Undefined) w.WriteNullValue(); else id.WriteTo(w);
        w.WritePropertyName("result");
        // Re-emit compactly: Reflow.Core indents its JSON, and the protocol is one message per line.
        using (var result = JsonDocument.Parse(resultJson)) result.RootElement.WriteTo(w);
        w.WriteEndObject();
    }
    await WriteLineAsync(Encoding.UTF8.GetString(buffer.ToArray()));
}

Task WriteAsync(object message) => WriteLineAsync(JsonSerializer.Serialize(message));

async Task WriteLineAsync(string json)
{
    await writeLock.WaitAsync();
    try { await protocolOut.WriteLineAsync(json); }
    finally { writeLock.Release(); }
}
