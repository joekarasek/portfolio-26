/** Positive pixel value of `--chrome-height`. */
export function chromeHeightPx() {
  const raw =
    getComputedStyle(document.documentElement).getPropertyValue("--chrome-height").trim() ||
    "3.5rem";
  return Number.parseFloat(raw) * (raw.endsWith("rem") ? 16 : 1);
}
