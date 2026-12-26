# Design System

Spin's visual language, defined through CSS custom properties in [design-tokens.css](../src/styles/design-tokens.css).

## Color Palette

The tables show the default theme. High contrast overrides text and selected
surface colors through the `data-high-contrast` setting on `<html>`.

### Background
| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg-primary` | `#0D0F14` | Main background |
| `--color-bg-secondary` | `#151821` | Card backgrounds |
| `--color-bg-tertiary` | `#1C2030` | Elevated surfaces |
| `--color-bg-surface` | `#232839` | Surface backgrounds |
| `--color-bg-elevated` | `#2A3048` | Highest elevation |

### Stream Colors
| Stream | Token | Value | Glow |
| --- | --- | --- | --- |
| Pulse | `--color-pulse` | `#FF6B6B` | `rgba(255, 107, 107, 0.25)` |
| Vision | `--color-vision` | `#7C6BFF` | `rgba(124, 107, 255, 0.25)` |
| Core | `--color-core` | `#4ECDC4` | `rgba(78, 205, 196, 0.25)` |
| Hearth | `--color-hearth` | `#FFB86B` | `--color-accent-glow` (`rgba(255, 184, 107, 0.25)`) |
| Pause | `--color-pause` | `#B8A9E8` | — |

### Text
| Token | Value | Usage |
| --- | --- | --- |
| `--color-text-primary` | `#F0EDE6` | Headings, emphasis |
| `--color-text-secondary` | `#A8A3B8` | Body text |
| `--color-text-muted` | `#A8A3B8` | Labels, hints |
| `--color-text-inverse` | `#0D0F14` | Text on light backgrounds |

### Semantic
| Token | Value | Usage |
| --- | --- | --- |
| `--color-success` | `#6BCB77` | Positive feedback |
| `--color-warning` | `#FFD93D` | Caution |
| `--color-error` | `#FF6B6B` | Error / high surprise |
| `--color-accent` | `#FFB86B` | Call-to-action accent |

## Typography

### Font Families
| Token | Family | Usage |
| --- | --- | --- |
| `--font-family-body` | Inter | Body text, paragraphs |
| `--font-family-display` | Outfit | Headings, buttons, labels |
| `--font-family-mono` | JetBrains Mono | Code, metrics, counters |

### Font Sizes
| Token | Size | Usage |
| --- | --- | --- |
| `--font-size-xs` | 0.75rem (12px) | Labels, captions |
| `--font-size-sm` | 0.875rem (14px) | Secondary text |
| `--font-size-base` | 1rem (16px) | Body text |
| `--font-size-lg` | 1.125rem (18px) | Large body |
| `--font-size-xl` | 1.375rem (22px) | Section headings |
| `--font-size-2xl` | 1.75rem (28px) | Page headings |
| `--font-size-3xl` | 2.25rem (36px) | Hero headings |
| `--font-size-4xl` | 3rem (48px) | Display text |

### Font Weights
| Token | Weight |
| --- | --- |
| `--font-weight-normal` | 400 |
| `--font-weight-medium` | 500 |
| `--font-weight-semibold` | 600 |
| `--font-weight-bold` | 700 |

## Spacing scale

| Token | Value | px |
| --- | --- | --- |
| `--space-1` | 0.25rem | 4 |
| `--space-2` | 0.5rem | 8 |
| `--space-3` | 0.75rem | 12 |
| `--space-4` | 1rem | 16 |
| `--space-5` | 1.5rem | 24 |
| `--space-6` | 2rem | 32 |
| `--space-7` | 2.5rem | 40 |
| `--space-8` | 3rem | 48 |
| `--space-10` | 4rem | 64 |
| `--space-12` | 5rem | 80 |

## Touch Targets

| Token | Size | Usage |
| --- | --- | --- |
| `--touch-target-min` | 48px | Minimum for any interactive element |
| `--touch-target-comfortable` | 56px | Recommended for primary buttons |

## Border Radius

| Token | Value |
| --- | --- |
| `--radius-sm` | 8px |
| `--radius-md` | 12px |
| `--radius-lg` | 16px |
| `--radius-xl` | 24px |
| `--radius-full` | 9999px |

## Gradients

| Token | Colors |
| --- | --- |
| `--gradient-pulse` | Pulse red to its lighter red accent |
| `--gradient-vision` | Vision purple to its lighter purple accent |
| `--gradient-core` | Core teal to its lighter teal accent |
| `--gradient-spin` | Full spectrum (pulse → vision → core → hearth) |

## Glassmorphism

The `.glass` utility in [global.css](../src/styles/global.css) uses a translucent surface and a blurred backdrop.
```css
background: rgba(35, 40, 57, 0.6);
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
border: 1px solid rgba(255, 255, 255, 0.06);
border-radius: var(--radius-lg);
```

## Motion

[Global CSS](../src/styles/global.css) defines the `fadeIn`, `spin`,
`pulse`, and `breathe` keyframes. Durations come from the rule or component
that uses a keyframe. Theme transition tokens specify 150 ms (fast), 250 ms
(normal), 400 ms (slow), and 500 ms (spring). The stylesheet shortens CSS
animation and transition durations for reduced motion, and
[`useAnimationEnabled`](../src/utils/useAnimationEnabled.js) gates
continuous simulation animation.

## Accessibility

Checklist (aligned with [philosophy.md](philosophy.md) Rule 1 and [Settings](../src/contexts/SettingsContext.jsx)):

- **Touch**: Minimum `--touch-target-min` (48px) on controls; larger for primary actions where possible.
- **Contrast**: Text uses `--color-text-primary` / `--color-text-secondary` on dark surfaces; favor semantic tokens over ad hoc hex in components.
- **Focus**: Interactive elements should show visible focus styles (`:focus-visible`); glossary links use outlined focus in `GlossaryLink.css`.
- **Motion**: `prefers-reduced-motion: reduce` is respected for CSS animations; learners can also set **reduced motion** in Settings (sets `data-reduced-motion` on `<html>` for app-wide behavior).
- **Semantics**: Prefer `button` / landmarks / `aria-label` on sliders and stream tabs; Pulse/Vision steppers expose progress as tabs where applicable.
- **Live regions**: Use `aria-live` sparingly for values that update during interaction (e.g. counters), not for static copy.

Ongoing: run a dedicated screen-reader and keyboard pass as releases mature (tracked in [TODO.md](../../TODO.md)).
