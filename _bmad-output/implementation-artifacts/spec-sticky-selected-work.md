---
title: 'Sticky Selected Work — mid-flow proof'
type: 'feature'
created: '2026-08-03'
status: 'done'
baseline_commit: '0780554'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/resume.md'
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-08-03/DESIGN.md'
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-08-03/EXPERIENCE.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The page sells capability pillars but never shows concrete work as a scroll experience — directors leave without a clear sense of *what Joe shipped*.

**Approach:** Insert a mid-flow **Selected Work** section: a tall scroll range with a sticky frame; four project panels slide/crossfade in sequence. Rethink the surrounding pitch so Work is the proof centerpiece and pillars stop repeating the same metrics.

## Boundaries & Constraints

**Always:**
- Claims grounded in `resume.md` (or Joe-approved Podium Agents framing below). No invented metrics.
- Quiet Proof visual language: type-led, no cards, no logo grid, no WebGL, no trapping scroll-jack.
- Sticky pattern = tall outer + sticky viewport frame + scrubbed panel transitions (native scroll continues; user is never trapped).
- `prefers-reduced-motion: reduce` → no pin/scrub; all four projects render as a static stacked list, fully readable.
- Semantic section with `aria-labelledby`; active project announced for AT (e.g. `aria-live="polite"` on the active panel title, or equivalent).
- Four projects in this order:
  1. **Podium** — Nike consolidation; 84% smaller bundles, 15% faster Nike.com loads.
  2. **Enterprise Design System** — Nike; concept → adoption across 200+ internal products; 250+ contributor community.
  3. **Knapsack & consulting** — co-architected Knapsack; systems for Science Magazine, Puppet, Memorial Sloan Kettering, and peers.
  4. **Podium Agents** — suite of AI agents supporting design → engineering (multi-agent org of design work, MCP for design-system access, Code-to-Design for variation complexity). No new numeric metrics unless present in resume.

**Ask First:**
- Cutting or renaming any of the four capability pillars beyond tightening copy to avoid duplicating Work metrics.
- Adding project imagery/screenshots (default: type-only panels).
- Naming/employer disclosure that conflicts with content-design naming policy.

**Never:**
- Case-study subpages or routing.
- Card gallery, client logo wall, or hover-only project info.
- ScrollTrigger `pin` that disables native scroll / feels like a trap.
- Replacing the whole site with Work-only (Hook, Trust, Close stay).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Desktop scroll through Work | User scrolls mid-page Work range | Sticky frame holds; panels 1→4 crossfade/slide in order; progress maps to scroll | N/A |
| Mobile | Viewport `< 640px` | Same narrative; prefer simplified layout (stacked sticky title + panels, or shorter scrub range) — still one continuous scroll | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | Static stack of all four projects; no GSAP scrub/pin | N/A |
| Lenis + ST sync | Smooth scroll enabled | Panel scrub stays smooth; `ScrollTrigger.refresh()` after mount | If ST misaligns, refresh on resize/font load |
| Keyboard / AT | Tab / screen reader | Section reachable; all project copy in DOM (not display:none-only for inactive if that hides from AT); live region or equivalent for active title | Prefer opacity/visibility patterns that keep text accessible |

</frozen-after-approval>

## Code Map

- `src/App.tsx` — insert Work mid-flow; adjust pillar copy if needed
- `src/SelectedWorkSection.tsx` — new sticky work section (create)
- `src/SelectedWorkSection.scss` or `src/App.scss` — BEM block for work section
- `src/motion/gsap.ts` — `prefersReducedMotion`, GSAP exports
- `src/motion/LenisScrollSync.tsx` — scrollerProxy; refresh after new ST
- `src/motion/scrollFade.ts` — existing scrub pattern (reference; Work may need its own helper)
- `src/PillarSection.tsx` — keep; copy may tighten
- `src/styles/_tokens.scss` — tokens for spacing/type
- `_bmad-output/planning-artifacts/resume.md` — claim source
- UX spines `DESIGN.md` / `EXPERIENCE.md` — visual + a11y constraints (update IA note only if locking)

## Tasks & Acceptance

