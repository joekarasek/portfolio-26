import "./App.scss";

import { useRef } from "react";
import { Link } from "react-router-dom";

import { CapabilityPillarsSection } from "./CapabilityPillarsSection";
import { ContactSection } from "./ContactSection";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { SiteMeta } from "./SiteMeta";
import { getPublishedArticles } from "./content/articles";
import { RevealIn } from "./motion/RevealIn";
import { RevealLines } from "./motion/RevealLines";

export function App() {
  const aboutRef = useRef<HTMLElement>(null);
  const featuredArticle = getPublishedArticles()[0];

  return (
    <>
      <SiteMeta
        description="Joseph Karasek is a lead design engineer building design platforms, contributor communities, and agent workflows."
        path="/"
        title="Joseph Karasek"
      />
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

        <CapabilityPillarsSection />

        <SelectedWorkSection />

        {featuredArticle ? (
          <section aria-labelledby="writing-heading" className="page__view page__view--writing">
            <div className="page__view-inner page__view-inner--start page__writing">
              <p className="page__writing-label">Latest writing</p>
              <h2 className="page__writing-heading" id="writing-heading">
                {featuredArticle.title}
              </h2>
              <p className="page__writing-summary">{featuredArticle.summary}</p>
              <Link className="page__writing-link" to={`/writing/${featuredArticle.slug}/`}>
                Read the article <span aria-hidden="true">→</span>
              </Link>
              <Link className="page__writing-all" to="/writing/">
                All writing
              </Link>
            </div>
          </section>
        ) : null}

        <ContactSection />
      </main>
    </>
  );
}
