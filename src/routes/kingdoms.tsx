import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { z } from "zod";
import { CharacterChips } from "@/components/site/CharacterChips";
import { EmptyState, FilterPills, SearchField } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { LOCATION_TYPES, locations } from "@/data/locations";
import { matchesText } from "@/lib/character-filter";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/kingdoms")({
  validateSearch: z.object({ q: z.string().optional(), type: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Kingdoms and locations",
      "The capitals, kingdoms, sacred grounds and forests of the Mahabharata, from Hastinapura and Indraprastha to Kurukshetra and Dwaraka.",
    ),
  }),
  component: Kingdoms,
});

function Kingdoms() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const type = LOCATION_TYPES.find((t) => t === search.type);
  const results = locations.filter(
    (l) => (!type || l.type === type) && matchesText(search.q, l.name, l.description, l.significance, l.identifiedWith),
  );

  return (
    <>
      <PageHero
        scene="kingdoms"
        eyebrow="The map of the epic"
        title="Kingdoms and locations"
        lead="The cities the Kurus ruled and fought over, the courts that took sides, and the forests where the exiles waited."
      />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
          <SearchField
            label="Search places"
            placeholder="Search places…"
            value={search.q ?? ""}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, q: v || undefined }), replace: true })}
          />
          <FilterPills
            label="Filter by kind of place"
            options={LOCATION_TYPES.map((t) => ({ value: t, label: t }))}
            value={type}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, type: v }), replace: true })}
          />
        </div>
        <p aria-live="polite" className="mt-6 font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          {results.length} of {locations.length} places
        </p>
        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No place found" text="Nothing on the map matches these filters.">
              <Link to="/kingdoms" className="font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">Clear filters</Link>
            </EmptyState>
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {results.map((l) => (
              <li key={l.id} className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-card transition-shadow duration-500 hover:shadow-glow">
                <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">{l.type}</p>
                <h2 className="mt-2 text-2xl text-foreground">{l.name}</h2>
                <p className="mt-4">{l.description}</p>
                <h3 className="mt-5 font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Why it matters</h3>
                <p className="mt-1 text-sm">{l.significance}</p>
                <p className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-2 rounded-md bg-muted p-3 text-sm text-muted-foreground">
                  <MapPin className="mt-1 size-4 text-gold" />
                  <span>
                    <span className="text-foreground">Traditionally identified with:</span> {l.identifiedWith}. Such
                    identifications are tradition or scholarly proposal, not settled fact.
                  </span>
                </p>
                {l.characters.length > 0 && (
                  <div className="mt-auto pt-5">
                    <h3 className="mb-2 font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Associated with</h3>
                    <CharacterChips slugs={l.characters} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