**Execution:**
- [x] `src/SelectedWorkSection.tsx` (+ styles) -- Build sticky Selected Work: section label, sticky frame, four project panels (title, role/context, 1–2 sentence outcome, optional short proof line). Scrubbed crossfade/slide on scroll; reduced-motion static stack. -- Centerpiece interaction.
- [x] `src/App.tsx` -- Place Work after Trust (`#about`), before pillars; wire `#work`. Rethink mid-flow copy so pillars don't restate Work metrics (tighten proof lines to capability framing). Keep Hook + Contact. -- Narrative fit.
- [x] `src/motion/*` (new helper or extend) -- Drive panel index from scroll progress through the tall range; call `ScrollTrigger.refresh()` on mount/resize; no-op under reduced motion. -- Lenis-safe scrub.
- [x] Pillar copy in `App.tsx` -- Deduplicate: Engineering/Design/Leadership/AI proof should not paste the same Nike/Knapsack numbers already shown in Work. -- Coherent pitch.
- [x] Manual a11y pass -- Verify focus order, live/active announcement, contrast, mobile layout. -- Floor from EXPERIENCE.md.

**Acceptance Criteria:**
- Given a desktop visitor scrolls past About, when they enter Selected Work, then a sticky frame holds while four projects transition in order (Podium → EDS → Knapsack → Podium Agents) without trapping scroll.
- Given reduced motion, when the page loads, then all four projects are visible in a static list with no scrub animation.
- Given the full page, when a director scans Hook → Trust → Work → Pillars → Contact, then Work carries concrete receipts and pillars do not repeat the same metrics verbatim.
- Given `yarn lint` and `yarn build`, when run after changes, then both succeed.

## Spec Change Log

## Design Notes

**Narrative arc (revised mid-flow):**
1. Hook — who + promise  
2. Trust — why listen  
3. **Selected Work** — receipts (sticky)  
4. Pillars — capability framing (shorter proofs; point to systems/habits/agents without replaying Work numbers)  
5. Contact — invitation  

**Panel shape (type-only):**
```
05 / Work          (section label — or omit numeric if pillars keep 01–04)
[sticky]
  Project title
  Context line (role · org)
  Outcome (1–2 sentences)
  Proof fragment (metrics only where resume-backed)
```

**Motion:** Outer ~400–500vh (≈1 viewport per project + buffer). Inner `position: sticky; top: var(--chrome-height)`. Inactive panels: opacity 0 + slight Y offset; active: opacity 1. Prefer CSS sticky + progress-driven GSAP over ScrollTrigger `pin: true` to honor Quiet Proof “no trapping pins.”

**Podium Agents copy direction:** Frame as a named suite covering design→engineering support; ground bullets in resume (multi-agent systems, MCP design-system access, Code-to-Design). No fabricated adoption %.

## Verification

**Commands:**
- `yarn lint` -- expected: exit 0
- `yarn build` -- expected: exit 0

**Manual checks:**
- Scroll Work on desktop ≥1024px: sticky frame + ordered panel transitions.
- Mobile <640px: readable, no horizontal overflow, no hover-only info.
- OS reduced-motion: static stack, Lenis off (existing).
- Screen reader / keyboard: section and all project text reachable; active change is perceivable.

## Suggested Review Order

**Page composition**

- Work lands mid-flow after Trust; pillars keep capability framing without Work metrics.
  [`App.tsx:80`](../../src/App.tsx#L80)

- Deduplicated pillar proofs so receipts live only in Selected Work.
  [`App.tsx:88`](../../src/App.tsx#L88)

**Sticky interaction**

- Section entry: four projects, scrub mount, reduced-motion branch.
  [`SelectedWorkSection.tsx:52`](../../src/SelectedWorkSection.tsx#L52)

- CSS sticky frame + tall scrub runway (shorter on mobile).
  [`SelectedWorkSection.scss:1`](../../src/SelectedWorkSection.scss#L1)

- Scrub crossfade aligned to chrome offset; hysteresis + cleanup.
  [`stickyPanels.ts:55`](../../src/motion/stickyPanels.ts#L55)

- ScrollTrigger start accounts for fixed chrome height.
  [`stickyPanels.ts:84`](../../src/motion/stickyPanels.ts#L84)

**Accessibility & motion prefs**

- Live reduced-motion via shared matchMedia store.
  [`SelectedWorkSection.tsx:56`](../../src/SelectedWorkSection.tsx#L56)

- CSS fallback stacks panels if JS path misses reduced motion.
  [`SelectedWorkSection.scss:197`](../../src/SelectedWorkSection.scss#L197)

- Shared `subscribeReducedMotion` for Lenis + Work.
  [`gsap.ts:8`](../../src/motion/gsap.ts#L8)
