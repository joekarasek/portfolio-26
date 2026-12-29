# Deferred Work

- source_spec: `_bmad-output/implementation-artifacts/spec-sticky-capability-pillars.md`
  summary: Extract shared sticky-panel section primitive so Pillars and Selected Work do not drift.
  evidence: CapabilityPillarsSection is a near copy of SelectedWorkSection; a11y/motion fixes must be landed twice.

- source_spec: `_bmad-output/implementation-artifacts/spec-sticky-capability-pillars.md`
  summary: Align reduced-motion `getServerSnapshot` with client preference for sticky sections.
  evidence: Both Work and Pillars use `() => false` for SSR snapshot; Vite SPA today, but hydrate flip remains if SSR is added.

- source_spec: `_bmad-output/implementation-artifacts/spec-about-page.md`
  summary: Serve nested SSG pages when the request omits the trailing slash.
  evidence: Preview returns homepage HTML for `/about` and `/writing`; `/about/` and `/writing/` return the correct documents. This predates the About route.

- source_spec: `_bmad-output/implementation-artifacts/spec-essay-blockquote-italic.md`
  summary: Raise light-theme `.prose strong` contrast to WCAG AA.
  evidence: Accent `#e23e12` on `#f2f0ea` is about 3.74:1 at weight 500, below 4.5:1. This predates the blockquote restyle.

- source_spec: `_bmad-output/implementation-artifacts/spec-src-folder-cleanup.md`
  summary: Format the four files that currently fail `yarn fmt:check`.
  evidence: `index.html` and three writing markdown files were already unformatted on main before the src cleanup.

- source_spec: `_bmad-output/implementation-artifacts/spec-src-folder-cleanup.md`
  summary: Remove unused landing CSS copied forward from `App.scss`.
  evidence: `.page__contact-kicker` is unused, and `.page__contact` max-width is declared twice in `HomePage.scss`. Both rules existed in the previous `App.scss`.

- source_spec: `_bmad-output/implementation-artifacts/spec-article-floating-toc.md`
  summary: Make `chromeHeightPx()` honor the actual root font size instead of assuming 16px.
  evidence: The helper multiplies rem chrome height by 16, while sticky ToC CSS uses real rem. Jump and reading-line math drift if the root font size is not 16px. This helper predates the article ToC.

- source_spec: `_bmad-output/implementation-artifacts/spec-mobile-title-scale.md`
  summary: Update Night Civic DESIGN.md typography clamps to the raised mobile floors.
  evidence: DESIGN.md still lists name `clamp(3.5rem, 12vw, 8.5rem)`, chapter `clamp(2.25rem, 7vw, 4.5rem)`, and essay title `clamp(2rem, 5vw, 3.25rem)` after the mobile title-scale pass.

- source_spec: `_bmad-output/implementation-artifacts/spec-mobile-title-scale.md`
  summary: Tokenize the repeated page-title clamp used by About, Writing, 404, and the About portrait calc.
  evidence: Those surfaces still copy `clamp(4.5rem, 10vw, 7rem)` instead of sharing one custom property, so a later floor change can miss a copy.
