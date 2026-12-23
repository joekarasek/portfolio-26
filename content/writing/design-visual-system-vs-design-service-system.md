---
title: Your Component Library Is a Design Visual System
subtitle: We keep using one term for two different things
summary: A clearer vocabulary separates reusable interface assets from the organizational capability that makes them trustworthy.
slug: design-visual-system-vs-design-service-system
series: The Design Service System
order: 1
status: draft
draftNotes:
  - Test whether “design visual system” adequately signals interaction, content, motion, and accessibility.
  - Conduct a broader terminology search before making any originality claim.
  - Add page numbers where the sources are closely paraphrased.
---

Design-system practitioners have spent years repeating a sentence that is both true and strangely ineffective:

> A design system is more than components and tokens.

We say it in talks. We put it in strategy decks. We use increasingly elaborate diagrams to surround the component library with governance, contribution, documentation, people, and process.

Then someone asks to see the design system, and we open Figma.

Or Storybook. Or a package registry. Or a documentation site organized around components.

This is not hypocrisy. It is a language problem.

The phrase _design system_ is doing two jobs. It refers to a visible set of reusable design assets. It also refers to the organizational capability that makes those assets trustworthy, useful, and durable. Those things are related, but they are not the same. When one phrase has to carry both meanings, the visible one usually wins.

That ambiguity was inconvenient when shared assets were expensive to produce. It becomes dangerous when they are cheap.

If a team can generate a polished UI library in an afternoon, the existence of components tells us very little about whether the organization has a functioning system. The files may be complete while ownership is absent. The code may be sound while adoption is weak. The documentation may be fluent while the decisions behind it have no legitimacy.

We need language that lets us see both layers at once.

## Two proposed terms

I propose using **design visual system** for the shared perceptual and interaction language embodied in reusable assets.

That includes the familiar inventory:

- design tokens and foundations;
- components and patterns;
- typography, color, spacing, iconography, and motion;
- interaction behavior and content conventions;
- accessibility rules and states;
- implementations in design tools and code.

“Visual” should not be read as “merely decorative.” A visual system shapes behavior, hierarchy, comprehension, and interaction. It crosses the boundary between appearance and use. The term is imperfect, but it points to the layer people can inspect in an interface and encode in an asset.

I propose using **design service system** for the larger socio-technical capability through which an organization produces, governs, supports, and creates value through design.

That system includes assets, but it also includes:

- people and roles;
- decision rights and governance;
- contribution and review practices;
- education, support, and maintenance;
- tools and workflows;
- shared information and organizational memory;
- incentives, trust, and legitimacy;
- relationships among central teams, product teams, leaders, and customers.

The design visual system sits inside the design service system. The two are nested, not competing.

This distinction does not mean every organization should rename its design-system team or rewrite its documentation. Vocabulary is useful only when it improves decisions. The point is to create enough separation that leaders can no longer mistake an asset inventory for an organizational capability.

## Why “socio-technical” matters

The term _socio-technical system_ comes from a tradition of studying work as the interaction of technical arrangements and social organization. One of its durable insights is that optimizing the technical part alone can make the whole system worse.[^1]

Design infrastructure fits that pattern.

A technically elegant component can fail as a shared standard because teams do not trust its owners. A contribution process can be perfectly documented and still fail because contributors receive no time or recognition for using it. A central library can improve consistency in one product while forcing damaging compromises in another. An AI tool can generate valid code without resolving which group has the authority to make that code canonical.

None of these failures is located entirely in the artifact or entirely in the organization. They arise in the relationship between them.

Service science offers an adjacent lens. It describes a service system as a configuration of people, technology, organizations, and shared information that interact to create value.[^2] That definition is useful here because it shifts attention from what a team _delivers_ to how multiple actors combine resources to produce an outcome.

A design-system team does not manufacture consistency and hand it to product teams. It provides assets, constraints, knowledge, and support. Product teams interpret and apply them in specific contexts. Leaders supply mandate and resources. Engineering systems translate standards into running software. Customers experience the result.

Value is created through those interactions. No component library can do it alone.

## A disappearance test

One way to see the distinction is to run a thought experiment:

> If every shared component disappeared tomorrow, what valuable capabilities would remain?

Perhaps the organization would still have:

- experienced people who can reconstruct the foundations;
- a trusted forum for resolving cross-product questions;
- principles for deciding when experiences should converge;
- accessibility expertise and review practices;
- strong relationships between designers and engineers;
- a contribution culture that spreads knowledge;
- a clear way to approve, version, and retire shared standards.

Those capabilities are evidence of a design service system.

Now reverse the test:

> If the people, relationships, and decision structures disappeared, what would happen to the library?

For a while, perhaps nothing. Packages would still install. Components would still render. Teams could continue copying known patterns.

Then dependencies would change. Product needs would diverge. Accessibility defects would be discovered. New platforms would appear. Exceptions would accumulate without becoming shared learning. Documentation would describe an increasingly fictional world.

The assets would remain, but the system would decay around them.

This is why a mature library can be evidence of past capability without proving present health.

## Difficult boundaries

The two terms do not create a clean border around every object.

Documentation can be a provisioned asset, a supporting service, and a record of governance. A design token is technical information, but the meaning of its name depends on shared language. A contribution portal is a tool, a workflow, and a political statement about who is allowed to shape the system.

That overlap is not a flaw. The distinction is not meant to classify every artifact exactly once. It is meant to prevent a category error: treating the concrete representation of a capability as the capability itself.

The same caution applies to product thinking. A design system can be managed as a product. It has users, a roadmap, quality expectations, and adoption challenges. The service-system lens does not replace that model. It places the product inside a broader set of relationships.

A component library may be one product through which the organization provisions design capability. It cannot, by itself, regulate competing standards, teach teams how to use them, or create the shared identity that makes coherence worth preserving.

## Language changes management

Naming the two systems separately changes at least three conversations.

First, it changes **funding**. If the design system is understood primarily as a library, work that does not produce visible assets looks like overhead. Education, governance, support, research, migration, and relationship-building become difficult to defend. If the organization is funding a service system, those activities are part of the capability.

Second, it changes **ownership**. A library can have an owner. Organizational coherence cannot be owned in the same way. It requires participation from the groups that create, approve, implement, and depend on shared standards. A central team may steward the system, but it cannot manufacture legitimacy unilaterally.

Third, it changes **evaluation**. Component counts, coverage, and reuse matter, but they are incomplete. We should also ask how quickly teams reach trustworthy decisions, how exceptions become learning, whether support scales, whether authority is clear, and whether the system strengthens or weakens confidence across the organization.

The field was right: a design system is more than components and tokens.

The next step is to stop asking one term to hide the difference.

Call the reusable interface language the design visual system. Call the larger organizational capability the design service system. Then manage each at the level where it actually exists.

[^1]: Eric Trist, “The Evolution of Socio-Technical Systems: A Conceptual Framework and an Action Research Program” (1981). Trist describes social and technical systems as distinct but interdependent and argues that optimizing either alone suboptimizes the whole. [PDF](https://ia801606.us.archive.org/8/items/39120320010110/39120320010110.pdf)

[^2]: Jim Spohrer, Stephen L. Vargo, Nathan Caswell, and Paul P. Maglio, “The Service System Is the Basic Abstraction of Service Science” (2008). The paper defines service systems as configurations of people, technology, organizations, and shared information that interact to co-create value. [PDF](https://sdlogic.net/pdf/The_Service_System_Is_the_Basic_Abstraction_of_Ser.pdf)
