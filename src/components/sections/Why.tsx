import { useRef } from "react";
import {
  BookMarked,
  FlaskConical,
  Shapes,
  Users2,
  NotebookPen,
  UserCheck,
  MessagesSquare,
  Palette,
} from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";

const FEATURES = [
  { icon: BookMarked, key: "curriculum", text: "Structured creative art curriculum" },
  { icon: FlaskConical, key: "experiential", text: "Experiential learning" },
  { icon: Shapes, key: "methods", text: "Different learning methodologies" },
  { icon: Users2, key: "ages", text: "Age-group-specific approaches" },
  { icon: NotebookPen, key: "workbooks", text: "Specially designed workbooks" },
  { icon: UserCheck, key: "attention", text: "Individual attention" },
  { icon: MessagesSquare, key: "teamwork", text: "Communication and teamwork" },
  { icon: Palette, key: "independence", text: "Independent creativity" },
] as const;

export function Why() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <Section id="why" bg="cream">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Helping Every Child Discover Their Creative Potential."
          subtitle="Flying Rainbow is chosen by parents who do not like outdated, stereotyped art classes."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div data-reveal className="relative order-2 lg:order-1">
            <figure className="overflow-hidden rounded-card shadow-lift">
              <img
                src="/images/why-learning.jpg"
                alt="Children learning through specially designed art workbooks at Flying Rainbow"
                width={500}
                height={362}
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover sm:h-96"
              />
            </figure>
            <figure className="absolute -bottom-8 -right-2 hidden w-48 overflow-hidden rounded-card border-4 border-white shadow-lift sm:block lg:-right-6">
              <img
                src="/images/why-practical.jpg"
                alt="A bridge between the academic curriculum and art"
                width={500}
                height={362}
                loading="lazy"
                decoding="async"
                className="h-36 w-full object-cover"
              />
            </figure>
          </div>

          <ul className="order-1 grid gap-4 sm:grid-cols-2 lg:order-2">
            {FEATURES.map((f) => (
              <li
                key={f.key}
                data-reveal
                className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft transition-transform hover:-translate-y-1"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sunshine-soft">
                  <f.icon className="h-5 w-5 text-ink" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold leading-snug text-ink">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
