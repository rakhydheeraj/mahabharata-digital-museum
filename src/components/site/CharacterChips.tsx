import { Link } from "@tanstack/react-router";
import { getCharacter, getPortrait } from "@/data/characters";

/** Links to profiles for a list of character slugs; unknown slugs are skipped. */
export function CharacterChips({ slugs }: { slugs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {slugs.map((slug) => {
        const c = getCharacter(slug);
        if (!c) return null;
        const portrait = getPortrait(slug);
        return (
          <li key={slug}>
            <Link
              to="/characters/$slug"
              params={{ slug }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              {portrait ? (
                <img src={portrait} alt="" loading="lazy" width={28} height={28} className="size-7 rounded-full object-cover object-top" />
              ) : (
                <span className="size-7 rounded-full bg-muted" />
              )}
              {c.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
