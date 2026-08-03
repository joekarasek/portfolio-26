import { createElement, type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "./gsap";
import { createScrollRevealTimeline, killScrollTimeline } from "./scrollFade";

type RevealInProps = {
  as?: "div" | "h2" | "img" | "li" | "p" | "section";
  children?: ReactNode;
  className?: string;
  delay?: number;
  holdVisible?: boolean;
  id?: string;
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
      resolveAtEnd,
      scrollTriggerEl: scrollTriggerRef?.current,
      variant: "block",
    });

    return () => {
      killScrollTimeline(timeline);
    };
  }, [children, delay, holdVisible, immediate, resolveAtEnd, scrollTriggerRef]);

  return createElement(Tag, { className, id, ref }, children);
}
