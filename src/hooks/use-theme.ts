import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "mbu-theme";
const listeners = new Set<() => void>();

function read(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage unavailable: the theme lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

/** Dark is the default; the saved choice is applied before paint by the script in __root.tsx. */
export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "dark");
  return { theme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}
