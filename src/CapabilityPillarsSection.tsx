import "./CapabilityPillarsSection.scss";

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
    id: "engineering",
    name: "Engineering",
    label: "01 / Engineering",
    headline: "Platforms that consolidate and perform",
    oneLiner:
      "One foundation instead of ten. Faster pages. Less rework for every team downstream.",
    proof:
      "Architecture that replaces splintered libraries with one foundation teams can trust and extend.",
  },
  {
    id: "design",
    name: "Design",
    label: "02 / Design",
    headline: "Design systems as infrastructure",
    oneLiner:
      "Shared language for designers. Shared components for engineers. One source of truth, not a side project.",
    proof:
      "Systems treated as shared infrastructure — from consumer surfaces to internal product suites.",
  },
  {
    id: "leadership",
    name: "Leadership",
    label: "03 / Leadership",
    headline: "Adoption through enablement",
    oneLiner: "Champions, not mandates. Coaching that turns skeptics into contributors.",
    proof:
      "Workshops, pair programming, and champion networks — plus roadmap ownership through leadership transitions.",
  },
  {
    id: "ai",
    name: "AI",
    label: "04 / AI",
    headline: "Agent systems for design work",
    oneLiner:
      "AI that respects your design language. Workflows that empower designers without replacing them.",
    proof:
      "Selected for Nike's AI Tiger Team. Shaping AI-readable design protocols as the next layer beyond shared components.",
  },
];

export function CapabilityPillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  useEffect(() => {
    if (reducedMotion) return;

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

    const hashId = window.location.hash.replace(/^#/, "");
    const hashIndex = PILLARS.findIndex((pillar) => pillar.id === hashId);
    if (hashIndex > 0) {
      scrollSectionToPanelProgress(section, hashIndex, PILLARS.length);
      setActiveIndex(hashIndex);
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      cleanupFrame?.();
      cleanupScrub?.();
    };
  }, [reducedMotion]);

  const activeName = PILLARS[activeIndex]?.name ?? "";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className={`pillars${reducedMotion ? " pillars--reduced" : ""}`}
    >
      <div className="pillars__sticky">
        <div className="pillars__frame">
          <h2 className="visually-hidden" id="capabilities-heading">
            Capabilities
          </h2>

          {reducedMotion ? (
            <div ref={chromeRef} className="pillars__chrome">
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
            <>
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
              <div ref={chromeRef} aria-hidden="true" className="pillars__chrome">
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
            </>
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

  window.scrollTo({ behavior: "instant", top: targetY });
  ScrollTrigger.refresh();
}
