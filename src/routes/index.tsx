import { createFileRoute, Link } from "@tanstack/react-router";
import { CharacterCard } from "@/components/site/CharacterCard";
import { Ornament } from "@/components/site/Logo";
import { SectionHeading } from "@/components/site/PageHero";
import { CATEGORIES, characters, featuredCharacters, getPortrait } from "@/data/characters";
import { gitaVerses } from "@/data/gita";
import { locations } from "@/data/locations";
import { getScene, type SceneId } from "@/data/scenes";
import { stories } from "@/data/stories";
import { weapons } from "@/data/weapons";
import { pageMeta } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "A digital museum of the great epic",
      "Explore the heroes, divine weapons, family trees, the eighteen days of Kurukshetra and the Bhagavad Gita in a museum dedicated to the Mahabharata.",
    ),
  }),
  component: Index,
});

const cta =
  "inline-flex items-center justify-center rounded-full px-7 py-3 font-display text-xs uppercase tracking-[0.24em] transition-all duration-300";

const WINGS: { to: "/war" | "/weapons" | "/gita" | "/kingdoms" | "/stories"; scene: SceneId; title: string; text: string }[] = [
  { to: "/war", scene: "war", title: "The Kurukshetra War", text: "Eighteen days, day by day: the commanders, the turning points and the fallen." },
  { to: "/weapons", scene: "weapons", title: "Divine Weapons", text: "The astras, bows and gifts of the gods, and who was trusted to wield them." },
  { to: "/gita", scene: "gita", title: "The Bhagavad Gita", text: "Krishna's teaching to Arjuna between the armies, chapter by chapter." },
  { to: "/kingdoms", scene: "kingdoms", title: "Kingdoms and Places", text: "Hastinapura, Indraprastha, Dwaraka and the lands that took sides." },
  { to: "/stories", scene: "stories", title: "Stories and Events", text: "From Bhishma's vow to the last journey of the Pandavas." },
];

function Index() {
  const verse = gitaVerses.find((v) => v.ref === "2.47") ?? gitaVerses[0];
  const stats = [
    { value: characters.length, label: "Character profiles" },
    { value: 18, label: "Days of war" },
    { value: weapons.length, label: "Divine weapons" },
    { value: stories.length, label: "Stories told" },
    { value: locations.length, label: "Kingdoms and places" },
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-scrim">
        <img
          src={getScene("hero")}
          alt="Painting of a golden chariot facing two vast armies at dawn on the field of Kurukshetra"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full animate-drift object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim/55 to-scrim/20" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-32 text-center sm:pb-24">
          <p className="animate-rise font-display text-[0.72rem] uppercase tracking-[0.4em] text-gold-bright">
            A digital museum of the great epic
          </p>
          <h1 className="mt-6 animate-rise text-5xl font-semibold leading-[1.05] sm:text-7xl lg:text-8xl [animation-delay:120ms]">
            <span className="text-gold-bright-gradient animate-shimmer">Mahabharata</span>
            <span className="mt-2 block text-3xl font-normal tracking-[0.3em] text-on-scrim sm:text-5xl">Universe</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl animate-rise text-lg text-on-scrim-muted sm:text-xl [animation-delay:240ms]">
            Walk through the halls of Hastinapura, meet the heroes and the gods who armed them, and follow eighteen
            days that ended an age.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap justify-center gap-4 [animation-delay:360ms]">
            <Link to="/characters" className={`${cta} bg-gold-bright text-scrim hover:brightness-110`}>
              Explore the characters
            </Link>
            <Link to="/war" className={`${cta} border border-on-scrim/40 text-on-scrim hover:border-gold-bright hover:text-gold-bright`}>
              Enter the war
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 sm:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dd className="font-display text-4xl text-gold">{s.value}</dd>
              <dt className="mt-1 font-display text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="The gallery"
            title="Featured characters"
            lead="The figures on whom the epic turns. Open any portrait for the full profile."
          />
          <Link to="/characters" className="mb-10 font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
            All {characters.length} characters →
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
          {featuredCharacters.slice(0, 8).map((c) => (
            <li key={c.slug}>
              <CharacterCard character={c} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface bg-ember">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Five houses"
            title="Browse by category"
            lead="Every character appears once, in the group where the epic places them."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const members = characters.filter((c) => c.category === cat.id);
              return (
                <li key={cat.id}>
                  <Link
                    to="/characters"
                    search={{ category: cat.id }}
                    className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-glow"
                  >
                    <div className="flex -space-x-3">
                      {members.slice(0, 5).map((m) => (
                        <img
                          key={m.slug}
                          src={getPortrait(m.slug)}
                          alt=""
                          loading="lazy"
                          width={48}
                          height={48}
                          className="size-12 rounded-full border-2 border-card object-cover object-top"
                        />
                      ))}
                    </div>
                    <h3 className="mt-5 text-xl text-foreground group-hover:text-gold">{cat.label}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{cat.description}</p>
                    <p className="mt-4 font-display text-[0.65rem] uppercase tracking-[0.24em] text-gold">
                      {members.length} profiles →
                    </p>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/family-tree"
                className="group flex h-full flex-col justify-center rounded-lg border border-dashed border-gold/50 bg-card/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow"
              >
                <h3 className="text-xl text-foreground group-hover:text-gold">The family tree</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  See how the Kurus, the Yadavas and the house of Panchala are bound together.
                </p>
                <p className="mt-4 font-display text-[0.65rem] uppercase tracking-[0.24em] text-gold">Open the tree →</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading eyebrow="The halls" title="Wings of the museum" />
        <ul className="grid gap-5 md:grid-cols-6">
          {WINGS.map((w, i) => (
            <li key={w.to} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <Link
                to={w.to}
                className="group relative isolate flex aspect-[16/10] items-end overflow-hidden rounded-lg border border-border bg-scrim shadow-card transition-shadow duration-500 hover:shadow-glow"
              >
                <img
                  src={getScene(w.scene)}
                  alt=""
                  loading="lazy"
                  width={1792}
                  height={1008}
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim/50 to-transparent" />
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl text-on-scrim sm:text-2xl">{w.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-on-scrim-muted">{w.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {verse && (
        <section className="mx-auto max-w-3xl px-5 py-10 text-center">
          <Ornament />
          <blockquote className="mt-8">
            <p className="text-xl italic text-gold sm:text-2xl">{verse.sanskrit}</p>
            <p className="mt-5 text-lg text-foreground">{verse.meaning}</p>
            <footer className="mt-4 font-display text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
              Bhagavad Gita {verse.ref}
            </footer>
          </blockquote>
          <Link to="/gita" className="mt-8 inline-block font-display text-xs uppercase tracking-[0.24em] text-gold hover:underline">
            Read about the Gita →
          </Link>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-4xl px-5">
        <div className="frame-gold rounded-lg bg-card p-8 text-center sm:p-10">
          <p className="eyebrow">Weighing two heroes</p>
          <h2 className="mt-3 text-2xl text-foreground sm:text-3xl">Compare any two characters</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Set two profiles side by side. The epic does not rank its heroes, so the comparison shows what the text
            says about each, without scores.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/compare" search={{ a: "arjuna", b: "karna" }} className={`${cta} bg-primary text-primary-foreground hover:brightness-110`}>
              Arjuna and Karna
            </Link>
            <Link to="/compare" search={{ a: "bhima", b: "duryodhana" }} className={`${cta} border border-border text-foreground hover:border-gold hover:text-gold`}>
              Bhima and Duryodhana
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
