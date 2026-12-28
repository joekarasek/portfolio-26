import { ReactLenis } from "lenis/react";
import { type ReactNode, useSyncExternalStore } from "react";

import { LenisScrollSync } from "../motion/LenisScrollSync";
import { getReducedMotion, subscribeReducedMotion } from "../motion/gsap";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  if (prefersReducedMotion) {
    return children;
  }

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.12, smoothWheel: true }}>
      <LenisScrollSync />
      {children}
    </ReactLenis>
  );
}
