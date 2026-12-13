using Reflow.Contract.DTO;
using Reflow.Contract.Entity;
using System.Collections.Generic;

namespace Reflow.Models.RenamingTags
{
    public abstract class BaseTag : ITag
    {
        protected BaseTag(string name)
        {
            this.TagType = name;
        }

        public string TagType { get; }
        public abstract string Render(string fileName, IDictionary<string, ReflowFile> files);

        /// <summary>
        /// Called once before names are built for a set of files.
        /// Tags that keep state between files (like a counter) reset it here.
        /// </summary>
        public virtual void BeginResolve()
        {
        }
    }
}
