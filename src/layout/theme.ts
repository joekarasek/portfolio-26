export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: string | null): value is Theme {
  return value === "dark" || value === "light";
}

export function getStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** Dark is the default until the visitor saves an explicit Light or Dark choice. */
export function resolveTheme(): Theme {
  return getStoredTheme() ?? "dark";
}

const THEME_COLOR: Record<Theme, string> = {
  dark: "#0b0c10",
  light: "#f2f0ea",
};

/** Matches the CSS `color-scheme` values in _tokens.scss. */
const COLOR_SCHEME: Record<Theme, string> = {
  dark: "dark",
  light: "light only",
};

function setMeta(name: string, content: string) {
  document.querySelectorAll<HTMLMetaElement>(`meta[name="${name}"]`).forEach((meta) => {
    meta.content = content;
  });
}

/**
 * The saved theme can differ from the phone's, and `prefers-color-scheme` always reports
 * the phone's. Every theme-color tag gets the site's color so the tag Safari picks by
 * media query is right either way. index.html does the same before first paint.
 */
export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  setMeta("theme-color", THEME_COLOR[theme]);
  setMeta("color-scheme", COLOR_SCHEME[theme]);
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
