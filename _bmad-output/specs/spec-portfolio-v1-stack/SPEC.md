---
id: SPEC-portfolio-v1-stack
companions:
  - stack.md
sources: []
---

> **Canonical contract.** This SPEC and the files in `companions:` are the complete, preservation-validated contract for what to build, test, and validate. Source documents listed in frontmatter are for traceability only — consult them only if you need narrative rationale or prose color this contract intentionally omits.

# Portfolio v1 — Technical Stack

## Why

The portfolio's first iteration needs a fixed, boring technical foundation before visual polish or feature breadth. Locking the stack, tooling, and styling conventions upfront lets implementation proceed without toolchain debates and keeps the single-page app shippable with local dev and a production build.

## Capabilities

- **CAP-1**
  - **intent:** A developer runs the Vite dev server and sees the single-page app on first load.
  - **success:** Dev server starts without error; one root view renders with no client-side routing.

- **CAP-2**
  - **intent:** The codebase meets fixed lint and format tooling requirements.
  - **success:** `oxlint` and `oxfmt` pass on the codebase.

- **CAP-3**
  - **intent:** A developer produces a production build of the single-page app.
  - **success:** Production build completes without error.

## Constraints

- Single-page SPA only — one view, no client-side routing or multi-page navigation in v1.
- Stack is fixed per `stack.md`: React + TypeScript + Vite; oxlint/oxfmt (not eslint/prettier); SCSS with BEM naming and a CSS custom-property layer.
- Functional styling only — readable typography and consistent spacing; no visual design pass, brand system, or animation work in v1.
- Deployment and hosting are out of v1 scope — local dev and production build only.

## Non-goals

- Multi-page routing, SSR, or backend/API integration.
- Visual design system, custom branding, or motion design.
- eslint, prettier, Tailwind, or CSS-in-JS libraries.
- Choosing a deployment target, domain, or hosting provider.

## Success signal

A developer can run the Vite dev server, see one rendered page, pass `oxlint` and `oxfmt`, and complete a production build without error.

## Assumptions

- Layout is readable on common viewport sizes without a dedicated responsive design pass.
- Page content and copy are governed separately by `../spec-portfolio-v1-content/SPEC.md`.
