---
title: 'Site-wide 404 page'
type: 'feature'
created: '2026-12-28'
status: 'in-review'
baseline_commit: 'bc3de8790f74896a39ebde38300ffb555ebc6b62'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Unknown URLs currently render React Router's developer 404 screen. Production hard loads get `serve`'s generic host 404. Neither matches the site.

**Approach:** Add a Night Civic 404 page with chrome, a cheeky catalog joke, and paths back into the site. Catch unmatched client routes, emit `404.html` for static hosting, and keep the existing article-slug not-found view.

## Boundaries & Constraints

**Always:**
- Follow Night Civic tokens, type, measure, and copy rules. No em dashes in rendered copy. No title-sequence motion.
- Keep site chrome, skip link, theme control, and existing nav on the 404 page.
- Locked copy:
  - Kicker: `404`
  - Title: `NOT IN THE CATALOG`
  - Body: `You found a blank lot on the map. This address is not a published page, so the request came back empty.`
  - Links: `Back home` to `/`, `Read the musings` to `/writing/`
- Use the About/Writing page pattern: `site-main`, kicker, Bebas display title, muted body, sodium link hover/focus.
- Unmatched client paths render this page inside `SiteLayout`. Do not leave the React Router developer error UI.
- Production build emits `dist/404.html`. `serve` already returns `404.html` with status 404 when that file exists.
- 404 responses use `noindex`. Do not canonicalize a missing URL to `/` or `/writing/`.
- Unknown `writing/:slug` keeps the current article not-found view.

**Ask First:**
- Changing the locked 404 copy.
- Replacing the article-slug not-found view with the site 404.
- Enabling SPA fallback (`serve --single`) for unknown paths.

**Never:**
- Hire-me framing, illustration spectacle, or a second accent color.
- Bebas Neue for the body sentence. All-caps body.
- Showing stack traces or the React Router developer message to visitors.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Client unknown path | `/this-page-does-not-exist` in Vite | Chrome plus designed 404, locked copy, both recovery links | N/A |
| Direct load `/404/` | Static or client | Same 404 page | N/A |
| Production unknown path | Hard load of a missing file | `404.html` with HTTP 404 and the designed page after JS | Host still returns 404 |
| Known routes | `/`, `/about/`, `/writing/`, published slug | Unchanged | N/A |
| Unknown article slug | `/writing/not-a-real-slug/` client nav | Existing article not-found view | N/A |
| Recovery links | Click Back home or Read the musings | Lands on `/` or `/writing/` | N/A |
| Theme and chrome | Toggle theme, use skip link, open Musings/About | Same behavior as other inner pages | N/A |

</frozen-after-approval>

## Code Map

- `src/routes.tsx` -- add `404` and `*` children of `SiteLayout`; add layout `errorElement`
- `src/pages/NotFoundPage.tsx` -- new page, SiteMeta, locked copy, recovery links
- `src/pages/NotFound.scss` -- civic header, muted body, link row
- `src/layout/SiteMeta.tsx` -- optional `noindex`; omit canonical when requested
- `src/layout/RouteError.tsx` -- 404 route errors reuse NotFoundPage; other errors get a short civic fallback
- `vite.config.ts` -- after SSG, copy `404/index.html` to `404.html`
- `src/pages/AboutPage.tsx` / `src/pages/About.scss` -- inner-page header pattern
- `src/pages/ArticlePage.tsx` -- leave article not-found unchanged
- `package.json` -- `serve dist` already looks for `404.html`

## Tasks & Acceptance

**Execution:**
- [x] `src/pages/NotFoundPage.tsx` + `src/pages/NotFound.scss` -- designed 404 with locked copy -- visitor-facing page
- [x] `src/layout/SiteMeta.tsx` -- `noindex` and optional canonical -- missing URLs should not be indexed as real pages
- [x] `src/layout/RouteError.tsx` -- replace developer error UI -- thrown 404s and unexpected errors stay on-brand
- [x] `src/routes.tsx` -- register `/404/`, catch-all `*`, and `errorElement` -- client routing covers unknown paths
- [x] `vite.config.ts` -- write `dist/404.html` from the SSG 404 document -- production hard loads get the designed page
- [x] `src/routes.test.ts` -- assert `/404` and catch-all exist, and known static paths stay intact -- lock the route contract

**Acceptance Criteria:**
- Given an unknown client path, when the page renders, then the visitor sees chrome, `NOT IN THE CATALOG`, the locked body, and both recovery links, with no React Router developer copy.
- Given a production build, when inspecting output, then `dist/404.html` exists and contains the 404 title.
- Given `/about/`, `/writing/`, and a published article, when those routes load, then they still render their current pages.
- Given `/writing/not-a-real-slug/` via client navigation, when the article is missing, then the existing article not-found view still appears.

## Spec Change Log

## Design Notes

The joke is civic and catalog-shaped: a blank lot, a request that came back empty. Display type carries `NOT IN THE CATALOG`. Body stays Schibsted Grotesk.

`serve` already serves `404.html` for missing files, so production needs that file more than SPA fallback. Catch-all covers Vite and in-app navigation. `/404/` is a real SSG route used as the source document for `404.html`.

## Verification

**Commands:**
- `yarn lint` -- expected: no new errors
- `yarn fmt:check` -- expected: touched source files formatted
- `yarn test` -- expected: pass, including the new route assertions
- `yarn build` -- expected: success, `dist/404.html` present, existing `about/` and `writing/` output unchanged

**Manual checks:**
- Open an unknown path at desktop and ~375px. Confirm copy, chrome, theme, recovery links, and both color modes.
- Confirm `/writing/not-a-real-slug/` still shows the article not-found view.
