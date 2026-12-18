import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";
import { SKILLS } from "../../data/skills";
import { BrushStroke, RainbowArc, PaintSplash } from "../ui/Decor";

/** Central illustration: a child painting at an easel (inline SVG). */
function ChildPainting() {
  return (
    <svg viewBox="0 0 220 220" className="h-44 w-44 sm:h-56 sm:w-56" aria-hidden="true">
      {/* canvas / easel */}
      <rect x="118" y="40" width="76" height="92" rx="8" fill="#FFF8EF" stroke="#2B2540" strokeWidth="3" />
      <path d="M150 60l14 26 12-40 10 30" stroke="#FF8FB1" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="140" cy="112" r="7" fill="#FFD24D" />
      {/* easel legs */}
      <path d="M128 132l-12 66M184 132l12 66M156 140v58" stroke="#B9A4F2" strokeWidth="5" strokeLinecap="round" />
      {/* child */}
      <circle cx="62" cy="86" r="22" fill="#FFE3EC" stroke="#2B2540" strokeWidth="3" />
      <path d="M44 72c6-12 26-14 34-2" stroke="#2B2540" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="55" cy="86" r="2.6" fill="#2B2540" />
      <circle cx="70" cy="86" r="2.6" fill="#2B2540" />
      <path d="M56 98c4 4 10 4 14 0" stroke="#2B2540" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* body */}
      <path d="M46 112c-6 22-6 38-2 56h38c4-18 4-34-2-56" fill="#7CC8F5" stroke="#2B2540" strokeWidth="3" />
      {/* arm + brush */}
      <path d="M80 124c14-6 26-16 36-28" stroke="#FFE3EC" strokeWidth="9" strokeLinecap="round" />
      <path d="M112 98l14-12" stroke="#8EE0B8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="130" cy="83" r="5" fill="#FF7A6B" />
      {/* paint drops */}
      <circle cx="104" cy="64" r="3.4" fill="#FF7A6B" />
      <circle cx="96" cy="48" r="2.6" fill="#FFD24D" />
      <circle cx="116" cy="40" r="2.4" fill="#8EE0B8" />
    </svg>
  );
}

/** Badge positions on a circle (percent coordinates, desktop only) */
const ORBIT = SKILLS.map((_, i) => {
  const angle = (i / SKILLS.length) * Math.PI * 2 - Math.PI / 2;
  return {
    left: `${50 + 42 * Math.cos(angle)}%`,
    top: `${50 + 42 * Math.sin(angle)}%`,
  };
});

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  const [selected, setSelected] = useState<string | null>(SKILLS[0].name);
  const selectedSkill = SKILLS.find((s) => s.name === selected) ?? null;

  return (
    <Section id="benefits" bg="white">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Skills & Benefits"
          title="Every Brushstroke Builds a New Skill"
          subtitle="Hover, tap or focus a badge to see how art quietly builds it."
        />

        <div className="mt-14">
          {/* Mobile: tidy 2-column grid */}
          <div className="grid grid-cols-2 gap-3 md:hidden" role="list">
            {SKILLS.map((s) => (
              <button
                key={s.name}
                type="button"
                role="listitem"
                onClick={() => setSelected(s.name)}
                aria-pressed={selected === s.name}
                className={`relative overflow-hidden rounded-2xl px-4 py-3 text-left text-sm font-bold shadow-soft transition ${
                  selected === s.name ? `${s.color} text-ink` : "bg-cream text-ink-muted"
                }`}
              >
                {selected === s.name && (
                  <motion.span
                    className="absolute inset-0 origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.35 }}
                    style={{ background: "linear-gradient(90deg, rgba(255,255,255,.55), transparent)" }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{s.name}</span>
              </button>
            ))}
          </div>

          {/* Desktop: orbit */}
          <div className="relative mx-auto hidden aspect-square w-full max-w-[640px] md:block" data-reveal>
            <RainbowArc className="decoration absolute left-1/2 top-6 h-12 w-20 -translate-x-1/2 opacity-60" />
            <PaintSplash className="decoration absolute bottom-10 left-6 h-16 w-16 opacity-25" fill="#FFD24D" />
            <PaintSplash className="decoration absolute right-8 top-16 h-12 w-12 opacity-25" fill="#FF8FB1" />

            {/* Centre */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <div className="rounded-full bg-cream p-4 shadow-soft">
                <ChildPainting />
              </div>
            </div>

            {SKILLS.map((s, i) => {
              const isActive = selected === s.name;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setSelected(s.name)}
                  onMouseEnter={() => setSelected(s.name)}
                  onFocus={() => setSelected(s.name)}
                  aria-pressed={isActive}
                  style={{ left: ORBIT[i].left, top: ORBIT[i].top }}
                  className={`absolute flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center text-[11px] font-bold leading-tight shadow-soft transition-transform duration-300 hover:scale-110 lg:h-[86px] lg:w-[86px] lg:text-xs ${
                    isActive ? `${s.color} text-ink scale-110 shadow-lift` : "bg-cream text-ink-muted"
                  }`}
                >
                  <span className="relative z-10">{s.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="skill-ring"
                      className="absolute inset-0 rounded-full ring-4 ring-white/70"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Shared description panel with brush-stroke wipe */}
          <div className="mx-auto mt-8 max-w-xl text-center" aria-live="polite">
            <div className="relative inline-block">
              <AnimatePresence mode="wait">
                <motion.p
                  key={selected}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 text-base font-semibold text-ink"
                >
                  {selectedSkill?.name}
                  <span className="font-normal text-ink-muted">
                    {" — "}
                    {selectedSkill?.line}
                  </span>
                </motion.p>
              </AnimatePresence>
              <BrushStroke className="decoration absolute -bottom-2 left-1/2 z-0 h-3 w-2/3 -translate-x-1/2 opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
