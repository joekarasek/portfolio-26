---
id: SPEC-portfolio-v1-content
companions:
  - content-design.md
  - ../../planning-artifacts/resume.md
sources: []
---

> **Canonical contract.** This SPEC and the files in `companions:` are the complete, preservation-validated contract for what to build, test, and validate. Source documents listed in frontmatter are for traceability only — consult them only if you need narrative rationale or prose color this contract intentionally omits.

# Portfolio v1 — MVP Content Design

## Why

Joe needs a single-page portfolio that persuades directors of design and engineering — in under a minute — that a conversation is worth having. v1 content must translate resume accomplishments into org-level value, not replay a résumé. Framing rules live in `content-design.md`; the implemented page holds draft copy until Joe locks prose into the spec.

## Capabilities

- **CAP-1**
  - **intent:** A visitor sees an identity block — name, title, and a one-sentence org-level promise on first load.
  - **success:** Name, title, and promise render; promise states org-level value in ≤25 words per `content-design.md`.

- **CAP-2**
  - **intent:** A visitor reads a concise About that establishes trust at org level without résumé chronology.
  - **success:** About is ≤2 sentences (≤60 words); answers why trust Joe with org-level problems; no employer name in the first sentence.

- **CAP-3**
  - **intent:** A visitor understands what Joe delivers via four expertise pillars framed as organizational value.
  - **success:** All four pillars present in order (Engineering, Design, Leadership, AI); each satisfies pillar structure and the acceptance checklist in `content-design.md`; copy grounded in `resume.md`.

- **CAP-4**
  - **intent:** A visitor can reach Joe via contact and social links from the same page.
  - **success:** Phone, email, LinkedIn, and GitHub links are present and actionable (`tel:`, `mailto:`, or external URLs).

## Constraints

- All claims grounded in `resume.md`; do not invent biographical details or metrics.
- Framing rules, pillar order, naming policy, length limits, and acceptance criteria are fixed in `content-design.md`.
- The implemented page is the source of truth for copy until Joe explicitly locks approved strings into the spec.
- No visual design pass — content hierarchy relies on section order and typography only (see parent integration spec).

## Non-goals

- Locked marketing copy or final prose strings in the spec (v1).
- Multi-page site, blog, project gallery, or case-study sections.
- Full employment history or résumé-length chronology on the first page.
- Logo grids, client walls, or form-based contact flows.

## Success signal

A director of design or engineering can scan the page in ~60 seconds, understand Joe's org-level value proposition, see four expertise pillars with resume-grounded proof, and reach contact links — with every claim traceable to `resume.md` and passing the checklist in `content-design.md`.

## Assumptions

- Joe is targeting engineering and design-engineer roles; engineering is the stronger background and leads the pillar order.
- Nike and consulting clients (Science Magazine, Puppet, City of Portland, Memorial Sloan Kettering, Pega Systems, and others in `resume.md`) appear as contextual proof, not as page identity.
