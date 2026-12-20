import { createFileRoute, Link } from "@tanstack/react-router";
import { CharacterGrid } from "@/components/site/CharacterCard";
import { EmptyState } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { characters } from "@/data/characters";
import { useFavorites } from "@/hooks/use-favorites";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      ...pageMeta("Your favorites", "The characters of the Mahabharata you have saved to your own gallery."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Favorites,
});

function Favorites() {
  const { favorites } = useFavorites();
  const saved = characters.filter((c) => favorites.includes(c.slug));

  return (
    <>
      <PageHero
        eyebrow="Your gallery"
        title="Favorites"
        lead="Characters you have marked with the heart. They are kept in this browser on this device."
      />
      <div className="mx-auto max-w-7xl px-5 py-10">
        {saved.length === 0 ? (
          <EmptyState title="Your gallery is empty" text="Tap the heart on any character portrait to keep it here.">
            <Link to="/characters" className="font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
              Explore the characters →
            </Link>
          </EmptyState>
        ) : (
          <>
            <p aria-live="polite" className="mb-6 font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {saved.length} saved
            </p>
            <CharacterGrid characters={saved} />
          </>
        )}
      </div>
    </>
  );
}
