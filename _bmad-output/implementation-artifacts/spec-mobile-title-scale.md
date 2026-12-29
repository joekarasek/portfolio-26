---
title: 'Keep large heavy titles on mobile'
type: 'feature'
created: '2026-12-28'
status: 'done'
baseline_commit: 'ab6bd388c7da9b5137be6550613cf62113a7844a'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Desktop display titles feel bold and confident, but the fluid clamps hit low floors on phones. At 390px the landing name is 56px, chapter titles 36px, and claims 28px, so the title-sequence feel collapses on mobile.

**Approach:** Raise the mobile floors of the display and page-title clamps, keep the current desktop maxima, and leave body, chrome, kickers, and essay reading sizes unchanged. This is a first visual pass for manual review on the running dev server.

## Boundaries & Constraints

**Always:**
- Keep desktop maxima: name `8.5rem`, chapter `4.5rem`, claims `3rem`, page h1 `7rem`, essay title `3.25rem`.
- Raise mobile floors so common phone widths render larger titles: name and page h1 `4.5rem`, chapter `3.25rem`, claims `2.5rem`, essay title `2.25rem`.
- Keep the existing `vw` preferred values unless a floor-only change would still look timid; desktop sizes must not grow.
- Update every copy of the page-title clamp, including the About portrait height calc.
- Display titles may wrap. No horizontal overflow at 320px, 375px, and 390px.
- Landing first viewport still shows name, practice line, and claims without scrolling.
- Body text stays at or above 16px. Do not set body, chrome, or kickers in the larger display scale.
- Work on the current dirty tree. Do not revert unrelated in-progress edits.

**Ask First:**
- Changing desktop maxima or the Bebas / Literata pairing.
- Restyling layout, spacing, or motion to make room for larger type.

**Never:**
- Shrink desktop titles.
- Change published essay markdown.
- Add new typefaces, weights, or all-caps body.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Phone landing | Viewport ~390px | Name, claims, and chapter titles render at the new floors and still feel heavy | Wrap rather than overflow |
| Desktop landing | Viewport ~1440px | Name 136px, claims 48px, chapter titles 72px | N/A |
| Narrow phone | Viewport 320px | Titles stay large; wrapping is allowed; no sideways scroll | N/A |
| About / Writing / 404 | Phone width | Page h1 uses the raised page-title floor; About portrait still tracks the h1 size | Long 404 title may wrap |
| Essay title | Phone width | Literata essay titles use the raised essay-title floor | Long titles wrap |

</frozen-after-approval>

## Code Map

- `src/styles/_tokens.scss` -- `--font-size-name`, `--font-size-chapter`, `--font-size-essay-title`
- `src/pages/HomePage.scss` -- landing name, claims `clamp(1.75rem, 4vw, 3rem)`, contact heading
- `src/sections/CapabilityPillarsSection.scss` -- chapter headlines via `--font-size-chapter`
- `src/pages/About.scss` -- About h1 clamp and portrait height calc that repeats it
- `src/pages/Writing.scss` -- Writing index h1 clamp; essay titles via token
- `src/pages/NotFound.scss` -- 404 and route-error h1 clamp

## Tasks & Acceptance

**Execution:**
- [x] `src/styles/_tokens.scss` -- raise name, chapter, and essay-title floors; keep maxima -- shared display scale
- [x] `src/pages/HomePage.scss` -- raise claim floor; keep `3rem` max -- landing claims are local, not tokenized
- [x] `src/pages/About.scss` -- raise About h1 floor and the matching portrait calc -- keep portrait aligned to the title
- [x] `src/pages/Writing.scss` -- raise Writing index h1 floor -- match other page titles
- [x] `src/pages/NotFound.scss` -- raise 404 h1 floor -- match other page titles

**Acceptance Criteria:**
- Given a ~1440px desktop landing, when the title card and chapters render, then name, claims, and chapter sizes match the current desktop maxima.
- Given a ~390px phone, when landing, About, Writing, an essay, and 404 render, then display titles are visibly larger than the current floors and do not cause horizontal overflow.
- Given the first landing viewport on a phone, when the page loads, then name, practice line, and claims remain visible without scrolling.

## Design Notes

Current phone sizes sit on clamp floors because `vw` is already below those mins. Raising floors is the lever. Proposed first-pass values:

- Name: `clamp(4.5rem, 12vw, 8.5rem)` (72px on phones; `JOE KARASEK` still fits one line at 375px and 390px)
- Chapter: `clamp(3.25rem, 7vw, 4.5rem)` (52px)
- Claims: `clamp(2.5rem, 4vw, 3rem)` (40px)
- Page h1: `clamp(4.5rem, 10vw, 7rem)` (72px; 404 title may wrap)
- Essay title: `clamp(2.25rem, 5vw, 3.25rem)` (36px)

## Verification

**Commands:**
- `yarn lint` -- expected: no new lint errors
- `yarn test` -- expected: existing tests pass

**Manual checks:**
- Review `http://127.0.0.1:5183/` at phone and desktop widths. Confirm mobile titles feel large and heavy, desktop titles are unchanged, and the first viewport still holds the title card.

## Suggested Review Order

**Shared display scale**

- Raise the name, chapter, and essay-title floors while keeping the desktop maxima.
  [`_tokens.scss:56`](../../src/styles/_tokens.scss#L56)

- Landing claims keep a local clamp, now with a 40px phone floor and the same 48px max.
  [`HomePage.scss:80`](../../src/pages/HomePage.scss#L80)

**Page titles**

- About, Writing, and 404 page titles share the same raised 72px phone floor.
  [`About.scss:11`](../../src/pages/About.scss#L11)

- Writing index title uses the same page-title clamp as About.
  [`Writing.scss:8`](../../src/pages/Writing.scss#L8)

- 404 and route-error titles pick up the raised page-title floor and may wrap.
  [`NotFound.scss:10`](../../src/pages/NotFound.scss#L10)

- About portrait height still tracks the page-title clamp after the floor change.
  [`About.scss:30`](../../src/pages/About.scss#L30)
