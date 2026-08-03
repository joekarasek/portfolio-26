---
name: Portfolio — Scroll Pitch
status: final
updated: 2026-08-03
sources:
  - {project-root}/_bmad-output/story-2026-08-03.md
  - {project-root}/_bmad-output/specs/spec-portfolio-v1-content/content-design.md
  - DESIGN.md
---

# Portfolio — Experience Spine

> Scroll-driven single-page sales pitch for directors of design and engineering. Visual identity: `DESIGN.md`. Spines win on conflict.

## Foundation

**Form factor:** Responsive web, single-page SPA. Primary consumption: desktop and mobile browsers during a hiring scan (~60 seconds).

**Stack (existing):** React + TypeScript + Vite, SCSS + CSS custom properties, Lenis smooth scroll, GSAP + ScrollTrigger, SplitType line reveals.

**UI system:** None — custom BEM (`page`, `pillar`) mapped to `{DESIGN.md}` tokens via CSS variables.

**Motion posture:** Cinematic pacing without spectacle. Enter reveals yes; fade-out on readable content no (see Interaction Primitives).

## Information Architecture

Seven scroll views + persistent chrome. No routing, no modals, no drawer.

| View | `#` anchor | Purpose | Copy source |
|---|---|---|---|
| Chrome | — | Orientation + jump to contact | Fixed header |
| **1 · Hook** | `#top` (implicit) | Identity + promise | `story-2026-08-03.md` View 1 |
| **2 · Trust** | `#about` | Human + scope | View 2 + portrait |
| **3 · Engineering** | `#engineering` | Proof pillar 1 | View 3 |
| **4 · Design** | `#design` | Proof pillar 2 | View 4 |
| **5 · Leadership** | `#leadership` | Proof pillar 3 | View 5 |
| **6 · AI** | `#ai` | Proof pillar 4 (differentiator) | View 6 |
| **7 · Close** | `#contact` | Invitation + links | View 7 |

**Structural change from v1 implementation:** Pillars become **full-viewport sections**, not a stacked list under one "Expertise" heading. Optional section index label per pillar (`01 / Engineering`).

### Locked copy (implementation-ready)

**View 1 — Hook**

- Name: Joseph Karasek
- Title: Lead Design Engineer
- Promise: Platforms that hold. Habits that spread. Agent systems that organize design work at scale.

**View 2 — Trust**

- Portrait: `imports/portrait-about.jpg`
- About: Design orgs stall when systems splinter and AI shows up without structure. My work sits at the intersection: enterprise platforms teams adopt, contributor communities that grow, and agent workflows designers actually use.

**View 3 — Engineering**

- Headline: Platforms that consolidate and perform
- One-liner: One foundation instead of ten. Faster pages. Less rework for every team downstream.
- Proof: Led consolidation of legacy design systems into Podium at Nike: 84% smaller component bundles, 15% faster page loads on Nike.com.

**View 4 — Design**

- Headline: Design systems as infrastructure
- One-liner: Shared language for designers. Shared components for engineers. One source of truth, not a side project.
- Proof: Built consumer and enterprise systems from concept to adoption: 200+ internal products at Nike, plus Science Magazine, Puppet, and Memorial Sloan Kettering in consulting.

**View 5 — Leadership**

- Headline: Adoption through enablement
- One-liner: Champions, not mandates. Coaching that turns skeptics into contributors.
- Proof: Grew a 250+ contributor community through workshops, pair programming, and cross-org champion networks. Also owned roadmap and stakeholder leadership through team transitions.

**View 6 — AI**

- Headline: Agent systems for design work
- One-liner: AI that respects your design language. Workflows that empower designers without replacing them.
- Proof (four beats, one sentence each for scroll stagger):
  1. Multi-agent systems that organize and empower design teams.
  2. MCP server for AI-assisted design system access.
  3. Code-to-Design workflow for variation complexity teams had written off.
  4. Selected for Nike's AI Tiger Team.

