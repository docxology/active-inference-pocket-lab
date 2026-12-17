# Pocket Lab interfaces

Spin is a browser application. Its maintained contracts are routes, components,
registry records, and device-local state.

| Surface | Source and documentation |
| --- | --- |
| Browser navigation and provider order | [Router and provider tree](../../src/App.jsx) · [Architecture](../architecture.md) |
| Component props, contexts, and utilities | [API reference](../api-reference.md) |
| Module IDs, streams, quizzes, and glossary records | [Registry implementation](../../src/data/modules.js) · [Modules guide](../modules-guide.md) |
| Local persistence and offline continuity | [Persistence implementation](../../src/utils/persistence.js) · [Continuity API](../api-reference.md#continuity-and-offline-apis) |

The [configuration guide](../configuration.md) covers Vite, deployment, and
the production offline worker.
