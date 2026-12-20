import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { characters, getCategory } from "@/data/characters";
import { locations } from "@/data/locations";
import { stories } from "@/data/stories";
import { warDays } from "@/data/war";
import { weapons } from "@/data/weapons";
import { matchesText } from "@/lib/character-filter";

const itemClass =
  "flex flex-col rounded-md px-3 py-2 text-left transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:outline-hidden";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-2">
      <h3 className="px-3 pb-1 font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">{title}</h3>
      <ul>{children}</ul>
    </section>
  );
}

function Row({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <span className="text-foreground">{title}</span>
      <span className="line-clamp-1 text-sm text-muted-foreground">{sub}</span>
    </>
  );
}

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const query = q.trim();
    if (query.length < 2) return null;
    return {
      characters: characters.filter((c) => matchesText(query, c.name, c.altNames.join(" "), c.summary)).slice(0, 6),
      weapons: weapons.filter((w) => matchesText(query, w.name, w.description, w.source)).slice(0, 4),
      stories: stories.filter((s) => matchesText(query, s.title, s.summary)).slice(0, 4),
      locations: locations.filter((l) => matchesText(query, l.name, l.description)).slice(0, 4),
      days: warDays.filter((d) => matchesText(query, d.title, d.summary, d.events.join(" "))).slice(0, 4),
    };
  }, [q]);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const total = results
    ? results.characters.length + results.weapons.length + results.stories.length + results.locations.length + results.days.length
    : 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
      >
        <Search className="size-4" />
      </button>
      <Dialog open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
        <DialogContent className="top-[12%] max-h-[80vh] translate-y-0 gap-0 overflow-hidden border-border bg-popover p-0 sm:max-w-xl">
          <DialogTitle className="sr-only">Search the Mahabharata Universe</DialogTitle>
          <DialogDescription className="sr-only">
            Search characters, weapons, stories, kingdoms and the days of the war.
          </DialogDescription>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-4 shrink-0 text-gold" />
            <input
              autoFocus
              type="search"
              aria-label="Search everything"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search characters, weapons, stories, places…"
              className="h-14 w-full bg-transparent pr-8 text-base text-foreground placeholder:text-muted-foreground focus:outline-hidden [&::-webkit-search-cancel-button]:hidden"
            />
          </div>
          <div className="max-h-[60vh] overflow-y-auto p-2">
            {!results && (
              <p className="px-3 py-8 text-center text-muted-foreground">
                Type at least two letters. Try “Arjuna”, “Gandiva” or “dice”.
              </p>
            )}
            {results && total === 0 && (
              <p className="px-3 py-8 text-center text-muted-foreground">Nothing in the collection matches “{q.trim()}”.</p>
            )}
            {results && results.characters.length > 0 && (
              <Group title="Characters">
                {results.characters.map((c) => (
                  <li key={c.slug}>
                    <Link to="/characters/$slug" params={{ slug: c.slug }} onClick={close} className={itemClass}>
                      <Row title={c.name} sub={getCategory(c.category).label} />
                    </Link>
                  </li>
                ))}
              </Group>
            )}
            {results && results.weapons.length > 0 && (
              <Group title="Weapons">
                {results.weapons.map((w) => (
                  <li key={w.id}>
                    <Link to="/weapons" search={{ q: w.name }} onClick={close} className={itemClass}>
                      <Row title={w.name} sub={w.type} />
                    </Link>
                  </li>
                ))}
              </Group>
            )}
            {results && results.stories.length > 0 && (
              <Group title="Stories">
                {results.stories.map((s) => (
                  <li key={s.id}>
                    <Link to="/stories" search={{ q: s.title }} onClick={close} className={itemClass}>
                      <Row title={s.title} sub={s.summary} />
                    </Link>
                  </li>
                ))}
              </Group>
            )}
            {results && results.locations.length > 0 && (
              <Group title="Kingdoms and places">
                {results.locations.map((l) => (
                  <li key={l.id}>
                    <Link to="/kingdoms" search={{ q: l.name }} onClick={close} className={itemClass}>
                      <Row title={l.name} sub={l.type} />
                    </Link>
                  </li>
                ))}
              </Group>
            )}
            {results && results.days.length > 0 && (
              <Group title="The war">
                {results.days.map((d) => (
                  <li key={d.day}>
                    <Link to="/war" search={{ day: d.day }} onClick={close} className={itemClass}>
                      <Row title={`Day ${d.day}: ${d.title}`} sub={d.summary} />
                    </Link>
                  </li>
                ))}
              </Group>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
