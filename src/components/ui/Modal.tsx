import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  labelledBy?: string;
  children: ReactNode;
  /** Wider panel for form-style content */
  wide?: boolean;
}

/**
 * Accessible modal: dialog role, focus trap, Esc to close, backdrop click,
 * returns focus to the trigger on close (handled by useFocusTrap).
 */
export function Modal({ open, onClose, title, labelledBy = "modal-title", children, wide = false }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, open, onClose);
  useLockBodyScroll(open);

  // Keep focus inside the panel even before trap mounts
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={`modal-panel relative w-full overflow-y-auto rounded-t-card bg-white p-6 shadow-lift sm:rounded-card sm:p-8 ${
              wide ? "max-w-2xl" : "max-w-lg"
            }`}
            data-lenis-prevent
            initial={{ y: 48, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 48, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition hover:bg-pink-soft"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <h3
              id={labelledBy}
              className="pr-10 font-display text-2xl font-semibold text-ink"
            >
              {title}
            </h3>
            <div className="mt-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
