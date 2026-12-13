using Xunit;

// ReflowController keeps its state in process-wide singletons (FilesCache, NameBuilder),
// so tests that run at the same time see each other's files and tags.
[assembly: CollectionBehavior(DisableTestParallelization = true)]
