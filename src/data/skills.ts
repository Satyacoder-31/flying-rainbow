/**
 * 12 skill badges. Names & one-line descriptions derive strictly from the
 * official /learn-skills/ and /profile/ pages (crawled 18 Dec 2026).
 * NO percentages, scores or scientific claims.
 */
export interface Skill {
  name: string;
  line: string;
  /** Tailwind accent classes for the badge */
  color: string;
}

export const SKILLS: Skill[] = [
  {
    name: "Observation",
    line: "Drawing helps children better understand the subject matter — form, line and detail.",
    color: "bg-pink",
  },
  {
    name: "Visual Learning",
    line: "Art maps out mental images of the world — a visual language of symbols and representations.",
    color: "bg-sky",
  },
  {
    name: "Brain Development",
    line: "Both sides of the brain actively participate — logic supplies, creativity builds.",
    color: "bg-lavender",
  },
  {
    name: "Social Skills",
    line: "Children learn to express experiences and work with various sets of people.",
    color: "bg-mint",
  },
  {
    name: "Motor Skills",
    line: "Art takes coordination between hands, eyes and brain — hands become an instrument.",
    color: "bg-coral",
  },
  {
    name: "Concentration",
    line: "Focus on what is going on in the drawing develops deep concentration ability.",
    color: "bg-sunshine",
  },
  {
    name: "Creative Thinking",
    line: "Creating something from nothing makes kids feel productive and good about themselves.",
    color: "bg-pink",
  },
  {
    name: "Memory Power",
    line: "The more children draw something, the more they remember it and know it.",
    color: "bg-sky",
  },
  {
    name: "Confidence",
    line: "Children learn to believe they are capable — strong basics build self confidence.",
    color: "bg-lavender",
  },
  {
    name: "Discipline",
    line: "Art practice builds discipline — an integral part of everyday life.",
    color: "bg-mint",
  },
  {
    name: "Time Management",
    line: "Completing a piece teaches planning — what colours, what sequence, and when.",
    color: "bg-coral",
  },
  {
    name: "Emotional Expression",
    line: "Feelings are too complex for words alone — art helps record and express them.",
    color: "bg-sunshine",
  },
];
