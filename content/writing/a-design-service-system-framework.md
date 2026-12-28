---
title: A Design Service System Framework
subtitle: Provisioning, regulating, supporting, and cultural services, and why they have to be managed together
summary: A four-part framework names the services a design service system provides, including the work an inventory of libraries cannot show.
slug: a-design-service-system-framework
series: The Design Service System
order: 2
status: published
date: 2026-12-23
draftNotes:
  - Round 4. Humanizer pass on the round-3 series drafts.
  - Framework article. Ecology origin stays in this piece; there is no later addendum.
  - Tease article 3 for the leadership and investment discussion.
  - Verify Millennium Ecosystem Assessment wording and page references before publication.
  - Cultural services are treated as both internal shared meaning and customer-facing coherence.
---

## The design service system framework

The design service system framework groups services into four categories.

**Provisioning services** are the assets teams can pick up and use, including design libraries.

**Regulating services** keep shared work coherent as products, teams, and standards change.

**Supporting services** build the capacity people need to use, extend, and maintain that shared work.

**Cultural services** create shared meaning, inside the organization and in the experience customers encounter.

## Where this framework comes from

The four categories in this framework come from the concept of _ecosystem services_. The UN's Millennium Ecosystem Assessment grouped ecosystem services as provisioning, such as food and timber; regulating, such as climate and water flow; cultural, such as recreation and identity; and supporting, the processes that make the other services possible, such as soil formation and nutrient cycling.[^1]

That origin matters because the management problem is familiar. People tend to manage what they can count. Timber is tangible. It can be priced, transported, and sold. But a forest also influences water flow, retains soil, stores carbon, and creates recreation, identity, and a sense of place. Those benefits are easier to miss until they weaken or disappear.

Ecosystem-services language gave managers a way to name more than the most visible output. Neglected value became discussable in the same conversation as timber.

The parallel with design work is about management. Humans manage ecosystem services by deciding which benefits a landscape is expected to provide, who depends on those benefits, what happens when one is maximized at the expense of the others, and which feedback arrives late. A _design service system framework_ raises the same kind of questions. Design libraries are the tangible output. They are essential. They are also the part we already know how to see. The other services are easier to underfund because they do not ship as a tangible package.

The framework has limits. The categories overlap. Valuing an ecosystem only through services to people leaves other important ethical and moral considerations out. Organizations are not ecosystems, and software components are not trees. Still, used thoughtfully, the framework offers a useful question:

> What valuable services are we not considering because they are not readily measurable or tangible?

## Provisioning: what teams can pick up and use

**Provisioning services** are the most visible outputs of a design organization:

- components and patterns;
- design tokens and foundations;
- code packages and design-tool libraries;
- icons, fonts, and licensed resources;
- documentation and reference implementations;
- templates, prototypes, and handoff artifacts;
- tools that generate or validate design work.

Product teams, designers, and engineers depend on these services to ship work without rebuilding the same foundations. A dependable component can encode years of accessibility, interaction, brand, and engineering knowledge.

Provisioning dominates design-system conversations partly because it is easy to demonstrate. A component can be shown. A roadmap can count it. A team can announce its release.

The trouble starts when visible supply becomes a proxy for system health.

More components may mean better coverage. They may also mean a library is accumulating variants it cannot support. More documentation may indicate stronger enablement. It may also indicate that people cannot find an answer without reading a small encyclopedia. A higher adoption rate may indicate trust. It may also reflect a mandate teams work around in private.

Provisioning metrics describe supply. They do not automatically describe value.

When provisioning fails, teams rebuild foundations locally, quality varies by product, and the organization pays for the same interface decisions many times. When provisioning is the only well-funded service, the library can grow while the organization becomes less able to keep that library coherent.

Design libraries belong here. They are one provisioned service of the larger system, alongside the services that make those libraries usable and durable.

## Regulating: how coherence survives change

**Regulating services** keep the system from becoming an incoherent pile of individually reasonable decisions.

They include:

- ownership and decision rights;
- contribution and review models;
- quality assurance and accessibility review;
- versioning, migration, and deprecation;
- criteria for adding or rejecting shared assets;
- mechanisms for resolving conflicting standards;
- rules for experimentation and graduation into infrastructure.

Leaders, central teams, and product teams depend on these services to know what is standard, who can change it, and when divergence is allowed. The word _regulating_ can sound bureaucratic. In practice, regulation is how a shared system remains capable of change without becoming arbitrary.

Local exceptions are the usual test. When a product team needs a pattern the shared library does not handle, the organization still has to decide whether the exception stays local, whether it exposes a general gap, who evaluates it, and how other teams learn from the result. Without that regulating service, local solutions accumulate, and later convergence is expensive.

Governance is the feedback and authority that makes those decisions possible while the exception is still small. When regulating services fail, the organization discovers its standards only after several of them already have dependents.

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

Designers, engineers, and product teams depend on these services to use the shared work correctly, recover when it breaks, and contribute improvements without waiting for a central team to notice every gap. Supporting work is often described as helping people use the system. That understates it.

