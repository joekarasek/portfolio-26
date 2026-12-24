---
title: 'Flesh out landing narrative and tease the full writing series'
type: 'feature'
created: '2026-12-23'
status: 'done'
baseline_commit: 'f20b2bf6203e47a54ead55d51110880eb8b4acc6'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
  - '{project-root}/_bmad-output/planning-artifacts/resume.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The landing names a practice, then jumps to metrics. About, the chapters, and a single featured essay do not carry a through-line, so a peer cannot follow the story the writing series already tells.

**Approach:** Rewrite landing copy from the resume and *The Design Service System* series. Keep the Night Civic sequence. Replace the single-essay teaser with the series name, overview, and links to all five parts.

## Boundaries & Constraints

**Always:**
- Keep landing order: title card, About, Engineering, Design, Leadership, AI, Writing, Close.
- Keep Night Civic tokens, type, measure, motion, and copy posture. No em dashes in rendered copy.
- Ground claims and metrics in `resume.md` or the published series. Employer names only in proof.
- First viewport shows name, practice, and three short claims without waiting for animation.
- Landing Writing teases the whole published series: series name, `SERIES_OVERVIEWS` copy, and a linked entry for each published part in `order`. Keep All writing.
- Reuse article data. Do not duplicate titles, slugs, or the series overview in landing-only copy.
- Chapters stay: index, display headline, one-liner, one proof. Copy may run slightly longer if it still fits the sticky viewport.
- Peer-first. No hire-me framing.

**Ask First:**
- Changing published essay markdown, slugs, or series overview text.
- Adding routes, a portrait, or a new landing section.
- Changing chapter order or dropping a resume proof metric.

**Never:**
- Invent metrics, clients, or biographical claims.
- Feature only the first essay on the landing.
- Quiet Proof, logo walls, selected-work theater, or writing-page motion on the landing.
- Bebas Neue for About, proof, or essay titles. All-caps body.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Landing | `/` with five published essays | Title card, About, four chapters, series tease with parts 1–5, Close | N/A |
| Series part | Click Part 3 | Opens `/writing/strategy-leadership-and-investment/` | N/A |
| All writing | Click All writing | Opens `/writing/` | N/A |
| No published essays | Published list empty | Hide Writing | No broken series block |
| Reduced motion | `prefers-reduced-motion: reduce` | Rewritten copy and all five part links visible immediately | N/A |
| Narrow viewport | Width ≤ 639px | Series list stacks and stays readable | N/A |

</frozen-after-approval>

## Code Map

- `src/App.tsx` -- claims, About, Writing currently uses `getPublishedArticles()[0]`
- `src/App.scss` -- About and writing layout; writing view is `min-height: 100svh`
- `src/CapabilityPillarsSection.tsx` / `.scss` -- chapter copy and sticky measure
- `src/content/articles.ts` -- published articles, grouping, `SERIES_OVERVIEWS`
- `src/ContactSection.tsx` -- Close copy
- `content/writing/*.md` -- series source; do not edit

## Tasks & Acceptance

**Execution:**
- [x] `src/App.tsx` -- rewrite claims, About, meta, and replace the featured essay with a series tease from published articles -- narrative plus full series
- [x] `src/CapabilityPillarsSection.tsx` -- rewrite headlines, one-liners, and proofs so each chapter advances the same story -- chapters stop reading as isolated metrics
- [x] `src/App.scss` and `src/CapabilityPillarsSection.scss` -- fit longer About and the series list without clipping -- desktop and mobile
- [x] `src/ContactSection.tsx` -- keep correspondence posture; edit only if Close should echo the practice -- conversation, not a pitch

**Acceptance Criteria:**
- Given `/`, when the page renders, then About and the four chapters describe a design service system with resume-grounded proof.
- Given `/`, when Writing renders, then the series name, overview, links to all five parts, and All writing appear.
- Given reduced motion or a narrow viewport, when the landing renders, then rewritten copy and all five part links remain visible and unclipped.
- Given `npm test`, `npm run lint`, and `npm run build`, when run, then all succeed.

## Spec Change Log

## Design Notes

Through-line: a design service system is what an organization can reliably get from design. Libraries are the visible service. Regulation, support, culture, and judgment make that library hold, especially as AI makes provisioning cheaper.

Title card: `Libraries.` `Services.` `Judgment.` Role line stays `Design engineering, systems, leadership`.

About:

> I work on what an organization can reliably get from design. Shared libraries matter, and they are only the visible part. Platforms, contributor habits, and AI workflows hold when teams can adopt them, keep decisions coherent, and keep shipping with judgment.

Chapters keep current resume proofs. Engineering is provisioning. Design is the larger system. Leadership is support and regulation. AI is cheaper provisioning and harder alignment.

Writing tease is civic contents, not a card grid: series title, overview, parts 01–05 as title links, All writing. Include essay summaries only if they still fit one desktop viewport; otherwise keep summaries on `/writing/`.

## Verification

**Commands:**
- `npm test` -- expected: article tests pass
- `npm run lint` -- expected: no new lint errors
- `npm run build` -- expected: SSG succeeds

**Manual checks:**
- `/` desktop and mobile, both themes: first viewport, About, chapters, five series links, Close.
- Part links open matching essays. Reduced motion shows all copy. No em dashes.

## Suggested Review Order

**Title card and About**

- Claims now name the series vocabulary before any scroll.
  [`App.tsx:13`](../../src/App.tsx#L13)

- About states the design-service-system thesis in one paragraph.
  [`App.tsx:74`](../../src/App.tsx#L74)

**Chapters**

- Engineering frames libraries as the visible provisioned service.
  [`CapabilityPillarsSection.tsx:27`](../../src/CapabilityPillarsSection.tsx#L27)

- Design, Leadership, and AI carry the larger system, support, and alignment.
  [`CapabilityPillarsSection.tsx:37`](../../src/CapabilityPillarsSection.tsx#L37)

**Series tease**

- Writing lists every published part from article data, plus All writing.
  [`App.tsx:85`](../../src/App.tsx#L85)

- Civic part rows keep the series readable without a card grid.
  [`App.scss:224`](../../src/App.scss#L224)

**Close**

- Correspondence copy now echoes the practice without a pitch.
  [`ContactSection.tsx:77`](../../src/ContactSection.tsx#L77)
