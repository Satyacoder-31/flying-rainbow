/**
 * On-brand decorative inline SVGs. Always rendered with aria-hidden and
 * kept behind content (`.decoration`), never at the cost of legibility.
 */

export function RainbowArc({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 70"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 66a52 52 0 0 1 104 0" stroke="#FF8FB1" strokeWidth="7" strokeLinecap="round" />
      <path d="M19 66a41 41 0 0 1 82 0" stroke="#7CC8F5" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 66a30 30 0 0 1 60 0" stroke="#FFD24D" strokeWidth="7" strokeLinecap="round" />
      <path d="M41 66a19 19 0 0 1 38 0" stroke="#8EE0B8" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function Blob({ className = "", fill = "#FFF8EF" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M42.9-56.1c19.3 13.1 27.5 40.6 25.6 66.6-1.9 26-13.8 50.4-32.4 63.4C17.6 86.9-7 88.5-31.9 80.4-56.8 72.2-81.9 54.3-87.5 31.4c-5.6-22.9 8.2-50.8 26.4-67.5C-43-52.9-20.2-58.1 3.8-62c24-3.9 19.8-7.3 39.1 5.9Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

export function PaintSplash({ className = "", fill = "#FFD24D" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M63 12c9-4 21-2 26 6 5 9-1 18 2 27 3 10 14 17 11 27s-15 13-25 14c-10 2-20 1-29-3-9-5-17-13-17-23 0-11 9-18 13-28 4-9 9-16 19-20Z"
      />
    </svg>
  );
}

export function PencilDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M3 18c14-14 30-14 44 0s30 14 44 0 30-14 44 0"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="0.1 10"
      />
    </svg>
  );
}

export function BrushStroke({ className = "", fill = "#7CC8F5" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M4 26c30-12 60-16 96-14 33 2 66 2 96-4-6 10-20 16-42 20-40 7-88 9-128 4-14-2-22-4-22-6Z"
      />
    </svg>
  );
}
