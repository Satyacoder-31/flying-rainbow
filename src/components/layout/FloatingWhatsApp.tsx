import { CONTACTS, whatsappUrl } from "../../config/contacts";

/**
 * Floating WhatsApp button. Bottom-right, clear of the footer content and
 * labelled for screen readers.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Flying Rainbow on WhatsApp (${CONTACTS.phonePrimary})`}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lift transition-transform hover:scale-110 motion-safe:animate-floaty sm:bottom-6 sm:right-6"
    >
      {/* WhatsApp glyph (inline, no external icon lib needed) */}
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="#fff" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.2.4 2.5.6 3.8.6 6.6 0 12-5.4 12-12S22.6 3 16 3Zm0 22c-1.2 0-2.3-.2-3.4-.6l-.7-.2-4.4.9.9-4.2-.3-.7A9.8 9.8 0 0 1 6.2 15C6.2 9.6 10.6 5.2 16 5.2S25.8 9.6 25.8 15 21.4 25 16 25Zm5.5-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-1 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-3.9-3.4c-.3-.5 0-.7.2-1l.6-.8c.2-.2.1-.5 0-.7l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7 0 1.6 1.1 3.1 1.3 3.3.1.2 2.2 3.5 5.4 4.8 2.7 1.1 3.2.9 3.8.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.2-.2-.5-.4Z" />
      </svg>
    </a>
  );
}
