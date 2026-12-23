---
name: Night Civic Title Sequence
description: Lead visual direction for Joseph Karasek’s portfolio. Kinetic type, civic dark mode, one sodium accent. Landing is a title sequence; writing is a second, calmer instrument.
status: draft
updated: 2026-12-23
sources:
  - /Users/karasek/Notes/_bmad-output/design-thinking-2026-12-23.md
  - {project-root}/_bmad-output/planning-artifacts/ux-designs/ux-portfolio-2026-08-03/DESIGN.md
  - {project-root}/_bmad-output/specs/spec-portfolio-v1-content/content-design.md
audience:
  primary: peers and current teammates
  secondary: Directors of Design and Engineering
posture: professional home, not a job-hunt page
---

# Night Civic Title Sequence — Visual Spec

Lead direction from the 2026-12-23 design-thinking session. Direction C remains untested and out of this spec. Quiet Proof is retired.

## Intent

The site is a professional home for a design-engineering practice and its writing. A peer should feel surprise, then quickly understand who Joe is, what he practices, and where the essays live. A director should be able to read organizational-level leadership without a hiring pitch.

Craft of the site is the portfolio until case studies exist. Motion is part of that craft. Dark mode is a designed identity, not an inversion of a light theme.

**First-minute job:** name, practice, fields of expertise, path to writing.

**Feeling:** fresh, modern, a touch edgy, clean, professional.

## Brand and tone

**Posture:** A public practice with a cinematic open. Authored, not quiet. Functional boldness, not decoration.

**Voice on the page:** Short claims. Outcome-first. No “available for hire,” no availability banner, no selected-work theater as the identity.

**Personality:** Civic, nocturnal, precise. Type carries the identity. Sodium is a mark, not a wash.

## Modes

Both modes ship. Dark is the primary designed surface. Honor `prefers-color-scheme`. Provide a visible theme control in chrome.

Writing uses the same tokens as the landing. It does not become a second brand. It does become a calmer instrument: less kinetic type, longer measure, serif body.

## Color

### Dark (primary)

| Token | Value | Role |
|---|---|---|
| `bg` | `#0B0C10` | Page ground |
| `surface` | `#14161C` | Rare panels, writing header band if needed |
| `text` | `#F3F1EA` | Primary type |
| `text-muted` | `#9A9BA3` | Secondary copy, proof |
| `line` | `#2A2D36` | Hairlines, chrome edge |
| `accent` | `#FF5A1F` | Sodium. Links on hover, focus, progress fill, chapter index, one mark per view |
| `on-accent` | `#0B0C10` | Text on sodium fills |
| `inverse` | `#F3F1EA` | Rare inverse blocks |

### Light

| Token | Value | Role |
|---|---|---|
| `bg` | `#F2F0EA` | Page ground |
| `surface` | `#E7E4DC` | Rare panels |
| `text` | `#0E0F12` | Primary type |
| `text-muted` | `#5C616C` | Secondary copy |
| `line` | `#D2CEC4` | Hairlines |
| `accent` | `#E23E12` | Sodium, darkened for light ground |
| `on-accent` | `#F2F0EA` | Text on sodium fills |

**Rules**

- One accent only.
- No gradients, glass, glow, or decorative shadows.
- Sodium never fills large fields. It marks action, index, and focus.
- Body text contrast ≥ 4.5:1. Display type ≥ 3:1. Muted proof must still pass 4.5:1 on `bg`.

## Typography

Load via `@fontsource` or equivalent. `font-display: swap`.

| Role | Family | Size | Notes |
|---|---|---|---|
| Display / title card | Bebas Neue | `clamp(3.5rem, 12vw, 8.5rem)` | Uppercase. Landing name and chapter titles. Tight leading `0.9`. |
| Chapter claim | Bebas Neue | `clamp(2.25rem, 7vw, 4.5rem)` | One claim per viewport. |
| UI / chrome / body | Schibsted Grotesk | `1rem`–`1.125rem` | Sentence case. Weight 400/500. |
| Role / meta | Schibsted Grotesk | `0.9375rem` | Muted. |
| Index / kicker | Schibsted Grotesk | `0.75rem` | Tracking `0.14em`. Uppercase allowed here only. |
| Essay title | Literata | `clamp(2rem, 5vw, 3.25rem)` | Sentence case. |
| Essay body | Literata | `1.125rem` | Line-height `1.65`. Measure `38rem`. |
| Essay meta | Schibsted Grotesk | `0.875rem` | Muted. |

