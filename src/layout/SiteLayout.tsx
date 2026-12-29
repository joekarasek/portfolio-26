import "./SiteLayout.scss";

import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { warmAppAssets } from "../motion/preload";
import { visit } from "../motion/visit";
import { ChromeHeader } from "./ChromeHeader";
import { RouteScroll } from "./RouteScroll";
import { ScrollProgress } from "./ScrollProgress";
import { ScrollTriggerSync } from "./ScrollTriggerSync";

export function SiteLayout() {
  const location = useLocation();
  const initialKey = useRef(location.key);

  useEffect(() => {
    if (location.key !== initialKey.current) {
      visit.clientNavigated = true;
    }
  }, [location.key]);

  useEffect(() => {
    const warm = () => warmAppAssets();

    const idleId = window.requestIdleCallback?.(warm, { timeout: 1200 });
    if (idleId != null) {
      return () => window.cancelIdleCallback(idleId);
    }

    const timer = window.setTimeout(warm, 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollTriggerSync />
      <RouteScroll />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <ChromeHeader />
      <div id="main-content" key={location.pathname} tabIndex={-1}>
        <Outlet />
      </div>
    </>
  );
}