**View 7 — Close**

- Headline: Let's talk
- Micro-copy: If your teams are fighting fragmentation, or trying to make AI useful for designers, I'd like to hear what you're building.
- Links: Email (primary), LinkedIn, Phone, GitHub

## Voice and Tone

Microcopy only — brand posture in `DESIGN.md`.

| Do | Don't |
|---|---|
| Staccato fragments where copy demands it | "I build…" repetition |
| Colons for proof attachment | Long em dashes |
| Outcome-first headlines | Job-title-first identity |
| "Let's talk" invitation | Generic "Contact" header |

## Component Patterns

| Component | View(s) | Behavioral rules |
|---|---|---|
| `ChromeHeader` | All | Fixed top. Name scrolls to `#top`. "Let's talk" scrolls to `#contact` via Lenis. |
| `ScrollProgress` | All | Width = scroll progress 0–100%. Updates on Lenis scroll event. |
| `RevealLinesEnter` | Hook promise, pillar headlines, contact headline | Line stagger on enter. **No fade-out** on About, pillars, contact. |
| `RevealLinesHero` | Hook promise only (optional) | May dissolve out on scroll exit — only element allowed to fade away while reading next section. |
| `RevealIn` | Title, one-liners, proof paragraphs, links | Fade + translate up on enter. **Hold opacity 1** after reveal completes. |
| `RevealStagger` | AI proof sentences | Sequential `RevealIn` with 0.08s stagger. |
| `Portrait` | About | Decorative `alt=""` or `alt="Joseph Karasek"`. Loads lazy below fold. |
| `ContactLink` | Close | External links `target="_blank" rel="noopener"`. Email `mailto:`. Phone `tel:`. |

### Motion mapping (per view)

| View | Sequence | Primitive | Notes |
|---|---|---|---|
| 1 Hook | Name → Title → Promise | `RevealLinesEnter` ×2, `RevealIn` | All `immediate` on first load. Promise last, largest body text. |
| 2 Trust | Portrait → About | `RevealIn`, `RevealLinesEnter` | Portrait 0ms, About lines stagger 0.1s. |
| 3–5 Pillars | Label → Headline → One-liner → Proof | `RevealIn`, `RevealLinesEnter`, `RevealIn`, `RevealIn` | Trigger at `start: top 80%`. Hold visible. |
| 6 AI | Label → Headline → One-liner → Proof ×4 | Same + `RevealStagger` | Extra viewport height; proof beats deserve room. |
| 7 Close | Headline → Micro-copy → Links | `RevealLinesEnter`, `RevealIn`, staggered `RevealIn` | Email link first in tab order. |

**Implementation note:** Current `RevealLines` scroll mode fades content out — replace with `RevealLinesEnter` (enter-only) for all views except optional hero promise dissolve. Current `createScrollFadeTimeline` fade-out must not apply to pillar or About content.

## State Patterns

| State | Treatment |
|---|---|
| First load | Hero animates immediately; below-fold content hidden until scroll trigger or intersection. |
| Mid-scroll | Chrome + progress visible. Content stays readable once revealed. |
| End of page | Contact fully visible; progress at 100%. |
| `prefers-reduced-motion: reduce` | Lenis disabled (existing). All content visible instantly, no transforms. |
| Font loading | `font-display: swap`. Layout stable with system fallback metrics. |
| Portrait load fail | Hide portrait container; About copy full width. No broken-image icon. |

## Interaction Primitives

- **Scroll** is the primary navigation. No hamburger, no section dots in v2.
- **Lenis** smooth scroll with `lerp: 0.1` (existing). GSAP ticker drives RAF (existing `LenisScrollSync`).
- **Anchor jumps** from chrome use Lenis `scrollTo` with offset for fixed header height.
- **Hover** on contact links: underline + 4px translateX (existing `_motion.scss`).
- **Banned:** autoplay video, cursor followers, parallax backgrounds, scroll-jacking pins that trap user, preloader, sound, WebGL.

