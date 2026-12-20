import { Link } from "@tanstack/react-router";
import { Ornament } from "./Logo";
import { NAV } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <Ornament />
        <nav aria-label="Footer" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-display text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/favorites"
            className="font-display text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-gold"
          >
            Favorites
          </Link>
        </nav>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
          This collection summarises the Sanskrit Mahabharata attributed to Vyasa. Where a detail comes from a
          regional retelling, a Purana or later tradition, it is marked as such. Portraits and scenes are artistic
          impressions, not historical likenesses.
        </p>
      </div>
    </footer>
  );
}
