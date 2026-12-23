---
title: The Forest Is Not the Trees
subtitle: Design systems after the cost of components collapses
summary: What happens when every team can generate a component library? Components stop being scarce. Coherence does.
slug: the-forest-is-not-the-trees
series: The Design Service System
order: 0
status: published
date: 2026-12-20
---

The component library took two hours to make. The argument about whether anyone should use it lasted two months.

That is a compressed version of a pattern I have now seen firsthand. AI makes it possible to generate an impressive collection of components with startling speed. The result looks like progress: buttons, inputs, cards, tokens, documentation, perhaps even tests.

Then someone asks which library is the source of truth.

It turns out another team already made one. A third team has a version tuned for its product. The official library is still in use, but it now looks slower and less complete than the generated alternatives. Nobody is sure who owns convergence. Every option is plausible. None is legitimate enough to settle the question.

We produced more components and ended up with less coherence.

This is not only an AI problem. It exposes a vocabulary problem the design-systems field has carried for years.

Seasoned practitioners regularly say that a design system is more than components and tokens. They point to governance, contribution, documentation, adoption, people, and process. They are right.

But in ordinary conversation, “design system” still tends to mean the thing you can open in Figma or install from a package registry. The phrase has to describe both a library of assets and the organizational system that makes those assets useful. The assets usually win because they are visible, demoable, and countable.

I think we need two terms.

A **design visual system** is the shared visual and interface language: tokens, components, patterns, and the implementations that express them.

A **design service system** is the larger socio-technical capability through which an organization produces, governs, supports, and creates meaning through design.

The first is part of the second. They are related, but they are not interchangeable.

## The lesson I carried from environmental science

Before I worked in design systems, I worked in the environmental field and earned a master’s degree in environmental science and management. One idea from that world has kept returning to me: ecosystem services.

It is easy to look at a forest and see timber. Timber is tangible. It can be counted, priced, transported, and sold.

But a forest is doing other work. It influences water flow, stores carbon, retains soil, supports nutrient cycles and habitat, and creates recreation, identity, beauty, and a sense of place.

Those benefits can be less visible than timber right up until they disappear.

The ecosystem-services framework gives managers language for those different forms of value. The Millennium Ecosystem Assessment organized them into four broad categories: provisioning, regulating, supporting, and cultural services.

That structure transfers surprisingly well to design.

## Four kinds of design service

**Provisioning services** are the things a design organization supplies directly.

Components and tokens belong here, along with code, Figma libraries, documentation, font licenses, tooling, prototype kits, prototypes, and design handoffs. These are the outputs teams can pick up and use.

Provisioning is essential. It is also the part we already know how to see.

**Regulating services** keep the environment coherent.

This includes governance, ownership, contribution models, quality assurance, approval, decision rights, versioning, deprecation, and the rules by which shared assets evolve. Regulation answers questions such as: Who decides? What becomes standard? When may a team diverge? How does an experiment graduate into infrastructure?

**Supporting services** make the other services possible over time.

Education, enablement, maintenance, bug support, office hours, workflow research, adoption help, and strategic guidance belong here. These services develop organizational capacity rather than merely shipping another artifact.

**Cultural services** create shared meaning.

A coherent design language can express organizational identity, strengthen external reputation, make work feel connected across teams, and give employees a common environment in which to collaborate. These outcomes can sound soft until inconsistency begins to weaken trust—inside the company or in the customer experience.

The boundaries are not perfect. A piece of documentation may provision an answer and support learning at the same time. That is fine. This is a management lens, not a taxonomy police force.

Its purpose is to make neglected value visible.

## AI changes what is scarce

AI is rapidly lowering the cost of provisioning. That is genuinely useful. It is also why this distinction matters now.

When components were expensive to produce, a design-systems team could become a bottleneck. More production capacity relieved a real constraint.

But once many teams can generate plausible shared assets, production is no longer the only constraint. Coordination becomes scarcer. Legitimacy becomes scarcer. Clear ownership, informed review, adoption support, and trust become scarcer.

The bottleneck moves.

This resembles what happens whenever a system gains extraction capacity faster than management capacity. The forest analogy is not that software components are trees or that organizational confusion is ecological collapse. The useful similarity is delayed feedback.

A new library looks productive today. The costs arrive later:

- two libraries must remain synchronized;
- accessibility fixes land unevenly;
- teams cannot tell which documentation is current;
- local optimizations harden into incompatible standards;
- support requests multiply;
- the official system loses trust because authority is unclear.

By the time the organization sees the full cost, the decisions that produced it may be months old and distributed across several teams.

## A service system, not merely a product

Design-system teams have adopted product thinking for good reasons. Shared assets have users. They need discovery, prioritization, quality, and iteration.

The service-system lens does not erase that. It widens it.

A design service system can contain products, but its health cannot be judged only by the product inventory or its release velocity. It must also be judged by how well the organization regulates change, supports participants, and sustains shared meaning.

This creates a different conversation with leadership.

Instead of asking only:

> How many components have we shipped?

we can also ask:

- Which services does the organization depend on?
- Which category is the current constraint?
- What feedback tells us the system is becoming less coherent?
- Has faster provisioning increased the need for review, education, or support?
- Which decisions require human legitimacy even when AI can generate the artifact?
- What business outcomes does each service protect or enable?

The goal is not equal investment in four buckets. Ecosystems are not healthy because every species or process receives an identical allocation. The goal is a service portfolio suited to its environment and capable of adapting as that environment changes.

## The coming flood

There is a flood coming, but it is not a flood of bad components. Many AI-generated components will be perfectly competent.

It is a flood of plausible choices without the social machinery to reconcile them.

If every team can create a library, then creating a library is no longer the differentiating capability. The differentiating capability is maintaining coherence while many people and machines create.

That is the work of a design service system.

Components still matter. Tokens still matter. They are the visible trees. We simply need to stop mistaking them for the whole forest.
