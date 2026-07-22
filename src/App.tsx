import "./App.scss";

export function App() {
  return (
    <main className="page">
      <header className="page__identity">
        <h1 className="page__name">Joseph Karasek</h1>
        <p className="page__title">Lead Design Engineer</p>
      </header>

      <p className="page__promise">
        I build the platform infrastructure and adoption habits that help organizations ship
        consistent design at scale—without drowning in fragmentation or AI hype.
      </p>

      <section className="page__about" aria-labelledby="about-heading">
        <h2 id="about-heading" className="visually-hidden">
          About
        </h2>
        <p>
          I architect enterprise design platforms and the enablement patterns that turn fragmented
          teams into consistent shippers. From consumer to enterprise scale, I&apos;ve consolidated
          legacy systems, grown contributor communities, and pioneered AI workflows that design and
          engineering leaders can actually adopt.
        </p>
      </section>

      <section className="page__expertise" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading" className="page__section-heading">
          Expertise
        </h2>

        <ul className="page__pillars">
          <li className="pillar">
            <h3 className="pillar__headline">Platform architecture that scales</h3>
            <p className="pillar__one-liner">
              Engineering directors get consolidation and measurable performance; design directors
              get a stable foundation their teams can build on.
            </p>
            <p className="pillar__proof">
              Led consolidation of legacy design systems into Podium at Nike—84% smaller component
              bundles and 15% page-load improvement on Nike.com.
            </p>
          </li>

          <li className="pillar">
            <h3 className="pillar__headline">Design systems as product infrastructure</h3>
            <p className="pillar__one-liner">
              Design leaders gain shared language and velocity; engineering leaders gain tokens,
              components, and pipelines that reduce rework.
            </p>
            <p className="pillar__proof">
              Built consumer and enterprise design systems from concept to adoption—including an
              enterprise system across 200+ internal products, plus consulting work for Science
              Magazine, Puppet, and Memorial Sloan Kettering.
            </p>
          </li>

          <li className="pillar">
            <h3 className="pillar__headline">Enablement that drives adoption</h3>
            <p className="pillar__one-liner">
              Cross-org alignment through hands-on coaching, not slide decks—mentoring that turns
              skeptics into champions.
            </p>
            <p className="pillar__proof">
              Grew a 250+ contributor community on Nike&apos;s enterprise design system through
              champion networks, workshops, pair programming, and stakeholder partnership on roadmap
              and delivery.
            </p>
          </li>

          <li className="pillar">
            <h3 className="pillar__headline">AI workflows teams can trust</h3>
            <p className="pillar__one-liner">
              Design and engineering directors get AI that respects design language—not hype that
              creates more fragmentation.
            </p>
            <p className="pillar__proof">
              Built an MCP server for AI-assisted design system access and a Code-to-Design workflow
              for variation complexity teams had accepted as unsolvable; selected for Nike&apos;s AI
              Tiger Team.
            </p>
          </li>
        </ul>
      </section>

      <section className="page__contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="page__section-heading">
          Let&apos;s talk
        </h2>
        <ul className="page__contact-links">
          <li>
            <a href="tel:+17202993215">720-299-3215</a>
          </li>
          <li>
            <a href="mailto:jozin.joe@gmail.com">jozin.joe@gmail.com</a>
          </li>
          <li>
            <a href="https://linkedin.com/in/joe-karasek">LinkedIn</a>
          </li>
          <li>
            <a href="https://github.com/joekarasek">GitHub</a>
          </li>
        </ul>
      </section>
    </main>
  );
}
