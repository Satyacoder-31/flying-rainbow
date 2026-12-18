export const SITE = {
  name: "Flying Rainbow Creative Art Centre",
  shortName: "Flying Rainbow",
  url: "https://www.flyingrainbow.in/",
  tagline: "Where Little Hands Create Big Dreams!",
  description:
    "An educational institution aimed at nurturing creativity through art & craft skills in a structured manner.",
} as const;

/** Enquiry submission endpoint (Supabase Edge Function). Set in .env */
export const ENQUIRY_ENDPOINT =
  import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;
