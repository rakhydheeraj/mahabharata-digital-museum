export type CategoryId = "pandavas" | "kauravas" | "divine" | "warriors" | "others";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "pandavas",
    label: "The Pandavas",
    description: "The five sons of Pandu, their mothers, their queens and their heirs.",
  },
  {
    id: "kauravas",
    label: "The Kauravas",
    description: "King Dhritarashtra's household: his queen, his sons and the uncle who guided them.",
  },
  {
    id: "divine",
    label: "Divine & Spiritual",
    description: "The gods who father, test, arm and guide the heroes of the epic.",
  },
  {
    id: "warriors",
    label: "Warriors & Teachers",
    description: "The preceptors, commanders and champions who decide the fate of Kurukshetra.",
  },
  {
    id: "others",
    label: "Elders, Queens & Witnesses",
    description: "Counsellors, queens and kings whose choices shape the Kuru line.",
  },
];

/**
 * Notes for the comparison page. These are descriptions of what the epic says,
 * never scores: the Mahabharata does not rank its heroes on a scale.
 */
export interface CombatNotes {
  strength: string;
  archery: string;
  weaponSkills: string;
  militaryKnowledge: string;
}

export interface Character {
  slug: string;
  name: string;
  altNames: string[];
  category: CategoryId;
  featured?: boolean;
  /** One or two sentences for cards. */
  summary: string;
  intro: string;
  birth: string;
  parents: string[];
  siblings: string[];
  spouses: string[];
  children: string[];
  kingdom: string;
  birthplace: string;
  personality: string[];
  powers: string[];
  weapons: string[];
  teachers: string[];
  friends: string[];
  enemies: string[];
  achievements: string[];
  events: string[];
  warRole: string;
  battles: string[];
  destiny: string;
  facts: string[];
  legacy: string;
  /** What comes from regional retellings, Puranas or later tradition rather than the Sanskrit epic. */
  traditions: string[];
  combat?: CombatNotes;
}
