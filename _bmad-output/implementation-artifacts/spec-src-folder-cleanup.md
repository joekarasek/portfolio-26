---
title: 'Clean up src folder structure'
type: 'refactor'
created: '2026-12-28'
status: 'done'
baseline_commit: 'ebdd4621c0b9d9564169f32ee154dd0b7673c9b4'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Most React files sit flat in `src/`, so pages, chrome, and landing sections are hard to scan. Unused motion code and a mixed `App.scss` add more clutter.

**Approach:** Group files by role, rename the home page, colocate styles, delete dead code, and share the chrome-offset pixel helper. Keep routes, copy, and visuals the same.

## Boundaries & Constraints

**Always:**
- Preserve public URLs, copy, class names, and rendered behavior.
- Keep `src/main.tsx`, `src/routes.tsx`, `src/vite-env.d.ts`, `src/content/`, `src/motion/`, and `src/styles/`.
- Update every import, style import, and test path after a move.
- Work on `main`. Do not commit unless asked.

**Ask First:**
- Any visual, copy, routing, or motion-timing change.
- Removing a dependency other than `split-type`.

**Never:**
- Redesign pages or rewrite sticky-panel motion.
- Merge the two `chromeOffset` helpers if their return values differ: `RouteScroll` needs a negative pixel offset; `stickyPanels` needs the CSS length string.
- Leave unused files, unused `split-type` types, or broken imports.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Home | `/` | Same landing sections, chrome, and motion | N/A |
| About | `/about/` | Same bio and resume page | N/A |
| Writing | `/writing/` and `/writing/:slug/` | Same index, article, and 404 | Unknown slug still shows the not-found article view |
| Reduced motion | `prefers-reduced-motion: reduce` | Same static landing and no Lenis | N/A |

</frozen-after-approval>

## Code Map

- `src/App.tsx` -- home page; rename to `HomePage`
- `src/AboutPage.tsx`, `src/WritingIndexPage.tsx`, `src/ArticlePage.tsx` -- route pages
- `src/SiteLayout.tsx`, `src/ChromeHeader.tsx`, `src/ThemeControl.tsx`, `src/theme.ts`, `src/SiteMeta.tsx` -- chrome and document meta
- `src/SmoothScroll.tsx`, `src/RouteScroll.tsx`, `src/ScrollProgress.tsx` -- scroll shell
- `src/CapabilityPillarsSection.tsx`, `src/ContactSection.tsx` -- landing sections
- `src/App.scss` -- mixed chrome, landing, and `.visually-hidden` rules
- `src/About.scss`, `src/Writing.scss`, `src/CapabilityPillarsSection.scss` -- page and section styles
- `src/styles/main.scss` -- global reset, `.site-main`, `.kicker`
- `src/motion/RevealLines.tsx` -- unused; only consumer of `split-type`
- `src/motion/RevealIn.tsx` -- unused props `holdVisible`, `persist`, `resolveAtEnd`
- `src/motion/stickyPanels.ts` -- unused export `STICKY_FRAME_EXIT_START`; CSS-string `chromeOffset`
- `src/RouteScroll.tsx`, `src/CapabilityPillarsSection.tsx` -- duplicated pixel conversion of `--chrome-height`
- `src/content/articles.ts` -- glob stays `../../content/writing/*.md` if this file stays in `content/`
- `src/content/articles.test.ts` -- imports `getArticleStaticPaths` from `../routes`
- `package.json` -- `split-type` dependency

## Tasks & Acceptance

**Execution:**
- [x] Move route pages into `src/pages/`, rename `App.tsx` to `HomePage.tsx`, and export `HomePage` -- make the home route obvious
- [x] Move chrome, theme, meta, and scroll files into `src/layout/` -- separate the shell from pages
- [x] Move `CapabilityPillarsSection` and `ContactSection` into `src/sections/` -- group landing-only pieces
- [x] Split `App.scss`: layout rules to `src/layout/SiteLayout.scss`, landing `.page` rules to `src/pages/HomePage.scss`, `.visually-hidden` to `src/styles/main.scss` -- stop mixing shell and home styles
- [x] Colocate remaining SCSS next to the components that import it -- keep style ownership local
- [x] Delete `src/motion/RevealLines.tsx`, the `split-type` module declaration, and the `split-type` package -- remove unused line-reveal code
- [x] Drop unused `RevealIn` props and the unused `STICKY_FRAME_EXIT_START` export -- shrink dead API surface
- [x] Add one shared pixel helper for `--chrome-height` and use it in `RouteScroll` and `CapabilityPillarsSection` -- remove the duplicated conversion
- [x] Update `src/routes.tsx` and all moved imports -- keep the app compiling

**Acceptance Criteria:**
- Given the cleaned tree, when listing `src/`, then only entry files and the folders `pages`, `layout`, `sections`, `content`, `motion`, and `styles` remain at the root.
- Given `RevealLines` and `split-type` are gone, when running lint, test, and build, then all three succeed.
- Given the four routes and reduced-motion mode, when opening the site, then layout, copy, and interactions match the current site.

## Design Notes

Target root:

```
src/main.tsx  routes.tsx  vite-env.d.ts
src/pages/     HomePage, AboutPage, WritingIndexPage, ArticlePage + colocated SCSS
src/layout/    SiteLayout, ChromeHeader, ThemeControl, theme, SiteMeta, SmoothScroll, RouteScroll, ScrollProgress
src/sections/  CapabilityPillarsSection, ContactSection
src/content/   motion/   styles/
```

`page__kicker` stays with home/section styles because only the landing uses it. `.visually-hidden` moves to global styles because writing, home, and pillars all use it.

## Verification

**Commands:**
- `yarn lint` -- expected: no errors
- `yarn test` -- expected: all tests pass
- `yarn build` -- expected: TypeScript and SSG succeed
- `yarn fmt:check` -- expected: formatted

**Manual checks:**
- Open `/`, `/about/`, `/writing/`, and one essay. Confirm chrome, theme toggle, and landing scroll still work.
- Confirm `src/motion/RevealLines.tsx` is gone and no file imports `split-type`.

## Suggested Review Order

**Route map**

- Home route now mounts `HomePage` from the new pages folder.
  [`routes.tsx:18`](../../src/routes.tsx#L18)

- Home page keeps landing composition and colocated styles.
  [`HomePage.tsx:1`](../../src/pages/HomePage.tsx#L1)

**Shell and styles**

- Layout owns chrome styles after the `App.scss` split.
  [`SiteLayout.tsx:1`](../../src/layout/SiteLayout.tsx#L1)

- Shared utility moved to global styles for writing and pillars.
  [`main.scss:54`](../../src/styles/main.scss#L54)

**Scroll helper**

- Shared pixel conversion of `--chrome-height` for hash and panel seeks.
  [`chromeHeight.ts:2`](../../src/layout/chromeHeight.ts#L2)

- Route scroll still negates the helper and keeps the `-56` fallback.
  [`RouteScroll.tsx:11`](../../src/layout/RouteScroll.tsx#L11)

- Pillars hash seek uses the same positive pixel helper.
  [`CapabilityPillarsSection.tsx:6`](../../src/sections/CapabilityPillarsSection.tsx#L6)

**Dead code**

- Reveal props trimmed to the ones the landing actually uses.
  [`RevealIn.tsx:6`](../../src/motion/RevealIn.tsx#L6)

- `split-type` types removed with the unused line-reveal component.
  [`vite-env.d.ts:1`](../../src/vite-env.d.ts#L1)
