/**
 * Tiny pub/sub so a "Know More" modal can pre-select a programme in the
 * enquiry form before scrolling to it.
 */
type Listener = (programme: string) => void;

let latest: string | null = null;
const listeners = new Set<Listener>();

export function preselectProgramme(name: string): void {
  latest = name;
  listeners.forEach((l) => l(name));
}

export function subscribePreselection(l: Listener): () => void {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** Read-once accessor for the form on mount */
export function consumePreselection(): string | null {
  const v = latest;
  latest = null;
  return v;
}
