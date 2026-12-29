import { Link, useLocation, type LinkProps } from "react-router-dom";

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

export function SiteLink({ to, viewTransition, ...props }: LinkProps) {
  const location = useLocation();
  const next = resolveTo(to, location.pathname);
  const sameDocument =
    next.pathname === location.pathname && next.hash === location.hash && !props.reloadDocument;
  const enableTransition = viewTransition ?? (!sameDocument && !prefersReducedMotion());

  return <Link to={to} viewTransition={enableTransition} {...props} />;
}
