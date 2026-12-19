export interface GitaChapter {
  number: number;
  /** Traditional colophon title. */
  title: string;
  english: string;
  verses: number;
  summary: string;
}

export interface GitaVerse {
  ref: string;
  sanskrit: string;
  /** A plain-English rendering of the sense of the verse, not a scholarly translation. */
  meaning: string;
  theme: string;
}

export const gitaFacts = {
  chapters: 18,
  verses: 700,
  location: "Chapters 23 to 40 of the Bhishma Parva, the sixth book of the Mahabharata",
  speakers: "Krishna and Arjuna, reported by Sanjaya to Dhritarashtra",
};

export const gitaThemes = [
  {
    name: "Karma Yoga",
    title: "The way of action",
    text: "Act as duty requires and give up the claim to the results. Work done without attachment does not bind.",
  },
  {
    name: "Jnana Yoga",
    title: "The way of knowledge",
    text: "The self is unborn and does not die when the body dies. To know the difference between the two is freedom.",
  },
  {
    name: "Bhakti Yoga",
    title: "The way of devotion",
    text: "Whoever offers a leaf, a flower, a fruit or water with love is accepted. Devotion is open to everyone.",
  },
  {
    name: "Dhyana Yoga",
    title: "The way of meditation",
    text: "The mind is restless and hard to hold, but it can be trained by practice and dispassion.",
  },
];

export const gitaChapters: GitaChapter[] = [
  { number: 1, title: "Arjuna Vishada Yoga", english: "Arjuna's despair", verses: 47, summary: "Between the two armies Arjuna sees teachers, cousins and friends on both sides. His limbs fail, his bow slips, and he sits down in the chariot, refusing to fight." },
  { number: 2, title: "Sankhya Yoga", english: "The way of understanding", verses: 72, summary: "Krishna begins to teach. The self cannot be killed. A warrior's duty is a just fight. Act without craving the fruit. The chapter ends with the portrait of the person of steady wisdom." },
  { number: 3, title: "Karma Yoga", english: "The way of action", verses: 43, summary: "No one can remain without acting, even for a moment. Action done as an offering, for the holding together of the world, leaves no bondage. Desire and anger are the enemy." },
  { number: 4, title: "Jnana Karma Sannyasa Yoga", english: "Knowledge and the renunciation of action", verses: 42, summary: "Krishna says he taught this yoga in ancient times and is born age after age when dharma declines. All action finds its completion in knowledge." },
  { number: 5, title: "Karma Sannyasa Yoga", english: "Renunciation of action", verses: 29, summary: "Renouncing action and acting selflessly lead to the same goal, but selfless action is the easier path. The wise see the same in a scholar, a cow, an elephant and a dog." },
  { number: 6, title: "Dhyana Yoga", english: "The way of meditation", verses: 47, summary: "How to sit, steady the mind and find the self in all beings. Arjuna objects that the mind is as hard to hold as the wind. Krishna answers: by practice and dispassion." },
  { number: 7, title: "Jnana Vijnana Yoga", english: "Knowledge and realisation", verses: 30, summary: "Krishna describes his lower nature, the elements and mind, and his higher nature, the life in all beings. Everything is strung on him like gems on a thread." },
  { number: 8, title: "Akshara Brahma Yoga", english: "The imperishable absolute", verses: 28, summary: "Whatever a person remembers at the moment of death, that they become. One who thinks of Krishna then comes to him." },
  { number: 9, title: "Raja Vidya Raja Guhya Yoga", english: "The royal knowledge and royal secret", verses: 34, summary: "The most direct teaching on devotion. Krishna accepts the simplest offering made with love and promises that his devotee is never lost." },
  { number: 10, title: "Vibhuti Yoga", english: "The divine glories", verses: 42, summary: "Asked how he may be known, Krishna names himself as the best of every kind: among lights the sun, among rivers the Ganga, among the Pandavas, Arjuna." },
  { number: 11, title: "Vishvarupa Darshana Yoga", english: "The vision of the cosmic form", verses: 55, summary: "Arjuna asks to see Krishna as he truly is. Given divine sight, he beholds all creation in one body, and the warriors of both sides rushing into its mouths. Krishna says: I am Time." },
  { number: 12, title: "Bhakti Yoga", english: "The way of devotion", verses: 20, summary: "Worship of the personal lord is easier than contemplation of the unmanifest. Krishna lists the qualities of the devotee who is dear to him." },
  { number: 13, title: "Kshetra Kshetrajna Vibhaga Yoga", english: "The field and its knower", verses: 34, summary: "The body is the field and the self is the one who knows it. True knowledge begins with humility, non-violence and steadiness." },
  { number: 14, title: "Gunatraya Vibhaga Yoga", english: "The three qualities", verses: 27, summary: "Nature works through clarity, passion and inertia, which bind the self to the body. The one who is unmoved by them has gone beyond." },
  { number: 15, title: "Purushottama Yoga", english: "The supreme person", verses: 20, summary: "The world is a fig tree with its roots above and branches below, to be cut with the axe of detachment. Beyond the perishable and the imperishable is the supreme person." },
  { number: 16, title: "Daivasura Sampad Vibhaga Yoga", english: "The divine and the demonic", verses: 24, summary: "Two kinds of temperament: one marked by fearlessness, truth and compassion, the other by arrogance, anger and greed. Desire, anger and greed are called the three gates of ruin." },
  { number: 17, title: "Shraddhatraya Vibhaga Yoga", english: "Three kinds of faith", verses: 28, summary: "Faith, food, sacrifice, austerity and giving each take three forms according to the three qualities." },
  { number: 18, title: "Moksha Sannyasa Yoga", english: "Liberation through renunciation", verses: 78, summary: "Krishna gathers the teaching together and tells Arjuna to reflect fully and then do as he wishes. Arjuna answers that his confusion is gone and he will act. Sanjaya closes: where Krishna and Arjuna are, there is victory." },
];

