---
title: 'Replace writing with round-2 series and group the index'
type: 'feature'
created: '2026-12-23'
status: 'done'
baseline_commit: '4bdc4998510b84c6296cde0311e1e7214354157e'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The site still serves the first-round essays and old slugs. The writing index lists them as a flat contents page, so the five-part series does not read as one body of work.

**Approach:** Replace `content/writing/` with the round-2 drafts, publish all five under their new slugs, and present shared-series articles as a grouped contents block with a series overview and links to each part.

## Boundaries & Constraints

**Always:**
- Source copy from `/Users/karasek/Notes/writing/design-service-systems/drafts/round-2/`. Keep titles, subtitles, summaries, slugs, series name, order, body, footnotes, and draftNotes.
- Publish all five essays (`status: published`). Add `date: 2026-12-23` so bylines and Article schema have a date.
- Delete the five first-round markdown files. No redirects.
- Keep Night Civic writing rules: civic contents index, Literata essays, ~38rem measure, minimal motion, existing tokens.
- Group articles that share a `series` value. A one-article series stays a single entry.
- Part labels use the article `order` (round-2 orders are 1–5).
- Homepage featured essay remains the first published article by `order`.
- Leave `_bmad-output/implementation-artifacts/spec-about-page.md` untouched.

**Ask First:**
- Changing round-2 prose, slugs, or publication status.
- Adding a dedicated series route.

**Never:**
- Keep first-round files, slugs, or “design visual system” as the live series.
- Invent metrics, citations, or biographical claims.
- Add sitemap, RSS, analytics, or a CMS.
- Use Quiet Proof styling, decorative cards, or landing-page motion on writing pages.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Index | `/writing/` | One series group for “The Design Service System”: overview, linked parts 1–5, nested essay entries | N/A |
| Essay | `/writing/{new-slug}/` | Round-2 article, Part N from `order`, prev/next within the series | N/A |
| Old slug | `/writing/the-forest-is-not-the-trees/` | Existing 404 | No redirect |
| Homepage | `/` | Featured writing is “Design Libraries vs Design Service Systems” | Hide section only if no published essays |
| Build | Production SSG | Static paths for all five new slugs | N/A |

</frozen-after-approval>

## Code Map

- `content/writing/*.md` -- live essays; replace entirely
- `/Users/karasek/Notes/writing/design-service-systems/drafts/round-2/*.md` -- source drafts
- `src/content/articles.ts` -- loader, sort, published/visible filters
- `src/content/articles.test.ts` -- hardcoded old slug, orders 0–4, one published essay
- `src/WritingIndexPage.tsx` -- flat published list + DEV draft preview
- `src/Writing.scss` -- index, cards, article, footnotes
- `src/ArticlePage.tsx` -- series kicker uses `order + 1`
- `src/App.tsx` -- featured essay is first published by order
- `src/routes.tsx` -- SSG paths from published slugs

## Tasks & Acceptance

**Execution:**
- [x] `content/writing/` -- delete the five first-round files; add five round-2 files named by slug, with `status: published` and `date: 2026-12-23` -- replace live content
- [x] `src/content/articles.ts` -- add series grouping helper if needed; keep loader behavior -- support index grouping
- [x] `src/WritingIndexPage.tsx` -- render series groups with overview and part links; keep draft preview for any remaining drafts -- series reads as a group
- [x] `src/ArticlePage.tsx` -- show `Part {order}` -- match 1-based round-2 order
- [x] `src/Writing.scss` -- style the series group with existing tokens, hairlines, and type -- visual grouping without a new design system
- [x] `src/content/articles.test.ts` -- assert new slugs, orders 1–5, all five published, static paths -- lock the content contract

**Acceptance Criteria:**
- Given the writing index, when it renders, then “The Design Service System” appears as one group with an overview and links to all five essays.
- Given a round-2 essay, when it renders, then the body, footnotes, and new slug match the draft source.
- Given production build, when static paths are generated, then all five new essay URLs exist and old slugs do not.
- Given homepage, when published essays exist, then the featured writing block uses the first series essay.

## Design Notes

Series overview copy:

> A five-part series on what an organization can reliably get from design. It separates design libraries from the larger design service system, maps four kinds of service, and follows that map into leadership, AI, and an environmental addendum.

Group layout: series kicker and title, overview, compact ordered links to each part, then the existing essay entries nested in that group. Keep summaries on the entries. Draft badges stay available if a future draft shares the series.

Store the overview beside the series name in code or a small series map. Do not scrape it from article 1.

## Verification

**Commands:**
- `npm test` -- expected: article tests pass
- `npm run lint` -- expected: no new lint errors
- `npm run build` -- expected: SSG succeeds with five writing paths

**Manual checks:**
- `/writing/` shows the series group on desktop and a narrow viewport, both themes.
- Open each new slug; confirm footnotes on parts 2, 3, and 5.
- Old slug 404s. Homepage featured link uses `design-libraries-vs-design-service-systems`.

## Suggested Review Order

**Series grouping**

- Index renders multi-article series as one grouped contents block.
  [`WritingIndexPage.tsx:38`](../../src/WritingIndexPage.tsx#L38)

- Series overview lives beside the series name, not scraped from essay 1.
  [`articles.ts:111`](../../src/content/articles.ts#L111)

- Grouping helper collects shared series while preserving article order.
  [`articles.ts:122`](../../src/content/articles.ts#L122)

- Series header, overview, and part links use existing civic type and hairlines.
  [`Writing.scss:84`](../../src/Writing.scss#L84)

**Round-2 essays**

- First published essay uses the new slug, order, and date.
  [`design-libraries-vs-design-service-systems.md:1`](../../content/writing/design-libraries-vs-design-service-systems.md#L1)

- Article prev/next now walks the current series only.
  [`ArticlePage.tsx:18`](../../src/ArticlePage.tsx#L18)

- Essay tables and footnote labels now match the writing styles.
  [`Writing.scss:430`](../../src/Writing.scss#L430)

**Tests**

- Content contract locks the five new slugs, published status, and grouping.
  [`articles.test.ts:21`](../../src/content/articles.test.ts#L21)
