import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CharacterGrid } from "@/components/site/CharacterCard";
import { EmptyState, FilterPills, SearchField } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { CATEGORIES, characters, featuredCharacters } from "@/data/characters";
import { filterCharacters } from "@/lib/character-filter";
import { pageMeta } from "@/lib/seo";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.string().optional(),
  featured: z.boolean().optional(),
});

export const Route = createFileRoute("/characters/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: pageMeta(
      "Character Explorer",
      "Search and filter the major characters of the Mahabharata: the Pandavas, the Kauravas, gods, warriors, teachers, elders and queens.",
    ),
  }),
  component: Explorer,
});

function Explorer() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterCharacters(characters, search);
  const filtered = Boolean(search.q || search.category || search.featured || search.sort);
  const category = CATEGORIES.find((c) => c.id === search.category);

  return (
    <>
      <PageHero
        eyebrow="Character explorer"
        title="The people of the epic"
        lead={`${characters.length} major characters in five groups. Search by name or title, filter by group, and open any portrait for the full profile.`}
      />
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchField
              label="Search characters"
              placeholder="Search by name or title…"
              value={search.q ?? ""}
              onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, q: v || undefined }), replace: true })}
            />
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Switch
                  checked={search.featured ?? false}
                  onCheckedChange={(on) => navigate({ to: ".", search: (prev) => ({ ...prev, featured: on || undefined }), replace: true })}
                />
                Featured only
              </label>
              <Select
                value={search.sort === "az" || search.sort === "za" ? search.sort : "museum"}
                onValueChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, sort: v === "museum" ? undefined : v }), replace: true })}
              >
                <SelectTrigger aria-label="Sort order" className="h-11 w-44 rounded-full bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="museum">Museum order</SelectItem>
                  <SelectItem value="az">Name, A to Z</SelectItem>
                  <SelectItem value="za">Name, Z to A</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <FilterPills
            label="Filter by category"
            options={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
            value={category?.id}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, category: v }), replace: true })}
          />
        </div>

        {!filtered && (
          <section className="mt-12">
            <h2 className="text-2xl text-foreground">Featured characters</h2>
            <p className="mt-2 text-muted-foreground">The figures at the centre of the story.</p>
            <div className="mt-6">
              <CharacterGrid characters={featuredCharacters} />
            </div>
          </section>
        )}

        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl text-foreground">{category ? category.label : filtered ? "Results" : "All characters"}</h2>
            <p aria-live="polite" className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {results.length} of {characters.length} characters
            </p>
          </div>
          {category && <p className="mt-2 text-muted-foreground">{category.description}</p>}
          <div className="mt-6">
            {results.length > 0 ? (
              <CharacterGrid characters={results} />
            ) : (
              <EmptyState title="No one by that name" text="No character matches these filters. Try a different spelling or clear the filters.">
                <Link to="/characters" className="font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
                  Clear filters
                </Link>
              </EmptyState>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
