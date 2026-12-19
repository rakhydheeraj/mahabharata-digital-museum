export interface WarDay {
  day: number;
  commander: string;
  title: string;
  summary: string;
  events: string[];
  /** Notable deaths; slug links to a profile when one exists. */
  fallen: { name: string; slug?: string }[];
  /** Profiled characters central to the day. */
  characters: string[];
}

export const warFacts = {
  kauravaArmies: 11,
  pandavaArmies: 7,
  akshauhini:
    "One akshauhini is described as 21,870 chariots, 21,870 elephants, 65,610 horsemen and 109,350 foot soldiers.",
  books: "Bhishma, Drona, Karna, Shalya and Sauptika Parvas",
  survivorsPandava: ["The five Pandavas", "Krishna", "Satyaki", "Yuyutsu"],
  survivorsKaurava: ["Kripacharya", "Ashwatthama", "Kritavarma"],
};

export const kauravaCommanders = [
  { name: "Bhishma", slug: "bhishma", days: "Days 1 to 10" },
  { name: "Dronacharya", slug: "drona", days: "Days 11 to 15" },
  { name: "Karna", slug: "karna", days: "Days 16 and 17" },
  { name: "Shalya", days: "Day 18" },
  { name: "Ashwatthama", slug: "ashwatthama", days: "The night after day 18" },
];

