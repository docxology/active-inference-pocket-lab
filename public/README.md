# Public assets

Vite serves these files from the site root. The production build copies static
assets to `dist/` and generates the deployed service worker from its source.

| File | Purpose |
| --- | --- |
| [`spin-icon.svg`](spin-icon.svg) | Logo used as the favicon, touch icon, and PWA icon. |
| [`favicon.svg`](favicon.svg) and [`icons.svg`](icons.svg) | Additional static SVG assets. |
| [`manifest.webmanifest`](manifest.webmanifest) | Controls PWA installation and names the app icon. |
| [`_redirects`](_redirects) | Routes Netlify deep links to the app shell. |
| [`sw.js`](sw.js) | Source for the service worker served at `/sw.js`. |

The [Vite build](../vite.config.js) writes `dist/sw.js` with a bundle-specific
cache version and precache list. See the [configuration guide](../docs/configuration.md#production-build-and-hosting)
for offline behavior and deployment.