Support is also how the system learns. Every repeated question is evidence about documentation, naming, discoverability, or product fit. Every difficult migration reveals assumptions embedded in the library. Every exception can expose a need the central team could not see from its position.

This is why support cannot be treated only as ticket closure. A ticket queue can resolve individual requests while discarding the pattern they collectively reveal.

Research on design-system adoption points the same way. In a 2025 case study of SAP Fiori, stakeholders identified knowledge gaps, slow evolution, limited flexibility, and fragmented documentation as barriers. The proposed response involved distributing ownership and improving how knowledge moved across teams, in addition to adding assets.[^2]

When supporting services fail, adoption stalls even if the library is complete. Teams work around the system, maintenance concentrates on a few people, and the organization loses the feedback that would have improved the assets.

## Cultural: why coherence means something

**Cultural services** produce shared meaning. That includes both meaning inside the organization and a coherent experience for customers.

They include:

- a common design language and critique norms;
- product identity that holds across surfaces;
- trust in how shared decisions are made;
- a sense that teams contribute to something larger than a local backlog;
- continuity across products and customer touchpoints;
- external reputation and internal professional pride.

Employees, leaders, and customers depend on these services, even when nobody lists them on a design-system roadmap. “Culture” can become a vague container for anything difficult to measure. The claim has to stay specific.

A coherent design language can reduce the cognitive cost of moving between teams. A transparent contribution model can signal that expertise is welcome outside a central group. A system that consistently encodes accessibility can make inclusive practice part of organizational identity rather than an optional review step. Continuity across products can make the organization recognizable to the people who use it.

When cultural services fail, the signs are often technical. Teams detach components, maintain shadow libraries, and route around governance. Those actions carry information about trust, belonging, and whether the shared system still means anything.

## The services are interconnected

A workshop may support learning, regulate contributions, and strengthen culture at the same time. Documentation may provision instructions while preserving shared decisions. A component may express brand identity and enforce accessibility requirements.

The four categories are diagnostic lenses. They make visible services that disappear when management looks only at outputs. The useful question is which forms of value an activity produces, and what happens if the organization stops doing it.

The services also depend on one another. Design libraries without regulation become a catalog of competing standards. Regulation without support becomes a policy nobody can follow. Support without provisioning has little shared material to teach. Cultural meaning without the other three has little shared practice to attach to.

This is why the system is complex in the practical sense: changing one service changes the load on the others. Faster provisioning increases the need for review, education, and support. Weak trust makes every regulating decision more expensive. A neglected supporting service shows up later as poor adoption of assets that looked complete on paper.

The goal is a mix of services that fits the organization. A small company may rely on close relationships and lightweight regulation. A large multi-brand enterprise may need explicit decision structures, dedicated enablement, and several provisioning layers.

## Socio-technical, and therefore hard to inventory

A design library can be specified as an artifact. A design service system cannot. Whether teams treat the library as the standard, whether contributors have time and recognition, and whether product teams trust the decisions behind the components are social conditions. They decide whether the technical work holds.

Service science describes a service system as a configuration of people, technology, organizations, and shared information that interact to create value.[^3] That definition fits here. A design-system team does not manufacture consistency and hand it to product teams. It provides assets, constraints, knowledge, and support. Product teams interpret and apply them. Leaders supply mandate and resources. Engineering systems translate standards into running software. Customers experience the result.

Value is created through those interactions. No design library can do it alone.

One tradition of socio-technical study has a durable finding: optimizing the technical part alone can make the whole system worse.[^4] A faster library, a new generator, or a more complete token set can improve the visible artifact while leaving ownership, learning, and trust unchanged.

## From the framework to the leadership conversation

The framework makes the design service system discussable as a set of services the business depends on. Design libraries remain part of that set. They sit beside the regulating, supporting, and cultural services that determine whether the libraries stay useful.

The next article takes this map into the leadership conversation: from which design libraries the organization needs to which design services it needs.

[^1]: Millennium Ecosystem Assessment, _Ecosystems and Human Well-being: A Framework for Assessment_ (2003). Source for the provisioning, regulating, cultural, and supporting categories. [PDF](https://www.millenniumassessment.org/documents/document.300.aspx.pdf)

[^2]: Carola Seyffarth et al., “Improving Design System Adoption with Inner Source,” _CHI EA ’25_ (2025). The case study reports knowledge, evolution, flexibility, and documentation barriers and proposes shared ownership mechanisms. [ACM Digital Library](https://dl.acm.org/doi/10.1145/3706599.3706705)

[^3]: Jim Spohrer, Stephen L. Vargo, Nathan Caswell, and Paul P. Maglio, “The Service System Is the Basic Abstraction of Service Science” (2008). The paper defines service systems as configurations of people, technology, organizations, and shared information that interact to co-create value. [PDF](https://sdlogic.net/pdf/The_Service_System_Is_the_Basic_Abstraction_of_Ser.pdf)

[^4]: Eric Trist, “The Evolution of Socio-Technical Systems: A Conceptual Framework and an Action Research Program” (1981). Trist describes social and technical systems as distinct but interdependent and argues that optimizing either alone suboptimizes the whole. [PDF](https://ia801606.us.archive.org/8/items/39120320010110/39120320010110.pdf)
