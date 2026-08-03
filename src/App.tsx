import "./App.scss";

import { useRef } from "react";

import { ChromeHeader } from "./ChromeHeader";
import { PillarSection } from "./PillarSection";
import { ScrollProgress } from "./ScrollProgress";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { RevealIn } from "./motion/RevealIn";
import { RevealLines } from "./motion/RevealLines";

export function App() {
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <ScrollProgress />
      <ChromeHeader />
      <main className="page">
        <section aria-labelledby="name-heading" className="page__view page__view--hook" id="top">
          <div className="page__view-inner page__view-inner--start page__hook">
            <RevealIn as="div" className="page__portrait-wrap" immediate>
              <img
                alt="Joseph Karasek"
                className="page__portrait"
                decoding="async"
                height={112}
                loading="eager"
                src="/portrait-about.jpg"
                width={112}
              />
            </RevealIn>
            <RevealLines
              as="h1"
              className="page__name"
              delay={0.12}
              holdVisible
              immediate
              id="name-heading"
            >
              Joseph Karasek
            </RevealLines>
            <RevealIn as="p" className="page__title" delay={0.28} immediate>
              Lead Design Engineer
            </RevealIn>
            <RevealLines as="p" className="page__promise" delay={0.4} holdVisible={false} immediate>
              Platforms that hold. Habits that spread. Agent systems that organize design work at
              scale.
            </RevealLines>
          </div>
        </section>

        <section
          ref={aboutRef}
          aria-labelledby="about-heading"
          className="page__view page__view--about"
          id="about"
        >
          <div className="page__view-inner page__view-inner--end page__about">
            <h2 className="visually-hidden" id="about-heading">
              About
            </h2>
            <RevealLines
              as="p"
              className="page__about-text"
              holdVisible
              scrollTriggerRef={aboutRef}
            >
              Design orgs stall when systems splinter and AI shows up without structure. My work
              sits at the intersection: enterprise platforms teams adopt, contributor communities
              that grow, and agent workflows designers actually use.
            </RevealLines>
          </div>
        </section>

        <SelectedWorkSection />

        <PillarSection
          align="inset-start"
          headline="Platforms that consolidate and perform"
          id="engineering"
          label="01 / Engineering"
          oneLiner="One foundation instead of ten. Faster pages. Less rework for every team downstream."
          proof="Architecture that replaces splintered libraries with one foundation teams can trust and extend."
        />

        <PillarSection
          align="end"
          headline="Design systems as infrastructure"
          id="design"
          label="02 / Design"
          oneLiner="Shared language for designers. Shared components for engineers. One source of truth, not a side project."
          proof="Systems treated as shared infrastructure — from consumer surfaces to internal product suites."
        />

        <PillarSection
          align="start"
          headline="Adoption through enablement"
          id="leadership"
          label="03 / Leadership"
          oneLiner="Champions, not mandates. Coaching that turns skeptics into contributors."
          proof="Workshops, pair programming, and champion networks — plus roadmap ownership through leadership transitions."
        />

        <PillarSection
          align="inset-end"
          headline="Agent systems for design work"
          id="ai"
          label="04 / AI"
          oneLiner="AI that respects your design language. Workflows that empower designers without replacing them."
          proof="Selected for Nike's AI Tiger Team. Shaping AI-readable design protocols as the next layer beyond shared components."
        />

        <section
          ref={contactRef}
          aria-labelledby="contact-heading"
          className="page__view page__view--contact"
          id="contact"
        >
          <div className="page__view-inner page__view-inner--start page__contact">
            <RevealLines
              as="h2"
              className="page__section-heading"
              holdVisible
              id="contact-heading"
              resolveAtEnd
              scrollTriggerRef={contactRef}
            >
              Let&apos;s talk
            </RevealLines>
            <RevealIn
              as="p"
              className="page__contact-intro"
              delay={0.04}
              resolveAtEnd
              scrollTriggerRef={contactRef}
            >
              If your teams are fighting fragmentation, or trying to make AI useful for designers,
              I&apos;d like to hear what you&apos;re building.
            </RevealIn>
            <ul className="page__contact-links">
              <RevealIn as="li" delay={0.08} resolveAtEnd scrollTriggerRef={contactRef}>
                <a href="mailto:jozin.joe@gmail.com">jozin.joe@gmail.com</a>
              </RevealIn>
              <RevealIn as="li" delay={0.11} resolveAtEnd scrollTriggerRef={contactRef}>
                <a
                  href="https://linkedin.com/in/joe-karasek"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </RevealIn>
              <RevealIn as="li" delay={0.14} resolveAtEnd scrollTriggerRef={contactRef}>
                <a href="tel:+17202993215">720-299-3215</a>
              </RevealIn>
              <RevealIn as="li" delay={0.17} resolveAtEnd scrollTriggerRef={contactRef}>
                <a href="https://github.com/joekarasek" rel="noopener noreferrer" target="_blank">
                  GitHub
                </a>
              </RevealIn>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
