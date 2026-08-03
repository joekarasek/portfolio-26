import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";

type StickyPanelsOptions = {
  onIndexChange?: (index: number) => void;
  panels: HTMLElement[];
  trigger: HTMLElement;
};

/** Per-transition local t: hold → exit → gap → enter → settle. Never overlap. */
const HOLD_END = 0.38;
const EXIT_END = 0.55;
const GAP_END = 0.62;
const ENTER_END = 0.9;

function hidePanel(panel: HTMLElement) {
  gsap.set(panel, {
    opacity: 0,
    pointerEvents: "none",
    visibility: "hidden",
    y: 28,
    zIndex: 0,
  });
}

function showPanel(
  panel: HTMLElement,
  { opacity, y, zIndex = 2 }: { opacity: number; y: number; zIndex?: number },
) {
  gsap.set(panel, {
    opacity,
    pointerEvents: opacity > 0.5 ? "auto" : "none",
    visibility: opacity > 0.01 ? "visible" : "hidden",
    y,
    zIndex,
  });
}

/**
 * Sequential swap: outgoing finishes exiting before incoming starts.
 * `scaled` is 0..(count-1); integer values are fully on that panel.
 */
function applyPanelFrame(panels: HTMLElement[], scaled: number) {
  const count = panels.length;
  const i0 = Math.min(count - 1, Math.floor(scaled));
  const i1 = Math.min(count - 1, i0 + 1);
  const t = scaled - i0;

  panels.forEach((panel) => hidePanel(panel));

  if (i0 === i1 || t <= 0) {
    showPanel(panels[i0], { opacity: 1, y: 0 });
    return;
  }

  if (t < HOLD_END) {
    showPanel(panels[i0], { opacity: 1, y: 0 });
    return;
  }

  if (t < EXIT_END) {
    const e = (t - HOLD_END) / (EXIT_END - HOLD_END);
    showPanel(panels[i0], { opacity: 1 - e, y: -e * 32 });
    return;
  }

  if (t < GAP_END) {
    // Both hidden — intentional beat between panels
    return;
  }

  if (t < ENTER_END) {
    const e = (t - GAP_END) / (ENTER_END - GAP_END);
    showPanel(panels[i1], { opacity: e, y: (1 - e) * 32 });
    return;
  }

  showPanel(panels[i1], { opacity: 1, y: 0 });
}

function resolveActiveIndex(scaled: number, count: number) {
  const i0 = Math.min(count - 1, Math.floor(scaled));
  const i1 = Math.min(count - 1, i0 + 1);
  const t = scaled - i0;
  // Flip announcement once outgoing is gone (start of gap / enter)
  return t >= GAP_END ? i1 : i0;
}

/**
 * Scrub panel transitions through a tall sticky range.
 * Frame stickiness is CSS (`position: sticky`) — no ScrollTrigger pin.
 * Panels never overlap: exit completes before enter begins.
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

  panels.forEach((panel) => hidePanel(panel));
  applyPanelFrame(panels, 0);

  let lastIndex = 0;
  onIndexChange?.(0);

  const state = { progress: 0 };

  const sync = (progress: number) => {
    const scaled = progress * (count - 1);
    applyPanelFrame(panels, scaled);
    const activeIndex = resolveActiveIndex(scaled, count);
    if (activeIndex !== lastIndex) {
      lastIndex = activeIndex;
      onIndexChange?.(activeIndex);
    }
  };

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
    onUpdate: () => sync(state.progress),
  });

  const st = tween.scrollTrigger;
  if (st) sync(st.progress);

  ScrollTrigger.refresh();

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
    gsap.set(panels, { clearProps: "opacity,pointerEvents,visibility,y,zIndex" });
  };
}
