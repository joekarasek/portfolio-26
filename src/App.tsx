import "./App.scss";

import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { CapabilityPillarsSection } from "./CapabilityPillarsSection";
import { ContactSection } from "./ContactSection";
import { SiteMeta } from "./SiteMeta";
import { getPublishedArticles } from "./content/articles";
import { gsap, prefersReducedMotion } from "./motion/gsap";
import { RevealLines } from "./motion/RevealLines";

const CLAIMS = ["Platforms.", "Habits.", "Judgment."] as const;

export function App() {
  const aboutRef = useRef<HTMLElement>(null);
  const hookRef = useRef<HTMLDivElement>(null);
  const featuredArticle = getPublishedArticles()[0];

  useLayoutEffect(() => {
    const hook = hookRef.current;
    if (!hook || prefersReducedMotion()) return;

    const name = hook.querySelector(".page__name");
    const role = hook.querySelector(".page__title");
    const claims = hook.querySelectorAll(".page__claim");
    if (!name || !role || !claims.length) return;

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.from(name, { duration: 0.55, y: 28 });
    timeline.from(role, { duration: 0.4, y: 12 }, "-=0.22");
    timeline.from(claims, { duration: 0.4, stagger: 0.08, y: 14 }, "-=0.16");

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <>
      <SiteMeta
        description="Joseph Karasek practices design engineering, systems, and leadership. Platforms, habits, and judgment for organizational design work."
        path="/"
        title="Joseph Karasek"
      />
      <main className="page">
        <section aria-labelledby="name-heading" className="page__view page__view--hook" id="top">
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
            <p className="page__kicker">About</p>
            <h2 className="visually-hidden" id="about-heading">
              About
            </h2>
            <RevealLines as="p" className="page__about-text" persist scrollTriggerRef={aboutRef}>
              I work on the organizational side of design engineering: systems thinking, enablement,
              and operational excellence. Platforms, contributor habits, and AI workflows only hold
              when teams can adopt them and keep shipping with judgment.
            </RevealLines>
          </div>
        </section>

        <CapabilityPillarsSection />

        {featuredArticle ? (
          <section aria-labelledby="writing-heading" className="page__view page__view--writing">
            <div className="page__view-inner page__writing">
              <p className="page__kicker">Writing</p>
              <h2 className="page__writing-heading" id="writing-heading">
                {featuredArticle.title}
              </h2>
              <p className="page__writing-summary">{featuredArticle.summary}</p>
              <div className="page__writing-actions">
                <Link className="page__writing-link" to={`/writing/${featuredArticle.slug}/`}>
                  Read the essay
                </Link>
                <Link className="page__writing-all" to="/writing/">
                  All writing
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <ContactSection />
      </main>
    </>
  );
}
