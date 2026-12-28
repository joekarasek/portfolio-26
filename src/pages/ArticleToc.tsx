import { useLenis } from "lenis/react";
import { useEffect, useState, useSyncExternalStore } from "react";

import type { ArticleHeading } from "../content/articleHeadings";
import { chromeHeightPx } from "../layout/chromeHeight";
import { getReducedMotion, subscribeReducedMotion } from "../motion/gsap";

const PROGRESS_BAR_PX = 2;

type ArticleTocProps = {
  headings: ArticleHeading[];
};

export function ArticleToc({ headings }: ArticleTocProps) {
  const lenis = useLenis();
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  const headingKey = headings.map((heading) => heading.id).join("|");

  useEffect(() => {
    const updateActive = () => {
      setActiveId(currentHeadingId(headings));
    };

    updateActive();

    if (lenis) {
      lenis.on("scroll", updateActive);
      window.addEventListener("resize", updateActive);
      return () => {
        lenis.off("scroll", updateActive);
        window.removeEventListener("resize", updateActive);
      };
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [headingKey, headings, lenis]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Contents" className="article-toc">
      <p className="article-toc__kicker">Contents</p>
      <ol className="article-toc__list">
        {headings.map((heading) => {
          const isActive = heading.id === activeId;

          return (
            <li key={heading.id}>
              <a
                aria-current={isActive ? "location" : undefined}
                className={isActive ? "is-active" : undefined}
                href={`#${heading.id}`}
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0
                  ) {
                    return;
                  }

                  event.preventDefault();
                  setActiveId(heading.id);
                  scrollToHeading(heading.id, lenis, reducedMotion);
                }}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function headingScrollOffsetPx() {
  return chromeHeightPx() + PROGRESS_BAR_PX + 16;
}

function readingLinePx() {
  return Math.max(headingScrollOffsetPx() + 8, 200);
}

function currentHeadingId(headings: ArticleHeading[]) {
  const lastHeading = headings[headings.length - 1];
  const scrolledToEnd =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (scrolledToEnd && lastHeading) {
    return lastHeading.id;
  }

  const readingLine = readingLinePx();
  let currentId = headings[0]?.id ?? "";

  for (const heading of headings) {
    const target = document.getElementById(heading.id);
    if (!target) continue;
    if (target.getBoundingClientRect().top <= readingLine) {
      currentId = heading.id;
    }
  }

  return currentId;
}

function scrollToHeading(id: string, lenis: ReturnType<typeof useLenis>, reducedMotion: boolean) {
  const target = document.getElementById(id);
  if (!target) return;

  const desiredTop = headingScrollOffsetPx();

  if (lenis) {
    const scrollMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    lenis.scrollTo(target, {
      immediate: reducedMotion,
      offset: scrollMargin - desiredTop,
    });
  } else {
    const top = window.scrollY + target.getBoundingClientRect().top - desiredTop;
    window.scrollTo({
      behavior: reducedMotion ? "instant" : "smooth",
      top,
    });
  }

  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}#${id}`,
  );
}
