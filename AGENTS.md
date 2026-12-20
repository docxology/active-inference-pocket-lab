# AGENTS.md — AI Agent Context

## Project: Spin — The Active Inference Pocket Lab

### Purpose
Mobile-first React web app for learning Active Inference through interactive modules
with the Triple-Stream Architecture (Pulse / Vision / Core).

### Genesis
The project originates from a single creative brief: `docs/initial-pocket-lab-prompt.md` (the "Seed"). The Seed sets out the constitutional narrative, core philosophy, technical requirements, Triple-Stream Architecture, and the Module 1 prototype mandate. The [design philosophy](docs/philosophy.md) organizes those principles into six rules. The Seed is preserved exactly as written and must never be modified. All design and architectural decisions should be validated against this founding document.

### Tech Stack
- React 19 + Vite 8
- React Router v7 (BrowserRouter)
- Framer Motion (physics-based animations)
- KaTeX (LaTeX rendering)
- Vitest + Testing Library (testing)
- Vanilla CSS with design tokens

### Architecture
- `src/contexts/` — Global state (AppContext for streams, ActivityBankContext for pause/bookmark, SettingsContext)
- `src/components/interactive/` — Reusable interactive elements (InferenceSlider, MathBlock, Quiz, GlossaryLink, GlossaryChips, etc.)
- `src/components/layout/` — Layout shells (AppShell, TopBar, BottomNav, StreamSwitcher, Drawer, StreamErrorBoundary, StreamTemplate)
- `src/modules/module1` … `module10/` — Per-module triple streams (lazy-loaded from `ModulePage.jsx` → `MODULE_STREAMS`)
- `src/modules/shared/` — `useStreamProgress.js`, `GlossaryTermsLine.jsx`, `getCoreRetrievalBeat.jsx`, `ModuleRetrievalQuiz.jsx`
- `src/pages/` — Route-level page components
- `src/data/modules.js` — Module registry (10 modules; `quiz`, `glossary` keys per module; all `available: true`)
- `src/data/glossary.js` — Term definitions keyed for glossary UI and deep links
- `src/styles/` — Design tokens + global CSS
- `public/` — PWA (`manifest.webmanifest`, `sw.js`), static icons, Netlify `_redirects`

### Key Patterns
- Triple-Stream: Each module has 3 experiences (Pulse, Vision, Core) switchable at any time
- Activity Banking: LocalStorage-persisted pause/resume/bookmark system
- First Threshold: Every module starts with a physical action (no walls of text)
- Registry integration: Core streams end with `getCoreRetrievalBeat` / `ModuleRetrievalQuiz` using `mod.quiz`; Pulse/Vision surface `GlossaryLink` / `GlossaryChips` / `GlossaryTermsLine` from `mod.glossary`
- Module expansion: Add streams in `src/modules/`, register in `ModulePage.jsx` `MODULE_STREAMS`, extend `modules.js` with `quiz` + `glossary`

### Conventions
- **Thin Orchestrator**: Always use `./run.sh` as the primary entry point for dev, test, and build operations.
- JSDoc on all exported functions/components
- Console logs use `[ComponentName]` prefix
- CSS uses design tokens from `design-tokens.css` (never inline colors/sizes)
- Touch targets minimum 48×48px
- Exercise real implementations and storage. Use `vi.fn()` for callback assertions where needed.
- **Verification**: Run `./run.sh verify` for lint, unit tests, and the production build. Run `./run.sh browser` for the production browser checks. Use `./run.sh test` to run Vitest on its own. See [testing](docs/testing.md) for setup.
