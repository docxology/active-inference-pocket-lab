# API Reference

Spin runs in the browser. These are interfaces used by its
routes, learning streams, and shared components. See the
[API index](api/README.md) for interface boundaries and the
[module guide](modules-guide.md) for module conventions.

## Components

### InferenceSlider

**Path**: `src/components/interactive/InferenceSlider.jsx`

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `min` | number | `0` | no | Minimum slider value |
| `max` | number | `100` | no | Maximum slider value |
| `step` | number | `1` | no | Step increment |
| `value` | number | — | no | Controlled value (omit with `defaultValue` for uncontrolled) |
| `defaultValue` | number | `50` | no | Initial value when uncontrolled |
| `onChange` | `(value: number) => void` | — | no | Change callback |
| `label` | string | `'Adjust'` | no | Accessible label (`aria-label` on the range input) |
| `leftLabel` | string | — | no | Left range label text |
| `rightLabel` | string | — | no | Right range label text |
| `unit` | string | `''` | no | Suffix for display value |
| `color` | string | `var(--color-pulse)` | no | Track and glow color |
| `formatValue` | `(value: number) => string` | — | no | Custom value display |

---

### MathBlock

**Path**: `src/components/interactive/MathBlock.jsx`

Requires `SettingsProvider`.

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `latex` | string | — | **yes** | LaTeX expression to render |
| `displayMode` | boolean | `true` | no | Render the primary expression as display math |
| `label` | string | — | no | Equation label (e.g. "Eq. 1") |
| `description` | string | — | no | Plain-text explanation |
| `steps` | `Array<{ latex: string, note: string }>` | — | no | Derivation steps |

---

### PauseButton

**Path**: `src/components/interactive/PauseButton.jsx`

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `moduleId` | number | — | no | Registered module ID to bookmark on pause |
| `position` | number or string | — | no | Explicit bookmark position. Use a nonnegative integer for a resumable step. |

Requires `AppProvider` and `ActivityBankProvider`. When pausing with a module
ID, the button prefers the explicit position, then the live step, then the
saved step, then zero. An integer is also sent to `setStreamPosition` for
validation and persistence.

---

### RewardAnimation

**Path**: `src/components/interactive/RewardAnimation.jsx`

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `active` | boolean | — | yes | Whether the celebration is active |
| `onComplete` | `() => void` | — | no | Called after the 2-second active timer |
| `message` | string | `"Spin!"` | no | Center celebration text |

Requires `SettingsProvider`. Effective reduced motion suppresses particles
and the orbiting ring.

---

### StreamSwitcher

**Path**: `src/components/layout/StreamSwitcher.jsx`

No props. Render under `AppProvider`. Reads `activeStream` and calls
`setStream` through `useApp`, which throws without its provider.

---

### Drawer

**Path**: `src/components/layout/Drawer.jsx`

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `isOpen` | boolean | — | **yes** | Whether drawer is visible |
| `onClose` | `() => void` | — | **yes** | Close callback |
| `title` | string | — | no | Drawer header text |
| `children` | ReactNode | — | no | Drawer content |

---

### Quiz

**Path**: `src/components/interactive/Quiz.jsx`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `Array<{ prompt, options, correctIndex, explanation }>` | — | MCQ items (registry shape) |
| `onComplete` | `(score, total) => void` | — | Called after submit |
| `title` | string | `'Retrieval'` | Section `aria-label` |
| `moduleId` | number | — | Registered module ID; dedupes passed quizzes as `module-<id>` and tags saved questions |

Requires `ActivityBankProvider` (uses `recordQuiz`).

---

### GlossaryLink

**Path**: `src/components/interactive/GlossaryLink.jsx`

| Prop | Type | Description |
| --- | --- | --- |
| `glossaryKey` | string | Key in `glossary.js` / `modules.js` `glossary` arrays |
| `children` | ReactNode | Optional; defaults to glossary term title |
| `className` | string | Optional CSS class |

Requires a router and links to `/glossary#<glossaryKey>`. The link label
uses the supplied children, then the registered term title, then the key.

---

### GlossaryChips

