import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowRight, CalendarHeart } from "lucide-react";
import { RainbowArc, PaintSplash, PencilDoodle, Blob } from "../ui/Decor";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = ["Where", "Little", "Hands", "Create", "Big", "Dreams!"];
const WORD_COLORS = ["#FF7A6B", "#7CC8F5", "#FFD24D", "#FF8FB1", "#B9A4F2", "#8EE0B8"];

const artworkCards = [
  // Desktop-only accents — hidden on phones to keep the hero uncluttered
  { src: "/images/hero-activity.jpg", alt: "Children in an art activity session", cls: "hidden sm:block -left-6 top-10 w-36" },
  { src: "/images/drawing-crayons.jpg", alt: "Crayons and a coloring book", cls: "hidden sm:block left-2 bottom-8 w-32" },
  // The single card kept on mobile, tucked to the bottom-right corner
  { src: "/images/camp-01.jpg", alt: "A child's craft project from Summer Art Camp", cls: "right-1 -bottom-3 w-28 sm:-right-4 sm:bottom-16 sm:w-36" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Hero parallax (max ~10%) — disabled under reduced motion
  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-parallax]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const headingAnim = (i: number) =>
    reduced
      ? {}
      : {
          initial: { y: "110%", opacity: 0 },
          animate: { y: "0%", opacity: 1 },
          transition: { delay: 0.15 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[calc(100svh-0px)] items-center overflow-hidden bg-gradient-to-b from-cream via-white to-white pt-32 pb-24 sm:pt-36 sm:pb-16"
    >
      {/* Decorative background */}
      <Blob className="decoration absolute -left-32 top-24 h-[420px] w-[420px] opacity-70" fill="#FFF4D6" />
      <Blob className="decoration absolute -right-24 bottom-0 h-[380px] w-[380px] opacity-60" fill="#EFE9FD" />
      <RainbowArc className="decoration absolute left-[6%] top-24 hidden h-20 w-36 opacity-80 md:block motion-safe:animate-floaty" />
      <PaintSplash className="decoration absolute right-[8%] top-28 h-20 w-20 opacity-40" fill="#FF8FB1" />
      <PaintSplash className="decoration absolute bottom-16 left-[42%] h-14 w-14 opacity-30" fill="#7CC8F5" />
      <PencilDoodle className="decoration absolute bottom-8 left-[10%] hidden w-40 text-coral md:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Copy */}
        <div>
          <motion.span
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-4 py-2 text-sm font-bold text-ink"
          >
            <Sparkles className="h-4 w-4 text-mint" aria-hidden="true" />
            Creative Art Centre · Chennai
          </motion.span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] text-ink sm:text-5xl lg:text-[3.6rem]">
            {HEADLINE.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  style={i % 2 === 1 ? { color: WORD_COLORS[i] } : undefined}
                  {...headingAnim(i)}
                >
                  {word}
                  {i < HEADLINE.length - 1 ? "\u00A0" : ""}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted"
          >
            Discover the creative potential of your child through art, craft
            and experiential learning. At Flying Rainbow, we make learning
            colourful, meaningful and full of imagination.
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#programmes"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sky px-7 text-base font-bold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-sky/80"
            >
              Explore Our Programmes
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#enquiry"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-coral px-7 text-base font-bold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-coral/90"
            >
              <CalendarHeart className="h-5 w-5" aria-hidden="true" />
              Book a Consultation
            </a>
          </motion.div>
        </div>

        {/* Image — organic blob mask, no layout shift */}
        <div className="relative mx-auto w-full max-w-lg" data-parallax>
          <motion.div
            initial={reduced ? undefined : { scale: 0.92, opacity: 0 }}
            animate={reduced ? undefined : { scale: 1, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Blob className="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" fill="#E3F4FE" />
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "58% 42% 55% 45% / 52% 48% 52% 48%" }}
            >
              <img
                src="/images/coloring-girl.jpg"
                alt="A little girl happily drawing and coloring with crayons"
                width={1030}
                height={687}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Small artwork cards */}
            {artworkCards.map((card) => (
              <motion.img
                key={card.src}
                src={card.src}
                alt={card.alt}
                width={120}
                height={90}
                loading="eager"
                decoding="async"
                className={`absolute rounded-2xl border-4 border-white object-cover shadow-lift ${card.cls}`}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                style={{ aspectRatio: "4/3" }}
              />
            ))}

            {/* Floating rainbow badge */}
            <motion.div
              className="absolute -top-6 right-6 rounded-2xl bg-white p-3 shadow-lift"
              initial={reduced ? undefined : { opacity: 0, scale: 0.6 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              <RainbowArc className="h-10 w-16 motion-safe:animate-floaty" />
              <span className="sr-only">Rainbow emblem</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
