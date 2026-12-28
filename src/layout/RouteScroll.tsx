import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

import { ScrollTrigger } from "../motion/gsap";

const CHAPTER_HASHES = new Set(["technology", "people", "organization"]);

function scrollToTop() {
  window.scrollTo({ behavior: "instant", top: 0 });
}

function scrollToHash(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;

  target.scrollIntoView({ block: "start" });
  return true;
}

export function RouteScroll() {
  const location = useLocation();

  useLayoutEffect(() => {
    const hash = location.hash.replace(/^#/, "");

    const apply = () => {
      if (hash && CHAPTER_HASHES.has(hash)) {
        ScrollTrigger.refresh();
        return;
      }

      if (hash) {
        scrollToHash(hash);
      } else {
        scrollToTop();
      }

      ScrollTrigger.refresh();
    };

    apply();
    const frame = window.requestAnimationFrame(apply);

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  return null;
}
