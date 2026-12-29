import "./NotFound.scss";

import { useLocation } from "react-router-dom";

import { SiteLink } from "../layout/SiteLink";
import { SiteMeta } from "../layout/SiteMeta";

const TITLE = "NOT IN THE CATALOG";
const BODY =
  "You found a blank lot on the map. This address is not a published page, so the request came back empty.";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <>
      <SiteMeta
        canonical={false}
        description={BODY}
        noindex
        path={location.pathname}
        title={TITLE}
      />
      <main className="site-main not-found">
        <header className="not-found__header page-intro">
          <p className="kicker">404</p>
          <h1 className="page-intro__title">{TITLE}</h1>
          <p className="not-found__body">{BODY}</p>
          <nav aria-label="Recovery" className="not-found__links">
            <SiteLink to="/">Back home</SiteLink>
            <SiteLink to="/writing/">Read the musings</SiteLink>
          </nav>
        </header>
      </main>
    </>
  );
}
