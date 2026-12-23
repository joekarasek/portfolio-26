import "./App.scss";

import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { ChromeHeader } from "./ChromeHeader";
import { ScrollProgress } from "./ScrollProgress";
import { SmoothScroll } from "./SmoothScroll";

export function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace(/^#/, "");
    if (!hash || ["engineering", "design", "leadership", "ai"].includes(hash)) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  return (
    <SmoothScroll>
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
