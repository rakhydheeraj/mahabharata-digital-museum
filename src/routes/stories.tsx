import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { CharacterChips } from "@/components/site/CharacterChips";
import { EmptyState, FilterPills, SearchField } from "@/components/site/FilterBar";
import { PageHero, TraditionNote } from "@/components/site/PageHero";
import { STORY_PHASES, stories } from "@/data/stories";
import { matchesText } from "@/lib/character-filter";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/stories")({
  validateSearch: z.object({ q: z.string().optional(), phase: z.string().optional() }),
  head: () => ({
    meta: pageMeta(
      "Stories and events",
      "The great episodes of the Mahabharata in order: Bhishma's vow, the house of lac, the game of dice, the exile, the embassy and the aftermath.",
    ),
  }),
  component: Stories,
});

function Stories() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<string[]>([]);
  const phase = STORY_PHASES.find((p) => p === search.phase);
  const results = stories.filter(
    (s) => (!phase || s.phase === phase) && matchesText(search.q, s.title, s.summary, s.parva, s.body.join(" ")),
  );
  // A single match (for example, arriving from site search) opens by itself.
  const isOpen = (id: string) => open.includes(id) || (results.length === 1 && Boolean(search.q));
  const toggle = (id: string) => setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  return (
    <>
      <PageHero
        scene="stories"
        eyebrow="The telling"
        title="Stories and events"
        lead="The episodes that carry the epic from a king's promise to a fisherman to the last walk into the mountains, each with the book in which it is told."
      />
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
          <SearchField
            label="Search stories"
            placeholder="Search stories…"
            value={search.q ?? ""}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, q: v || undefined }), replace: true })}
          />
          <FilterPills
            label="Filter by part of the story"
            options={STORY_PHASES.map((p) => ({ value: p, label: p }))}
            value={phase}
            onChange={(v) => navigate({ to: ".", search: (prev) => ({ ...prev, phase: v }), replace: true })}
          />
        </div>
        <p aria-live="polite" className="mt-6 font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          {results.length} of {stories.length} stories
        </p>
        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No story found" text="No episode matches these filters.">
              <Link to="/stories" className="font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">Clear filters</Link>
            </EmptyState>
          </div>
        ) : (
          <ol className="relative mt-6 space-y-6 border-l border-border pl-6 sm:pl-8">
            {results.map((s) => {
              const expanded = isOpen(s.id);
              return (
                <li key={s.id} className="relative">
                  <span className="absolute -left-[1.85rem] top-7 size-2.5 rotate-45 bg-gold sm:-left-[2.35rem]" aria-hidden="true" />
                  <article className="rounded-lg border border-border bg-card p-5 shadow-card sm:p-7">
                    <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                      {s.phase} <span className="text-muted-foreground">· {s.parva}</span>
                    </p>
                    <h2 className="mt-2 text-2xl text-foreground">{s.title}</h2>
                    <p className="mt-3 text-lg">{s.summary}</p>
                    {expanded && (
                      <div className="mt-5 animate-fade space-y-4 border-t border-border pt-5">
                        {s.body.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                        {s.note && <TraditionNote label="Note on sources">{s.note}</TraditionNote>}
                        <div>
                          <h3 className="mb-2 font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Who is in it</h3>
                          <CharacterChips slugs={s.characters} />
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggle(s.id)}
                      className="mt-5 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline"
                    >
                      {expanded ? "Close the story" : "Read the story"}
                      <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
                    </button>
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </>
  );
}
