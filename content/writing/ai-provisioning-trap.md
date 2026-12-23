---
title: When Components Become Cheap, Coherence Becomes Expensive
subtitle: The biggest AI risk may be high-quality generation without shared authority
summary: Cheap, credible component generation shifts the bottleneck from production to coordination, legitimacy, maintenance, and adoption.
slug: ai-provisioning-trap
series: The Design Service System
order: 3
status: draft
draftNotes:
  - Replace the generalized multiple-library vignette with non-identifying firsthand specifics and an outcome.
  - Verify final wording and page references against the linked source.
---

The component library took two hours to make. The argument about whether anyone should use it lasted two months.

The library was not bad. That was the problem.

It was polished enough to be credible. It covered needs the official system did not. Another team had already created something similar for a different product. Each library reflected a rational local decision. Together they created an organizational question no code generator could answer:

> Which one is real?

This is the AI provisioning trap.

AI reduces the effort required to produce plausible assets. Organizations see the faster output and assume the system itself has become more capable. But production is only one service. When provisioning accelerates without corresponding changes in regulation and support, the bottleneck moves rather than disappears.

The scarce resource is no longer the component. It is coherence.

## Local generation is rational

It is easy to blame teams for creating another library. Usually, they are responding sensibly to their incentives.

The shared system may lack a needed pattern. The central backlog may be long. A deadline may be close. The team may have domain knowledge the central group lacks. An AI tool can produce a tailored implementation now, while contribution to the shared system requires meetings, review, and uncertain waiting.

From the local team’s perspective, generation is the efficient choice.

From the organization’s perspective, many efficient local choices can create an expensive shared condition.

This is a classic coordination problem. Each team captures the immediate benefit of moving quickly. The costs of duplication, divergence, migration, and support arrive later and are distributed across the organization.

AI does not create that dynamic. It changes its speed and scale.

## Delayed feedback hides the damage

The ecological analogy is useful here if we keep it narrow.

Mechanized harvesting did not invent deforestation, and every harvest does not produce the same consequences. Terrain, roads, soils, methods, climate, and management all matter.[^1] The relevant similarity is that increased extraction capacity can move faster than the feedback and governance needed to manage its effects.

Generated design assets have the same timing problem.

A new library creates immediate evidence of progress. The costs emerge over weeks or months:

- accessibility fixes land in one implementation but not another;
- documentation describes incompatible behaviors;
- designers cannot tell which asset is current;
- engineers support several packages with overlapping purposes;
- local variations harden into customer-facing inconsistency;
- teams debate authority only after each option has acquired dependents;
- the official system loses trust because it cannot explain its role.

By the time the organization sees the pattern, no single decision looks responsible for it.

That makes delayed feedback a governance problem. If the consequences become visible only after adoption, the system needs earlier signals.

## Plausibility changes the failure mode

Low-quality generation is easy to reject. High-quality generation is harder.

A clearly broken component does not threaten the source of truth. A credible one does. It invites a legitimate comparison: if the local implementation is more complete, more modern, or better fitted to the product, why should the team use the official asset?

The answer cannot be “because it is official.” Authority without responsiveness becomes bureaucracy.

Nor can the answer be “use whichever is best.” That postpones the organizational cost until products must integrate, teams move, accessibility policies change, or customers encounter inconsistent behavior.

The system needs a way to distinguish at least three states:

1. **Experiment:** A local solution is being tested without a promise of shared support.
2. **Candidate:** Evidence suggests the solution may address a recurring need and deserves broader review.
3. **Standard:** The organization accepts the responsibilities of ownership, documentation, migration, and support.

AI can make movement through the first state nearly free. It does not make the second and third states automatic.

Graduation is a social and organizational decision because it allocates future obligation.

## AI can strengthen every service category

The answer is not to confine AI to component generation.

AI can help provision assets, but it can also support the rest of the system.

For **regulating services**, it can compare implementations, detect drift, flag accessibility risks, trace dependencies, summarize contribution history, and identify duplicated patterns.

For **supporting services**, it can answer routine questions, personalize onboarding, connect a request to relevant guidance, cluster recurring support issues, and help teams migrate.

For **cultural services**, it can make shared language easier to access, surface the rationale behind standards, and help more people participate in system conversations.

Those uses are valuable precisely because they strengthen the capacity around generation.

But none removes the need for human legitimacy.

An AI system can identify that two date pickers overlap. It cannot, by analysis alone, establish who is entitled to decide their future. It can draft a deprecation plan. It cannot commit the teams who must perform the migration. It can summarize disagreement. It cannot create trust if participants believe the process ignores their constraints.

Organizational coherence is a social achievement.

## Guardrails for abundant creation

When creation becomes cheap, the goal should not be to make experimentation expensive again. It should be to make the status and consequences of experimentation clear.

A practical set of guardrails might include:

- **Declare the state.** Every generated asset is labeled as an experiment, candidate, or supported standard.
- **Name the owner.** Creation does not imply ongoing ownership. The responsible group and support horizon must be explicit.
- **Define the boundary.** State where the asset may be used and what problem it is intended to solve.
- **Check before creating.** Search existing libraries, experiments, and unresolved proposals before starting another implementation.
- **Capture the rationale.** Record why the shared system was insufficient and what the new approach tests.
- **Set review triggers.** Revisit the asset when usage spreads, a second team adopts it, or a defined risk threshold is crossed.
- **Plan the endings.** An experiment must be able to graduate, remain local, merge, or retire.
- **Fund convergence.** If the organization wants the benefits of exploration, it must reserve capacity to reconcile successful experiments.

These rules are not primarily technical controls. They are agreements about responsibility.

## The bottleneck moved

The design-systems field has often treated production capacity as the main constraint. That made sense when building a robust component required scarce time and specialized labor.

AI changes that equation. Not completely, and not evenly, but enough to expose what production-centric management missed.

Once plausible supply becomes abundant, the differentiating capability is not making another option. It is helping the organization reach a trustworthy decision among options—and carrying that decision through adoption, maintenance, and change.

Before funding another wave of AI-assisted production, ask:

- How will teams know whether generated assets are experimental or authoritative?
- Who can graduate an experiment into shared infrastructure?
- What evidence should inform that decision?
- Who assumes the maintenance and migration costs?
- How will repeated local needs become organizational learning?
- Which regulatory and supporting services must scale with provisioning?

The component library took two hours because AI helped solve the technical problem.

The argument lasted two months because the organization had not solved the service problem.

[^1]: U.S. Forest Service, “Logging impacts of the 1970’s vs. the 1990’s in the Caspar Creek watershed.” Outcomes vary with roads, placement, and forest practices. [USFS](https://research.fs.usda.gov/treesearch/7716)
