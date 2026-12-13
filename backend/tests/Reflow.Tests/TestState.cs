using Reflow.Core.Cache;
using Reflow.Models.Entity.Tag;

namespace Reflow.Tests
{
    internal static class TestState
    {
        /// <summary>
        /// Clears the process-wide file cache and tag list, so each test starts clean
        /// whatever ran before it.
        /// </summary>
        internal static void Reset()
        {
            FilesCache.Cache.Flush();
            NameBuilder.Instance.Flush();
        }
    }
}
