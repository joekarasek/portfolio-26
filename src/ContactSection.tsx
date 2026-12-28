import { useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "./motion/gsap";
import { killScrollTimeline } from "./motion/scrollFade";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const copy = copyRef.current;
    const links = linksRef.current?.querySelectorAll<HTMLElement>("li");

    if (!section || !heading || !copy || !links?.length) return;
    if (prefersReducedMotion()) {
      gsap.set([heading, copy, links], { clearProps: "opacity,y" });
      return;
    }

    gsap.set([heading, copy, links], { opacity: 0, y: 14 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        end: "bottom bottom",
        invalidateOnRefresh: true,
        scrub: 0.7,
        start: "top 88%",
        trigger: section,
      },
    });

    timeline.to(heading, {
      duration: 0.55,
      ease: "power2.out",
      opacity: 1,
      y: 0,
    });

    timeline.to(copy, {
      duration: 0.45,
      ease: "power2.out",
      opacity: 1,
      y: 0,
    });

    timeline.to(links, {
      duration: 0.45,
      ease: "power2.out",
      opacity: 1,
      stagger: 0.12,
      y: 0,
    });

    timeline.to({}, { duration: 0.55 });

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
        <p className="page__contact-kicker">Get in touch</p>
        <h2 ref={headingRef} className="page__contact-heading" id="contact-heading">
          Let&apos;s talk
        </h2>
        <p ref={copyRef} className="page__contact-copy">
          I&apos;m happy to talk with anyone about my work. If you want to compare notes on design
          engineering, design systems, or how teams work together, send a message. I read what comes
          in.
        </p>
        <ul ref={linksRef} className="page__contact-links">
          <li>
            <a href="mailto:joseph.karasek@gmail.com">joseph.karasek@gmail.com</a>
          </li>
          <li>
            <a href="https://linkedin.com/in/joe-karasek" rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
