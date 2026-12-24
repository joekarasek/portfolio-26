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
    id: "engineering",
    name: "Engineering",
    label: "01 / Engineering",
    headline: "Platforms that consolidate and perform",
    oneLiner:
      "Shared libraries are what teams can pick up and use. One foundation instead of ten local copies.",
    proof:
      "Led consolidation of legacy design systems into Podium at Nike: 84% smaller component bundles, 15% faster page loads on Nike.com.",
  },
  {
    id: "design",
    name: "Design",
    label: "02 / Design",
    headline: "More than a component library",
    oneLiner:
      "A design service system is what the organization can reliably get from design, not the assets it can point to.",
    proof:
      "Built consumer and enterprise systems from concept to adoption: 200+ internal products at Nike, plus Science Magazine, Puppet, and Memorial Sloan Kettering in consulting.",
  },
  {
    id: "leadership",
    name: "Leadership",
    label: "03 / Leadership",
    headline: "The services a library cannot hold",
    oneLiner:
      "Ownership, support, and shared meaning keep the work coherent after the packages ship.",
    proof:
      "Grew a 250+ contributor community through workshops, pair programming, and cross-org champion networks. Also owned roadmap and stakeholder leadership through team transitions.",
  },
  {
    id: "ai",
    name: "AI",
    label: "04 / AI",
    headline: "Cheaper screens, harder alignment",
    oneLiner:
      "AI makes libraries easier to produce. Judgment, regulation, and support become the scarce work.",
    proof:
      "Selected for Nike's AI Tiger Team. Built an MCP server for design-system access and a Code-to-Design workflow for variation complexity teams had written off.",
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
