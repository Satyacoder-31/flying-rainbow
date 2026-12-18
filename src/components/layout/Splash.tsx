import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Branded loading splash: the rainbow draws itself, then the overlay
 * fades away. Shown at most ~1.2s, and skipped entirely under
 * prefers-reduced-motion. Purely decorative (aria-hidden).
 */
export function Splash() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    setShow(true);
    const hide = () => setShow(false);
    const t = setTimeout(hide, 1200);
    window.addEventListener("load", hide, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", hide);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          aria-hidden="true"
        >
          <img
            src="/images/logo.png"
            alt=""
            width={120}
            height={74}
            className="h-16 w-auto"
          />
          <motion.span
            className="mt-2 font-display text-2xl font-semibold text-ink"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            Flying Rainbow
          </motion.span>
          {/* Rainbow arc draws itself (CSS dash animation, staggered) */}
          <svg viewBox="0 0 120 70" className="mt-4 h-14 w-24" fill="none" aria-hidden="true">
            <path className="splash-arc" style={{ animationDelay: "0.25s" }} d="M8 66a52 52 0 0 1 104 0" stroke="#FF8FB1" strokeWidth="7" strokeLinecap="round" />
            <path className="splash-arc" style={{ animationDelay: "0.37s" }} d="M19 66a41 41 0 0 1 82 0" stroke="#7CC8F5" strokeWidth="7" strokeLinecap="round" />
            <path className="splash-arc" style={{ animationDelay: "0.49s" }} d="M30 66a30 30 0 0 1 60 0" stroke="#FFD24D" strokeWidth="7" strokeLinecap="round" />
            <path className="splash-arc" style={{ animationDelay: "0.61s" }} d="M41 66a19 19 0 0 1 38 0" stroke="#8EE0B8" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
