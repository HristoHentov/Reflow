using System.Collections.Generic;
using System.Linq;
using FluentAssertions;
using Reflow.Contract.DTO;
using Reflow.Contract.Entity;
using Reflow.Models.Entity.Tag;
using Reflow.Models.RenamingTags;
using Xunit;

namespace Reflow.Tests
{
    public class AutoIncrementTests
    {
        public AutoIncrementTests()
        {
            TestState.Reset();
        }

        [Fact]
        public void AutoIncrement_Should_Start_Over_Each_Time_Names_Are_Built()
        {
            // Keyed by full name, like FilesCache.FilesByName.
            var files = new[] { "a", "b", "c" }
                .Select((name, id) => new ReflowFile(id, name, ".jpg", "1 KB", true))
                .ToDictionary(f => f.FullName);
            var builder = NameBuilder.Instance;
            builder.Tags = new List<ITag> { new AutoIncrementTag(startFrom: 1, skip: 0, hasTrailingZero: false) };

            try
            {
                // The UI rebuilds the preview after every change; numbering must not drift.
                var first = builder.Resolve(files).Select(f => f.NewName).ToList();
                var second = builder.Resolve(files).Select(f => f.NewName).ToList();

                first.Should().Equal("1", "2", "3");
                second.Should().Equal("1", "2", "3");
            }
            finally
            {
                builder.Flush();
            }
        }

        [Fact]
        public void AutoIncrement_Should_Count_In_The_Order_The_User_Sorted_The_Files()
        {
            var files = new[] { "a", "b", "c" }
                .Select((name, id) => new ReflowFile(id, name, ".jpg", "1 KB", true))
                .ToDictionary(f => f.FullName);
            // The user sorted the list Z to A: c, b, a.
            files["c.jpg"].Order = 0;
            files["b.jpg"].Order = 1;
            files["a.jpg"].Order = 2;
            var builder = NameBuilder.Instance;
            builder.Tags = new List<ITag> { new AutoIncrementTag(startFrom: 1, skip: 0, hasTrailingZero: false) };

            try
            {
                builder.Resolve(files);

                files["c.jpg"].NewName.Should().Be("1");
                files["b.jpg"].NewName.Should().Be("2");
                files["a.jpg"].NewName.Should().Be("3");
            }
            finally
            {
                builder.Flush();
            }
        }
    }
}
