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