## Accessibility Floor

- Semantic landmarks: `<header>` chrome, `<main>` views, `<section>` per view with `aria-labelledby`.
- Heading order: one `h1` (name), `h2` per view (visually hidden or section label), `h3` pillar headlines.
- Focus visible: 2px `{colors.accent}` outline, offset 2px.
- Skip link: "Skip to content" → `#about` or first section after hero (add in v2).
- Reduced motion: bypass all GSAP timelines; show final state.
- Contrast: `{colors.on-background}` on `{colors.background}` ≥ 7:1; muted proof ≥ 4.5:1.
- Contact links: descriptive text (not "click here"). Phone number human-readable in link text.

## Inspiration & Anti-patterns

**Lifted**

- Ricardo Chance: one idea per viewport, line reveals, Lenis + GSAP sync.
- Editorial portfolios: typography as the design system (e.g. sparse Swiss/editorial web).

**Rejected**

- WebGL hero / particle fields — craft signal comes from type and motion discipline, not GPU.
- Fade-out on scroll for body copy — readable proof beats cinematic exit.
- Client logo grid — names stay in proof sentences per content-design rules.
- Dark mode toggle in v2 — scope creep.
- "Expertise" bucket heading — pillars speak for themselves as chapters.

## Responsive & Platform

| Breakpoint | Layout delta |
|---|---|
| `< 640px` | Single column. Portrait above About. Gutters `{spacing.gutter-mobile}`. Name display size at clamp min. |
| `≥ 640px` | Portrait left (30%) + About right (70%) in flex row, vertically centered. |
| `≥ 1024px` | Content max `{spacing.content-max}` centered. Slightly more top bias in vertical centering. |

**Touch:** No hover-only information. Contact links full row tap targets ≥ 44px height.

## Key Flows

### Flow 1 — The 60-second hire scan (Dana, Director of Design, between meetings)

1. Dana lands on View 1. Name and promise animate in within 2s.
2. She scrolls. Promise stays readable; About portrait signals humanity.
3. View 4 (Design) headline matches her lane — she slows down.
4. View 6 (AI) four proof beats confirm differentiated edge.
5. She taps email in View 7.
6. **Climax:** Micro-copy mirrors her exact pain (fragmentation + AI for designers) — she copies Joe's email before the elevator arrives.

Failure: reduced motion → all copy visible immediately; pitch still works.

### Flow 2 — Engineering credibility check (Marcus, Director of Engineering, referral link)

1. Marcus opens `#engineering` direct link (future) or scrolls quickly to View 3.
2. Headline + metrics visible after enter animation.
3. He continues to AI view for platform thinking signal.
4. **Climax:** Podium metrics + MCP server in same narrative — design-engineer hybrid confirmed.

### Flow 3 — Return visit (Dana, next day, shares with peer)

1. Chrome "Let's talk" jumps to contact without re-reading.
2. LinkedIn opens in new tab.
3. **Climax:** Zero friction — site remembers nothing (no cookies needed); consistent calm presentation.

## Open Items

| Item | Blocker? | Notes |
|---|---|---|
| Add agent-systems bullet to `resume.md` | Before spec lock | Grounds AI proof claim |
| Implement `RevealLinesEnter` (no fade-out) | Before pillar UX ships | Refactor `RevealLines` or add variant |
| Load Newsreader + Inter fonts | Implementation | `@fontsource/newsreader` + `@fontsource/inter` |
| Hero promise dissolve | Optional polish | Only if enter-only variant exists for hero |

## Next implementation steps

1. Update `App.tsx` structure: seven `<section>` views + chrome + progress.
2. Map `_tokens.scss` to `DESIGN.md` color/type tokens.
3. Add portrait to About view.
4. Split AI proof into four staggered elements.
5. Refactor motion primitives per Component Patterns table.
