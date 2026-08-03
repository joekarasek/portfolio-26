import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";

type StickyPanelsOptions = {
  onIndexChange?: (index: number) => void;
  panels: HTMLElement[];
  trigger: HTMLElement;
};

function applyPanelFrame(panels: HTMLElement[], scaled: number) {
  const count = panels.length;
  const i0 = Math.min(count - 1, Math.floor(scaled));
  const i1 = Math.min(count - 1, i0 + 1);
  const t = scaled - i0;

  panels.forEach((panel, i) => {
    if (i === i0 && i === i1) {
      gsap.set(panel, { opacity: 1, pointerEvents: "auto", y: 0, zIndex: 2 });
      return;
    }
    if (i === i0) {
      gsap.set(panel, {
        opacity: 1 - t,
        pointerEvents: t < 0.5 ? "auto" : "none",
        y: -t * 20,
        zIndex: t < 0.5 ? 2 : 1,
      });
      return;
    }
    if (i === i1) {
      gsap.set(panel, {
        opacity: t,
        pointerEvents: t >= 0.5 ? "auto" : "none",
        y: (1 - t) * 20,
        zIndex: t >= 0.5 ? 2 : 1,
      });
      return;
    }
    gsap.set(panel, { opacity: 0, pointerEvents: "none", y: 24, zIndex: 0 });
  });
}

function resolveActiveIndex(scaled: number, lastIndex: number, count: number) {
  const nearest = Math.min(count - 1, Math.round(scaled));
  // Hysteresis: stay on last index until clearly past the midpoint band
  if (nearest !== lastIndex && Math.abs(scaled - lastIndex) < 0.55) {
    return lastIndex;
  }
  return nearest;
}

/**
 * Scrub panel crossfade from scroll progress through a tall sticky range.
 * Frame stickiness is CSS (`position: sticky`) — no ScrollTrigger pin.
 */
export function createStickyPanelScrub({
  onIndexChange,
  panels,
  trigger,
}: StickyPanelsOptions) {
  if (prefersReducedMotion() || panels.length === 0) {
    return null;
  }

  const count = panels.length;
  const chromeOffset =
    getComputedStyle(document.documentElement).getPropertyValue("--chrome-height").trim() ||
    "3.5rem";

  gsap.set(panels, { opacity: 0, pointerEvents: "none", y: 24, zIndex: 0 });
  applyPanelFrame(panels, 0);

  let lastIndex = 0;
  onIndexChange?.(0);

  const state = { progress: 0 };

  const tween = gsap.to(state, {
    ease: "none",
    progress: 1,
    scrollTrigger: {
      end: "bottom bottom",
      invalidateOnRefresh: true,
      scrub: 0.55,
      start: `top top+=${chromeOffset}`,
      trigger,
    },
    onUpdate: () => {
      const scaled = state.progress * (count - 1);
      applyPanelFrame(panels, scaled);
      const activeIndex = resolveActiveIndex(scaled, lastIndex, count);
      if (activeIndex !== lastIndex) {
        lastIndex = activeIndex;
        onIndexChange?.(activeIndex);
      }
    },
  });

  // Sync immediately if mount happens mid-scroll
  const st = tween.scrollTrigger;
  if (st) {
    const scaled = st.progress * (count - 1);
    applyPanelFrame(panels, scaled);
    lastIndex = resolveActiveIndex(scaled, lastIndex, count);
    onIndexChange?.(lastIndex);
  }

  ScrollTrigger.refresh();

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
    gsap.set(panels, { clearProps: "opacity,pointerEvents,y,zIndex" });
  };
}
