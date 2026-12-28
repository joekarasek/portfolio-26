---
title: 'Desktop floating article table of contents'
type: 'feature'
created: '2026-12-28'
status: 'done'
baseline_commit: '4863c938cf6007dd0e324a48300603ea6f96b3cd'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Desktop article pages leave a wide empty column beside the 38rem essay, and long pieces give no map of sections or reading position.

**Approach:** Add a desktop-only floating table of contents in that leftover column. It lists essay section headings, marks the section in view, starts no higher than the article header’s bottom hairline, and sticks near the top of the viewport while the reader scrolls.

## Boundaries & Constraints

**Always:**
- Show the ToC only on article pages at viewport width `840px` and up. Hide it below that. No mobile or collapsed ToC.
- Place it in the unused space right of the essay, inside the 72rem canvas. Keep the essay measure at `38rem`.
- The first horizontal break is `.article__header`’s bottom hairline. The ToC never renders above that line. At rest it sits with the article body. After scroll, it sticks below chrome and the progress bar.
- List only essay body `##` headings, in order. Exclude Footnotes, draft notes, and the article `h1`.
- Each listed heading gets a stable `id` matching its ToC link. Clicks scroll below chrome, using Lenis when active and native scroll under reduced motion.
- Mark the current section. Style from the landing Practice index: muted labels, sodium active mark, hairlines, existing tokens.
- Minimal motion. Honor reduced motion. Keyboard access, visible focus, named nav. ToC and heading ids exist in static HTML; tracking is client-side.
- Omit the ToC when the body has no `##` headings.

**Ask First:**
- Changing published essay markdown, slugs, or heading text.
- Showing the ToC below `840px`, or moving the essay off its current left alignment.
- Adding a new npm dependency.

**Never:**
- A ToC on the writing index, About, or landing page.
- Landing title-sequence motion, sticky chapter scrubbing, or GSAP on the article ToC.
- Overlap with the essay, chrome, or series previous/next navigation.
- Quiet Proof styling, all-caps body, or Bebas Neue in the ToC.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Desktop essay | Width ≥ 840px, body has `##` headings | ToC lists those headings right of the essay, starting at the header hairline | N/A |
| Scroll past header | Reader scrolls down | ToC sticks below chrome + progress bar and never rises above the header hairline | N/A |
| Section in view | A listed heading reaches the reading line | That item is current | N/A |
| Click item | Activate a ToC link | Scroll to the matching heading, offset below chrome | Missing target: no jump |
| Direct hash | `/writing/{slug}/#{heading-id}` | Lands on that heading | Unknown hash ignored |
| Narrow viewport | Width < 840px | No ToC; essay layout unchanged | N/A |
| Footnotes / drafts | Footnotes or draft notes present | Those headings stay out of the ToC | N/A |
| No section headings | Body has no `##` | ToC omitted | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | ToC still lists, tracks, and jumps | N/A |
| Article 404 | Unknown slug | Existing 404; no ToC | N/A |

</frozen-after-approval>

## Code Map

- `src/pages/ArticlePage.tsx` -- article shell and ReactMarkdown body; headings have no ids today
- `src/pages/Writing.scss` -- essay is `38rem` left-aligned; header owns the first hairline
- `src/styles/_tokens.scss` -- canvas, measure, chrome, tokens
- `src/pages/HomePage.scss` -- `840px` breakpoint; writing-parts list
- `src/sections/CapabilityPillarsSection.scss` -- Practice index active mark
- `src/layout/RouteScroll.tsx` -- hash scroll with chrome offset
- `src/layout/ScrollProgress.tsx` -- Lenis scroll subscription
- `content/writing/*.md` -- four essays, `##` headings only

## Tasks & Acceptance

**Execution:**
- [x] `src/content/articleHeadings.ts` -- extract body `##` headings and stable ids from markdown -- one source for ToC links and heading ids
- [x] `src/content/articleHeadings.test.ts` -- extraction, slug stability, duplicates, exclusion of non-body headings -- lock unit-testable I/O cases
- [x] `src/pages/ArticleToc.tsx` -- named nav, current-section tracking, click-to-scroll -- progress and jump behavior
- [x] `src/pages/ArticlePage.tsx` -- heading ids, mount ToC on article pages, leave 404 unchanged -- wire the feature in
- [x] `src/pages/Writing.scss` -- desktop layout, sticky ToC that cannot rise above the header hairline, landing-like active state, hide below `840px` -- placement and stick behavior

**Acceptance Criteria:**
- Given a desktop article, when the page first paints, then the ToC sits at or below the header hairline and right of the essay, without overlapping the text.
- Given the reader scrolls, when a new section heading crosses the reading line, then the ToC marks that section current.
- Given a viewport under `840px`, when the article renders, then no ToC is shown and the essay stays a single column.
- Given production SSG, when article HTML is generated, then ToC links and heading ids are present in the static file.

## Spec Change Log

## Design Notes

Sticky, not always-fixed: the ToC starts in flow at the header break, then sticks. Keep it inside the article body so it cannot cover series previous/next.

Landing reference: Practice index active color, writing-list hairlines, muted uppercase kicker such as “Contents”.

## Verification

**Commands:**
- `yarn test` -- expected: heading tests pass; existing article tests pass
- `yarn lint` -- expected: no new lint errors
- `yarn fmt:check` -- expected: changed source files formatted
- `yarn build` -- expected: SSG succeeds for published article paths

**Manual checks (if no CLI):**
- Desktop: ToC on the right, starts at the header hairline, sticks under chrome, tracks scroll, click jumps.
- Under 840px: ToC hidden. Focus visible. Light and dark themes readable.

## Suggested Review Order

**Article layout**

- Desktop article body becomes a two-column grid with the essay kept at 38rem.
  [`Writing.scss:503`](../../src/pages/Writing.scss#L503)

- ToC stays hidden below 840px and sticks under chrome after the header hairline.
  [`Writing.scss:510`](../../src/pages/Writing.scss#L510)

- Article page mounts the ToC after the header, inside the body containing block.
  [`ArticlePage.tsx:106`](../../src/pages/ArticlePage.tsx#L106)

**Heading anchors**

- Body `##` headings are extracted once and reused for ids and ToC links.
  [`articleHeadings.ts:9`](../../src/content/articleHeadings.ts#L9)

- Rendered prose h2s receive those ids; the GFM Footnotes heading keeps `footnote-label`.
  [`ArticlePage.tsx:134`](../../src/pages/ArticlePage.tsx#L134)

**Progress and jumps**

- Contents nav marks the current section and scrolls with Lenis or native offset.
  [`ArticleToc.tsx:50`](../../src/pages/ArticleToc.tsx#L50)

- Current section follows the reading line, and the last item activates at page end.
  [`ArticleToc.tsx:96`](../../src/pages/ArticleToc.tsx#L96)

**Tests**

- Extractor tests lock order, slug stability, duplicates, and fenced hashes.
  [`articleHeadings.test.ts:47`](../../src/content/articleHeadings.test.ts#L47)
