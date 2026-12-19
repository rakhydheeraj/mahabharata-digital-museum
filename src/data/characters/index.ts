import { CATEGORIES, type Category, type CategoryId, type Character } from "../types";
import { pandavas } from "./pandavas";
import { kauravas } from "./kauravas";
import { divine } from "./divine";
import { warriors } from "./warriors";
import { others } from "./others";

export const characters: Character[] = [...pandavas, ...kauravas, ...divine, ...warriors, ...others];

const bySlug = new Map(characters.map((c) => [c.slug, c]));

export function getCharacter(slug: string): Character | undefined {
  return bySlug.get(slug);
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: id, description: "" };
}

export const featuredCharacters = characters.filter((c) => c.featured);

/** Portraits are CDN pointers in src/assets/characters, one per slug. */
const pointers = import.meta.glob<{ url: string }>("../../assets/characters/*.asset.json", {
  eager: true,
  import: "default",
});

const portraits = new Map<string, string>();
for (const [path, pointer] of Object.entries(pointers)) {
  const file = path.split("/").pop() ?? "";
  portraits.set(file.replace(".webp.asset.json", ""), pointer.url);
}

export function getPortrait(slug: string): string | undefined {
  return portraits.get(slug);
}

export { CATEGORIES };
export type { Category, CategoryId, Character };
