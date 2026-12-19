export type StoryPhase = "Origins" | "Rivalry" | "Exile" | "Road to war" | "Aftermath";

export interface Story {
  id: string;
  title: string;
  phase: StoryPhase;
  /** The book (parva) of the Mahabharata where the episode is told. */
  parva: string;
  summary: string;
  body: string[];
  characters: string[];
  note?: string;
}

export const STORY_PHASES: StoryPhase[] = ["Origins", "Rivalry", "Exile", "Road to war", "Aftermath"];

export const stories: Story[] = [
  {
    id: "bhishma-vow",
    title: "The terrible vow",
    phase: "Origins",
    parva: "Adi Parva",
    summary: "Prince Devavrata gives up throne and marriage so that his father can wed Satyavati.",
    body: [
      "King Shantanu fell in love with Satyavati, the daughter of the fisher chief. Her father would consent only if her sons inherited the kingdom, which Shantanu could not promise, since he already had an heir in Devavrata, his son by the goddess Ganga.",
      "Devavrata learned the cause of his father's sorrow and went to the fisherman himself. He renounced the throne. When the man asked what would happen if Devavrata's own sons claimed it, the prince vowed never to marry.",
      "The gods cried out 'Bhishma', the one of the terrible vow, and the name stayed. Shantanu, in gratitude, gave him the power to die only when he chose.",
    ],
    characters: ["bhishma", "satyavati"],
  },
  {
    id: "kashi-princesses",
    title: "The princesses of Kashi",
    phase: "Origins",
    parva: "Adi Parva and Udyoga Parva",
    summary: "Bhishma carries off three brides for his half-brother, and makes an enemy for life.",
    body: [
      "To find wives for the young king Vichitravirya, Bhishma rode alone to the swayamvara at Kashi, challenged the assembled kings and carried away Amba, Ambika and Ambalika.",
      "Amba told him she had already chosen Shalva. Bhishma sent her to him, but Shalva would not take back a woman won by another. Bhishma could not marry her because of his vow. With nowhere to go, she resolved on his death.",
      "Vichitravirya died childless. Satyavati called her first son, the sage Vyasa, to father heirs with the two widows. From Ambika came blind Dhritarashtra, from Ambalika pale Pandu, and from a maidservant the wise Vidura.",
    ],
    characters: ["bhishma", "amba", "ambika", "ambalika", "satyavati", "vidura"],
  },
  {
    id: "birth-of-princes",
    title: "The births of the cousins",
    phase: "Origins",
    parva: "Adi Parva",
    summary: "Five sons are born to Pandu's queens by the gods, and a hundred to Gandhari.",
    body: [
      "Pandu, cursed to die if he lay with his wives, withdrew to the forest. At his request Kunti used a mantra to call the gods: Dharma gave her Yudhishthira, Vayu gave Bhima, Indra gave Arjuna. She shared the mantra with Madri, who bore the twins Nakula and Sahadeva to the Ashvins.",
      "In Hastinapura Gandhari's long pregnancy ended in a mass of flesh, which Vyasa divided into jars. A hundred sons and a daughter emerged, Duryodhana first.",
      "Years earlier Kunti had tried the mantra as a girl and borne a son to the sun god. That child, Karna, set adrift on the river, was growing up in a charioteer's house.",
    ],
    characters: ["kunti", "madri", "gandhari", "yama", "vayu", "indra", "surya", "karna", "duryodhana"],
  },
  {
    id: "ekalavya",
    title: "Ekalavya's thumb",
    phase: "Rivalry",
    parva: "Adi Parva",
    summary: "A forest prince teaches himself archery before an image of Drona, and pays the teacher's fee.",
    body: [
      "Ekalavya, son of the Nishada chief, asked Drona to teach him and was refused. He made a clay figure of Drona in the forest and practised before it with complete devotion.",
      "One day the princes' hunting dog came back with seven arrows in its mouth, shot so quickly it had not been hurt. Arjuna, who had been promised he would have no equal, went to Drona troubled.",
      "Drona found the boy, who greeted him as his teacher. Drona asked for his fee: the thumb of his right hand. Ekalavya cut it off without hesitation.",
    ],
    characters: ["ekalavya", "drona", "arjuna"],
  },
  {
    id: "display-of-arms",
    title: "The display of arms",
    phase: "Rivalry",
    parva: "Adi Parva",
    summary: "A stranger matches Arjuna feat for feat, and Duryodhana makes him a king.",
    body: [
      "When the princes' training was complete, Drona presented them before the court. Arjuna's archery drew the loudest praise, until an unknown warrior entered and repeated every feat.",
      "It was Karna. He challenged Arjuna to single combat. Kripa asked him to name his family, since princes fight only their equals, and Karna hung his head.",
      "Duryodhana stepped forward and crowned him king of Anga on the spot. When the old charioteer Adhiratha came into the arena and Karna bowed to him as his father, Bhima jeered. Karna and Duryodhana left together as the sun set. Kunti had recognised her son and said nothing.",
    ],
    characters: ["karna", "arjuna", "duryodhana", "kripa", "drona", "kunti", "bhima"],
  },
  {
    id: "house-of-lac",
    title: "The house of lac",
    phase: "Rivalry",
    parva: "Adi Parva",
    summary: "Duryodhana tries to burn the Pandavas alive. Vidura gets them out.",
    body: [
      "Duryodhana persuaded his father to send the Pandavas and Kunti to Varanavata, where a palace had been built for them of lac, resin and other things that burn.",
      "Vidura warned Yudhishthira in a coded speech as they left and sent a miner to dig a tunnel. The Pandavas set fire to the house themselves and escaped underground. A woman and her five sons, who had been drinking there, died in the fire and were taken for them.",
      "In the forests beyond, Bhima killed the rakshasa Hidimba and married his sister Hidimbi, who bore Ghatotkacha.",
    ],
    characters: ["duryodhana", "vidura", "yudhishthira", "bhima", "kunti", "ghatotkacha"],
  },
  {
    id: "swayamvara",
    title: "Draupadi's swayamvara",
    phase: "Rivalry",
    parva: "Adi Parva",
    summary: "A disguised Arjuna wins the princess of Panchala, and she becomes the wife of five brothers.",
    body: [
      "Drupada set a test for his daughter's hand: to string a great bow and shoot a target through a revolving device. The kings failed one after another.",
      "A young brahmin stepped out of the crowd and did it. He was Arjuna, in hiding since Varanavata. Krishna, watching, knew him.",
      "When the brothers reached home and called to their mother that they had brought alms, Kunti answered without looking that they should share it. To keep her word true, and as Vyasa explained by a boon from Draupadi's former life, she married all five.",
    ],
    characters: ["draupadi", "arjuna", "drupada", "dhrishtadyumna", "krishna", "kunti"],
    note:
      "Karna being turned away by Draupadi as a charioteer's son appears in some manuscripts. In the critical edition he fails to string the bow.",
  },
  {
    id: "khandava",
    title: "The burning of Khandava",
    phase: "Rivalry",
    parva: "Adi Parva",
    summary: "Krishna and Arjuna feed a forest to the fire god and receive their weapons.",
    body: [
      "Given the wild tract of Khandavaprastha as their share, the Pandavas built Indraprastha. Agni came to Krishna and Arjuna as a hungry brahmin and asked for the Khandava forest, which Indra kept protecting with rain.",
      "Agni brought Arjuna the bow Gandiva with its inexhaustible quivers, and Krishna the discus. Together they held back Indra and his storm clouds while the forest burned.",
      "Among the few who escaped was the architect Maya, who in gratitude built the Pandavas an assembly hall unlike any on earth.",
    ],
    characters: ["arjuna", "krishna", "agni", "indra"],
  },
  {
    id: "rajasuya",
    title: "The Rajasuya",
    phase: "Rivalry",
    parva: "Sabha Parva",
    summary: "Yudhishthira is consecrated emperor, Shishupala dies, and Duryodhana goes home humiliated.",
    body: [
      "Before Yudhishthira could perform the imperial sacrifice, Jarasandha of Magadha had to be removed. Krishna took Bhima and Arjuna to him in disguise, and Bhima killed him in a wrestling match.",
      "At the sacrifice the first honour was offered to Krishna. Shishupala of Chedi objected with a torrent of abuse. Krishna, who had promised to forgive him a hundred offences, cut off his head with the discus.",
      "Duryodhana stayed on to see Maya's hall. He mistook a crystal floor for water and water for floor, fell into a pool, and was laughed at by Bhima and the attendants. He went home sick with envy.",
    ],
    characters: ["yudhishthira", "krishna", "bhima", "duryodhana", "sahadeva"],
    note:
      "The line in which Draupadi mocks Duryodhana as a blind man's son is not in the critical edition's text.",
  },
  {
    id: "dice",
    title: "The game of dice",
    phase: "Rivalry",
    parva: "Sabha Parva",
    summary: "Yudhishthira loses everything to Shakuni, and Draupadi is dragged into the assembly.",
    body: [
      "Shakuni told Duryodhana that the Pandavas could be beaten at dice. Dhritarashtra, against Vidura's advice, sent the invitation, and Yudhishthira felt bound to accept.",
      "Shakuni threw for Duryodhana. Yudhishthira lost his wealth, his kingdom, his brothers, himself, and at last Draupadi. Dushasana dragged her in by the hair. She asked the elders whether a man who had lost himself could stake her. No one would answer. Only Vikarna spoke for her.",
      "Dushasana pulled at her garment, and it was miraculously renewed until he gave up. Bhima swore to drink his blood and break Duryodhana's thigh. Frightened by omens, Dhritarashtra gave Draupadi her husbands' freedom. But a second game was called, and its stake was thirteen years of exile.",
    ],
    characters: ["yudhishthira", "shakuni", "draupadi", "dushasana", "duryodhana", "vikarna", "bhima", "karna", "dhritarashtra", "vidura", "bhishma"],
    note:
      "Draupadi's prayer to Krishna and his sending of cloth is in many manuscripts and is regarded by the critical edition as a later addition. The oldest text leaves the miracle unexplained.",
  },
  {
    id: "kirata",
    title: "Arjuna and the hunter",
    phase: "Exile",
    parva: "Vana Parva",
    summary: "Arjuna fights a mountain hunter over a boar and discovers he has been wrestling Shiva.",
    body: [
      "Knowing war would come, Arjuna went to the Himalayas to win celestial weapons through austerity.",
      "A boar charged him. He and a Kirata hunter shot it in the same instant and quarrelled over the kill. Arjuna's arrows vanished into the hunter, his bow was taken, his sword broke, and at last they wrestled until Arjuna fell senseless.",
      "When he woke and worshipped Shiva, he saw his garland on the hunter's head. Shiva gave him the Pashupata weapon. Indra then took his son to heaven for five years of training.",
    ],
    characters: ["arjuna", "shiva", "indra", "yama"],
  },
  {
    id: "yaksha",
    title: "The questions of the Yaksha",
    phase: "Exile",
    parva: "Vana Parva",
    summary: "Four brothers lie dead beside a lake, and Yudhishthira must answer a spirit's riddles.",
    body: [
      "Near the end of the exile the brothers went one by one to fetch water from a lake. A voice warned each to answer its questions first. Each drank and fell dead.",
      "Yudhishthira came last and answered. What is swifter than the wind? The mind. What is the greatest wonder? That day after day creatures die, and those who remain think they will live forever.",
      "Offered one brother's life, he chose Nakula, so that Madri as well as Kunti would have a living son. The Yaksha revealed himself as Dharma, his father, and restored all four.",
    ],
    characters: ["yudhishthira", "yama", "nakula", "bhima", "arjuna", "sahadeva"],
  },
  {
    id: "virata",
    title: "The year in disguise",
    phase: "Exile",
    parva: "Virata Parva",
    summary: "The Pandavas hide as servants in the court of Matsya, until a cattle raid unmasks them.",
    body: [
      "For the thirteenth year the Pandavas had to live unrecognised. They entered King Virata's service: Yudhishthira as a dice-playing courtier, Bhima as a cook, Arjuna as Brihannala the dance teacher, the twins with the horses and cattle, Draupadi as the queen's maid.",
      "The queen's brother Kichaka, commander of the army, pursued Draupadi. Bhima met him at night in the dancing hall and killed him.",
      "With Kichaka dead the Kauravas raided Virata's cattle. The young prince Uttara rode out with Brihannala as charioteer and lost his nerve. Arjuna took the bow and alone defeated Bhishma, Drona, Karna and the rest. The year was over.",
    ],
    characters: ["virata", "arjuna", "bhima", "draupadi", "uttara", "yudhishthira"],
  },
  {
    id: "embassy",
    title: "Krishna's embassy",
    phase: "Road to war",
    parva: "Udyoga Parva",
    summary: "Krishna goes to Hastinapura to ask for peace and is nearly taken prisoner.",
    body: [
      "Both sides sought Krishna's help. He offered a choice: his army, or himself unarmed. Arjuna chose Krishna. Duryodhana was content with the army.",
      "Krishna then went to the Kuru court as the Pandavas' envoy. Yudhishthira would accept five villages. Duryodhana answered that he would not give land enough to hold the point of a needle, and plotted to seize Krishna, who showed the assembly his cosmic form.",
      "Before leaving, Krishna took Karna aside, told him he was Kunti's eldest son, and offered him the throne. Karna refused: he would not betray Duryodhana or the parents who had raised him. Kunti then came to him herself and received his promise to spare four of her sons.",
    ],
    characters: ["krishna", "duryodhana", "karna", "kunti", "yudhishthira", "dhritarashtra", "gandhari", "vidura"],
  },
  {
    id: "night-raid",
    title: "The night raid",
    phase: "Aftermath",
    parva: "Sauptika Parva",
    summary: "Three survivors of the Kaurava army destroy the sleeping camp of the victors.",
    body: [
      "With Duryodhana dying, Ashwatthama, Kripa and Kritavarma hid in a forest. Ashwatthama watched an owl fall on a tree of sleeping crows and saw what he would do.",
      "Kripa argued against it. Ashwatthama went anyway. At the camp gate he worshipped Shiva and offered himself, and the god entered him. He killed Dhrishtadyumna with his bare hands, then Shikhandi and the five sons of Draupadi. The other two cut down those who ran. The Pandavas and Krishna were elsewhere that night.",
      "Pursued, Ashwatthama loosed the Brahmashira and, unable to recall it, turned it on the womb of Uttara. He gave up the jewel on his brow and was cursed by Krishna to wander for three thousand years.",
    ],
    characters: ["ashwatthama", "kripa", "shiva", "dhrishtadyumna", "shikhandi", "draupadi", "uttara", "krishna", "parikshit"],
  },
  {
    id: "bed-of-arrows",
    title: "The bed of arrows",
    phase: "Aftermath",
    parva: "Stri, Shanti and Anushasana Parvas",
    summary: "The women mourn, Gandhari curses Krishna, and Bhishma teaches the new king before he dies.",
    body: [
      "The women of both houses came to the battlefield. Gandhari, seeing it through divine sight, described the dead to Krishna, and then cursed him: as he had let the Kurus destroy each other, so would his own people. Krishna accepted it. At the funeral rites Kunti asked her sons to offer water for Karna, and told them why.",
      "Yudhishthira, sick of a victory that felt like defeat, wished to give up the throne. Krishna brought him to Bhishma on the bed of arrows.",
      "For many days Bhishma taught him the duties of kings, conduct in hard times and the way to liberation. When the sun turned north he took leave of them all and let his life go.",
    ],
    characters: ["gandhari", "krishna", "kunti", "karna", "yudhishthira", "bhishma", "dhritarashtra"],
  },
  {
    id: "great-departure",
    title: "The great departure",
    phase: "Aftermath",
    parva: "Mausala, Mahaprasthanika and Svargarohana Parvas",
    summary: "The Yadavas perish, Krishna leaves the world, and the Pandavas walk toward the Himalayas.",
    body: [
      "Thirty-six years after the war the Yadavas quarrelled at a festival on the shore at Prabhasa and killed each other. Balarama left his body by the sea. Krishna was shot in the foot by a hunter named Jara and departed. The sea took Dwaraka.",
      "The Pandavas crowned Parikshit and set out on foot for the north, a dog following them. Draupadi fell first, then Sahadeva, Nakula, Arjuna and Bhima. To each question from Bhima, Yudhishthira named the fault that had brought that one down.",
      "Indra came for Yudhishthira in his chariot. He would not mount without the dog, which then showed itself as Dharma. In heaven he found Duryodhana enthroned and his own family in torment. He chose to stay with them. The vision lifted. It had been the last test.",
    ],
    characters: ["yudhishthira", "krishna", "balarama", "draupadi", "arjuna", "bhima", "parikshit", "yama", "indra", "satyaki"],
  },
];
