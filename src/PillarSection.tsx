import { useRef } from "react";

import { RevealIn } from "./motion/RevealIn";
import { RevealLines } from "./motion/RevealLines";

type ViewAlign = "center" | "end" | "inset-end" | "inset-start" | "start";

type PillarSectionProps = {
  align?: ViewAlign;
  headline: string;
  id: string;
  label: string;
  oneLiner: string;
  proof: string | string[];
};

export function PillarSection({
  align = "start",
  headline,
  id,
  label,
  oneLiner,
  proof,
}: PillarSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const proofItems = Array.isArray(proof) ? proof : [proof];

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      className="page__view page__view--pillar"
      id={id}
    >
      <div className={`page__view-inner page__view-inner--${align} pillar`}>
        <RevealIn as="p" className="pillar__label" scrollTriggerRef={sectionRef}>
          {label}
        </RevealIn>
        <RevealLines
          as="h2"
          className="pillar__headline"
          delay={0.02}
          id={`${id}-heading`}
          scrollTriggerRef={sectionRef}
        >
          {headline}
        </RevealLines>
        <RevealIn as="p" className="pillar__one-liner" delay={0.04} scrollTriggerRef={sectionRef}>
          {oneLiner}
        </RevealIn>
        <div className="pillar__proof">
          {proofItems.map((item, index) => (
            <RevealIn
              as="p"
              className="pillar__proof-line"
              delay={0.07 + index * 0.04}
              key={item}
              scrollTriggerRef={sectionRef}
            >
              {item}
            </RevealIn>
          ))}
        </div>
      </div>
    </section>
  );
}
