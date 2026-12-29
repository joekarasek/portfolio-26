export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: string | null): value is Theme {
  return value === "dark" || value === "light";
}

export function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function getStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

const THEME_COLOR: Record<Theme, string> = {
  dark: "#0b0c10",
  light: "#f2f0ea",
};

function syncThemeColor(theme: Theme) {
  const color = THEME_COLOR[theme];
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!(meta instanceof HTMLMetaElement)) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = color;
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  syncThemeColor(theme);
}

export function persistTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore quota or private-mode failures; the in-memory theme still applies.
  }
  applyTheme(theme);
}

export function readAppliedTheme(): Theme {
  const applied = document.documentElement.getAttribute("data-theme");
  return isTheme(applied) ? applied : resolveTheme();
}
