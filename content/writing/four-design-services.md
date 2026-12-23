---
title: Components Are Provisioning. What Provides the Rest?
subtitle: The easiest value to count is rarely the only value being created
summary: Four service categories reveal the governance, support, and shared meaning hidden by an inventory of design assets.
slug: four-design-services
series: The Design Service System
order: 2
status: draft
draftNotes:
  - Develop the service-inventory worksheet and one completed example.
  - Decide whether cultural services include customer-facing brand coherence, internal design culture, or both.
  - Verify final wording and page references against the linked sources.
---

A forest can supply timber. That fact is obvious, useful, and dangerously incomplete.

Forests also influence water flows, retain soil, cycle nutrients, support habitat, store carbon, create places of recreation, and carry cultural meaning. These functions are harder to stack in a warehouse or report as quarterly output. That does not make them less real.

Environmental management developed the language of **ecosystem services** to make those different forms of value more visible. The Millennium Ecosystem Assessment grouped them into four broad categories: provisioning, regulating, supporting, and cultural services.[^1]

The framework has limits. Categories overlap. Valuing nature only through services to people can flatten ethical and ecological questions. Organizations are not ecosystems, and software components are not trees.

Still, the framework offers a useful management question:

> What valuable work is the system doing that our inventory does not show?

Applied carefully, that question reveals a fuller portfolio of design services.

## Provisioning: what teams can pick up and use

**Provisioning services** are the most visible outputs of a design organization:

- components and patterns;
- design tokens and foundations;
- code packages and Figma libraries;
- icons, fonts, and licensed resources;
- documentation and reference implementations;
- templates, prototypes, and handoff artifacts;
- tools that generate or validate design work.

These are not trivial. A dependable component can encode years of accessibility, interaction, brand, and engineering knowledge. Reuse can save time and reduce inconsistency.

But provisioning dominates design-system conversations partly because it is easy to demonstrate. A leader can see a component. A roadmap can count it. A team can announce its release.

The danger begins when visible supply becomes a proxy for system health.

More components may mean better coverage. They may also mean a library is accumulating variants it cannot support. More documentation may indicate stronger enablement. It may also indicate that people cannot find an answer without reading a small encyclopedia. A higher adoption rate may indicate trust. It may also reflect a mandate teams work around in private.

Provisioning metrics describe supply. They do not automatically describe value.

## Regulating: how coherence survives change

**Regulating services** keep the system from becoming a pile of individually reasonable decisions.

They include:

- ownership and decision rights;
- contribution and review models;
- quality assurance and accessibility review;
- versioning, migration, and deprecation;
- criteria for adding or rejecting shared assets;
- mechanisms for resolving conflicting standards;
- rules for experimentation and graduation into infrastructure.

The word _regulating_ can sound bureaucratic. In practice, regulation is how a shared system remains capable of change without becoming arbitrary.

Consider a product team that creates a new date picker because the shared one does not handle its workflow. The technical artifact is only the beginning. The organization still needs to decide whether the exception is local, whether it exposes a general gap, who should evaluate it, and how other teams will learn from the result.

Without a regulating service, the answer is often determined by momentum. The local component ships. Another team solves the same problem differently. Both solutions acquire users. By the time anyone seeks convergence, migration is expensive and ownership is politically charged.

Governance is not the committee at the end of that process. Governance is the system of feedback and authority that should have made the path legible from the start.

## Supporting: how people become capable participants

**Supporting services** build the capacity that allows provisioning and regulation to work over time.

They include:

- education and onboarding;
- office hours and implementation help;
- maintenance and bug support;
- workflow research;
- adoption and migration assistance;
- community facilitation;
- strategic counsel;
- spaces where practitioners exchange context.

Supporting work is often described as “helping people use the system.” That understates it.

Support is also how the system learns.

Every repeated question is evidence about documentation, naming, discoverability, or product fit. Every difficult migration reveals assumptions embedded in the library. Every exception can expose a need the central team could not see from its position.

