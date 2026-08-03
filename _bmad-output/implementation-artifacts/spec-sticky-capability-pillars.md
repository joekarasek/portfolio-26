---
title: 'Sticky Capability Pillars — flipped twin of Selected Work'
type: 'feature'
created: '2026-08-03'
status: 'done'
baseline_commit: 'ac5f2ad'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/implementation-artifacts/spec-sticky-selected-work.md'
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-08-03/DESIGN.md'
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-08-03/EXPERIENCE.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The four capability pillars (01–04) still scroll as separate full-viewport chapters, so the page feels uneven next to Selected Work’s sticky scrub — and pillars currently land *after* the receipts instead of framing them.

**Approach:** Replace the four `PillarSection` views with one tall sticky scrub section (reuse the Selected Work interaction), flip the desktop layout so the index sits left and copy sits right, and place it after About / before Selected Work.

## Boundaries & Constraints

**Always:**
- Same sticky mechanics as Selected Work: tall outer runway + CSS `position: sticky` frame + scrubbed sequential panel swaps via `createStickyPanelScrub` (no ScrollTrigger `pin`).
- Four pillars in this order, keeping current copy intent: Engineering → Design → Leadership → AI (ids `#engineering`, `#design`, `#leadership`, `#ai` remain resolvable).
- Desktop (≥1024px): index column **left**, panel copy **right** (mirror of Selected Work’s copy-left / index-right).
- `prefers-reduced-motion: reduce` → static stacked list of all four pillars; no scrub.
- Semantic section with `aria-labelledby`; active pillar announced (`aria-live="polite"` or equivalent). Quiet Proof language: type-led, no cards.
- Page order: Hook → About → **Capability Pillars (sticky)** → Selected Work → Contact.

**Ask First:**
- Rewriting pillar headlines / one-liners / proofs (default: reuse current App.tsx pillar copy).
- Adding a visible bucket label (e.g. “Capabilities” / “Expertise”) — default: visually-hidden section heading only; per-panel `01 / …` labels stay visible inside panels / index.

**Never:**
- Scroll-jack / ScrollTrigger `pin` that traps native scroll.
- Changing Selected Work’s own L/R layout.
- Case-study routing, cards, or logo grids.
- Dropping Contact or Selected Work from the page.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Desktop scroll | User scrolls through pillars range | Sticky frame holds; panels 01→04 scrub in order; index highlights active; index left / copy right | N/A |
| Mobile `<640px` | Narrow viewport | Same narrative; index may collapse/wrap like Work; continuous scroll | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | Static stack of all four pillars; no GSAP scrub | N/A |
| Fragment deep-link | `#design` / `#ai` etc. | Browser lands on the matching pillar panel within the section | N/A |
| Lenis + ST | Smooth scroll on | Scrub stays aligned; `ScrollTrigger.refresh()` after mount/resize/fonts | Refresh if misaligned |

</frozen-after-approval>

## Code Map

- `src/App.tsx` — reorder: pillars sticky before `<SelectedWorkSection />`; remove four `<PillarSection>` usages
- `src/CapabilityPillarsSection.tsx` — new sticky pillars section (create; mirror SelectedWorkSection)
- `src/CapabilityPillarsSection.scss` — BEM block; desktop grid flips index/copy vs `.work`
- `src/PillarSection.tsx` — retire if unused after migration (delete or leave dead — prefer delete)
- `src/App.scss` — remove orphaned `.pillar` / align rules only used by old PillarSection
- `src/motion/stickyPanels.ts` — reuse as-is (`createStickyPanelScrub`)
- `src/motion/gsap.ts` — `subscribeReducedMotion` / `getReducedMotion`
- `src/SelectedWorkSection.tsx` + `.scss` — reference twin; do not flip Work layout
- Continuity: `_bmad-output/implementation-artifacts/spec-sticky-selected-work.md`

## Tasks & Acceptance

**Execution:**
- [x] `src/CapabilityPillarsSection.tsx` (+ `.scss`) -- Build sticky pillars: visually-hidden section heading, sticky frame, four panels (label, headline, one-liner, proof), left index + right stage on desktop, scrub via `createStickyPanelScrub`, reduced-motion static stack. Preserve panel `id`s. -- Centerpiece interaction.
- [x] `src/App.tsx` -- Insert new section after About, before Selected Work; pass/move current pillar copy; remove four `PillarSection` calls. -- Narrative order.
- [x] Retire `src/PillarSection.tsx` + unused `.pillar` styles in `App.scss` -- Avoid dead code after migration. -- Cleanup.
- [x] Manual a11y pass -- Focus order, live/active announcement, contrast, mobile, fragment ids. -- Floor from EXPERIENCE.md.

**Acceptance Criteria:**
- Given a desktop visitor scrolls past About, when they enter Capability Pillars, then a sticky frame holds while four panels transition 01→04 without trapping scroll, with index on the left and copy on the right.
- Given the full page, when scanning top to bottom, then order is Hook → About → Pillars → Selected Work → Contact.
- Given reduced motion, when the page loads, then all four pillars are visible in a static list with no scrub animation.
- Given Selected Work, when viewed after this change, then its layout remains copy-left / index-right (unchanged).
- Given `yarn lint` and `yarn build`, when run after changes, then both succeed.

## Spec Change Log

## Design Notes

**Narrative arc:**
1. Hook — who + promise  
2. Trust — why listen  
3. **Capability Pillars** — framing (sticky, index left)  
4. **Selected Work** — receipts (sticky, index right)  
5. Contact — invitation  

**Desktop grid flip (≥1024px) vs `.work`:**
```
.work:     [ stage (copy) | index ]
.pillars:  [ index | stage (copy) ]
```
Reuse Work’s runway heights (~320 / 400 / 480vh by breakpoint) and panel typography hierarchy mapped to pillar fields:
```
01 / Engineering     (panel label + index row)
Headline
One-liner
Proof
```

**Motion:** Identical scrub contract to Selected Work — exit completes before enter; CSS sticky only.

## Verification

**Commands:**
- `yarn lint` -- expected: exit 0
- `yarn build` -- expected: exit 0

**Manual checks:**
- Desktop ≥1024px: pillars sticky + L/R flip; Work still R-index.
- Mobile: readable, no overflow.
- Reduced motion: static stack.
- `#engineering` / `#ai` fragments resolve to the correct panel.

## Suggested Review Order

**Page composition**

- Pillars sticky before Selected Work; old chapter components removed.
  [`App.tsx:80`](../../src/App.tsx#L80)

**Sticky interaction**

- Section entry: four pillars, scrub mount, reduced-motion branch.
  [`CapabilityPillarsSection.tsx:59`](../../src/CapabilityPillarsSection.tsx#L59)

- Reuses Shared Work scrub helper (CSS sticky, no pin).
  [`CapabilityPillarsSection.tsx:78`](../../src/CapabilityPillarsSection.tsx#L78)

- Desktop flip: index left, copy right.
  [`CapabilityPillarsSection.scss:178`](../../src/CapabilityPillarsSection.scss#L178)

**Deep links & reduced motion**

- Hash seeks scrub progress so `#design` / `#ai` show the right panel.
  [`CapabilityPillarsSection.tsx:87`](../../src/CapabilityPillarsSection.tsx#L87)

- Reduced-motion resets grid so the stack isn’t squeezed into the index column.
  [`CapabilityPillarsSection.scss:142`](../../src/CapabilityPillarsSection.scss#L142)

- CSS fallback restores `visibility` if JS misses reduced motion.
  [`CapabilityPillarsSection.scss:227`](../../src/CapabilityPillarsSection.scss#L227)
