import { Link } from "react-router-dom";

import { ThemeControl } from "./ThemeControl";

export function ChromeHeader() {
  return (
    <>
      <div aria-hidden="true" className="status-bar-fill" />
      <header className="chrome">
        <div className="chrome__inner">
          <Link className="chrome__name" to="/">
            Joe Karasek
          </Link>
          <nav aria-label="Primary" className="chrome__nav">
            <Link className="chrome__link" to="/writing/">
              Musings
            </Link>
            <Link className="chrome__link" to="/about/">
              About
            </Link>
            <ThemeControl />
          </nav>
        </div>
      </header>
    </>
  );
}
