import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CharacterChips } from "@/components/site/CharacterChips";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { kauravaCommanders, warDays, warFacts } from "@/data/war";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/war")({
  validateSearch: z.object({ day: z.number().optional() }),
  head: () => ({
    meta: pageMeta(
      "The Kurukshetra War, day by day",
      "A timeline of the eighteen days of the Kurukshetra War: who commanded, what happened and who fell on each day.",
    ),
  }),
  component: War,
});

function War() {
  const { day: requested } = Route.useSearch();
  const current = warDays.find((d) => d.day === requested) ?? warDays[0];
  if (!current) return null;
  const prev = warDays.find((d) => d.day === current.day - 1);
  const next = warDays.find((d) => d.day === current.day + 1);

  return (
    <>
      <PageHero
        scene="war"
        eyebrow="Eighteen days"
        title="The Kurukshetra War"
        lead="Eleven armies against seven, on the field of the Kurus. Follow the war one day at a time."
      />

      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-3">
          <div>
            <p className="eyebrow">The two hosts</p>
            <p className="mt-3">
              <span className="font-display text-3xl text-gold">{warFacts.kauravaArmies}</span> akshauhinis for the Kauravas,{" "}
              <span className="font-display text-3xl text-gold">{warFacts.pandavaArmies}</span> for the Pandavas.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{warFacts.akshauhini}</p>
          </div>
          <div>
            <p className="eyebrow">Kaurava commanders</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {kauravaCommanders.map((c) => (
                <li key={c.name} className="flex justify-between gap-4 border-b border-border/60 pb-1.5">
                  {c.slug ? (
                    <Link to="/characters/$slug" params={{ slug: c.slug }} className="text-foreground hover:text-gold">{c.name}</Link>
                  ) : (
                    <span>{c.name}</span>
                  )}
                  <span className="text-muted-foreground">{c.days}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Who lived</p>
            <p className="mt-3 text-sm"><span className="text-muted-foreground">Pandava side:</span> {warFacts.survivorsPandava.join(", ")}.</p>
            <p className="mt-2 text-sm"><span className="text-muted-foreground">Kaurava side:</span> {warFacts.survivorsKaurava.join(", ")}.</p>
            <p className="mt-2 text-sm text-muted-foreground">Told in the {warFacts.books}.</p>
          </div>
        </div>
      </section>

      <div id="timeline" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
        <SectionHeading eyebrow="The timeline" title="Choose a day" />
        <nav aria-label="Days of the war" className="-mx-5 overflow-x-auto px-5 pb-3">
          <ol className="flex min-w-max gap-2">
            {warDays.map((d) => (
              <li key={d.day}>
                <Link
                  to="/war"
                  search={{ day: d.day }}
                  resetScroll={false}
                  aria-current={d.day === current.day ? "step" : undefined}
                  aria-label={`Day ${d.day}: ${d.title}`}
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full border font-display text-sm transition-all",
                    d.day === current.day
                      ? "scale-110 border-gold bg-primary text-primary-foreground shadow-glow"
                      : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground",
                  )}
                >
                  {d.day}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <article key={current.day} className="mt-8 animate-rise rounded-lg border border-border bg-card p-6 shadow-card sm:p-10">
          <p className="font-display text-[0.7rem] uppercase tracking-[0.28em] text-gold">
            Day {current.day} of 18 <span className="text-muted-foreground">· Kaurava commander: {current.commander}</span>
          </p>
          <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">{current.title}</h2>
          <p className="mt-4 max-w-3xl text-lg">{current.summary}</p>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div>
              <h3 className="font-display text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">What happened</h3>
              <ol className="mt-4 space-y-4 border-l border-border pl-6">
                {current.events.map((e) => (
                  <li key={e} className="relative">
                    <span className="absolute -left-[1.85rem] top-[0.7em] size-2 rotate-45 bg-gold" aria-hidden="true" />
                    {e}
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">The fallen</h3>
                {current.fallen.length === 0 ? (
                  <p className="mt-3 text-sm italic text-muted-foreground">No named leader falls on this day.</p>
                ) : (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {current.fallen.map((f) => (
                      <li key={f.name}>
                        {f.slug ? (
                          <Link to="/characters/$slug" params={{ slug: f.slug }} className="text-gold hover:underline">{f.name}</Link>
                        ) : (
                          f.name
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {current.characters.length > 0 && (
                <div>
                  <h3 className="mb-3 font-display text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">Central figures</h3>
                  <CharacterChips slugs={current.characters} />
                </div>
              )}
            </div>
          </div>

          <nav aria-label="Previous and next day" className="mt-10 flex justify-between gap-4 border-t border-border pt-6">
            {prev ? (
              <Link to="/war" search={{ day: prev.day }} resetScroll={false} className="font-display text-xs uppercase tracking-[0.2em] text-gold hover:underline">
                ← Day {prev.day}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to="/war" search={{ day: next.day }} resetScroll={false} className="font-display text-xs uppercase tracking-[0.2em] text-gold hover:underline">
                Day {next.day} →
              </Link>
            ) : (
              <Link to="/stories" search={{ phase: "Aftermath" }} className="font-display text-xs uppercase tracking-[0.2em] text-gold hover:underline">
                After the war →
              </Link>
            )}
          </nav>
        </article>
      </div>
    </>
  );
}