This is why support cannot be treated only as ticket closure. A ticket queue can resolve individual requests while discarding the pattern they collectively reveal.

Research on design-system adoption reinforces this point. In a 2025 case study of SAP Fiori, stakeholders identified knowledge gaps, slow evolution, limited flexibility, and fragmented documentation as barriers. The proposed response involved not merely adding assets but distributing ownership and improving how knowledge moved across teams.[^2]

Support turns consumption into participation.

## Cultural: why coherence means something

**Cultural services** produce shared meaning.

They can include:

- a recognizable organizational identity;
- a common language across design and engineering;
- trust in how shared decisions are made;
- a sense that teams contribute to something larger than a local backlog;
- continuity across products and customer touchpoints;
- external reputation and internal professional pride.

This category will make some readers uncomfortable. “Culture” can become a vague container for anything difficult to measure.

The answer is not to ignore it. The answer is to make the claim specific.

A coherent design language can reduce the cognitive cost of moving between teams. A transparent contribution model can signal that expertise is welcome outside a central group. A system that consistently encodes accessibility can make inclusive practice part of organizational identity rather than an optional review step.

The opposite is also visible. When teams distrust the shared system, they detach components, maintain shadow libraries, and route around governance. Those are technical actions carrying cultural information.

Culture is not what the system says it values. It is what repeated participation teaches people to expect.

## The categories overlap because the work overlaps

A workshop may support learning, regulate contributions, and strengthen culture at the same time. Documentation may provision instructions while preserving shared decisions. A component may express brand identity and enforce accessibility requirements.

That is expected.

The four categories are not accounting codes. They are diagnostic lenses. Their purpose is to reveal services that disappear when management looks only at outputs.

The useful question is not “Which single bucket owns this activity?” It is “Which forms of value does this activity produce, and what happens if we stop doing it?”

## Inventory services, not just assets

Most design-system inventories begin with nouns: buttons, inputs, colors, patterns, packages, pages.

Try beginning with verbs:

- provide;
- decide;
- review;
- teach;
- support;
- maintain;
- connect;
- remember;
- express.

For each service, record:

1. **Service:** What capability is supplied?
2. **Beneficiary:** Who uses or depends on it?
3. **Business need:** What outcome or risk does it address?
4. **Owner or steward:** Who keeps it functioning?
5. **Feedback signal:** How would we know it is healthy?
6. **Failure mode:** What happens when it weakens?
7. **Current investment:** Is the service intentionally resourced or quietly subsidized?

An organization may discover that its component production is well funded while contribution review depends on one exhausted person. It may find excellent documentation with no mechanism for learning which pages fail. It may discover that its strongest cultural service is not the library at all, but the weekly forum where designers and engineers resolve ambiguity together.

That is the value of the framework. It makes invisible dependencies discussable before they become failures.

The goal is not four equal boxes. Different organizations need different service portfolios. A small company may rely on close relationships and lightweight regulation. A large multi-brand enterprise may need explicit decision structures, dedicated enablement, and multiple provisioning layers.

Health does not mean equal investment. It means the mix of services fits the environment.

Components are provisioning. They matter.

But if we cannot name what regulates, supports, and gives meaning to them, we are not managing a system. We are counting its most visible outputs.

[^1]: Millennium Ecosystem Assessment, _Ecosystems and Human Well-being: A Framework for Assessment_ (2003). Source for the provisioning, regulating, cultural, and supporting categories. [PDF](https://www.millenniumassessment.org/documents/document.300.aspx.pdf)

[^2]: Carola Seyffarth et al., “Improving Design System Adoption with Inner Source,” _CHI EA ’25_ (2025). The case study reports knowledge, evolution, flexibility, and documentation barriers and proposes shared ownership mechanisms. [ACM Digital Library](https://dl.acm.org/doi/10.1145/3706599.3706705)
