using System.Reflection;
using System.Runtime.InteropServices.JavaScript;
using System.Text.Json;
using Basic.Reference.Assemblies;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

// The page calls Runner.Run(code) and gets JSON back: { diagnostics: [{ line, message }], ran: bool }.
// Console output is streamed to the page line by line while the sample runs.
public static partial class Runner
{
    private static readonly string[] Usings =
        ["System", "System.Collections.Generic", "System.Linq", "System.Threading.Tasks"];

    private static readonly CSharpCompilationOptions Options =
        new CSharpCompilationOptions(OutputKind.ConsoleApplication)
            .WithNullableContextOptions(NullableContextOptions.Enable)
            .WithUsings(Usings)
            .WithOptimizationLevel(OptimizationLevel.Release)
            .WithConcurrentBuild(false)
            // "Local function declared but never used": only noise, e.g. a test helper before the first test.
            .WithSpecificDiagnosticOptions([new("CS8321", ReportDiagnostic.Suppress)]);

    [JSImport("write", "host")]
    private static partial void Write(int run, string level, string text);

    public static void Main() { }

    [JSExport]
    public static async Task<string> Run(int run, string code)
    {
        var parseOptions = CSharpParseOptions.Default.WithLanguageVersion(LanguageVersion.Preview);
        var usings = string.Join("", Usings.Select(u => $"global using {u};"));
        var compilation = CSharpCompilation.Create(
            "Sample",
            [CSharpSyntaxTree.ParseText(code, parseOptions, "main.cs"), CSharpSyntaxTree.ParseText(usings, parseOptions)],
            Net100.References.All,
            Options);

        using var stream = new MemoryStream();
        var result = compilation.Emit(stream);
        var diagnostics = result.Diagnostics
            .Where(d => d.Severity >= DiagnosticSeverity.Warning)
            .Select(d => new
            {
                line = d.Location.GetLineSpan().StartLinePosition.Line + 1,
                message = $"{(d.Severity == DiagnosticSeverity.Error ? "Error" : "Warning")} {d.Id}: {d.GetMessage()}",
            })
            .ToArray();
        if (!result.Success) return JsonSerializer.Serialize(new { diagnostics, ran = false });

        var output = new LineWriter(text => Write(run, "log", text));
        var previous = Console.Out;
        Console.SetOut(output);
        try
        {
            var entry = Assembly.Load(stream.ToArray()).EntryPoint!;
            // For an async Main the entry point is a wrapper that blocks, which a browser cannot do.
            // We call the real async method and await it instead.
            if (entry.Name == "<Main>")
            {
                entry = entry.DeclaringType!
                    .GetMethods(BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic)
                    .First(m => m.Name is "<Main>$" or "Main" && typeof(Task).IsAssignableFrom(m.ReturnType));
            }
            var args = entry.GetParameters().Length == 0 ? null : new object[] { Array.Empty<string>() };
            if (entry.Invoke(null, args) is Task task) await task;
        }
        catch (Exception exception)
        {
            var error = exception is TargetInvocationException { InnerException: { } inner } ? inner : exception;
            output.Flush();
            Write(run, "error", $"Unhandled exception. {error.GetType().FullName}: {error.Message}");
        }
        finally
        {
            output.Flush();
            Console.SetOut(previous);
        }
        return JsonSerializer.Serialize(new { diagnostics, ran = true });
    }

    /// <summary>Sends each finished line to the page.</summary>
    private sealed class LineWriter(Action<string> emit) : StringWriter
    {
        public override void Write(char value)
        {
            if (value == '\n') Emit();
            else if (value != '\r') base.Write(value);
        }

        public override void Write(string? value)
        {
            foreach (var c in value ?? "") Write(c);
        }

        public override void Write(char[] buffer, int index, int count)
        {
            for (var i = index; i < index + count; i++) Write(buffer[i]);
        }

        /// <summary>Sends text that was written without a line break at the end.</summary>
        public override void Flush()
        {
            if (GetStringBuilder().Length > 0) Emit();
        }

        private void Emit()
        {
            emit(GetStringBuilder().ToString());
            GetStringBuilder().Clear();
        }
    }
}
