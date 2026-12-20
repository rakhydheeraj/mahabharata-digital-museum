import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftRight } from "lucide-react";
import { z } from "zod";
import { PageHero } from "@/components/site/PageHero";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, characters, getCategory, getCharacter, getPortrait, type Character } from "@/data/characters";
import { pageMeta } from "@/lib/seo";

const searchSchema = z.object({ a: z.string().optional(), b: z.string().optional() });

export const Route = createFileRoute("/compare")({
  validateSearch: searchSchema,
  head: () => ({
    meta: pageMeta(
      "Compare two characters",
      "Set any two characters of the Mahabharata side by side: family, teachers, weapons, powers and what the epic says of their skill in battle.",
    ),
  }),
  component: Compare,
});

const PAIRS: [string, string][] = [
  ["arjuna", "karna"],
  ["bhima", "duryodhana"],
  ["bhishma", "drona"],
  ["krishna", "shakuni"],
  ["draupadi", "gandhari"],
];

function Picker({ label, value, onChange }: { label: string; value: string | undefined; onChange: (slug: string) => void }) {
  return (
    <Select value={value ?? ""} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="h-12 w-full rounded-full bg-card px-5 text-base">
        <SelectValue placeholder="Choose a character" />
      </SelectTrigger>
      <SelectContent className="max-h-80">
        {CATEGORIES.map((cat) => (
          <SelectGroup key={cat.id}>
            <SelectLabel className="font-display text-[0.65rem] uppercase tracking-[0.22em] text-gold">{cat.label}</SelectLabel>
            {characters
              .filter((c) => c.category === cat.id)
              .map((c) => (
                <SelectItem key={c.slug} value={c.slug}>
                  {c.name}
                </SelectItem>
              ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

function Cell({ value }: { value: string | string[] | undefined }) {
  if (!value || value.length === 0) return <p className="italic text-muted-foreground">The epic gives no account.</p>;
  if (typeof value === "string") return <p>{value}</p>;
  return (
    <ul className="space-y-1.5">
      {value.map((v) => (
        <li key={v} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
          <span className="mt-[0.7em] size-1.5 rotate-45 bg-gold" aria-hidden="true" />
          <span>{v}</span>
        </li>
      ))}
    </ul>
  );
}

function Portrait({ c }: { c: Character }) {
  return (
    <div className="text-center">
      <Link to="/characters/$slug" params={{ slug: c.slug }} className="group block">
        <div className="frame-gold mx-auto aspect-[3/4] w-full max-w-56 overflow-hidden rounded-lg bg-muted">
          <img src={getPortrait(c.slug)} alt={`Painted portrait of ${c.name}`} width={768} height={1024} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <h2 className="mt-5 text-2xl text-foreground group-hover:text-gold sm:text-3xl">{c.name}</h2>
      </Link>
      <p className="mt-1 font-display text-[0.65rem] uppercase tracking-[0.24em] text-gold">{getCategory(c.category).label}</p>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">{c.summary}</p>
    </div>
  );
}

function Compare() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const a = search.a ? getCharacter(search.a) : undefined;
  const b = search.b ? getCharacter(search.b) : undefined;

  const rows: { label: string; get: (c: Character) => string | string[] | undefined }[] = [
    { label: "Also known as", get: (c) => c.altNames },
    { label: "Kingdom", get: (c) => c.kingdom },
    { label: "Parents", get: (c) => c.parents },
    { label: "Teachers", get: (c) => c.teachers },
    { label: "Personality", get: (c) => c.personality },
    { label: "Powers and abilities", get: (c) => c.powers },
    { label: "Weapons", get: (c) => c.weapons },
    { label: "Achievements", get: (c) => c.achievements },
    { label: "Role in the war", get: (c) => c.warRole },
    { label: "Death or final destiny", get: (c) => c.destiny },
  ];
  const combat: { label: string; get: (c: Character) => string | undefined }[] = [
    { label: "Physical strength", get: (c) => c.combat?.strength },
    { label: "Archery", get: (c) => c.combat?.archery },
    { label: "Skill with weapons", get: (c) => c.combat?.weaponSkills },
    { label: "Knowledge of war", get: (c) => c.combat?.militaryKnowledge },
  ];

  return (
    <>
      <PageHero
        eyebrow="Side by side"
        title="Compare two characters"
        lead="Choose any two figures to read their profiles against each other."
      />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Picker label="First character" value={a?.slug} onChange={(slug) => navigate({ to: ".", search: (prev) => ({ ...prev, a: slug }) })} />
          <button
            type="button"
            aria-label="Swap the two characters"
            disabled={!a && !b}
            onClick={() => navigate({ to: ".", search: { ...(b ? { a: b.slug } : {}), ...(a ? { b: a.slug } : {}) } })}
            className="mx-auto inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold disabled:opacity-40"
          >
            <ArrowLeftRight className="size-4" />
          </button>
          <Picker label="Second character" value={b?.slug} onChange={(slug) => navigate({ to: ".", search: (prev) => ({ ...prev, b: slug }) })} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Well-known pairs</span>
          {PAIRS.map(([x, y]) => (
            <Link
              key={`${x}-${y}`}
              to="/compare"
              search={{ a: x, b: y }}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm transition-colors hover:border-gold hover:text-gold"
            >
              {getCharacter(x)?.name} and {getCharacter(y)?.name}
            </Link>
          ))}
        </div>

        <p className="mt-8 rounded-md border border-maroon/60 bg-maroon/10 p-4 text-sm">
          <strong className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-gold">A note on fairness. </strong>
          The Mahabharata does not rank its heroes, and its own characters disagree about who is greatest. This page
          gives no scores and declares no winner. Each entry reports what the epic says of that character.
        </p>

        {a && b && a.slug === b.slug && (
          <p className="mt-8 text-center text-muted-foreground">Choose two different characters to compare.</p>
        )}

        {(!a || !b) && (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card/60 px-6 py-14 text-center">
            <h2 className="text-xl text-foreground">{a || b ? "Choose one more character" : "Choose two characters to begin"}</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">Use the two menus above, or start with one of the well-known pairs.</p>
          </div>
        )}

        {a && b && a.slug !== b.slug && (
          <div className="mt-10 animate-rise">
            <div className="grid grid-cols-2 gap-4 sm:gap-10">
              <Portrait c={a} />
              <Portrait c={b} />
            </div>

            <div className="mt-12 overflow-hidden rounded-lg border border-border bg-card">
              {rows.map((row) => (
                <section key={row.label} className="border-b border-border p-5 last:border-b-0 sm:p-6">
                  <h3 className="mb-4 text-center font-display text-[0.7rem] uppercase tracking-[0.28em] text-gold">{row.label}</h3>
                  <div className="grid gap-6 text-sm sm:grid-cols-2 sm:gap-10 sm:text-base">
                    {[a, b].map((c) => (
                      <div key={c.slug} className="min-w-0">
                        <p className="mb-2 font-display text-xs uppercase tracking-[0.2em] text-muted-foreground sm:hidden">{c.name}</p>
                        <Cell value={row.get(c)} />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <h2 className="mt-14 text-2xl text-foreground sm:text-3xl">In battle, as the epic describes it</h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              These are descriptions, not measurements. Praise in the epic is often spoken by a friend or a rival, and
              the outcome of a duel usually turns on curses, vows and divine help as much as on skill.
            </p>
            <div className="mt-6 overflow-hidden rounded-lg border border-border bg-card">
              {combat.map((row) => (
                <section key={row.label} className="border-b border-border p-5 last:border-b-0 sm:p-6">
                  <h3 className="mb-4 text-center font-display text-[0.7rem] uppercase tracking-[0.28em] text-gold">{row.label}</h3>
                  <div className="grid gap-6 text-sm sm:grid-cols-2 sm:gap-10 sm:text-base">
                    {[a, b].map((c) => (
                      <div key={c.slug} className="min-w-0">
                        <p className="mb-2 font-display text-xs uppercase tracking-[0.2em] text-muted-foreground sm:hidden">{c.name}</p>
                        {row.get(c) ? (
                          <p>{row.get(c)}</p>
                        ) : (
                          <p className="italic text-muted-foreground">The epic does not describe {c.name} as a fighter in this respect.</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
