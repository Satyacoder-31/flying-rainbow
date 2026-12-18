import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Rainbow-gradient scroll progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  return (
    <motion.div
      className="scroll-progress fixed left-0 top-0 z-[70] h-1.5 w-full origin-left"
      style={{ scaleX: reduced ? 1 : scaleX }}
      aria-hidden="true"
    />
  );
}
