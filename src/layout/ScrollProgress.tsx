import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

function getNativeScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  return docHeight > 0 ? scrollTop / docHeight : 0;
}

type LenisScrollEvent = {
  progress: number;
};

export function ScrollProgress() {
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (lenis) {
      const onScroll = (event: LenisScrollEvent) => {
        setProgress(event.progress);
      };

      lenis.on("scroll", onScroll);
      return () => lenis.off("scroll", onScroll);
    }

    const onScroll = () => setProgress(getNativeScrollProgress());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lenis]);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <div className="scroll-progress__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
