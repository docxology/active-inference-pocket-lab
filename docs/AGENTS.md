# AGENTS.md — docs/

## Purpose

Comprehensive project documentation for Spin — The Active Inference Pocket Lab.

## Founding document

- `initial-pocket-lab-prompt.md` — **The Seed.** The original creative brief. **Do not modify its text**; treat it as read-only. All current behavior (10 modules, registry-driven quiz and glossary, lazy streams, PWA) is documented in the files below.

## Documentation files

| File | Role |
| --- | --- |
| `initial-pocket-lab-prompt.md` | Constitutional narrative and Module 1 mandate (immutable) |
| `philosophy.md` | The 6 rules with implementation mapping |
| `architecture.md` | Providers, routes, lazy `MODULE_STREAMS`, registry data flow |
| `design-system.md` | Tokens, typography, touch targets, accessibility |
| `modules-guide.md` | Triple streams, `quiz` / `glossary` registry, expansion |
| `api/README.md` | Interface index for navigation, component contracts, and browser persistence |
| `api-reference.md` | Props and exports mirroring source |
| [Architecture assets](assets/README.md) | Retained architecture diagram and its scope |
| `manuscript/README.md` | Pinned technical manuscript build and [figure sources](manuscript/assets/README.md) |
| `testing.md` | Native and browser verification commands |
| `configuration.md` | Vite, scripts, deployment, `public/` PWA assets |
| `logging.md` | `[ComponentName]` prefixes and logger usage |

## Maintenance

- After changing components, contexts, or data exports, update `api-reference.md` with props, defaults, provider requirements, and fallback behavior.
- Keep the commands in `testing.md` aligned with `run.sh` and the CI workflow. The test runners report current totals.
- After routing or provider changes: update `architecture.md` and `configuration.md` as needed.
- Follow the [manuscript guidance](manuscript/AGENTS.md) for the bibliography and figure registry. Maintain the [architecture assets](assets/AGENTS.md) with the architecture guide.
- Keep `modules-guide.md` aligned with `src/data/modules.js` and `src/pages/ModulePage.jsx`.
- Never edit the Seed body; link to other docs for “current Spin” instead.
