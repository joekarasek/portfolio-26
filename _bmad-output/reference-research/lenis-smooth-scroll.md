# Reference Research: Lenis Smooth Scroll

**Library:** [Lenis](https://github.com/darkroomengineering/lenis) by [darkroom.engineering](https://darkroom.engineering/)  
**npm:** [`lenis`](https://www.npmjs.com/package/lenis) (v1.3.x)  
**Purpose of this doc:** Explain how Lenis works, when to use it, and how to implement it — with code examples for vanilla JS, React, and GSAP ScrollTrigger integration.

---

## Summary

Lenis (Latin for "smooth") is a lightweight, dependency-free smooth scroll library. Unlike older transform-based approaches (e.g. legacy Locomotive Scroll), **Lenis keeps native scroll** — it interpolates the real scroll position rather than translating the entire page with CSS transforms. That means `position: sticky`, anchor links, and most accessibility behavior continue to work.

Lenis intercepts wheel/touch input, sets a target scroll position, and each animation frame **lerps** the current scroll toward that target. Other systems (GSAP ScrollTrigger, parallax, WebGL scenes) subscribe to Lenis's `scroll` event for a single, stable scroll clock.

**Best for:** cinematic portfolios, scroll-driven storytelling, GSAP scrub timelines, WebGL scroll sync.  
**Avoid for:** dashboards, docs, form-heavy apps, or anywhere users need instant, precise scroll control.

---

## How it works

```mermaid
flowchart LR
    A[Wheel / touch event] --> B[Lenis intercepts]
    B --> C[Update targetScroll]
    C --> D[raf loop each frame]
    D --> E["lerp: animatedScroll → targetScroll"]
    E --> F[Apply to native scroll position]
    F --> G[Fire 'scroll' event]
    G --> H[ScrollTrigger / parallax / WebGL sync]
```

### The lerp model

Each frame, Lenis closes the gap between current and target scroll:

```
animatedScroll += (targetScroll - animatedScroll) * lerp
```

| `lerp` value | Feel |
|---|---|
| `0.05`–`0.08` | Floaty, cinematic |
| `0.1` | Common default — moderate smoothness |
| `0.15`–`0.2` | Snappy, still smoothed |

Alternatively, use `duration` + `easing` for programmatic `scrollTo()` calls instead of lerp.

### Key properties

| Property | Description |
|---|---|
| `scroll` | Current interpolated scroll position |
| `targetScroll` | Where scroll is heading |
| `velocity` | Current scroll speed |
| `direction` | `1` = up, `-1` = down |
| `progress` | `0` to `1` over total scroll range |
| `isScrolling` | `false`, `"native"`, or `"smooth"` |

### Required CSS

Lenis ships a small stylesheet that fixes height/overflow quirks:

```js
import 'lenis/dist/lenis.css'
```

Or link from CDN:

```html
<link rel="stylesheet" href="https://unpkg.com/lenis@1.3.25/dist/lenis.css">
```

The CSS sets `html.lenis, html.lenis body { height: auto }`, handles stopped-state overflow, and defines `data-lenis-prevent` overscroll behavior.

---

## Installation

```bash
npm i lenis
# or
yarn add lenis
# or
pnpm add lenis
```

Packages:

| Package | Use case |
|---|---|
| `lenis` | Core library (vanilla JS) |
| `lenis/react` | React provider + hooks |
| `lenis/vue` | Vue adapter |
| `lenis/snap` | Scroll snapping (replaces CSS scroll-snap) |
| `lenis/framer` | Framer component |

---

## Implementation examples

### 1. Basic vanilla setup

Minimal setup with Lenis driving its own rAF loop:

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const lenis = new Lenis({
  autoRaf: true,   // Lenis runs requestAnimationFrame internally
  lerp: 0.1,
  smoothWheel: true,
})

lenis.on('scroll', (instance) => {
  console.log(instance.scroll, instance.velocity)
})
```

### 2. Custom rAF loop (vanilla)

When you need to share the animation loop with other systems:

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const lenis = new Lenis({
  autoRaf: false,  // You drive the loop
  lerp: 0.1,
  smoothWheel: true,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)
```

### 3. React setup with `ReactLenis`

Wrap your app in the provider. Use `root` to control page-level scroll on `<html>`:

```tsx
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}
```

**portfolio-2026 pattern** — respect `prefers-reduced-motion` and skip Lenis entirely when the user opts out:

```tsx
import { ReactLenis } from 'lenis/react'
import { type ReactNode, useSyncExternalStore } from 'react'

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', onStoreChange)
  return () => media.removeEventListener('change', onStoreChange)
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  )

  if (prefersReducedMotion) {
    return children
  }

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
```

### 4. GSAP ScrollTrigger sync (recommended pattern)

When using GSAP ScrollTrigger, **disable `autoRaf`** and drive Lenis from GSAP's ticker. Wire ScrollTrigger updates to Lenis scroll events:

```js
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: true })

// Keep ScrollTrigger in sync with Lenis scroll position
lenis.on('scroll', ScrollTrigger.update)

// Drive Lenis from GSAP's unified ticker
gsap.ticker.add((time) => {
  lenis.raf(time * 1000) // GSAP time is seconds; Lenis expects ms
})

// Prevent lag smoothing from desyncing scroll animations
gsap.ticker.lagSmoothing(0)
```

**React version** (as implemented in portfolio-2026):

```tsx
import { useLenis } from 'lenis/react'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from './gsap'

export function LenisScrollSync() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(raf)
    }
  }, [lenis])

  return null
}
```

Usage:

```tsx
<ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>
  <LenisScrollSync />
  <App />
</ReactLenis>
```

Without this sync, ScrollTrigger reads native scroll jumps while Lenis animates separately — scrubbed timelines jitter or feel out of phase.

### 5. Scroll-triggered animations (GSAP)

Once Lenis + ScrollTrigger are synced, scroll animations work normally:

```js
gsap.from('.section', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 85%',
    end: 'bottom 15%',
    scrub: 0.8,
  },
  opacity: 0,
  y: 48,
  duration: 1,
})
```

```tsx
// portfolio-2026 — timeline factory used by RevealIn / RevealLines
import { gsap } from './gsap'

export function createScrollFadeTimeline(
  targets: gsap.TweenTarget,
  trigger: Element,
  { delay = 0, scrub = 0.8, y = 48 } = {},
) {
  gsap.set(targets, { opacity: 0, y })

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top 85%',
      end: 'bottom 15%',
      scrub,
    },
  })

  timeline
    .to(targets, { delay, duration: 0.35, ease: 'power1.out', opacity: 1, y: 0 })
    .to(targets, { duration: 0.3, opacity: 1, y: 0 })
    .to(targets, { duration: 0.35, ease: 'power1.in', opacity: 0, y: -y })

  return timeline
}
```

### 6. Programmatic scroll (`scrollTo`)

Scroll to a pixel value, element, or CSS selector:

```js
// Scroll to top
lenis.scrollTo(0)

// Scroll to element
lenis.scrollTo('#contact')

// Scroll with options
lenis.scrollTo('#about', {
  offset: -80,        // like scroll-padding-top for fixed headers
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  lock: true,         // prevent user scroll until target reached
  onComplete: () => console.log('arrived'),
})

// Immediate jump (no animation)
lenis.scrollTo('#section', { immediate: true })
```

### 7. Anchor links

By default, Lenis can block anchor navigation while scrolling. Enable smooth anchor scrolling:

```js
const lenis = new Lenis({
  anchors: true,
})

// With options
const lenis = new Lenis({
  anchors: {
    offset: 100,
    onComplete: () => console.log('scrolled to anchor'),
  },
})
```

### 8. Reading scroll state in React (`useLenis`)

Subscribe to scroll updates from any child component:

```tsx
import { useLenis } from 'lenis/react'

function ScrollProgress() {
  useLenis(({ scroll, limit }) => {
    const progress = scroll / limit
    document.documentElement.style.setProperty('--scroll-progress', String(progress))
  })

  return null
}
```

Or get the instance for imperative calls:

```tsx
function ScrollToTop() {
  const lenis = useLenis()

  return (
    <button type="button" onClick={() => lenis?.scrollTo(0)}>
      Back to top
    </button>
  )
}
```

### 9. Nested scroll containers

Modals, drawers, code blocks, and maps need their own scroll without Lenis intercepting.

**HTML attribute (simplest):**

```html
<div class="modal-body" data-lenis-prevent>
  <!-- scrolls natively inside the modal -->
</div>
```

| Attribute | Effect |
|---|---|
| `data-lenis-prevent` | Prevent all smooth scroll on this subtree |
| `data-lenis-prevent-wheel` | Wheel events only |
| `data-lenis-prevent-touch` | Touch events only |
| `data-lenis-prevent-vertical` | Vertical scroll only |
| `data-lenis-prevent-horizontal` | Horizontal scroll only |

**JavaScript `prevent` callback:**

```js
const lenis = new Lenis({
  prevent: (node) => node.classList.contains('modal') || node.id === 'drawer',
})
```

**Auto-detect nested scroll (simple but perf cost):**

```js
const lenis = new Lenis({
  allowNestedScroll: true, // checks DOM tree on every scroll event
})
```

### 10. Pause scroll (modals, overlays)

Stop Lenis while a modal is open; resume on close:

```tsx
import { useLenis } from 'lenis/react'
import { useEffect } from 'react'

function Modal({ open, onClose, children }: ModalProps) {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    if (open) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [open, lenis])

  if (!open) return null

  return (
    <div className="modal" role="dialog">
      <div className="modal__body" data-lenis-prevent>
        {children}
      </div>
      <button type="button" onClick={onClose}>Close</button>
    </div>
  )
}
```

### 11. Horizontal scroll

```js
const lenis = new Lenis({
  orientation: 'horizontal',
  gestureOrientation: 'both',
})
```

### 12. Scroll snapping (`lenis/snap`)

Native CSS `scroll-snap-type` conflicts with Lenis interpolation. Use the snap plugin instead:

```js
import Lenis from 'lenis'
import Snap from 'lenis/snap'

const lenis = new Lenis({ autoRaf: true })
const snap = new Snap(lenis, {
  type: 'proximity',  // or 'mandatory', 'lock'
  duration: 1,
})
```

### 13. No-build quick test

Drop into HTML for prototyping:

```html
<link rel="stylesheet" href="https://unpkg.com/lenis@1.3.25/dist/lenis.css">
<script src="https://unpkg.com/lenis@1.3.25/dist/lenis.min.js"></script>
<script>
  new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true })
</script>
```

---

## Common options reference

| Option | Default | Description |
|---|---|---|
| `lerp` | `0.1` | Interpolation intensity (0–1). Lower = smoother/slower |
| `duration` | `1.2` | Scroll animation duration (seconds). Ignored if `lerp` set |
| `smoothWheel` | `true` | Smooth mouse wheel events |
| `syncTouch` | `false` | Smooth touch scroll (can be unstable on iOS < 16) |
| `autoRaf` | `false` | Lenis runs its own rAF loop |
| `wheelMultiplier` | `1` | Mouse wheel sensitivity |
| `touchMultiplier` | `1` | Touch scroll sensitivity |
| `anchors` | `false` | Smooth scroll for hash links |
| `wrapper` | `window` | Scroll container element |
| `orientation` | `vertical` | `vertical` or `horizontal` |
| `overscroll` | `true` | CSS overscroll-behavior-like control |
| `infinite` | `false` | Infinite scroll mode |

---

## Use cases

| Use case | Why Lenis helps |
|---|---|
| Premium portfolio / agency sites | Subtle inertia makes scrolling feel polished |
| GSAP ScrollTrigger animations | One scroll source keeps scrub timelines smooth |
| Parallax & scroll-linked motion | Stable, predictable scroll velocity |
| WebGL / Three.js scroll scenes | Sync camera/scene to a single scroll loop |
| Horizontal scroll experiences | Built-in horizontal orientation |
| Programmatic section navigation | `scrollTo()` with easing and offset |
| Full-page snap narratives | Via `lenis/snap` plugin |

---

## When to use Lenis

Use it when:

- Scroll is part of the **design language** (cinematic, editorial feel)
- You have **scroll-driven animations** (GSAP, R3F scroll rigs, parallax)
- You want **native scroll semantics** (sticky, focus, hash URLs mostly work)
- The page is a **single scroll narrative** (not many nested scroll panes)

---

## Drawbacks and when not to use it

### Accessibility

Smooth scroll can disorient users with vestibular disorders or motion sensitivity. Always respect `prefers-reduced-motion` and bypass Lenis when set (see example above).

Even for typical users, smooth scroll adds **latency** — power users scrolling through long content may feel the page "chasing" their input.

### Touch behavior

`smoothWheel: true` only affects mouse wheel. Touch stays native by default (usually correct). Enabling `syncTouch: true` for mobile scroll-sync can be unstable on **iOS < 16**.

### Nested scroll complexity

Any inner scroll area (modals, sidebars, maps) needs `data-lenis-prevent` or a `prevent` callback. Misconfiguration causes scroll fighting or trapped scroll.

### Platform limitations

- No native CSS `scroll-snap` — use `lenis/snap`
- Safari capped at ~60fps; ~30fps in low power mode
- Smooth scroll stops over **iframes** (wheel events don't forward)
- `position: fixed` can lag on older Mac Safari
- Nested scroll requires explicit configuration

### Complexity tax

Adds an rAF loop, GSAP ticker wiring, edge-case handling, and scroll debugging that doesn't exist with native scroll. For dashboards, docs, e-commerce, or form-heavy apps, **native scroll is almost always better**.

### Invisible polish

On short pages, users may not consciously notice smooth scroll but still pay integration cost. Justify it when polish *is* the product message (portfolios, campaign sites).

---

## Lenis vs alternatives

| Approach | Pros | Cons |
|---|---|---|
| **Native scroll** | Free, accessible, zero bugs | No smooth inertia |
| **Lenis** | Native scroll + smooth + GSAP-friendly | Setup, edge cases, a11y care |
| **CSS `scroll-behavior: smooth`** | One line; programmatic jumps only | Doesn't smooth wheel/touch |
| **Transform-based scroll** | Full control | Breaks sticky, focus, SEO quirks |
| **GSAP ScrollSmoother** | Deep GSAP integration | Club plugin, heavier |

Lenis is the common choice for modern React + GSAP sites: lightweight, native-scroll-based, actively maintained.

---

## Troubleshooting checklist

- [ ] Using latest Lenis version
- [ ] `lenis/dist/lenis.css` imported
- [ ] If using GSAP: `autoRaf: false`, ticker drives `lenis.raf()`, `ScrollTrigger.update` on scroll
- [ ] Test without Lenis — confirm page scrolls natively
- [ ] Nested scroll areas have `data-lenis-prevent`
- [ ] Modals call `lenis.stop()` / `lenis.start()` or use prevent attributes
- [ ] `prefers-reduced-motion` bypasses Lenis

---

## portfolio-2026 integration map

| File | Role |
|---|---|
| `src/main.tsx` | Imports `lenis/dist/lenis.css`; wraps app in `<SmoothScroll>` |
| `src/SmoothScroll.tsx` | `ReactLenis` provider; reduced-motion bypass |
| `src/motion/LenisScrollSync.tsx` | GSAP ticker + ScrollTrigger sync |
| `src/motion/scrollFade.ts` | ScrollTrigger timelines (benefit from Lenis sync) |
| `src/motion/RevealIn.tsx` | Scroll-triggered fade reveals |
| `src/motion/RevealLines.tsx` | Line-by-line scroll reveals |

---

## Further reading

- [Lenis GitHub README](https://github.com/darkroomengineering/lenis)
- [Lenis demo](https://lenis.darkroom.engineering/)
- [Lenis showcase](https://www.lenis.dev/showcase)
- [Lenis manifesto](https://github.com/darkroomengineering/lenis/blob/main/MANIFESTO.md)
- [Building Smooth Scroll in 2025 with Lenis](https://www.edoardolunardi.dev/blog/building-smooth-scroll-in-2025-with-lenis) — Edoardo Lunardi
- Related site research: [ricardo-chance-portfolio.md](./ricardo-chance-portfolio.md)
