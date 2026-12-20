import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CharacterChips } from "@/components/site/CharacterChips";
import { FavoriteButton } from "@/components/site/FavoriteButton";
import { TraditionNote } from "@/components/site/PageHero";
import { characters, getCategory, getCharacter, getPortrait } from "@/data/characters";
import { stories } from "@/data/stories";
import { weapons } from "@/data/weapons";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/characters/$slug")({
  loader: ({ params }) => {
    const c = getCharacter(params.slug);
    if (!c) throw notFound();
    return { name: c.name, summary: c.summary };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.name, loaderData.summary)
      : [...pageMeta("Character not found", "This character is not in the collection."), { name: "robots", content: "noindex" }],
  }),
  component: Profile,
  notFoundComponent: ProfileNotFound,
  errorComponent: ProfileError,
});

function ProfileNotFound() {
  const { slug } = Route.useParams();
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="eyebrow">Not in the collection</p>
      <h1 className="mt-4 text-3xl text-foreground">No profile for “{slug}”</h1>
      <p className="mt-3 text-muted-foreground">The collection covers the major characters of the epic. This name is not among them.</p>
      <Link to="/characters" className="mt-8 inline-block font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
        Browse all characters →
      </Link>
    </div>
  );
}

function ProfileError({ error }: ErrorComponentProps) {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <h1 className="text-3xl text-foreground">This profile did not load</h1>
      <p className="mt-3 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
      <Link to="/characters" className="mt-8 inline-block font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
        Back to all characters
      </Link>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="italic text-muted-foreground">The epic records none.</p>;
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="mt-[0.7em] size-1.5 rotate-45 bg-gold" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-9 first:border-t-0 first:pt-0">
      <h2 className="text-2xl text-foreground">{title}</h2>
      <div className="mt-5 text-foreground/90">{children}</div>
    </section>
  );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 font-display text-[0.7rem] uppercase tracking-[0.24em] text-gold">{title}</h3>
      {children}
    </div>
  );
}

const SECTIONS = [
  ["introduction", "Introduction"],
  ["birth", "Birth and origins"],
  ["family", "Family"],
  ["personality", "Personality"],
  ["powers", "Powers and weapons"],
  ["relationships", "Teachers, friends and enemies"],
  ["achievements", "Achievements"],
  ["events", "Major events"],
  ["war", "Role in the war"],
  ["destiny", "Death or final destiny"],
  ["facts", "Interesting facts"],
  ["legacy", "Legacy"],
  ["traditions", "Retellings and later traditions"],
] as const;

