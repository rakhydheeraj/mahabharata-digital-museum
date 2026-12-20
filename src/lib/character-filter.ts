import type { Character } from "@/data/types";

export type SortOrder = "az" | "za";

export interface CharacterFilter {
  q?: string | undefined;
  category?: string | undefined;
  featured?: boolean | undefined;
  sort?: string | undefined;
}

/** Explorer rules: text search over names and summary, category, featured only, A to Z or Z to A. */
export function filterCharacters(list: Character[], filter: CharacterFilter): Character[] {
  const q = (filter.q ?? "").trim().toLowerCase();
  let out = list.filter((c) => {
    if (filter.category && c.category !== filter.category) return false;
    if (filter.featured && !c.featured) return false;
    if (!q) return true;
    const haystack = [c.name, ...c.altNames, c.summary, c.kingdom].join(" ").toLowerCase();
    return haystack.includes(q);
  });
  if (filter.sort === "az") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
  if (filter.sort === "za") out = [...out].sort((a, b) => b.name.localeCompare(a.name));
  return out;
}

export function matchesText(q: string | undefined, ...fields: (string | undefined)[]): boolean {
  const needle = (q ?? "").trim().toLowerCase();
  if (!needle) return true;
  return fields.some((f) => (f ?? "").toLowerCase().includes(needle));
}
