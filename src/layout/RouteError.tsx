import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

import { NotFoundPage } from "../pages/NotFoundPage";
import { ChromeHeader } from "./ChromeHeader";
import { SiteMeta } from "./SiteMeta";

const FALLBACK_TITLE = "PAGE UNAVAILABLE";
const FALLBACK_BODY = "This page could not be shown. Return home to continue.";

export function RouteError() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ChromeHeader />
      <div id="main-content" tabIndex={-1}>
        {isNotFound ? <NotFoundPage /> : <RouteErrorFallback />}
      </div>
    </>
  );
}

function RouteErrorFallback() {
  return (
    <>
      <SiteMeta
        canonical={false}
        description={FALLBACK_BODY}
        noindex
        path="/"
        title={FALLBACK_TITLE}
      />
      <main className="site-main not-found">
        <header className="not-found__header">
          <p className="kicker">Error</p>
          <h1>{FALLBACK_TITLE}</h1>
          <p className="not-found__body">{FALLBACK_BODY}</p>
          <nav aria-label="Recovery" className="not-found__links">
            <Link to="/">Back home</Link>
          </nav>
        </header>
      </main>
    </>
  );
}
