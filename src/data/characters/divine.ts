import type { Character } from "../types";

export const divine: Character[] = [
  {
    slug: "krishna",
    name: "Lord Krishna",
    altNames: ["Vasudeva", "Keshava", "Govinda", "Madhava", "Janardana", "Hrishikesha", "Achyuta", "Madhusudana", "Parthasarathi (Arjuna's charioteer)"],
    category: "divine",
    featured: true,
    summary:
      "Chief of the Yadavas, friend and charioteer of Arjuna, and speaker of the Bhagavad Gita, revealed in the epic as the supreme lord.",
    intro:
      "Krishna is the Pandavas' cousin, adviser and friend, and the epic's divine centre. He carries no weapon in the war, yet nothing in it is decided without him. On its first morning he teaches Arjuna the Bhagavad Gita.",
    birth:
      "Krishna was born among the Yadavas as the son of Vasudeva and Devaki. The Mahabharata treats him as an incarnation of Narayana (Vishnu) and refers to his killing of his uncle Kamsa, but it begins his story as a grown prince of Dwaraka.",
    parents: ["Vasudeva", "Devaki"],
    siblings: ["Balarama", "Subhadra"],
    spouses: ["Rukmini", "Satyabhama", "Jambavati", "Other queens named in the epic and later texts"],
    children: ["Pradyumna (with Rukmini)", "Samba (with Jambavati)", "Others"],
    kingdom: "Dwaraka",
    birthplace: "Mathura",
    personality: [
      "Serene, good-humoured and persuasive",
      "A master of statecraft who puts the end of injustice before the letter of the rules",
      "Unshakeably loyal to those who rely on him",
      "Accepting of consequences, including Gandhari's curse",
    ],
    powers: [
      "Shown in the epic as the supreme being in human form",
      "Revealed his cosmic form (Vishvarupa) in the Kuru court and to Arjuna",
      "Mastery of yoga and illusion",
      "Restored the stillborn Parikshit to life",
    ],
    weapons: ["Sudarshana Chakra (discus)", "The mace Kaumodaki", "The bow Sharnga", "The conch Panchajanya", "The sword Nandaka"],
    teachers: ["The Mahabharata does not narrate his schooling. Later texts name the sage Sandipani."],
    friends: ["Arjuna", "The Pandavas", "Draupadi", "Satyaki", "Vidura"],
    enemies: ["Kamsa", "Jarasandha", "Shishupala", "Duryodhana"],
    achievements: [
      "Guided Bhima to kill Jarasandha, freeing the kings he had imprisoned",
      "Killed Shishupala at Yudhishthira's Rajasuya",
      "Went as the Pandavas' envoy to Hastinapura to prevent the war",
      "Taught the Bhagavad Gita",
      "Brought the Pandavas through the war without wielding a weapon",
    ],
    events: [
      "Attended Draupadi's swayamvara and recognised the disguised Pandavas",
      "Helped Arjuna burn the Khandava forest and received the discus from Agni",
      "Offered Arjuna and Duryodhana the choice between himself unarmed and his army",
      "Revealed Karna's birth to him and offered him the kingdom",
      "Twice ran at Bhishma in anger, nearly breaking his vow not to fight",
    ],
    warRole:
      "Krishna drives Arjuna's chariot and directs the Pandava effort. He takes Bhagadatta's Vaishnava weapon on his own chest, darkens the sky so that Jayadratha lowers his guard, sends Ghatotkacha against Karna to draw out Indra's dart, urges Yudhishthira to speak of Ashwatthama's death, and tells Arjuna to shoot when Karna's wheel is stuck. The epic does not disguise that several of these acts bend the rules of war, and it has Krishna answer for them.",
    battles: ["None as a combatant. He had vowed not to take up arms."],
    destiny:
      "Thirty-six years after the war the Yadavas killed one another in a drunken brawl at Prabhasa, as Gandhari had foretold. Krishna withdrew to the forest, where a hunter named Jara mistook his foot for a deer and shot him. He then returned to his divine state.",
    facts: [
      "The Narayani army he gave to Duryodhana fought against the side he himself served.",
      "At the Rajasuya he chose for himself the task of washing the feet of the guests.",
    ],
    legacy:
      "Krishna makes the Mahabharata more than a dynastic war. Through him it becomes a teaching on action, duty and devotion, and the Gita he speaks is among the most widely read scriptures in the world.",
    traditions: [
      "His childhood in Vrindavan, the cowherd girls, Radha and the lifting of Mount Govardhana are told in the Harivamsha, the Bhagavata Purana and later devotional literature. The Mahabharata proper alludes to his early life only briefly.",
      "The count of sixteen thousand wives and the list of eight principal queens are given fully in the Puranas.",
    ],
    combat: {
      strength: "Described as irresistible when roused. Bhishma welcomes the prospect of being killed by him.",
      archery: "Bears the bow Sharnga and is called a great archer, but does not shoot in the war.",
      weaponSkills: "Master of the discus and mace. He uses the discus to kill Shishupala before the war.",
      militaryKnowledge: "The chief strategist of the Pandava side, though he holds no command.",
    },
  },
  {
    slug: "balarama",
    name: "Lord Balarama",
    altNames: ["Baladeva", "Halayudha (armed with the plough)", "Sankarshana", "Rama"],
    category: "divine",
    summary:
      "Krishna's elder brother, wielder of the plough, teacher of both Bhima and Duryodhana, who refuses to take a side.",
    intro:
      "Balarama is the elder brother of Krishna and a figure of immense strength. Because he taught the mace to both Bhima and Duryodhana and is related to both houses, he will not fight for either and leaves on pilgrimage as the war begins.",
    birth:
      "Balarama was the son of Vasudeva and Rohini. The epic regards him as an incarnation of the cosmic serpent Shesha.",
    parents: ["Vasudeva", "Rohini"],
    siblings: ["Krishna", "Subhadra"],
    spouses: ["Revati"],
    children: ["Nishatha", "Ulmuka"],
    kingdom: "Dwaraka",
    birthplace: "The Yadava country",
    personality: ["Straightforward and quick-tempered", "A firm believer in fair combat", "Fond of wine", "Affectionate toward Duryodhana, his pupil"],
    powers: ["Strength that few in the epic are said to match"],
    weapons: ["Plough (hala)", "Pestle (musala)", "Mace"],
    teachers: ["Not narrated in the Mahabharata"],
    friends: ["Krishna", "Duryodhana, his pupil", "Bhima, his pupil"],
    enemies: ["None in the war. He is angered by Bhima's foul blow."],
    achievements: [
      "Recognised as the foremost master of mace combat",
      "Completed a pilgrimage along the river Sarasvati, described at length in the Shalya Parva",
    ],
    events: [
      "Raged at Arjuna's abduction of Subhadra until Krishna calmed him",
      "Declared before the war that he could not bear to see the Kurus destroyed and would stand apart",
      "Returned from pilgrimage on the last day to watch his two pupils fight",
    ],
    warRole:
      "Balarama takes no part in the war. He arrives for the mace duel between Bhima and Duryodhana and, when Bhima strikes below the waist, raises his plough to kill him. Krishna holds him back, reminding him of Bhima's vow. Balarama leaves in disgust, declaring that Duryodhana fought fairly.",
    battles: ["None in the war"],
    destiny:
      "After the Yadavas destroyed each other, Balarama sat in meditation by the sea. A great white serpent came out of his mouth and entered the ocean, and so he left the world shortly before Krishna.",
    facts: [
      "He suggested the place for the final duel: the holy ground of Samantapanchaka at Kurukshetra.",
    ],
    legacy:
      "Balarama is the epic's voice for the rules of fair fighting at the moment those rules fail. His neutrality is a judgment on both sides.",
    traditions: [
      "The transfer of the unborn Balarama from Devaki's womb to Rohini's is told in the Harivamsha and Puranas.",
      "The account that he wished Subhadra to marry Duryodhana comes from the Bhagavata Purana rather than the Mahabharata.",
    ],
    combat: {
      strength: "Ranked with Bhima, Duryodhana and Shalya among the strongest of the age.",
      archery: "Not known as an archer.",
      weaponSkills: "The acknowledged master and teacher of the mace. He also fights with plough and pestle.",
      militaryKnowledge: "A Yadava leader who chooses not to fight in the Kuru war.",
    },
  },
  {
    slug: "shiva",
    name: "Lord Shiva",
    altNames: ["Mahadeva", "Rudra", "Shankara", "Pashupati", "Sthanu", "Tryambaka (the three-eyed)", "Nilakantha"],
    category: "divine",
    featured: true,
    summary:
      "The great god whose boons stand behind many turns of the epic, and who tests Arjuna as a mountain hunter.",
    intro:
      "Shiva rarely appears in person in the Mahabharata, but his boons shape it. He gives Arjuna the Pashupata weapon, grants Jayadratha his single day of triumph, promises Amba her revenge, and lends his power to Ashwatthama on the night of the massacre.",
    birth:
      "The epic presents Shiva as unborn and without beginning. Hymns to him, including a thousand names, appear in the Anushasana Parva.",
    parents: ["Described as self-existent"],
    siblings: ["Not applicable"],
    spouses: ["Uma, also called Parvati"],
    children: ["Skanda (Kartikeya), whose birth the epic narrates"],
    kingdom: "Mount Kailasa",
    birthplace: "Not applicable",
    personality: ["An ascetic, easily pleased by devotion and austerity", "Fearsome as destroyer and generous as giver of boons", "Fond of testing those who seek him"],
    powers: ["Supreme power of destruction and of granting boons", "Lord of all weapons", "Able to take any form"],
    weapons: ["Pashupatastra", "The trident (trishula)", "The bow Pinaka"],
    teachers: ["Not applicable"],
    friends: ["Devotees who win his favour, including Arjuna, Krishna and Ashwatthama"],
    enemies: ["The epic recalls his destruction of the three cities of the demons (Tripura) and of Daksha's sacrifice"],
    achievements: [
      "Destroyed Tripura with a single arrow, a story told in the Karna Parva",
      "Bore the descent of the river Ganga",
    ],
    events: [
      "Told a maiden who asked five times for a husband that she would have five. She was reborn as Draupadi.",
      "Fought Arjuna in the form of a Kirata hunter over a boar and, pleased, gave him the Pashupatastra",
      "Granted Jayadratha the power to hold back four Pandavas for one day",
      "Promised Amba she would cause Bhishma's death in another birth",
      "Appeared to Arjuna and Krishna the night before Jayadratha was to be killed",
    ],
    warRole:
      "Shiva does not fight, but the epic places him behind the war. After Drona's fall Arjuna tells Vyasa he saw a radiant figure with a trident going before his chariot, striking down those he then shot. Vyasa says it was Shiva. On the last night Ashwatthama worships him at the gate of the Pandava camp, receives a sword, and enters filled with his power.",
    battles: ["The duel with Arjuna as the Kirata, before the war"],
    destiny: "Eternal. He is not subject to death.",
    facts: [
      "Krishna himself is shown worshipping Shiva in the epic to obtain a son.",
      "The same Pashupata weapon Arjuna wins is never actually used by him in the war.",
    ],
    legacy:
      "The Mahabharata honours both Vishnu and Shiva. Shiva is its reminder that destruction, too, is divine, and that the war had a sanction beyond any human plan.",
    traditions: [
      "The well-known story that Ganesha, Shiva's son, wrote down the Mahabharata at Vyasa's dictation is absent from the critical edition and is considered a later addition.",
    ],
  },
  {
    slug: "indra",
    name: "Lord Indra",
    altNames: ["Shakra", "Vasava", "Purandara", "Maghavan", "Shatakratu", "Devaraja (king of the gods)"],
    category: "divine",
    summary:
      "King of the gods and father of Arjuna, who arms his son in heaven and takes Karna's armour to protect him.",
    intro:
      "Indra rules the heavens and wields the thunderbolt. In the Mahabharata he is above all Arjuna's father, and he acts for his son: he hosts and trains him, and he strips Karna of the armour that made him unkillable.",
    birth:
      "Indra is one of the Adityas, the sons of the sage Kashyapa and Aditi.",
    parents: ["Kashyapa", "Aditi"],
    siblings: ["The other Adityas, including Surya and Vishnu in his dwarf incarnation"],
    spouses: ["Shachi, also called Indrani"],
    children: ["Arjuna (by Kunti)", "Jayanta"],
    kingdom: "Svarga, the heaven of the gods, with its capital Amaravati",
    birthplace: "Not applicable",
    personality: ["Regal and proud", "Protective of his position and of his son", "Capable of generosity toward a noble adversary"],
    powers: ["Lordship over the gods", "Command of storm, thunder and rain"],
    weapons: ["Vajra (the thunderbolt)", "The Vasavi Shakti, an infallible dart", "Many celestial weapons he passes to Arjuna"],
    teachers: ["Brihaspati, preceptor of the gods"],
    friends: ["Takshaka, the serpent king", "The gods of the directions"],
    enemies: ["Vritra and other demons", "Karna, as his son's rival"],
    achievements: [
      "Slew the demon Vritra, a story retold in the epic",
      "Trained Arjuna in the weapons of heaven",
    ],
    events: [
      "Fathered Arjuna when called by Kunti",
      "Fought Krishna and Arjuna to defend the Khandava forest, where his friend Takshaka lived, and withdrew",
      "Hosted Arjuna in heaven for five years and seated him on his own throne",
      "Came to Karna as a brahmin and asked for his natural armour and earrings, giving the Vasavi Shakti in return",
      "Came in his chariot to carry Yudhishthira to heaven at the end",
    ],
    warRole:
      "Indra's intervention comes before the war. By taking Karna's armour and earrings he removes his son's greatest danger. The dart he gives in exchange is the weapon that kills Ghatotkacha on the fourteenth night, and its loss leaves Karna without a sure means of killing Arjuna.",
    battles: ["Against Krishna and Arjuna at the Khandava forest"],
    destiny: "Reigns in heaven. The epic also tells how he once lost his throne to King Nahusha and regained it.",
    facts: [
      "Impressed that Karna cut the armour from his own body without flinching, Indra let him keep a body free of scars.",
    ],
    legacy:
      "Indra shows the gods as partisans. The war on earth is entangled from the start with loyalties in heaven.",
    traditions: [],
  },
  {
    slug: "surya",
    name: "Lord Surya",
    altNames: ["Vivasvan", "Aditya", "Bhaskara", "Savitri", "Dinakara"],
    category: "divine",
    summary:
      "The sun god, father of Karna, who gives his son golden armour at birth and warns him when Indra comes to take it.",
    intro:
      "Surya is the first god the young Kunti summons, and Karna is their son. Throughout the epic Karna worships the sun at midday, and Surya watches over him as far as fate allows.",
    birth:
      "Surya is one of the Adityas, sons of Kashyapa and Aditi.",
    parents: ["Kashyapa", "Aditi"],
    siblings: ["The other Adityas, including Indra"],
    spouses: ["The epic does not dwell on his consort. Later texts name Sanjna and Chhaya."],
    children: ["Karna (by Kunti)", "Yama and the river Yamuna", "Manu, ancestor of mankind"],
    kingdom: "The heavens, which he crosses daily in his chariot",
    birthplace: "Not applicable",
    personality: ["Radiant and benevolent", "A caring father within the limits set by destiny"],
    powers: ["Source of light and life", "Gave Karna armour and earrings that made him unkillable while he wore them"],
    weapons: ["None in the epic's narrative"],
    teachers: ["Not applicable"],
    friends: ["His devotee and son Karna", "Yudhishthira, who worships him in the forest"],
    enemies: ["None recorded"],
    achievements: [
      "Gave Yudhishthira the inexhaustible vessel that fed the Pandavas and their guests in exile",
    ],
    events: [
      "Appeared to Kunti when she tested Durvasa's mantra and fathered Karna, restoring her maidenhood",
      "Appeared to Karna in a dream to warn him that Indra would come begging for his armour",
      "Was worshipped by Yudhishthira with a hymn of one hundred and eight names",
    ],
    warRole:
      "Surya takes no part in the fighting. The duel between Karna and Arjuna on the seventeenth day is described as dividing the gods, with Surya favouring his son and Indra his. Karna dies as the sun declines.",
    battles: ["None"],
    destiny: "Eternal. The epic says Karna's radiance entered the sun at his death.",
    facts: [
      "Karna refused his father's warning, saying he would rather lose his life than refuse a brahmin who asked.",
    ],
    legacy:
      "Surya's gift and its loss frame Karna's whole story: a son born with every advantage of heaven, who gives it away for the sake of his word.",
    traditions: [],
  },
  {
    slug: "yama",
    name: "Lord Yama",
    altNames: ["Dharma", "Dharmaraja", "Kala", "Vaivasvata (son of Vivasvan)"],
    category: "divine",
    summary:
      "God of death and of righteousness, father of Yudhishthira, who tests his son three times in disguise.",
    intro:
      "Yama is the lord of the dead and the judge of conduct. As Dharma he is the divine father of Yudhishthira, and the epic's most searching tests of that son are his doing.",
    birth:
      "Yama is the son of Vivasvan, the sun. The epic uses the names Yama and Dharma for the god of righteousness who fathers Yudhishthira, and tradition identifies the two.",
    parents: ["Vivasvan (Surya)"],
    siblings: ["Yami, identified with the river Yamuna", "Manu"],
    spouses: ["Not dwelt on in the epic"],
    children: ["Yudhishthira (by Kunti)"],
    kingdom: "The realm of the dead, in the south",
    birthplace: "Not applicable",
    personality: ["Impartial and exact", "Stern, yet moved by steadfast virtue"],
    powers: ["Authority over death and the fate of souls", "Knowledge of every being's deeds"],
    weapons: ["The staff (danda)", "The noose"],
    teachers: ["Not applicable"],
    friends: ["Those who hold to dharma"],
    enemies: ["None recorded"],
    achievements: [
      "Gave Arjuna his staff weapon after Arjuna's meeting with Shiva",
      "Restored Satyavan to life at the plea of Savitri, a story told to Yudhishthira in the forest",
    ],
    events: [
      "Fathered Yudhishthira when called by Kunti",
      "As a Yaksha guarding a lake, struck down four Pandavas and questioned Yudhishthira on dharma before reviving them",
      "Followed the Pandavas as a dog on their last journey to test whether Yudhishthira would abandon a dependent",
      "Was born on earth as Vidura through the curse of the sage Mandavya",
    ],
    warRole:
      "Yama does not fight. The war is his harvest, and the poets say so often. His part in the story is fulfilled through Yudhishthira and through Vidura.",
    battles: ["None"],
    destiny: "Eternal. At the end he reveals himself to Yudhishthira and praises him.",
    facts: [
      "Among the Yaksha's questions: what is the greatest wonder? Yudhishthira answers that every day creatures die, yet the living think they will live forever.",
    ],
    legacy:
      "Through Yama the epic ties death and righteousness together. Its most virtuous king is literally the son of the judge of the dead.",
    traditions: [],
  },
  {
    slug: "vayu",
    name: "Lord Vayu",
    altNames: ["Pavana", "Maruta", "Anila", "Matarishvan"],
    category: "divine",
    summary:
      "God of the wind, father of Bhima and of Hanuman, the source of his son's strength and speed.",
    intro:
      "Vayu is the wind, the strongest and swiftest of the gods. He is the divine father of Bhima and, in the older epic of Rama, of Hanuman, which makes the two heroes brothers.",
    birth:
      "Vayu is one of the ancient Vedic gods. The Mahabharata does not narrate his origin.",
    parents: ["Not narrated in the epic"],
    siblings: ["Not narrated in the epic"],
    spouses: ["Not narrated in the epic"],
    children: ["Bhima (by Kunti)", "Hanuman (by Anjana)"],
    kingdom: "The air; guardian of the north-west",
    birthplace: "Not applicable",
    personality: ["Restless, forceful and free"],
    powers: ["Mastery of wind and breath, the life of all creatures", "Unequalled speed and force"],
    weapons: ["The Vayavyastra, the wind weapon used by several warriors, is named for him"],
    teachers: ["Not applicable"],
    friends: ["Agni, whose fire the wind spreads"],
    enemies: ["None recorded"],
    achievements: ["Father of the two strongest heroes of the Sanskrit epics"],
    events: [
      "Fathered Bhima when Pandu asked Kunti for a son of surpassing strength",
      "His sons meet in the Vana Parva, when Bhima cannot lift the tail of an old monkey who proves to be Hanuman",
    ],
    warRole:
      "Vayu does not appear on the field. His presence is in Bhima, whom the poets constantly compare to the storm wind scattering clouds.",
    battles: ["None"],
    destiny: "Eternal.",
    facts: [
      "Hanuman promises Bhima that he will sit on Arjuna's banner and add his roar to Bhima's battle cry.",
    ],
    legacy:
      "Vayu links the Mahabharata to the Ramayana. Through him the heroes of both epics belong to one family.",
    traditions: [],
  },
  {
    slug: "agni",
    name: "Lord Agni",
    altNames: ["Pavaka", "Vahni", "Anala", "Hutashana", "Jatavedas"],
    category: "divine",
    summary:
      "God of fire, who gives Arjuna the Gandiva bow and Krishna his discus in return for the Khandava forest.",
    intro:
      "Agni is fire itself: the mouth of the gods who receives every offering. In the Mahabharata he arms its two central heroes, and from his altar Draupadi and Dhrishtadyumna are born.",
    birth:
      "Agni is one of the ancient Vedic gods. The Mahabharata gives several accounts of his lineage and does not settle on one.",
    parents: ["Accounts vary within the epic"],
    siblings: ["Not narrated in the epic"],
    spouses: ["Svaha"],
    children: ["Associated with the birth of Skanda"],
    kingdom: "The sacrificial fire; guardian of the south-east",
    birthplace: "Not applicable",
    personality: ["Hungry and consuming", "Faithful to those who feed and honour him"],
    powers: ["Consumes all things", "Carries offerings to the gods", "Purifies"],
    weapons: ["The Agneyastra, the fire weapon, is named for him"],
    teachers: ["Not applicable"],
    friends: ["Arjuna and Krishna", "Vayu", "King Nila of Mahishmati, whom he protects"],
    enemies: ["Indra, during the burning of Khandava"],
    achievements: [
      "Obtained from Varuna the Gandiva bow, two inexhaustible quivers and a chariot for Arjuna",
      "Gave Krishna the Sudarshana discus and the mace Kaumodaki",
    ],
    events: [
      "Came to Krishna and Arjuna as a brahmin, asking to be fed with the Khandava forest",
      "Consumed the forest while they held off Indra's rain",
      "Defended Mahishmati against Sahadeva during the Rajasuya campaign until honoured by him",
      "Stopped the Pandavas on their final journey and asked Arjuna to return Gandiva to the waters",
    ],
    warRole:
      "Agni does not fight at Kurukshetra, but the bow that wins the war is his gift, and the commander of the Pandava army rose from his flames.",
    battles: ["The burning of Khandava, against Indra's storm"],
    destiny: "Eternal.",
    facts: [
      "The architect Maya, spared from the Khandava fire, built the Pandavas' assembly hall in gratitude.",
    ],
    legacy:
      "Agni stands at the beginning and the end of Arjuna's career: he gives Gandiva at Khandava and takes it back at the last.",
    traditions: [],
  },
];
