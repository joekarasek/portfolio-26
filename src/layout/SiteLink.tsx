import { Link, useLocation, type LinkProps } from "react-router-dom";

import { warmRouteAssets } from "../motion/preload";

function resolveTo(to: LinkProps["to"], pathname: string) {
  if (typeof to === "string") {
    const url = new URL(to, `https://local.test${pathname}`);
    return { hash: url.hash, pathname: url.pathname };
  }

  return {
    hash: to.hash ?? "",
    pathname: to.pathname ?? pathname,
  };
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function SiteLink({ to, viewTransition, onFocus, onPointerEnter, ...props }: LinkProps) {
  const location = useLocation();
  const next = resolveTo(to, location.pathname);
  const sameDocument =
    next.pathname === location.pathname && next.hash === location.hash && !props.reloadDocument;
  const enableTransition = viewTransition ?? (!sameDocument && !prefersReducedMotion());

  return (
    <Link
      to={to}
      viewTransition={enableTransition}
      {...props}
      onFocus={(event) => {
        warmRouteAssets(next.pathname);
        onFocus?.(event);
      }}
      onPointerEnter={(event) => {
        warmRouteAssets(next.pathname);
        onPointerEnter?.(event);
      }}
    />
  );
}
