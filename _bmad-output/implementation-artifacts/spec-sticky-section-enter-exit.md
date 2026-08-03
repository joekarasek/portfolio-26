---
title: 'Sticky sections — range-edge enter/exit'
type: 'feature'
created: '2026-08-03'
status: 'done'
baseline_commit: 'a64bb69'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/implementation-artifacts/spec-sticky-selected-work.md'
  - '{project-root}/_bmad-output/implementation-artifacts/spec-sticky-capability-pillars.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Capability Pillars and Selected Work scrub panels with a clear opacity + Y language, but the sticky frames themselves appear and leave as hard cuts — so the sections feel disconnected from the motion inside them.

**Approach:** Add a shared range-edge enter/exit on each sticky frame (opacity + Y ≈ 32, exit up / enter from below) that only runs at the start and end of the tall runway, leaving mid-range panel scrub untouched.

## Boundaries & Constraints

**Always:**
- Same motion language as panel swaps in `stickyPanels.ts`: opacity + Y (~32px), enter from below, exit upward.
- Apply to both Capability Pillars and Selected Work sticky frames (`.pillars__frame` / `.work__frame` — label/index/stage chrome as a unit).
- Animate only short progress windows at the start and end of each section’s scrub range; mid-range stays fully visible (opacity 1, y 0) while panels scrub.
- `prefers-reduced-motion: reduce` → no frame enter/exit; existing static stacks unchanged.
- Keep CSS sticky + `createStickyPanelScrub` (no ScrollTrigger `pin`).
- Do not GSAP-drive individual `.work__panel` / `.pillars__panel` opacity/y from this helper — panel scrub owns those.

**Ask First:**
- Changing panel-swap hold/exit/gap/enter ratios in `stickyPanels.ts`.
- Extracting a full shared sticky-section React component (deferred work already notes this).

**Never:**
- Wrapping the tall section/frame in `RevealIn` / `createScrollRevealTimeline` keyed to the full section height (stretches enter/exit across the runway and fights panel scrub).
- Scroll-jack / `pin: true`.
- Changing project/pillar copy, L/R layout flip, or page order.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Enter pillars/work | User scrolls section top into view | Frame fades/slides in from below (y≈+32→0, opacity 0→1) over a short edge window | N/A |
| Mid sticky scrub | User scrolls through panel sequence | Frame stays settled (opacity 1, y 0); panels continue sequential swap | N/A |
| Exit pillars/work | User scrolls section bottom out | Frame fades/slides up (y→≈−32, opacity→0) over a short edge window | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | No frame motion; static stacks as today | N/A |
| Fragment deep-link | `#design` / `#ai` etc. | Hash seek still lands on correct panel; frame visible once settled in mid-range | Refresh ST after seek if needed |

</frozen-after-approval>

## Code Map

- `src/motion/stickyPanels.ts` — extend or sibling helper for range-edge frame enter/exit; reuse chrome offset + reduced-motion no-op patterns
- `src/motion/scrollFade.ts` — reference only (do not reuse full-height scrub for tall sticky)
- `src/SelectedWorkSection.tsx` — mount frame enter/exit on `.work__frame` beside panel scrub
- `src/CapabilityPillarsSection.tsx` — same for `.pillars__frame`
- `src/SelectedWorkSection.scss` / `src/CapabilityPillarsSection.scss` — only if initial hidden state needs CSS fallback
- Continuity: `spec-sticky-selected-work.md`, `spec-sticky-capability-pillars.md`

## Tasks & Acceptance

**Execution:**
- [x] `src/motion/stickyPanels.ts` (or adjacent helper) -- Add `createStickyFrameEdgeMotion` (name flexible): short scrubbed enter at range start + exit at range end on a target element; reduced-motion null; cleanup clears props. -- Shared motion without tall-trigger fight.
- [x] `src/SelectedWorkSection.tsx` + `src/CapabilityPillarsSection.tsx` -- Wire helper to each section’s sticky frame ref; compose cleanup with panel scrub + existing resize/fonts refresh. -- Both sections get matching chrome enter/exit.
- [x] Manual pass -- Desktop scroll both sections; reduced motion; pillars hash deep-link. -- Confirm no panel fight, no hard cuts.

**Acceptance Criteria:**
- Given a visitor scrolls into Capability Pillars or Selected Work, when the sticky frame first engages, then the frame enters with opacity + upward settle from ~+32px Y (same language as panel enter).
- Given the visitor is mid-scrub through panels, when panels swap, then the frame stays fully visible and settled while only panels animate.
- Given the visitor leaves either sticky section, when the runway ends, then the frame exits with opacity + upward drift (~−32px Y), matching panel exit language.
- Given reduced motion, when the page loads, then neither frame enter/exit nor panel scrub runs; static stacks remain.
- Given `yarn lint` and `yarn build`, when run after changes, then both succeed.

## Spec Change Log

## Design Notes

**Why not RevealIn:** `createScrollRevealTimeline` maps enter/hold/exit as fractions of the full trigger height. On 320–480vh sticky runways that stretches chrome motion across most of the scrub and fights `createStickyPanelScrub`.

**Edge windows (illustrative — tune in impl):**
```
progress 0 → ~0.08  enter (opacity 0→1, y 32→0)
progress ~0.08 → ~0.92  hold settled
progress ~0.92 → 1  exit (opacity 1→0, y 0→−32)
```
Use the same section element as the panel scrub trigger so start/end stay aligned (`top top+=chrome` → `bottom bottom`).

**Target:** Animate the sticky frame wrapper once — not each panel — so index + stage + label move as one composition.

## Verification

**Commands:**
- `yarn lint` -- expected: exit 0
- `yarn build` -- expected: exit 0

**Manual checks:**
- Scroll into/out of Pillars and Work: soft enter/exit; mid-range panels still sequential with gap beat.
- Reduced motion: static stacks, no transforms on frames.
- `#engineering` / `#ai`: correct panel after hash seek; frame readable.

## Suggested Review Order

**Edge motion helper**

- Range-edge enter/hold/exit on a non-sticky target; same ST window as panel scrub.
  [`stickyPanels.ts:213`](../../src/motion/stickyPanels.ts#L213)

- Opacity + Y language with pointer-events/visibility gated like panels.
  [`stickyPanels.ts:115`](../../src/motion/stickyPanels.ts#L115)

- Hash seeks clamped below the exit window so last panel stays readable.
  [`stickyPanels.ts:142`](../../src/motion/stickyPanels.ts#L142)

**Section wiring**

- Work mounts edge motion on visual chrome; a11y copy stays outside opacity.
  [`SelectedWorkSection.tsx:78`](../../src/SelectedWorkSection.tsx#L78)

- Pillars twin + hash seek uses clamped progress.
  [`CapabilityPillarsSection.tsx:89`](../../src/CapabilityPillarsSection.tsx#L89)

**Layout / sticky safety**

- Flex/grid lives on `__chrome` so transforms never land on sticky `__frame`.
  [`SelectedWorkSection.scss:186`](../../src/SelectedWorkSection.scss#L186)

- CSS initial opacity 0 avoids enter FOUC before GSAP syncs.
  [`SelectedWorkSection.scss:35`](../../src/SelectedWorkSection.scss#L35)
