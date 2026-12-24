import { gsap } from "./gsap";

/** Element top crosses this line — higher % = earlier entry (closer to viewport bottom). */
export const SCROLL_ENTER_START = "top 92%";
export const SCROLL_ENTER_END = "top 58%";
export const SCROLL_EXIT_START = "bottom 5%";
export const SCROLL_EXIT_END = "bottom top";
export const SCROLL_SETTLE_END = "bottom bottom";

type ScrollRevealOptions = {
  delay?: number;
  holdVisible?: boolean;
  persist?: boolean;
  resolveAtEnd?: boolean;
  scrub?: number;
  scrollTriggerEl?: Element | null;
  /** Line splits use yPercent; block elements use y pixels. */
  variant?: "block" | "lines";
  y?: number;
};

export type ScrollRevealHandle = {
  kill: () => void;
  scrollTrigger?: { kill: () => void };
};

export function createScrollRevealTimeline(
  targets: gsap.TweenTarget,
  trigger: Element,
  {
    delay = 0,
    persist = false,
    resolveAtEnd = false,
    scrub = 0.65,
    scrollTriggerEl,
    variant = "block",
    y = 14,
  }: ScrollRevealOptions = {},
): ScrollRevealHandle {
  const isLines = variant === "lines";
  const yProp = isLines ? "yPercent" : "y";
  const hiddenY = isLines ? 70 : y;
  const exitY = isLines ? -40 : -y;
  const triggerEl = scrollTriggerEl ?? trigger;
  const holdThroughEnd = persist || resolveAtEnd;

  gsap.set(targets, { opacity: 0, [yProp]: hiddenY });

  const enter = gsap.timeline({
    scrollTrigger: {
      end: SCROLL_ENTER_END,
      invalidateOnRefresh: true,
      scrub,
      start: SCROLL_ENTER_START,
      trigger: triggerEl,
    },
  });

  enter.to(targets, {
    delay,
    duration: 1,
    ease: "power1.out",
    opacity: 1,
    stagger: isLines ? 0.04 : 0,
    [yProp]: 0,
  });

  const exit = holdThroughEnd
    ? null
    : gsap.timeline({
        scrollTrigger: {
          end: SCROLL_EXIT_END,
          invalidateOnRefresh: true,
          scrub: 0.2,
          start: SCROLL_EXIT_START,
          trigger: triggerEl,
        },
      });

  exit?.to(targets, {
    duration: 1,
    ease: "power1.in",
    opacity: 0,
    stagger: isLines ? 0.04 : 0,
    [yProp]: exitY,
  });

  return {
    kill() {
      enter.scrollTrigger?.kill();
      enter.kill();
      exit?.scrollTrigger?.kill();
      exit?.kill();
    },
    scrollTrigger: enter.scrollTrigger ?? undefined,
  };
}

/** @deprecated Use createScrollRevealTimeline */
export function createScrollFadeTimeline(
  targets: gsap.TweenTarget,
  trigger: Element,
  options: ScrollRevealOptions = {},
) {
  return createScrollRevealTimeline(targets, trigger, options);
}

export function killScrollTimeline(timeline: ScrollRevealHandle | gsap.core.Timeline) {
  if ("scrollTrigger" in timeline) {
    timeline.scrollTrigger?.kill();
  }
  timeline.kill();
}

export const SCROLL_REVEAL_START = SCROLL_ENTER_START;
