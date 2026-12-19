export type LocationType = "Capital city" | "Kingdom" | "Sacred ground" | "Forest and refuge";

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  /** Traditional or scholarly identification with a present-day place. Never certain. */
  identifiedWith: string;
  description: string;
  significance: string;
  characters: string[];
}

export const LOCATION_TYPES: LocationType[] = ["Capital city", "Kingdom", "Sacred ground", "Forest and refuge"];

export const locations: Location[] = [
  {
    id: "hastinapura",
    name: "Hastinapura",
    type: "Capital city",
    identifiedWith: "A site on the old course of the Ganga in Meerut district, Uttar Pradesh",
    description: "The city of the elephant, ancestral capital of the Kuru kings.",
    significance:
      "The throne everyone is fighting for. The dice game is played in its assembly hall, and Yudhishthira rules from it after the war.",
    characters: ["dhritarashtra", "bhishma", "duryodhana", "vidura", "gandhari", "satyavati", "parikshit"],
  },
  {
    id: "indraprastha",
    name: "Indraprastha",
    type: "Capital city",
    identifiedWith: "Traditionally the area of Delhi, on the Yamuna",
    description:
      "The capital the Pandavas raised on the wilderness of Khandavaprastha, with an assembly hall of illusions built by the architect Maya.",
    significance:
      "Its splendour at the Rajasuya feeds Duryodhana's envy. It is staked and lost in the dice game.",
    characters: ["yudhishthira", "draupadi", "arjuna", "krishna", "agni", "subhadra"],
  },
  {
    id: "kurukshetra",
    name: "Kurukshetra",
    type: "Sacred ground",
    identifiedWith: "Kurukshetra in Haryana",
    description:
      "The field of the Kurus, also called Samantapanchaka, a place already holy before the war. The Gita's first word names it the field of dharma.",
    significance:
      "The eighteen-day war is fought here, the Gita is spoken here, and Bhishma lies here on his bed of arrows.",
    characters: ["krishna", "arjuna", "bhishma", "drona", "karna", "sanjaya"],
  },
  {
    id: "dwaraka",
    name: "Dwaraka",
    type: "Capital city",
    identifiedWith: "Dwarka on the coast of Gujarat",
    description: "The fortified city of the Yadavas on the western sea, founded when they left Mathura.",
    significance:
      "Krishna's seat. Arjuna and Duryodhana both come here to ask his help. After Krishna's death the sea covers the city.",
    characters: ["krishna", "balarama", "subhadra", "satyaki", "rukmini", "devaki"],
  },
  {
    id: "mathura",
    name: "Mathura",
    type: "Capital city",
    identifiedWith: "Mathura on the Yamuna, Uttar Pradesh",
    description: "The earlier home of the Yadavas, ruled by Kamsa until Krishna killed him.",
    significance:
      "The repeated attacks of Jarasandha on Mathura are the reason the Yadavas move to Dwaraka.",
    characters: ["krishna", "balarama", "devaki"],
  },
  {
    id: "panchala",
    name: "Panchala",
    type: "Kingdom",
    identifiedWith: "The upper Ganga plain; Kampilya is linked with Kampil, Uttar Pradesh",
    description:
      "The realm of Drupada. After his defeat Drona kept the northern half, with Ahichchhatra, and Drupada ruled the south from Kampilya.",
    significance:
      "Birthplace of Draupadi and Dhrishtadyumna and the site of the swayamvara. The Panchalas are the core of the Pandava army.",
    characters: ["drupada", "draupadi", "dhrishtadyumna", "shikhandi", "drona"],
  },
  {
    id: "matsya",
    name: "Matsya",
    type: "Kingdom",
    identifiedWith: "The region of Bairat in Rajasthan",
    description: "King Virata's cattle-rich country, with its capital Viratanagara.",
    significance:
      "The Pandavas spend their thirteenth year here in disguise. Arjuna routs the Kaurava cattle raid, and the alliance is sealed by Abhimanyu's marriage.",
    characters: ["virata", "uttara", "arjuna", "bhima", "draupadi"],
  },
  {
    id: "gandhara",
    name: "Gandhara",
    type: "Kingdom",
    identifiedWith: "The north-west of the subcontinent, around the Peshawar valley and Taxila",
    description: "A kingdom of the far north-west, famed for its horses.",
    significance: "Home of Gandhari and Shakuni. Its cavalry rides to Kurukshetra and is destroyed there.",
    characters: ["gandhari", "shakuni"],
  },
  {
    id: "anga",
    name: "Anga",
    type: "Kingdom",
    identifiedWith: "Eastern Bihar, around Bhagalpur; its capital was Champa",
    description: "An eastern kingdom on the Ganga.",
    significance:
      "Duryodhana gives it to Karna on the day of the princes' display, turning a charioteer's son into a king and winning his lifelong loyalty.",
    characters: ["karna", "duryodhana"],
  },
  {
    id: "magadha",
    name: "Magadha",
    type: "Kingdom",
    identifiedWith: "Southern Bihar; the capital Girivraja is linked with Rajgir",
    description: "The powerful eastern kingdom of Jarasandha, ringed by hills.",
    significance:
      "Jarasandha held many kings captive and stood in the way of Yudhishthira's Rajasuya. Krishna, Bhima and Arjuna enter in disguise, and Bhima kills him in a wrestling match.",
    characters: ["bhima", "krishna", "arjuna"],
  },
  {
    id: "madra",
    name: "Madra",
    type: "Kingdom",
    identifiedWith: "The central Punjab; its capital Shakala is linked with Sialkot",
    description: "The north-western kingdom of King Shalya.",
    significance:
      "Madri's homeland. Shalya, uncle of the twins, is won over by Duryodhana and becomes the last Kaurava commander.",
    characters: ["madri", "nakula", "sahadeva"],
  },
  {
    id: "sindhu",
    name: "Sindhu",
    type: "Kingdom",
    identifiedWith: "The lower Indus valley",
    description: "The kingdom on the Indus, ruled together with neighbouring Sauvira.",
    significance: "Realm of Jayadratha, husband of the Kauravas' only sister.",
    characters: ["jayadratha"],
  },
  {
    id: "pragjyotisha",
    name: "Pragjyotisha",
    type: "Kingdom",
    identifiedWith: "Traditionally Assam, around Guwahati",
    description: "A kingdom of the far east, known for its war elephants.",
    significance: "Bhagadatta brings its forces, with allies from the eastern hills, to fight for Duryodhana.",
    characters: ["bhagadatta"],
  },
  {
    id: "kashi",
    name: "Kashi",
    type: "Kingdom",
    identifiedWith: "Varanasi, Uttar Pradesh",
    description: "An ancient kingdom on the Ganga.",
    significance:
      "Bhishma carries off its three princesses for his half-brother. Two become the grandmothers of the warring cousins. The third becomes his death.",
    characters: ["amba", "ambika", "ambalika", "bhishma"],
  },
  {
    id: "vidarbha",
    name: "Vidarbha",
    type: "Kingdom",
    identifiedWith: "The Vidarbha region of Maharashtra; its capital was Kundina",
    description: "A kingdom south of the Vindhya hills, ruled by Bhishmaka.",
    significance: "Homeland of Rukmini, whom Krishna carried away from her betrothal to Shishupala.",
    characters: ["rukmini", "krishna"],
  },
  {
    id: "varanavata",
    name: "Varanavata",
    type: "Forest and refuge",
    identifiedWith: "Traditionally Barnawa in Uttar Pradesh",
    description: "A town where the Pandavas were sent on the pretext of a festival.",
    significance:
      "Here Duryodhana's agent built the house of lac to burn them alive. Warned by Vidura, they escaped through a tunnel into the forest.",
    characters: ["vidura", "bhima", "kunti", "duryodhana", "yudhishthira"],
  },
  {
    id: "kamyaka",
    name: "Kamyaka and Dvaitavana",
    type: "Forest and refuge",
    identifiedWith: "Forests on the edge of the Kuru country, near the river Sarasvati",
    description: "The woodland retreats where the Pandavas lived for most of their twelve years of exile.",
    significance:
      "Sages visit and tell the great inset stories of the Vana Parva. Jayadratha abducts Draupadi here, and nearby Yudhishthira answers the Yaksha.",
    characters: ["yudhishthira", "draupadi", "bhima", "jayadratha", "yama"],
  },
];
