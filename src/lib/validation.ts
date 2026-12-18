import { z } from "zod";
import { PROGRAMMES } from "../data/programmes";

/* ------------------------------------------------------------------ */
/* Shared enquiry schema — used by BOTH the React form (React Hook     */
/* Form) and the Supabase Edge Function (same rules, zod on both).     */
/* ------------------------------------------------------------------ */

export const CENTRE_OPTIONS = [
  "Kilpauk",
  "Porur – Samayapuram",
  "No preference",
] as const;

export const PROGRAMME_OPTIONS = [
  ...PROGRAMMES.map((p) => p.name),
  "Not sure",
] as const;

/** Strip spaces, dashes, brackets; remove +91 / 91 / leading 0 */
export const normaliseIndianMobile = (raw: string): string => {
  let v = raw.replace(/[\s()\-.]/g, "");
  v = v.replace(/^\+?91(?=\d{10}$)/, "");
  v = v.replace(/^0(?=\d{10}$)/, "");
  return v;
};

/** Today's date as YYYY-MM-DD (local), for the "no past dates" rule */
export const todayISO = (): string => {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60_000).toISOString().slice(0, 10);
};

export const enquirySchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(60, "Name must be 60 characters or fewer."),
  childName: z
    .string()
    .trim()
    .min(2, "Please enter your child's name (at least 2 characters).")
    .max(60, "Name must be 60 characters or fewer."),
  childAge: z.coerce
    .number({ invalid_type_error: "Please enter your child's age." })
    .int("Age must be a whole number.")
    .min(2, "Programmes start from age 2.")
    .max(16, "Programmes go up to age 16."),
  phone: z
    .string()
    .trim()
    .transform(normaliseIndianMobile)
    .refine(
      (v) => /^[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile number.",
    ),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  centre: z.enum(CENTRE_OPTIONS, {
    errorMap: () => ({ message: "Please choose a preferred centre." }),
  }),
  programme: z.enum(
    PROGRAMME_OPTIONS as unknown as [string, ...string[]],
    {
      errorMap: () => ({ message: "Please choose a programme." }),
    },
  ),
  preferredDate: z
    .string()
    .optional()
    .refine(
      (v) => !v || v >= todayISO(),
      "Please choose a date from today onwards.",
    ),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1000 characters or fewer.")
    .optional()
    .or(z.literal("")),
  /** Honeypot — must stay empty; validated on the server only */
  company: z.string().optional(),
  /** Terms & privacy consent — required, shown at the bottom of the form */
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the terms & privacy note to continue.",
    }),
  }),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;

// Cast: selects start empty (undefined) until the user chooses, while the
// schema requires a value — the form defaults below keep the types honest.
export const EMPTY_FORM = {
  parentName: "",
  childName: "",
  childAge: "",
  phone: "",
  email: "",
  centre: "",
  programme: "Not sure",
  preferredDate: "",
  message: "",
  company: "",
  consent: false,
} as unknown as EnquiryInput;
