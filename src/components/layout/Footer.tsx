import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import {
  CONTACTS,
  KILPAUK_ADDRESS_LINES,
  whatsappUrl,
} from "../../config/contacts";
import { PROGRAMMES } from "../../data/programmes";
import { RainbowArc } from "../ui/Decor";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Learning Benefits", href: "#benefits" },
  { label: "Our Gallery", href: "#gallery" },
  { label: "Our Centres", href: "#centres" },
  { label: "Contact", href: "#enquiry" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-16 text-white/80 sm:pb-16">
      <RainbowArc className="decoration absolute -top-2 right-6 h-16 w-28 opacity-70" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Flying Rainbow logo"
              width="60"
              height="37"
              loading="lazy"
              className="h-10 w-auto rounded-lg bg-white p-1"
            />
            <span className="font-display text-xl font-semibold text-white">
              Flying Rainbow
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Flying Rainbow Creative Art Centre is an educational institution
            aimed at nurturing creativity through art &amp; craft skills in a
            structured manner — following the "Rainbow Learning Model".
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={CONTACTS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Flying Rainbow on Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-pink"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Flying Rainbow on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-mint"
            >
              {/* WhatsApp glyph */}
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.2.4 2.5.6 3.8.6 6.6 0 12-5.4 12-12S22.6 3 16 3Zm0 22c-1.2 0-2.3-.2-3.4-.6l-.7-.2-4.4.9.9-4.2-.3-.7A9.8 9.8 0 0 1 6.2 15C6.2 9.6 10.6 5.2 16 5.2S25.8 9.6 25.8 15 21.4 25 16 25Zm5.5-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-1 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-3.9-3.4c-.3-.5 0-.7.2-1l.6-.8c.2-.2.1-.5 0-.7l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7 0 1.6 1.1 3.1 1.3 3.3.1.2 2.2 3.5 5.4 4.8 2.7 1.1 3.2.9 3.8.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.2-.2-.5-.4Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer quick links">
          <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded px-1 py-1 transition hover:text-sunshine">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Programmes */}
        <nav aria-label="Footer programme links">
          <h3 className="font-display text-lg font-semibold text-white">Programmes</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {PROGRAMMES.map((p) => (
              <li key={p.id}>
                <a href="#programmes" className="rounded px-1 py-1 transition hover:text-sunshine">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Centres & contact */}
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Our Centres</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sunshine" aria-hidden="true" />
              <span className="text-white/70">
                {KILPAUK_ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sunshine" aria-hidden="true" />
              <span className="text-white/70">Porur – Samayapuram Branch</span>
            </li>
            <li>
              <a
                href={`tel:${CONTACTS.phonePrimaryRaw}`}
                className="flex items-center gap-3 rounded px-1 py-1 transition hover:text-sunshine"
              >
                <Phone className="h-4 w-4 text-sunshine" aria-hidden="true" />
                {CONTACTS.phonePrimary}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACTS.email}`}
                className="flex items-center gap-3 rounded px-1 py-1 transition hover:text-sunshine"
              >
                <Mail className="h-4 w-4 text-sunshine" aria-hidden="true" />
                {CONTACTS.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/60 sm:px-6 lg:px-8">
        Copyright © {year} Flying Rainbow Creative Art Centre. All rights reserved.
      </div>
    </footer>
  );
}