**Fallbacks:** Bebas Neue → Impact, Haettenschweiler, sans-serif. Schibsted Grotesk → system-ui, sans-serif. Literata → Georgia, serif.

**Rules**

- Landing identity is display type. Do not set body copy in Bebas Neue.
- Essays are Literata. Do not set long reading in Bebas Neue.
- No all-caps body. Kickers and display titles only.
- Body never below 16px on mobile.
- Avoid em dashes in rendered copy.

## Layout

- Landing: full-viewport chapters, one idea per view, left-aligned on a wide civic measure (`min(100%, 72rem)`), not the old 36rem column.
- Gutters: `clamp(1.25rem, 4vw, 3rem)`.
- Chrome: fixed, 3.5rem, name left, Writing + theme + Let’s talk right.
- Writing index and essays: narrower reading measure, `38rem` for body, wider for the index title.
- Portrait: optional, small, not the hero. If used, it sits with About, not as a personal-brand photograph.

## Content design

### Landing sequence

1. **Title card.** Name in display type. Role line: design engineering, systems, leadership. Three short claims, for example: Platforms. Habits. Judgment. The first viewport must say who and what, not only atmosphere.
2. **About.** One paragraph of organizational practice: systems thinking, enablement, operational excellence. No job-hunt framing.
3. **Chapters.** Engineering, Design, Leadership, AI. Each chapter: index, display headline, one-liner, one proof. Sticky or scroll-paced, existing motion infrastructure can stay.
4. **Writing.** Latest essay as a contents entry, plus All writing. This is a primary destination, not a footer link.
5. **Close.** Correspondence, not a recruiting CTA. “Let’s talk” can remain. Microcopy should invite a professional conversation, not a pitch.

### Writing

- Index reads as a civic contents page: issue-like title, essay list, summaries.
- Article page: kicker, Literata title, summary, body, previous/next.
- Motion on writing pages is minimal. Reading wins.

### Copy posture

- Peer-first: teach the practice.
- Hiring proof lives inside capability and essays.
- Employer names stay in proof, never as the opening identity.
- No logo wall.

## Motion

Keep Lenis + GSAP. Extend the current scroll-paced landing.

**Landing**

- Title sequence on first load: name, role, claims, in that order.
- Chapter changes can wipe or cut. One motion beat per view.
- Readable copy holds after it enters. No fade-out of proof or about text.
- Scroll progress uses sodium.

**Writing**

- No title-sequence energy.
- Optional short enter on the article title only.

**Reduced motion**

- Instant final state.
- No wipes, no Lenis.
- All identity and proof visible.

**Banned**

- Preloader, cursor followers, WebGL, particles, sound, parallax scenery.
- Motion that hides who Joe is until the animation finishes.

## Components

**Chrome.** Name, Writing, theme control, Let’s talk. Hairline bottom. Sodium on hover and focus.

**Title card.** Display name, role, three claims. Must communicate practice without scrolling.

**Chapter.** Index in sodium or muted kicker, display headline, one-liner, proof.

**Writing entry.** Title, summary, read link. Same identity, quieter type.

**Theme control.** Text or simple control, labeled. Not an icon-only mystery.

**Focus.** 2px sodium outline, 2px offset.

## Do and don’t

**Do**

- Let type and spacing carry the identity.
- Make the first viewport informative.
- Keep writing readable in both modes.
- Use motion to show sequence and craft.
- Test with peers before locking the system into production.

**Don’t**

- Return to Quiet Proof restraint as the personality.
- Use sodium as decoration.
- Set essays in display type.
- Add a hire-me hero, logo grid, or case-study theater that does not exist yet.
- Merge this direction with Instrument Panel before testing.

## Open decisions

- Exact title-card claims, once copy is rewritten for peer-first posture.
- Whether dark is default or follows system preference on first visit.
- Whether Bebas Neue holds at essay-adjacent sizes, or Anton is needed for more mass.
- Theme-control placement and persistence.

## Test before build lock

Show this direction, not a hybrid, to peers and at least one director. Pass conditions:

- A peer can say who Joe is and what he practices after the first viewport.
- A peer would forward the link.
- The page does not read as a job hunt.
- An essay is readable in dark mode.
- Bold choices are described as functional.
