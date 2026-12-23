import { gsap } from "./gsap";

/** Element top crosses this line — higher % = earlier entry (closer to viewport bottom). */
export const SCROLL_ENTER_START = "top 94%";
export const SCROLL_ENTER_END = "bottom 22%";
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

export function createScrollRevealTimeline(
  targets: gsap.TweenTarget,
  trigger: Element,
  {
    delay = 0,
    holdVisible = true,
    persist = false,
    resolveAtEnd = false,
    scrub = 0.65,
    scrollTriggerEl,
    variant = "block",
    y = 32,
  }: ScrollRevealOptions = {},
) {
  const isLines = variant === "lines";
  const yProp = isLines ? "yPercent" : "y";
  const hiddenY = isLines ? 110 : y;
  const exitY = isLines ? -110 : -y;
  const enterDuration = 0.26;
  const holdDuration = holdVisible ? 0.38 : 0.22;
  const exitDuration = holdVisible ? 0.28 : 0.38;
  const settleHoldDuration = 0.76;

  gsap.set(targets, { opacity: 0, [yProp]: hiddenY });

  const timeline = gsap.timeline({
    scrollTrigger: {
      end: persist || resolveAtEnd ? SCROLL_SETTLE_END : SCROLL_ENTER_END,
      invalidateOnRefresh: true,
      scrub,
      start: SCROLL_ENTER_START,
      trigger: scrollTriggerEl ?? trigger,
    },
  });

  timeline.to(targets, {
    delay,
    duration: enterDuration,
    ease: "power1.out",
    opacity: 1,
    stagger: isLines ? 0.03 : 0,
    [yProp]: 0,
  });

  timeline.to(targets, {
    duration: persist || resolveAtEnd ? settleHoldDuration : holdDuration,
    opacity: 1,
    stagger: isLines ? 0 : undefined,
    [yProp]: 0,
  });

  if (!persist && !resolveAtEnd) {
    timeline.to(targets, {
      duration: exitDuration,
      ease: "power1.in",
      opacity: 0,
      stagger: isLines ? 0.03 : 0,
      [yProp]: exitY,
    });
  }

  return timeline;
}

/** @deprecated Use createScrollRevealTimeline */
export function createScrollFadeTimeline(
  targets: gsap.TweenTarget,
  trigger: Element,
  options: ScrollRevealOptions = {},
) {
  return createScrollRevealTimeline(targets, trigger, options);
}

export function killScrollTimeline(timeline: gsap.core.Timeline) {
  timeline.scrollTrigger?.kill();
  timeline.kill();
}

export const SCROLL_REVEAL_START = SCROLL_ENTER_START;
