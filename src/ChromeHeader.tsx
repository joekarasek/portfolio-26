import { useLenis } from "lenis/react";
import { Link, useLocation } from "react-router-dom";

import { ThemeControl } from "./ThemeControl";

const CHROME_OFFSET = -56;

export function ChromeHeader() {
  const lenis = useLenis();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const scrollTo = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: CHROME_OFFSET });
      return;
    }

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <header className="chrome">
      <div className="chrome__inner">
        <Link className="chrome__name" to="/">
          Joseph Karasek
        </Link>
        <nav aria-label="Primary" className="chrome__nav">
          <Link className="chrome__link" to="/about/">
            About
          </Link>
          <Link className="chrome__link" to="/writing/">
            Writing
          </Link>
          <ThemeControl />
          {isHome ? (
            <button className="chrome__link" type="button" onClick={() => scrollTo("contact")}>
              Let&apos;s talk
            </button>
          ) : (
            <Link className="chrome__link" to="/#contact">
              Let&apos;s talk
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
