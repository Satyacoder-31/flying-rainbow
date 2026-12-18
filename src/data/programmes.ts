import type { LucideIcon } from "lucide-react";
import {
  PenTool,
  Palette,
  Scissors,
  Cat,
  BookOpen,
  Users,
} from "lucide-react";

export type ProgrammeId =
  | "creative-drawing"
  | "creative-colouring"
  | "creative-crafts"
  | "puppetry-art"
  | "kids-library"
  | "kids-parents-workshops";

export interface Programme {
  id: ProgrammeId;
  name: string;
  icon: LucideIcon;
  /** Short card description — condensed from the official /programmes/ copy */
  short: string;
  /** Longer modal description — uses only verified official text */
  description: string;
  /** Focus points = the official bullet lists on /programmes/ */
  focus: string[];
}

/**
 * Every line of copy below traces back to https://www.flyingrainbow.in/programmes/
 * (crawled 18 Dec 2026). Descriptions are lightly condensed verbatim text —
 * nothing is invented.
 */
export const PROGRAMMES: Programme[] = [
  {
    id: "creative-drawing",
    name: "Creative Drawing",
    icon: PenTool,
    short:
      "The very first art activity for young children — easy, engaging and mess-free for all ages and levels of ability.",
    description:
      "Creativity is a skill that can be developed. Like any muscle, the brain needs to be exercised and challenged. Picking up a crayon and making marks on paper is often the very first art activity for young children. Drawing requires very little in the way of materials (simply a sheet of paper and a drawing tool), is easy and engaging for all ages and levels of ability, and is usually mess free.",
    focus: ["Express", "Experiment", "Interact", "Fine Motor Skills", "Make Art Anywhere"],
  },
  {
    id: "creative-colouring",
    name: "Creative Colouring",
    icon: Palette,
    short:
      "Stimulates creative thinking and colour awareness — children explore how colours blend into the infinity world of colouring.",
    description:
      "Colouring stimulates creative thinking and encourages colour awareness. Using different colours gives children an opportunity to explore different combinations and lets them see how they can change the appearance of the picture. It is great also for gaining awareness of the lesser known colours — how one colour blends with another, helping them enter the infinity world of colouring.",
    focus: ["Colour Awareness", "Hand-Eye Coordination", "Patience & Focus", "Pattern & Rhythm", "Planning"],
  },
  {
    id: "creative-crafts",
    name: "Creative Crafts",
    icon: Scissors,
    short:
      "Working with both hands builds bilateral coordination, fine motor skills and a strong 'feeling factor' through texture and form.",
    description:
      "Crafts usually involve children working with both hands which helps them develop their bilateral coordination and fine motor skills. When they pick up papers, sticks, glue, scissors, buttons and sequins to make a craft work, they employ their fine motor skills and develop their 'feeling factor' using the form, texture and shape of the object. It can also be a great bonding activity between kids and their friends or even with parents.",
    focus: ["Bilateral Coordination", "Fine Motor Skills", "Executive Function", "Bonding", "Pride in Work"],
  },
  {
    id: "puppetry-art",
    name: "Puppetry Art",
    icon: Cat,
    short:
      "An excellent multi-skill building tool — communication, voice modulation, theatre skills, teamwork and presence of mind.",
    description:
      "Puppets are close to the heart of any child as they look similar to human beings, animals, birds and other everyday objects. They communicate messages in a dramatic way using creativity and imagination. The benefits of puppetry skills are innumerable — theatre skills, presentation, team working, administration, self awareness, social awareness, value for art forms, presence of mind and many more. It is an excellent multi-skill building tool as part of multiple intelligence (MI).",
    focus: ["Communication", "Voice Modulation", "Theatre Skills", "Teamwork", "Self Awareness"],
  },
  {
    id: "kids-library",
    name: "Kids Library",
    icon: BookOpen,
    short:
      "Books take kids on a journey to another world — reading aids brain development and builds foundational language skills.",
    description:
      "Books take the kids on a journey to another world. They open a door to a wondrous world of magic, mystery, wild imagination, legendary icons and ordinary heroes, adventure, art and literature. Reading books aids in brain development — existing links among brain cells are strengthened and new cell links are formed. As library patrons, young kids learn about treating with care things that belong to others, and checking out books in their own name makes them feel trustworthy and responsible.",
    focus: ["Brain Development", "Language & Literacy", "Responsibility", "Imagination", "Community"],
  },
  {
    id: "kids-parents-workshops",
    name: "Kids & Parents Workshops",
    icon: Users,
    short:
      "Workshops taught by experienced teachers that give parents confidence and effective ways of helping children grow.",
    description:
      "Parenting is an area in which there are no set instructions or manuals. Parenting workshops and courses are fuelled and taught by experienced teachers. Parenting sessions give parents the confidence they need to competently raise children in the right manner, by giving them an opportunity to talk about a common subject and learn different ways of handling them from each other. The way a child is raised in its early years has a significant impact on its mental development — not only during this period, but throughout the rest of its life.",
    focus: ["Expert Guidance", "Shared Learning", "Confidence", "Early Years Focus", "Better Decisions"],
  },
];

export const programmeById = (id: ProgrammeId): Programme =>
  PROGRAMMES.find((p) => p.id === id)!;
