import "./CapabilityPillarsSection.scss";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { getReducedMotion, ScrollTrigger, subscribeReducedMotion } from "./motion/gsap";
import {
  createStickyFrameEdgeMotion,
  createStickyPanelScrub,
  stickyPanelProgressForIndex,
} from "./motion/stickyPanels";

type CapabilityPillar = {
  headline: string;
  id: string;
  label: string;
  name: string;
  oneLiner: string;
  proof: string;
};

const PILLARS: CapabilityPillar[] = [
  {
    id: "technology",
    name: "Technology",
    label: "01 / Technology",
    headline: "Technology Built to Empower",
    oneLiner:
      "I design and build the technical foundations teams share: design systems, design tooling, and AI workflows. The work has to scale across many products and teams, and stay flexible enough for people to solve the problems in front of them.",
    proof:
      "That includes consumer and enterprise design systems, shared platforms, and AI workflows for design and engineering, from technical leadership at Nike to design system work with organizations such as the City of Portland, Memorial Sloan Kettering, and Science Magazine.",
  },
  {
    id: "people",
    name: "People",
    label: "02 / People",
    headline: "Empowering People to Excel",
    oneLiner:
      "I help designers and engineers learn shared systems, practice the work, and contribute what they know. Enablement, education, and mentoring are how people get to do their best work with each other.",
    proof:
      "That includes workshops, pair programming, coaching, and champion networks, as well as exploring cutting edge technologies to help people adapt in this changing landscape.",
  },
  {
    id: "organization",
    name: "Organization",
    label: "03 / Organization",
    headline: "Excelling Organizations",
    oneLiner:
      "I help organizations create the conditions for this work to last: leadership, structure, and governance. Shared technology and skilled people hold when priorities, ownership, and decisions stay clear.",
    proof:
      "That includes roadmap, stakeholder leadership, and the operating habits that keep design engineering coherent as teams and priorities change.",
  },
];

export function CapabilityPillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const lenis = useLenis();
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  useEffect(() => {
    if (reducedMotion) {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId) document.getElementById(hashId)?.scrollIntoView({ block: "start" });
      return;
    }

    const section = sectionRef.current;
    const chrome = chromeRef.current;
    if (!section || !chrome) return;

    const panels = panelRefs.current.filter((el): el is HTMLElement => el != null);
    if (panels.length !== PILLARS.length) return;

    const cleanupScrub = createStickyPanelScrub({
      onIndexChange: setActiveIndex,
      panels,
      trigger: section,
    });
    const cleanupFrame = createStickyFrameEdgeMotion({
      target: chrome,
      trigger: section,
    });

    const seekHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      const hashIndex = PILLARS.findIndex((pillar) => pillar.id === hashId);
      if (hashIndex === 0) {
        section.scrollIntoView({ block: "start" });
        return;
      }
      if (hashIndex > 0) {
        scrollSectionToPanelProgress(section, hashIndex, PILLARS.length, lenis);
      }
    };

    seekHash();
    const hashTimer = window.setTimeout(seekHash, 80);

    const onResize = () => ScrollTrigger.refresh();
    const onHashChange = () => seekHash();
    window.addEventListener("resize", onResize);
    window.addEventListener("hashchange", onHashChange);

    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      seekHash();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(hashTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", onHashChange);
      cleanupFrame?.();
      cleanupScrub?.();
    };
  }, [lenis, reducedMotion]);

  const activeName = PILLARS[activeIndex]?.name ?? "";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className={`pillars${reducedMotion ? " pillars--reduced" : ""}`}
    >
      <div className="pillars__sticky">
        <div className="pillars__frame">
          {reducedMotion ? (
            <div ref={chromeRef} className="pillars__chrome">
              <h2 className="page__kicker pillars__kicker" id="capabilities-heading">
                Practice
              </h2>
              <ul className="pillars__stack">
                {PILLARS.map((pillar) => (
                  <li
                    className="pillars__panel pillars__panel--static"
                    id={pillar.id}
                    key={pillar.id}
                  >
                    <PillarCopy pillar={pillar} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div ref={chromeRef} className="pillars__chrome">
              <h2 className="page__kicker pillars__kicker" id="capabilities-heading">
                Practice
              </h2>
              <p aria-atomic="true" aria-live="polite" className="visually-hidden">
                {activeName ? `Showing ${activeName}` : null}
              </p>
              <ul className="visually-hidden">
                {PILLARS.map((pillar) => (
                  <li key={pillar.id}>
                    <PillarCopy pillar={pillar} />
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="pillars__body">
                <ol className="pillars__index">
                  {PILLARS.map((pillar, index) => (
                    <li
                      className={`pillars__index-item${index === activeIndex ? " is-active" : ""}`}
                      key={pillar.id}
                    >
                      <span className="pillars__index-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="pillars__index-title">{pillar.name}</span>
                    </li>
                  ))}
                </ol>
                <div className="pillars__stage">
                  {PILLARS.map((pillar, index) => (
                    <article
                      ref={(el) => {
                        panelRefs.current[index] = el;
                      }}
                      className="pillars__panel"
                      id={pillar.id}
                      key={pillar.id}
                    >
                      <PillarCopy pillar={pillar} />
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PillarCopy({ pillar }: { pillar: CapabilityPillar }) {
  return (
    <>
      <p className="pillars__label">{pillar.label}</p>
      <h3 className="pillars__headline">{pillar.headline}</h3>
      <p className="pillars__one-liner">{pillar.oneLiner}</p>
      <p className="pillars__proof">{pillar.proof}</p>
    </>
  );
}

/** Align page scroll with stickyPanels scrub so a fragment shows the hashed panel. */
function scrollSectionToPanelProgress(
  section: HTMLElement,
  index: number,
  count: number,
  lenis: ReturnType<typeof useLenis>,
) {
  if (count <= 1 || index <= 0) return;

  const chromeRaw =
    getComputedStyle(document.documentElement).getPropertyValue("--chrome-height").trim() ||
    "3.5rem";
  const chromePx = Number.parseFloat(chromeRaw) * (chromeRaw.endsWith("rem") ? 16 : 1);
  const absoluteTop = section.getBoundingClientRect().top + window.scrollY;
  const startY = absoluteTop - chromePx;
  const endY = absoluteTop + section.offsetHeight - window.innerHeight;
  const progress = stickyPanelProgressForIndex(index, count);
  const targetY = startY + progress * Math.max(0, endY - startY);

  if (lenis) {
    lenis.scrollTo(targetY, { immediate: true });
  } else {
    window.scrollTo({ behavior: "instant", top: targetY });
  }
  ScrollTrigger.refresh();
  ScrollTrigger.update();
}
