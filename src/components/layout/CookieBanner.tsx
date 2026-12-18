import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";

const KEY = "fr-cookie-choice";

/**
 * Slim bottom cookie/privacy banner (Decline / Accept), shown once per
 * device until a choice is made. Copy is honest: this site sets only
 * what's needed to run — no analytics or third-party trackers.
 */
export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      /* private mode — just show it */
    }
    if (saved) return;

    const t = setTimeout(() => {
      setShow(true);
      document.body.classList.add("fr-banner-open");
    }, 2000);
    return () => clearTimeout(t);
  }, []);

  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setShow(false);
    document.body.classList.remove("fr-banner-open");
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="Cookie and privacy notice"
          className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-2xl rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-cream backdrop-blur sm:p-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sunshine-soft sm:flex">
              <Cookie className="h-5 w-5 text-coral-deep" aria-hidden="true" />
            </span>

            <p className="flex-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              We use <strong className="text-ink">essential cookies only</strong>{" "}
              to run this site. Enquiry details you submit are used solely to
              contact you about your consultation — see the{" "}
              <a
                href="#enquiry"
                className="font-bold text-coral-deep underline underline-offset-2"
              >
                privacy note
              </a>{" "}
              in our enquiry form. Your choice is remembered on this device.
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => choose("declined")}
                className="h-11 rounded-full bg-cream px-5 text-sm font-bold text-ink-muted transition hover:bg-pink-soft hover:text-ink"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="h-11 rounded-full bg-coral px-5 text-sm font-bold text-ink shadow-soft transition hover:bg-coral/90"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
