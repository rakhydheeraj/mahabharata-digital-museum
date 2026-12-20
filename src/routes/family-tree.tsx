import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { getCharacter, getPortrait } from "@/data/characters";
import { familyTrees, type TreePerson } from "@/data/familyTree";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/family-tree")({
  head: () => ({
    meta: pageMeta(
      "Family tree",
      "An interactive family tree of the Mahabharata: the house of Kuru from Shantanu to Janamejaya, the Yadavas of Krishna and the house of Panchala.",
    ),
  }),
  component: FamilyTree,
});

function collectIds(p: TreePerson, out: string[] = []): string[] {
  if (p.children?.length) {
    out.push(p.id);
    p.children.forEach((c) => collectIds(c, out));
  }
  return out;
}

function Node({ person, collapsed, onToggle }: { person: TreePerson; collapsed: Set<string>; onToggle: (id: string) => void }) {
  const kids = person.children ?? [];
  const isCollapsed = collapsed.has(person.id);
  const profile = person.slug ? getCharacter(person.slug) : undefined;
  const portrait = profile ? getPortrait(profile.slug) : undefined;

  return (
    <li className="relative">
      <div className="flex items-start gap-2 py-1.5">
        {kids.length > 0 ? (
          <button
            type="button"
            aria-expanded={!isCollapsed}
            aria-label={`${isCollapsed ? "Show" : "Hide"} the children of ${person.name}`}
            onClick={() => onToggle(person.id)}
            className="mt-2.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-card text-gold transition-colors hover:border-gold"
          >
            <ChevronRight className={cn("size-4 transition-transform", !isCollapsed && "rotate-90")} />
          </button>
        ) : (
          <span className="mt-5 flex w-7 shrink-0 justify-center" aria-hidden="true">
            <span className="size-1.5 rotate-45 bg-gold/70" />
          </span>
        )}
        <div className={cn("min-w-0 max-w-md rounded-lg border bg-card px-3 py-2.5", profile ? "border-gold/50" : "border-border")}>
          <div className="flex items-center gap-3">
            {portrait && (
              <img src={portrait} alt="" loading="lazy" width={40} height={40} className="size-10 shrink-0 rounded-full object-cover object-top" />
            )}
            <div className="min-w-0">
              {profile ? (
                <Link to="/characters/$slug" params={{ slug: profile.slug }} className="font-display text-base text-foreground hover:text-gold">
                  {person.name}
                </Link>
              ) : (
                <span className="font-display text-base text-foreground">{person.name}</span>
              )}
              {person.note && <p className="text-sm leading-snug text-muted-foreground">{person.note}</p>}
              {person.partners && <p className="text-sm italic leading-snug text-gold-soft">{person.partners}</p>}
            </div>
          </div>
        </div>
      </div>
      {kids.length > 0 && !isCollapsed && (
        <ul className="ml-3.5 animate-fade border-l border-gold/30 pl-3 sm:pl-6">
          {kids.map((k) => (
            <Node key={k.id} person={k} collapsed={collapsed} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </li>
  );
}

function FamilyTree() {
  const [treeId, setTreeId] = useState(familyTrees[0]?.id ?? "kuru");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const tree = familyTrees.find((t) => t.id === treeId) ?? familyTrees[0];
  if (!tree) return null;

  const onToggle = (id: string) =>
    setCollapsed((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const action = "rounded-full border border-border bg-card px-4 py-1.5 font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-gold hover:text-foreground";

  return (
    <>
      <PageHero
        eyebrow="Lineage"
        title="The family tree"
        lead="The war is a family quarrel. Open and close the branches to see how cousins, teachers' sons and in-laws came to face each other."
      />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div role="tablist" aria-label="Family" className="flex flex-wrap gap-2">
          {familyTrees.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tree.id}
              onClick={() => setTreeId(t.id)}
              className={cn(
                "rounded-full border px-5 py-2 font-display text-xs uppercase tracking-[0.2em] transition-colors",
                t.id === tree.id
                  ? "border-gold bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-muted-foreground">{tree.description}</p>
          <div className="flex gap-2">
            <button type="button" className={action} onClick={() => setCollapsed(new Set())}>Expand all</button>
            <button type="button" className={action} onClick={() => setCollapsed(new Set(collectIds(tree.root).filter((id) => id !== tree.root.id)))}>
              Collapse all
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface bg-ember p-3 sm:p-8">
          <ul key={tree.id} className="min-w-[19rem]">
            <Node person={tree.root} collapsed={collapsed} onToggle={onToggle} />
          </ul>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Names with a gold border and a portrait open a full profile. Lines show descent as the epic gives it,
          including the sons born to Kunti and Madri by the gods and the heirs fathered by Vyasa.
        </p>
      </div>
    </>
  );
}
