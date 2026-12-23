---
title: 'Night Civic Title Sequence redesign'
type: 'feature'
created: '2026-12-23'
status: 'done'
baseline_commit: '9f52bd53ab53af04b6dc73383f4f21be477ca8ca'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-12-23-night-civic/DESIGN.md'
  - '{project-root}/_bmad-output/planning-artifacts/resume.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The live site still uses Quiet Proof: light-only neutrals, Newsreader/Inter, a narrow column, and a hiring-scan posture. The first viewport leads with a portrait and a job title.

**Approach:** Rebuild landing, chrome, writing, tokens, and motion around Night Civic Title Sequence. Dark is the designed identity; light is a real second mode. Type and sodium marks carry the craft. Writing stays calmer on the same tokens.

## Boundaries & Constraints

**Always:**
- Follow Night Civic DESIGN.md for tokens, type, measure, motion bans, and copy posture.
- Honor `prefers-color-scheme` on first visit. Persist an explicit theme choice. Labeled theme control in chrome.
- Landing order: title card, About, Engineering, Design, Leadership, AI, Writing, Close.
- First viewport shows name, practice, and fields of expertise without waiting for animation.
- Keep Lenis + GSAP. Readable copy holds after enter. Reduced motion shows the final state, no Lenis.
- Resume-grounded claims. Employer names only in proof. No em dashes in rendered copy.
- Contrast: body ≥ 4.5:1, display ≥ 3:1. Sodium marks action, index, and focus only.

**Ask First:**
- Changing published essay markdown.
- Adding routes, analytics, or a contact form.

**Never:**
- Quiet Proof, Instrument Panel, gradients, glass, glow, decorative shadows, logo walls, hire-me heroes, selected-work theater.
- Preloader, cursor followers, WebGL, particles, sound, parallax scenery.
- Bebas Neue for body or essays. All-caps body. Icon-only theme control. Invented metrics.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| First visit | No stored theme | Match `prefers-color-scheme`; no FOUC | N/A |
| Theme control | User chooses Light or Dark | Tokens switch; choice persists across reload and routes | N/A |
| Reduced motion | `prefers-reduced-motion: reduce` | Instant final layout; chapters stacked and readable | N/A |
| Hash chapter | `/#design` | Lands on Design chapter | Unknown hash ignored |
| Writing routes | `/writing/` or published slug | Same tokens; Literata reading; minimal motion | Missing slug shows existing 404 |

</frozen-after-approval>

## Code Map

- `src/styles/_tokens.scss`, `src/styles/main.scss`, `index.html` -- Night Civic palettes, fonts, FOUC-safe theme bootstrap
- `src/ChromeHeader.tsx`, `src/App.scss` -- chrome, labeled theme control, landing layout
- `src/App.tsx` -- title card, About, Writing entry, drop Selected Work
- `src/CapabilityPillarsSection.tsx` / `.scss` -- civic chapter restyle; keep sticky scroll
- `src/SelectedWorkSection.tsx` / `.scss` -- remove from landing
- `src/ContactSection.tsx` -- correspondence close
- `src/WritingIndexPage.tsx`, `src/ArticlePage.tsx`, `src/Writing.scss` -- civic index, Literata essays
- `src/motion/*`, `src/ScrollProgress.tsx` -- title sequence, chapter beats, sodium progress
- `src/SiteMeta.tsx`, `package.json` -- peer-first meta; add Bebas Neue, Schibsted Grotesk, Literata

## Tasks & Acceptance

