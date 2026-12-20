# Architecture

See the [architecture overview diagram](assets/architecture-overview.svg) for
the original visual map and the [technical manuscript](manuscript/README.md)
for the continuity and verification walkthrough.

Spin's system architecture for the Active Inference Pocket Lab. See
[the dependency manifest](../package.json) for ranges and
[the lockfile](../package-lock.json) for the resolved versions.

## Technology Stack

| Layer | Technology | Major version | Purpose |
| --- | --- | --- | --- |
| Framework | React | 19 | Component-based UI |
| Build | Vite | 8 | Fast dev server + build |
| Routing | React Router | 7 | Client-side navigation |
| Animation | Framer Motion | — | Physics-based spring animations |
| Math | KaTeX | — | Client-side LaTeX rendering |
| Testing | Vitest | 4 | Unit + integration tests |
| Testing | Testing Library | — | Component render + query |

## Component Hierarchy

Matches [`src/App.jsx`](../src/App.jsx):

```
<BrowserRouter>
  <SettingsProvider>            ← preferences (useSettings), CSS vars on <html>
    <AppProvider>                 ← streams + module progress
      <ActivityBankProvider>       ← pause, bookmark, sessions, quiz flags
        <Routes>                   ← most routes use React.lazy + Suspense
          <Route element={<AppShell />}>  … pages …
        </Routes>
      </ActivityBankProvider>
    </AppProvider>
  </SettingsProvider>
</BrowserRouter>
```

`AppShell` wraps `<Outlet />`, `TopBar`, `BottomNav`, and stream UI. `HomePage` is eager; other pages load via `React.lazy` with `RouteFallback` (reduced-motion-safe).

## Data Flow

```
                    ┌──────────────┐
                    │  AppContext   │
                    │ activeStream │
                    │ moduleProgress│
                    └──────┬───────┘
                           │ provides
                    ┌──────┴───────┐
                    │ActivityBank  │
                    │ isPaused     │
                    │ bookmark     │
                    │ sessions     │
                    └──────┬───────┘
                           │ provides
          ┌────────────────┼────────────────┐
          │                │                │
    ┌─────┴─────┐   ┌─────┴─────┐   ┌─────┴─────┐
    │  Pages    │   │ Modules   │   │ Components│
    │ (routes)  │   │ (streams) │   │ (shared)  │
    └───────────┘   └───────────┘   └───────────┘
```

## Route Map

| Path | Component | Description |
| --- | --- | --- |
| `/` | HomePage | Landing with hero, resume, stats |
| `/modules` | ModuleListPage | All 10 module cards |
| `/modules/:moduleId` | ModulePage | Active module with stream switcher |
| `/map` | ProficiencyMapPage | Visual progress grid |
| `/hearth` | HearthPage | Community celebration |
| `/pause` | PausePage | Planned pause / hibernate |
| `/glossary` | GlossaryPage | Term lookup |
| `/search` | SearchPage | In-app search |
| `/settings` | SettingsPage | User preferences |
| `*` | NotFoundPage | Unknown paths |

## State Management

### AppContext

[AppContext](../src/contexts/AppContext.jsx) exposes `activeStream`
(`pulse`, `vision`, or `core`) and `currentModuleId` (a module ID or
`null`). The mounted provider keeps those values and `currentPositions`
in memory. The latter stores live step indices by module and stream for
explicit pause.

| Persisted state | Contents |
| --- | --- |
| `moduleProgress` | Completion percentages keyed by module ID and stream. Updates are clamped to 0–100 and preserve earned completion. |
| `streamPositions` | Automatically saved step indices keyed by module ID and stream. The learning-position hook bounds a restored index to the current stream's beats. |
| `streamChoices` | Last selected stream for each module. |

