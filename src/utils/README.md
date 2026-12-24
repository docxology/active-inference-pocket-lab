# utils/

Shared utility modules for Spin.

## Modules

| Module           | File                     | Purpose                                                        |
| ---------------- | ------------------------ | -------------------------------------------------------------- |
| Haptics          | `haptics.js`             | Vibration and optional completion-sound wrapper                |
| Logger           | `logger.js`              | Configurable structured logging with component prefixes        |
| Persistence      | `persistence.js`         | Safe device-local JSON reads/writes and record normalizers     |
| Active Inference | `activeInference.js`     | Gaussian, categorical, and landscape teaching calculations     |
| Concept Map      | `conceptMap.js`          | Concept-node data and animated node positions                  |
| Animation Gate   | `useAnimationEnabled.js` | Visibility, reduced-motion, and pause awareness for animations |

## Haptic Patterns

| Function          | Duration | Use Case                    |
| ----------------- | -------- | --------------------------- |
| `hapticLight()`   | 10ms     | Slider change, button press |
| `hapticMedium()`  | 25ms     | Step advance, stream switch |
| `hapticSuccess()` | 5-pulse  | Module completion           |
| `hapticReward()`  | 7-pulse  | Spin animation celebration  |

## Logger API

```js
import { createLogger } from '../utils/logger';
const log = createLogger('MyComponent');
log.info('Started');
log.warn('Low precision', { value: 5 });
log.error('Failed to load', error);
```
