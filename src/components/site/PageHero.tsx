import type { ReactNode } from "react";
import { getScene, type SceneId } from "@/data/scenes";

export function PageHero({
  eyebrow,
  title,
  lead,
  scene,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  scene?: SceneId;
  children?: ReactNode;
}) {
  if (!scene) {
    return (
      <section className="border-b border-border bg-surface bg-ember">
        <div className="mx-auto max-w-6xl animate-rise px-5 py-14 sm:py-20">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl text-foreground sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{lead}</p>
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-scrim">
      <img
        src={getScene(scene)}
        alt=""
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-20 size-full animate-fade object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim/70 to-scrim/30" />
      <div className="mx-auto max-w-6xl animate-rise px-5 pb-14 pt-28 sm:pb-20 sm:pt-40">
        <p className="font-display text-[0.72rem] uppercase tracking-[0.32em] text-gold-bright">{eyebrow}</p>
        <h1 className="mt-4 text-4xl text-on-scrim sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-on-scrim-muted">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <div className="mb-8 max-w-3xl sm:mb-10">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl text-foreground sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-muted-foreground">{lead}</p>}
    </div>
  );
}

/** Marks material that comes from later tradition rather than the Sanskrit epic. */
export function TraditionNote({ children, label = "Later tradition" }: { children: ReactNode; label?: string }) {
  return (
    <div className="rounded-md border border-maroon/60 bg-maroon/10 p-4 text-sm">
      <p className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-gold">{label}</p>
      <div className="mt-2 text-foreground/90">{children}</div>
    </div>
  );
}
