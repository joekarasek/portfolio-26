---
name: Quiet Proof
description: Minimal editorial portfolio — typography-led, warm neutral surfaces, scroll-paced reveals. Polished restraint, not decorative motion.
status: final
updated: 2026-08-03
sources:
  - {project-root}/_bmad-output/story-2026-08-03.md
  - {project-root}/_bmad-output/reference-research/ricardo-chance-portfolio.md
  - {project-root}/_bmad-output/reference-research/lenis-smooth-scroll.md
colors:
  background: '#F7F6F3'
  surface: '#FFFFFF'
  on-background: '#141414'
  on-background-muted: '#5C5C5C'
  on-background-subtle: '#8A8A8A'
  outline: '#E3E1DC'
  outline-strong: '#C8C5BE'
  accent: '#2F4A62'
  on-accent: '#FFFFFF'
  accent-muted: '#D4DCE4'
  inverse-surface: '#141414'
  on-inverse: '#F7F6F3'
typography:
  display-name:
    fontFamily: Newsreader
    fontSize: clamp(2.75rem, 7vw, 4.5rem)
    fontWeight: '400'
    lineHeight: '1.05'
    letterSpacing: -0.02em
  display-promise:
    fontFamily: Inter
    fontSize: clamp(1.125rem, 2.5vw, 1.375rem)
    fontWeight: '450'
    lineHeight: '1.45'
    letterSpacing: -0.01em
  title-role:
    fontFamily: Inter
    fontSize: clamp(0.9375rem, 1.5vw, 1.0625rem)
    fontWeight: '400'
    lineHeight: '1.3'
    letterSpacing: 0.02em
  headline-pillar:
    fontFamily: Newsreader
    fontSize: clamp(1.5rem, 3vw, 2rem)
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: clamp(1rem, 1.8vw, 1.125rem)
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.55'
  label-section:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.12em
  caption-proof:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.55'
    letterSpacing: 0
rounded:
  sm: 0.25rem
  md: 0.5rem
  lg: 0.75rem
  portrait: 9999px
  DEFAULT: 0.375rem
spacing:
  '1': 0.25rem
  '2': 0.5rem
  '3': 0.75rem
  '4': 1rem
  '6': 1.5rem
  '8': 2rem
  '12': 3rem
  '16': 4rem
  gutter-mobile: 1.25rem
  gutter-desktop: 2rem
  section-min-height: 100svh
  content-max: 38rem
  pillar-gap: clamp(5rem, 12vh, 8rem)
components:
  chrome-header:
    height: 3.5rem
    background: '{colors.background}'
    borderBottom: '1px solid {colors.outline}'
  scroll-progress:
    height: 2px
    background: '{colors.outline}'
    fill: '{colors.accent}'
  portrait-about:
    width: clamp(4.5rem, 12vw, 6.5rem)
    height: clamp(4.5rem, 12vw, 6.5rem)
    borderRadius: '{rounded.portrait}'
    border: '1px solid {colors.outline}'
  link-contact:
    color: '{colors.on-background}'
    hoverColor: '{colors.accent}'
    underline: '{colors.outline-strong}'
    underlineActive: '{colors.accent}'
  pillar-block:
    maxWidth: '{spacing.content-max}'
    proofColor: '{colors.on-background-muted}'
---

# Quiet Proof — Visual Identity

> Paired with `EXPERIENCE.md`. Spines win on conflict with mocks or implementation drift.

## Brand & Style

**Posture:** A director's briefing, not a creative agency reel. Confidence through restraint — large type, generous space, one accent, motion that serves reading order.

**Reference lift (Ricardo Chance):** scroll pacing, line-by-line reveals, one idea per viewport. **Explicitly not lifted:** WebGL, film grain, preloader theatrics, multi-page routing.

**Personality:** Calm, precise, human. The portrait in About is the only photograph — it grounds the pitch without becoming a personal-brand photoshoot.

**Voice alignment:** Copy is staccato and outcome-first (see `story-2026-08-03.md`). Visual system mirrors that — no decorative UI competing with words.

## Colors

