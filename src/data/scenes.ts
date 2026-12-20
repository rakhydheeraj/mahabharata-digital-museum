/** Scene paintings are CDN pointers in src/assets/scenes, one per section. */
export type SceneId = "hero" | "war" | "gita" | "weapons" | "kingdoms" | "stories";

const pointers = import.meta.glob<{ url: string }>("../assets/scenes/*.asset.json", {
  eager: true,
  import: "default",
});

const scenes = new Map<string, string>();
for (const [path, pointer] of Object.entries(pointers)) {
  const file = path.split("/").pop() ?? "";
  scenes.set(file.replace(".webp.asset.json", ""), pointer.url);
}

export function getScene(id: SceneId): string {
  return scenes.get(id) ?? "";
}
