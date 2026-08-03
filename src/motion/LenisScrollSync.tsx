import { useLenis } from "lenis/react";
import { useEffect } from "react";

import { gsap, ScrollTrigger } from "./gsap";

export function LenisScrollSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const root = document.documentElement;

    ScrollTrigger.scrollerProxy(root, {
      getBoundingClientRect() {
        return {
          height: window.innerHeight,
          left: 0,
          top: 0,
          width: window.innerWidth,
        };
      },
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);

    const refreshTimer = window.setTimeout(refresh, 100);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      ScrollTrigger.scrollerProxy(root, {});
    };
  }, [lenis]);

  return null;
}
