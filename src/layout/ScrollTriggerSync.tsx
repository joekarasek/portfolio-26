import { useEffect } from "react";

import { ScrollTrigger } from "../motion/gsap";

export function ScrollTriggerSync() {
  useEffect(() => {
    let lastWidth = window.innerWidth;

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      refresh();
    };

    refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("resize", onResize);
    const refreshTimer = window.setTimeout(refresh, 100);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}
