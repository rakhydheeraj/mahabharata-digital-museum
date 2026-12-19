export type WeaponType = "Celestial astra" | "Bow" | "Personal weapon" | "Divine gift";

export interface Weapon {
  id: string;
  name: string;
  type: WeaponType;
  source: string;
  /** Slugs of profiled characters associated with the weapon. */
  wielders: string[];
  otherWielders?: string[];
  description: string;
  inTheEpic: string;
  note?: string;
}

export const WEAPON_TYPES: WeaponType[] = ["Celestial astra", "Bow", "Personal weapon", "Divine gift"];

export const weapons: Weapon[] = [
  {
    id: "brahmastra",
    name: "Brahmastra",
    type: "Celestial astra",
    source: "Brahma, the creator",
    wielders: ["drona", "arjuna", "karna", "bhishma", "ashwatthama"],
    description:
      "The weapon of Brahma, invoked by mantra onto an arrow. The epic treats it as the standard of the highest celestial weapons, to be used only against an opponent who also holds divine arms.",
    inTheEpic:
      "Drona teaches it to his best pupils. Karna, cursed by Parashurama, cannot recall its mantra in his final duel with Arjuna.",
  },
  {
    id: "brahmashira",
    name: "Brahmashira",
    type: "Celestial astra",
    source: "Brahma; passed down through Agastya and Agnivesha to Drona",
    wielders: ["drona", "arjuna", "ashwatthama"],
    description:
      "A weapon more terrible than the Brahmastra, said to scorch the land it strikes so that no rain falls there for twelve years.",
    inTheEpic:
      "After the night raid Ashwatthama charges a blade of grass with it. Arjuna releases his own to neutralise it. The sages Vyasa and Narada stand between the two weapons. Arjuna recalls his. Ashwatthama cannot, and turns it on the unborn Parikshit.",
  },
  {
    id: "pashupatastra",
    name: "Pashupatastra",
    type: "Celestial astra",
    source: "Shiva",
    wielders: ["shiva", "arjuna"],
    description:
      "Shiva's personal weapon, capable of destroying creation and able to be released by mind, eye, word or bow.",
    inTheEpic:
      "Arjuna earns it in the Vana Parva after wrestling Shiva disguised as a mountain hunter. Shiva warns that it must never be used against a lesser foe, and Arjuna does not use it in the war.",
  },
  {
    id: "narayanastra",
    name: "Narayanastra",
    type: "Celestial astra",
    source: "Narayana (Vishnu), given to Drona",
    wielders: ["ashwatthama", "drona"],
    description:
      "A weapon that fills the sky with missiles and grows stronger the more it is resisted. It spares only those who lay down their arms and offer no resistance, even in thought.",
    inTheEpic:
      "Ashwatthama releases it on the fifteenth day after his father's death. Krishna orders the whole Pandava army to dismount and disarm. Bhima alone refuses until Krishna and Arjuna pull him down. The weapon can be used only once.",
  },
  {
    id: "vaishnavastra",
    name: "Vaishnavastra",
    type: "Celestial astra",
    source: "Vishnu, given to the Earth for her son Naraka",
    wielders: ["bhagadatta", "krishna"],
    description: "A weapon that no being except Vishnu himself can survive.",
    inTheEpic:
      "On the twelfth day Bhagadatta invokes it on his elephant goad and hurls it at Arjuna. Krishna stands and receives it on his chest, where it turns into a garland.",
  },
  {
    id: "vasavi-shakti",
    name: "Vasavi Shakti",
    type: "Divine gift",
    source: "Indra",
    wielders: ["indra", "karna"],
    description:
      "An infallible dart that kills whoever it is thrown at, and then returns to Indra. It can be used once.",
    inTheEpic:
      "Indra gives it to Karna in exchange for his natural armour and earrings. Karna saves it for Arjuna, but is forced to spend it on Ghatotkacha in the night battle of the fourteenth day.",
  },
  {
    id: "kavacha-kundala",
    name: "Kavacha and Kundala",
    type: "Divine gift",
    source: "Surya",
    wielders: ["karna", "surya"],
    description:
      "The golden armour and earrings with which Karna was born. They were part of his body, and while he wore them he could not be killed.",
    inTheEpic:
      "Indra, disguised as a brahmin, asks for them at the hour when Karna refuses no request. Warned in advance by Surya, Karna cuts them from his body and gives them anyway.",
  },
  {
    id: "sudarshana",
    name: "Sudarshana Chakra",
    type: "Personal weapon",
    source: "Given to Krishna by Agni at the burning of Khandava",
    wielders: ["krishna", "agni"],
    description: "A discus that returns to the hand after striking, and that nothing can withstand.",
    inTheEpic:
      "Krishna uses it to behead Shishupala at the Rajasuya. In the war he has vowed not to fight, yet he raises it in anger when Bhishma is destroying the Pandava army, and Arjuna holds him back.",
  },
  {
    id: "gandiva",
    name: "Gandiva",
    type: "Bow",
    source: "Made by Brahma; given to Arjuna by Varuna through Agni",
    wielders: ["arjuna", "agni"],
    description:
      "A bow said to be equal to a hundred thousand bows, with a sound like thunder. It came with two quivers that never ran out of arrows.",
    inTheEpic:
      "Arjuna receives it before the burning of the Khandava forest and carries it for the rest of his life. On the final journey Agni asks him to return it to the waters.",
  },
  {
    id: "vijaya",
    name: "Vijaya",
    type: "Bow",
    source: "Made by Vishvakarma for Indra; given to Karna by Parashurama",
    wielders: ["karna"],
    description: "Karna's bow, which he calls superior to Gandiva.",
    inTheEpic:
      "Karna names it when asking Duryodhana for Shalya as his charioteer on the seventeenth day, saying that with this bow he is Arjuna's equal in arms.",
  },
  {
    id: "nagastra",
    name: "The serpent arrow",
    type: "Celestial astra",
    source: "The naga Ashvasena, who entered Karna's arrow",
    wielders: ["karna"],
    description:
      "A snake-mouthed arrow that Karna had kept and worshipped for years. The serpent Ashvasena, whose mother died in the Khandava fire, entered it to take revenge on Arjuna.",
    inTheEpic:
      "Karna aims it at Arjuna's head. Krishna presses the chariot down so that the horses sink to their knees, and the arrow carries away Arjuna's crown. Karna refuses to shoot the same arrow twice.",
    note: "It is widely called the Nagastra in retellings.",
  },
  {
    id: "agneyastra",
    name: "Agneyastra, Varunastra and Vayavyastra",
    type: "Celestial astra",
    source: "Agni, Varuna and Vayu",
    wielders: ["arjuna", "drona", "karna", "agni", "vayu"],
    description:
      "The elemental weapons of fire, water and wind. They are released and countered in pairs: fire is quenched by the water weapon, clouds are scattered by the wind weapon.",
    inTheEpic:
      "Arjuna shows all three at the princes' display of arms, and they appear in most of the great duels of the war.",
  },
  {
    id: "mace",
    name: "The mace (gada)",
    type: "Personal weapon",
    source: "A warrior's weapon, taught above all by Balarama",
    wielders: ["bhima", "duryodhana", "balarama", "krishna"],
    description:
      "The heavy war club, fought with on foot under strict rules, the chief of which forbids any blow below the navel.",
    inTheEpic:
      "The war ends with a mace duel between Bhima and Duryodhana. Bhima wins by striking the thigh, and Balarama condemns it.",
  },
  {
    id: "conches",
    name: "Panchajanya and Devadatta",
    type: "Personal weapon",
    source: "Krishna's conch came from the demon Panchajana; Arjuna's was a gift of the gods",
    wielders: ["krishna", "arjuna"],
    description:
      "The war conches of Krishna and Arjuna. They are not weapons in the strict sense, but their sound opens the battle and is said to shake the hearts of the enemy.",
    inTheEpic:
      "The first chapter of the Bhagavad Gita names the conch of each Pandava as it is blown.",
  },
];
