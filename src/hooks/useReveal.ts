import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal animation for elements marked `[data-reveal]` inside the section.
 * Honours prefers-reduced-motion; cleans up with gsap.context.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  extra?: Record<string, unknown>,
): void {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (!targets.length) return;

      if (reduced) {
        // Simple fade only — no movement, no parallax.
        gsap.set(targets, { opacity: 0 });
        ScrollTrigger.batch(targets, {
          start: "top 85%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, duration: 0.4 }),
        });
        return;
      }

      // Opacity only (not autoAlpha/visibility) — content stays in the
      // accessibility tree even before it is revealed.
      gsap.set(targets, { opacity: 0, y: 32 });
      ScrollTrigger.batch(targets, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extra]);
}
