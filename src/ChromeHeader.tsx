import { Link } from "react-router-dom";

import { ThemeControl } from "./ThemeControl";

export function ChromeHeader() {
  return (
    <header className="chrome">
      <div className="chrome__inner">
        <Link className="chrome__name" to="/">
          Joseph Karasek
        </Link>
        <nav aria-label="Primary" className="chrome__nav">
          <Link className="chrome__link" to="/writing/">
            Writing
          </Link>
          <Link className="chrome__link" to="/about/">
            About
          </Link>
          <ThemeControl />
        </nav>
      </div>
    </header>
  );
}
