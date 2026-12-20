import { Link } from "@tanstack/react-router";
import { Heart, Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useFavorites } from "@/hooks/use-favorites";
import { useTheme } from "@/hooks/use-theme";
import { LogoMark } from "./Logo";
import { SiteSearch } from "./SiteSearch";

export const NAV = [
  { to: "/characters", label: "Characters" },
  { to: "/compare", label: "Compare" },
  { to: "/weapons", label: "Weapons" },
  { to: "/family-tree", label: "Family Tree" },
  { to: "/war", label: "The War" },
  { to: "/kingdoms", label: "Kingdoms" },
  { to: "/stories", label: "Stories" },
  { to: "/gita", label: "Gita" },
] as const;

const iconButton =
  "relative inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold";

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3 text-gold" aria-label="Mahabharata Universe home">
          <LogoMark className="size-8 shrink-0" />
          <span className="truncate font-display text-sm uppercase tracking-[0.24em] text-foreground sm:text-base">
            Mahabharata <span className="text-gold">Universe</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-5 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-gold"
              activeProps={{ className: "text-gold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-2">
          <SiteSearch />
          <Link to="/favorites" className={iconButton} aria-label={`Favorites (${favorites.length})`}>
            <Heart className="size-4" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[0.65rem] font-semibold text-primary-foreground">
                {favorites.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={toggle}
            className={iconButton}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button type="button" className={`${iconButton} xl:hidden`} aria-label="Open menu">
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-background">
              <SheetTitle className="font-display text-sm uppercase tracking-[0.24em] text-gold">Explore</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {[{ to: "/", label: "Home" } as const, ...NAV, { to: "/favorites", label: "Favorites" } as const].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-border py-3.5 font-display text-sm uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold"
                    activeProps={{ className: "text-gold" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
