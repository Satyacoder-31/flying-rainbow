import { useRef } from "react";
import { Phone } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";
import { RainbowArc, PaintSplash, PencilDoodle, Blob } from "../ui/Decor";
import { CONTACTS, whatsappUrl } from "../../config/contacts";

export function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-to-r from-pink via-lavender to-sky py-20 sm:py-24"
    >
      <Blob className="decoration absolute -left-24 -top-24 h-72 w-72 opacity-30" fill="#FFFFFF" />
      <Blob className="decoration absolute -bottom-28 -right-16 h-80 w-80 opacity-25" fill="#FFFFFF" />
      <RainbowArc className="decoration absolute right-[12%] top-8 hidden h-20 w-36 opacity-90 md:block motion-safe:animate-floaty" />
      <PaintSplash className="decoration absolute left-[10%] bottom-8 h-16 w-16 opacity-40" fill="#FFD24D" />
      <PencilDoodle className="decoration absolute bottom-10 right-[30%] hidden w-44 text-white/70 lg:block" />

      <div ref={ref} className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white sm:px-6">
        <h2 data-reveal className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
          Let Creativity Take Flight!
        </h2>
        <p data-reveal className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/90">
          Give your child the opportunity to explore, imagine, create and grow.
        </p>
        <div data-reveal className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="#enquiry"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base font-bold text-ink shadow-lift transition hover:-translate-y-0.5"
          >
            Talk to Our Team
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink/85 px-8 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-ink"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {CONTACTS.phonePrimary}
          </a>
        </div>
      </div>
    </section>
  );
}
