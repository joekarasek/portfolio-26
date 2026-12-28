import "./SiteLayout.scss";

import { Outlet, useLocation } from "react-router-dom";

import { ChromeHeader } from "./ChromeHeader";
import { RouteScroll } from "./RouteScroll";
import { ScrollProgress } from "./ScrollProgress";
import { SmoothScroll } from "./SmoothScroll";

export function SiteLayout() {
  const location = useLocation();

  return (
    <SmoothScroll>
      <RouteScroll />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <ChromeHeader />
      <div id="main-content" key={location.pathname} tabIndex={-1}>
        <Outlet />
      </div>
    </SmoothScroll>
  );
}