export const warDays: WarDay[] = [
  {
    day: 1,
    commander: "Bhishma",
    title: "The armies meet",
    summary:
      "Arjuna's doubt is answered by the Bhagavad Gita. Yudhishthira seeks his elders' blessing, and the first day goes badly for the Pandavas.",
    events: [
      "Arjuna asks Krishna to halt the chariot between the armies, sees his kin and lays down his bow. Krishna teaches him the Gita.",
      "Yudhishthira walks unarmed to Bhishma, Drona, Kripa and Shalya to ask their leave to fight.",
      "Yuyutsu leaves the Kaurava ranks and joins the Pandavas.",
      "The young Abhimanyu holds his own against Bhishma.",
      "Virata's son Uttara is killed by Shalya, and his brother Shveta by Bhishma.",
    ],
    fallen: [{ name: "Prince Uttara of Matsya" }, { name: "Shveta of Matsya" }],
    characters: ["arjuna", "krishna", "bhishma", "yudhishthira", "yuyutsu", "abhimanyu"],
  },
  {
    day: 2,
    commander: "Bhishma",
    title: "Bhima and the Kalingas",
    summary: "The Pandavas recover. Bhima destroys the army of Kalinga almost alone.",
    events: [
      "The Pandavas form the Krauncha (crane) array.",
      "Arjuna engages Bhishma and checks his advance.",
      "Dhrishtadyumna and Drona fight their first long duel.",
      "Bhima, on foot with sword and mace, kills the Kalinga king and scatters his elephants.",
    ],
    fallen: [{ name: "Shrutayus, king of Kalinga" }],
    characters: ["bhima", "arjuna", "bhishma", "dhrishtadyumna", "drona"],
  },
  {
    day: 3,
    commander: "Bhishma",
    title: "Krishna takes up the discus",
    summary:
      "Bhishma's assault is so fierce, and Arjuna's answer so mild, that Krishna leaps down to kill Bhishma himself.",
    events: [
      "The Kauravas form the Garuda array, the Pandavas a half-moon.",
      "Bhima's arrow leaves Duryodhana senseless in his chariot.",
      "Stung by Duryodhana's reproach, Bhishma routs the Pandava army.",
      "Krishna, seeing Arjuna hold back against his grandsire, runs at Bhishma with his discus raised. Bhishma welcomes him. Arjuna drags Krishna back and promises to fight in earnest.",
    ],
    fallen: [],
    characters: ["krishna", "bhishma", "arjuna", "bhima", "duryodhana"],
  },
  {
    day: 4,
    commander: "Bhishma",
    title: "The sons of Dhritarashtra begin to fall",
    summary: "Bhima starts to keep his vow, killing several of Duryodhana's brothers.",
    events: [
      "Bhima kills a number of the Kaurava brothers in one engagement.",
      "Bhagadatta strikes Bhima down from his elephant, and Ghatotkacha drives him off with illusions.",
      "That night Duryodhana asks Bhishma why the Pandavas cannot be beaten. Bhishma tells him of Krishna's divinity and urges peace.",
    ],
    fallen: [{ name: "Several sons of Dhritarashtra" }],
    characters: ["bhima", "ghatotkacha", "bhagadatta", "duryodhana", "bhishma"],
  },
  {
    day: 5,
    commander: "Bhishma",
    title: "Satyaki's loss",
    summary: "A day of formations and duels, marked by the death of Satyaki's ten sons.",
    events: [
      "The Kauravas form the Makara (sea-monster) array and the Pandavas the Shyena (hawk).",
      "Bhishma and Bhima, Drona and Satyaki, Arjuna and Ashwatthama meet in turn.",
      "Bhurishravas kills all ten sons of Satyaki.",
    ],
    fallen: [{ name: "The ten sons of Satyaki" }],
    characters: ["satyaki", "bhishma", "bhima", "arjuna", "ashwatthama"],
  },
  {
    day: 6,
    commander: "Bhishma",
    title: "Bhima alone in the enemy host",
    summary: "Bhima breaks into the Kaurava formation on foot and has to be rescued.",
    events: [
      "Bhima leaves his chariot and wades into the Kaurava ranks with his mace, seeking Duryodhana's brothers.",
      "Dhrishtadyumna follows and stuns the Kauravas with a weapon of bewilderment, which Drona counters.",
      "Bhima and Duryodhana fight. Duryodhana is wounded and carried off.",
    ],
    fallen: [],
    characters: ["bhima", "dhrishtadyumna", "drona", "duryodhana"],
  },
  {
    day: 7,
    commander: "Bhishma",
    title: "A day of duels",
    summary: "The battle breaks into single combats across the field.",
    events: [
      "The Kauravas form a circular array and the Pandavas the Vajra (thunderbolt).",
      "Drona defeats Virata and kills his son Shankha.",
      "Ghatotkacha is driven back by Bhagadatta. Nakula and Sahadeva overcome Shalya, their uncle.",
      "At dusk the wounded on both sides are treated and musicians play in the camps.",
    ],
    fallen: [{ name: "Shankha of Matsya" }],
    characters: ["drona", "virata", "ghatotkacha", "bhagadatta", "nakula", "sahadeva"],
  },
  {
    day: 8,
    commander: "Bhishma",
    title: "The death of Iravan",
    summary: "Arjuna loses a son, and Ghatotkacha takes revenge on the Kaurava army.",
    events: [
      "Bhima kills more of Dhritarashtra's sons.",
      "Iravan, Arjuna's son by the Naga princess Ulupi, destroys Shakuni's cavalry and is then killed by the rakshasa Alambusha.",
      "Ghatotkacha attacks Duryodhana in fury. Bhishma sends Bhagadatta to the rescue.",
    ],
    fallen: [{ name: "Iravan, son of Arjuna" }, { name: "More sons of Dhritarashtra" }],
    characters: ["arjuna", "ghatotkacha", "bhima", "duryodhana", "shakuni"],
  },
  {
    day: 9,
    commander: "Bhishma",
    title: "The grandsire unconquerable",
    summary:
      "Bhishma fights at the height of his power. That night the Pandavas ask him how he can be defeated, and he tells them.",
    events: [
      "Bhishma cuts down the Pandava army like fire in dry grass.",
      "Krishna again jumps from the chariot and strides toward Bhishma, and again Arjuna restrains him.",
      "After dark the Pandavas and Krishna go to Bhishma's tent. He tells them he will not fight one who was born a woman, and that Arjuna should place Shikhandi before him.",
    ],
    fallen: [],
    characters: ["bhishma", "krishna", "arjuna", "yudhishthira", "shikhandi"],
  },
  {
    day: 10,
    commander: "Bhishma",
    title: "The fall of Bhishma",
    summary: "With Shikhandi in front of him, Arjuna brings down the grandsire.",
    events: [
      "Shikhandi advances with Arjuna behind. Bhishma will not return Shikhandi's arrows.",
      "Arjuna's shafts pierce Bhishma until no space two fingers wide remains. He falls from his chariot and lies on the arrows, his body off the ground.",
      "Both armies stop fighting and gather round. Arjuna gives him a pillow of three arrows and strikes water from the earth for him to drink.",
      "Bhishma announces he will hold his life until the sun turns north. Karna comes to him alone and is reconciled.",
    ],
    fallen: [{ name: "Bhishma (felled, living on until after the war)", slug: "bhishma" }],
    characters: ["bhishma", "arjuna", "shikhandi", "karna"],
  },
  {
    day: 11,
    commander: "Drona",
    title: "Drona takes command",
    summary: "Karna enters the war. Drona promises Duryodhana to take Yudhishthira alive.",
    events: [
      "On Karna's advice Duryodhana installs Drona as commander.",
      "Duryodhana asks for Yudhishthira's capture, meaning to force another dice game. Drona agrees, provided Arjuna can be drawn away.",
      "Drona drives toward Yudhishthira. Arjuna arrives in time and throws him back.",
    ],
    fallen: [],
    characters: ["drona", "karna", "yudhishthira", "arjuna", "duryodhana"],
  },
  {
    day: 12,
    commander: "Drona",
    title: "Bhagadatta and the sworn warriors",
    summary:
      "The Trigartas vow to kill Arjuna or die, pulling him from the main battle, where Bhagadatta's elephant runs wild.",
    events: [
      "Susharma and the Samshaptakas, warriors under oath, challenge Arjuna to the southern end of the field.",
      "Drona again attacks Yudhishthira's guard and kills the Panchala prince Satyajit.",
      "Bhagadatta on Supratika breaks the Pandava centre. Arjuna turns back to face him.",
      "Krishna takes the Vaishnava weapon on his chest. Arjuna kills the elephant and the king, and then two of Shakuni's brothers.",
    ],
    fallen: [{ name: "Bhagadatta", slug: "bhagadatta" }, { name: "Satyajit of Panchala" }],
    characters: ["bhagadatta", "arjuna", "krishna", "drona", "yudhishthira"],
  },
  {
    day: 13,
    commander: "Drona",
    title: "Abhimanyu in the Chakravyuha",
    summary:
      "With Arjuna drawn away again, Drona forms the wheel formation. Abhimanyu breaks in alone and is killed.",
    events: [
      "Only Arjuna, Krishna and Pradyumna know how to break the Chakravyuha. Abhimanyu knows the way in. Yudhishthira asks him to open it and promises to follow.",
      "Abhimanyu breaks through. Jayadratha, by Shiva's boon, stops the Pandavas behind him.",
      "Inside, Abhimanyu kills Duryodhana's son Lakshmana and the Kosala king Brihadbala.",
      "On Drona's advice the Kaurava champions attack together. Karna cuts his bow, others kill his horses and charioteer. He fights with sword, wheel and mace until the son of Dushasana strikes him down.",
      "Arjuna returns at dusk and vows to kill Jayadratha before the next sunset or enter the fire.",
    ],
    fallen: [{ name: "Abhimanyu", slug: "abhimanyu" }, { name: "Lakshmana, son of Duryodhana" }, { name: "Brihadbala of Kosala" }],
    characters: ["abhimanyu", "jayadratha", "drona", "karna", "arjuna", "dushasana"],
  },
  {
    day: 14,
    commander: "Drona",
    title: "Arjuna's vow and the night battle",
    summary:
      "The longest day. Arjuna fights through the whole Kaurava army to reach Jayadratha, and the battle continues by torchlight.",
    events: [
      "Drona hides Jayadratha behind three formations set one inside another. Arjuna passes Drona and cuts his way forward all day.",
      "Yudhishthira sends first Satyaki and then Bhima after him. Bhima kills many of Dhritarashtra's sons on the way, among them Vikarna.",
      "Bhurishravas overpowers the exhausted Satyaki. Arjuna shoots off his raised arm, and Satyaki kills him as he sits in meditation.",
      "As the sun sinks, Krishna veils it in darkness. Jayadratha looks up, and Arjuna's arrow takes his head.",
      "Fighting goes on into the night. Ghatotkacha ravages the Kaurava army until Karna kills him with Indra's dart.",
    ],
    fallen: [
      { name: "Jayadratha", slug: "jayadratha" },
      { name: "Ghatotkacha", slug: "ghatotkacha" },
      { name: "Vikarna", slug: "vikarna" },
      { name: "Bhurishravas" },
    ],
    characters: ["arjuna", "jayadratha", "satyaki", "bhima", "ghatotkacha", "karna", "krishna", "vikarna"],
  },
  {
    day: 15,
    commander: "Drona",
    title: "The death of Drona",
    summary:
      "Drona kills the two old kings of the Pandava side and is then brought down by a half-truth.",
    events: [
      "The armies sleep on the field for a few hours and rise with the moon.",
      "Drona kills Drupada and Virata.",
      "Krishna advises that Drona will fight on unless he believes his son dead. Bhima kills an elephant named Ashwatthama and shouts the news.",
      "Drona asks Yudhishthira, who says Ashwatthama is dead, adding indistinctly that it is the elephant. Drona lays down his arms and Dhrishtadyumna beheads him.",
      "Ashwatthama releases the Narayanastra. The Pandava army survives by disarming.",
    ],
    fallen: [
      { name: "Dronacharya", slug: "drona" },
      { name: "Drupada", slug: "drupada" },
      { name: "Virata", slug: "virata" },
    ],
    characters: ["drona", "dhrishtadyumna", "yudhishthira", "bhima", "ashwatthama", "drupada", "virata"],
  },
  {
    day: 16,
    commander: "Karna",
    title: "Karna takes command",
    summary: "Karna leads the Kaurava army and keeps his promise to Kunti.",
    events: [
      "Karna is consecrated commander.",
      "He defeats Nakula in single combat, hangs his bow round Nakula's neck in mockery, and lets him go.",
      "Arjuna destroys what remains of the Samshaptakas.",
      "That night Karna asks Duryodhana for Shalya as charioteer, to match Arjuna's Krishna.",
    ],
    fallen: [],
    characters: ["karna", "nakula", "arjuna", "duryodhana"],
  },
  {
    day: 17,
    commander: "Karna",
    title: "Karna and Arjuna",
    summary:
      "Bhima fulfils his vow against Dushasana, and the duel the whole epic has prepared is fought.",
    events: [
      "Shalya drives Karna's chariot and undermines him with praise of Arjuna.",
      "Karna defeats Yudhishthira and spares him. The wounded king later quarrels bitterly with Arjuna, and Krishna reconciles them.",
      "Bhima kills Dushasana and drinks his blood.",
      "Arjuna kills Karna's son Vrishasena before his father's eyes.",
      "In the duel Karna's serpent arrow takes Arjuna's crown. Then his wheel sinks, his mantra fails, and as he struggles to free the chariot Arjuna shoots him at Krishna's command.",
    ],
    fallen: [{ name: "Karna", slug: "karna" }, { name: "Dushasana", slug: "dushasana" }, { name: "Vrishasena, son of Karna" }],
    characters: ["karna", "arjuna", "krishna", "bhima", "dushasana", "yudhishthira"],
  },
  {
    day: 18,
    commander: "Shalya",
    title: "The last day and the night raid",
    summary:
      "The Kaurava army is destroyed, Duryodhana falls to Bhima, and Ashwatthama slaughters the sleeping victors' camp.",
    events: [
      "Shalya commands and is killed by Yudhishthira at midday.",
      "Sahadeva kills Uluka and then Shakuni. Nakula kills three sons of Karna.",
      "Duryodhana, alone, hides in a lake. Yudhishthira calls him out and offers him single combat with any brother, weapon of his choice.",
      "Balarama arrives to watch the mace duel. Bhima breaks Duryodhana's thighs.",
      "In the night Ashwatthama, with Kripa and Kritavarma at the gate, kills Dhrishtadyumna, Shikhandi and the five sons of Draupadi. Duryodhana hears of it and dies at dawn.",
    ],
    fallen: [
      { name: "Shalya" },
      { name: "Shakuni", slug: "shakuni" },
      { name: "Duryodhana", slug: "duryodhana" },
      { name: "Dhrishtadyumna", slug: "dhrishtadyumna" },
      { name: "Shikhandi", slug: "shikhandi" },
      { name: "The five sons of Draupadi" },
    ],
    characters: ["yudhishthira", "sahadeva", "shakuni", "duryodhana", "bhima", "balarama", "ashwatthama", "kripa"],
  },
];
