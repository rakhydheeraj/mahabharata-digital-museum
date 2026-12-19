/** A person in the Kuru and Yadava family trees. `slug` links to a profile when one exists. */
export interface TreePerson {
  id: string;
  name: string;
  slug?: string;
  note?: string;
  /** Other parent(s) of this person's children, shown beside them. */
  partners?: string;
  children?: TreePerson[];
}

export const kuruTree: TreePerson = {
  id: "shantanu",
  name: "Shantanu",
  note: "King of Hastinapura",
  children: [
    {
      id: "bhishma",
      name: "Bhishma",
      slug: "bhishma",
      note: "Son of Ganga. Vowed never to marry.",
    },
    {
      id: "satyavati",
      name: "Satyavati",
      slug: "satyavati",
      note: "Shantanu's second queen",
      children: [
        { id: "chitrangada", name: "Chitrangada", note: "Son of Shantanu. Died young in battle." },
        {
          id: "vichitravirya",
          name: "Vichitravirya",
          note: "Son of Shantanu. Died childless.",
          partners: "Married Ambika and Ambalika of Kashi",
        },
        {
          id: "vyasa",
          name: "Vyasa",
          note: "Son of the sage Parashara. Fathered heirs for Vichitravirya's line.",
          children: [
            {
              id: "dhritarashtra",
              name: "Dhritarashtra",
              slug: "dhritarashtra",
              note: "Born of Ambika",
              partners: "With Gandhari",
              children: [
                { id: "duryodhana", name: "Duryodhana", slug: "duryodhana", note: "Eldest of the hundred" },
                { id: "dushasana", name: "Dushasana", slug: "dushasana" },
                { id: "vikarna", name: "Vikarna", slug: "vikarna" },
                { id: "others97", name: "Ninety-seven more sons", note: "All killed by Bhima in the war" },
                { id: "duhshala", name: "Duhshala", note: "Only daughter. Married Jayadratha." },
                { id: "yuyutsu", name: "Yuyutsu", slug: "yuyutsu", note: "By a Vaishya attendant" },
              ],
            },
            {
              id: "pandu",
              name: "Pandu",
              note: "Born of Ambalika. His sons were fathered by gods.",
              partners: "With Kunti and Madri",
              children: [
                {
                  id: "yudhishthira",
                  name: "Yudhishthira",
                  slug: "yudhishthira",
                  note: "Kunti, by Dharma",
                  children: [{ id: "prativindhya", name: "Prativindhya", note: "With Draupadi" }],
                },
                {
                  id: "bhima",
                  name: "Bhima",
                  slug: "bhima",
                  note: "Kunti, by Vayu",
                  children: [
                    { id: "ghatotkacha", name: "Ghatotkacha", slug: "ghatotkacha", note: "With Hidimbi" },
                    { id: "sutasoma", name: "Sutasoma", note: "With Draupadi" },
                  ],
                },
                {
                  id: "arjuna",
                  name: "Arjuna",
                  slug: "arjuna",
                  note: "Kunti, by Indra",
                  children: [
                    {
                      id: "abhimanyu",
                      name: "Abhimanyu",
                      slug: "abhimanyu",
                      note: "With Subhadra",
                      partners: "With Uttara of Matsya",
                      children: [
                        {
                          id: "parikshit",
                          name: "Parikshit",
                          slug: "parikshit",
                          note: "Heir to the Kuru throne",
                          children: [{ id: "janamejaya", name: "Janamejaya", note: "To whom the epic is recited" }],
                        },
                      ],
                    },
                    { id: "shrutakarma", name: "Shrutakarma", note: "With Draupadi" },
                    { id: "iravan", name: "Iravan", note: "With Ulupi" },
                    { id: "babhruvahana", name: "Babhruvahana", note: "With Chitrangada" },
                  ],
                },
                {
                  id: "nakula",
                  name: "Nakula",
                  slug: "nakula",
                  note: "Madri, by the Ashvins",
                  children: [{ id: "shatanika", name: "Shatanika", note: "With Draupadi" }],
                },
                {
                  id: "sahadeva",
                  name: "Sahadeva",
                  slug: "sahadeva",
                  note: "Madri, by the Ashvins",
                  children: [{ id: "shrutasena", name: "Shrutasena", note: "With Draupadi" }],
                },
              ],
            },
            { id: "vidura", name: "Vidura", slug: "vidura", note: "Born of Ambika's maid" },
          ],
        },
      ],
    },
  ],
};

export const yadavaTree: TreePerson = {
  id: "shurasena",
  name: "Shurasena",
  note: "Yadava chief",
  children: [
    {
      id: "vasudeva",
      name: "Vasudeva",
      partners: "With Devaki and Rohini",
      children: [
        { id: "balarama", name: "Balarama", slug: "balarama", note: "Son of Rohini" },
        {
          id: "krishna",
          name: "Krishna",
          slug: "krishna",
          note: "Son of Devaki",
          partners: "With Rukmini",
          children: [{ id: "pradyumna", name: "Pradyumna" }],
        },
        { id: "subhadra", name: "Subhadra", slug: "subhadra", note: "Married Arjuna. Mother of Abhimanyu." },
      ],
    },
    {
      id: "kunti-y",
      name: "Kunti (Pritha)",
      slug: "kunti",
      note: "Adopted by Kuntibhoja. Married Pandu.",
      children: [{ id: "karna", name: "Karna", slug: "karna", note: "By Surya, before her marriage" }],
    },
  ],
};

export const panchalaTree: TreePerson = {
  id: "drupada",
  name: "Drupada",
  slug: "drupada",
  note: "King of Panchala",
  children: [
    { id: "dhrishtadyumna", name: "Dhrishtadyumna", slug: "dhrishtadyumna", note: "Born of the sacrificial fire" },
    { id: "draupadi", name: "Draupadi", slug: "draupadi", note: "Born of the fire. Wife of the five Pandavas." },
    { id: "shikhandi", name: "Shikhandi", slug: "shikhandi", note: "Amba reborn" },
  ],
};

export const familyTrees = [
  { id: "kuru", label: "House of Kuru", description: "From Shantanu to Janamejaya: the line the war is fought over.", root: kuruTree },
  { id: "yadava", label: "The Yadavas", description: "Krishna's family, tied to the Pandavas through Kunti and Subhadra.", root: yadavaTree },
  { id: "panchala", label: "House of Panchala", description: "Drupada and the children who rose from his sacrifice.", root: panchalaTree },
];
