/**
 * Single source of truth for every contact detail shown on the site.
 * All values are verified against https://www.flyingrainbow.in/ unless
 * explicitly labelled otherwise (see `porurPhoneNote`).
 */
export const CONTACTS = {
  /** Flagship centre — verified (site footer, /kilpauk/, WhatsApp link) */
  phonePrimary: "+91 89399 76688",
  phonePrimaryRaw: "+918939976688",

  /**
   * Porur – Samayapuram branch. Published only on the 2019 branch-launch
   * post (/porur-samayapuram/). Shown in the UI with `porurPhoneNote`.
   * Change or remove it here in one place.
   */
  phonePorur: "+91 9962259794",
  phonePorurRaw: "+919962259794",
  porurPhoneNote: "Listed on the official website; pending confirmation.",

  email: "support@flyingrainbow.in",
  founderEmail: "uma@flyingrainbow.in",

  /** Verified footer links */
  facebook: "https://www.facebook.com/flyingrainbowofficial/",

  /** WhatsApp: verified footer link (api.whatsapp.com/send?phone=918939976688) */
  whatsappNumber: "918939976688",
  whatsappPrefill:
    "Hello Flying Rainbow! I'd like to know more about your art programmes for my child.",
} as const;

export const whatsappUrl = `https://wa.me/${CONTACTS.whatsappNumber}?text=${encodeURIComponent(
  CONTACTS.whatsappPrefill,
)}`;

/** Kilpauk address — verbatim from the site footer & /contact-us/ */
export const KILPAUK_ADDRESS_LINES = [
  "Flying Rainbow Creative Art Centre",
  "3/2, Umayal Road, Kilpauk",
  "Chennai – 600 010, Tamil Nadu, India",
] as const;

/** Google Maps SEARCH url (no invented coordinates) */
export const kilpaukDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Flying Rainbow Creative Art Centre, 3/2, Umayal Road, Kilpauk, Chennai 600010",
)}`;

/** Porur has no published street address → search the branch name only */
export const porurDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Flying Rainbow Porur Samayapuram Chennai",
)}`;
