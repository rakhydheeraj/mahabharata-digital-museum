import { describe, expect, it } from "vitest";
import { CATEGORIES, characters, getCharacter, getPortrait } from "@/data/characters";
import { familyTrees, type TreePerson } from "@/data/familyTree";
import { locations } from "@/data/locations";
import { stories } from "@/data/stories";
import { warDays } from "@/data/war";
import { weapons } from "@/data/weapons";
import { filterCharacters } from "@/lib/character-filter";

describe("character collection", () => {
  it("lists every character once, in a known category, with a portrait", () => {
    const slugs = characters.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(characters.map((c) => c.name)).size).toBe(characters.length);
    const categoryIds = CATEGORIES.map((c) => c.id);
    for (const c of characters) {
      expect(categoryIds).toContain(c.category);
      expect(getPortrait(c.slug), c.slug).toBeTruthy();
    }
  });

  it("links only to profiles that exist", () => {
    const treeSlugs = (p: TreePerson): string[] => [...(p.slug ? [p.slug] : []), ...(p.children ?? []).flatMap(treeSlugs)];
    const refs = [
      ...weapons.flatMap((w) => w.wielders),
      ...stories.flatMap((s) => s.characters),
      ...locations.flatMap((l) => l.characters),
      ...warDays.flatMap((d) => [...d.characters, ...d.fallen.flatMap((f) => (f.slug ? [f.slug] : []))]),
      ...familyTrees.flatMap((t) => treeSlugs(t.root)),
    ];
    const missing = [...new Set(refs)].filter((slug) => !getCharacter(slug));
    expect(missing).toEqual([]);
  });

  it("covers all eighteen days of the war in order", () => {
    expect(warDays.map((d) => d.day)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1));
  });
});

describe("character explorer filters", () => {
  it("finds a character by name or alternative name", () => {
    expect(filterCharacters(characters, { q: "arjun" }).map((c) => c.slug)).toContain("arjuna");
    expect(filterCharacters(characters, { q: "Dharmaraja" }).map((c) => c.slug)).toContain("yudhishthira");
    expect(filterCharacters(characters, { q: "zzzz" })).toEqual([]);
  });

  it("keeps only the chosen category", () => {
    const out = filterCharacters(characters, { category: "kauravas" });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((c) => c.category === "kauravas")).toBe(true);
  });

  it("keeps only featured characters when asked", () => {
    const out = filterCharacters(characters, { featured: true });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((c) => c.featured)).toBe(true);
  });

  it("sorts alphabetically in both directions", () => {
    const az = filterCharacters(characters, { sort: "az" }).map((c) => c.name);
    expect(az).toEqual([...az].sort((a, b) => a.localeCompare(b)));
    expect(filterCharacters(characters, { sort: "za" }).map((c) => c.name)).toEqual([...az].reverse());
  });
});
