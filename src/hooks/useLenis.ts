import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth scrolling via Lenis; disabled entirely under
 * `prefers-reduced-motion` (native jump scrolling is used instead).
 */
export function useLenis(): void {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      // Lenis intercepts anchor clicks — route them through its smooth
      // scroll with an offset for the sticky header.
      anchors: { offset: -84 },
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}
