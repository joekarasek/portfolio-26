import { useLenis } from "lenis/react";
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

import { ScrollTrigger } from "./motion/gsap";

const CHAPTER_HASHES = new Set(["engineering", "design", "leadership", "ai"]);

function chromeOffset() {
  const raw =
    getComputedStyle(document.documentElement).getPropertyValue("--chrome-height").trim() ||
    "3.5rem";
  const px = Number.parseFloat(raw) * (raw.endsWith("rem") ? 16 : 1);
  return Number.isFinite(px) ? -px : -56;
}

function scrollToTop(lenis: ReturnType<typeof useLenis>) {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    return;
  }

  window.scrollTo({ behavior: "instant", top: 0 });
}

function scrollToHash(id: string, lenis: ReturnType<typeof useLenis>) {
  const target = document.getElementById(id);
  if (!target) return false;

  if (lenis) {
    lenis.scrollTo(target, { immediate: true, offset: chromeOffset() });
    return true;
  }

  target.scrollIntoView({ block: "start" });
  return true;
}

export function RouteScroll() {
  const location = useLocation();
  const lenis = useLenis();

  useLayoutEffect(() => {
    const hash = location.hash.replace(/^#/, "");

    const apply = () => {
      if (hash && CHAPTER_HASHES.has(hash)) {
        ScrollTrigger.refresh();
        return;
      }

      if (hash) {
        scrollToHash(hash, lenis);
      } else {
        scrollToTop(lenis);
      }

      lenis?.resize();
      ScrollTrigger.refresh();
    };

    apply();
    const frame = window.requestAnimationFrame(apply);

    return () => window.cancelAnimationFrame(frame);
  }, [lenis, location.hash, location.pathname]);

  return null;
}
