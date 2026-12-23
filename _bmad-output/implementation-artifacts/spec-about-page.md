---
title: 'About page with bio and resume'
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

**Problem:** The site has no dedicated place to meet Joe as a person or read his resume. The landing About paragraph is practice-only, and chrome has no About destination.

**Approach:** Add a `/about/` page and a global nav link. Open with a short human bio, then render the resume with the name, title, and contact block removed.

## Boundaries & Constraints

**Always:**
- Follow Night Civic tokens, type, measure, and copy rules. No em dashes in rendered copy.
- Chrome link label is `About`, placed before Writing, on every route. Path is `/about/` with trailing slash, matching Writing.
- First section is two human paragraphs, close to this copy:
  - "Hi, I'm a lead design engineer at Nike with more than a decade of experience in design and engineering. I've worked for clients like Pega Systems, Memorial Sloan Kettering, and the City of Portland."
  - "I live in Portland, Oregon, where I love to spend time with family, cook, play tabletop games, and explore nature. I have a background in environmental science and hold a master's from Portland State University in Environmental Science and Management, a background I carry forward into my work on design systems and shaping digital design organizations."
- Second section is the resume from `/Users/karasek/Notes/career/resume/Karasek, Joseph Resume 2026.md`: About, Professional Experience, and Education. Omit the H1, title line, and contact line.
- Keep the landing `#about` practice paragraph. Nav About goes to the new page, not `/#about`.
- Page is a calmer reading surface like Writing: no title-sequence motion. Theme, skip link, and Let's talk still work.
- Chrome remains one row on small phones. About must fit with name, Writing, theme, and Let's talk.

**Ask First:**
- Adding the unused portrait.
- Changing published essay markdown or landing chapter copy.
- Publishing phone, email, or other contact details on the About page.

**Never:**
- Hire-me framing, logo wall, or selected-work theater.
- Bebas Neue for resume body. All-caps body.
- Invented jobs, clients, degrees, or metrics.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Nav About | Any route, click About | Lands on `/about/` with bio then resume | N/A |
| Direct load | `/about/` | SSG page with SiteMeta title About | N/A |
| Let's talk from About | Click Let's talk | Goes to `/#contact` | N/A |
| Landing About hash | `/#about` | Still scrolls to landing practice paragraph | N/A |
| Mobile chrome | Viewport ≤639px | All chrome controls visible, no wrap overflow | N/A |

</frozen-after-approval>

## Code Map

- `src/routes.tsx` -- add static `about` child of `SiteLayout`
- `src/ChromeHeader.tsx` -- global About link
- `src/AboutPage.tsx` -- new page, SiteMeta, bio, resume
- `src/About.scss` -- page layout, resume hierarchy
- `src/App.scss` -- chrome fit if nav needs tighter mobile spacing
- `src/content/resume.ts` -- resume data stripped of lead and contact
- `src/WritingIndexPage.tsx` / `src/Writing.scss` -- pattern for chrome padding and page header
- `src/SiteMeta.tsx` -- reuse for `/about/`

## Tasks & Acceptance

**Execution:**
- [x] `src/content/resume.ts` -- encode resume sections from the Notes markdown, omit name/title/contact, replace em dashes -- single source for the page
- [x] `src/AboutPage.tsx` + `src/About.scss` -- bio then resume, civic type, chrome offset -- the new destination
- [x] `src/routes.tsx` -- register `about` -- SSG emits `about/index.html`
- [x] `src/ChromeHeader.tsx` + `src/App.scss` -- About nav link, keep mobile row intact -- global access
- [x] `npm run build` -- confirm `dist/about/index.html` exists -- SSG must emit the new route

**Acceptance Criteria:**
- Given any page, when the visitor uses primary nav, then About is present and opens `/about/`.
- Given `/about/`, when the page renders, then the two bio paragraphs appear first, then resume About, experience, and education, with no name/title/contact block.
- Given `/about/`, when inspecting headings, then there is one page `h1` and resume roles are nested headings.
- Given a production build, when inspecting output, then `about/index.html` exists.

## Spec Change Log

## Design Notes

Bio copy fills the user's `x, y, z` placeholders with Knapsack consulting clients named on the resume. Resume About stays on the page because the user asked to strip only the lead and contact info.

Page header can use the Writing index pattern: kicker, display title, then the human paragraphs at body measure. Resume uses Schibsted Grotesk, hairline section breaks, muted dates.

## Verification

**Commands:**
- `npm run lint` -- expected: no new errors
- `npm run fmt:check` -- expected: formatted
- `npm test` -- expected: pass
- `npm run build` -- expected: success and `dist/about/index.html` present

**Manual checks:**
- Open `/about/` in the browser at desktop and ~375px. Confirm bio, resume, nav, theme, and Let's talk.
- Confirm landing `/#about` still reaches the practice paragraph.

## Suggested Review Order

**Route and chrome**

- Registers `/about/` as a static sibling of Writing.
  [`routes.tsx:21`](../../src/routes.tsx#L21)

- Adds the global About link before Writing.
  [`ChromeHeader.tsx:35`](../../src/ChromeHeader.tsx#L35)

- Keeps the extra nav item on one row down to 320px.
  [`App.scss:346`](../../src/App.scss#L346)

**About page**

- Opens with the human bio, then the resume sections.
  [`AboutPage.tsx:16`](../../src/AboutPage.tsx#L16)

- Holds resume copy with lead and contact stripped.
  [`resume.ts:19`](../../src/content/resume.ts#L19)

- Sets resume section hierarchy and reading measure.
  [`About.scss:45`](../../src/About.scss#L45)
