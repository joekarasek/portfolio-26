import "./SelectedWorkSection.scss";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { getReducedMotion, ScrollTrigger, subscribeReducedMotion } from "./motion/gsap";
import { createStickyFrameEdgeMotion, createStickyPanelScrub } from "./motion/stickyPanels";

type WorkProject = {
  context: string;
  id: string;
  outcome: string;
  proof: string;
  title: string;
};

const PROJECTS: WorkProject[] = [
  {
    id: "podium",
    title: "Podium",
    context: "Lead Design Engineer · Nike",
    outcome:
      "Consolidated legacy design systems into one foundation Nike had pursued for nearly a decade — architecture, foundational code, and cross-functional delivery.",
    proof: "84% smaller component bundles. 15% faster page loads on Nike.com.",
  },
  {
    id: "enterprise-ds",
    title: "Enterprise Design System",
    context: "Lead Design Engineer · Nike",
    outcome:
      "Built the enterprise system from concept to adoption — a shared language for internal product teams across the company.",
    proof: "200+ internal products. Contributor community of 250+ engineers and designers.",
  },
  {
    id: "knapsack",
    title: "Knapsack & consulting",
    context: "Senior Engineer · Knapsack",
    outcome:
      "Co-architected Knapsack, a design-system platform adopted by major enterprises, and led client systems across consulting engagements.",
    proof: "Science Magazine, Puppet, Memorial Sloan Kettering, and peers.",
  },
  {
    id: "podium-agents",
    title: "Podium Agents",
    context: "Lead Design Engineer · Nike",
    outcome:
      "A suite of AI agents designed to support the entire design-to-engineering process — organizing work, respecting the design language, and closing the handoff gap.",
    proof:
      "Multi-agent systems for design teams. MCP for design-system access. Code-to-Design for variation complexity.",
  },
];

export function SelectedWorkSection() {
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
    if (panels.length !== PROJECTS.length) return;

    const cleanupScrub = createStickyPanelScrub({
      onIndexChange: setActiveIndex,
      panels,
      trigger: section,
    });
    const cleanupFrame = createStickyFrameEdgeMotion({
      target: chrome,
      trigger: section,
    });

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

  const activeTitle = PROJECTS[activeIndex]?.title ?? "";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="work-heading"
      className={`work${reducedMotion ? " work--reduced" : ""}`}
      id="work"
    >
      <div className="work__sticky">
        <div className="work__frame">
          <h2 className="visually-hidden" id="work-heading">
            Selected work
          </h2>

          {reducedMotion ? (
            <div ref={chromeRef} className="work__chrome">
              <ul className="work__stack">
                {PROJECTS.map((project) => (
                  <li className="work__panel work__panel--static" key={project.id}>
                    <ProjectCopy project={project} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <p aria-atomic="true" aria-live="polite" className="visually-hidden">
                {activeTitle ? `Showing ${activeTitle}` : null}
              </p>
              <ul className="visually-hidden">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <ProjectCopy project={project} />
                  </li>
                ))}
              </ul>
              <div ref={chromeRef} aria-hidden="true" className="work__chrome">
                <p className="work__label">Selected work</p>
                <div className="work__stage">
                  {PROJECTS.map((project, index) => (
                    <article
                      ref={(el) => {
                        panelRefs.current[index] = el;
                      }}
                      className="work__panel"
                      key={project.id}
                    >
                      <ProjectCopy project={project} />
                    </article>
                  ))}
                </div>
                <ol className="work__index">
                  {PROJECTS.map((project, index) => (
                    <li
                      className={`work__index-item${index === activeIndex ? " is-active" : ""}`}
                      key={project.id}
                    >
                      <span className="work__index-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="work__index-title">{project.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCopy({ project }: { project: WorkProject }) {
  return (
    <>
      <h3 className="work__title">{project.title}</h3>
      <p className="work__context">{project.context}</p>
      <p className="work__outcome">{project.outcome}</p>
      <p className="work__proof">{project.proof}</p>
    </>
  );
}