**Path**: `src/components/interactive/GlossaryChips.jsx`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` | — | Keys to show (invalid keys skipped) |
| `caption` | string | `'Terms'` | Lead-in label |

---

### Shared layout components

| Component | Contract |
| --- | --- |
| [`AppShell`](../src/components/layout/AppShell.jsx) | No props. Renders the route outlet and shared navigation, and moves focus to the main region on path changes. |
| [`TopBar`](../src/components/layout/TopBar.jsx) and [`BottomNav`](../src/components/layout/BottomNav.jsx) | No props. Use router location to reflect the active destination. |
| [`RouteFallback`](../src/components/layout/RouteFallback.jsx) | No props. Loading status for routes rendered through Suspense. |
| [`StreamErrorBoundary`](../src/components/layout/StreamErrorBoundary.jsx) | Wraps `children` and displays a retry or reload action after a descendant render error. |

### StreamTemplate

**Path**: `src/components/layout/StreamTemplate.jsx`

| Prop | Type | Description |
| --- | --- | --- |
| `streamKey` | `'pulse' \| 'vision' \| 'core'` | Learning stream and CSS modifier. Defaults to `'pulse'`. |
| `beats` | `Array<{ id, content, interactive? }>` | Nonempty ordered beats |
| `onProgress` | `(fraction: number) => void` | 0..1 progress |
| `onComplete` | `() => void` | Last step continue |
| `finalLabel` | string | Default `'Spin 🌀'` |

Reads a router `moduleId` parameter first, then the current module from
`AppProvider`. It also requires `ActivityBankProvider` and `SettingsProvider`
through `useLearningPosition`. Advancing from the final beat reports full
progress and calls `onComplete`.

---

### ModuleRetrievalQuiz

**Path**: `src/modules/shared/ModuleRetrievalQuiz.jsx`

| Prop | Type | Description |
| --- | --- | --- |
| `moduleId` | number | Existing registry module ID. The component reads the module title and passes its questions to `Quiz`. |

Render under `ActivityBankProvider` as required by `Quiz`. The caller must
provide a known module ID. The quiz title is the registered module title
followed by ` — retrieval`.

---

### GlossaryTermsLine

[`GlossaryTermsLine({ moduleId, max = 4 })`](../src/modules/shared/GlossaryTermsLine.jsx)
reads a known module ID, takes up to `max` of its glossary keys in registry
order, and returns `null` for an empty list. The term links use the router.

### getCoreRetrievalBeat

**Path**: `src/modules/shared/getCoreRetrievalBeat.jsx`

| Export | Signature | Description |
| --- | --- | --- |
| `getCoreRetrievalBeat` | `(moduleId: number) => StreamBeat` | Final Core beat with heading + `ModuleRetrievalQuiz` |

---

### Lesson visualizations

| Component | Inputs |
| --- | --- |
| [`BeliefChart`](../src/components/interactive/BeliefChart.jsx) | Gaussian `curves` with `name`, `mean`, `sigma`, `color`, and optional `dashed`. Optional `width`, `height`, `xMin`, and `xMax` control the canvas and range. |
| [`FreeEnergyField`](../src/components/interactive/FreeEnergyField.jsx) | `attractorX = 0.5`, `attractorY = 0.5`, `noise = 0`, `spread = 0.25`, `size = 320`, `running = true`. |
| [`GenerativeGraph`](../src/components/interactive/GenerativeGraph.jsx) | `precision = 1` and optional `highlight` node ID. |
| [`GridWorld`](../src/components/interactive/GridWorld.jsx) | `size = 4`, `risk = 1`, `ambiguity = 1`, `running = true`. |
| [`MessagePassingCircuit`](../src/components/interactive/MessagePassingCircuit.jsx) | `precision = 1`, `drive = 1`, `running = true`, `size = 320`. |
| [`DataFitter`](../src/components/interactive/DataFitter.jsx), [`ModelRecipe`](../src/components/interactive/ModelRecipe.jsx), [`ConceptMap`](../src/components/interactive/ConceptMap.jsx) | No props. Each manages its own interaction state. |

The continuous animations in `FreeEnergyField`, `GridWorld`, and
`MessagePassingCircuit` also follow the `useAnimationEnabled()` contract below.

## Contexts

### useApp()

**Path**: `src/contexts/AppContext.jsx`

```js
const {
  activeStream,         // 'pulse' | 'vision' | 'core'
  currentModuleId,      // module ID or null
  moduleProgress,       // completion by module and stream, on a 0–100 scale
  currentPositions,    // in-memory steps by module and stream
  streamPositions,     // saved steps by module and stream
  streamChoices,       // last selected stream by module
  setStream,           // (stream) => void
  setModule,           // (moduleId) => void
  updateProgress,      // (moduleId, stream, progress) => void
  setCurrentPosition,  // (moduleId, stream, position) => void
  setStreamPosition,   // (moduleId, stream, position) => void
  getModuleProgress,   // (moduleId) => number
  getOverallProgress,  // () => number
  resetApp,            // () => void
} = useApp();
```

Requires `AppProvider`. Stream values are `STREAMS.PULSE`, `STREAMS.VISION`,
and `STREAMS.CORE`. Completion is monotonic per module and stream.
`getModuleProgress` averages the three streams, treating missing entries as
zero. `getOverallProgress` averages across the entire module registry.
`resetApp` attempts to clear stored progress, positions, stream choices, and
activity before reloading the browser. See [browser storage](configuration.md#browser-storage)
for the device-local keys.

---

### useActivityBank()

**Path**: `src/contexts/ActivityBankContext.jsx`

```js
const {
  isPaused,       // boolean
  pausedAt,       // ISO timestamp or null
  bookmark,       // { moduleId, stream, position, timestamp } or null
  sessions,       // Array<{ moduleId, stream, duration, timestamp }>
  totalMinutes,   // number
  currentStreak,  // number
  lastActiveDate, // YYYY-MM-DD string or null
  quizzesPassed,  // number
  passedQuizKeys, // string[] — stable quiz ids already counted toward quizzesPassed
  goodQuestions,  // Array<{ text, moduleId, timestamp }>
  pause,          // () => void
  resume,         // () => void
  setBookmark,    // (moduleId, stream, position) => void
  clearBookmark,  // () => void
  recordActivity, // (moduleId, stream, durationMinutes) => void
  recordQuiz,     // (passed, quizKey) => void
  addGoodQuestion, // (text, moduleId) => void
  resetAll,       // () => void
} = useActivityBank();
```

Requires `ActivityBankProvider`. Session `duration` is in minutes. The bank
keeps the latest 200 sessions and up to 100 saved questions. The named export
`computeStreak(sessions)` counts the consecutive local calendar days of
activity ending today or yesterday.

---

### useSettings()

**Path**: `src/contexts/SettingsContext.jsx`

```js
const {
  reducedMotion, motionReduced, haptics, sound, highContrast, fontScale,
  defaultStream, autoBookmark, showMathByDefault,
  set,   // (patch: Partial<State>) => void
  reset, // () => void
} = useSettings();
```

Requires `SettingsProvider`. `reducedMotion` is the stored preference.
`motionReduced` is the effective value combining that preference and the
browser's reduced-motion setting.

---

## Utilities

### Haptics

**Path**: `src/utils/haptics.js`

Provides safe wrappers around the `navigator.vibrate` API with graceful degradation.

| Export | Signature | Description |
| --- | --- | --- |
| `isHapticSupported` | `() => boolean` | Reports whether vibration is available |
| `hapticLight` | `() => void` | 10ms tap (slider interactions) |
| `hapticMedium` | `() => void` | 25ms tap (step advances) |
| `hapticSuccess` | `() => void` | `[15, 50, 30, 50, 15]` pattern (module complete) |
| `hapticReward` | `() => void` | `[10, 30, 20, 30, 40, 30, 20]` pattern (easter egg) |

---

### Logger

**Path**: `src/utils/logger.js`

Structured, prefix-based logging utility with optional history collection.

| Export | Signature | Description |
| --- | --- | --- |
| `createLogger` | `(prefix: string) => Logger` | Returns logger instance `[Prefix]` |
| `configureLogger` | `(options: { level, collect }) => void` | Set global level/collection |
| `getLogHistory` | `() => Array` | Retrieve collected logs |
| `clearLogHistory` | `() => void` | Clear collected logs |

Usage: `const log = createLogger('PulseStream'); log.debug('step', 1);`

---

### Active-inference helpers

[`src/utils/activeInference.js`](../src/utils/activeInference.js) exports
these teaching calculations.

| Group | Exports |
| --- | --- |
| Gaussian | `gaussianProduct(muA, piA, muB, piB)`, `gaussianLogPdf(x, mu, pi)`, `gaussianSurprise(o, mu, pi)`, `gaussianKL(muQ, piQ, muP, piP)`, `gaussianFreeEnergy(muQ, piQ, o, muP, piP, piO)`. The `pi` parameters are precisions. |
| Categorical | `softmax(xs)`, `entropy(p)`, `categoricalKL(q, p)`, `expectedFreeEnergyStep(A, B, q, C)`. The last returns `{ G, ambiguity, risk, qNext, qo }`. |
| Landscape | `makeFreeEnergyField(options)`, `gradientStep(field, x, y, options)`, `sampleField(field, x, y)`. |
| Numeric | `safeLog(x)`, `clamp(x, lo, hi)`, `lerpRange(v, a, b, c, d)`. |

## Data Layer

### modules.js

**Path**: `src/data/modules.js`

| Export | Signature | Description |
| --- | --- | --- |
| `default`, `modules` | `Module[]` | The same array of all 10 modules |
| `getAllModules()` | `() => Module[]` | Returns all modules |
| `getModuleById(id)` | `(id: number \| string) => Module \| undefined` | Converts the supplied ID with `Number` before lookup |
| `getModuleBySlug(slug)` | `(slug: string) => Module \| undefined` | Matches the exact URL slug |
| `getAvailableModules()` | `() => Module[]` | Only `available: true` modules |
| `getAvailableCount()` | `() => number` | Count of available modules |

Each **`Module`** includes at least: `id`, `slug`, `title`, `subtitle`, `description`, `icon`, `firstAction`, `glossary` (string keys), `quiz` (three `QuizItem`s), `streams`, `available`, and related metadata (see JSDoc in source).

---

### glossary.js

**Path**: `src/data/glossary.js`

| Export | Signature | Description |
| --- | --- | --- |
| `default` | `Record<string, GlossaryEntry>` | Raw term map |
| `getGlossaryEntry(key)` | `(key: string) => GlossaryEntry \| undefined` | Single term |
| `getAllGlossary()` | `() => Array<{ key, ...GlossaryEntry }>` | Flattened rows for UI |
| `searchGlossary(query)` | `(query: string) => Array` | Empty query: same rows as `getAllGlossary()`; else filter by term/short/formal |


### badges.js

[`src/data/badges.js`](../src/data/badges.js) exports the badge registry as
its default and returns it from `getAllBadges()`. `evaluateBadges(ctx)`
returns a row for every badge with its `isEarned` and `progressValue` for
the supplied learner state.

## Continuity and offline APIs

| Export | Purpose |
| --- | --- |
| `useApp().setStreamPosition(moduleId, stream, position)` | Save a validated nonnegative step index separately from monotonic completion |
| `useApp().currentPositions`, `setCurrentPosition(moduleId, stream, position)` | Live session steps, held in memory independently of automatic persistence |
| `useApp().streamPositions`, `streamChoices` | Device-local narrative steps and last stream per module |
| [`useLearningPosition(moduleId, stream, stepCount)`](../src/modules/shared/useLearningPosition.js) | Returns `[index, go]` for a sequence with at least one step. Starts from the live step, saved step, or zero, capped at the last step. Updates live position and, when `autoBookmark` is on, the saved position and bookmark. |
| [`useStreamProgress(moduleId, stream)`](../src/modules/shared/useStreamProgress.js) | Returns `{ onProgress, onComplete }`. Accepts fractional progress and records one completion per mounted hook, using time accrued while visible and unpaused. |
| [`usePageVisible()` / `useAnimationEnabled()`](../src/utils/useAnimationEnabled.js) | The former tracks browser document visibility. The latter also checks effective reduced motion and the activity pause state. |
| `configureFeedback(settings)` | Apply haptics and sound preferences to subsequent feedback |
| `PwaStatus` | Connection indicator, production worker registration, explicit update control |
| [`readStored(key, normalize, fallback)` / `writeStored(key, value)`](../src/utils/persistence.js) | Reads and normalizes stored JSON or returns the fallback. A write returns `true` on success or `false` on reported failure. |
| `normalizeProgress`, `normalizeStreamChoices`, `normalizeSettings`, `normalizeActivity` | Validate existing device-local records |
| `isRecord`, `isModuleId`, `isStream` | Shared stored-state predicates |

`MathBlock` honors `showMathByDefault`, sets KaTeX's trust option to
`false`, and supplies a keyboard-focusable math region. `StreamTemplate`
uses `useLearningPosition` for step navigation and bookmarking.
