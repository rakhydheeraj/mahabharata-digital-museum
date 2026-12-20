import { Link } from "@tanstack/react-router";
import { getCategory, getPortrait, type Character } from "@/data/characters";
import { FavoriteButton } from "./FavoriteButton";

export function CharacterCard({ character, eager = false }: { character: Character; eager?: boolean }) {
  const portrait = getPortrait(character.slug);
  return (
    <article className="group relative overflow-hidden rounded-lg border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
      <Link
        to="/characters/$slug"
        params={{ slug: character.slug }}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        aria-label={`Open the profile of ${character.name}`}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {portrait && (
            <img
              src={portrait}
              alt={`Painted portrait of ${character.name}`}
              loading={eager ? "eager" : "lazy"}
              width={768}
              height={1024}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-scrim via-scrim/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold-bright">
              {getCategory(character.category).label}
            </p>
            <h3 className="mt-1 text-xl text-on-scrim sm:text-2xl">{character.name}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-snug text-on-scrim-muted">{character.summary}</p>
            <span className="mt-3 inline-block font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold-bright opacity-80 transition-opacity group-hover:opacity-100">
              View profile →
            </span>
          </div>
        </div>
      </Link>
      <FavoriteButton slug={character.slug} name={character.name} className="absolute right-3 top-3" />
    </article>
  );
}

export function CharacterGrid({ characters }: { characters: Character[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
      {characters.map((c) => (
        <li key={c.slug}>
          <CharacterCard character={c} />
        </li>
      ))}
    </ul>
  );
}
