import type { CSSProperties } from "react";
import { useLocation, useViewTransitionState } from "react-router-dom";

export function essayPath(slug: string) {
  return `/writing/${slug}/`;
}

export function essayTitleName(slug: string) {
  return `essay-title-${slug}`;
}

export function essaySubtitleName(slug: string) {
  return `essay-subtitle-${slug}`;
}

export function seriesTitleName(series: string) {
  const slug = series
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-|-$/gu, "");
  return `series-title-${slug || "series"}`;
}

export function vtStyle(name: string | undefined, vtClass?: string): CSSProperties | undefined {
  if (!name) return undefined;

  return {
    viewTransitionClass: vtClass,
    viewTransitionName: name,
  } as CSSProperties;
}

export function useEssayShare(slug: string) {
  return useViewTransitionState(essayPath(slug));
}

export function useRouteShare(path: string) {
  return useViewTransitionState(path);
}

/** Home and the Musings index sit too far apart for shared-element travel. */
export function useHomeWritingFade() {
  const { pathname } = useLocation();
  const writingShare = useViewTransitionState("/writing/");
  const homeShare = useViewTransitionState("/");
  const onPair = pathname === "/" || pathname === "/writing" || pathname === "/writing/";

  return writingShare && homeShare && onPair;
}
