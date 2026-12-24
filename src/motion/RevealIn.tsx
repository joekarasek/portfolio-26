import { createElement, type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";
import { createScrollRevealTimeline, killScrollTimeline } from "./scrollFade";

type RevealInProps = {
  as?: "div" | "h2" | "img" | "li" | "p" | "section";
  children?: ReactNode;
  className?: string;
  delay?: number;
  holdVisible?: boolean;
  id?: string;
  persist?: boolean;
  /** When true, animates on mount instead of on scroll. */
  immediate?: boolean;
  scrollTriggerRef?: RefObject<Element | null>;
  resolveAtEnd?: boolean;
};

export function RevealIn({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  holdVisible = true,
  id,
  immediate = false,
  persist = false,
  scrollTriggerRef,
  resolveAtEnd = false,
}: RevealInProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    if (immediate) {
      gsap.set(element, { opacity: 0, y: 24 });

      const tween = gsap.to(element, {
        delay,
        duration: 0.7,
        ease: "power2.out",
        opacity: 1,
        y: 0,
      });

      return () => {
        tween.kill();
      };
    }

    const timeline = createScrollRevealTimeline(element, element, {
      delay,
      holdVisible,
      persist,
      resolveAtEnd,
      scrollTriggerEl: scrollTriggerRef?.current ?? element.closest("section"),
      variant: "block",
    });

    ScrollTrigger.refresh();

    return () => {
      killScrollTimeline(timeline);
    };
  }, [children, delay, holdVisible, immediate, persist, resolveAtEnd, scrollTriggerRef]);

  return createElement(Tag, { className, id, ref }, children);
}