| Token | Role |
|---|---|
| `{colors.background}` | Page canvas. Warm off-white — softer than pure `#fff`, reads as intentional. |
| `{colors.surface}` | Portrait frame, optional cards. Rare; page is mostly flat. |
| `{colors.on-background}` | Primary text. Near-black, not harsh `#000`. |
| `{colors.on-background-muted}` | Proof lines, title role, secondary copy. |
| `{colors.on-background-subtle}` | Section labels, scroll hint. |
| `{colors.accent}` | Links on hover, scroll progress fill, focus ring. Deep slate blue — professional, not startup-volt. |
| `{colors.outline}` | Hairline dividers, portrait border, link underline rest state. |

**Not used:** gradients, glassmorphism, dark mode in v2, client logo grids, badge colors.

## Typography

**Pairing:** Newsreader (display) + Inter (UI/body). Load via `@fontsource` or Google Fonts in `index.html`. Fallback stack: `Georgia, system-ui, sans-serif` for display; `system-ui, sans-serif` for body.

| Role | Token | Usage |
|---|---|---|
| Name | `{typography.display-name}` | View 1 only. Largest element on page. |
| Promise | `{typography.display-promise}` | View 1. Second in hierarchy. |
| Role title | `{typography.title-role}` | "Lead Design Engineer" — muted, tracked slightly. |
| Pillar headline | `{typography.headline-pillar}` | Views 3–6. Serif for editorial weight. |
| Body | `{typography.body-lg}` | About, one-liners, contact micro-copy. |
| Proof | `{typography.caption-proof}` | Muted color via `{colors.on-background-muted}`, not smaller gimmick size. |
| Section label | `{typography.label-section}` | Optional "01 / Engineering" index — uppercase, subtle. |

**Rules:** Max ~38rem measure (`{spacing.content-max}`). No all-caps body. Headlines sentence case. Avoid em dashes in rendered copy.

## Layout & Spacing

- **Grid:** Single column, left-aligned text block centered in viewport with horizontal padding `{spacing.gutter-mobile}` / `{spacing.gutter-desktop}`.
- **Section rhythm:** Each narrative view targets `{spacing.section-min-height}` min-height so scroll feels chapter-based.
- **Vertical alignment:** Content optically centered in viewport (flex `justify-content: center`) with slight upward bias (~55% vertical center) so scroll affordance remains visible.
- **Fixed chrome:** `{components.chrome-header}` — name left, "Let's talk" anchor right. Stays visible; does not shrink on scroll.
- **Scroll progress:** 2px bar at top of viewport; fill width maps to document scroll (see EXPERIENCE.md).

## Elevation & Depth

Flat. No shadows in v2 except optional 1px borders (`{colors.outline}`). Depth comes from typography scale and scroll motion, not layers.

## Shapes

- **Default corners:** `{rounded.md}` if any container appears.
- **Portrait:** `{rounded.portrait}` circle crop.
- **No** pill buttons, cards with heavy radius, or blob shapes.

## Components

### Chrome header

- Height `{components.chrome-header.height}`.
- Bottom border `{colors.outline}` at 50% opacity.
- Name uses `{typography.title-role}` weight 500, not display size.
- "Let's talk" links to `#contact`; `{colors.on-background-subtle}` default, `{colors.accent}` on hover.

### Scroll progress

- Fixed top, full width, `{components.scroll-progress.height}`.
- Track `{colors.outline}`; fill `{colors.accent}`.

### Portrait (About)

- `{components.portrait-about}` dimensions; `object-fit: cover`.
- Source: `imports/portrait-about.jpg`.
- Sits above or beside About copy on desktop; above on mobile.
- Subtle `{colors.outline}` border — no drop shadow.

### Pillar block

- Headline → one-liner → proof vertical stack.
- Proof uses `{components.pillar-block.proofColor}`.
- Optional section index above headline: `{typography.label-section}` in `{colors.on-background-subtle}`.

### Contact links

- Stacked list, generous `{spacing.4}` gap.
- Underline animates on hover (existing `_motion.scss` pattern).
- Email is visually primary (first in list or slightly heavier weight).

## Do's and Don'ts

**Do**

- Let whitespace carry luxury.
- One motion beat per view (see EXPERIENCE.md).
- Keep proof readable after animation completes.
- Honor `prefers-reduced-motion` with instant visible content.

**Don't**

- Fade readable body copy out on scroll (hero promise only may dissolve).
- Add WebGL, particles, or preloader in v2.
- Use more than one accent color.
- Introduce client logo walls or icon grids.
- Shrink type below 16px body on mobile.
