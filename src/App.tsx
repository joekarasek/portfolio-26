import "./App.scss";

import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { CapabilityPillarsSection } from "./CapabilityPillarsSection";
import { ContactSection } from "./ContactSection";
import { SiteMeta } from "./SiteMeta";
import { getPublishedArticles, groupArticlesBySeries } from "./content/articles";
import { gsap, prefersReducedMotion } from "./motion/gsap";
import { RevealIn } from "./motion/RevealIn";

const CLAIMS = ["Technology.", "People.", "Organization."] as const;

const ABOUT_FACTS = [
  { label: "Practice", value: "Design engineering, design systems, AI workflows" },
  { label: "Focus", value: "Helping organizations build design engineering practices" },
  { label: "Ethos", value: "Empowering people creates excellence" },
  { label: "Based in", value: "Portland, Oregon" },
] as const;

export function App() {
  const aboutRef = useRef<HTMLElement>(null);
  const hookRef = useRef<HTMLDivElement>(null);
  const hookSectionRef = useRef<HTMLElement>(null);
  const writingRef = useRef<HTMLElement>(null);
  const publishedGroups = groupArticlesBySeries(getPublishedArticles());

  useLayoutEffect(() => {
    const hook = hookRef.current;
    const section = hookSectionRef.current;
    const root = document.documentElement;

    if (!hook) return;

    const name = hook.querySelector(".page__name");
    const claims = hook.querySelectorAll(".page__claim");
    if (!name || !claims.length) return;

    const targets = [name, ...claims];

    if (prefersReducedMotion()) {
      root.classList.add("hook-ready");
      gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      return;
    }

    gsap.set(targets, { autoAlpha: 0, y: 10 });
    root.classList.add("hook-ready");

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.to(name, { autoAlpha: 1, duration: 0.5, y: 0 });
    timeline.to(claims, { autoAlpha: 1, duration: 0.38, stagger: 0.07, y: 0 }, "-=0.18");

    const fadeOut =
      section &&
      gsap.to(hook, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          end: "bottom top",
          scrub: 0.2,
          start: "bottom 5%",
          trigger: section,
        },
        y: -10,
      });

    return () => {
      timeline.kill();
      fadeOut?.scrollTrigger?.kill();
      fadeOut?.kill();
      root.classList.remove("hook-ready");
      gsap.set([hook, ...targets], { clearProps: "opacity,visibility,transform" });
    };
  }, []);

  return (
    <>
      <SiteMeta
        description="Joseph Karasek practices design engineering, systems, and leadership. Libraries, services, and judgment for organizational design work, with essays on design service systems."
        path="/"
        title="Joseph Karasek"
      />
      <main className="page">
        <section
          ref={hookSectionRef}
          aria-labelledby="name-heading"
          className="page__view page__view--hook"
          id="top"
        >
          <div ref={hookRef} className="page__view-inner page__hook">
            <h1 className="page__name" id="name-heading">
              Joseph Karasek
            </h1>
            <ul className="page__claims">
              {CLAIMS.map((claim) => (
                <li className="page__claim" key={claim}>
                  {claim}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          ref={aboutRef}
          aria-labelledby="about-heading"
          className="page__view page__view--about"
          id="about"
        >
          <div className="page__view-inner page__about">
            <RevealIn as="p" className="page__kicker" scrollTriggerRef={aboutRef}>
              About
            </RevealIn>
            <h2 className="visually-hidden" id="about-heading">
              About
            </h2>
            <div className="page__about-grid">
              <div className="page__about-copy">
                <RevealIn as="p" className="page__about-text" scrollTriggerRef={aboutRef}>
                  I build systems that bring technology and people together, so designers and
                  engineers can do their best work with each other. Great products require elegant
                  technical solutions (design systems, design tooling, AI workflows), people who
                  know how to use them (enablement, education, mentoring), and an organization set
                  up to support both (leadership, structure, governance). I&apos;m interested in how
                  organizations grow their design engineering and design technology capabilities
                  across all three.
                </RevealIn>
                <RevealIn
                  as="p"
                  className="page__about-bio"
                  delay={0.05}
                  scrollTriggerRef={aboutRef}
                >
                  I&apos;m a software engineer and design technologist with more than a decade of
                  experience working across both disciplines. I&apos;m currently a Lead Design
                  Engineer at Nike, where I provide technical leadership for design systems and
                  design technology enablement across digital product design. Before that, I led
                  design system work as a consultant for clients including the City of Portland,
                  Memorial Sloan Kettering, and Science Magazine.
                </RevealIn>
                <RevealIn
                  as="p"
                  className="page__about-bio"
                  delay={0.1}
                  scrollTriggerRef={aboutRef}
                >
                  I live in Portland, Oregon, and hold a Master&apos;s in Environmental Science and
                  Management from Portland State University. Studying environmental systems taught
                  me that managing complex systems takes a socio-technical lens, and that the best
                  solutions come from people with different expertise working together. I bring that
                  perspective to both the technical work I do and the organizational change I lead.
                </RevealIn>
              </div>
              <RevealIn className="page__about-aside" delay={0.08} scrollTriggerRef={aboutRef}>
                <dl className="page__about-facts">
                  {ABOUT_FACTS.map((fact) => (
                    <div className="page__about-fact" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link className="page__about-more" to="/about/">
                  Full bio and resume
                </Link>
              </RevealIn>
            </div>
          </div>
        </section>

        <CapabilityPillarsSection />

        {publishedGroups.length ? (
          <section
            ref={writingRef}
            aria-labelledby="writing-heading"
            className="page__view page__view--writing"
          >
            <div className="page__view-inner page__writing">
              <RevealIn as="p" className="page__kicker" scrollTriggerRef={writingRef}>
                Writing
              </RevealIn>
              {publishedGroups.map((group, groupIndex) => (
                <RevealIn
                  className="page__writing-series"
                  delay={0.04 * groupIndex}
                  key={group.series}
                  scrollTriggerRef={writingRef}
                >
                  <h2
                    className="page__writing-heading"
                    id={groupIndex === 0 ? "writing-heading" : undefined}
                  >
                    {group.series}
                  </h2>
                  {group.overview ? (
                    <p className="page__writing-summary">{group.overview}</p>
                  ) : null}
                  <ol className="page__writing-parts">
                    {group.articles.map((article) => (
                      <li key={article.slug}>
                        <Link to={`/writing/${article.slug}/`}>
                          <span>{String(article.order).padStart(2, "0")}</span>
                          {article.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </RevealIn>
              ))}
              <RevealIn
                className="page__writing-actions"
                delay={0.08}
                scrollTriggerRef={writingRef}
              >
                <Link className="page__writing-all" to="/writing/">
                  All writing
                </Link>
              </RevealIn>
            </div>
          </section>
        ) : null}

        <ContactSection />
      </main>
    </>
  );
}
