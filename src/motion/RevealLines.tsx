import SplitType from "split-type";
import { createElement, type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";
import { MOTION } from "./tokens";

type RevealLinesProps = {
  as?: "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
  delay?: number;
  holdVisible?: boolean;
  id?: string;
  persist?: boolean;
  immediate?: boolean;
  scrollTriggerRef?: RefObject<Element | null>;
  resolveAtEnd?: boolean;
};

export function RevealLines({
  as: Tag = "p",
  children,
  className,
  delay = 0,
  id,
  immediate = false,
  scrollTriggerRef,
}: RevealLinesProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const split = new SplitType(element, {
      lineClass: "reveal-lines__line",
      types: "lines",
    });

    const lines = split.lines;
    if (!lines?.length) {
      split.revert();
      return;
    }

    gsap.set(lines, { autoAlpha: 0, yPercent: 80 });

    const play = () => {
      gsap.to(lines, {
        autoAlpha: 1,
        delay,
        duration: MOTION.revealDuration,
        ease: MOTION.ease,
        stagger: 0.05,
        yPercent: 0,
      });
    };

    if (immediate) {
      play();
      return () => {
        gsap.killTweensOf(lines);
        split.revert();
      };
    }

    const triggerEl = scrollTriggerRef?.current ?? element.closest("section") ?? element;
    const trigger = ScrollTrigger.create({
      once: true,
      onEnter: play,
      start: MOTION.revealStart,
      trigger: triggerEl,
    });

    const rect = triggerEl.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      play();
    }

    return () => {
      trigger.kill();
      gsap.killTweensOf(lines);
      split.revert();
    };
  }, [children, delay, immediate, scrollTriggerRef]);

  return createElement(
    Tag,
    { className: ["reveal-lines", className].filter(Boolean).join(" "), id, ref },
    children,
  );
}
