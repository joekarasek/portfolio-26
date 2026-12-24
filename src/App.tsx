import "./App.scss";

import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { CapabilityPillarsSection } from "./CapabilityPillarsSection";
import { ContactSection } from "./ContactSection";
import { SiteMeta } from "./SiteMeta";
import { getPublishedArticles, groupArticlesBySeries } from "./content/articles";
import { gsap, prefersReducedMotion } from "./motion/gsap";
import { RevealIn } from "./motion/RevealIn";
import { RevealLines } from "./motion/RevealLines";

const CLAIMS = ["Libraries.", "Services.", "Judgment."] as const;

const ABOUT_FACTS = [
  { label: "Practice", value: "Design engineering, systems, leadership" },
  { label: "Focus", value: "Platforms teams can adopt" },
  { label: "Based in", value: "Portland, Oregon" },
  { label: "Background", value: "Environmental science and management" },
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
    const role = hook.querySelector(".page__title");
    const claims = hook.querySelectorAll(".page__claim");
    if (!name || !role || !claims.length) return;

    const targets = [name, role, ...claims];

    if (prefersReducedMotion()) {
      root.classList.add("hook-ready");
      gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      return;
    }

    gsap.set(targets, { autoAlpha: 0, y: 10 });
    root.classList.add("hook-ready");

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.to(name, { autoAlpha: 1, duration: 0.5, y: 0 });
    timeline.to(role, { autoAlpha: 1, duration: 0.38, y: 0 }, "-=0.26");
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
            <p className="page__title">Design engineering, systems, leadership</p>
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
                <RevealLines as="p" className="page__about-text" scrollTriggerRef={aboutRef}>
                  I work on what an organization can reliably get from design. Shared libraries
                  matter, and they are only the visible part. Platforms, contributor habits, and AI
                  workflows hold when teams can adopt them, keep decisions coherent, and keep
                  shipping with judgment.
                </RevealLines>
                <RevealIn
                  as="p"
                  className="page__about-bio"
                  delay={0.05}
                  scrollTriggerRef={aboutRef}
                >
                  I have more than a decade in design and engineering. I work where those practices
                  meet AI: building platforms teams can adopt, helping people across an organization
                  use them, and making the complicated parts easier to share. Consulting work has
                  included Pega Systems, Memorial Sloan Kettering, and the City of Portland.
                </RevealIn>
                <RevealIn
                  as="p"
                  className="page__about-bio"
                  delay={0.1}
                  scrollTriggerRef={aboutRef}
                >
                  I live in Portland, Oregon. I have a background in environmental science and a
                  master&apos;s from Portland State University in Environmental Science and
                  Management, a background I carry into design systems and how digital design
                  organizations work.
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
