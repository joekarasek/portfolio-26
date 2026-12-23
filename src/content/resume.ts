export type ResumeHighlight = {
  detail: string;
  label: string;
};

export type ResumeRole = {
  company: string;
  highlights: ResumeHighlight[];
  period: string;
  summary: string;
  title: string;
};

export type ResumeEducation = {
  credential: string;
  detail: string;
};

export const resumeAbout =
  "Systems-oriented engineering leader at the intersection of design, engineering, and AI. I architect enterprise-scale platforms, pioneer AI-powered workflows, and drive cross-organizational adoption backed by measurable business impact. Known for making the complex accessible through scalable systems, hands-on enablement, and deeper collaboration across disciplines.";

export const resumeExperience: ResumeRole[] = [
  {
    company: "Nike",
    highlights: [
      {
        detail:
          "Led the consolidation of legacy design systems into Podium, a foundational platform Nike had pursued for nearly a decade. Defined architecture, built foundational code, and directed cross-functional teams. Delivered 84% smaller component bundles and a 15% page load improvement on Nike.com. Now evolving the strategy from consolidation to ecosystem governance: conducting technical analyses of domain-level libraries, authoring the strategic narrative for multi-system coordination, and aligning stakeholders across competing teams.",
        label: "Systems Architecture & Platform Strategy",
      },
      {
        detail:
          "Pioneered AI-powered workflows redefining how design and engineering collaborate. Built an MCP server for AI-assisted design system access at enterprise scale. Created a Code-to-Design workflow solving variation complexity teams had accepted as unsolvable. Shaping the long-term vision for design system infrastructure: positioning shared specs and AI-readable design protocols as the next evolution beyond shared component libraries. Selected for the cross-functional AI Tiger Team.",
        label: "AI Innovation & Technical Vision",
      },
      {
        detail:
          "Drove design system adoption and built a network of champions across departments through hands-on partnership with engineering leads and directors. Mentored engineers and designers through workshops, pair programming, and 1:1 coaching on design system usage, AI tooling, and modern frontend practices. Partnered with engineering leadership on AI enablement patterns, implementing AI-consumable documentation and workflows that enable accurate usage of Nike's design language through AI-assisted development.",
        label: "Cross-Organizational Enablement",
      },
      {
        detail:
          "Owned roadmap planning, stakeholder communication, and delivery management for the design systems team. Made strategic trade-offs across competing priorities and acted as project manager during leadership transitions. Established a team culture of action, ownership, and cross-functional collaboration that scaled across global contributors.",
        label: "Operational & Strategic Leadership",
      },
      {
        detail:
          "Previously built Nike's Enterprise Design System from concept to adoption across 200+ internal products within three years, growing a contributor community of 250+ engineers and designers.",
        label: "Enterprise Design System",
      },
    ],
    period: "2021–Present",
    summary:
      "Technical lead for Nike's design systems, spanning both consumer-facing and enterprise platforms. Architecting systems, driving adoption, and supporting product-level libraries across teams while evolving the broader design system strategy toward ecosystem governance for a fast-moving, AI-powered future.",
    title: "Lead Design Engineer",
  },
  {
    company: "Streem",
    highlights: [
      {
        detail:
          "Built a scalable, collaborative design system for Streem's augmented-reality platform, including repository structure, design tokens, UI components, and delivery pipelines.",
        label: "Design System Implementation",
      },
      {
        detail:
          "Led a company-wide interface audit and rapidly prototyped AR overlays and new UX features, accelerating product development.",
        label: "Interface Audit & Prototyping",
      },
    ],
    period: "2020–2021",
    summary:
      "Front-end technical lead shaping Streem's first design system and advancing AR product design with scalable engineering solutions.",
    title: "Senior Engineer",
  },
  {
    company: "Knapsack (formerly Basalt)",
    highlights: [
      {
        detail:
          "Co-architected Knapsack, a design-system documentation and management platform adopted by major enterprises, including T. Rowe Price, Edward Jones, and the Associated Press, and instrumental in securing a $17M venture investment.",
        label: "Product Co-Architect",
      },
      {
        detail:
          "Provided technical leadership and support for clients such as Pega Systems, Memorial Sloan Kettering, the City of Portland, Science Magazine, Puppet, and others; established design systems, component libraries, and scalable front-end architecture tailored to diverse business needs.",
        label: "Design System Consulting",
      },
    ],
    period: "2017–2020",
    summary:
      "Lead consultant and design-system specialist helping enterprise clients architect, build, and scale design platforms and front-end infrastructure.",
    title: "Senior Engineer",
  },
  {
    company: "Hello World",
    highlights: [
      {
        detail:
          "Directed the build of 60+ custom websites for dental clients in one year, mentoring and supervising a junior engineer in the process.",
        label: "High-Volume Site Delivery",
      },
      {
        detail:
          "Created server-provisioning scripts, templating patterns, and an internal accounting/CRM system to streamline operations.",
        label: "Tooling & Platform Development",
      },
    ],
    period: "2016–2018",
    summary:
      "Full-stack engineer delivering high-volume custom websites and creating internal tools to streamline operations for small to mid-size clients.",
    title: "Web Engineer",
  },
];

export const resumeEducation: ResumeEducation[] = [
  {
    credential: "Master of Environmental Science and Management",
    detail: "Portland State University · Magna Cum Laude · 2014",
  },
  {
    credential: "Bachelor of Science, Environmental Studies",
    detail: "Washington University in St. Louis · 2009",
  },
];
