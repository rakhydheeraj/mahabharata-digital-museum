import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CharacterChips } from "@/components/site/CharacterChips";
import { EmptyState, FilterPills, SearchField } from "@/components/site/FilterBar";
import { PageHero, TraditionNote } from "@/components/site/PageHero";
import { WEAPON_TYPES, weapons } from "@/data/weapons";
import { matchesText } from "@/lib/character-filter";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/weapons")({
  validateSearch: z.object({ q: z.string().optional(), type: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Divine weapons and powers",
      "The celestial astras, bows and gifts of the gods in the Mahabharata: where each came from, who held it and how it was used.",
    ),
  }),
  component: Weapons,
});

function Weapons() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const type = WEAPON_TYPES.find((t) => t === search.type);
  const results = weapons.filter(
    (w) => (!type || w.type === type) && matchesText(search.q, w.name, w.description, w.source, w.inTheEpic),
  );

  return (
    <>
      <PageHero
        scene="weapons"
        eyebrow="The armoury"
        title="Divine weapons and powers"
        lead="An astra is a weapon called down by mantra and given by a god or a teacher. The epic is as interested in who may be trusted with one as in what it can do."
      />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
          <SearchField
            label="Search weapons"
            placeholder="Search weapons…"
            value={search.q ?? ""}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, q: v || undefined }), replace: true })}
          />
          <FilterPills
            label="Filter by type"
            options={WEAPON_TYPES.map((t) => ({ value: t, label: t }))}
            value={type}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, type: v }), replace: true })}
          />
        </div>
        <p aria-live="polite" className="mt-6 font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          {results.length} of {weapons.length} weapons
        </p>
        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No weapon found" text="Nothing in the armoury matches these filters.">
              <Link to="/weapons" className="font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">Clear filters</Link>
            </EmptyState>
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {results.map((w) => (
              <li key={w.id} className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-card transition-shadow duration-500 hover:shadow-glow">
                <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">{w.type}</p>
                <h2 className="mt-2 text-2xl text-foreground">{w.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">Source: {w.source}</p>
                <p className="mt-4">{w.description}</p>
                <h3 className="mt-5 font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">In the epic</h3>
                <p className="mt-1 text-sm">{w.inTheEpic}</p>
                {w.note && (
                  <div className="mt-4">
                    <TraditionNote label="Note on sources">{w.note}</TraditionNote>
                  </div>
                )}
                <div className="mt-auto pt-5">
                  <h3 className="mb-2 font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Held by</h3>
                  <CharacterChips slugs={w.wielders} />
                  {w.otherWielders && w.otherWielders.length > 0 && (
                    <p className="mt-3 text-sm text-muted-foreground">Also: {w.otherWielders.join(", ")}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
