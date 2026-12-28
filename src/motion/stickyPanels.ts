import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";

type StickyPanelsOptions = {
  onIndexChange?: (index: number) => void;
  panels: HTMLElement[];
  trigger: HTMLElement;
};

type StickyFrameEdgeOptions = {
  target: HTMLElement;
  trigger: HTMLElement;
};

/** Per-transition local t: hold → exit → gap → enter → settle. Never overlap. */
const HOLD_END = 0.38;
const EXIT_END = 0.55;
const GAP_END = 0.62;
const ENTER_END = 0.9;

/**
 * Section-progress windows for sticky chrome enter/exit + first/last panel hold.
 * Enter settles quickly; exit waits; panel scrub sits in the middle so the first
 * and last slides get scroll buffer before swaps / before the section leaves.
 */
const FRAME_ENTER_END = 0.05;
/** First panel holds until scrub starts (after chrome has settled). */
const PANEL_SCRUB_START = 0.12;
/** Last panel holds after scrub ends (before chrome exit). */
const PANEL_SCRUB_END = 0.9;
/** Exported so hash seeks stay inside the settled hold (not the exit window). */
export const STICKY_FRAME_EXIT_START = 0.97;
const FRAME_Y = 24;

/** Frame chrome begins entering as the section approaches (not only once stuck). */
const FRAME_EDGE_START = "top 82%";
const FRAME_HOLD_END = "bottom bottom";
/** Fade only after the sticky frame has started leaving the viewport. */
const FRAME_EXIT_START = "bottom 48%";
const FRAME_EXIT_END = "bottom 8%";

function chromeOffset() {
  return (
    getComputedStyle(document.documentElement).getPropertyValue("--chrome-height").trim() ||
    "3.5rem"
  );
}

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

function setFrameEdge(target: HTMLElement, opacity: number, y: number) {
  gsap.set(target, {
    opacity,
    pointerEvents: opacity > 0.01 ? "auto" : "none",
    visibility: opacity > 0.01 ? "visible" : "hidden",
    y,
  });
}

function applyFrameEnter(target: HTMLElement, progress: number) {
  if (progress <= 0) {
    setFrameEdge(target, 0, FRAME_Y);
    return;
  }

  if (progress < FRAME_ENTER_END) {
    const e = progress / FRAME_ENTER_END;
    setFrameEdge(target, e, (1 - e) * FRAME_Y);
    return;
  }

  setFrameEdge(target, 1, 0);
}

function applyFrameExit(target: HTMLElement, progress: number) {
  if (progress <= 0) {
    setFrameEdge(target, 1, 0);
    return;
  }

  if (progress < 1) {
    setFrameEdge(target, 1 - progress, -progress * FRAME_Y);
    return;
  }

  setFrameEdge(target, 0, -FRAME_Y);
}

/** Map section scrub progress into 0..1 panel timeline (padded at both ends). */
function panelTimelineProgress(progress: number) {
  if (progress <= PANEL_SCRUB_START) return 0;
  if (progress >= PANEL_SCRUB_END) return 1;
  return (progress - PANEL_SCRUB_START) / (PANEL_SCRUB_END - PANEL_SCRUB_START);
}

/** Scrub progress for a panel index, inside the padded panel window (not the exit). */
export function stickyPanelProgressForIndex(index: number, count: number) {
  if (count <= 1 || index <= 0) return 0;
  const t = index / (count - 1);
  return PANEL_SCRUB_START + t * (PANEL_SCRUB_END - PANEL_SCRUB_START);
}

/**
 * Scrub panel transitions through a tall sticky range.
 * Frame stickiness is CSS (`position: sticky`) — no ScrollTrigger pin.
 * Panels never overlap: exit completes before enter begins.
 */
export function createStickyPanelScrub({ onIndexChange, panels, trigger }: StickyPanelsOptions) {
  if (prefersReducedMotion() || panels.length === 0) {
    return null;
  }

  const count = panels.length;
  const offset = chromeOffset();

  panels.forEach((panel) => hidePanel(panel));
  applyPanelFrame(panels, 0);

  let lastIndex = 0;
  onIndexChange?.(0);

  const state = { progress: 0 };

  const sync = (progress: number) => {
    const scaled = panelTimelineProgress(progress) * (count - 1);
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
      start: `top top+=${offset}`,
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

/**
 * Fade/slide sticky chrome at the start and end of a tall runway.
 * Target a non-sticky inner wrapper — transforms on the sticky node break stickiness.
 * Mid-range stays settled so panel scrub owns the stage.
 * Caller (or panel scrub) owns ScrollTrigger.refresh().
 */
export function createStickyFrameEdgeMotion({ target, trigger }: StickyFrameEdgeOptions) {
  if (prefersReducedMotion()) {
    return null;
  }

  const enterState = { progress: 0 };
  const exitState = { progress: 0 };

  const sync = () => {
    if (exitState.progress > 0) {
      applyFrameExit(target, exitState.progress);
      return;
    }
    applyFrameEnter(target, enterState.progress);
  };

  applyFrameEnter(target, 0);

  const enterTween = gsap.to(enterState, {
    ease: "none",
    progress: 1,
    scrollTrigger: {
      end: FRAME_HOLD_END,
      invalidateOnRefresh: true,
      scrub: 0.55,
      start: FRAME_EDGE_START,
      trigger,
    },
    onUpdate: sync,
  });

  const exitTween = gsap.to(exitState, {
    ease: "none",
    progress: 1,
    scrollTrigger: {
      end: FRAME_EXIT_END,
      invalidateOnRefresh: true,
      scrub: 0.55,
      start: FRAME_EXIT_START,
      trigger,
    },
    onUpdate: sync,
  });

  const enterTrigger = enterTween.scrollTrigger;
  const exitTrigger = exitTween.scrollTrigger;
  if (!enterTrigger || !exitTrigger) {
    enterTween.scrollTrigger?.kill();
    exitTween.scrollTrigger?.kill();
    enterTween.kill();
    exitTween.kill();
    gsap.set(target, { clearProps: "opacity,pointerEvents,visibility,y" });
    return () => {};
  }

  enterState.progress = enterTrigger.progress;
  exitState.progress = exitTrigger.progress;
  sync();

  return () => {
    enterTween.scrollTrigger?.kill();
    exitTween.scrollTrigger?.kill();
    enterTween.kill();
    exitTween.kill();
    gsap.set(target, { clearProps: "opacity,pointerEvents,visibility,y" });
  };
}
