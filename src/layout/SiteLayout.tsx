import "./SiteLayout.scss";

import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { useHomeWritingFade } from "../motion/viewTransition";
import { visit } from "../motion/visit";
import { ChromeHeader } from "./ChromeHeader";
import { RouteScroll } from "./RouteScroll";
import { ScrollProgress } from "./ScrollProgress";
import { ScrollTriggerSync } from "./ScrollTriggerSync";

export function SiteLayout() {
  const location = useLocation();
  const initialKey = useRef(location.key);
  const fadeHomeWriting = useHomeWritingFade();

  useEffect(() => {
    if (location.key !== initialKey.current) {
      visit.clientNavigated = true;
    }
  }, [location.key]);

  useEffect(() => {
    document.documentElement.classList.toggle("vt-fade", fadeHomeWriting);
    return () => document.documentElement.classList.remove("vt-fade");
  }, [fadeHomeWriting]);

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
