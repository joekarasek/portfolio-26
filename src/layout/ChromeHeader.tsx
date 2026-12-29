import { SiteLink } from "./SiteLink";
import { ThemeControl } from "./ThemeControl";

export function ChromeHeader() {
  return (
    <>
      <div aria-hidden="true" className="safari-status-sample">
        <span />
      </div>
      <header className="chrome">
        <div className="chrome__inner">
          <SiteLink className="chrome__name" to="/">
            Joe Karasek
          </SiteLink>
          <nav aria-label="Primary" className="chrome__nav">
            <SiteLink className="chrome__link" to="/writing/">
              Musings
            </SiteLink>
            <SiteLink className="chrome__link" to="/about/">
              About
            </SiteLink>
            <ThemeControl />
          </nav>
        </div>
      </header>
    </>
  );
}
