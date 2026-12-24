import SplitType from "split-type";
import { createElement, type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";
import { createScrollRevealTimeline, killScrollTimeline } from "./scrollFade";

type RevealLinesProps = {
  as?: "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Longer hold before fade-out when true. */
  holdVisible?: boolean;
  id?: string;
  persist?: boolean;
  /** When true, animates on mount instead of on scroll. */
  immediate?: boolean;
  /** Pin scroll range to a parent section instead of this element. */
  scrollTriggerRef?: RefObject<Element | null>;
  /** Last section: enter + hold to full opacity at page bottom, no fade-out. */
  resolveAtEnd?: boolean;
};

export function RevealLines({
  as: Tag = "p",
  children,
  className,
  delay = 0,
  holdVisible = true,
  id,
  immediate = false,
  persist = false,
  scrollTriggerRef,
  resolveAtEnd = false,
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

    gsap.set(lines, { opacity: 0, yPercent: 110 });

    if (immediate) {
      const tween = gsap.to(lines, {
        delay: delay + 0.1,
        duration: 0.65,
        ease: "power3.out",
        opacity: 1,
        stagger: 0.06,
        yPercent: 0,
      });

      return () => {
        tween.kill();
        split.revert();
      };
    }

    const timeline = createScrollRevealTimeline(lines, element, {
      delay,
      holdVisible,
      persist,
      resolveAtEnd,
      scrollTriggerEl: scrollTriggerRef?.current ?? element.closest("section"),
      variant: "lines",
    });

    ScrollTrigger.refresh();

    return () => {
      killScrollTimeline(timeline);
      split.revert();
    };
  }, [children, delay, holdVisible, immediate, persist, resolveAtEnd, scrollTriggerRef]);

  return createElement(
    Tag,
    { className: ["reveal-lines", className].filter(Boolean).join(" "), id, ref },
    children,
  );
}
