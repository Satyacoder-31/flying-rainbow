import {
  CONTACTS,
  KILPAUK_ADDRESS_LINES,
  kilpaukDirectionsUrl,
  porurDirectionsUrl,
} from "../config/contacts";

export interface Centre {
  id: "kilpauk" | "porur";
  name: string;
  label: string;
  addressLines: readonly string[];
  phone: string;
  phoneRaw: string;
  /** Optional honesty note shown in small print */
  note?: string;
  photo: { src: string; alt: string };
  directionsUrl: string;
}

export const CENTRES: Centre[] = [
  {
    id: "kilpauk",
    name: "Kilpauk",
    label: "Flagship Centre",
    addressLines: KILPAUK_ADDRESS_LINES,
    phone: CONTACTS.phonePrimary,
    phoneRaw: CONTACTS.phonePrimaryRaw,
    photo: {
      src: "/images/camp-01.jpg",
      alt: "Children enjoying a Summer Art Camp session at the Kilpauk centre",
    },
    directionsUrl: kilpaukDirectionsUrl,
  },
  {
    id: "porur",
    name: "Porur – Samayapuram",
    label: "Branch",
    // Only the branch name is published; no street address is available.
    addressLines: ["Flying Rainbow – Porur Samayapuram Branch"],
    phone: CONTACTS.phonePorur,
    phoneRaw: CONTACTS.phonePorurRaw,
    note: CONTACTS.porurPhoneNote,
    photo: {
      src: "/images/porur-01.jpg",
      alt: "Free Art Workshop at the Flying Rainbow Porur – Samayapuram branch launch",
    },
    directionsUrl: porurDirectionsUrl,
  },
];
