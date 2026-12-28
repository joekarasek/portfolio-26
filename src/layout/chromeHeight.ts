const FALLBACK_CHROME_HEIGHT_PX = 56;

function measureCssHeight(value: string) {
  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;height:${value}`;
  document.documentElement.appendChild(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();
  return height;
}

/** Pixel height of the fixed site chrome, including the iOS safe-area inset. */
export function chromeHeightPx() {
  if (typeof document === "undefined") return FALLBACK_CHROME_HEIGHT_PX;

  const header = document.querySelector(".chrome");
  if (header instanceof HTMLElement) {
    const height = header.getBoundingClientRect().height;
    if (height > 0) return height;
  }

  const measured = measureCssHeight("var(--chrome-height)");
  return measured > 0 ? measured : FALLBACK_CHROME_HEIGHT_PX;
}