function Profile() {
  const { slug } = Route.useParams();
  const c = getCharacter(slug);
  if (!c) return <ProfileNotFound />;
  const portrait = getPortrait(c.slug);
  const category = getCategory(c.category);
  const relatedWeapons = weapons.filter((w) => w.wielders.includes(c.slug));
  const relatedStories = stories.filter((s) => s.characters.includes(c.slug));
  const index = characters.findIndex((x) => x.slug === c.slug);
  const prev = characters[(index - 1 + characters.length) % characters.length];
  const next = characters[(index + 1) % characters.length];
  const quick: [string, string][] = [
    ["Kingdom", c.kingdom],
    ["Birthplace", c.birthplace],
    ["Parents", c.parents.join("; ")],
    ["Spouse", c.spouses.join("; ")],
  ];

  return (
    <article>
      <header className="border-b border-border bg-surface bg-ember">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-12 md:py-16">
          <div className="frame-gold mx-auto w-full max-w-xs animate-fade overflow-hidden rounded-lg bg-muted shadow-card md:max-w-none">
            {portrait && (
              <img
                src={portrait}
                alt={`Painted portrait of ${c.name}`}
                fetchPriority="high"
                width={768}
                height={1024}
                className="aspect-[3/4] size-full object-cover"
              />
            )}
          </div>
          <div className="animate-rise self-center">
            <nav aria-label="Breadcrumb" className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
              <Link to="/characters" className="hover:text-gold">Characters</Link>
              <span className="mx-2">/</span>
              <Link to="/characters" search={{ category: c.category }} className="text-gold hover:underline">
                {category.label}
              </Link>
            </nav>
            <h1 className="mt-4 text-4xl text-foreground sm:text-6xl">{c.name}</h1>
            {c.altNames.length > 0 && (
              <p className="mt-4 text-muted-foreground">
                <span className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-gold">Also known as </span>
                {c.altNames.join(" · ")}
              </p>
            )}
            <p className="mt-5 max-w-2xl text-lg">{c.summary}</p>
            <dl className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {quick
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="border-l-2 border-gold/60 pl-4">
                    <dt className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">{k}</dt>
                    <dd className="mt-1 text-sm">{v}</dd>
                  </div>
                ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <FavoriteButton slug={c.slug} name={c.name} variant="labelled" />
              <Link
                to="/compare"
                search={{ a: c.slug }}
                className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 font-display text-xs uppercase tracking-[0.2em] text-primary-foreground transition hover:brightness-110"
              >
                Compare with another
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 space-y-2 border-l border-border">
              {SECTIONS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-gold">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          <Section id="introduction" title="Introduction">
            <p className="text-lg">{c.intro}</p>
          </Section>
          <Section id="birth" title="Birth and origins">
            <p>{c.birth}</p>
          </Section>
          <Section id="family" title="Family">
            <div className="grid gap-8 sm:grid-cols-2">
              <Sub title="Parents"><Bullets items={c.parents} /></Sub>
              <Sub title="Siblings"><Bullets items={c.siblings} /></Sub>
              <Sub title="Spouse"><Bullets items={c.spouses} /></Sub>
              <Sub title="Children"><Bullets items={c.children} /></Sub>
              <Sub title="Kingdom"><p>{c.kingdom}</p></Sub>
              <Sub title="Birthplace"><p>{c.birthplace}</p></Sub>
            </div>
          </Section>
          <Section id="personality" title="Personality">
            <Bullets items={c.personality} />
          </Section>
          <Section id="powers" title="Powers and weapons">
            <div className="grid gap-8 sm:grid-cols-2">
              <Sub title="Powers and abilities"><Bullets items={c.powers} /></Sub>
              <Sub title="Weapons"><Bullets items={c.weapons} /></Sub>
            </div>
            {relatedWeapons.length > 0 && (
              <div className="mt-8">
                <Sub title="In the hall of divine weapons">
                  <ul className="flex flex-wrap gap-2">
                    {relatedWeapons.map((w) => (
                      <li key={w.id}>
                        <Link to="/weapons" search={{ q: w.name }} className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm transition-colors hover:border-gold hover:text-gold">
                          {w.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Sub>
              </div>
            )}
          </Section>
          <Section id="relationships" title="Teachers, friends and enemies">
            <div className="grid gap-8 sm:grid-cols-3">
              <Sub title="Teachers"><Bullets items={c.teachers} /></Sub>
              <Sub title="Friends and allies"><Bullets items={c.friends} /></Sub>
              <Sub title="Enemies"><Bullets items={c.enemies} /></Sub>
            </div>
          </Section>
          <Section id="achievements" title="Achievements">
            <Bullets items={c.achievements} />
          </Section>
          <Section id="events" title="Major events">
            <Bullets items={c.events} />
            {relatedStories.length > 0 && (
              <div className="mt-8">
                <Sub title="Stories in which they appear">
                  <ul className="flex flex-wrap gap-2">
                    {relatedStories.map((s) => (
                      <li key={s.id}>
                        <Link to="/stories" search={{ q: s.title }} className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm transition-colors hover:border-gold hover:text-gold">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Sub>
              </div>
            )}
          </Section>
          <Section id="war" title="Role in the Kurukshetra War">
            <p>{c.warRole}</p>
            <div className="mt-8">
              <Sub title="Important battles"><Bullets items={c.battles} /></Sub>
            </div>
          </Section>
          <Section id="destiny" title="Death or final destiny">
            <p>{c.destiny}</p>
          </Section>
          <Section id="facts" title="Interesting facts">
            <Bullets items={c.facts} />
          </Section>
          <Section id="legacy" title="Legacy">
            <p>{c.legacy}</p>
          </Section>
          <Section id="traditions" title="Retellings and later traditions">
            <p className="mb-5 text-sm text-muted-foreground">
              Everything above follows the Sanskrit Mahabharata. The points below come from regional retellings,
              the Puranas or later tradition, and are not part of the epic's own account.
            </p>
            {c.traditions.length > 0 ? (
              <TraditionNote label="Outside the Sanskrit epic">
                <Bullets items={c.traditions} />
              </TraditionNote>
            ) : (
              <p className="italic text-muted-foreground">No widely known later additions are recorded here for {c.name}.</p>
            )}
          </Section>

          <nav aria-label="More characters" className="mt-6 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {prev && (
              <Link to="/characters/$slug" params={{ slug: prev.slug }} className="rounded-lg border border-border bg-card p-5 transition-all hover:border-gold hover:shadow-glow">
                <span className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">← Previous</span>
                <span className="mt-1 block font-display text-lg text-foreground">{prev.name}</span>
              </Link>
            )}
            {next && (
              <Link to="/characters/$slug" params={{ slug: next.slug }} className="rounded-lg border border-border bg-card p-5 text-right transition-all hover:border-gold hover:shadow-glow">
                <span className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">Next →</span>
                <span className="mt-1 block font-display text-lg text-foreground">{next.name}</span>
              </Link>
            )}
          </nav>
          {relatedStories.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 text-xl text-foreground">Appears alongside</h2>
              <CharacterChips
                slugs={[...new Set(relatedStories.flatMap((s) => s.characters))].filter((s) => s !== c.slug).slice(0, 12)}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
