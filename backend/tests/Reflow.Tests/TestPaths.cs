using System;
using System.IO;

namespace Reflow.Tests
{
    /// <summary>
    /// Resolves sample files relative to the test project folder, so tests run the same
    /// on Windows, macOS and Linux regardless of the test runner's working directory.
    /// </summary>
    internal static class TestPaths
    {
        private static readonly Lazy<string> ProjectDir = new Lazy<string>(FindProjectDir);

        internal static string Get(params string[] parts)
        {
            var all = new string[parts.Length + 1];
            all[0] = ProjectDir.Value;
            Array.Copy(parts, 0, all, 1, parts.Length);
            return Path.Combine(all);
        }

        /// <summary>
        /// Like <see cref="Get"/>, but creates the folder first. Git does not track empty
        /// folders, so samples that start empty are created on demand.
        /// </summary>
        internal static string Dir(params string[] parts)
        {
            var path = Get(parts);
            Directory.CreateDirectory(path);
            return path;
        }

        /// <summary>
        /// Copies a sample folder to a fresh temp folder and returns its path. Use it for
        /// tests that rename or move files, so the checked-in samples stay unchanged.
        /// </summary>
        internal static string CopyToTemp(params string[] parts)
        {
            var source = Get(parts);
            var target = NewTempDir();
            foreach (var file in Directory.EnumerateFiles(source))
                File.Copy(file, Path.Combine(target, Path.GetFileName(file)));
            return target;
        }

        internal static string NewTempDir()
        {
            var path = Path.Combine(Path.GetTempPath(), "reflow-tests", Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(path);
            return path;
        }

        private static string FindProjectDir()
        {
            var dir = new DirectoryInfo(AppContext.BaseDirectory);
            while (dir != null && !File.Exists(Path.Combine(dir.FullName, "Reflow.Tests.csproj")))
                dir = dir.Parent;

            if (dir == null)
                throw new DirectoryNotFoundException(
                    "Could not find Reflow.Tests.csproj above " + AppContext.BaseDirectory);

            return dir.FullName;
        }
    }
}
