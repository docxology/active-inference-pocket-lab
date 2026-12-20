# Verification and limits

The verification workflow is configured for pull requests and pushes to
the default branch. When enabled, it installs locked dependencies and
runs the release gate: ESLint with zero
warnings, Vitest, and a production build. It then audits dependencies at
the low severity threshold, installs Chromium with Playwright, and runs the
production browser suite. Run the release and browser gates locally when
hosted verification is disabled. The default Playwright configuration
checks mobile and desktop viewport projects in Chromium.
[Workflow](../../.github/workflows/verify.yml), [release script](../../run.sh),
and [browser configuration](../../playwright.config.js) [@spin-source].

The suite opens every registered module in all three streams, exercises
beat navigation and retrieval where present, and visits the listed routes,
including unknown routes. It checks for page and math errors and horizontal
overflow in those scenarios. The axe checks fail on serious or critical
violations of the configured WCAG 2.0 A and AA and 2.1 AA tags. Separate
scenarios cover settings, keyboard and drawer interaction, malformed
storage, pause and resume, and restoration across reload.
[Browser case suite](../../tests/browser/app.spec.js).

The offline case first waits for control by the production service worker,
then opens a previously unvisited module and its Core math with the
browser offline. The update case serves two versions of the built worker
from a local test server. It verifies the update prompt, preserved progress
after reload, and a fetch for a precached test asset that the new server
version would otherwise return as missing. The production build writes
the worker's precache inventory.
[Browser case suite](../../tests/browser/app.spec.js) and
[build configuration](../../vite.config.js).

These checks measure software behavior in the configured environments.
Quiz submissions exercise the scoring and feedback paths. Learner outcomes
and retention across streams require a separate learner evaluation.
Assistive-technology and physical-device behavior require separate testing.
