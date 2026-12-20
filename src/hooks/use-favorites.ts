import { useCallback, useSyncExternalStore } from "react";

const KEY = "mbu-favorites";
const EMPTY: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function toggleFavorite(slug: string) {
  const current = read();
  cache = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Storage unavailable: the choice lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

/** Favorite character slugs, kept in this browser. Empty on the server and until hydration. */
export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY);
  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);
  return { favorites, isFavorite, toggle: toggleFavorite };
}
