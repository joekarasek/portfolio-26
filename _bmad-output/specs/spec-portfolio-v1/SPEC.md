---
id: SPEC-portfolio-v1
companions:
  - ../spec-portfolio-v1-stack/SPEC.md
  - ../spec-portfolio-v1-content/SPEC.md
sources: []
---

> **Canonical contract.** This SPEC and the files in `companions:` are the complete, preservation-validated contract for what to build, test, and validate. Source documents listed in frontmatter are for traceability only — consult them only if you need narrative rationale or prose color this contract intentionally omits.

# Portfolio Website — Iteration 1

## Why

Joe needs a personal portfolio presence online — a place where prospective employers and collaborators can quickly learn who he is, what he can deliver, and how to reach him. This first iteration prioritizes shipping a minimal, content-first single page over visual polish or feature breadth. Implementation and content are split into child specs so each can evolve independently.

## Capabilities

- **CAP-1**
  - **intent:** A visitor lands on one complete single page that satisfies both the stack and content contracts.
  - **success:** One view renders on first load with identity, promise, about, four expertise pillars, and contact links per `../spec-portfolio-v1-content/SPEC.md`; built with the stack per `../spec-portfolio-v1-stack/SPEC.md`.

- **CAP-2**
  - **intent:** A developer can implement, lint, format, and build the page from the split specs without ambiguity.
  - **success:** All capabilities in both child specs pass; child spec companions (`stack.md`, `content-design.md`, `resume.md`) are consulted alongside their kernels.

## Constraints

- Single-page SPA only — governed by the stack spec.
- Page content governed by the content spec; copy rules in `../spec-portfolio-v1-content/content-design.md`.
- No visual design pass in v1 — functional layout and readable typography only.
- Deployment and hosting are out of v1 scope.

## Non-goals

- Multi-page site, blog, project gallery, or case-study sections.
- Visual design system, custom branding, or motion design.
- Backend, CMS, analytics, or form-based contact flows.
- Choosing a deployment target, domain, or hosting provider.

## Success signal

A developer runs the Vite dev server and sees Joe's complete v1 page (identity, promise, about, expertise pillars, contact); `oxlint` and `oxfmt` pass; the production build completes. A director of design or engineering can decide in ~60 seconds whether Joe is worth a conversation.

## Assumptions

- Child specs are the authoritative detail for stack (`spec-portfolio-v1-stack`) and content (`spec-portfolio-v1-content`).
- Layout is readable on common viewport sizes without a dedicated responsive design pass.
