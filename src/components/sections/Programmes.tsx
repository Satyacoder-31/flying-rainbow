import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { Modal } from "../ui/Modal";
import { PROGRAMMES, type Programme } from "../../data/programmes";
import { useReveal } from "../../hooks/useReveal";
import { preselectProgramme } from "../../lib/enquirySelection";
import { PaintSplash } from "../ui/Decor";

const CARD_ACCENTS: Record<string, string> = {
  "creative-drawing": "from-pink-soft to-pink/40",
  "creative-colouring": "from-sky-soft to-sky/40",
  "creative-crafts": "from-sunshine-soft to-sunshine/40",
  "puppetry-art": "from-lavender-soft to-lavender/40",
  "kids-library": "from-mint-soft to-mint/40",
  "kids-parents-workshops": "from-coral-soft to-coral/40",
};

export function Programmes() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  const [active, setActive] = useState<Programme | null>(null);

  const knowMore = (p: Programme) => {
    setActive(p);
    preselectProgramme(p.name);
  };

  return (
    <Section id="programmes" bg="cream">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Our Programmes"
          title="Explore a World of Creativity"
          subtitle="We have a number of interesting activities and fun lessons for you and your children to take part in!"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p) => (
            <article
              key={p.id}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-card bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              {/* Illustrated header — decorative placeholder, not a photo */}
              <div
                className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${CARD_ACCENTS[p.id]}`}
              >
                <PaintSplash className="decoration absolute left-4 top-4 h-12 w-12 opacity-40" fill="#FFF8EF" />
                <PaintSplash className="decoration absolute bottom-3 right-5 h-9 w-9 opacity-30" fill="#FFF8EF" />
                <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/90 shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <p.icon className="h-10 w-10 text-ink" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{p.short}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${p.name} focus points`}>
                  {p.focus.map((f) => (
                    <li
                      key={f}
                      className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-ink-muted"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => knowMore(p)}
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-bold text-white transition group-hover:bg-coral"
                >
                  Know More
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detail modal — verified copy only */}
      <Modal open={active !== null} onClose={() => setActive(null)} title={active?.name ?? ""}>
        {active && (
          <>
            <p className="leading-relaxed text-ink-muted">{active.description}</p>
            <h4 className="mt-5 font-display text-base font-semibold text-ink">
              What children get to do
            </h4>
            <ul className="mt-2 space-y-2">
              {active.focus.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#enquiry"
              onClick={() => {
                preselectProgramme(active.name);
                setActive(null);
              }}
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-coral font-bold text-ink transition hover:bg-coral/90"
            >
              Enquire about this programme
            </a>
          </>
        )}
      </Modal>
    </Section>
  );
}
