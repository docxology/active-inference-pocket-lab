# API index — active-inference-pocket-lab

Spin is a browser application. Its maintained interfaces are React components,
contexts, routes, learning-stream registry records, and device-local
persistence. See [../api-reference.md](../api-reference.md) for full prop and
method tables and [../modules-guide.md](../modules-guide.md) for the module
registry.

| Surface | Source | Documentation |
| --- | --- | --- |
| App shell, routes, and providers | `src/App.jsx` | [architecture](../architecture.md) |
| Interactive components (`InferenceSlider`, `MathBlock`, `PauseButton`, `RewardAnimation`, `StreamSwitcher`) | `src/components/` | [API reference](../api-reference.md#components) |
| Learning streams and chapter modules | `src/data/modules.js` | [modules guide](../modules-guide.md) |
| Local persistence and offline continuity | `src/utils/persistence.js` | [API reference](../api-reference.md#continuity-and-offline-apis) |
| Build, deployment, and offline worker | `vite.config.js`, `netlify.toml` | [configuration](../configuration.md) |

## Entry points

- `npm run dev` — local Vite development server.
- `npm run build` — production bundle.
- `npm test` — Vitest unit/component suite under `src/__tests__/`.
- `npm run test:browser` — Playwright browser and accessibility checks under `tests/browser/`.
