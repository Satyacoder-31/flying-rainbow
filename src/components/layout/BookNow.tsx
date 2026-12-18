import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Phone, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import { Modal } from "../ui/Modal";
import { CONTACTS, whatsappUrl } from "../../config/contacts";

/**
 * Attention-grabbing floating "Book Now" pill (gentle shake every few
 * seconds — disabled under prefers-reduced-motion) that opens a quick
 * booking popup: Call, WhatsApp, or the full enquiry form.
 * Sits bottom-left so it never collides with the WhatsApp button.
 */
export function BookNow() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="floating-action group fixed left-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-coral px-5 text-base font-extrabold text-ink shadow-lift transition-colors hover:bg-coral/90 motion-safe:animate-shakeNudge sm:left-6"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.5, ease: "easeOut" }}
      >
        <Sparkles className="h-5 w-5" aria-hidden="true" />
        Book Now
      </motion.button>

      <Modal open={open} onClose={() => setOpen(false)} title="Book a Consultation">
        <p className="leading-relaxed text-ink-muted">
          Tell us about your child and we'll plan the right creative
          programme together. Pick whichever way suits you best:
        </p>

        <div className="mt-5 space-y-3">
          <a
            href={`tel:${CONTACTS.phonePrimaryRaw}`}
            className="flex h-14 items-center justify-center gap-3 rounded-full bg-sky font-bold text-ink transition hover:bg-sky/80"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {CONTACTS.phonePrimary}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center justify-center gap-3 rounded-full bg-mint font-bold text-ink transition hover:bg-mint/80"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp us
          </a>
          <a
            href="#enquiry"
            onClick={() => setOpen(false)}
            className="flex h-14 items-center justify-center gap-3 rounded-full bg-coral font-bold text-ink transition hover:bg-coral/90"
          >
            Open the Enquiry Form
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-deep" aria-hidden="true" />
          Kilpauk (flagship) &amp; Porur – Samayapuram, Chennai. We'll reply
          personally to every enquiry.
        </p>
      </Modal>
    </>
  );
}
