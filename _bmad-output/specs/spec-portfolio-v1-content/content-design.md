# Content Design — Portfolio v1

Framing rules and acceptance criteria for the MVP landing page. The **implemented page is the source of truth for copy** until Joe locks approved prose into the spec. This companion holds rules and structure — not final strings.

All claims must be grounded in `../../planning-artifacts/resume.md`. Do not invent biographical details or metrics.

## Audience & intent

- **Primary buyers:** Directors of Design and Directors of Engineering evaluating fit for org-level roles (including design-engineer positions).
- **Level:** Org impact — alignment, adoption, platform strategy, enablement. Not IC-deep technical flex.
- **Job-to-be-done:** Help a director decide in ~60 seconds whether Joe is worth a conversation.

## Through-line

North star (paraphrase on the page is fine; preserve the meaning):

> Organizations drown in design fragmentation and AI hype — Joe builds the infrastructure and habits that let teams ship consistently at scale.

The promise, About, and four pillars should prove this arc. The employer is the hero; Joe is the guide.

## Page structure

Top-to-bottom section order on the single page:

| Section | Purpose |
|---|---|
| Identity | Name + professional title |
| Promise | One-sentence org-level value proposition |
| About | Trust and scope — why Joe for org-level problems |
| Expertise | Four pillars in fixed order (below) |
| Contact | Actionable reach-out links |

Typography hierarchy substitutes for visual design in v1: promise and first expertise headline should be the most prominent body-level text after name/title.

## Resume → page transform

| Resume voice | Landing-page voice |
|---|---|
| What Joe did | What the organization gains |
| Past-tense task lists | Present capability + proof |
| Job-title-first identity | Outcome-first capability |
| Internal context (Podium, Tiger Team) | Outcome first; internal names only if they add credibility |

**Per-pillar micro-structure** (structure only — not locked copy):

1. **Headline** — capability as a benefit (≤8 words)
2. **One-liner** — dual resonance for design and engineering directors
3. **Proof point** — one metric or concrete result from `resume.md`
4. **So what** (optional in v1) — why a hiring org cares

## Pillar order & scope

Fixed order on the page:

1. **Engineering** — platform and frontend architecture at enterprise scale
2. **Design** — design systems as product infrastructure
3. **Leadership** — mentoring, coaching, and cross-org enablement
4. **AI** — AI-powered workflows for design–engineering collaboration

Keep v1 lightweight: a short block per pillar, not full case studies.

### Resume anchors (by pillar)

Use these as the allowed proof pool — pick the strongest one per pillar on the page.

**Engineering:** Podium consolidation, 84% smaller bundles, 15% page-load improvement, design-system platform ownership.

**Design:** Consumer and enterprise design systems, component libraries, design tokens, Code-to-Design workflow, making complex systems accessible.

**Leadership:** Champion networks, workshops and pair programming, roadmap and stakeholder leadership, 250+ contributor community on enterprise design system.

**AI:** Nike MCP server, AI Tiger Team, variation-complexity solutions teams treated as unsolvable, AI-consumable documentation.

## Employer & client naming

- **Never lead with an employer name** — capability and outcome first, organization attached to proof.
- **Nike** — current-scale proof; mention where it strengthens a claim, not in the first sentence of any section.
- **Consulting credibility anchors** — use to prove sector range when a proof point supports it: Science Magazine, Puppet, City of Portland, Memorial Sloan Kettering, Pega Systems. Also valid: Edward Jones, Associated Press, T. Rowe Price (from Knapsack consulting, per resume).
- **No logo parade or client grid in v1** — names appear in context, paired with what was delivered.
- **≤6 named organizations** on the page total; at least two must appear somewhere, none in the opening sentence.

## Length limits

| Element | Limit |
|---|---|
| Promise (hero) | 1 sentence, ≤25 words |
| About | ≤2 sentences, ≤60 words total |
| Each pillar | Headline + one-liner + 1 proof; ≤75 words per block |
| Contact header | Prefer collaborative micro-copy (e.g. "Let's talk") over generic "Contact" |

## What to avoid

- Job-title-first identity ("Lead Design Engineer at…")
- Résumé chronology or multi-employer narrative blocks
- Full employment history on the first page
- IC-deep technical flex where the headline should carry org value (metrics are proof, not the lead)
- Unexplained internal jargon to a non-Nike director
- Locked marketing fluff with no resume anchor

## Content acceptance checklist

Verify the page against these before treating content as done (no locked copy required in spec):

- [ ] Promise states org-level value in ≤25 words and echoes the through-line
- [ ] About is ≤2 sentences, establishes trust at org level, no employer name in the first sentence
- [ ] All four pillars present in order: Engineering → Design → Leadership → AI
- [ ] Each pillar has headline + one-liner + ≥1 resume-grounded proof
- [ ] ≥2 named organizations appear on the page, always paired with context
- [ ] A design director and an engineering director each find a hook in the first scroll
- [ ] No invented metrics or credentials beyond `resume.md`
