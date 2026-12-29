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

const PRERENDERED_THEME: Theme = "dark";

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

  // The first client render must match the prerendered HTML, which is always dark.
  // Reading the real theme here causes a hydration mismatch in light mode, and React
  // recovers by replacing the whole page, including the header iOS Safari samples
  // to fill the status bar. The effect above sets the real theme after hydration.
  const current = theme ?? PRERENDERED_THEME;
  const nextTheme: Theme = current === "dark" ? "light" : "dark";

  return (
    <button
      aria-label={`Switch to ${nextTheme} mode`}
      className="chrome__link chrome__theme"
      type="button"
      onClick={() => {
        const applied = theme ?? readAppliedTheme();
        const next: Theme = applied === "dark" ? "light" : "dark";
        persistTheme(next);
        setTheme(next);
      }}
    >
      <SunIcon className="chrome__theme-icon chrome__theme-sun" />
      <MoonIcon className="chrome__theme-icon chrome__theme-moon" />
      <span className="chrome__theme-label">{nextTheme === "light" ? "Light" : "Dark"}</span>
    </button>
  );
}

function SunIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.64 5.64l1.06 1.06M17.3 17.3l1.06 1.06M5.64 18.36l1.06-1.06M17.3 6.7l1.06-1.06"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.2 4.05A8.2 8.2 0 1 0 19.95 15.2 6.4 6.4 0 0 1 15.2 4.05Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}
