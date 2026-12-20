import { createFileRoute, Link } from "@tanstack/react-router";
import { CharacterChips } from "@/components/site/CharacterChips";
import { PageHero, SectionHeading, TraditionNote } from "@/components/site/PageHero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { gitaChapters, gitaFacts, gitaThemes, gitaVerses } from "@/data/gita";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/gita")({
  head: () => ({
    meta: pageMeta(
      "The Bhagavad Gita",
      "Krishna's teaching to Arjuna on the field of Kurukshetra: its place in the Mahabharata, its themes, all eighteen chapters and selected verses.",
    ),
  }),
  component: Gita,
});

function Gita() {
  return (
    <>
      <PageHero
        scene="gita"
        eyebrow="The song of the lord"
        title="The Bhagavad Gita"
        lead="With the armies drawn up and the conches sounded, Arjuna lays down his bow. What Krishna says to him fills eighteen chapters."
      />

      <section className="border-b border-border bg-surface">
        <dl className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="eyebrow">Chapters</dt>
            <dd className="mt-2 font-display text-4xl text-gold">{gitaFacts.chapters}</dd>
          </div>
          <div>
            <dt className="eyebrow">Verses</dt>
            <dd className="mt-2 font-display text-4xl text-gold">{gitaFacts.verses}</dd>
          </div>
          <div>
            <dt className="eyebrow">Where it sits</dt>
            <dd className="mt-2 text-sm">{gitaFacts.location}</dd>
          </div>
          <div>
            <dt className="eyebrow">Who speaks</dt>
            <dd className="mt-2 text-sm">{gitaFacts.speakers}</dd>
          </div>
        </dl>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeading eyebrow="The teaching" title="Four ways" lead="The Gita does not offer a single path. It sets out several and shows how they meet." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gitaThemes.map((t) => (
            <li key={t.name} className="rounded-lg border border-border bg-card p-6 shadow-card">
              <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">{t.name}</p>
              <h3 className="mt-2 text-xl text-foreground">{t.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <section>
            <SectionHeading eyebrow="Chapter by chapter" title="The eighteen chapters" />
            <Accordion type="single" collapsible defaultValue="ch-1" className="rounded-lg border border-border bg-card px-5">
              {gitaChapters.map((ch) => (
                <AccordionItem key={ch.number} value={`ch-${ch.number}`} className="border-border">
                  <AccordionTrigger className="gap-4 text-left hover:no-underline">
                    <span className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-2">
                      <span className="font-display text-xl text-gold">{ch.number}</span>
                      <span>
                        <span className="block font-display text-base text-foreground">{ch.title}</span>
                        <span className="block text-sm text-muted-foreground">
                          {ch.english} · {ch.verses} verses
                        </span>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-12 text-base text-foreground/90">{ch.summary}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section>
            <SectionHeading eyebrow="In its own words" title="Selected verses" />
            <ul className="space-y-5">
              {gitaVerses.map((v) => (
                <li key={v.ref} className="rounded-lg border border-border bg-card p-5">
                  <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                    {v.ref} · {v.theme}
                  </p>
                  <p lang="sa-Latn" className="mt-3 italic text-gold-soft">{v.sanskrit}</p>
                  <p className="mt-2">{v.meaning}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <TraditionNote label="About these renderings">
                The Sanskrit is the opening line of each verse. The English gives the sense in plain words and is not
                a scholarly translation.
              </TraditionNote>
            </div>
          </section>
        </div>

        <section className="mt-16 rounded-lg border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl text-foreground">The people of the Gita</h2>
          <p className="mt-2 mb-5 text-muted-foreground">The teacher, the pupil, and the two men through whom the conversation reaches us.</p>
          <CharacterChips slugs={["krishna", "arjuna", "sanjaya", "dhritarashtra"]} />
          <Link to="/war" search={{ day: 1 }} className="mt-6 inline-block font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
            See the first day of the war →
          </Link>
        </section>
      </div>
    </>
  );
}
