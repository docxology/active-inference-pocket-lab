# **tests**/

Unit and integration tests for Spin. Run `npm test` for live counts. See the
[testing guide](../../docs/testing.md) for the release gate, browser checks,
and selected unit and integration checks.

## Layout

```
__tests__/
├── App.test.jsx
├── components/     InferenceSlider, StreamSwitcher, Quiz, BeliefChart, ConceptMap
├── contexts/       AppContext, ActivityBank
├── data/           modules.test.js (registry, quiz, glossary keys)
├── modules/        Module1Pulse, moduleStreams (all 10 bundles)
├── utils/          haptics, logger
```

## Running

```bash
npm test              # All tests
npm run test:watch    # Watch mode
```

## Adding tests

1. Mirror structure under `src/__tests__/`
2. Use real contexts and localStorage (no mocks, except `vi.fn()` for callbacks)
3. Update `docs/testing.md` when the suite grows