`getModuleProgress(moduleId)` averages the three stream percentages.
`getOverallProgress()` averages across the module registry. See the
[context reference](api-reference.md#useapp) for actions and
[configuration](configuration.md#browser-storage) for the complete storage
inventory.

### ActivityBankContext (persisted to localStorage)
- `isPaused` — boolean
- `bookmark` — `{ moduleId, stream, position, timestamp } | null`. The pause flow supplies the current step index for `position`.
- `sessions` — activity records array
- `totalMinutes` — cumulative active time
- `currentStreak` — consecutive day count
- Quiz completion recording where applicable

### SettingsContext (persisted to localStorage)

**Path**: `src/contexts/SettingsContext.jsx`

- `reducedMotion`, `haptics`, `sound`, `highContrast`, `fontScale`, `defaultStream`, `autoBookmark`, `showMathByDefault`
- `set(patch)`, `reset()`
- Applies `--font-scale` and `data-*` attributes on `document.documentElement`

## Module Architecture

Each module implements three parallel "stream" components:

```
src/modules/moduleN/
├── PulseStream.jsx   ← "The Enthusiast" (conversational, slider-first)
├── VisionStream.jsx  ← "The Artist" (canvas animation, generative art)
├── CoreStream.jsx    ← "The Academic" (LaTeX equations, sandbox)
└── index.js          ← Barrel export
```

Stream components are registered in `ModulePage.jsx` via the `MODULE_STREAMS` map (keys `1`–`10`), each value a `React.lazy(() => import(...))` for the module’s barrel export.

### Registry-driven content

- **`src/data/modules.js`** — Each module includes `quiz` (three MCQs) and `glossary` (string keys).
- **Core streams** — Final beat uses `getCoreRetrievalBeat` / `ModuleRetrievalQuiz` to render `Quiz` from the registry.
- **`src/data/glossary.js`** — Definitions and `getGlossaryEntry` / `getAllGlossary` / `searchGlossary`.
- **Glossary page** — Entries render with `id={key}` so `/glossary#key` scrolls correctly; `GlossaryLink` targets those hashes.

## Build Output

`npm run build` writes versioned chunks and assets under `dist/` (including KaTeX fonts). Sizes change with each release; use `npm run preview` or CI artifacts to inspect the current bundle.


## Learning continuity and accessibility

Providers initialize storage when mounted, validate legacy JSON by field, and report storage errors while keeping the in-memory lab usable. Completion percentages are monotonic; step positions and last selected streams are stored separately, so revisiting material does not erase earned completion. `useLearningPosition` restores a bounded step index and honors automatic bookmarks. Live positions are tracked in memory even when automatic persistence is disabled. Pausing from a module bookmarks its step, and saves a numeric step index even when automatic bookmarking is off. Resuming from the pause page restores the bookmarked stream and clears pause state. Sliders and simulation parameters restart when their stream remounts; bookmarks preserve the narrative step rather than every sandbox variable.

`useStreamProgress` records measured time while the stream is mounted, visible and unpaused, once per completion. Estimates in the catalog remain planning estimates. Reduced motion, visibility and pause state suspend continuous canvas/SVG animations through `useAnimationEnabled`; manual grid steps remain available.

[AppShell](../src/components/layout/AppShell.jsx) provides a skip link, route focus/scroll restoration, route error recovery, and `PwaStatus`. [Stream tabs](../src/components/layout/StreamSwitcher.jsx) support arrow keys/Home/End. [Drawers](../src/components/layout/Drawer.jsx) are portaled above navigation, isolate the app with `inert`, contain keyboard focus, close on Escape, lock scrolling, and return focus to the opener. [Scrollable equations](../src/components/interactive/MathBlock.jsx) are keyboard focusable. The [drawer tests](../src/__tests__/components/Drawer.test.jsx), [continuity tests](../src/__tests__/components/LearningContinuity.test.jsx), and [browser scenarios](../tests/browser/app.spec.js) exercise these behaviors.

[Gaussian helpers](../src/utils/activeInference.js) take means and positive
finite precisions (inverse variances). The free-energy helper includes the
posterior variance in the expected log likelihood. The one-step categorical
helper uses likelihood and transition matrices, current state beliefs, and
log preferences for observations. It projects the next-state and observation
beliefs, then sums ambiguity and risk. The
[numerical tests](../src/__tests__/utils/activeInference.test.js) exercise
these contracts.

[DataFitter](../src/components/interactive/DataFitter.jsx) scores a fit by
subtracting a KL regularizer from mean log likelihood. Its score is a
teaching diagnostic. [GridWorld](../src/components/interactive/GridWorld.jsx)
compares single moves using weighted goal distance and an unexplored-cell
bonus, picks the lowest score, and displays softmax weights separately.
These model boundaries are covered in the [interface reference](api-reference.md#active-inference-helpers).