**Execution:**
- [x] `package.json` + `src/styles/main.scss` -- load the three Night Civic families with `font-display: swap`
- [x] `src/styles/_tokens.scss` + `index.html` + theme module -- dual palettes, `data-theme`, persistence, system default
- [x] `src/ChromeHeader.tsx` + `src/App.scss` -- 3.5rem chrome, hairline, labeled Light/Dark, sodium hover/focus
- [x] `src/App.tsx` -- title card, About, Writing, Close; 72rem measure; portrait off the hero; no Selected Work
- [x] `src/CapabilityPillarsSection.*` -- index, Bebas claim, one-liner, proof; keep sticky/scroll
- [x] `src/SelectedWorkSection.*` -- remove from the landing composition
- [x] `src/ContactSection.tsx` -- correspondence copy; keep email and LinkedIn
- [x] writing pages + `src/Writing.scss` -- civic contents index; Literata ~38rem essays; minimal motion
- [x] `src/motion/*` + `src/ScrollProgress.tsx` -- load sequence, one beat per chapter, sodium progress, reduced-motion final state
- [x] landing/chrome/`src/SiteMeta.tsx` copy -- peer-first, resume-grounded, no em dashes

**Acceptance Criteria:**
- Given a first visit, when the landing loads, then the first viewport shows Joseph Karasek, the practice line, and three short claims without scroll.
- Given the landing, when a visitor scrolls, then About, four chapters, Writing, and Close appear in that order, and Selected Work is absent.
- Given either theme, when any page renders, then Night Civic tokens, type roles, and a labeled theme control are present.
- Given `/writing/` or a published essay, when the page renders, then the index reads as a contents page and the essay body is Literata on a ~38rem measure.
- Given reduced motion, when the landing loads, then identity, About, chapter proof, and Writing are visible immediately.
- Given `npm test`, `npm run lint`, and `npm run build`, when run, then all succeed.

## Spec Change Log

## Design Notes

Locked defaults for DESIGN.md open items: claims `Platforms.` `Habits.` `Judgment.`; role `Design engineering, systems, leadership`; theme follows system then persists; Bebas Neue; labeled Light/Dark; portrait omitted from the title card.

Golden title card:
```
JOSEPH KARASEK
Design engineering, systems, leadership
Platforms.  Habits.  Judgment.
```

About: one paragraph on systems thinking, enablement, and operational excellence. Close: `Let’s talk` as correspondence. Chapter proofs may restore resume metrics, with employer names only in proof.

## Verification

**Commands:**
- `npm test` -- expected: article tests pass
- `npm run lint` -- expected: no new lint errors
- `npm run build` -- expected: SSG build succeeds

**Manual checks:**
- Desktop and mobile: first viewport, both themes, writing index, one essay, reduced motion, focus rings, no theme FOUC

## Suggested Review Order

**Title card and landing sequence**

- First viewport now carries name, practice, and claims before any scroll.
  [`App.tsx:47`](../../src/App.tsx#L47)

- Title sequence moves type without hiding identity or claims.
  [`App.tsx:20`](../../src/App.tsx#L20)

- Correspondence close replaces the recruiting pitch.
  [`ContactSection.tsx:72`](../../src/ContactSection.tsx#L72)

**Theme, tokens, and chrome**

- Dark Night Civic tokens are the designed default surface.
  [`_tokens.scss:1`](../../src/styles/_tokens.scss#L1)

- Blocking theme script prevents a flash of the wrong mode.
  [`index.html:6`](../../index.html#L6)

- Chrome adds a labeled Light/Dark control beside Writing and Let’s talk.
  [`ChromeHeader.tsx:31`](../../src/ChromeHeader.tsx#L31)

- Theme persistence follows system preference until an explicit choice.
  [`ThemeControl.tsx:13`](../../src/ThemeControl.tsx#L13)

**Chapters and writing**

- Sticky chapters keep scroll pacing, with hash seeks into Design and later panels.
  [`CapabilityPillarsSection.tsx:95`](../../src/CapabilityPillarsSection.tsx#L95)

- Writing index reads as a civic contents page.
  [`WritingIndexPage.tsx:19`](../../src/WritingIndexPage.tsx#L19)

**Peripherals**

- Night Civic families replace Newsreader and Inter.
  [`package.json:16`](../../package.json#L16)
