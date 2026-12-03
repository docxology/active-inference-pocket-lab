# Shared stream helpers

These helpers support module streams across the lab.

| Helper | When to use it |
| --- | --- |
| [`useLearningPosition`](useLearningPosition.js) | Restore a step for a module and stream and update the bookmark when automatic bookmarking is enabled. |
| [`useStreamProgress`](useStreamProgress.js) | Report progress, mark completion, and record active learning time. |
| [`GlossaryTermsLine`](GlossaryTermsLine.jsx) | Show links to the module's glossary terms. |
| [`getCoreRetrievalBeat`](getCoreRetrievalBeat.jsx) | Add the module's registry quiz as the final Core beat. |
| [`ModuleRetrievalQuiz`](ModuleRetrievalQuiz.jsx) | Render the registry quiz directly in a stream, as Module 1 does. |

See the [module guide](../../../docs/modules-guide.md) for stream registration
and quiz and glossary metadata.
