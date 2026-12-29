import "./HomePage.scss";

import { useLayoutEffect, useRef } from "react";

import { getPublishedArticles, groupArticlesBySeries } from "../content/articles";
import { SiteLink } from "../layout/SiteLink";
import { SiteMeta } from "../layout/SiteMeta";
import { gsap, prefersReducedMotion } from "../motion/gsap";
import { RevealIn } from "../motion/RevealIn";
import { MOTION } from "../motion/tokens";
import { visit } from "../motion/visit";
import {
  essaySubtitleName,
  essayTitleName,
  seriesTitleName,
  useEssayShare,
  useHomeWritingFade,
  useRouteShare,
  vtStyle,
} from "../motion/viewTransition";
import { CapabilityPillarsSection } from "../sections/CapabilityPillarsSection";
import { ContactSection } from "../sections/ContactSection";

const CLAIMS = ["Technology.", "People.", "Organization."] as const;

const ABOUT_FACTS = [
  { label: "Practice", value: "Design engineering, design systems, AI workflows" },
  { label: "Focus", value: "Helping organizations build design engineering practices" },
  { label: "Ethos", value: "Empowering people creates excellence" },
  { label: "Based in", value: "Portland, Oregon" },
] as const;

export function HomePage() {
  const aboutRef = useRef<HTMLElement>(null);
  const hookRef = useRef<HTMLDivElement>(null);
  const writingRef = useRef<HTMLElement>(null);
  const publishedGroups = groupArticlesBySeries(getPublishedArticles());
  const shareAbout = useRouteShare("/about/");
  const writingRouteShare = useRouteShare("/writing/");
  const fadeHomeWriting = useHomeWritingFade();
  const shareWriting = writingRouteShare && !fadeHomeWriting;

  useLayoutEffect(() => {
    const hook = hookRef.current;
    const root = document.documentElement;

    if (!hook) return;

    const name = hook.querySelector(".page__name");
    const role = hook.querySelector(".page__title");
    const claims = hook.querySelectorAll(".page__claim");
    if (!name || !role || !claims.length) return;

    const targets = [name, role, ...claims];
    const skipSequence = prefersReducedMotion() || visit.clientNavigated;

    if (skipSequence) {
      root.classList.add("hook-ready");
      gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      return;
    }

    gsap.set(targets, { autoAlpha: 0, y: MOTION.revealY });
    root.classList.add("hook-ready");

    const timeline = gsap.timeline({ defaults: { ease: MOTION.ease } });
    timeline.to(name, { autoAlpha: 1, duration: MOTION.titleDuration, y: 0 });
    timeline.to(role, { autoAlpha: 1, duration: 0.42, y: 0 }, "-=0.26");
    timeline.to(
      claims,
      { autoAlpha: 1, duration: 0.42, stagger: MOTION.titleStagger, y: 0 },
      "-=0.22",
    );

    return () => {
      timeline.kill();
      root.classList.remove("hook-ready");
      gsap.set(targets, { clearProps: "opacity,visibility,transform" });
    };
  }, []);

  return (
    <>
      <SiteMeta
        description="Joe Karasek practices design engineering and design systems across technology, people, and organization. Essays on design service systems."
        path="/"
        title="Joe Karasek"
      />
      <main className="page">
        <section aria-labelledby="name-heading" className="page__view page__view--hook" id="top">
          <div ref={hookRef} className="page__view-inner page__hook">
            <h1 className="page__name" id="name-heading">
              Joe Karasek
            </h1>
            <p className="page__title">Design Engineering and Design&nbsp;Systems.</p>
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
            <RevealIn
              as="p"
              className="page__kicker"
              scrollTriggerRef={aboutRef}
              style={shareAbout ? vtStyle("about-kicker", "page-kicker") : undefined}
            >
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
                  delay={0.06}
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
                  delay={0.12}
                  scrollTriggerRef={aboutRef}
                >
                  I live in Portland, Oregon, and hold a Master&apos;s in Environmental Science and
                  Management from Portland State University. Studying environmental systems taught
                  me that managing complex systems takes a socio-technical lens, and that the best
                  solutions come from people with different expertise working together. I bring that
                  perspective to both the technical work I do and the organizational change I lead.
                </RevealIn>
              </div>
              <RevealIn className="page__about-aside" delay={0.1} scrollTriggerRef={aboutRef}>
                <dl className="page__about-facts">
                  {ABOUT_FACTS.map((fact) => (
                    <div className="page__about-fact" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <SiteLink className="page__about-more" to="/about/">
                  Full bio and resume
                </SiteLink>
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
              <RevealIn
                as="p"
                className="page__kicker"
                scrollTriggerRef={writingRef}
                style={shareWriting ? vtStyle("musings-kicker", "page-kicker") : undefined}
              >
                Musings
              </RevealIn>
              {publishedGroups.map((group, groupIndex) => (
                <RevealIn
                  className="page__writing-series"
                  delay={0.05 * groupIndex}
                  key={group.series}
                  scrollTriggerRef={writingRef}
                  skip={shareWriting}
                >
                  <div className="page__writing-intro">
                    <h2
                      className="page__writing-heading"
                      id={groupIndex === 0 ? "writing-heading" : undefined}
                      style={
                        shareWriting
                          ? vtStyle(seriesTitleName(group.series), "series-title")
                          : undefined
                      }
                    >
                      {group.series}
                    </h2>
                    {group.overview ? (
                      <p className="page__writing-summary">{group.overview}</p>
                    ) : null}
                  </div>
                  <div className="page__writing-index">
                    <ol className="page__writing-parts">
                      {group.articles.map((article) => (
                        <li key={article.slug}>
                          <HomeEssayLink article={article} />
                        </li>
                      ))}
                    </ol>
                    <div className="page__writing-actions">
                      <SiteLink className="page__writing-all" to="/writing/">
                        All musings
                      </SiteLink>
                    </div>
                  </div>
                </RevealIn>
              ))}
            </div>
          </section>
        ) : null}

        <ContactSection />
      </main>
    </>
  );
}

function HomeEssayLink({ article }: { article: ReturnType<typeof getPublishedArticles>[number] }) {
  const shareEssay = useEssayShare(article.slug);

  return (
    <SiteLink to={`/writing/${article.slug}/`}>
      <span>{String(article.order).padStart(2, "0")}</span>
      <span className="page__writing-part-copy">
        <span
          className="page__writing-part-title"
          style={shareEssay ? vtStyle(essayTitleName(article.slug), "essay-title") : undefined}
        >
          {article.title}
        </span>
        <span
          className="page__writing-part-subtitle"
          style={
            shareEssay ? vtStyle(essaySubtitleName(article.slug), "essay-subtitle") : undefined
          }
        >
          {article.subtitle}
        </span>
      </span>
    </SiteLink>
  );
}