export const gitaVerses: GitaVerse[] = [
  {
    ref: "2.20",
    sanskrit: "na jāyate mriyate vā kadācin",
    meaning: "The self is never born and never dies. Unborn, eternal and ancient, it is not killed when the body is killed.",
    theme: "The self",
  },
  {
    ref: "2.47",
    sanskrit: "karmaṇy evādhikāras te mā phaleṣu kadācana",
    meaning: "Your right is to the work alone, never to its fruits. Do not let the fruit be your motive, and do not cling to inaction.",
    theme: "Action",
  },
  {
    ref: "3.35",
    sanskrit: "śreyān svadharmo viguṇaḥ paradharmāt svanuṣṭhitāt",
    meaning: "Better is one's own duty, though done imperfectly, than the duty of another done well.",
    theme: "Duty",
  },
  {
    ref: "4.7",
    sanskrit: "yadā yadā hi dharmasya glānir bhavati bhārata",
    meaning: "Whenever dharma declines and its opposite rises, then I bring myself into being.",
    theme: "The divine",
  },
  {
    ref: "6.5",
    sanskrit: "uddhared ātmanātmānaṃ nātmānam avasādayet",
    meaning: "Lift yourself by your own self and do not let yourself sink. The self alone is one's friend, and the self alone one's enemy.",
    theme: "Discipline",
  },
  {
    ref: "9.26",
    sanskrit: "patraṃ puṣpaṃ phalaṃ toyaṃ yo me bhaktyā prayacchati",
    meaning: "Whoever offers me with devotion a leaf, a flower, a fruit or water, that offering of love I accept.",
    theme: "Devotion",
  },
  {
    ref: "11.32",
    sanskrit: "kālo 'smi lokakṣayakṛt pravṛddho",
    meaning: "I am Time, grown mighty, destroyer of worlds. Even without you, these warriors will not survive.",
    theme: "The cosmic form",
  },
  {
    ref: "18.66",
    sanskrit: "sarvadharmān parityajya mām ekaṃ śaraṇaṃ vraja",
    meaning: "Setting aside all other duties, take refuge in me alone. I will free you from all harm. Do not grieve.",
    theme: "Surrender",
  },
];
