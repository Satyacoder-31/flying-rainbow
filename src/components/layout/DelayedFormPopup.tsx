import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Modal } from "../ui/Modal";
import { EnquiryForm } from "../sections/EnquiryForm";

const DELAY_MS = 15_000;

/**
 * After 15 seconds on the site, a consultation form pops up. Shows at most
 * once per page load — closing it never re-triggers it.
 */
export function DelayedFormPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      // Never stack on top of another open popup (e.g. the Book Now popup)
      if (!document.querySelector("[role='dialog']")) setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)} wide title="A Quick Note from Our Team">
      <p className="mb-5 flex items-start gap-2 text-sm leading-relaxed text-ink-muted">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-coral-deep" aria-hidden="true" />
        <span>
          <strong className="text-ink">Thinking about art classes for your child?</strong>{" "}
          Share a few details and we'll suggest the right programme and a
          convenient consultation slot.
        </span>
      </p>
      <EnquiryForm />
    </Modal>
  );
}
