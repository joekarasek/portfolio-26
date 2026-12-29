const warmedImages = new Set<string>();

const FONT_LOADS = [
  '400 1rem "Schibsted Grotesk"',
  '500 1rem "Schibsted Grotesk"',
  '700 1rem "Schibsted Grotesk"',
  '400 1rem "Bebas Neue"',
  "400 1rem Literata",
  "500 1rem Literata",
  "italic 400 1rem Literata",
  "italic 500 1rem Literata",
] as const;

function warmImage(src: string) {
  if (typeof window === "undefined" || warmedImages.has(src)) return;

  warmedImages.add(src);
  const image = new Image();
  image.src = src;
  void image.decode?.().catch(() => undefined);
}

export function warmFonts() {
  if (typeof document === "undefined" || !document.fonts) return;

  for (const font of FONT_LOADS) {
    void document.fonts.load(font);
  }
}

export function warmRouteAssets(pathname: string) {
  warmFonts();

  if (pathname === "/about" || pathname === "/about/") {
    warmImage("/portrait-about.jpg");
  }
}

export function warmAppAssets() {
  warmFonts();
  warmImage("/portrait-about.jpg");
}
