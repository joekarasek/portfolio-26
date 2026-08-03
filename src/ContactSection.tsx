import { useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "./motion/gsap";
import { killScrollTimeline } from "./motion/scrollFade";

const BEATS = [
  "Agentic Design Systems.",
  "Design Engineering Tools.",
  "Digital Experiences that raise the bar.",
] as const;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const beatsRef = useRef<HTMLUListElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const beats = beatsRef.current?.querySelectorAll<HTMLElement>(".page__contact-beat");
    const heading = headingRef.current;
    const links = linksRef.current?.querySelectorAll<HTMLElement>("li");

    if (!section || !beats?.length || !heading || !links?.length) return;
    if (prefersReducedMotion()) return;

    gsap.set(beats, { opacity: 0, x: 48 });
    gsap.set(heading, { opacity: 0, y: 28 });
    gsap.set(links, { opacity: 0, y: 20 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        end: "bottom bottom",
        invalidateOnRefresh: true,
        scrub: 1,
        start: "top 62%",
        trigger: section,
      },
    });

    timeline.to(beats, {
      duration: 0.7,
      ease: "power2.out",
      opacity: 1,
      stagger: 0.24,
      x: 0,
    });

    timeline.to({}, { duration: 0.28 });

    timeline.to(heading, {
      duration: 0.75,
      ease: "power2.out",
      opacity: 1,
      y: 0,
    });

    timeline.to({}, { duration: 0.26 });

    timeline.to(links, {
      duration: 0.55,
      ease: "power2.out",
      opacity: 1,
      stagger: 0.18,
      y: 0,
    });

    timeline.to({}, { duration: 0.4 });

    return () => {
      killScrollTimeline(timeline);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="page__view page__view--contact"
      id="contact"
    >
      <div className="page__contact">
        <ul ref={beatsRef} className="page__contact-beats">
          {BEATS.map((beat, index) => (
            <li
              className={`page__contact-beat page__contact-beat--${index + 1}`}
              key={beat}
            >
              {beat}
            </li>
          ))}
        </ul>
        <h2 ref={headingRef} className="page__contact-heading" id="contact-heading">
          Let&apos;s build something awesome!
        </h2>
        <ul ref={linksRef} className="page__contact-links">
          <li>
            <a href="mailto:joseph.karasek@gmail.com">joseph.karasek@gmail.com</a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/joe-karasek"
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
