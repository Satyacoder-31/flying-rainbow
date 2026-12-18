import { useRef } from "react";
import { Lightbulb, HandHeart, Users, Smile } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";
import { PaintSplash } from "../ui/Decor";

const PRINCIPLES = [
  {
    icon: Lightbulb,
    title: "Creative Expression",
    line: "Children go 'Out of the Box' — exploring and experiencing through the excellent medium of Art.",
    color: "bg-pink-soft",
  },
  {
    icon: HandHeart,
    title: "Experiential Learning",
    line: "The Rainbow Learning Model provides holistic learning opportunities by doing, not just watching.",
    color: "bg-sky-soft",
  },
  {
    icon: Users,
    title: "Individual Attention",
    line: "Every child gets individual attention through an exclusive process that builds on their strengths.",
    color: "bg-sunshine-soft",
  },
  {
    icon: Smile,
    title: "Behavioural Development",
    line: "Personality traits get strengthened — creativity grows alongside communication and teamwork.",
    color: "bg-mint-soft",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <Section id="about" bg="cream">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Who We Are"
          title="More Than Art. A Journey of Creativity."
          subtitle="Flying Rainbow is an Art School with a difference — following the 'Rainbow Learning Model' that provides a holistic learning opportunity for children."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          {/* Photo */}
          <div data-reveal className="relative order-2 lg:order-1">
            <PaintSplash
              className="decoration absolute -left-8 -top-8 h-28 w-28 opacity-50"
              fill="#FFD24D"
            />
            <figure className="overflow-hidden rounded-card shadow-soft">
              <img
                src="/images/about-classroom.jpg"
                alt="A child learning in a Flying Rainbow classroom"
                width={800}
                height={333}
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover sm:h-80"
              />
            </figure>
            <figure className="absolute -bottom-10 right-4 hidden w-52 overflow-hidden rounded-card border-4 border-white shadow-lift sm:block">
              <img
                src="/images/about-profile.jpg"
                alt="Artwork and learning materials at the centre"
                width={500}
                height={395}
                loading="lazy"
                decoding="async"
                className="h-40 w-full object-cover"
              />
            </figure>
          </div>

          {/* Principle cards */}
          <div className="order-1 grid gap-4 sm:grid-cols-2 lg:order-2">
            {PRINCIPLES.map((p) => (
              <article
                key={p.title}
                data-reveal
                className="rounded-card bg-white p-6 shadow-soft transition-transform hover:-translate-y-1"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.color}`}
                >
                  <p.icon className="h-6 w-6 text-ink" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.line}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
