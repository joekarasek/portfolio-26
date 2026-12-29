import {
  createElement,
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useRef,
} from "react";

import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";
import { MOTION } from "./tokens";

type RevealInProps = {
  as?: "div" | "h2" | "img" | "li" | "p" | "section";
  children?: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  /** When true, animates on mount instead of on scroll. */
  immediate?: boolean;
  scrollTriggerRef?: RefObject<Element | null>;
  skip?: boolean;
  style?: CSSProperties;
};

export function RevealIn({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  id,
  immediate = false,
  scrollTriggerRef,
  skip = false,
  style,
}: RevealInProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || skip || style?.viewTransitionName) return;

    gsap.set(element, { autoAlpha: 0, y: MOTION.revealY });

    const play = () => {
      gsap.to(element, {
        autoAlpha: 1,
        delay,
        duration: MOTION.revealDuration,
        ease: MOTION.ease,
        overwrite: "auto",
        y: 0,
      });
    };

    if (immediate) {
      play();
      return () => {
        gsap.killTweensOf(element);
        gsap.set(element, { clearProps: "opacity,visibility,transform" });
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
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: "opacity,visibility,transform" });
    };
  }, [children, delay, immediate, scrollTriggerRef, skip, style?.viewTransitionName]);

  return createElement(Tag, { className, id, ref, style }, children);
}
