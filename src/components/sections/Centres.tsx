import { useRef } from "react";
import { Phone, MessageCircle, MapPin, MapPinned } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";
import { CENTRES } from "../../data/centres";
import { whatsappUrl } from "../../config/contacts";

export function Centres() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <Section id="centres" bg="white">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Our Centres"
          title="Visit a Flying Rainbow Centre"
          subtitle="Come and see a session in progress — we would love to meet you and your child."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {CENTRES.map((c) => (
            <article
              key={c.id}
              data-reveal
              className="flex flex-col overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-cream transition-shadow hover:shadow-lift"
            >
              <figure>
                <img
                  src={c.photo.src}
                  alt={c.photo.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-52 w-full object-cover"
                />
              </figure>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-ink">{c.name}</h3>
                  <span className="rounded-full bg-sunshine-soft px-3 py-1 text-xs font-bold text-ink">
                    {c.label}
                  </span>
                </div>

                <address className="mt-3 flex items-start gap-2 not-italic text-sm leading-relaxed text-ink-muted">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
                  <span>
                    {c.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </address>

                <div className="mt-4">
                  <a
                    href={`tel:${c.phoneRaw}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-pink decoration-2 underline-offset-4 hover:text-coral"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {c.phone}
                  </a>
                  {c.note && (
                    <p className="mt-1.5 pl-6 text-xs text-ink-muted">{c.note}</p>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 pt-2 sm:flex sm:gap-2">
                  <a
                    href={`tel:${c.phoneRaw}`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-sky text-sm font-bold text-ink transition hover:bg-sky/80 sm:flex-1"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-mint text-sm font-bold text-ink transition hover:bg-mint/80 sm:flex-1"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={c.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cream text-sm font-bold text-ink transition hover:bg-pink-soft sm:col-span-1 sm:flex-1"
                  >
                    <MapPinned className="h-4 w-4" aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
