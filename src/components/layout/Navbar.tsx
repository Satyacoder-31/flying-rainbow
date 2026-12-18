import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarHeart, Sparkles, Mail } from "lucide-react";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CONTACTS } from "../../config/contacts";
import { RainbowArc } from "../ui/Decor";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Learning Benefits", href: "#benefits" },
  { label: "Our Gallery", href: "#gallery" },
  { label: "Our Centres", href: "#centres" },
  { label: "Contact", href: "#enquiry" },
] as const;

const SECTION_IDS = NAV.map((n) => n.href.slice(1));
const ANNOUNCE_KEY = "fr-announce-dismissed";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState(true);
  const active = useActiveSection(SECTION_IDS);
  const panelRef = useRef<HTMLElement>(null);

  useFocusTrap(panelRef, open, () => setOpen(false));
  useLockBodyScroll(open);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(ANNOUNCE_KEY) === "1") setAnnounce(false);
    } catch {
      /* ignore */
    }
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dismissAnnounce = () => {
    setAnnounce(false);
    try {
      sessionStorage.setItem(ANNOUNCE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Announcement bar — dismissible, collapses away on scroll */}
        {announce && (
          <div
            className={`overflow-hidden bg-ink text-white transition-all duration-300 ${
              scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
            }`}
          >
            <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4 text-xs font-bold sm:px-6 lg:px-8">
              <span className="inline-flex min-w-0 items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-sunshine" aria-hidden="true" />
                <span className="truncate">
                  Where Little Hands Create Big Dreams!
                </span>
              </span>
              {/* Pinned to the right corner */}
              <span className="flex shrink-0 items-center gap-1.5 sm:gap-3">
                <a
                  href={`tel:${CONTACTS.phonePrimaryRaw}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 transition hover:text-sunshine"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {CONTACTS.phonePrimary}
                </a>
                <a
                  href={`mailto:${CONTACTS.email}`}
                  className="hidden items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 transition hover:text-sunshine md:inline-flex"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {CONTACTS.email}
                </a>
                <button
                  type="button"
                  onClick={dismissAnnounce}
                  aria-label="Dismiss announcement"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition hover:bg-white/10"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </span>
            </div>
            {/* Rainbow hairline between announcement and nav */}
            <div className="scroll-progress h-[3px] w-full" aria-hidden="true" />
          </div>
        )}

        {/* Floating pill navbar */}
        <div className="mx-auto w-full max-w-[1680px] px-3 pt-2 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-300 ${
              scrolled || open
                ? "bg-white/95 shadow-soft ring-1 ring-cream backdrop-blur"
                : "bg-transparent"
            }`}
          >
            {/* Logo lockup — never shrinks, tagline stays on one line */}
            <a
              href="#home"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-0.5 pr-2"
              aria-label="Flying Rainbow Creative Art Centre — back to top"
            >
              <img
                src="/images/logo.png"
                alt="Flying Rainbow logo"
                width="52"
                height="32"
                className="h-9 w-auto rounded-xl bg-white p-1.5 shadow-soft ring-1 ring-cream"
              />
              <span className="leading-tight">
                <span className="block font-display text-lg font-semibold text-ink">
                  Flying&nbsp;Rainbow
                </span>
                <span className="hidden whitespace-nowrap text-[11px] font-bold tracking-wide text-ink-muted sm:block">
                  Creative Art Centre · Chennai
                </span>
              </span>
            </a>

            {/* Desktop links — centred between logo and CTA */}
            <nav
              className="hidden flex-1 items-center justify-center gap-1 xl:flex"
              aria-label="Main navigation"
            >
              {NAV.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative flex h-10 items-center whitespace-nowrap rounded-full px-2 text-sm font-bold transition-colors xl:px-3 ${
                      isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-sunshine-soft"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Desktop right cluster — never shrinks */}
            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              <a
                href={`tel:${CONTACTS.phonePrimaryRaw}`}
                className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-cream px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-sunshine-soft 2xl:flex"
              >
                <Phone className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                {CONTACTS.phonePrimary}
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-coral px-4 py-2.5 text-sm font-bold text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-coral/90 xl:px-5"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Book a Consultation
              </a>
            </div>

            {/* Mobile right cluster: hamburger only (the floating shaking
                "Book Now" pill covers conversion on phones) */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink shadow-soft"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile slide-in panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[55] bg-ink/40 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              ref={panelRef}
              id="mobile-menu"
              className="fixed bottom-0 right-0 top-0 z-[60] flex w-[85%] max-w-sm flex-col bg-white shadow-lift xl:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between border-b border-cream p-4">
                <RainbowArc className="h-8 w-14" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile navigation" data-lenis-prevent>
                <ul className="space-y-1">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex h-12 items-center rounded-2xl px-4 text-base font-bold ${
                          active === item.href.slice(1)
                            ? "bg-sunshine-soft text-ink"
                            : "text-ink-muted hover:bg-cream"
                        }`}
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-cream p-4">
                <a
                  href="#enquiry"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center rounded-full bg-coral text-base font-bold text-ink"
                >
                  <CalendarHeart className="mr-2 h-5 w-5" aria-hidden="true" />
                  Book a Consultation
                </a>
                <a
                  href={`tel:${CONTACTS.phonePrimaryRaw}`}
                  className="flex h-12 items-center justify-center rounded-full bg-cream text-base font-bold text-ink"
                >
                  <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                  {CONTACTS.phonePrimary}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
