# Logging

Spin uses bracketed component names in the browser console. Use
[`createLogger(name)`](../src/utils/logger.js) for new structured messages.

```js
import { createLogger } from '../utils/logger';

const log = createLogger('ComponentName');
log.debug('Loaded', data);
```

`configureLogger({ level, collect })` sets the level threshold and enables or
disables in-memory collection. The default threshold is `info` and collection
starts disabled. `createLogger` provides `debug`, `info`, `warn`, and
`error`. Collected entries include an ISO timestamp, component, level and
message. History retains up to 500 entries. Use `getLogHistory()` to
read the entries and `clearLogHistory()` to empty them.

## Existing console sources

| Source | Prefix | Events |
| --- | --- | --- |
| [App state](../src/contexts/AppContext.jsx) | `[AppContext]` | Stream selection, module selection, progress updates, and storage-clear failures |
| [Module page](../src/pages/ModulePage.jsx) | `[ModulePage]` | Entering a module |
| [Inference slider](../src/components/interactive/InferenceSlider.jsx) | `[InferenceSlider]` | Changed value, with label and unit |
| Module 1 streams | `[PulseStream]`, `[VisionStream]`, `[CoreStream]` | Interaction, completion, and exploration events |
| [Storage helpers](../src/utils/persistence.js) | `[Persistence]` | Failed reads and writes, including the affected storage key |

These messages use the browser console directly, outside the structured
logger's threshold and history. For example, the persistence helpers warn
when localStorage fails and let providers retain their in-memory state.
[ActivityBankContext](../src/contexts/ActivityBankContext.jsx) stores a
bookmark with module, stream, step position, and timestamp through those
helpers. See [architecture](architecture.md#state-management) for the
bookmark and progress contracts.
