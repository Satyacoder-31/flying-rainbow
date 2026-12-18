import { useRef } from "react";
import { GraduationCap, Brush, Briefcase, HeartHandshake } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";
import { RainbowArc, PaintSplash } from "../ui/Decor";

const POINTS = [
  {
    icon: GraduationCap,
    key: "mba",
    text: "MBA graduate and Fine Arts professional with 23 years of work experience across various industries.",
  },
  {
    icon: Brush,
    key: "arts",
    text: "An Art & Craft enthusiast since childhood — Drawing, Painting, Craft, Sewing, Puppetry, Teaching and Digital Designing, with credentials in Art including Puppetry.",
  },
  {
    icon: Briefcase,
    key: "hr",
    text: "Has practiced Human Resources, handling key roles in Learning & Development, Recruitment and Business Operations.",
  },
  {
    icon: HeartHandshake,
    key: "passion",
    text: "Passionate about nurturing creativity in children — developing learning programmes, course content and materials.",
  },
] as const;

export function Founder() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <Section id="founder" bg="white">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Our Founder"
          title="Meet the Creative Mind Behind Flying Rainbow"
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-5">
          {/* Portrait */}
          <figure data-reveal className="relative mx-auto w-full max-w-xs lg:col-span-2">
            <RainbowArc className="decoration absolute -top-10 left-1/2 h-14 w-24 -translate-x-1/2 opacity-70" />
            <div
              className="overflow-hidden shadow-lift"
              style={{ borderRadius: "48% 52% 45% 55% / 55% 48% 52% 45%" }}
            >
              <img
                src="/images/founder-uma.jpg"
                alt="Uma Maheswari A., Founder of Flying Rainbow Creative Art Centre"
                width={850}
                height={859}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-display text-xl font-semibold text-ink">Uma Maheswari A.</p>
              <p className="text-sm font-bold text-coral-deep">Founder</p>
            </figcaption>
          </figure>

          {/* Bio */}
          <div className="relative lg:col-span-3">
            <PaintSplash className="decoration absolute -right-6 -top-6 h-20 w-20 opacity-30" fill="#B9A4F2" />
            <blockquote data-reveal className="rounded-card bg-cream p-6 shadow-soft">
              <p className="text-lg italic leading-relaxed text-ink">
                "Flying Rainbow Creative Art Centre is on a mission to help
                parents discover the creative potential of children by
                developing their skills &amp; attitude through structured art
                curriculum which helps them discover their inner talent and
                great self confidence to face the future."
              </p>
              <footer className="mt-3 text-sm font-bold text-ink-muted">
                — Mission statement, official profile
              </footer>
            </blockquote>

            <ul className="mt-6 space-y-4">
              {POINTS.map((point) => (
                <li key={point.key} data-reveal className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-soft">
                    <point.icon className="h-5 w-5 text-ink" aria-hidden="true" />
                  </span>
                  <p className="leading-relaxed text-ink-muted">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
