import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  slug,
  name,
  variant = "icon",
  className,
}: {
  slug: string;
  name: string;
  variant?: "icon" | "labelled";
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(slug);
  const label = active ? `Remove ${name} from favorites` : `Add ${name} to favorites`;
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={() => toggle(slug)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "icon"
          ? "size-10 border-on-scrim/30 bg-scrim/60 text-on-scrim backdrop-blur-sm hover:border-gold-bright hover:text-gold-bright"
          : "border-border bg-card px-5 py-2.5 font-display text-xs uppercase tracking-[0.2em] text-foreground hover:border-gold hover:text-gold",
        active && (variant === "icon" ? "border-gold-bright text-gold-bright" : "border-gold text-gold"),
        className,
      )}
    >
      <Heart className={cn("size-4", active && "fill-current")} />
      {variant === "labelled" && <span>{active ? "In favorites" : "Add to favorites"}</span>}
    </button>
  );
}
