import { useEffect, useRef } from "react";

function getNativeScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  return docHeight > 0 ? scrollTop / docHeight : 0;
}

export function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const fill = fillRef.current;
      if (!fill) return;
      fill.style.transform = `scaleX(${getNativeScrollProgress()})`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <div className="scroll-progress__fill" ref={fillRef} />
    </div>
  );
}
