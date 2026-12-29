import type { CSSProperties } from "react";
import { useViewTransitionState } from "react-router-dom";

export function essayPath(slug: string) {
  return `/writing/${slug}/`;
}

export function essayTitleName(slug: string) {
  return `essay-title-${slug}`;
}

export function essaySubtitleName(slug: string) {
  return `essay-subtitle-${slug}`;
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
