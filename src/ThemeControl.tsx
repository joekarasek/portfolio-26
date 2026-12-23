import { useEffect, useState } from "react";

import {
  applyTheme,
  isTheme,
  persistTheme,
  readAppliedTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "./theme";

export function ThemeControl() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const next = resolveTheme();
    applyTheme(next);
    setTheme(next);

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      try {
        if (isTheme(window.localStorage.getItem(THEME_STORAGE_KEY))) return;
      } catch {
        // Keep following the system if storage is unavailable.
      }
      const systemTheme = resolveTheme();
      applyTheme(systemTheme);
      setTheme(systemTheme);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const current = theme ?? readAppliedThemeSafe();
  const nextTheme: Theme = current === "dark" ? "light" : "dark";

  return (
    <button
      aria-label={`Switch to ${nextTheme} mode`}
      className="chrome__link chrome__theme"
      type="button"
      onClick={() => {
        const applied = theme ?? readAppliedThemeSafe();
        const next: Theme = applied === "dark" ? "light" : "dark";
        persistTheme(next);
        setTheme(next);
      }}
    >
      <span className="chrome__theme-dark">Dark</span>
      <span className="chrome__theme-light">Light</span>
    </button>
  );
}

function readAppliedThemeSafe(): Theme {
  if (typeof document === "undefined") return "dark";
  return readAppliedTheme();
}
