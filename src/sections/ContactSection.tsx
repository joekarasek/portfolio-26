import { useRef } from "react";

import { RevealIn } from "../motion/RevealIn";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="page__view page__view--contact"
      id="contact"
    >
      <div className="page__contact">
        <RevealIn as="p" className="page__kicker" scrollTriggerRef={sectionRef}>
          Get in touch
        </RevealIn>
        <RevealIn
          as="h2"
          className="page__contact-heading"
          delay={0.04}
          id="contact-heading"
          scrollTriggerRef={sectionRef}
        >
          Let&apos;s talk
        </RevealIn>
        <RevealIn as="p" className="page__contact-copy" delay={0.08} scrollTriggerRef={sectionRef}>
          I&apos;m happy to talk with anyone about my work. If you want to compare notes on design
          engineering, design systems, or how teams work together, send a message. I read what comes
          in.
        </RevealIn>
        <ul className="page__contact-links">
          <RevealIn as="li" delay={0.12} scrollTriggerRef={sectionRef}>
            <a href="mailto:joseph.karasek@gmail.com">joseph.karasek@gmail.com</a>
          </RevealIn>
          <RevealIn as="li" delay={0.16} scrollTriggerRef={sectionRef}>
            <a href="https://linkedin.com/in/joe-karasek" rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </RevealIn>
        </ul>
      </div>
    </section>
  );
}
