# Reference Research: Ricardo Chance Portfolio (ricardochance.com)

**URL:** [https://www.ricardochance.com/](https://www.ricardochance.com/)  
**Author:** Ricardo Chance — Design Engineer & Creative Developer (Buenos Aires)  
**Purpose of this doc:** Capture how this site achieves its animated, scroll-driven feel — for inspiration and technical reference while building portfolio-2026.

---

## Summary

Ricardo Chance's portfolio is a multi-page creative developer site built on **Next.js + React + TypeScript**, with motion driven primarily by **Lenis (smooth scroll) + GSAP ScrollTrigger**, and visual depth from **Three.js / React Three Fiber WebGL canvases** with custom **GLSL shaders**. The site reads as one continuous, cinematic scroll experience: text reveals line-by-line, sections pin and crossfade, a persistent 3D scene morphs with scroll progress, and micro-interactions (proximity text, hover states, page transitions) reinforce craft throughout.

Ricardo [publicly described the build](https://www.linkedin.com/posts/changcer_freelance-webgl-threejs-activity-7478077913666547713-lT3W) as roughly two weeks of work from scratch using **WebGL, Next.js, Three.js, and GSAP**. Community comments on that post suggest **GPGPU particle simulation** in the hero — GPU compute for particle physics rather than animating thousands of DOM nodes.

---

## Tech stack (verified)

| Layer | Technology | Evidence |
|---|---|---|
| Framework | **Next.js** (App Router, Turbopack) | `/_next/static/` assets, React Server Components payload |
| UI | **React** + **TypeScript** | Component structure, typed chunks |
| Styling | **Tailwind CSS** + custom design tokens | Utility classes (`container`, `tablet-portrait:`, brand color tokens) |
| Fonts | Instrument Serif, Red Hat Display | Next.js font modules in HTML class list |
| Smooth scroll | **Lenis** | `data-lenis-prevent` on contact drawer scroll area |
| Scroll animation | **GSAP** + **ScrollTrigger** + **ScrollSmoother** + **SplitText** | Present in JS bundles; SplitText is a Club GSAP plugin |
| UI motion | **Framer Motion** | Listed in site meta keywords and schema.org `knowsAbout` |
| 3D / WebGL | **Three.js** + **React Three Fiber** | Canvas layers, `WebGLRenderer` in bundles, schema metadata |
| Shaders | Custom **GLSL** | `gl-gradient` class, site entrance canvas, meta description |
| i18n | EN / ES locale routes | `/en`, `/es`, `next-intl`-style message payload in HTML |
| Polish | Film-grain noise overlay, preloader | Fixed `noise.png` with `mix-blend-multiply`; split clip-path entrance |

---

## Architecture overview

The page is a **layered stack** — not a single animation library doing everything.

```mermaid
flowchart TB
    subgraph layers [Render layers back to front]
        WebGLBg[WebGL gradient / entrance canvas]
        WebGLMain[WebGL rig canvas — 3D geometry]
        Content[DOM page content]
        Noise[Film grain overlay]
        Chrome[Fixed header + frame border]
    end

    subgraph input [Input]
        Scroll[Scroll / wheel / touch]
        Mouse[Mouse position]
    end

    subgraph engine [Animation engine]
        Lenis[Lenis smooth scroll]
        GSAP[GSAP ScrollTrigger timelines]
        R3F[React Three Fiber loop]
    end

    Scroll --> Lenis
    Lenis --> GSAP
    GSAP --> Content
    GSAP -->|scroll progress| R3F
    Mouse --> R3F
    R3F --> WebGLMain
    R3F --> WebGLBg
```

**Key idea:** Lenis owns scroll feel. GSAP owns DOM choreography (text, pins, dissolves). WebGL owns atmosphere and hero impact. Each layer stays in its lane.

---

## How scroll interactions work

### 1. Lenis — smooth scroll foundation

Native scroll is replaced with interpolated, eased scrolling. This matters because **scrubbed** animations (where progress maps 1:1 to scroll position) feel jittery on raw browser scroll.

Observed patterns:

- `history.scrollRestoration = 'manual'` on load — prevents jarring scroll jumps on back navigation
- `data-lenis-prevent` on nested scroll containers (contact drawer) so inner scroll areas don't fight the global instance

**GSAP integration (standard pattern for this stack):**

```js
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
```

Lenis's `autoRaf` should be disabled when GSAP's ticker drives the loop.

### 2. GSAP ScrollTrigger — scroll-scrubbed DOM animation

Many elements use **declarative data attributes** rather than imperative React hooks:

```html
data-start="top center"
data-end="bottom center"
data-scrub="true"
```

CSS class hooks like `js-s-lines`, `js-s-print-opacity`, `js-s-fade-in`, and `s-split-lines` suggest a **central animation system** that scans the DOM and binds ScrollTrigger timelines from attributes — similar to a lightweight scroll-animation framework built in-house.

Common behaviors:

| Pattern | HTML / class signal | Effect |
|---|---|---|
| Line reveal | `js-s-lines`, SplitText | Lines stagger in as section enters viewport |
| Print / type reveal | `js-s-print-opacity` | Character or word opacity reveals on scroll |
| Fade in | `js-s-fade-in` | Opacity + transform on enter |
| Fade in/out | `js-s-fade-in-outs` | Opacity cycles through scroll range |
| Dissolve | `data-dissolve="in\|out"` + start/end | Section crossfades relative to viewport |
| Scrubbed scale | `data-scale="0"` | Element scale tied to scroll progress |

### 3. Pinned sections (scroll-jacking)

The services block uses a classic ScrollTrigger pin pattern:

```html
<section class="relative h-[600vh]">
  <div class="sticky top-0 h-screen">
    <!-- content swaps while user scrolls through 600vh -->
  </div>
</section>
```

- Outer wrapper is **600vh tall** (6× viewport height)
- Inner content is **`position: sticky`** at `top: 0`
- While the user scrolls through the tall container, GSAP swaps three service groups (Immersive Web, Premium Websites, Design + Development)

This creates a **scroll-driven narrative** — not a timed slideshow. Mobile gets a simplified static/stacked layout (`tablet-portrait:hidden` / `block tablet-portrait:hidden` split).

### 4. Sticky side columns

Featured work section uses sticky column labels (`sticky top-1/2`) so project names and "See live" links track alongside scrolling imagery — parallax-like attention guidance without full parallax math.

### 5. Process timeline

Desktop: sticky left column (title + CTA) while right column steps scroll past a vertical line with a star marker. Mobile: simplified timeline with scrubbed star SVG fade.

---

## WebGL / 3D layer

Two fixed full-viewport canvases sit behind content:

| Canvas | Attribute | Role |
|---|---|---|
| Main rig | `data-rig-canvas="true"` | Persistent 3D scene; geometry morphs with section (`data-geometry="star"`, `"diamond"`) |
| Entrance / gradient | `data-site-entrance-canvas="true"` | Shader gradient background (`gl-gradient js-gl-gradient`) |

Scroll progress is fed into the WebGL scene so geometry, particles, and shaders respond to page position — the 3D layer feels **connected to the narrative**, not decorative wallpaper.

Hero particle effects likely use **GPGPU** (General-Purpose GPU computation): particle positions computed in shaders rather than updated per-particle in JavaScript. This keeps performance acceptable with large particle counts.

---

## Text and micro-interactions

### SplitText (Club GSAP)

Headings split into lines/chars for staggered reveals. The site uses `s-split-lines` extensively on headings, nav labels, and CTAs.

### Proximity text

Nav and footer links use `data-proximity-text="true"` with per-character spans (`data-vp-char`) — characters repel or react to cursor proximity. Accessible labels preserved via `.sr-only` duplicate text.

### Hover system

`data-event="hover"` and `data-event="simple-hover"` on interactive elements suggest a unified pointer/hover handler (magnetic buttons, underline draws, blend-mode nav).

### Site entrance preloader

Full-screen split reveal: `"Where design meets code."` with clip-path wipe and gradient text shimmer — sets tone before content appears.

### Visual polish

- Fixed viewport frame border (corner ticks)
- Header uses `mix-blend-difference` over content
- Repeating noise texture at `z-index: 100000` for film grain

---

## Responsive strategy

The site is **desktop-first for motion**. Many scroll-heavy sections are `hidden tablet-portrait:block` on desktop and replaced with simpler scroll-reveal layouts on mobile. This avoids pin/scrub complexity on touch devices while keeping the brand feel on large screens.

---

## Relation to portfolio-2026

What we've already implemented in this repo maps to slices of Ricardo's stack:

| Ricardo's site | portfolio-2026 (current) |
|---|---|
| Next.js + Tailwind | Vite + React + SCSS/BEM |
| Lenis + GSAP ScrollTrigger sync | ✅ Lenis + GSAP ticker sync in `SmoothScroll` / `LenisScrollSync` |
| SplitText (paid) | SplitType (free) in `RevealLines` |
| Declarative data-attribute system | React components (`RevealIn`, `RevealLines`) |
| Scrubbed fade in/out on scroll | ✅ `scrollFade.ts` timelines |
| Pinned 600vh service section | Not yet |
| WebGL rig + GPGPU hero | Not yet |
| Page transitions / preloader | Not yet |
| Proximity text | Not yet |

v1 spec intentionally deferred motion; subsequent work added Phase 1 (Lenis) and Phase 2 (GSAP reveals) as exploration beyond the original v1 contract.

---

## Recommended build order (if pursuing similar feel)

1. **Content structure first** — sections, copy, semantic HTML (Ricardo's motion sits on solid layout)
2. **Lenis + ScrollTrigger sync** — smooth scroll + scrubbed timelines
3. **Text reveals** — line/char stagger on hero and section headings (SplitType or Club SplitText)
4. **One pinned section** — single narrative block before attempting multi-step pins
5. **Fade in/out scrub** — enter / hold / exit tied to scroll progress
6. **WebGL background** — ambient shader or simple particles (defer GPGPU until basics feel good)
7. **Micro-interactions** — link hovers, proximity text, page transitions
8. **Performance + a11y** — `prefers-reduced-motion`, lazy WebGL, mobile simplification

---

## Performance and accessibility notes

- **Respect `prefers-reduced-motion`** — disable Lenis scrubbing and WebGL for affected users
- **Lazy-load WebGL** — don't block first contentful paint with heavy 3D init
- **Mobile simplification** — Ricardo hides complex pin sections on small viewports; worth copying
- **SEO / i18n** — Next.js gives locale routes and metadata for free; Vite SPA would need alternative strategy if multi-page or i18n is required later

---

## Sources

- Live site: [ricardochance.com](https://www.ricardochance.com/)
- Author announcement: [LinkedIn — portfolio shipped with WebGL, Next.js, GSAP](https://www.linkedin.com/posts/changcer_freelance-webgl-threejs-activity-7478077913666547713-lT3W)
- Lenis docs: [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis)
- GSAP ScrollTrigger: [gsap.com/docs/v3/Plugins/ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

---

## Open questions (for future research)

- Exact R3F scene graph structure (open-source or case study not published)
- Whether ScrollSmoother is active on production or only bundled for specific pages
- Hosting / CDN setup and Core Web Vitals scores under WebGL load
